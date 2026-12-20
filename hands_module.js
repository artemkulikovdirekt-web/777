/* ============================================================================
 * KOLA PATHOGEN — hands_module.js
 * Автономный модуль рук от первого лица:
 *   - Рука со спичкой (robe / coat) + чирк по дуге сбоку (arc_side, 1500ms) + тушение с дымом
 *   - Рука со свечой (robe / coat, crop 0..62%) + 2-ручный поджиг (side_smooth)
 *   - Кулак (crop 47..100%) + 5-слойный 3D-стук (frantic, 4 удара)
 *   - 3D-наручные часы (robe / coat): часовая и минутная стрелки + круглое стекло + блик
 *   - Гибридный цикл (rAF только во время анимаций/часов, 0% CPU в покое/меню/скрытии)
 * ========================================================================== */
(function () {
  "use strict";

  if (window.__KOLA_HANDS_MODULE_LOADED__) return;
  window.__KOLA_HANDS_MODULE_LOADED__ = true;

  /* --------------------------------------------------------------------------
   * 0. ТОЧНЫЕ КАЛИБРОВКИ (только robe и coat)
   * ------------------------------------------------------------------------ */
  const HAND_CALIBRATION = {
    "match": {
      "robe": {
        "x": 610, "y": 685, "scale": 0.66, "scaleX": 1, "scaleY": 1,
        "rotZ": 0, "rotX": 0, "rotY": 0, "perspective": 900, "flipX": false,
        "pivotX": 50, "pivotY": 75,
        "crop": [0, 0, 100, 100],
        "prop": { "x": 42, "y": -141, "scale": 1.49, "rotate": 13, "layer": "back", "clipBottom": 26 },
        "light": { "offsetX": 6, "offsetY": 8, "radius": 134 },
        "anim": { "preset": "arc_side", "durationMs": 1500 }
      },
      "coat": {
        "x": 615, "y": 726, "scale": 0.9, "scaleX": 1, "scaleY": 1,
        "rotZ": 0, "rotX": 0, "rotY": 0, "perspective": 900, "flipX": false,
        "pivotX": 50, "pivotY": 75,
        "crop": [0, 0, 100, 100],
        "prop": { "x": 17, "y": -132, "scale": 1.13, "rotate": 13, "layer": "back", "clipBottom": 26 },
        "light": { "offsetX": 6, "offsetY": 8, "radius": 134 },
        "anim": { "preset": "arc_side", "durationMs": 1500 }
      }
    },
    "candle": {
      "robe": {
        "x": 679, "y": 777, "scale": 1.01, "scaleX": 1, "scaleY": 1,
        "rotZ": 1, "rotX": 0, "rotY": 0, "perspective": 900, "flipX": false,
        "pivotX": 50, "pivotY": 78,
        "crop": [0, 0, 62, 100],
        "prop": { "x": 25, "y": -146, "scale": 1.01, "rotate": -1, "layer": "front", "clipBottom": 17 },
        "light": { "offsetX": 0, "offsetY": 0, "radius": 218 }
      },
      "coat": {
        "x": 681, "y": 771, "scale": 1.01, "scaleX": 1, "scaleY": 1,
        "rotZ": 1, "rotX": 0, "rotY": 0, "perspective": 900, "flipX": false,
        "pivotX": 50, "pivotY": 78,
        "crop": [0, 0, 62, 100],
        "prop": { "x": 25, "y": -146, "scale": 1.01, "rotate": -1, "layer": "front", "clipBottom": 17 },
        "light": { "offsetX": 0, "offsetY": 0, "radius": 218 }
      }
    },
    "candleIgnite": {
      "preset": "side_smooth",
      "start": { "x": 1025, "y": 620, "rotZ": -35 },
      "touch": { "x": 798, "y": 714, "rotZ": -28, "rotX": 0, "rotY": 0, "scale": 0.74, "scaleRobe": 0.68, "scaleCoat": 0.80, "flipX": true },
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
    },
    "watch": {
      "robe": {
        "perspective": 950, "flipX": false, "pivotX": 55, "pivotY": 72,
        "erasePartsCorner": true,
        "cropHand": [10.5, 21.5, 100, 100],
        "cropHour": [3.7, 8.2, 6.1, 20.6],
        "cropMinute": [8.1, 4.2, 10.1, 20.4],
        "cropGlass": [16, 4, 27.2, 23.4],
        "dial": { "x": 58.64, "y": 48.99, "zeroAngle": 12 },
        "hourHand": { "scale": 0.62, "offsetX": 0, "offsetY": 0, "pivotX": 49.3, "pivotY": 86.4 },
        "minuteHand": { "scale": 0.56, "offsetX": 0, "offsetY": 0, "pivotX": 50.1, "pivotY": 88.6 },
        "glass": { "scale": 0.96, "offsetX": 0, "offsetY": 0, "rotate": 0, "trimEdge": 0, "opacity": 100, "blendMode": "screen", "glareIntensity": 35, "handShadow": 45 },
        "light": { "offsetX": 0, "offsetY": 0, "radius": 205 },
        "poses": {
          "hidden":  { "x": 1220, "y": 940, "z": -60, "scale": 1.75, "scaleX": 1, "scaleY": 1, "rotZ": 26, "rotX": 28,  "rotY": -34 },
          "view":    { "x": 860,  "y": 545, "z": 45,  "scale": 1.95, "scaleX": 1, "scaleY": 1, "rotZ": 0,  "rotX": -6,  "rotY": -8  },
          "closeup": { "x": 760,  "y": 470, "z": 145, "scale": 2.18, "scaleX": 1, "scaleY": 1, "rotZ": -4, "rotX": -10, "rotY": -3  }
        }
      },
      "coat": {
        "perspective": 950, "flipX": false, "pivotX": 55, "pivotY": 72,
        "erasePartsCorner": true,
        "cropHand": [19.5, 23.5, 100, 100],
        "cropHour": [3.7, 8.2, 6.1, 20.6],
        "cropMinute": [8.1, 4.2, 10.1, 20.4],
        "cropGlass": [16, 4, 27.2, 23.4],
        "dial": { "x": 64.2, "y": 54.81, "zeroAngle": 12 },
        "hourHand": { "scale": 0.62, "offsetX": 0, "offsetY": 0, "pivotX": 49.3, "pivotY": 86.4 },
        "minuteHand": { "scale": 0.56, "offsetX": 0, "offsetY": 0, "pivotX": 50.1, "pivotY": 88.6 },
        "glass": { "scale": 0.96, "offsetX": 0, "offsetY": 0, "rotate": 0, "trimEdge": 0, "opacity": 100, "blendMode": "screen", "glareIntensity": 35, "handShadow": 45 },
        "light": { "offsetX": 0, "offsetY": 0, "radius": 205 },
        "poses": {
          "hidden":  { "x": 1220, "y": 940, "z": -60, "scale": 1.75, "scaleX": 1, "scaleY": 1, "rotZ": 26, "rotX": 28,  "rotY": -34 },
          "view":    { "x": 860,  "y": 545, "z": 45,  "scale": 1.95, "scaleX": 1, "scaleY": 1, "rotZ": 0,  "rotX": -6,  "rotY": -8  },
          "closeup": { "x": 760,  "y": 470, "z": 145, "scale": 2.18, "scaleX": 1, "scaleY": 1, "rotZ": -4, "rotX": -10, "rotY": -3  }
        }
      },
      "anim": {
        "preset": "living_glance",
        "raiseMs": 580,
        "holdMs": 2400,
        "lowerMs": 480,
        "breathAmp": 50,
        "mouseParallax": 55
      }
    }
  };

  const STAGE_W = 1280;
  const STAGE_H = 720;
  const KEROSENE_RADIUS_640 = 285;
  const WATCH_BASE_WIDTH = 560;
  const WATCH_MAX_CANVAS_W = 960;

  const HANDS_STORAGE_KEY = "kola_hands_settings_v1";
  const VALID_WALK_BOBS = ["off", "soft", "natural", "heavy"];
  const WALK_BOB_OPTIONS = [
    { value: "off", label: "Выкл" },
    { value: "soft", label: "Мягкое" },
    { value: "natural", label: "Живое" },
    { value: "heavy", label: "Тяжёлое" }
  ];
  const KNOCK_SHAKE_OPTIONS = [
    { value: false, attr: "off", label: "Выкл" },
    { value: true, attr: "on", label: "Вкл" }
  ];
  const VALID_WATCH_TICKS = ["off", "тик1", "тик2", "тик3"];
  const WATCH_TICK_OPTIONS = [
    { value: "off",  label: "Выкл" },
    { value: "тик1", label: "Тик 1" },
    { value: "тик2", label: "Тик 2" },
    { value: "тик3", label: "Тик 3" }
  ];
  const WATCH_TICK_FILES = {
    "тик1": ["тик1", "тик 1"],
    "тик2": ["тик2", "тик 2"],
    "тик3": ["тик3", "тик 3"]
  };
  const WALK_BOB_PRESETS = {
    off:     { dx: 0,  dy: 0,  rotZ: 0,   rotX: 0 },
    soft:    { dx: 5,  dy: 6,  rotZ: 1.4, rotX: 0 },
    natural: { dx: 10, dy: 11, rotZ: 2.8, rotX: 0 },
    heavy:   { dx: 15, dy: 15, rotZ: 4.2, rotX: 2.5 }
  };
  const KNOCK_SHADOW_W = 320;
  const KNOCK_SHADOW_H = 180;
  const KNOCK_SHADOW_SCALE = 0.25;

  function loadHandsSettings() {
    const def = { walkBob: "soft", knockShake: false, watchTick: "тик1" };
    try {
      const raw = window.localStorage && window.localStorage.getItem(HANDS_STORAGE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      return {
        walkBob: VALID_WALK_BOBS.includes(parsed.walkBob) ? parsed.walkBob : def.walkBob,
        knockShake: typeof parsed.knockShake === "boolean" ? parsed.knockShake : def.knockShake,
        watchTick: VALID_WATCH_TICKS.includes(parsed.watchTick) ? parsed.watchTick : def.watchTick
      };
    } catch (_) {
      return def;
    }
  }

  function saveHandsSettings(cfg) {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(HANDS_STORAGE_KEY, JSON.stringify({
          walkBob: cfg.walkBob,
          knockShake: Boolean(cfg.knockShake),
          watchTick: cfg.watchTick
        }));
      }
    } catch (_) {}
  }

  const handsSettings = loadHandsSettings();

  const ASSET_CANDIDATES = {
    match: {
      robe: ["спичка 1.png", "спичка.png", "руки/спичка 1.png"],
      coat: ["спичка 2.png", "руки/спичка 2.png", "спичка 1.png", "спичка.png"]
    },
    candle: {
      robe: ["свеча 1.png", "руки.png", "руки/свеча 1.png"],
      coat: ["свеча 2.png", "руки/свеча 2.png", "свеча 1.png", "руки.png"]
    },
    knock: ["свеча 2.png", "руки/свеча 2.png", "руки.png", "руки/руки.png"],
    watch: {
      robe: ["часы 1.png", "руки/часы 1.png", "часы 1.jpeg", "часы 1.jpg"],
      coat: ["часы 2.png", "руки/часы 2.png", "часы 2.jpeg", "часы 2.jpg", "часы 1.png"]
    }
  };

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
   * 1. СОСТОЯНИЕ МОДУЛЯ, ДЕДУПЛИКАЦИЯ ЗАГРУЗОК И РЕСУРСЫ
   * ------------------------------------------------------------------------ */
  let isInitialized = false;
  let preloadPromise = null;
  let currentOutfit = "robe"; // "robe" | "coat"

  const loadedImageByUrl = new Map();
  const failedUrlSet = new Set();

  const croppedAssets = {
    match: {
      robe: { url: "", canvas: null, ready: false },
      coat: { url: "", canvas: null, ready: false }
    },
    candle: {
      robe: { url: "", canvas: null, ready: false },
      coat: { url: "", canvas: null, ready: false }
    },
    knock: { url: "", canvas: null, ready: false }
  };

  const watchAssets = {
    robe: {
      ready: false,
      sheetW: 2720,
      sheetH: 1530,
      handCanvas: null,
      hourCanvas: null,
      minuteCanvas: null,
      hourShadowCanvas: null,
      minuteShadowCanvas: null,
      glassCanvas: null
    },
    coat: {
      ready: false,
      sheetW: 2720,
      sheetH: 1530,
      handCanvas: null,
      hourCanvas: null,
      minuteCanvas: null,
      hourShadowCanvas: null,
      minuteShadowCanvas: null,
      glassCanvas: null
    }
  };

  // DOM-ссылки
  let stageEl = null;
  let cachedStageRect = null;
  let knockShadowCanvas = null;
  let knockShadowCtx = null;
  let knockShadowStamp = null;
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

  // DOM-ссылки наручных часов (отдельный слой z-index: 6)
  let watchLayerEl = null;
  let watchPerspEl = null;
  let watchRigEl = null;
  let watchWrapEl = null;
  let watchCanvasEl = null;
  let watchCanvasCtx = null;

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
    radius640: HAND_CALIBRATION.match.robe.light.radius,
    igniteScale: 1,
    active: false
  };

  // Активная анимация и таймеры
  let activeAnim = null; // { type: "match" | "matchExtinguish" | "candleIgnite" | "knock", ... }
  let knockResolve = null;
  let knockTargetLayerBg = null;
  let rafId = null;
  let fallbackIntervalId = null;

  // Состояние часов
  let watchState = "hidden"; // "hidden" | "raising" | "held" | "lowering" | "cycle"
  let watchAnimStart = 0;
  let watchRaiseProgress = 0;
  let watchFromProgress = 0;
  let manualWatchMinutes = null;
  let watchMouseNormX = 0;
  let watchMouseNormY = 0;
  let watchSmoothMouseX = 0;
  let watchSmoothMouseY = 0;
  let lastWatchTickMinute = null;
  let lastWatchTickSoundAt = 0;
  const watchChangeListeners = new Set();

  // Состояние плавного покачивания руки при ходьбе
  let isWalkingNow = false;
  let walkBlend = 0;
  let lastWalkTickTime = 0;
  let walkObserver = null;

  // Режим скрытия спрайта руки с сохранением живого света + тёплая подсветка обучения
  let hideVisualKeepLight = false;
  let handHintTimerId = null;

  /* --------------------------------------------------------------------------
   * 2. МАТЕМАТИКА И 1-В-1 РЕНДЕР ПРОПОВ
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
  function easeOutBack(t, c1) {
    t = clamp01(t);
    const k = c1 !== undefined ? c1 : 1.70158;
    const c3 = k + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + k * Math.pow(t - 1, 2);
  }

  function getMatchCalib(outfit) {
    return HAND_CALIBRATION.match[outfit || currentOutfit] || HAND_CALIBRATION.match.robe;
  }

  function getCandleCalib(outfit) {
    return HAND_CALIBRATION.candle[outfit || currentOutfit] || HAND_CALIBRATION.candle.robe;
  }

  function getWatchCalib(outfit) {
    return HAND_CALIBRATION.watch[outfit || currentOutfit] || HAND_CALIBRATION.watch.robe;
  }

  function getCandleIgniteScale(outfit) {
    const t = HAND_CALIBRATION.candleIgnite.touch;
    const o = outfit || currentOutfit;
    if (o === "coat" && typeof t.scaleCoat === "number") return t.scaleCoat;
    if (o === "robe" && typeof t.scaleRobe === "number") return t.scaleRobe;
    return t.scale;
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

      #hands-watch-layer {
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

      #hands-watch-canvas {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        display: block;
        pointer-events: none;
        z-index: 2;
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

      @keyframes handsWarmHintGlow {
        0%, 100% {
          filter: drop-shadow(0 0 8px rgba(235, 172, 82, 0.42)) drop-shadow(0 0 18px rgba(210, 120, 38, 0.22));
        }
        50% {
          filter: drop-shadow(0 0 14px rgba(235, 172, 82, 0.72)) drop-shadow(0 0 28px rgba(210, 120, 38, 0.38));
        }
      }

      #hands-primary-wrap.warm-hint-glow {
        animation: handsWarmHintGlow 1.2s ease-in-out infinite;
      }
    `;
    document.head.appendChild(style);
  }

  /* --------------------------------------------------------------------------
   * 4. ПОСТРОЕНИЕ DOM-СЛОЁВ ВНУТРИ #stage-16x9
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
    knockShadowCanvas.width = KNOCK_SHADOW_W;
    knockShadowCanvas.height = KNOCK_SHADOW_H;
    knockShadowCtx = knockShadowCanvas.getContext("2d");
    if (!knockShadowStamp) {
      knockShadowStamp = document.createElement("canvas");
      knockShadowStamp.width = 128;
      knockShadowStamp.height = 128;
      const stCtx = knockShadowStamp.getContext("2d");
      const stGrad = stCtx.createRadialGradient(64, 64, 64 * 0.08, 64, 64, 64);
      stGrad.addColorStop(0.00, "rgba(0, 0, 0, 1)");
      stGrad.addColorStop(0.42, "rgba(0, 0, 0, 0.62)");
      stGrad.addColorStop(0.74, "rgba(0, 0, 0, 0.22)");
      stGrad.addColorStop(1.00, "rgba(0, 0, 0, 0)");
      stCtx.fillStyle = stGrad;
      stCtx.fillRect(0, 0, 128, 128);
    }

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

    // Отдельный слой часов (z-index: 4, под #darkness-canvas)
    watchLayerEl = document.createElement("div");
    watchLayerEl.id = "hands-watch-layer";

    watchPerspEl = document.createElement("div");
    watchPerspEl.id = "hands-watch-persp";
    watchPerspEl.className = "hands-rig-persp";

    watchRigEl = document.createElement("div");
    watchRigEl.id = "hands-watch-rig";
    watchRigEl.className = "hands-rig-container";

    watchWrapEl = document.createElement("div");
    watchWrapEl.id = "hands-watch-wrap";
    watchWrapEl.className = "hand-visual-wrap";

    watchCanvasEl = document.createElement("canvas");
    watchCanvasEl.id = "hands-watch-canvas";
    watchCanvasEl.width = WATCH_BASE_WIDTH;
    watchCanvasEl.height = 315;
    watchCanvasCtx = watchCanvasEl.getContext("2d");

    watchWrapEl.appendChild(watchCanvasEl);
    watchRigEl.appendChild(watchWrapEl);
    watchPerspEl.appendChild(watchRigEl);
    watchLayerEl.appendChild(watchPerspEl);

    if (darknessCanvas && darknessCanvas.parentNode === stageEl) {
      stageEl.insertBefore(knockShadowCanvas, darknessCanvas);
      stageEl.insertBefore(overlayLayerEl, darknessCanvas);
      stageEl.insertBefore(watchLayerEl, darknessCanvas);
    } else {
      stageEl.appendChild(knockShadowCanvas);
      stageEl.appendChild(overlayLayerEl);
      stageEl.appendChild(watchLayerEl);
    }

    if (document.body) {
      document.body.classList.add("hands-module-active");
    }

    refreshStageRect();
    window.addEventListener("resize", refreshStageRect, { passive: true });

    // Параллакс мыши для поднятых часов (через кешированный stageRect без reflow)
    window.addEventListener("pointermove", (e) => {
      if (watchState === "hidden" || !stageEl) return;
      const rect = cachedStageRect || refreshStageRect();
      if (!rect || rect.width < 1 || rect.height < 1) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      watchMouseNormX = Math.max(-1, Math.min(1, nx));
      watchMouseNormY = Math.max(-1, Math.min(1, ny));
    }, { passive: true });

    window.addEventListener("pointerleave", () => {
      watchMouseNormX = 0;
      watchMouseNormY = 0;
    }, { passive: true });

    return true;
  }

  function refreshStageRect() {
    cachedStageRect = stageEl ? stageEl.getBoundingClientRect() : null;
    return cachedStageRect;
  }

  /* --------------------------------------------------------------------------
   * 5. ДЕДУПЛИЦИРОВАННАЯ ЗАГРУЗКА PNG/JPEG, BFS FLOOD-FILL И НАРЕЗКА ЧАСОВ
   * ------------------------------------------------------------------------ */
  function loadSingleUrlDedup(rawPath) {
    const url = encodeURI(rawPath);
    if (failedUrlSet.has(url)) {
      return Promise.resolve(null);
    }
    if (loadedImageByUrl.has(url)) {
      return loadedImageByUrl.get(url);
    }
    const p = new Promise((resolve) => {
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
      img.onerror = () => {
        failedUrlSet.add(url);
        loadedImageByUrl.delete(url);
        resolve(null);
      };
      img.src = url;
    });
    loadedImageByUrl.set(url, p);
    return p;
  }

  function loadFirstValidImage(candidates) {
    return new Promise((resolve) => {
      let idx = 0;
      function tryNext() {
        if (idx >= candidates.length) {
          resolve(null);
          return;
        }
        loadSingleUrlDedup(candidates[idx++]).then((res) => {
          if (res && res.img) {
            resolve(res);
          } else {
            tryNext();
          }
        });
      }
      tryNext();
    });
  }

  /**
   * Удаляет только внешний белый фон через BFS flood-fill строго от границ изображения.
   * Если углы уже прозрачные (alpha < 10) — оригинальный альфа-канал PNG не трогается.
   */
  function removeOuterWhiteBgBFS(canvas) {
    const w = canvas.width;
    const h = canvas.height;
    if (w < 2 || h < 2) return;
    const ctx = canvas.getContext("2d");

    // Быстрая предпроверка 4 угловых пикселей (1x1), чтобы не читать 16 МБ для прозрачных PNG
    const cornerCoords = [
      [0, 0],
      [w - 1, 0],
      [0, h - 1],
      [w - 1, h - 1]
    ];
    let whiteCorners = 0;
    try {
      for (let i = 0; i < cornerCoords.length; i++) {
        const px = ctx.getImageData(cornerCoords[i][0], cornerCoords[i][1], 1, 1).data;
        const a = px[3];
        if (a < 10) return; // Уже прозрачный PNG — не трогаем
        const minRgb = Math.min(px[0], px[1], px[2]);
        if (a >= 240 && minRgb >= 232) {
          whiteCorners++;
        }
      }
    } catch (_) {
      return;
    }
    if (whiteCorners === 0) return;

    let imgData;
    try {
      imgData = ctx.getImageData(0, 0, w, h);
    } catch (_) {
      return;
    }
    const d = imgData.data;

    const tol = 28;
    const minWhite = 255 - tol;
    const total = w * h;
    const visited = new Uint8Array(total);
    const removed = new Uint8Array(total);
    const queue = new Int32Array(total);
    let head = 0;
    let tail = 0;

    function isBorderWhite(pxIdx) {
      const off = pxIdx * 4;
      const a = d[off + 3];
      if (a < 10) return true;
      return d[off] >= minWhite && d[off + 1] >= minWhite && d[off + 2] >= minWhite;
    }

    function enqueue(pxIdx) {
      if (visited[pxIdx]) return;
      if (!isBorderWhite(pxIdx)) return;
      visited[pxIdx] = 1;
      queue[tail++] = pxIdx;
    }

    for (let x = 0; x < w; x++) {
      enqueue(x);
      enqueue((h - 1) * w + x);
    }
    for (let y = 1; y < h - 1; y++) {
      enqueue(y * w);
      enqueue(y * w + (w - 1));
    }

    while (head < tail) {
      const cur = queue[head++];
      removed[cur] = 1;
      d[cur * 4 + 3] = 0;

      const cx = cur % w;
      const cy = (cur - cx) / w;
      if (cx > 0) enqueue(cur - 1);
      if (cx < w - 1) enqueue(cur + 1);
      if (cy > 0) enqueue(cur - w);
      if (cy < h - 1) enqueue(cur + w);
    }

    // Мягкое 1px сглаживание на границе между удалённым белым фоном и контуром
    const softMin = minWhite - 22;
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const idx = y * w + x;
        if (removed[idx]) continue;
        if (removed[idx - 1] || removed[idx + 1] || removed[idx - w] || removed[idx + w]) {
          const off = idx * 4;
          const minC = Math.min(d[off], d[off + 1], d[off + 2]);
          if (minC > softMin) {
            const k = clamp01((minWhite - minC) / Math.max(1, minWhite - softMin));
            d[off + 3] = Math.round(d[off + 3] * k);
          }
        }
      }
    }

    try {
      ctx.putImageData(imgData, 0, 0);
    } catch (_) {}
  }

  function buildCroppedAsset(loaded, cropArr) {
    if (!loaded || !loaded.img) return { url: "", canvas: null, ready: false };
    const img = loaded.img;
    const x1 = Math.max(0, Math.min(99, cropArr[0]));
    const y1 = Math.max(0, Math.min(99, cropArr[1]));
    const x2 = Math.max(x1 + 1, Math.min(100, cropArr[2]));
    const y2 = Math.max(y1 + 1, Math.min(100, cropArr[3]));

    const sx = Math.round((x1 / 100) * img.naturalWidth);
    const sy = Math.round((y1 / 100) * img.naturalHeight);
    const sw = Math.max(1, Math.round(((x2 - x1) / 100) * img.naturalWidth));
    const sh = Math.max(1, Math.round(((y2 - y1) / 100) * img.naturalHeight));

    const c = document.createElement("canvas");
    c.width = sw;
    c.height = sh;
    const ctx = c.getContext("2d");
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);
    removeOuterWhiteBgBFS(c);

    return { url: "", canvas: c, ready: true };
  }

  function bakeShadowCanvas(srcCanvas) {
    if (!srcCanvas) return null;
    const sc = document.createElement("canvas");
    sc.width = srcCanvas.width;
    sc.height = srcCanvas.height;
    const sCtx = sc.getContext("2d");
    sCtx.drawImage(srcCanvas, 0, 0);
    sCtx.globalCompositeOperation = "source-in";
    sCtx.fillStyle = "#000000";
    sCtx.fillRect(0, 0, sc.width, sc.height);
    sCtx.globalCompositeOperation = "source-over";
    return sc;
  }

  function sliceWatchSheet(loaded, wCfg) {
    if (!loaded || !loaded.img) {
      return {
        ready: false,
        sheetW: 2720,
        sheetH: 1530,
        handCanvas: null,
        hourCanvas: null,
        minuteCanvas: null,
        hourShadowCanvas: null,
        minuteShadowCanvas: null,
        glassCanvas: null
      };
    }

    const img = loaded.img;
    const sheetW = img.naturalWidth;
    const sheetH = img.naturalHeight;

    // Если исходный лист JPG/белый фон — очищаем один раз целиком через BFS от границ
    const fullCanvas = document.createElement("canvas");
    fullCanvas.width = sheetW;
    fullCanvas.height = sheetH;
    const fullCtx = fullCanvas.getContext("2d");
    fullCtx.drawImage(img, 0, 0);
    removeOuterWhiteBgBFS(fullCanvas);

    function cutRect(cropArr) {
      const x1 = Math.max(0, Math.min(99.5, cropArr[0]));
      const y1 = Math.max(0, Math.min(99.5, cropArr[1]));
      const x2 = Math.max(x1 + 0.5, Math.min(100, cropArr[2]));
      const y2 = Math.max(y1 + 0.5, Math.min(100, cropArr[3]));
      const sx = Math.round((x1 / 100) * sheetW);
      const sy = Math.round((y1 / 100) * sheetH);
      const sw = Math.max(2, Math.round(((x2 - x1) / 100) * sheetW));
      const sh = Math.max(2, Math.round(((y2 - y1) / 100) * sheetH));
      const c = document.createElement("canvas");
      c.width = sw;
      c.height = sh;
      c.getContext("2d").drawImage(fullCanvas, sx, sy, sw, sh, 0, 0, sw, sh);
      return { canvas: c, sx, sy, sw, sh };
    }

    const handRes = cutRect(wCfg.cropHand);
    const hourRes = cutRect(wCfg.cropHour);
    const minRes = cutRect(wCfg.cropMinute);
    const glassRes = cutRect(wCfg.cropGlass);

    if (wCfg.erasePartsCorner) {
      const hCtx = handRes.canvas.getContext("2d");
      const pad = 4;
      const parts = [hourRes, minRes, glassRes];
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        const rx = p.sx - handRes.sx - pad;
        const ry = p.sy - handRes.sy - pad;
        const rw = p.sw + pad * 2;
        const rh = p.sh + pad * 2;
        if (rx + rw > 0 && ry + rh > 0 && rx < handRes.sw && ry < handRes.sh) {
          hCtx.clearRect(rx, ry, rw, rh);
        }
      }
    }

    return {
      ready: true,
      sheetW,
      sheetH,
      handCanvas: handRes.canvas,
      hourCanvas: hourRes.canvas,
      minuteCanvas: minRes.canvas,
      hourShadowCanvas: bakeShadowCanvas(hourRes.canvas),
      minuteShadowCanvas: bakeShadowCanvas(minRes.canvas),
      glassCanvas: glassRes.canvas
    };
  }

  function getCroppedSlot(type, outfit) {
    if (type === "knock") return croppedAssets.knock;
    const o = outfit || currentOutfit;
    return (croppedAssets[type] && croppedAssets[type][o]) || (croppedAssets[type] && croppedAssets[type].robe) || null;
  }

  function applyAssetToSlot(type, outfit, imgEl, wrapEl, isIgniter) {
    const asset = getCroppedSlot(type, outfit);
    let fbCanvas = isIgniter ? igniterFallbackCanvas : primaryFallbackCanvas;

    if (!asset || !asset.ready) {
      imgEl.classList.remove("visible");
      if (fbCanvas) fbCanvas.style.display = "none";
      return;
    }

    if (asset.canvas) {
      imgEl.classList.remove("visible");
      if (!fbCanvas) {
        fbCanvas = document.createElement("canvas");
        fbCanvas.className = "hands-img-el visible";
        wrapEl.appendChild(fbCanvas);
        if (isIgniter) igniterFallbackCanvas = fbCanvas;
        else primaryFallbackCanvas = fbCanvas;
      }
      if (fbCanvas.width !== asset.canvas.width || fbCanvas.height !== asset.canvas.height) {
        fbCanvas.width = asset.canvas.width;
        fbCanvas.height = asset.canvas.height;
      } else {
        fbCanvas.getContext("2d").clearRect(0, 0, fbCanvas.width, fbCanvas.height);
      }
      fbCanvas.getContext("2d").drawImage(asset.canvas, 0, 0);
      fbCanvas.style.display = "block";
    } else if (asset.url) {
      if (fbCanvas) fbCanvas.style.display = "none";
      if (imgEl.getAttribute("src") !== asset.url) {
        imgEl.src = asset.url;
      }
      imgEl.classList.add("visible");
    }
  }

  function preloadAssets() {
    if (preloadPromise) return preloadPromise;
    preloadPromise = Promise.all([
      loadFirstValidImage(ASSET_CANDIDATES.match.robe),
      loadFirstValidImage(ASSET_CANDIDATES.match.coat),
      loadFirstValidImage(ASSET_CANDIDATES.candle.robe),
      loadFirstValidImage(ASSET_CANDIDATES.candle.coat),
      loadFirstValidImage(ASSET_CANDIDATES.knock),
      loadFirstValidImage(ASSET_CANDIDATES.watch.robe),
      loadFirstValidImage(ASSET_CANDIDATES.watch.coat)
    ]).then(([mRobe, mCoat, cRobe, cCoat, knockImg, wRobe, wCoat]) => {
      croppedAssets.match.robe = buildCroppedAsset(mRobe, HAND_CALIBRATION.match.robe.crop);
      croppedAssets.match.coat = buildCroppedAsset(mCoat, HAND_CALIBRATION.match.coat.crop);
      croppedAssets.candle.robe = buildCroppedAsset(cRobe, HAND_CALIBRATION.candle.robe.crop);
      croppedAssets.candle.coat = buildCroppedAsset(cCoat, HAND_CALIBRATION.candle.coat.crop);
      croppedAssets.knock = buildCroppedAsset(knockImg, HAND_CALIBRATION.knock.crop);

      watchAssets.robe = sliceWatchSheet(wRobe, HAND_CALIBRATION.watch.robe);
      watchAssets.coat = sliceWatchSheet(wCoat, HAND_CALIBRATION.watch.coat);

      state.activePrimaryAssetKey = "";
      state.activeIgniterAssetReady = false;
      if (state.visible || (activeAnim && activeAnim.type === "knock") || watchState !== "hidden") {
        renderCurrentFrame(performance.now());
      }
      return {
        match: croppedAssets.match.robe.ready || croppedAssets.match.coat.ready,
        candle: croppedAssets.candle.robe.ready || croppedAssets.candle.coat.ready,
        knock: croppedAssets.knock.ready,
        watch: watchAssets.robe.ready || watchAssets.coat.ready
      };
    });
    return preloadPromise;
  }

  /* --------------------------------------------------------------------------
   * 6. ТРАНСФОРМЫ РИГА И ПРОЕКЦИЯ ТОЧКИ ПЛАМЕНИ
   * ------------------------------------------------------------------------ */
  function applyRigTransform(perspEl, rigEl, wrapEl, propHolderEl, opts) {
    const w = opts.boxW || 360;
    const h = opts.boxH || 360;

    perspEl.style.left = `${opts.x.toFixed(1)}px`;
    perspEl.style.top = `${opts.y.toFixed(1)}px`;
    perspEl.style.perspective = opts.useScenePerspective ? "none" : `${opts.perspective}px`;
    perspEl.style.transformStyle = opts.useScenePerspective ? "preserve-3d" : "flat";

    const pivPxX = (opts.pivotX / 100) * w;
    const pivPxY = (opts.pivotY / 100) * h;

    rigEl.style.left = `${(-pivPxX).toFixed(1)}px`;
    rigEl.style.top = `${(-pivPxY).toFixed(1)}px`;
    rigEl.style.width = `${w}px`;
    rigEl.style.height = `${h}px`;
    rigEl.style.transformOrigin = `${opts.pivotX}% ${opts.pivotY}%`;

    if (wrapEl) {
      wrapEl.style.width = `${w}px`;
      wrapEl.style.height = `${h}px`;
    }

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
    const c = getCandleCalib();
    const m = getMatchCalib();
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
      scale: getCandleIgniteScale(),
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
      watchState === "hidden" &&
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

  /* --------------------------------------------------------------------------
   * 7. АНИМАЦИИ: СПИЧКА / ТУШЕНИЕ / СВЕЧА / СТУК (FRANTIC) / 3D-ЧАСЫ
   * ------------------------------------------------------------------------ */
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

    return { dx, dy, dRotZ, flameScale, igniteLightScale, smokeProgress, done };
  }

  function evalMatchAnim(now) {
    const a = activeAnim;
    const duration = Math.max(120, a.duration);
    const p = clamp01((now - a.startTime) / duration);
    let dx = 0, dy = 0, dRotZ = 0, dRotX = 0, dRotY = 0, dScale = 1;
    let flameScale = 1, igniteLightScale = 1;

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
    const iScale = getCandleIgniteScale();
    let igniterVisible = true;

    const exactTouch = computeExactCandleTouchPivot(state.burnProgress);
    const touchX = exactTouch.x;
    const touchY = exactTouch.y;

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
    if (!knockShadowCtx || !knockShadowCanvas || !knockShadowStamp) return;
    knockShadowCtx.clearRect(0, 0, KNOCK_SHADOW_W, KNOCK_SHADOW_H);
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
    const sx = (screenX + offsetX) * KNOCK_SHADOW_SCALE;
    const sy = (screenY + offsetY) * KNOCK_SHADOW_SCALE;

    const rx = Math.max(12, lerp(78, 156, dist) * (pose.scale * 0.72)) * KNOCK_SHADOW_SCALE;
    const ry = Math.max(10, lerp(64, 132, dist) * (pose.scale * 0.72)) * KNOCK_SHADOW_SCALE;
    const alpha = lerp(0.68, 0.20, dist) * vis;

    knockShadowCtx.save();
    knockShadowCtx.translate(sx, sy);
    knockShadowCtx.rotate(-0.15 * flipSign);
    knockShadowCtx.scale(1, ry / rx);
    knockShadowCtx.globalAlpha = alpha;
    knockShadowCtx.drawImage(knockShadowStamp, -rx, -rx, rx * 2, rx * 2);
    knockShadowCtx.restore();

    if (proximity > 0.62) {
      const coreK = (proximity - 0.62) / 0.38;
      const coreAlpha = coreK * 0.56 * vis;
      const crx = Math.max(2, rx * 0.58);
      const cry = Math.max(2, ry * 0.46);
      knockShadowCtx.save();
      knockShadowCtx.translate((screenX - 2 * flipSign) * KNOCK_SHADOW_SCALE, (screenY + 4) * KNOCK_SHADOW_SCALE);
      knockShadowCtx.scale(1, cry / crx);
      knockShadowCtx.globalAlpha = coreAlpha;
      knockShadowCtx.drawImage(knockShadowStamp, -crx, -crx, crx * 2, crx * 2);
      knockShadowCtx.restore();
    }
  }

  /* --------------------------------------------------------------------------
   * 8. НАРУЧНЫЕ ЧАСЫ (6-СЛОЙНЫЙ КОМПОЗИТ БЕЗ CSS-ФИЛЬТРОВ В 60FPS + LIVING_GLANCE)
   * ------------------------------------------------------------------------ */
  function notifyWatchChange() {
    const payload = {
      state: watchState,
      visible: watchState !== "hidden",
      raised: watchState === "raising" || watchState === "held" || watchState === "cycle"
    };
    const snapshot = Array.from(watchChangeListeners);
    for (let i = 0; i < snapshot.length; i++) {
      try { snapshot[i](payload); } catch (_) {}
    }
  }

  function setWatchStateInternal(nextState) {
    if (watchState === nextState) return;
    watchState = nextState;
    notifyWatchChange();
  }

  function playWatchTickSound(tickKey) {
    const key = tickKey || handsSettings.watchTick;
    if (!key || key === "off") return;
    const names = WATCH_TICK_FILES[key];
    if (!names) return;
    if (window.AudioSystem && typeof window.AudioSystem.playSfx === "function") {
      window.AudioSystem.playSfx(names, 0.55, ["АУДИО 2", "АУДИО", "рюкзак"]);
    } else if (window.AudioSystem && typeof window.AudioSystem.playAudioSmart === "function") {
      window.AudioSystem.playAudioSmart(["АУДИО 2", "АУДИО", "рюкзак"], names, 0.55);
    }
  }

  function prewarmWatchTickSound() {
    if (handsSettings.watchTick === "off") return;
    const names = WATCH_TICK_FILES[handsSettings.watchTick];
    if (names && window.AudioSystem && typeof window.AudioSystem.prewarmSfx === "function") {
      window.AudioSystem.prewarmSfx(names, ["АУДИО 2", "АУДИО", "рюкзак"]);
    }
  }

  function getWatchFloatMinutes() {
    if (manualWatchMinutes !== null && Number.isFinite(manualWatchMinutes)) {
      return manualWatchMinutes;
    }
    if (window.TimeSystem && typeof window.TimeSystem.getFloatMinutes === "function") {
      const m = window.TimeSystem.getFloatMinutes();
      if (Number.isFinite(m)) return m;
    }
    return 210; // 03:30 fallback
  }

  function getWatchBoxDims(wCfg, wAsset) {
    let aspect = 0.52;
    if (wAsset && wAsset.handCanvas && wAsset.handCanvas.width > 0) {
      aspect = wAsset.handCanvas.height / wAsset.handCanvas.width;
    } else {
      const ch = wCfg.cropHand;
      const sw = Math.max(1, (ch[2] - ch[0]) * 27.2);
      const sh = Math.max(1, (ch[3] - ch[1]) * 15.3);
      aspect = sh / sw;
    }
    const w = WATCH_BASE_WIDTH;
    const h = Math.max(140, Math.round(w * aspect));
    return { w, h };
  }

  function renderWatchComposite(wCfg, wAsset, glareShift) {
    if (!watchCanvasEl || !watchCanvasCtx) return;
    const dims = getWatchBoxDims(wCfg, wAsset);
    const hasSprite = Boolean(wAsset && wAsset.ready && wAsset.handCanvas);

    const targetW = hasSprite ? Math.min(WATCH_MAX_CANVAS_W, wAsset.handCanvas.width) : dims.w;
    const targetH = hasSprite
      ? Math.max(100, Math.round(targetW * (wAsset.handCanvas.height / wAsset.handCanvas.width)))
      : dims.h;

    if (watchCanvasEl.width !== targetW || watchCanvasEl.height !== targetH) {
      watchCanvasEl.width = targetW;
      watchCanvasEl.height = targetH;
    }

    const ctx = watchCanvasCtx;
    ctx.clearRect(0, 0, targetW, targetH);

    const ch = wCfg.cropHand;
    const cropSpanX = Math.max(0.5, ch[2] - ch[0]);
    const cropSpanY = Math.max(0.5, ch[3] - ch[1]);
    const dialX = ((wCfg.dial.x - ch[0]) / cropSpanX) * targetW;
    const dialY = ((wCfg.dial.y - ch[1]) / cropSpanY) * targetH;

    const sheetW = hasSprite ? wAsset.sheetW : 2720;
    const croppedSheetW = (cropSpanX / 100) * sheetW;
    const resScale = targetW / Math.max(1, croppedSheetW);

    // Строго без секундной стрелки!
    const floatMinutes = getWatchFloatMinutes();
    const totalMin = ((floatMinutes % 1440) + 1440) % 1440;
    const hours = Math.floor(totalMin / 60);
    const minutes = totalMin - hours * 60;
    const hourAngleRad = ((wCfg.dial.zeroAngle + ((hours % 12) + minutes / 60) * 30) * Math.PI) / 180;
    const minAngleRad = ((wCfg.dial.zeroAngle + minutes * 6) * Math.PI) / 180;

    const glassDiamPx = hasSprite && wAsset.glassCanvas
      ? Math.max(wAsset.glassCanvas.width, wAsset.glassCanvas.height) * resScale * wCfg.glass.scale
      : 284 * resScale * wCfg.glass.scale;
    const glassR = Math.max(12, glassDiamPx * 0.5);

    // Слой 1: Правая рука с пустым циферблатом
    if (hasSprite) {
      ctx.drawImage(wAsset.handCanvas, 0, 0, targetW, targetH);
    } else {
      ctx.save();
      ctx.fillStyle = currentOutfit === "robe" ? "#3b352f" : "#1d232b";
      ctx.beginPath();
      ctx.rect(targetW * 0.08, targetH * 0.24, targetW * 0.86, targetH * 0.58);
      ctx.fill();
      ctx.fillStyle = "#c8bba2";
      ctx.beginPath();
      ctx.arc(dialX, dialY, glassR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawHandLayer(canvasImg, handCfg, angleRad, isShadow, isMinute) {
      const hx = dialX + handCfg.offsetX * resScale + (isShadow ? 3.5 * resScale : 0);
      const hy = dialY + handCfg.offsetY * resScale + (isShadow ? 4.5 * resScale : 0);
      ctx.save();
      ctx.translate(hx, hy);
      ctx.rotate(angleRad);
      if (canvasImg) {
        const dw = canvasImg.width * resScale * handCfg.scale;
        const dh = canvasImg.height * resScale * handCfg.scale;
        const px = (handCfg.pivotX / 100) * dw;
        const py = (handCfg.pivotY / 100) * dh;
        if (isShadow) {
          ctx.globalAlpha = (wCfg.glass.handShadow / 100) * 0.58;
        }
        ctx.drawImage(canvasImg, -px, -py, dw, dh);
      } else {
        const len = glassR * (isMinute ? 0.80 : 0.54);
        const thick = isMinute ? 3.2 : 4.8;
        ctx.fillStyle = isShadow
          ? `rgba(0,0,0,${((wCfg.glass.handShadow / 100) * 0.55).toFixed(3)})`
          : "#181512";
        ctx.beginPath();
        ctx.moveTo(-thick * 0.65, len * 0.16);
        ctx.lineTo(-thick * 0.35, -len);
        ctx.lineTo(0, -len - 4);
        ctx.lineTo(thick * 0.35, -len);
        ctx.lineTo(thick * 0.65, len * 0.16);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    // Слой 2: Предзапечённые тени стрелок (без CSS-фильтров в 60fps!)
    if (wCfg.glass.handShadow > 0) {
      drawHandLayer(hasSprite ? wAsset.hourShadowCanvas : null, wCfg.hourHand, hourAngleRad, true, false);
      drawHandLayer(hasSprite ? wAsset.minuteShadowCanvas : null, wCfg.minuteHand, minAngleRad, true, true);
    }

    // Слой 3: Часовая стрелка
    drawHandLayer(hasSprite ? wAsset.hourCanvas : null, wCfg.hourHand, hourAngleRad, false, false);

    // Слой 4: Минутная стрелка (поверх часовой)
    drawHandLayer(hasSprite ? wAsset.minuteCanvas : null, wCfg.minuteHand, minAngleRad, false, true);

    // Слой 5: Круглое стекло с маской
    const gx = dialX + wCfg.glass.offsetX * resScale;
    const gy = dialY + wCfg.glass.offsetY * resScale;
    const trimFactor = 1 - Math.max(0, Math.min(18, wCfg.glass.trimEdge)) / 100;
    const clipR = Math.max(8, glassR * trimFactor);

    ctx.save();
    ctx.beginPath();
    ctx.arc(gx, gy, clipR, 0, Math.PI * 2);
    ctx.clip();

    if (wCfg.glass.opacity > 0) {
      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate((wCfg.glass.rotate * Math.PI) / 180);
      ctx.globalAlpha = clamp01(wCfg.glass.opacity / 100);
      ctx.globalCompositeOperation = wCfg.glass.blendMode || "screen";
      if (hasSprite && wAsset.glassCanvas) {
        const gw = wAsset.glassCanvas.width * resScale * wCfg.glass.scale;
        const gh = wAsset.glassCanvas.height * resScale * wCfg.glass.scale;
        ctx.drawImage(wAsset.glassCanvas, -gw * 0.5, -gh * 0.5, gw, gh);
      } else {
        const gGrad = ctx.createRadialGradient(-clipR * 0.3, -clipR * 0.3, clipR * 0.1, 0, 0, clipR);
        gGrad.addColorStop(0, "rgba(255,255,255,0.22)");
        gGrad.addColorStop(0.65, "rgba(210,230,245,0.06)");
        gGrad.addColorStop(1, "rgba(0,0,0,0.28)");
        ctx.fillStyle = gGrad;
        ctx.fillRect(-clipR, -clipR, clipR * 2, clipR * 2);
      }
      ctx.restore();
    }

    // Слой 6: Живой диагональный блик по стеклу
    const glareAmt = clamp01(wCfg.glass.glareIntensity / 100);
    if (glareAmt > 0.005) {
      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate(-0.55);
      const shiftPx = Math.max(-clipR * 1.4, Math.min(clipR * 1.4, (glareShift || 0) * clipR * 0.025));
      const bandW = clipR * 0.58;
      const glGrad = ctx.createLinearGradient(shiftPx - bandW, 0, shiftPx + bandW, 0);
      glGrad.addColorStop(0.0, "rgba(255, 250, 238, 0)");
      glGrad.addColorStop(0.35, `rgba(255, 250, 238, ${(glareAmt * 0.18).toFixed(3)})`);
      glGrad.addColorStop(0.50, `rgba(255, 252, 245, ${(glareAmt * 0.44).toFixed(3)})`);
      glGrad.addColorStop(0.65, `rgba(255, 245, 225, ${(glareAmt * 0.16).toFixed(3)})`);
      glGrad.addColorStop(1.0, "rgba(255, 250, 238, 0)");
      ctx.globalCompositeOperation = "screen";
      ctx.fillStyle = glGrad;
      ctx.fillRect(-clipR * 1.5, -clipR * 1.5, clipR * 3, clipR * 3);
      ctx.restore();
    }

    ctx.restore();
  }

  function blendWatchPoses(A, B, t) {
    return {
      x: lerp(A.x, B.x, t),
      y: lerp(A.y, B.y, t),
      z: lerp(A.z || 0, B.z || 0, t),
      scale: lerp(A.scale, B.scale, t),
      scaleX: lerp(A.scaleX, B.scaleX, t),
      scaleY: lerp(A.scaleY, B.scaleY, t),
      rotZ: lerp(A.rotZ, B.rotZ, t),
      rotX: lerp(A.rotX, B.rotX, t),
      rotY: lerp(A.rotY, B.rotY, t)
    };
  }

  function evalAndRenderWatch(now) {
    if (!watchLayerEl || !watchPerspEl || !watchRigEl || !watchWrapEl) return;

    if (watchState === "hidden") {
      watchRaiseProgress = 0;
      lastWatchTickMinute = null;
      watchLayerEl.style.display = "none";
      return;
    }

    // Авто-скрытие при паузе (меню/дневник/Очко/скрытая вкладка)
    if (isUiPaused()) {
      hideWatch(true);
      return;
    }

    if (watchState === "raising" || watchState === "held" || watchState === "cycle") {
      const curWholeMin = Math.floor(getWatchFloatMinutes());
      if (lastWatchTickMinute === null) {
        lastWatchTickMinute = curWholeMin;
      } else if (curWholeMin !== lastWatchTickMinute) {
        lastWatchTickMinute = curWholeMin;
        if (handsSettings.watchTick !== "off" && (now - lastWatchTickSoundAt) >= 250) {
          lastWatchTickSoundAt = now;
          playWatchTickSound(handsSettings.watchTick);
        }
      }
    }

    const wCfg = getWatchCalib();
    const wAsset = watchAssets[currentOutfit] || watchAssets.robe;
    const animCfg = HAND_CALIBRATION.watch.anim;
    const pHidden = wCfg.poses.hidden;
    const pView = wCfg.poses.view;

    const rMs = Math.max(150, animCfg.raiseMs || 580);
    const hMs = Math.max(250, animCfg.holdMs || 2400);
    const lMs = Math.max(150, animCfg.lowerMs || 480);
    const elapsed = Math.max(0, now - watchAnimStart);
    const t = now * 0.001;

    watchSmoothMouseX += (watchMouseNormX - watchSmoothMouseX) * 0.14;
    watchSmoothMouseY += (watchMouseNormY - watchSmoothMouseY) * 0.14;

    const breathK = (animCfg.breathAmp || 50) / 100;
    const mouseK = (animCfg.mouseParallax || 55) / 100;

    const breathY = Math.sin(t * 2.15) * 6.5 * breathK + Math.cos(t * 1.1) * 2.2 * breathK;
    const breathX = Math.sin(t * 1.35 + 0.8) * 3.2 * breathK;
    const breathRotZ = Math.sin(t * 1.65) * 1.35 * breathK;
    const breathRotX = Math.cos(t * 2.05) * 1.4 * breathK;
    const breathRotY = Math.sin(t * 1.45) * 1.6 * breathK;

    let pose = { ...pView };
    let allowParallax = false;

    if (watchState === "raising") {
      const u = clamp01(elapsed / rMs);
      const uFrom = lerp(watchFromProgress, 1, u);
      const k = easeOutBack(uFrom, 0.65);
      pose = blendWatchPoses(pHidden, pView, k);
      const arc = Math.sin(uFrom * Math.PI);
      pose.y -= arc * 34;
      pose.x -= arc * 18;
      const lead = easeOutCubic(Math.min(1, uFrom * 1.28));
      pose.rotY = lerp(pHidden.rotY, pView.rotY, lead);
      pose.rotX = lerp(pHidden.rotX, pView.rotX, lead);
      watchRaiseProgress = easeOutCubic(uFrom);
      if (u >= 1) {
        watchRaiseProgress = 1;
        setWatchStateInternal("held");
      }
    } else if (watchState === "held") {
      pose = { ...pView };
      pose.x += breathX;
      pose.y += breathY;
      pose.rotZ += breathRotZ;
      pose.rotX += breathRotX;
      pose.rotY += breathRotY;
      watchRaiseProgress = 1;
      allowParallax = true;
    } else if (watchState === "lowering") {
      const u = clamp01(elapsed / lMs);
      const k = easeInOutCubic(u);
      const startP = watchFromProgress > 0 ? watchFromProgress : 1;
      const eff = lerp(startP, 0, k);
      pose = blendWatchPoses(pHidden, pView, eff);
      pose.rotX += Math.sin(u * Math.PI) * 9;
      watchRaiseProgress = eff;
      if (u >= 1) {
        watchRaiseProgress = 0;
        watchLayerEl.style.display = "none";
        setWatchStateInternal("hidden");
        return;
      }
    } else if (watchState === "cycle") {
      const total = rMs + hMs + lMs;
      if (elapsed < rMs) {
        const u = clamp01(elapsed / rMs);
        const k = easeOutBack(u, 0.65);
        pose = blendWatchPoses(pHidden, pView, k);
        const arc = Math.sin(u * Math.PI);
        pose.y -= arc * 34;
        pose.x -= arc * 18;
        const lead = easeOutCubic(Math.min(1, u * 1.28));
        pose.rotY = lerp(pHidden.rotY, pView.rotY, lead);
        pose.rotX = lerp(pHidden.rotX, pView.rotX, lead);
        watchRaiseProgress = easeOutCubic(u);
      } else if (elapsed < rMs + hMs) {
        pose = { ...pView };
        pose.x += breathX;
        pose.y += breathY;
        pose.rotZ += breathRotZ;
        pose.rotX += breathRotX;
        pose.rotY += breathRotY;
        watchRaiseProgress = 1;
        allowParallax = true;
      } else if (elapsed < total) {
        const u = clamp01((elapsed - rMs - hMs) / lMs);
        const k = easeInOutCubic(u);
        pose = blendWatchPoses(pView, pHidden, k);
        pose.rotX += Math.sin(u * Math.PI) * 9;
        watchRaiseProgress = 1 - k;
      } else {
        watchRaiseProgress = 0;
        watchLayerEl.style.display = "none";
        setWatchStateInternal("hidden");
        return;
      }
    }

    if (allowParallax && mouseK > 0.005) {
      pose.x += watchSmoothMouseX * 22 * mouseK;
      pose.y += watchSmoothMouseY * 16 * mouseK;
      pose.rotY += watchSmoothMouseX * 9.5 * mouseK;
      pose.rotX -= watchSmoothMouseY * 7.5 * mouseK;
    }

    const glareShift = (pose.rotY * 2.2 - pose.rotX * 1.8 + pose.rotZ * 0.7) + watchSmoothMouseX * 18 * mouseK;
    renderWatchComposite(wCfg, wAsset, glareShift);

    const dims = getWatchBoxDims(wCfg, wAsset);
    watchLayerEl.style.display = "block";
    watchLayerEl.style.perspective = `${wCfg.perspective}px`;
    watchLayerEl.style.perspectiveOrigin = "50% 48%";

    applyRigTransform(watchPerspEl, watchRigEl, watchWrapEl, null, {
      x: pose.x,
      y: pose.y,
      scale: pose.scale,
      scaleX: pose.scaleX,
      scaleY: pose.scaleY,
      rotZ: pose.rotZ,
      rotX: pose.rotX,
      rotY: pose.rotY,
      perspective: wCfg.perspective,
      useScenePerspective: true,
      flipX: wCfg.flipX,
      pivotX: wCfg.pivotX,
      pivotY: wCfg.pivotY,
      dragX: 0,
      dragY: 0,
      translateZ: pose.z || 0,
      tiltDeg: 0,
      boxW: dims.w,
      boxH: dims.h,
      prop: null
    });

    // Естественное затемнение слоем #darkness-canvas (без искусственного CSS-фильтра)
    watchWrapEl.style.filter = "";
  }

  /* --------------------------------------------------------------------------
   * 9. ОЧИСТКА СТУКА И ГЛАВНЫЙ КАДР РЕНДЕРА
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
    if (knockShadowCtx) knockShadowCtx.clearRect(0, 0, KNOCK_SHADOW_W, KNOCK_SHADOW_H);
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
    if (window.GameSettings && typeof window.GameSettings.isOpen === "function" && window.GameSettings.isOpen()) {
      return true;
    }
    const settingsModal = document.getElementById("settings-modal");
    if (settingsModal && (settingsModal.classList.contains("visible") || settingsModal.classList.contains("open"))) {
      return true;
    }
    const invScreen = document.getElementById("inventory-screen");
    if (invScreen && invScreen.classList.contains("visible")) return true;
    if (window.BackpackModule && typeof window.BackpackModule.isOpen === "function" && window.BackpackModule.isOpen()) {
      return true;
    }
    const broModal = document.getElementById("brochure-modal");
    if (broModal && broModal.classList.contains("visible")) return true;
    const lootModal = document.getElementById("loot-center-modal");
    if (lootModal && lootModal.classList.contains("visible")) return true;
    const menuTopBtn = document.getElementById("menu-top-btn");
    if (menuTopBtn && !menuTopBtn.classList.contains("visible")) return true;
    return false;
  }

  function renderCurrentFrame(now) {
    if (!isInitialized || !overlayLayerEl) return;
    const t = now * 0.001;

    // 0) Сначала обновляем 3D-часы, чтобы знать точный watchRaiseProgress для разводки двух правых рук
    evalAndRenderWatch(now);

    const watchDropY = watchRaiseProgress > 0.001 ? watchRaiseProgress * 360 : 0;
    const watchDropX = watchRaiseProgress > 0.001 ? watchRaiseProgress * 65 : 0;

    // 1) Активный 5-слойный стук кулаком (приоритет над спичкой/свечой)
    if (activeAnim && activeAnim.type === "knock") {
      if (state.activePrimaryAssetKey !== "knock") {
        applyAssetToSlot("knock", "coat", primaryImgEl, primaryWrapEl, false);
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

      applyRigTransform(primaryPerspEl, primaryRigEl, primaryWrapEl, primaryPropHolderEl, {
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

      if (handsSettings.knockShake) {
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
      } else {
        renderKnockShadow(pose, pose.proximity, pose.shadowVis, 0, 0);
        if (knockTargetLayerBg) {
          knockTargetLayerBg.style.transform = "";
          knockTargetLayerBg = null;
        }
      }

      primaryWrapEl.style.filter = `brightness(${pose.brightness.toFixed(3)}) contrast(${pose.contrast.toFixed(3)})`;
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

      const assetKey = `match:${currentOutfit}`;
      if (state.activePrimaryAssetKey !== assetKey) {
        applyAssetToSlot("match", currentOutfit, primaryImgEl, primaryWrapEl, false);
        state.activePrimaryAssetKey = assetKey;
      }
      overlayLayerEl.style.display = "block";
      overlayLayerEl.style.perspective = "none";
      overlayLayerEl.style.perspectiveOrigin = "50% 50%";
      igniterPerspEl.style.display = "none";

      const m = getMatchCalib();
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

      applyRigTransform(primaryPerspEl, primaryRigEl, primaryWrapEl, primaryPropHolderEl, {
        x: m.x + extRes.dx + watchDropX,
        y: m.y + extRes.dy + watchDropY,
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

      const extRigX = m.x + extRes.dx + watchDropX;
      const extRigY = m.y + extRes.dy + watchDropY;
      const extOff = computePropPointOffsetFromPivot({
        scale: m.scale,
        scaleX: m.scaleX,
        scaleY: m.scaleY,
        rotZ: m.rotZ + extRes.dRotZ + state.tiltDeg,
        flipX: m.flipX,
        pivotX: m.pivotX,
        pivotY: m.pivotY
      }, m.prop, flamePt.flameX, flamePt.flameY);
      lightState.x1280 = extRigX + state.smoothTorchX + extOff.x + m.light.offsetX;
      lightState.y1280 = extRigY + state.smoothTorchY + extOff.y + m.light.offsetY;
      lightState.radius640 = m.light.radius;
      lightState.igniteScale = extRes.igniteLightScale;
      lightState.active = extRes.igniteLightScale > 0.01;
      return;
    }

    // 1.8) Режим «скрыть спрайт руки, но оставить живой свет» (прозрачный рюкзак поверх игры)
    if (hideVisualKeepLight) {
      overlayLayerEl.style.display = "none";
      igniterPerspEl.style.display = "none";
      if (state.mode === "match") {
        const m = getMatchCalib();
        lightState.x1280 = 640;
        lightState.y1280 = 405;
        lightState.radius640 = m.light.radius;
        lightState.igniteScale = 1;
        lightState.active = true;
      } else if (state.mode === "candle") {
        const c = getCandleCalib();
        lightState.x1280 = 640;
        lightState.y1280 = 405;
        lightState.radius640 = c.light.radius;
        lightState.igniteScale = 1;
        lightState.active = true;
      } else if (state.mode === "kerosene") {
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
      const assetKey = `match:${currentOutfit}`;
      if (state.activePrimaryAssetKey !== assetKey) {
        applyAssetToSlot("match", currentOutfit, primaryImgEl, primaryWrapEl, false);
        state.activePrimaryAssetKey = assetKey;
      }
      igniterPerspEl.style.display = "none";

      const m = getMatchCalib();
      let animRes = { dx: 0, dy: 0, dRotZ: 0, dRotX: 0, dRotY: 0, dScale: 1, flameScale: 1, igniteLightScale: 1, done: true };
      if (activeAnim && activeAnim.type === "match") {
        animRes = evalMatchAnim(now);
      }

      const bob = computeWalkBobOffset(now);
      const flamePt = drawMatchProp(primaryPropCtx, 140, 180, state.burnProgress, animRes.flameScale, m.prop.clipBottom, t, 0);
      applyRigTransform(primaryPerspEl, primaryRigEl, primaryWrapEl, primaryPropHolderEl, {
        x: m.x + animRes.dx + bob.dx + watchDropX,
        y: m.y + animRes.dy + bob.dy + watchDropY,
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

      const mRigX = m.x + animRes.dx + bob.dx + watchDropX;
      const mRigY = m.y + animRes.dy + bob.dy + watchDropY;
      const mOff = computePropPointOffsetFromPivot({
        scale: m.scale * animRes.dScale,
        scaleX: m.scaleX,
        scaleY: m.scaleY,
        rotZ: m.rotZ + animRes.dRotZ + bob.rotZ + state.tiltDeg,
        flipX: m.flipX,
        pivotX: m.pivotX,
        pivotY: m.pivotY
      }, m.prop, flamePt.flameX, flamePt.flameY);
      let lx = mRigX + state.smoothTorchX + mOff.x + m.light.offsetX;
      let ly = mRigY + state.smoothTorchY + mOff.y + m.light.offsetY;
      if (watchRaiseProgress > 0.05) {
        lx = lerp(lx, 845, watchRaiseProgress);
        ly = lerp(ly, 365, watchRaiseProgress);
      }
      lightState.x1280 = lx;
      lightState.y1280 = ly;
      lightState.radius640 = m.light.radius;
      lightState.igniteScale = animRes.igniteLightScale;
      lightState.active = animRes.flameScale > 0.01;
      return;
    }

    // 4) Рука со свечой (+ двухручный поджиг спичкой)
    if (state.mode === "candle") {
      const assetKey = `candle:${currentOutfit}`;
      if (state.activePrimaryAssetKey !== assetKey) {
        applyAssetToSlot("candle", currentOutfit, primaryImgEl, primaryWrapEl, false);
        state.activePrimaryAssetKey = assetKey;
      }

      const c = getCandleCalib();
      const m = getMatchCalib();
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
      applyRigTransform(primaryPerspEl, primaryRigEl, primaryWrapEl, primaryPropHolderEl, {
        x: c.x + bob.dx + watchDropX,
        y: c.y + bob.dy + watchDropY,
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

      const cRigX = c.x + bob.dx + watchDropX;
      const cRigY = c.y + bob.dy + watchDropY;
      const cOff = computePropPointOffsetFromPivot({
        scale: c.scale,
        scaleX: c.scaleX,
        scaleY: c.scaleY,
        rotZ: c.rotZ + bob.rotZ + state.tiltDeg,
        flipX: c.flipX,
        pivotX: c.pivotX,
        pivotY: c.pivotY
      }, c.prop, candlePt.flameX, candlePt.flameY);
      let lx = cRigX + state.smoothTorchX + cOff.x + c.light.offsetX;
      let ly = cRigY + state.smoothTorchY + cOff.y + c.light.offsetY;

      if (showIgniter && igPose) {
        const matchSlot = getCroppedSlot("match", currentOutfit);
        if (!state.activeIgniterAssetReady && matchSlot && matchSlot.ready) {
          applyAssetToSlot("match", currentOutfit, igniterImgEl, igniterWrapEl, true);
          state.activeIgniterAssetReady = true;
        }
        igniterPerspEl.style.display = "block";

        const matchPt = drawMatchProp(igniterPropCtx, 140, 180, 0.08, 0.92, m.prop.clipBottom, t, 0);
        applyRigTransform(igniterPerspEl, igniterRigEl, igniterWrapEl, igniterPropHolderEl, {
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

        if (wickGrow < 0.15) {
          const igOff = computePropPointOffsetFromPivot({
            scale: igPose.scale,
            scaleX: m.scaleX,
            scaleY: m.scaleY,
            rotZ: igPose.rotZ,
            flipX: ci.touch.flipX,
            pivotX: m.pivotX,
            pivotY: m.pivotY
          }, m.prop, matchPt.flameX, matchPt.flameY);
          lx = igPose.x + state.smoothTorchX + igOff.x + c.light.offsetX;
          ly = igPose.y + state.smoothTorchY + igOff.y + c.light.offsetY;
        }
      } else {
        igniterPerspEl.style.display = "none";
      }

      if (watchRaiseProgress > 0.05) {
        lx = lerp(lx, 845, watchRaiseProgress);
        ly = lerp(ly, 365, watchRaiseProgress);
      }

      lightState.x1280 = lx;
      lightState.y1280 = ly;
      lightState.radius640 = c.light.radius;
      lightState.igniteScale = igniteLightScale;
      lightState.active = wickGrow > 0.01 || showIgniter;
    }
  }

  /* --------------------------------------------------------------------------
   * 10. ГИБРИДНЫЙ ЦИКЛ (rAF ДЛЯ АНИМАЦИЙ И ЧАСОВ + 75мс ФОЛБЭК В ПОКОЕ)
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
    if (watchState !== "hidden" && !isUiPaused()) return true;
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

    if (!activeAnim && watchState === "hidden" && !wantBob && walkBlend <= 0.001) {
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
    const wasWatchVisible = watchState !== "hidden" || watchRaiseProgress > 0.001;
    const wasWalkBobbing = walkBlend > 0.001 && (!activeAnim || activeAnim.type !== "knock");

    renderCurrentFrame(now);

    if (
      (wasLightingAnim || wasWalkBobbing || (wasWatchVisible && (state.mode === "match" || state.mode === "candle"))) &&
      typeof state.onLightingUpdate === "function"
    ) {
      try { state.onLightingUpdate(now); } catch (_) {}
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
   * 11. ПУБЛИЧНЫЙ API window.HandsModule
   * ------------------------------------------------------------------------ */
  function setOutfit(outfit) {
    const norm = (outfit === "coat" || outfit === "jacket") ? "coat" : "robe";
    if (currentOutfit === norm) return currentOutfit;
    currentOutfit = norm;
    state.activePrimaryAssetKey = "";
    state.activeIgniterAssetReady = false;
    if (isInitialized && (state.visible || watchState !== "hidden")) {
      renderCurrentFrame(performance.now());
    }
    return currentOutfit;
  }

  function getOutfit() {
    return currentOutfit;
  }

  function toggleWatch() {
    if (!isInitialized) init();
    preloadAssets();
    if (activeAnim && activeAnim.type === "knock") return;
    if (isUiPaused()) return;
    refreshStageRect();

    const now = performance.now();
    if (watchState === "hidden" || watchState === "lowering") {
      prewarmWatchTickSound();
      watchFromProgress = watchRaiseProgress;
      watchAnimStart = now;
      setWatchStateInternal("raising");
    } else {
      watchFromProgress = watchRaiseProgress;
      watchAnimStart = now;
      setWatchStateInternal("lowering");
    }
    renderCurrentFrame(now);
    startRafLoop();
  }

  function playWatchCycle() {
    if (!isInitialized) init();
    preloadAssets();
    if (activeAnim && activeAnim.type === "knock") return;
    if (isUiPaused()) return;
    refreshStageRect();
    prewarmWatchTickSound();

    const now = performance.now();
    watchFromProgress = 0;
    watchAnimStart = now;
    setWatchStateInternal("cycle");
    renderCurrentFrame(now);
    startRafLoop();
  }

  function hideWatch(immediate) {
    if (watchState === "hidden" && watchRaiseProgress === 0) return;
    const now = performance.now();
    if (immediate) {
      watchRaiseProgress = 0;
      watchFromProgress = 0;
      lastWatchTickMinute = null;
      if (watchLayerEl) watchLayerEl.style.display = "none";
      setWatchStateInternal("hidden");
      if (isInitialized && state.visible && (state.mode === "match" || state.mode === "candle")) {
        renderCurrentFrame(now);
        if (typeof state.onLightingUpdate === "function") {
          try { state.onLightingUpdate(now); } catch (_) {}
        }
      }
      if (!needsRafLoop()) {
        stopRafLoop();
        ensureIdleFallbackInterval();
      }
      return;
    }

    if (watchState !== "lowering") {
      watchFromProgress = watchRaiseProgress;
      watchAnimStart = now;
      setWatchStateInternal("lowering");
      renderCurrentFrame(now);
      startRafLoop();
    }
  }

  function isWatchVisible() {
    return watchState !== "hidden";
  }

  function isWatchRaised() {
    return watchState === "raising" || watchState === "held" || watchState === "cycle";
  }

  function onWatchChange(cb) {
    if (typeof cb === "function") watchChangeListeners.add(cb);
  }

  function offWatchChange(cb) {
    watchChangeListeners.delete(cb);
  }

  function setWatchTime(floatMinutesOrNull) {
    if (floatMinutesOrNull === null || floatMinutesOrNull === undefined) {
      manualWatchMinutes = null;
    } else {
      const n = Number(floatMinutesOrNull);
      manualWatchMinutes = Number.isFinite(n) ? n : null;
    }
    if (isInitialized && watchState !== "hidden") {
      renderCurrentFrame(performance.now());
    }
  }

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

    if (activeAnim && activeAnim.type === "knock") return;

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
        if (!needsRafLoop()) stopRafLoop();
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

  function clearHandHint() {
    if (handHintTimerId !== null) {
      clearTimeout(handHintTimerId);
      handHintTimerId = null;
    }
    if (primaryWrapEl) {
      primaryWrapEl.classList.remove("warm-hint-glow");
    }
  }

  function pulseHandHint(durationMs = 3200) {
    if (!isInitialized) init();
    clearHandHint();
    if (!primaryWrapEl) return;
    primaryWrapEl.classList.add("warm-hint-glow");
    const ms = Math.max(200, Number(durationMs) || 3200);
    handHintTimerId = setTimeout(() => {
      handHintTimerId = null;
      if (primaryWrapEl) {
        primaryWrapEl.classList.remove("warm-hint-glow");
      }
    }, ms);
  }

  function setVisualHiddenKeepLight(flag) {
    if (!isInitialized) init();
    const next = Boolean(flag);
    hideVisualKeepLight = next;
    const now = performance.now();
    if (hideVisualKeepLight) {
      if (overlayLayerEl) overlayLayerEl.style.display = "none";
      if (igniterPerspEl) igniterPerspEl.style.display = "none";
      renderCurrentFrame(now);
      if (typeof state.onLightingUpdate === "function") {
        try { state.onLightingUpdate(now); } catch (_) {}
      }
    } else {
      renderCurrentFrame(now);
      if (typeof state.onLightingUpdate === "function") {
        try { state.onLightingUpdate(now); } catch (_) {}
      }
      if (needsRafLoop()) {
        startRafLoop();
      } else if (state.visible && (state.mode === "match" || state.mode === "candle")) {
        ensureIdleFallbackInterval();
      }
    }
    return hideVisualKeepLight;
  }

  function setVisible(visible) {
    if (!isInitialized) init();
    state.visible = Boolean(visible);
    if (activeAnim && activeAnim.type === "knock") return;
    if (activeAnim && activeAnim.type === "matchExtinguish" && !state.visible) return;

    if (!state.visible) {
      if (activeAnim) {
        activeAnim = null;
        if (!needsRafLoop()) stopRafLoop();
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

    const m = getMatchCalib();
    state.mode = "match";
    state.visible = true;
    state.lastMatchBurnProgress = 0;
    activeAnim = {
      type: "match",
      preset: m.anim.preset,
      startTime: now,
      duration: m.anim.durationMs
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
    hideWatch(true);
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
    if (!needsRafLoop()) stopRafLoop();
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
    hideWatch(true);
    clearHandHint();
    hideVisualKeepLight = false;
    currentOutfit = "robe";
    manualWatchMinutes = null;
    lastWatchTickMinute = null;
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
    state.activeIgniterAssetReady = false;

    lightState.x1280 = 640;
    lightState.y1280 = 360;
    lightState.radius640 = HAND_CALIBRATION.match.robe.light.radius;
    lightState.igniteScale = 1;
    lightState.active = false;

    if (overlayLayerEl) overlayLayerEl.style.display = "none";
    if (igniterPerspEl) igniterPerspEl.style.display = "none";
    if (knockShadowCanvas) knockShadowCanvas.style.display = "none";
    if (watchLayerEl) watchLayerEl.style.display = "none";
  }

  function syncHandsSettingsButtons() {
    const modal = document.getElementById("settings-modal");
    if (!modal) return;
    modal.querySelectorAll("[data-hands-setting='walkBob']").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-hands-value") === handsSettings.walkBob);
    });
    const shakeVal = handsSettings.knockShake ? "on" : "off";
    modal.querySelectorAll("[data-hands-setting='knockShake']").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-hands-value") === shakeVal);
    });
    modal.querySelectorAll("[data-hands-setting='watchTick']").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-hands-value") === handsSettings.watchTick);
    });
  }

  function setWalkBob(mode) {
    if (!VALID_WALK_BOBS.includes(mode)) return handsSettings.walkBob;
    handsSettings.walkBob = mode;
    saveHandsSettings(handsSettings);
    syncHandsSettingsButtons();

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

  function setKnockShake(enabled) {
    handsSettings.knockShake = Boolean(enabled);
    saveHandsSettings(handsSettings);
    syncHandsSettingsButtons();

    if (!handsSettings.knockShake) {
      if (knockTargetLayerBg) {
        knockTargetLayerBg.style.transform = "";
        knockTargetLayerBg = null;
      }
      const vignette = document.getElementById("vignette");
      if (vignette) vignette.style.transform = "";
    }
    return handsSettings.knockShake;
  }

  function setWatchTick(mode) {
    if (!VALID_WATCH_TICKS.includes(mode)) return handsSettings.watchTick;
    handsSettings.watchTick = mode;
    saveHandsSettings(handsSettings);
    syncHandsSettingsButtons();
    if (mode !== "off") {
      playWatchTickSound(mode);
    }
    return handsSettings.watchTick;
  }

  function tryInjectHandsSettingsControls() {
    const bodyEl = document.querySelector("#settings-modal .sd-settings-body");
    if (!bodyEl) return false;
    if (
      bodyEl.querySelector("[data-hands-setting='walkBob']") &&
      bodyEl.querySelector("[data-hands-setting='knockShake']") &&
      bodyEl.querySelector("[data-hands-setting='watchTick']")
    ) {
      syncHandsSettingsButtons();
      return true;
    }

    if (!bodyEl.querySelector("[data-hands-setting='walkBob']")) {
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
    }

    if (!bodyEl.querySelector("[data-hands-setting='knockShake']")) {
      const shakeRow = document.createElement("div");
      shakeRow.className = "sd-setting-row hands-injected-setting";

      const shakeLabel = document.createElement("div");
      shakeLabel.className = "sd-setting-label";
      shakeLabel.textContent = "Тряска при стуке";

      const shakeGroup = document.createElement("div");
      shakeGroup.className = "sd-seg-group hands-settings-seg";

      KNOCK_SHAKE_OPTIONS.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sd-seg-btn";
        btn.textContent = opt.label;
        btn.setAttribute("data-hands-setting", "knockShake");
        btn.setAttribute("data-hands-value", opt.attr);
        btn.addEventListener("click", () => {
          setKnockShake(opt.value);
        });
        shakeGroup.appendChild(btn);
      });

      shakeRow.appendChild(shakeLabel);
      shakeRow.appendChild(shakeGroup);
      bodyEl.appendChild(shakeRow);
    }

    if (!bodyEl.querySelector("[data-hands-setting='watchTick']")) {
      const tickRow = document.createElement("div");
      tickRow.className = "sd-setting-row hands-injected-setting";

      const tickLabel = document.createElement("div");
      tickLabel.className = "sd-setting-label";
      tickLabel.textContent = "Звук часов";

      const tickGroup = document.createElement("div");
      tickGroup.className = "sd-seg-group hands-settings-seg";

      WATCH_TICK_OPTIONS.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sd-seg-btn";
        btn.textContent = opt.label;
        btn.setAttribute("data-hands-setting", "watchTick");
        btn.setAttribute("data-hands-value", opt.value);
        btn.addEventListener("click", () => {
          setWatchTick(opt.value);
        });
        tickGroup.appendChild(btn);
      });

      tickRow.appendChild(tickLabel);
      tickRow.appendChild(tickGroup);
      bodyEl.appendChild(tickRow);
    }

    syncHandsSettingsButtons();
    return true;
  }

  function mountSettingsIntegration() {
    if (tryInjectHandsSettingsControls()) return;
    const stageHost = document.getElementById("stage-16x9");
    const bodyHost = document.body;
    if (!stageHost && !bodyHost) return;
    const mo = new MutationObserver(() => {
      if (tryInjectHandsSettingsControls()) {
        mo.disconnect();
      }
    });
    if (stageHost) mo.observe(stageHost, { childList: true, subtree: false });
    if (bodyHost && bodyHost !== stageHost) mo.observe(bodyHost, { childList: true, subtree: false });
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
    setVisualHiddenKeepLight,
    pulseHandHint,
    clearHandHint,
    syncFrame,
    renderFrame: syncFrame,
    triggerMatchIgnite,
    triggerMatchExtinguish,
    triggerCandleIgnite,
    playKnock,
    stopKnock,
    getLightState,
    setWalkBob,
    setKnockShake,
    setWatchTick,
    getSettings: () => ({ walkBob: handsSettings.walkBob, knockShake: handsSettings.knockShake, watchTick: handsSettings.watchTick }),
    setOutfit,
    getOutfit,
    toggleWatch,
    playWatchCycle,
    hideWatch,
    isWatchVisible,
    isWatchRaised,
    onWatchChange,
    offWatchChange,
    setWatchTime,
    reset
  };

  /* --------------------------------------------------------------------------
   * 12. ИНИЦИАЛИЗАЦИЯ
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