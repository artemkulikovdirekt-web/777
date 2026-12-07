/* ============================================================================
 * KOLA PATHOGEN — hands_module.js (Этап 4)
 * Полностью автономный модуль рук от первого лица (1-в-1 по руки ред.html):
 *   - Рука со спичкой (спичка.png) + чирк по дуге сбоку (arc_side, 1500ms)
 *   - Рука со свечой (руки.png, crop 0..62%) + 2-ручный поджиг (side_smooth)
 *   - Кулак (руки.png, crop 47..100%) + 5-слойный 3D-стук (frantic, 4 удара)
 *   - Гибридный цикл (rAF только во время анимаций, 0% CPU в покое/меню/скрытии)
 * ========================================================================== */
(function () {
  "use strict";

  if (window.__KOLA_HANDS_MODULE_LOADED__) return;
  window.__KOLA_HANDS_MODULE_LOADED__ = true;

  /* --------------------------------------------------------------------------
   * 0. ТОЧНЫЕ КАЛИБРОВКИ (НЕ ИЗМЕНЯТЬ!)
   * ------------------------------------------------------------------------ */
  const HAND_CALIBRATION = {
    "match": {
      "x": 684, "y": 742, "scale": 0.96, "scaleX": 1, "scaleY": 1,
      "rotZ": 0, "rotX": 0, "rotY": 0, "perspective": 900, "flipX": false,
      "pivotX": 50, "pivotY": 75,
      "crop": [0, 0, 100, 100],
      "prop": { "x": 16, "y": -123, "scale": 1.16, "rotate": 13, "layer": "back", "clipBottom": 26 },
      "light": { "offsetX": 6, "offsetY": 8, "radius": 134 },
      "anim": { "preset": "arc_side", "durationMs": 1500 }
    },
    "candle": {
      "x": 635, "y": 779, "scale": 1.01, "scaleX": 1, "scaleY": 1,
      "rotZ": 1, "rotX": 0, "rotY": 0, "perspective": 900, "flipX": false,
      "pivotX": 50, "pivotY": 78,
      "crop": [0, 0, 62, 100],
      "prop": { "x": 25, "y": -146, "scale": 1.01, "rotate": -1, "layer": "front", "clipBottom": 17 },
      "light": { "offsetX": 0, "offsetY": 0, "radius": 218 }
    },
    "candleIgnite": {
      "preset": "side_smooth",
      "start": { "x": 1025, "y": 620, "rotZ": -35 },
      "touch": { "x": 798, "y": 714, "rotZ": -28, "rotX": 0, "rotY": 0, "scale": 0.92, "flipX": true },
      "timing": { "approachMs": 650, "wickLitMs": 720, "holdMs": 420, "retractMs": 680 }
    },
    "knock": {
      "preset": "frantic",
      "count": 4, "hitMs": 160, "pauseMs": 20, "arcLift": 11,
      "perspective": 820, "flipX": false, "pivotX": 50, "pivotY": 100,
      "crop": [47, 0, 100, 100],
      "poses": {
        "start":  { "x": 755, "y": 1220, "z": 0,   "scale": 1.18, "scaleX": 1,    "scaleY": 1,    "rotZ": -3, "rotX": -6, "rotY": 0 },
        "windup": { "x": 633, "y": 570,  "z": 32,  "scale": 1.2,  "scaleX": 1,    "scaleY": 1,    "rotZ": -2, "rotX": -8, "rotY": 0 },
        "hit":    { "x": 644, "y": 573,  "z": -70, "scale": 1.12, "scaleX": 1.02, "scaleY": 0.98, "rotZ": 1,  "rotX": 12, "rotY": 0 }
      }
    }
  };

  const STAGE_W = 1280;
  const STAGE_H = 720;
  const KEROSENE_RADIUS_640 = 285;

  const HANDS_STORAGE_KEY = "kola_hands_settings_v1";
  const VALID_WALK_BOBS = ["off", "soft", "natural", "heavy"];
  const WALK_BOB_OPTIONS = [
    { value: "off", label: "Выкл" },
    { value: "soft", label: "Мягкое" },
    { value: "natural", label: "Живое" },
    { value: "heavy", label: "Тяжёлое" }
  ];
  const WALK_BOB_PRESETS = {
    off:     { dx: 0,  dy: 0,  rotZ: 0,   rotX: 0 },
    soft:    { dx: 5,  dy: 6,  rotZ: 1.4, rotX: 0 },
    natural: { dx: 10, dy: 11, rotZ: 2.8, rotX: 0 },
    heavy:   { dx: 15, dy: 15, rotZ: 4.2, rotX: 2.5 }
  };

  function loadHandsSettings() {
    const def = { walkBob: "soft" };
    try {
      const raw = window.localStorage && window.localStorage.getItem(HANDS_STORAGE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      return {
        walkBob: VALID_WALK_BOBS.includes(parsed.walkBob) ? parsed.walkBob : def.walkBob
      };
    } catch (_) {
      return def;
    }
  }

  function saveHandsSettings(cfg) {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(HANDS_STORAGE_KEY, JSON.stringify({
          walkBob: cfg.walkBob
        }));
      }
    } catch (_) {}
  }

  const handsSettings = loadHandsSettings();

  const MATCH_IMG_CANDIDATES = ["спичка.png", "Спичка.png", "руки/спичка.png", "руки/Спичка.png"];
  const HANDS_SHEET_CANDIDATES = ["руки.png", "Руки.png", "руки/руки.png", "руки/Руки.png"];

  const FRANTIC_SPEC = {
    depthBoost: 1.20,
    strikeFrac: 0.46,
    contactFrac: 0.12,
    retractKeep: 0.80,
    squashAmp: 0.042,
    reboundZ: 18,
    impactPx: 6.4,
    parallaxZoom: 0.024,
    blurMax: 1.9,
    darkHit: 0.80
  };

  /* --------------------------------------------------------------------------
   * 1. СОСТОЯНИЕ МОДУЛЯ И РЕСУРСЫ
   * ------------------------------------------------------------------------ */
  let isInitialized = false;
  let preloadPromise = null;

  const croppedAssets = {
    match: { url: "", canvas: null, ready: false },
    candle: { url: "", canvas: null, ready: false },
    knock: { url: "", canvas: null, ready: false }
  };

  // DOM-ссылки
  let stageEl = null;
  let knockShadowCanvas = null;
  let knockShadowCtx = null;
  let overlayLayerEl = null;

  let primaryPerspEl = null;
  let primaryRigEl = null;
  let primaryWrapEl = null;
  let primaryPropHolderEl = null;
  let primaryPropCanvas = null;
  let primaryPropCtx = null;
  let primaryImgEl = null;
  let primaryFallbackCanvas = null;

  let igniterPerspEl = null;
  let igniterRigEl = null;
  let igniterWrapEl = null;
  let igniterPropHolderEl = null;
  let igniterPropCanvas = null;
  let igniterPropCtx = null;
  let igniterImgEl = null;
  let igniterFallbackCanvas = null;

  // Текущее состояние отрисовки
  const state = {
    mode: "none", // "match" | "candle" | "kerosene" | "none" | "intro"
    visible: false,
    burnProgress: 0,
    lastMatchBurnProgress: 1,
    smoothTorchX: 0,
    smoothTorchY: 0,
    tiltDeg: 0,
    onLightingUpdate: null,
    lastExternalSyncAt: 0,
    activePrimaryAssetKey: "",
    activeIgniterAssetReady: false
  };

  const lightState = {
    x1280: 640,
    y1280: 360,
    radius640: HAND_CALIBRATION.match.light.radius,
    igniteScale: 1,
    active: false
  };

  // Активная анимация и таймеры
  let activeAnim = null; // { type: "match" | "matchExtinguish" | "candleIgnite" | "knock", ... }
  let knockResolve = null;
  let knockTargetLayerBg = null;
  let rafId = null;
  let fallbackIntervalId = null;

  // Состояние плавного покачивания руки при ходьбе
  let isWalkingNow = false;
  let walkBlend = 0;
  let lastWalkTickTime = 0;
  let walkObserver = null;

  /* --------------------------------------------------------------------------
   * 2. МАТЕМАТИКА И 1-В-1 РЕНДЕР ПРОПОВ ИЗ руки ред.html
   * ------------------------------------------------------------------------ */
  function lerp(a, b, t) { return a + (b - a) * t; }
  function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
  function easeInQuad(t) { t = clamp01(t); return t * t; }
  function easeInOutQuad(t) {
    t = clamp01(t);
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }
  function easeOutCubic(t) { return 1 - Math.pow(1 - clamp01(t), 3); }
  function easeInOutCubic(t) {
    t = clamp01(t);
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function drawRealisticFlame(ctx, x, y, scale, t) {
    if (scale <= 0.001) return;
    const sway = Math.sin(t * 13) * 2.2 + Math.cos(t * 21) * 1.1;
    const h = (24 + Math.sin(t * 18) * 2.8) * scale;
    const glow = ctx.createRadialGradient(x, y - 9 * scale, 2, x, y - 9 * scale, 40 * scale);
    glow.addColorStop(0, "rgba(255, 195, 85, 0.55)");
    glow.addColorStop(0.5, "rgba(255, 110, 20, 0.2)");
    glow.addColorStop(1, "rgba(255, 70, 0, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(x, y - 9 * scale, 40 * scale, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = "#ff8514";
    ctx.beginPath();
    ctx.moveTo(x - 6 * scale, y);
    ctx.quadraticCurveTo(x - 8.5 * scale, y - h * 0.5, x + sway, y - h);
    ctx.quadraticCurveTo(x + 8.5 * scale, y - h * 0.5, x + 6 * scale, y);
    ctx.closePath(); ctx.fill();

    ctx.fillStyle = "#fff5b8";
    ctx.beginPath();
    ctx.moveTo(x - 3 * scale, y);
    ctx.quadraticCurveTo(x - 4.2 * scale, y - h * 0.35, x + sway * 0.6, y - h * 0.7);
    ctx.quadraticCurveTo(x + 4.2 * scale, y - h * 0.35, x + 3 * scale, y);
    ctx.closePath(); ctx.fill();
  }

  function drawMatchSmoke(ctx, tipX, tipY, smokeProgress) {
    if (smokeProgress <= 0.001 || smokeProgress >= 0.999) return;
    ctx.save();
    for (let i = 0; i < 4; i++) {
      const wispP = clamp01((smokeProgress - i * 0.11) / 0.66);
      if (wispP <= 0.001 || wispP >= 0.999) continue;
      const sx = tipX + Math.sin(wispP * Math.PI * 2 + i * 1.55) * (3.5 + wispP * 7) + (i - 1.5) * 2.4;
      const sy = tipY - wispP * (28 + i * 6.5);
      const r = 2.6 + wispP * (8.5 + i * 1.3);
      const alpha = Math.sin(wispP * Math.PI) * 0.44;
      const g = ctx.createRadialGradient(sx, sy, r * 0.12, sx, sy, r);
      g.addColorStop(0, `rgba(205, 208, 214, ${alpha.toFixed(3)})`);
      g.addColorStop(0.55, `rgba(170, 175, 184, ${(alpha * 0.55).toFixed(3)})`);
      g.addColorStop(1, "rgba(150, 155, 165, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawMatchProp(ctx, width, height, burnProgress, flameScaleMult, clipBottomPx, t, smokeProgress) {
    ctx.clearRect(0, 0, width, height);
    const cx = width / 2;
    const p = Math.max(0, Math.min(1, burnProgress));
    const botY = 174, fullLen = 110, topY = botY - fullLen;
    const burnY = topY + p * 52;
    const clipY = Math.max(topY, botY - Math.max(0, clipBottomPx));

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width, clipY);
    ctx.clip();

    const woodGrad = ctx.createLinearGradient(cx - 3.5, burnY, cx + 3.5, burnY);
    woodGrad.addColorStop(0, "#b8864c");
    woodGrad.addColorStop(0.5, "#e0b478");
    woodGrad.addColorStop(1, "#9c6d36");
    ctx.fillStyle = woodGrad;
    ctx.fillRect(cx - 3.5, burnY, 7, botY - burnY);

    const charTopY = topY + p * 34;
    ctx.strokeStyle = "#171412"; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(cx, burnY);
    ctx.quadraticCurveTo(cx + 5 * p, (burnY + charTopY) * 0.5, cx + 8 * p, charTopY);
    ctx.stroke();

    ctx.fillStyle = "#29221e";
    ctx.beginPath(); ctx.arc(cx + 8 * p, charTopY, 3.8, 0, Math.PI * 2); ctx.fill();

    if (flameScaleMult > 0.01) {
      ctx.fillStyle = "#f94125";
      ctx.fillRect(cx - 3.5, burnY - 3, 7, 4);
    }
    ctx.restore();

    if (flameScaleMult > 0.01) {
      drawRealisticFlame(ctx, cx, burnY - 2, 0.95 * flameScaleMult, t);
    }

    if (smokeProgress > 0.001) {
      drawMatchSmoke(ctx, cx + 8 * p, charTopY, smokeProgress);
    }

    return { flameX: cx, flameY: burnY - 12 };
  }

  function drawCandleProp(ctx, width, height, burnProgress, wickGrow, clipBottomPx, t) {
    ctx.clearRect(0, 0, width, height);
    const cx = width / 2;
    const p = Math.max(0, Math.min(1, burnProgress));
    const botY = 174, maxH = 102, minH = 24;
    const curH = maxH - p * (maxH - minH);
    const topY = botY - curH;
    const clipY = Math.max(topY + 4, botY - Math.max(0, clipBottomPx));

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, width, clipY);
    ctx.clip();

    const waxGrad = ctx.createLinearGradient(cx - 14, topY, cx + 14, topY);
    waxGrad.addColorStop(0, "#cbbba0");
    waxGrad.addColorStop(0.45, "#f7f2e6");
    waxGrad.addColorStop(1, "#a8987e");
    ctx.fillStyle = waxGrad;
    ctx.fillRect(cx - 14, topY, 28, curH);

    ctx.fillStyle = "#eee7d8";
    ctx.beginPath();
    ctx.arc(cx - 9, topY + 12 + p * 10, 2.8, 0, Math.PI * 2);
    ctx.arc(cx + 8, topY + 19 + p * 8, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = "#1c1917"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx, topY); ctx.lineTo(cx, topY - 7); ctx.stroke();

    if (wickGrow > 0.01) {
      drawRealisticFlame(ctx, cx, topY - 6, 1.12 * wickGrow, t);
    }

    return { flameX: cx, flameY: topY - 16, wickX: cx, wickY: topY - 6 };
  }

  function computeIgniteScale(mode, now, timing) {
    if (mode === "match") {
      const p = Math.max(0, Math.min(1, (now - timing.matchStart) / 420));
      const eased = 1 - Math.pow(1 - p, 3);
      return 0.22 + 0.78 * eased;
    }
    if (mode === "candle") {
      if (now < timing.candleWickLitTime) {
        const pPre = Math.max(
          0,
          Math.min(1, (now - timing.candleIgniteStart) / Math.max(1, timing.candleWickLitTime - timing.candleIgniteStart))
        );
        return 0.32 + 0.24 * pPre;
      }
      const pGrow = Math.max(0, Math.min(1, (now - timing.candleWickLitTime) / 560));
      const eased = 1 - Math.pow(1 - pGrow, 3);
      return 0.56 + 0.44 * eased;
    }
    return 1;
  }

  /* --------------------------------------------------------------------------
   * 3. ИНЪЕКЦИЯ СТИЛЕЙ (<style id="hands-module-styles">)
   * ------------------------------------------------------------------------ */
  function injectStyles() {
    if (document.getElementById("hands-module-styles")) return;
    const style = document.createElement("style");
    style.id = "hands-module-styles";
    style.textContent = `
      /* Скрываем старую рисованную спичку/свечу, сохраняя невидимый drag-хитбокс 160x220 */
      body.hands-module-active #center-flame-canvas {
        opacity: 0 !important;
        width: 160px;
        height: 220px;
        margin-left: -80px;
        bottom: 0;
      }

      #hands-knock-shadow {
        position: absolute;
        inset: 0;
        width: 1280px;
        height: 720px;
        z-index: 3;
        pointer-events: none;
        display: none;
      }

      #hands-overlay-layer {
        position: absolute;
        inset: 0;
        z-index: 4;
        pointer-events: none;
        overflow: hidden;
        display: none;
      }

      .hands-rig-persp {
        position: absolute;
        left: 0;
        top: 0;
        width: 0;
        height: 0;
        pointer-events: none;
      }

      .hands-rig-container {
        position: absolute;
        left: 0;
        top: 0;
        transform-style: preserve-3d;
        will-change: transform;
        pointer-events: none;
      }

      .hand-visual-wrap {
        position: relative;
        display: block;
        width: 360px;
        height: 360px;
        transform-style: preserve-3d;
      }

      .hands-img-el {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        object-fit: contain;
        pointer-events: none;
        display: none;
        z-index: 2;
      }
      .hands-img-el.visible {
        display: block;
      }

      .hands-prop-holder {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 96px;
        height: 134px;
        margin-left: -48px;
        margin-top: -67px;
        transform-origin: center center;
        pointer-events: none;
      }
      .hands-prop-holder.layer-front {
        z-index: 4;
      }
      .hands-prop-holder.layer-back {
        z-index: 1;
      }

      .hands-prop-canvas {
        width: 96px;
        height: 134px;
        display: block;
        pointer-events: none;
      }

      .hands-settings-seg .sd-seg-btn {
        padding: 8px 6px;
        font-size: 11.5px;
        white-space: nowrap;
      }
    `;
    document.head.appendChild(style);
  }

  /* --------------------------------------------------------------------------
   * 4. ПОСТРОЕНИЕ DOM-СЛОЁВ ВНУТРИ #stage-16x9 (ДО #darkness-canvas)
   * ------------------------------------------------------------------------ */
  function createRigMarkup(prefix) {
    const persp = document.createElement("div");
    persp.id = `hands-${prefix}-persp`;
    persp.className = "hands-rig-persp";

    const rig = document.createElement("div");
    rig.id = `hands-${prefix}-rig`;
    rig.className = "hands-rig-container";

    const wrap = document.createElement("div");
    wrap.id = `hands-${prefix}-wrap`;
    wrap.className = "hand-visual-wrap";

    const propHolder = document.createElement("div");
    propHolder.id = `hands-${prefix}-prop-holder`;
    propHolder.className = "hands-prop-holder layer-front";

    const propCanvas = document.createElement("canvas");
    propCanvas.id = `hands-${prefix}-prop-canvas`;
    propCanvas.className = "hands-prop-canvas";
    propCanvas.width = 140;
    propCanvas.height = 180;
    propHolder.appendChild(propCanvas);

    const imgEl = document.createElement("img");
    imgEl.id = `hands-${prefix}-img`;
    imgEl.className = "hands-img-el";
    imgEl.alt = "";
    imgEl.draggable = false;

    wrap.appendChild(propHolder);
    wrap.appendChild(imgEl);
    rig.appendChild(wrap);
    persp.appendChild(rig);

    return { persp, rig, wrap, propHolder, propCanvas, imgEl };
  }

  function mountDom() {
    stageEl = document.getElementById("stage-16x9");
    if (!stageEl) return false;
    if (document.getElementById("hands-overlay-layer")) return true;

    const darknessCanvas = document.getElementById("darkness-canvas");

    knockShadowCanvas = document.createElement("canvas");
    knockShadowCanvas.id = "hands-knock-shadow";
    knockShadowCanvas.width = STAGE_W;
    knockShadowCanvas.height = STAGE_H;
    knockShadowCtx = knockShadowCanvas.getContext("2d");

    overlayLayerEl = document.createElement("div");
    overlayLayerEl.id = "hands-overlay-layer";

    const p = createRigMarkup("primary");
    primaryPerspEl = p.persp;
    primaryRigEl = p.rig;
    primaryWrapEl = p.wrap;
    primaryPropHolderEl = p.propHolder;
    primaryPropCanvas = p.propCanvas;
    primaryPropCtx = primaryPropCanvas.getContext("2d");
    primaryImgEl = p.imgEl;

    const ig = createRigMarkup("igniter");
    igniterPerspEl = ig.persp;
    igniterPerspEl.style.display = "none";
    igniterRigEl = ig.rig;
    igniterWrapEl = ig.wrap;
    igniterPropHolderEl = ig.propHolder;
    igniterPropCanvas = ig.propCanvas;
    igniterPropCtx = igniterPropCanvas.getContext("2d");
    igniterImgEl = ig.imgEl;

    overlayLayerEl.appendChild(primaryPerspEl);
    overlayLayerEl.appendChild(igniterPerspEl);

    if (darknessCanvas && darknessCanvas.parentNode === stageEl) {
      stageEl.insertBefore(knockShadowCanvas, darknessCanvas);
      stageEl.insertBefore(overlayLayerEl, darknessCanvas);
    } else {
      stageEl.appendChild(knockShadowCanvas);
      stageEl.appendChild(overlayLayerEl);
    }

    if (document.body) {
      document.body.classList.add("hands-module-active");
    }
    return true;
  }

  /* --------------------------------------------------------------------------
   * 5. ЗАГРУЗКА И ТОЧНАЯ ОБРЕЗКА ПРОЗРАЧНЫХ PNG ПО crop: [x1, y1, x2, y2]
   * ------------------------------------------------------------------------ */
  function loadFirstValidImage(candidates) {
    return new Promise((resolve) => {
      let idx = 0;
      function tryNext() {
        if (idx >= candidates.length) {
          resolve(null);
          return;
        }
        const url = encodeURI(candidates[idx++]);
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          const done = () => resolve({ img, url });
          if (typeof img.decode === "function") {
            img.decode().then(done).catch(done);
          } else {
            done();
          }
        };
        img.onerror = tryNext;
        img.src = url;
      }
      tryNext();
    });
  }

  function buildCroppedAsset(loaded, cropArr) {
    if (!loaded || !loaded.img) return { url: "", canvas: null, ready: false };
    const img = loaded.img;
    const x1 = Math.max(0, Math.min(99, cropArr[0]));
    const y1 = Math.max(0, Math.min(99, cropArr[1]));
    const x2 = Math.max(x1 + 1, Math.min(100, cropArr[2]));
    const y2 = Math.max(y1 + 1, Math.min(100, cropArr[3]));

    if (x1 === 0 && y1 === 0 && x2 === 100 && y2 === 100) {
      return { url: loaded.url, canvas: null, ready: true };
    }

    const sx = Math.round((x1 / 100) * img.naturalWidth);
    const sy = Math.round((y1 / 100) * img.naturalHeight);
    const sw = Math.max(1, Math.round(((x2 - x1) / 100) * img.naturalWidth));
    const sh = Math.max(1, Math.round(((y2 - y1) / 100) * img.naturalHeight));

    const c = document.createElement("canvas");
    c.width = sw;
    c.height = sh;
    const ctx = c.getContext("2d");
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);

    try {
      const dataUrl = c.toDataURL("image/png");
      return { url: dataUrl, canvas: null, ready: true };
    } catch (_) {
      // Фолбэк для file:// при строгом CORS: храним готовый offscreen canvas
      return { url: "", canvas: c, ready: true };
    }
  }

  function applyAssetToSlot(slotKey, imgEl, wrapEl, isIgniter) {
    const asset = croppedAssets[slotKey];
    let fbCanvas = isIgniter ? igniterFallbackCanvas : primaryFallbackCanvas;

    if (!asset || !asset.ready) {
      imgEl.classList.remove("visible");
      if (fbCanvas) fbCanvas.style.display = "none";
      return;
    }

    if (asset.url) {
      if (fbCanvas) fbCanvas.style.display = "none";
      if (imgEl.getAttribute("src") !== asset.url) {
        imgEl.src = asset.url;
      }
      imgEl.classList.add("visible");
    } else if (asset.canvas) {
      imgEl.classList.remove("visible");
      if (!fbCanvas) {
        fbCanvas = document.createElement("canvas");
        fbCanvas.className = "hands-img-el visible";
        wrapEl.appendChild(fbCanvas);
        if (isIgniter) igniterFallbackCanvas = fbCanvas;
        else primaryFallbackCanvas = fbCanvas;
      }
      fbCanvas.width = asset.canvas.width;
      fbCanvas.height = asset.canvas.height;
      fbCanvas.getContext("2d").drawImage(asset.canvas, 0, 0);
      fbCanvas.style.display = "block";
    }
  }

  function preloadAssets() {
    if (preloadPromise) return preloadPromise;
    preloadPromise = Promise.all([
      loadFirstValidImage(MATCH_IMG_CANDIDATES),
      loadFirstValidImage(HANDS_SHEET_CANDIDATES)
    ]).then(([matchLoaded, handsLoaded]) => {
      croppedAssets.match = buildCroppedAsset(matchLoaded, HAND_CALIBRATION.match.crop);
      croppedAssets.candle = buildCroppedAsset(handsLoaded, HAND_CALIBRATION.candle.crop);
      croppedAssets.knock = buildCroppedAsset(handsLoaded, HAND_CALIBRATION.knock.crop);

      // Обновляем отображение, если руки уже активны
      state.activePrimaryAssetKey = "";
      state.activeIgniterAssetReady = false;
      if (state.visible || (activeAnim && activeAnim.type === "knock")) {
        renderCurrentFrame(performance.now());
      }
      return {
        match: croppedAssets.match.ready,
        candle: croppedAssets.candle.ready,
        knock: croppedAssets.knock.ready
      };
    });
    return preloadPromise;
  }

  /* --------------------------------------------------------------------------
   * 6. ТРАНСФОРМЫ РИГА И ПРОЕКЦИЯ ТОЧКИ ПЛАМЕНИ (1-В-1 С руки ред.html)
   * ------------------------------------------------------------------------ */
  function applyRigTransform(perspEl, rigEl, propHolderEl, opts) {
    perspEl.style.left = `${opts.x.toFixed(1)}px`;
    perspEl.style.top = `${opts.y.toFixed(1)}px`;
    perspEl.style.perspective = opts.useScenePerspective ? "none" : `${opts.perspective}px`;
    perspEl.style.transformStyle = opts.useScenePerspective ? "preserve-3d" : "flat";

    const w = 360;
    const h = 360;
    const pivPxX = (opts.pivotX / 100) * w;
    const pivPxY = (opts.pivotY / 100) * h;

    rigEl.style.left = `${(-pivPxX).toFixed(1)}px`;
    rigEl.style.top = `${(-pivPxY).toFixed(1)}px`;
    rigEl.style.width = `${w}px`;
    rigEl.style.height = `${h}px`;
    rigEl.style.transformOrigin = `${opts.pivotX}% ${opts.pivotY}%`;

    const sx = opts.scale * opts.scaleX * (opts.flipX ? -1 : 1);
    const sy = opts.scale * opts.scaleY;
    const totalRotZ = opts.rotZ + (opts.tiltDeg || 0);

    rigEl.style.transform =
      `translate3d(${(opts.dragX || 0).toFixed(1)}px, ${(opts.dragY || 0).toFixed(1)}px, ${(opts.translateZ || 0).toFixed(1)}px) ` +
      `rotateX(${opts.rotX.toFixed(2)}deg) rotateY(${opts.rotY.toFixed(2)}deg) rotateZ(${totalRotZ.toFixed(2)}deg) ` +
      `scale3d(${sx.toFixed(4)}, ${sy.toFixed(4)}, 1)`;

    if (propHolderEl && opts.prop) {
      propHolderEl.style.display = "block";
      propHolderEl.classList.toggle("layer-front", opts.prop.layer !== "back");
      propHolderEl.classList.toggle("layer-back", opts.prop.layer === "back");
      propHolderEl.style.transform =
        `translate3d(${opts.prop.x.toFixed(1)}px, ${opts.prop.y.toFixed(1)}px, 0) ` +
        `rotate(${opts.prop.rotate.toFixed(2)}deg) scale(${opts.prop.scale.toFixed(4)})`;
    } else if (propHolderEl) {
      propHolderEl.style.display = "none";
    }
  }

  function getPropPointInStage(propCanvasEl, canvasX, canvasY) {
    if (!stageEl || !propCanvasEl) return { x: 640, y: 360 };
    const stageRect = stageEl.getBoundingClientRect();
    const propRect = propCanvasEl.getBoundingClientRect();
    if (stageRect.width < 1 || stageRect.height < 1 || propRect.width < 1 || propRect.height < 1) {
      return { x: 640, y: 360 };
    }
    const rx = canvasX / propCanvasEl.width;
    const ry = canvasY / propCanvasEl.height;
    const clientX = propRect.left + propRect.width * rx;
    const clientY = propRect.top + propRect.height * ry;
    return {
      x: ((clientX - stageRect.left) / stageRect.width) * STAGE_W,
      y: ((clientY - stageRect.top) / stageRect.height) * STAGE_H
    };
  }

  function computePropPointOffsetFromPivot(rigOpts, prop, canvasX, canvasY) {
    const px = (canvasX / 140) * 96;
    const py = (canvasY / 180) * 134;
    const dx0 = px - 48;
    const dy0 = py - 67;

    const sx0 = dx0 * prop.scale;
    const sy0 = dy0 * prop.scale;
    const propRad = (prop.rotate * Math.PI) / 180;
    const cosP = Math.cos(propRad);
    const sinP = Math.sin(propRad);
    const rx0 = sx0 * cosP - sy0 * sinP;
    const ry0 = sx0 * sinP + sy0 * cosP;

    const wrapX = 180 + prop.x + rx0;
    const wrapY = 180 + prop.y + ry0;

    const pivPxX = (rigOpts.pivotX / 100) * 360;
    const pivPxY = (rigOpts.pivotY / 100) * 360;
    const ux = wrapX - pivPxX;
    const uy = wrapY - pivPxY;

    const sx = rigOpts.scale * (rigOpts.scaleX || 1) * (rigOpts.flipX ? -1 : 1);
    const sy = rigOpts.scale * (rigOpts.scaleY || 1);
    const ux1 = ux * sx;
    const uy1 = uy * sy;

    const rigRad = (rigOpts.rotZ * Math.PI) / 180;
    const cosR = Math.cos(rigRad);
    const sinR = Math.sin(rigRad);
    return {
      x: ux1 * cosR - uy1 * sinR,
      y: ux1 * sinR + uy1 * cosR
    };
  }

  function computeExactCandleTouchPivot(burnProgress) {
    const c = HAND_CALIBRATION.candle;
    const m = HAND_CALIBRATION.match;
    const ci = HAND_CALIBRATION.candleIgnite;
    const p = clamp01(burnProgress);

    const topY = 174 - (102 - p * 78);
    const wickOff = computePropPointOffsetFromPivot({
      scale: c.scale,
      scaleX: c.scaleX,
      scaleY: c.scaleY,
      rotZ: c.rotZ,
      flipX: c.flipX,
      pivotX: c.pivotX,
      pivotY: c.pivotY
    }, c.prop, 70, topY - 6);

    const wickX = c.x + wickOff.x;
    const wickY = c.y + wickOff.y;

    const tipOff = computePropPointOffsetFromPivot({
      scale: ci.touch.scale,
      scaleX: m.scaleX,
      scaleY: m.scaleY,
      rotZ: ci.touch.rotZ,
      flipX: ci.touch.flipX,
      pivotX: m.pivotX,
      pivotY: m.pivotY
    }, m.prop, 70, 59.2);

    return {
      x: wickX - tipOff.x,
      y: wickY - tipOff.y
    };
  }

  function shouldWalkBobNow() {
    return (
      isWalkingNow &&
      handsSettings.walkBob !== "off" &&
      state.visible &&
      (state.mode === "match" || state.mode === "candle") &&
      !activeAnim &&
      !isUiPaused()
    );
  }

  function computeWalkBobOffset(now) {
    if (walkBlend <= 0.001) {
      return { dx: 0, dy: 0, rotZ: 0, rotX: 0 };
    }
    const preset = WALK_BOB_PRESETS[handsSettings.walkBob] || WALK_BOB_PRESETS.soft;
    const phase = (now / 720) * Math.PI * 2;
    const b = walkBlend;
    return {
      dx: Math.sin(phase) * preset.dx * b,
      dy: Math.abs(Math.cos(phase)) * preset.dy * b,
      rotZ: Math.sin(phase) * preset.rotZ * b,
      rotX: preset.rotX ? Math.sin(phase * 2) * preset.rotX * b : 0
    };
  }

  function evalMatchExtinguishAnim(now) {
    const a = activeAnim;
    const shakeMs = 260;
    const dropMs = 180;
    const totalMs = shakeMs + dropMs;
    const elapsed = Math.max(0, now - a.startTime);

    let dx = 0;
    let dy = 0;
    let dRotZ = 0;

    if (elapsed < shakeMs) {
      const k = clamp01(elapsed / shakeMs);
      const wave = Math.sin(k * Math.PI * 4);
      dx = wave * 22;
      dRotZ = wave * 18;
    } else {
      const k2 = clamp01((elapsed - shakeMs) / dropMs);
      dy = easeInQuad(k2) * 260;
    }

    const flameScale = 1 - clamp01(elapsed / 140);
    const igniteLightScale = 1 - clamp01(elapsed / 300);
    const smokeProgress = clamp01(elapsed / 400);
    const done = elapsed >= totalMs;

    return {
      dx,
      dy,
      dRotZ,
      flameScale,
      igniteLightScale,
      smokeProgress,
      done
    };
  }

  /* --------------------------------------------------------------------------
   * 7. 3 АНИМАЦИИ (MATCH arc_side / CANDLE side_smooth / KNOCK frantic)
   * ------------------------------------------------------------------------ */
  function evalMatchAnim(now) {
    const a = activeAnim;
    const duration = Math.max(120, a.duration);
    const p = clamp01((now - a.startTime) / duration);
    let dx = 0, dy = 0, dRotZ = 0, dRotX = 0, dRotY = 0, dScale = 1;
    let flameScale = 1, igniteLightScale = 1;

    // Точный пресет arc_side из руки ред.html
    if (p < 0.42) {
      const k = p / 0.42;
      const e = easeInOutCubic(k);
      dx = lerp(270, -28, e);
      dy = lerp(155, -24, e) - Math.sin(k * Math.PI) * 58;
      dRotZ = lerp(34, -14, e);
      dRotY = lerp(-22, 10, e);
      flameScale = k > 0.72 ? easeOutCubic((k - 0.72) / 0.28) * 1.25 : 0;
      igniteLightScale = k > 0.72
        ? computeIgniteScale("match", now, { matchStart: a.startTime + duration * 0.30 })
        : 0.06;
    } else {
      const k = easeOutCubic((p - 0.42) / 0.58);
      dx = lerp(-28, 0, k);
      dy = lerp(-24, 0, k);
      dRotZ = lerp(-14, 0, k);
      dRotY = lerp(10, 0, k);
      flameScale = 1 + Math.exp(-(p - 0.42) * 9) * 0.28;
      igniteLightScale = computeIgniteScale("match", now, { matchStart: a.startTime + duration * 0.30 });
    }

    const done = p >= 1;
    if (done) activeAnim = null;
    return { dx, dy, dRotZ, dRotX, dRotY, dScale, flameScale, igniteLightScale, done };
  }

  function evalCandleIgniteAnim(now) {
    const a = activeAnim;
    const ci = HAND_CALIBRATION.candleIgnite;
    const elapsed = now - a.startTime;

    const approachMs = Math.max(120, ci.timing.approachMs);
    const holdMs = Math.max(40, ci.timing.holdMs);
    const retractMs = Math.max(120, ci.timing.retractMs);
    const total = approachMs + holdMs + retractMs;

    let ix = ci.start.x;
    let iy = ci.start.y;
    let iRotZ = ci.start.rotZ;
    let iRotX = 0;
    let iRotY = 0;
    const iScale = ci.touch.scale;
    let igniterVisible = true;

    const exactTouch = computeExactCandleTouchPivot(state.burnProgress);
    const touchX = exactTouch.x;
    const touchY = exactTouch.y;

    // Точный пресет side_smooth из руки ред.html с аналитическим попаданием в фитиль
    if (elapsed < approachMs) {
      const k = clamp01(elapsed / approachMs);
      const e = easeInOutCubic(k);
      ix = lerp(ci.start.x, touchX, e);
      iy = lerp(ci.start.y, touchY, e);
      iRotZ = lerp(ci.start.rotZ, ci.touch.rotZ, e);
      iRotX = lerp(0, ci.touch.rotX, e);
      iRotY = lerp(0, ci.touch.rotY, e);
    } else if (elapsed < approachMs + holdMs) {
      const k = clamp01((elapsed - approachMs) / holdMs);
      const micro = Math.sin(k * Math.PI * 2) * 2.2;
      ix = touchX + micro;
      iy = touchY + Math.cos(k * Math.PI * 2) * 1.5;
      iRotZ = ci.touch.rotZ + micro * 0.6;
      iRotX = ci.touch.rotX;
      iRotY = ci.touch.rotY;
    } else if (elapsed < total) {
      const k = clamp01((elapsed - approachMs - holdMs) / retractMs);
      const e = easeInOutCubic(k);
      ix = lerp(touchX, ci.start.x, e);
      iy = lerp(touchY, ci.start.y, e);
      iRotZ = lerp(ci.touch.rotZ, ci.start.rotZ, e);
      iRotX = lerp(ci.touch.rotX, 0, e);
      iRotY = lerp(ci.touch.rotY, 0, e);
    } else {
      igniterVisible = false;
    }

    const effWickLitTime = a.startTime + ci.timing.wickLitMs;
    let wickGrow = 0;
    if (now >= effWickLitTime) {
      wickGrow = clamp01((now - effWickLitTime) / 380);
    }

    const igniteLightScale = computeIgniteScale("candle", now, {
      candleIgniteStart: a.startTime,
      candleWickLitTime: effWickLitTime
    });

    const done = elapsed >= total && now >= effWickLitTime + 580;
    if (done) activeAnim = null;

    return {
      igniterVisible,
      ix, iy, iRotZ, iRotX, iRotY, iScale,
      wickGrow,
      igniteLightScale,
      done
    };
  }

  function evalKnockAnim(now) {
    const a = activeAnim;
    const kCfg = HAND_CALIBRATION.knock;
    const pStart = kCfg.poses.start;
    const pWind = kCfg.poses.windup;
    const pHit = kCfg.poses.hit;
    const spec = FRANTIC_SPEC;
    const arcLift = Math.max(0, Math.min(45, kCfg.arcLift));

    const enterMs = 240;
    const exitMs = 280;
    const baseStrikeDur = Math.max(140, kCfg.hitMs);
    const basePauseDur = Math.max(0, kCfg.pauseMs);
    const count = Math.max(1, Math.min(8, Math.round(typeof a.count === "number" ? a.count : kCfg.count)));

    const segments = [];
    let cursor = enterMs;
    for (let i = 0; i < count; i++) {
      const retractKeep = i < count - 1 ? spec.retractKeep : 1.0;
      const strikeEndAbs = cursor + baseStrikeDur * spec.strikeFrac;
      segments.push({
        start: cursor,
        strikeDur: baseStrikeDur,
        pauseDur: basePauseDur,
        strikeEndAbs,
        end: cursor + baseStrikeDur + basePauseDur,
        intensity: 1.0,
        retractKeep
      });
      cursor += baseStrikeDur + basePauseDur;
    }

    const strikesEnd = cursor;
    const total = strikesEnd + exitMs;
    const elapsed = now - a.startTime;

    const blendPose = (A, B, t) => ({
      x: lerp(A.x, B.x, t),
      y: lerp(A.y, B.y, t),
      scale: lerp(A.scale, B.scale, t),
      scaleX: lerp(A.scaleX, B.scaleX, t),
      scaleY: lerp(A.scaleY, B.scaleY, t),
      rotZ: lerp(A.rotZ, B.rotZ, t),
      rotX: lerp(A.rotX, B.rotX, t),
      rotY: lerp(A.rotY, B.rotY, t),
      translateZ: lerp(A.translateZ || 0, B.translateZ || 0, t)
    });

    const wZ = pWind.z || 0;
    const hZ = pHit.z || 0;
    const boostedHitZ = wZ + (hZ - wZ) * spec.depthBoost;

    const wPose = {
      x: pWind.x, y: pWind.y, scale: pWind.scale,
      scaleX: pWind.scaleX, scaleY: pWind.scaleY,
      rotZ: pWind.rotZ, rotX: pWind.rotX, rotY: pWind.rotY,
      translateZ: wZ
    };
    const hPose = {
      x: pHit.x, y: pHit.y, scale: pHit.scale,
      scaleX: pHit.scaleX, scaleY: pHit.scaleY,
      rotZ: pHit.rotZ, rotX: Math.max(-60, Math.min(60, pHit.rotX)), rotY: pHit.rotY,
      translateZ: boostedHitZ
    };
    const startPoseZ = { ...pStart, translateZ: pStart.z || 0 };

    // Отдача двери/камеры на 120мс после каждого удара
    let doorShakeX = 0, doorShakeY = 0, doorImpactPulse = 0;
    for (let i = 0; i < segments.length; i++) {
      const dtImpact = elapsed - segments[i].strikeEndAbs;
      if (dtImpact >= 0 && dtImpact < 120) {
        const pImp = dtImpact / 120;
        const env = Math.exp(-pImp * 5.2);
        const osc = Math.cos(pImp * Math.PI * 3.5);
        const amp = spec.impactPx;
        doorShakeY += env * osc * amp;
        doorShakeX += env * Math.sin(pImp * Math.PI * 5) * amp * 0.42;
        doorImpactPulse = Math.max(doorImpactPulse, env);
      }
    }

    let pose;
    let proximity = 0;
    let shadowVis = 1;
    let speedBlur = 0;
    let finished = false;

    if (elapsed < enterMs) {
      const t = easeOutCubic(elapsed / enterMs);
      pose = blendPose(startPoseZ, wPose, t);
      proximity = 0;
      shadowVis = t;
    } else if (elapsed < strikesEnd) {
      let segIdx = segments.length - 1;
      for (let i = 0; i < segments.length; i++) {
        if (elapsed < segments[i].end) { segIdx = i; break; }
      }
      const seg = segments[segIdx];
      const inCycle = elapsed - seg.start;

      const fromPose = (segIdx > 0 && segments[segIdx - 1].retractKeep < 1)
        ? blendPose(hPose, wPose, segments[segIdx - 1].retractKeep)
        : wPose;
      const retPose = seg.retractKeep < 1 ? blendPose(hPose, wPose, seg.retractKeep) : wPose;

      const strikeEnd = seg.strikeDur * spec.strikeFrac;
      const contactEnd = seg.strikeDur * (spec.strikeFrac + spec.contactFrac);

      if (inCycle < strikeEnd) {
        const u = clamp01(inCycle / strikeEnd);
        const k = lerp(easeInQuad(u), easeInOutQuad(u), 0.35);
        pose = blendPose(fromPose, hPose, k);
        const arcSin = Math.sin(u * Math.PI);
        pose.y -= arcSin * arcLift;
        pose.rotZ += arcSin * 2;
        proximity = k;
        speedBlur = u > 0.42 ? Math.sin(((u - 0.42) / 0.58) * Math.PI) * spec.blurMax : 0;
      } else if (inCycle < contactEnd) {
        const k = clamp01((inCycle - strikeEnd) / Math.max(1, contactEnd - strikeEnd));
        const squash = Math.sin(k * Math.PI) * spec.squashAmp;
        pose = {
          ...hPose,
          scaleX: hPose.scaleX + squash,
          scaleY: hPose.scaleY - squash
        };
        proximity = 1;
        speedBlur = 0;
      } else if (inCycle < seg.strikeDur) {
        const u = clamp01((inCycle - contactEnd) / Math.max(1, seg.strikeDur - contactEnd));
        const k = easeOutCubic(u);
        pose = blendPose(hPose, retPose, k);
        const arcSin = Math.sin(u * Math.PI);
        pose.y += arcSin * arcLift * 0.65;
        pose.rotZ -= arcSin * 1.5;
        pose.translateZ += arcSin * spec.reboundZ;
        proximity = 1 - k * seg.retractKeep;
      } else {
        pose = { ...retPose };
        proximity = 1 - seg.retractKeep;
      }
      shadowVis = 1;
    } else if (elapsed < total) {
      const t = easeInOutCubic((elapsed - strikesEnd) / exitMs);
      pose = blendPose(wPose, startPoseZ, t);
      proximity = 0;
      shadowVis = 1 - t;
    } else {
      pose = { ...startPoseZ };
      proximity = 0;
      shadowVis = 0;
      finished = true;
    }

    const baseBgScale = 1.05;
    const bodyLunge = (proximity - 0.25) * spec.parallaxZoom;
    const bgScale = baseBgScale + bodyLunge + doorImpactPulse * 0.008;
    const bgX = (0.3 - proximity) * 5.5 + doorShakeX;
    const bgY = (0.3 - proximity) * 4.5 + doorShakeY;

    const brightness = lerp(1.06, spec.darkHit, clamp01(proximity));
    const contrast = lerp(1.04, 0.95, clamp01(proximity));

    return {
      ...pose,
      proximity: clamp01(proximity),
      shadowVis: clamp01(shadowVis),
      speedBlur,
      brightness,
      contrast,
      bgScale,
      bgX,
      bgY,
      doorImpactPulse,
      finished
    };
  }

  function renderKnockShadow(pose, proximity, shadowVis, bgX, bgY) {
    if (!knockShadowCtx || !knockShadowCanvas) return;
    knockShadowCtx.clearRect(0, 0, STAGE_W, STAGE_H);
    const vis = clamp01(shadowVis === undefined ? 1 : shadowVis);
    if (vis <= 0.005) return;

    const kCfg = HAND_CALIBRATION.knock;
    const pPersp = Math.max(200, kCfg.perspective || 820);
    const cxCam = STAGE_W * 0.5;
    const cyCam = STAGE_H * 0.45;

    const pivPxX = (kCfg.pivotX / 100) * 360;
    const pivPxY = (kCfg.pivotY / 100) * 360;
    const flipSign = kCfg.flipX ? -1 : 1;

    const lx0 = (180 - pivPxX) * pose.scale * (pose.scaleX || 1) * flipSign;
    const ly0 = (90 - pivPxY) * pose.scale * (pose.scaleY || 1);

    const rz = ((pose.rotZ || 0) * Math.PI) / 180;
    const rxRad = ((pose.rotX || 0) * Math.PI) / 180;
    const cosZ = Math.cos(rz), sinZ = Math.sin(rz);
    const lx1 = lx0 * cosZ - ly0 * sinZ;
    const ly1 = lx0 * sinZ + ly0 * cosZ;
    const ly2 = ly1 * Math.cos(rxRad);
    const lz2 = ly1 * Math.sin(rxRad);

    const knuckleWorldX = pose.x + lx1;
    const knuckleWorldY = pose.y + ly2;
    const knuckleWorldZ = (pose.translateZ || 0) + lz2;

    const proj = pPersp / Math.max(120, pPersp - knuckleWorldZ);
    const screenX = cxCam + (knuckleWorldX - cxCam) * proj + (bgX || 0);
    const screenY = cyCam + (knuckleWorldY - cyCam) * proj + (bgY || 0);

    const dist = 1 - clamp01(proximity);
    const offsetX = lerp(-4, -56, dist) * flipSign;
    const offsetY = lerp(6, 52, dist);
    const sx = screenX + offsetX;
    const sy = screenY + offsetY;

    const rx = Math.max(12, lerp(78, 156, dist) * (pose.scale * 0.72));
    const ry = Math.max(10, lerp(64, 132, dist) * (pose.scale * 0.72));
    const alpha = lerp(0.68, 0.20, dist) * vis;

    knockShadowCtx.save();
    knockShadowCtx.translate(sx, sy);
    knockShadowCtx.rotate(-0.15 * flipSign);
    knockShadowCtx.scale(1, ry / rx);
    const grad = knockShadowCtx.createRadialGradient(0, 0, rx * 0.08, 0, 0, rx);
    grad.addColorStop(0.00, `rgba(0, 0, 0, ${alpha.toFixed(3)})`);
    grad.addColorStop(0.42, `rgba(0, 0, 0, ${(alpha * 0.62).toFixed(3)})`);
    grad.addColorStop(0.74, `rgba(0, 0, 0, ${(alpha * 0.22).toFixed(3)})`);
    grad.addColorStop(1.00, "rgba(0, 0, 0, 0)");
    knockShadowCtx.fillStyle = grad;
    knockShadowCtx.beginPath();
    knockShadowCtx.arc(0, 0, rx, 0, Math.PI * 2);
    knockShadowCtx.fill();
    knockShadowCtx.restore();

    if (proximity > 0.62) {
      const coreK = (proximity - 0.62) / 0.38;
      const coreAlpha = coreK * 0.56 * vis;
      const crx = Math.max(8, rx * 0.58);
      const cry = Math.max(8, ry * 0.46);
      knockShadowCtx.save();
      knockShadowCtx.translate(screenX - 2 * flipSign, screenY + 4);
      knockShadowCtx.scale(1, cry / crx);
      const coreGrad = knockShadowCtx.createRadialGradient(0, 0, crx * 0.06, 0, 0, crx);
      coreGrad.addColorStop(0.00, `rgba(0, 0, 0, ${coreAlpha.toFixed(3)})`);
      coreGrad.addColorStop(0.55, `rgba(0, 0, 0, ${(coreAlpha * 0.45).toFixed(3)})`);
      coreGrad.addColorStop(1.00, "rgba(0, 0, 0, 0)");
      knockShadowCtx.fillStyle = coreGrad;
      knockShadowCtx.beginPath();
      knockShadowCtx.arc(0, 0, crx, 0, Math.PI * 2);
      knockShadowCtx.fill();
      knockShadowCtx.restore();
    }
  }

  /* --------------------------------------------------------------------------
   * 8. ОЧИСТКА СТУКА И ГЛАВНЫЙ КАДР РЕНДЕРА
   * ------------------------------------------------------------------------ */
  function getCurrentSceneLayerBg() {
    const slotA = document.getElementById("slot-a");
    const slotB = document.getElementById("slot-b");
    const cur = (slotA && slotA.classList.contains("current"))
      ? slotA
      : ((slotB && slotB.classList.contains("current")) ? slotB : null);
    return cur ? cur.querySelector(".layer-bg") : null;
  }

  function cleanupKnockEffects() {
    if (knockTargetLayerBg) {
      knockTargetLayerBg.style.transform = "";
      knockTargetLayerBg = null;
    }
    const allLayerBgs = document.querySelectorAll(".scene-slot .layer-bg");
    for (let i = 0; i < allLayerBgs.length; i++) {
      allLayerBgs[i].style.transform = "";
    }

    const vignette = document.getElementById("vignette");
    if (vignette) vignette.style.transform = "";

    if (primaryWrapEl) primaryWrapEl.style.filter = "";
    if (overlayLayerEl) {
      overlayLayerEl.style.perspective = "none";
      overlayLayerEl.style.perspectiveOrigin = "50% 50%";
    }
    if (knockShadowCtx) knockShadowCtx.clearRect(0, 0, STAGE_W, STAGE_H);
    if (knockShadowCanvas) knockShadowCanvas.style.display = "none";
  }

  function resolveKnockPromise() {
    if (knockResolve) {
      const fn = knockResolve;
      knockResolve = null;
      fn();
    }
  }

  function isUiPaused() {
    if (document.hidden) return true;
    const ochko = document.getElementById("ochko-modal-wrap");
    if (ochko && ochko.classList.contains("visible")) return true;
    if (window.DiaryModule && typeof window.DiaryModule.isOpen === "function" && window.DiaryModule.isOpen()) {
      return true;
    }
    const menuTopBtn = document.getElementById("menu-top-btn");
    if (menuTopBtn && !menuTopBtn.classList.contains("visible")) return true;
    return false;
  }

  function renderCurrentFrame(now) {
    if (!isInitialized || !overlayLayerEl) return;
    const t = now * 0.001;

    // 1) Активный 5-слойный стук кулаком (приоритет над спичкой/свечой)
    if (activeAnim && activeAnim.type === "knock") {
      if (state.activePrimaryAssetKey !== "knock") {
        applyAssetToSlot("knock", primaryImgEl, primaryWrapEl, false);
        state.activePrimaryAssetKey = "knock";
      }
      igniterPerspEl.style.display = "none";
      overlayLayerEl.style.display = "block";
      knockShadowCanvas.style.display = "block";

      const kCfg = HAND_CALIBRATION.knock;
      const pose = evalKnockAnim(now);

      if (pose.finished) {
        activeAnim = null;
        cleanupKnockEffects();
        state.activePrimaryAssetKey = "";
        stopRafLoop();
        // Восстанавливаем предыдущий видимый режим (спичка/свеча)
        if (state.visible && (state.mode === "match" || state.mode === "candle")) {
          renderCurrentFrame(now);
          ensureIdleFallbackInterval();
        } else {
          overlayLayerEl.style.display = "none";
        }
        resolveKnockPromise();
        return;
      }

      overlayLayerEl.style.perspective = `${kCfg.perspective}px`;
      overlayLayerEl.style.perspectiveOrigin = "50% 45%";

      applyRigTransform(primaryPerspEl, primaryRigEl, primaryPropHolderEl, {
        x: pose.x,
        y: pose.y,
        scale: pose.scale,
        scaleX: pose.scaleX,
        scaleY: pose.scaleY,
        rotZ: pose.rotZ,
        rotX: pose.rotX,
        rotY: pose.rotY,
        perspective: kCfg.perspective,
        useScenePerspective: true,
        flipX: kCfg.flipX,
        pivotX: kCfg.pivotX,
        pivotY: kCfg.pivotY,
        dragX: 0,
        dragY: 0,
        translateZ: pose.translateZ || 0,
        tiltDeg: 0,
        prop: null
      });

      renderKnockShadow(pose, pose.proximity, pose.shadowVis, pose.bgX, pose.bgY);

      const curBg = getCurrentSceneLayerBg();
      if (curBg !== knockTargetLayerBg) {
        if (knockTargetLayerBg) knockTargetLayerBg.style.transform = "";
        knockTargetLayerBg = curBg;
      }
      if (knockTargetLayerBg) {
        knockTargetLayerBg.style.transform = `translate3d(${pose.bgX.toFixed(2)}px, ${pose.bgY.toFixed(2)}px, 0) scale(${pose.bgScale.toFixed(4)})`;
      }
      const vignette = document.getElementById("vignette");
      if (vignette) {
        vignette.style.transform = `translate3d(${(pose.bgX * 0.4).toFixed(2)}px, ${(pose.bgY * 0.4).toFixed(2)}px, 0) scale(${(1.02 + pose.doorImpactPulse * 0.012).toFixed(4)})`;
      }

      const blurStr = pose.speedBlur > 0.15 ? ` blur(${pose.speedBlur.toFixed(2)}px)` : "";
      primaryWrapEl.style.filter = `brightness(${pose.brightness.toFixed(3)}) contrast(${pose.contrast.toFixed(3)})${blurStr}`;
      return;
    }

    // 1.5) Активная анимация тушения спички встряхиванием (440мс)
    if (activeAnim && activeAnim.type === "matchExtinguish") {
      const extRes = evalMatchExtinguishAnim(now);
      if (extRes.done) {
        activeAnim = null;
        lightState.igniteScale = 0;
        lightState.active = false;
        if (!state.visible || (state.mode !== "match" && state.mode !== "candle")) {
          overlayLayerEl.style.display = "none";
          igniterPerspEl.style.display = "none";
        }
        return;
      }

      if (state.activePrimaryAssetKey !== "match") {
        applyAssetToSlot("match", primaryImgEl, primaryWrapEl, false);
        state.activePrimaryAssetKey = "match";
      }
      overlayLayerEl.style.display = "block";
      overlayLayerEl.style.perspective = "none";
      overlayLayerEl.style.perspectiveOrigin = "50% 50%";
      igniterPerspEl.style.display = "none";

      const m = HAND_CALIBRATION.match;
      const extBurn = typeof activeAnim.burnProgress === "number" ? activeAnim.burnProgress : state.burnProgress;
      const flamePt = drawMatchProp(
        primaryPropCtx,
        140,
        180,
        extBurn,
        extRes.flameScale,
        m.prop.clipBottom,
        t,
        extRes.smokeProgress
      );

      applyRigTransform(primaryPerspEl, primaryRigEl, primaryPropHolderEl, {
        x: m.x + extRes.dx,
        y: m.y + extRes.dy,
        scale: m.scale,
        scaleX: m.scaleX,
        scaleY: m.scaleY,
        rotZ: m.rotZ + extRes.dRotZ,
        rotX: m.rotX,
        rotY: m.rotY,
        perspective: m.perspective,
        useScenePerspective: false,
        flipX: m.flipX,
        pivotX: m.pivotX,
        pivotY: m.pivotY,
        dragX: state.smoothTorchX,
        dragY: state.smoothTorchY,
        translateZ: 0,
        tiltDeg: state.tiltDeg,
        prop: m.prop
      });

      const stageFlame = getPropPointInStage(primaryPropCanvas, flamePt.flameX, flamePt.flameY);
      lightState.x1280 = stageFlame.x + m.light.offsetX;
      lightState.y1280 = stageFlame.y + m.light.offsetY;
      lightState.radius640 = m.light.radius;
      lightState.igniteScale = extRes.igniteLightScale;
      lightState.active = extRes.igniteLightScale > 0.01;
      return;
    }

    // 2) Керосиновая лампа / выключено / скрыто
    if (!state.visible || (state.mode !== "match" && state.mode !== "candle")) {
      overlayLayerEl.style.display = "none";
      igniterPerspEl.style.display = "none";

      if (state.mode === "kerosene") {
        lightState.x1280 = 640 + state.smoothTorchX;
        lightState.y1280 = 360 + state.smoothTorchY;
        lightState.radius640 = KEROSENE_RADIUS_640;
        lightState.igniteScale = 1;
        lightState.active = true;
      } else {
        lightState.active = false;
        lightState.igniteScale = 1;
      }
      return;
    }

    // 3) Рука со спичкой
    overlayLayerEl.style.display = "block";
    overlayLayerEl.style.perspective = "none";
    overlayLayerEl.style.perspectiveOrigin = "50% 50%";

    if (state.mode === "match") {
      if (state.activePrimaryAssetKey !== "match") {
        applyAssetToSlot("match", primaryImgEl, primaryWrapEl, false);
        state.activePrimaryAssetKey = "match";
      }
      igniterPerspEl.style.display = "none";

      const m = HAND_CALIBRATION.match;
      let animRes = { dx: 0, dy: 0, dRotZ: 0, dRotX: 0, dRotY: 0, dScale: 1, flameScale: 1, igniteLightScale: 1, done: true };
      if (activeAnim && activeAnim.type === "match") {
        animRes = evalMatchAnim(now);
      }

      const bob = computeWalkBobOffset(now);
      const flamePt = drawMatchProp(primaryPropCtx, 140, 180, state.burnProgress, animRes.flameScale, m.prop.clipBottom, t, 0);
      applyRigTransform(primaryPerspEl, primaryRigEl, primaryPropHolderEl, {
        x: m.x + animRes.dx + bob.dx,
        y: m.y + animRes.dy + bob.dy,
        scale: m.scale * animRes.dScale,
        scaleX: m.scaleX,
        scaleY: m.scaleY,
        rotZ: m.rotZ + animRes.dRotZ + bob.rotZ,
        rotX: m.rotX + animRes.dRotX + bob.rotX,
        rotY: m.rotY + animRes.dRotY,
        perspective: m.perspective,
        useScenePerspective: false,
        flipX: m.flipX,
        pivotX: m.pivotX,
        pivotY: m.pivotY,
        dragX: state.smoothTorchX,
        dragY: state.smoothTorchY,
        translateZ: 0,
        tiltDeg: state.tiltDeg,
        prop: m.prop
      });

      const stageFlame = getPropPointInStage(primaryPropCanvas, flamePt.flameX, flamePt.flameY);
      lightState.x1280 = stageFlame.x + m.light.offsetX;
      lightState.y1280 = stageFlame.y + m.light.offsetY;
      lightState.radius640 = m.light.radius;
      lightState.igniteScale = animRes.igniteLightScale;
      lightState.active = animRes.flameScale > 0.01;
      return;
    }

    // 4) Рука со свечой (+ двухручный поджиг спичкой)
    if (state.mode === "candle") {
      if (state.activePrimaryAssetKey !== "candle") {
        applyAssetToSlot("candle", primaryImgEl, primaryWrapEl, false);
        state.activePrimaryAssetKey = "candle";
      }

      const c = HAND_CALIBRATION.candle;
      const m = HAND_CALIBRATION.match;
      const ci = HAND_CALIBRATION.candleIgnite;

      let wickGrow = 1;
      let igniteLightScale = 1;
      let showIgniter = false;
      let igPose = null;

      if (activeAnim && activeAnim.type === "candleIgnite") {
        const res = evalCandleIgniteAnim(now);
        wickGrow = res.wickGrow;
        igniteLightScale = res.igniteLightScale;
        showIgniter = res.igniterVisible;
        igPose = {
          x: res.ix,
          y: res.iy,
          rotZ: res.iRotZ,
          rotX: res.iRotX,
          rotY: res.iRotY,
          scale: res.iScale
        };
      }

      const bob = computeWalkBobOffset(now);
      const candlePt = drawCandleProp(primaryPropCtx, 140, 180, state.burnProgress, wickGrow, c.prop.clipBottom, t);
      applyRigTransform(primaryPerspEl, primaryRigEl, primaryPropHolderEl, {
        x: c.x + bob.dx,
        y: c.y + bob.dy,
        scale: c.scale,
        scaleX: c.scaleX,
        scaleY: c.scaleY,
        rotZ: c.rotZ + bob.rotZ,
        rotX: c.rotX + bob.rotX,
        rotY: c.rotY,
        perspective: c.perspective,
        useScenePerspective: false,
        flipX: c.flipX,
        pivotX: c.pivotX,
        pivotY: c.pivotY,
        dragX: state.smoothTorchX,
        dragY: state.smoothTorchY,
        translateZ: 0,
        tiltDeg: state.tiltDeg,
        prop: c.prop
      });

      const candleStageFlame = getPropPointInStage(primaryPropCanvas, candlePt.flameX, candlePt.flameY);

      if (showIgniter && igPose) {
        if (!state.activeIgniterAssetReady && croppedAssets.match.ready) {
          applyAssetToSlot("match", igniterImgEl, igniterWrapEl, true);
          state.activeIgniterAssetReady = true;
        }
        igniterPerspEl.style.display = "block";

        const matchPt = drawMatchProp(igniterPropCtx, 140, 180, 0.08, 0.92, m.prop.clipBottom, t);
        applyRigTransform(igniterPerspEl, igniterRigEl, igniterPropHolderEl, {
          x: igPose.x,
          y: igPose.y,
          scale: igPose.scale,
          scaleX: m.scaleX,
          scaleY: m.scaleY,
          rotZ: igPose.rotZ,
          rotX: igPose.rotX,
          rotY: igPose.rotY,
          perspective: m.perspective,
          useScenePerspective: false,
          flipX: ci.touch.flipX,
          pivotX: m.pivotX,
          pivotY: m.pivotY,
          dragX: state.smoothTorchX,
          dragY: state.smoothTorchY,
          translateZ: 0,
          tiltDeg: 0,
          prop: m.prop
        });

        const igStageFlame = getPropPointInStage(igniterPropCanvas, matchPt.flameX, matchPt.flameY);
        if (wickGrow < 0.15) {
          lightState.x1280 = igStageFlame.x + c.light.offsetX;
          lightState.y1280 = igStageFlame.y + c.light.offsetY;
        } else {
          lightState.x1280 = candleStageFlame.x + c.light.offsetX;
          lightState.y1280 = candleStageFlame.y + c.light.offsetY;
        }
      } else {
        igniterPerspEl.style.display = "none";
        lightState.x1280 = candleStageFlame.x + c.light.offsetX;
        lightState.y1280 = candleStageFlame.y + c.light.offsetY;
      }

      lightState.radius640 = c.light.radius;
      lightState.igniteScale = igniteLightScale;
      lightState.active = wickGrow > 0.01 || showIgniter;
    }
  }

  /* --------------------------------------------------------------------------
   * 9. ГИБРИДНЫЙ ЦИКЛ (rAF ТОЛЬКО ДЛЯ АНИМАЦИЙ + 75мс ФОЛБЭК В ПОКОЕ)
   * ------------------------------------------------------------------------ */
  function stopRafLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function stopFallbackInterval() {
    if (fallbackIntervalId !== null) {
      clearInterval(fallbackIntervalId);
      fallbackIntervalId = null;
    }
  }

  function needsRafLoop() {
    if (activeAnim) return true;
    if (shouldWalkBobNow()) return true;
    if (walkBlend > 0.001 && state.visible && (state.mode === "match" || state.mode === "candle") && !isUiPaused()) {
      return true;
    }
    return false;
  }

  function ensureIdleFallbackInterval() {
    if (fallbackIntervalId !== null) return;
    if (!state.visible || (state.mode !== "match" && state.mode !== "candle")) return;
    if (needsRafLoop()) return;

    fallbackIntervalId = setInterval(() => {
      if (needsRafLoop() || !state.visible || (state.mode !== "match" && state.mode !== "candle")) {
        stopFallbackInterval();
        return;
      }
      if (isUiPaused()) {
        stopFallbackInterval();
        return;
      }
      const now = performance.now();
      // Перерисовываем только если игра сама не вызвала syncFrame за последние 150мс
      if (now - state.lastExternalSyncAt >= 150) {
        renderCurrentFrame(now);
      }
    }, 75);
  }

  function rafTick(now) {
    rafId = null;
    if (document.hidden) {
      lastWalkTickTime = 0;
      return;
    }

    const dt = lastWalkTickTime > 0 ? Math.min(80, Math.max(0, now - lastWalkTickTime)) : 16;
    lastWalkTickTime = now;

    const wantBob = shouldWalkBobNow();
    if (wantBob) {
      walkBlend = Math.min(1, walkBlend + dt / 180);
    } else if (walkBlend > 0) {
      walkBlend = Math.max(0, walkBlend - dt / 220);
    }

    if (!activeAnim && !wantBob && walkBlend <= 0.001) {
      walkBlend = 0;
      lastWalkTickTime = 0;
      if (state.visible && (state.mode === "match" || state.mode === "candle")) {
        renderCurrentFrame(now);
        if (typeof state.onLightingUpdate === "function") {
          try { state.onLightingUpdate(now); } catch (_) {}
        }
      }
      ensureIdleFallbackInterval();
      return;
    }

    const wasLightingAnim = Boolean(
      activeAnim && (
        activeAnim.type === "match" ||
        activeAnim.type === "matchExtinguish" ||
        activeAnim.type === "candleIgnite"
      )
    );
    const wasWalkBobbing = walkBlend > 0.001 && (!activeAnim || activeAnim.type !== "knock");

    renderCurrentFrame(now);

    if ((wasLightingAnim || wasWalkBobbing) && typeof state.onLightingUpdate === "function") {
      try {
        state.onLightingUpdate(now);
      } catch (_) {}
    }

    if (needsRafLoop() && !document.hidden) {
      rafId = requestAnimationFrame(rafTick);
    } else {
      lastWalkTickTime = 0;
      ensureIdleFallbackInterval();
    }
  }

  function startRafLoop() {
    stopFallbackInterval();
    if (rafId !== null || document.hidden || !needsRafLoop()) return;
    lastWalkTickTime = performance.now();
    rafId = requestAnimationFrame(rafTick);
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopRafLoop();
      stopFallbackInterval();
      lastWalkTickTime = 0;
    } else if (needsRafLoop()) {
      startRafLoop();
    } else if (state.visible && (state.mode === "match" || state.mode === "candle")) {
      ensureIdleFallbackInterval();
    }
  });

  /* --------------------------------------------------------------------------
   * 10. ПУБЛИЧНЫЙ API window.HandsModule
   * ------------------------------------------------------------------------ */
  function syncFrame(opts) {
    if (!isInitialized) init();
    const o = opts && typeof opts === "object" ? opts : {};
    const now = typeof o.now === "number" ? o.now : performance.now();
    state.lastExternalSyncAt = now;

    if (typeof o.mode === "string") state.mode = o.mode;
    if (typeof o.burnProgress === "number" && Number.isFinite(o.burnProgress)) {
      state.burnProgress = clamp01(o.burnProgress);
      if (state.mode === "match") {
        state.lastMatchBurnProgress = state.burnProgress;
      }
    }
    if (typeof o.smoothTorchX === "number" && Number.isFinite(o.smoothTorchX)) {
      state.smoothTorchX = o.smoothTorchX;
    }
    if (typeof o.smoothTorchY === "number" && Number.isFinite(o.smoothTorchY)) {
      state.smoothTorchY = o.smoothTorchY;
    }
    if (typeof o.tiltDeg === "number" && Number.isFinite(o.tiltDeg)) {
      state.tiltDeg = o.tiltDeg;
    }
    if (typeof o.visible === "boolean") {
      state.visible = o.visible;
    }
    if (typeof o.onLightingUpdate === "function") {
      state.onLightingUpdate = o.onLightingUpdate;
    }

    // Во время стука не перебиваем кулак (запомнили mode/visible и восстановим после стука)
    if (activeAnim && activeAnim.type === "knock") return;

    // Во время тушения спички даём анимации доиграть, если только не зажгли новый свет
    if (activeAnim && activeAnim.type === "matchExtinguish") {
      if (state.visible && (state.mode === "match" || state.mode === "candle")) {
        activeAnim = null;
      } else {
        return;
      }
    }

    if (!state.visible) {
      if (activeAnim) {
        activeAnim = null;
        stopRafLoop();
      }
      walkBlend = 0;
      stopFallbackInterval();
    }

    stopFallbackInterval();
    renderCurrentFrame(now);
    if (needsRafLoop()) {
      startRafLoop();
    }
  }

  function setVisible(visible) {
    if (!isInitialized) init();
    state.visible = Boolean(visible);
    if (activeAnim && activeAnim.type === "knock") return;
    if (activeAnim && activeAnim.type === "matchExtinguish" && !state.visible) return;

    if (!state.visible) {
      if (activeAnim) {
        activeAnim = null;
        stopRafLoop();
      }
      walkBlend = 0;
      stopFallbackInterval();
      if (overlayLayerEl) overlayLayerEl.style.display = "none";
      if (igniterPerspEl) igniterPerspEl.style.display = "none";
    } else {
      renderCurrentFrame(performance.now());
      if (needsRafLoop()) {
        startRafLoop();
      } else if (state.mode === "match" || state.mode === "candle") {
        ensureIdleFallbackInterval();
      }
    }
  }

  function triggerMatchIgnite(nowOverride) {
    if (!isInitialized) init();
    preloadAssets();
    const now = typeof nowOverride === "number" ? nowOverride : performance.now();
    if (activeAnim && activeAnim.type === "knock") stopKnock();

    state.mode = "match";
    state.visible = true;
    state.lastMatchBurnProgress = 0;
    activeAnim = {
      type: "match",
      preset: HAND_CALIBRATION.match.anim.preset,
      startTime: now,
      duration: HAND_CALIBRATION.match.anim.durationMs
    };
    renderCurrentFrame(now);
    startRafLoop();
  }

  function triggerMatchExtinguish(nowOverride, burnOverride) {
    if (!isInitialized) init();
    preloadAssets();
    const now = typeof nowOverride === "number" ? nowOverride : performance.now();
    if (activeAnim && activeAnim.type === "knock") stopKnock();

    const burnVal = (typeof burnOverride === "number" && Number.isFinite(burnOverride))
      ? clamp01(burnOverride)
      : (state.mode === "match" ? state.burnProgress : (state.lastMatchBurnProgress > 0.05 ? state.lastMatchBurnProgress : 1));

    walkBlend = 0;
    activeAnim = {
      type: "matchExtinguish",
      startTime: now,
      burnProgress: burnVal
    };
    renderCurrentFrame(now);
    if (typeof state.onLightingUpdate === "function") {
      try { state.onLightingUpdate(now); } catch (_) {}
    }
    startRafLoop();
  }

  function triggerCandleIgnite(nowOverride) {
    if (!isInitialized) init();
    preloadAssets();
    const now = typeof nowOverride === "number" ? nowOverride : performance.now();
    if (activeAnim && activeAnim.type === "knock") stopKnock();

    state.mode = "candle";
    state.visible = true;
    activeAnim = {
      type: "candleIgnite",
      preset: HAND_CALIBRATION.candleIgnite.preset,
      startTime: now
    };
    renderCurrentFrame(now);
    startRafLoop();
  }

  function playKnock(opts) {
    if (!isInitialized) init();
    preloadAssets();
    if (activeAnim && activeAnim.type === "knock") {
      stopKnock();
    }
    const strikeCount = (opts && typeof opts.count === "number")
      ? Math.max(1, Math.min(8, Math.round(opts.count)))
      : HAND_CALIBRATION.knock.count;
    const now = performance.now();
    activeAnim = {
      type: "knock",
      preset: HAND_CALIBRATION.knock.preset,
      count: strikeCount,
      startTime: now
    };

    return new Promise((resolve) => {
      knockResolve = resolve;
      renderCurrentFrame(now);
      startRafLoop();
    });
  }

  function stopKnock() {
    const wasKnock = Boolean(activeAnim && activeAnim.type === "knock");
    if (!wasKnock && !knockResolve) return;

    activeAnim = null;
    stopRafLoop();
    cleanupKnockEffects();
    state.activePrimaryAssetKey = "";

    if (state.visible && (state.mode === "match" || state.mode === "candle")) {
      renderCurrentFrame(performance.now());
      ensureIdleFallbackInterval();
    } else if (overlayLayerEl) {
      overlayLayerEl.style.display = "none";
    }
    resolveKnockPromise();
  }

  function getLightState() {
    return {
      x1280: lightState.x1280,
      y1280: lightState.y1280,
      radius640: lightState.radius640,
      igniteScale: lightState.igniteScale,
      active: lightState.active
    };
  }

  function reset() {
    stopKnock();
    activeAnim = null;
    walkBlend = 0;
    lastWalkTickTime = 0;
    stopRafLoop();
    stopFallbackInterval();
    cleanupKnockEffects();

    state.mode = "none";
    state.visible = false;
    state.burnProgress = 0;
    state.lastMatchBurnProgress = 1;
    state.smoothTorchX = 0;
    state.smoothTorchY = 0;
    state.tiltDeg = 0;
    state.activePrimaryAssetKey = "";

    lightState.x1280 = 640;
    lightState.y1280 = 360;
    lightState.radius640 = HAND_CALIBRATION.match.light.radius;
    lightState.igniteScale = 1;
    lightState.active = false;

    if (overlayLayerEl) overlayLayerEl.style.display = "none";
    if (igniterPerspEl) igniterPerspEl.style.display = "none";
    if (knockShadowCanvas) knockShadowCanvas.style.display = "none";
  }

  function syncWalkBobSettingsButtons() {
    const modal = document.getElementById("settings-modal");
    if (!modal) return;
    modal.querySelectorAll("[data-hands-setting='walkBob']").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-hands-value") === handsSettings.walkBob);
    });
  }

  function setWalkBob(mode) {
    if (!VALID_WALK_BOBS.includes(mode)) return handsSettings.walkBob;
    handsSettings.walkBob = mode;
    saveHandsSettings(handsSettings);
    syncWalkBobSettingsButtons();

    if (mode === "off") {
      walkBlend = 0;
      if (state.visible && (state.mode === "match" || state.mode === "candle") && !activeAnim) {
        renderCurrentFrame(performance.now());
      }
    } else if (needsRafLoop()) {
      startRafLoop();
    }
    return handsSettings.walkBob;
  }

  function tryInjectHandsSettingsControls() {
    const bodyEl = document.querySelector("#settings-modal .sd-settings-body");
    if (!bodyEl) return false;
    if (bodyEl.querySelector(".hands-injected-setting")) {
      syncWalkBobSettingsButtons();
      return true;
    }

    const row = document.createElement("div");
    row.className = "sd-setting-row hands-injected-setting";

    const label = document.createElement("div");
    label.className = "sd-setting-label";
    label.textContent = "Покачивание руки";

    const group = document.createElement("div");
    group.className = "sd-seg-group hands-settings-seg";

    WALK_BOB_OPTIONS.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sd-seg-btn";
      btn.textContent = opt.label;
      btn.setAttribute("data-hands-setting", "walkBob");
      btn.setAttribute("data-hands-value", opt.value);
      btn.addEventListener("click", () => {
        setWalkBob(opt.value);
      });
      group.appendChild(btn);
    });

    row.appendChild(label);
    row.appendChild(group);
    bodyEl.appendChild(row);
    syncWalkBobSettingsButtons();
    return true;
  }

  function mountSettingsIntegration() {
    if (tryInjectHandsSettingsControls()) return;
    const host = document.getElementById("stage-16x9") || document.body;
    if (!host) return;
    const mo = new MutationObserver(() => {
      if (tryInjectHandsSettingsControls()) {
        mo.disconnect();
      }
    });
    mo.observe(host, { childList: true, subtree: true });
  }

  function attachWalkObserver() {
    if (!document.body || walkObserver) return;
    isWalkingNow = document.body.classList.contains("is-walking");
    walkObserver = new MutationObserver(() => {
      const nextWalk = document.body.classList.contains("is-walking");
      if (nextWalk === isWalkingNow) return;
      isWalkingNow = nextWalk;
      if (needsRafLoop()) {
        startRafLoop();
      }
    });
    walkObserver.observe(document.body, { attributes: true, attributeFilter: ["class"] });
  }

  window.HandsModule = {
    HAND_CALIBRATION,
    preload: preloadAssets,
    isActive: () => Boolean(isInitialized),
    isAnimating: () => Boolean(activeAnim),
    isExtinguishing: () => Boolean(activeAnim && activeAnim.type === "matchExtinguish"),
    setVisible,
    syncFrame,
    renderFrame: syncFrame,
    triggerMatchIgnite,
    triggerMatchExtinguish,
    triggerCandleIgnite,
    playKnock,
    stopKnock,
    getLightState,
    setWalkBob,
    getSettings: () => ({ walkBob: handsSettings.walkBob }),
    reset
  };

  /* --------------------------------------------------------------------------
   * 11. ИНИЦИАЛИЗАЦИЯ
   * ------------------------------------------------------------------------ */
  function init() {
    if (isInitialized) return;
    injectStyles();
    if (!mountDom()) return;
    isInitialized = true;
    attachWalkObserver();
    mountSettingsIntegration();
    preloadAssets();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();