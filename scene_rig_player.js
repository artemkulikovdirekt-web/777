/* ============================================================================
 * KOLA PATHOGEN — scene_rig_player.js
 * Единый универсальный 2D-плеер послойных риг-сцен, экспортированных из
 * «2D Риг-Редактор Сцены.html» (scene_rig_config.json + PNG/JPG слои).
 * Подключается одной строкой <script src="scene_rig_player.js"></script>.
 * ========================================================================== */
(function () {
  "use strict";

  if (window.__KOLA_SCENE_RIG_PLAYER_LOADED__) return;
  window.__KOLA_SCENE_RIG_PLAYER_LOADED__ = true;

  /* --------------------------------------------------------------------------
   * 1. КОНСТАНТЫ И ПРЕСЕТЫ СОСТОЯНИЙ (1-В-1 ИЗ 2D РИГ-РЕДАКТОРА СЦЕНЫ)
   * ------------------------------------------------------------------------ */
  const DEFAULT_W = 1280;
  const DEFAULT_H = 720;
  const MAX_RENDER_WIDTH = 1600;
  const MAX_CACHE_SCENES = 4;
  const ANIM_PARTS = ["torso", "head", "hand", "weapon", "camera"];

  const SCENE_STATES = {
    idle: {
      torso:  { preset: "idle_breath",  intensity: 100, speed: 1.0 },
      head:   { preset: "idle_sway",    intensity: 100, speed: 1.0 },
      hand:   { preset: "tension",      intensity: 90,  speed: 1.0 },
      weapon: { preset: "sway",         intensity: 100, speed: 1.0 },
      camera: { preset: "pov_breath",   intensity: 70,  speed: 1.0 }
    },
    talk: {
      torso:  { preset: "idle_breath",  intensity: 100, speed: 1.0 },
      head:   { preset: "talking",      intensity: 110, speed: 1.0 },
      hand:   { preset: "pull",         intensity: 85,  speed: 1.0 },
      weapon: { preset: "sway",         intensity: 100, speed: 1.0 },
      camera: { preset: "pov_breath",   intensity: 70,  speed: 1.0 }
    },
    threat: {
      torso:  { preset: "heavy_breath", intensity: 130, speed: 1.2 },
      head:   { preset: "threat",       intensity: 120, speed: 1.1 },
      hand:   { preset: "shake",        intensity: 120, speed: 1.2 },
      weapon: { preset: "heavy_sway",   intensity: 120, speed: 1.2 },
      camera: { preset: "grab_shake",   intensity: 100, speed: 1.1 }
    }
  };

  /* --------------------------------------------------------------------------
   * 2. ВНУТРЕННЕЕ СОСТОЯНИЕ ПЛЕЕРА И КЭШ ПРЕДЗАГРУЗКИ
   * ------------------------------------------------------------------------ */
  let canvasEl = null;
  let ctx = null;
  let stylesInjected = false;

  let activeScene = null;
  let rafId = null;
  let fadeOutTimer = null;
  let runToken = 0;
  let visibilityBound = false;

  // Лёгкий LRU-кэш предзагруженных сцен (не более MAX_CACHE_SCENES = 4)
  const sceneCache = new Map();

  function cloneAnimMap(src) {
    const out = {};
    for (let i = 0; i < ANIM_PARTS.length; i++) {
      const part = ANIM_PARTS[i];
      const item = (src && src[part]) || SCENE_STATES.idle[part];
      out[part] = {
        preset: typeof item.preset === "string" ? item.preset : "none",
        intensity: Number.isFinite(Number(item.intensity)) ? Number(item.intensity) : 100,
        speed: Number.isFinite(Number(item.speed)) && Number(item.speed) > 0 ? Number(item.speed) : 1.0
      };
    }
    return out;
  }

  function createZeroSmoothAnim() {
    return {
      torso:  { dx: 0, dy: 0, rot: 0, sx: 1, sy: 1 },
      head:   { dx: 0, dy: 0, rot: 0, sx: 1, sy: 1 },
      hand:   { dx: 0, dy: 0, rot: 0, sx: 1, sy: 1 },
      weapon: { dx: 0, dy: 0, rot: 0, sx: 1, sy: 1 },
      camera: { dx: 0, dy: 0, rot: 0, sx: 1, sy: 1 }
    };
  }

  function lerp(a, b, f) {
    return a + (b - a) * f;
  }

  /* --------------------------------------------------------------------------
   * 3. ВСТРАИВАНИЕ В #stage-16x9 И СТИЛИ
   * ------------------------------------------------------------------------ */
  function injectStyles() {
    if (stylesInjected || document.getElementById("scene-rig-player-styles")) {
      stylesInjected = true;
      return;
    }
    const style = document.createElement("style");
    style.id = "scene-rig-player-styles";
    style.textContent = `
      #scene-rig-canvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        z-index: 4;
        pointer-events: none;
        display: none;
        opacity: 0;
        transition: opacity 260ms ease;
      }
    `;
    document.head.appendChild(style);
    stylesInjected = true;
  }

  function ensureCanvasMounted() {
    injectStyles();
    if (canvasEl && canvasEl.isConnected) return canvasEl;

    const existing = document.getElementById("scene-rig-canvas");
    if (existing) {
      canvasEl = existing;
      ctx = canvasEl.getContext("2d");
      return canvasEl;
    }

    const stage = document.getElementById("stage-16x9") || document.body;
    if (!stage) return null;

    canvasEl = document.createElement("canvas");
    canvasEl.id = "scene-rig-canvas";

    const darknessEl = document.getElementById("darkness-canvas");
    if (darknessEl && darknessEl.parentNode === stage) {
      stage.insertBefore(canvasEl, darknessEl);
    } else {
      stage.appendChild(canvasEl);
    }

    ctx = canvasEl.getContext("2d");
    return canvasEl;
  }

  /* --------------------------------------------------------------------------
   * 4. ЗАГРУЗКА JSON И КАРТИНОК СЛОЁВ (БЕЗ МОДИФИКАЦИИ АЛЬФА-КАНАЛА)
   * ------------------------------------------------------------------------ */
  function normalizeBaseDir(baseDir) {
    if (!baseDir || typeof baseDir !== "string") return "";
    const trimmed = baseDir.trim().replace(/\\/g, "/");
    if (!trimmed) return "";
    return trimmed.endsWith("/") ? trimmed : trimmed + "/";
  }

  function resolveAssetUrl(src, baseDir) {
    if (!src || typeof src !== "string") return "";
    const raw = src.trim().replace(/\\/g, "/");
    if (!raw) return "";
    if (/^(?:https?:|data:|blob:|\/)/i.test(raw)) {
      return /^(?:data:|blob:)/i.test(raw) ? raw : encodeURI(raw);
    }
    const prefix = normalizeBaseDir(baseDir);
    const fullPath = prefix ? (prefix + raw.replace(/^\/+/, "")) : raw;
    return encodeURI(fullPath);
  }

  function loadImageStrict(url) {
    return new Promise((resolve) => {
      if (!url || typeof Image === "undefined") {
        resolve(null);
        return;
      }
      const img = new Image();
      img.onload = () => {
        resolve(img.naturalWidth > 0 ? img : null);
      };
      img.onerror = () => {
        resolve(null);
      };
      img.src = url;
    });
  }

  const IMAGE_FALLBACK_EXTS = [".png", ".jpeg", ".jpg", ".webp"];

  async function loadImageWithFallback(rawSrc, baseDir) {
    if (!rawSrc || typeof rawSrc !== "string") return null;
    const primaryUrl = resolveAssetUrl(rawSrc, baseDir);
    if (!primaryUrl) return null;

    const primaryImg = await loadImageStrict(primaryUrl);
    if (primaryImg) return primaryImg;

    const trimmed = rawSrc.trim();
    if (/^(?:data:|blob:)/i.test(trimmed)) return null;

    const match = trimmed.match(/^(.*?)(\.(?:png|jpe?g|webp))(\?[^#]*)?(#.*)?$/i);
    if (!match) return null;

    const basePart = match[1];
    const currentExt = match[2].toLowerCase();
    const queryPart = match[3] || "";
    const hashPart = match[4] || "";

    for (let i = 0; i < IMAGE_FALLBACK_EXTS.length; i++) {
      const ext = IMAGE_FALLBACK_EXTS[i];
      if (ext === currentExt) continue;
      const altSrc = basePart + ext + queryPart + hashPart;
      const altUrl = resolveAssetUrl(altSrc, baseDir);
      if (!altUrl) continue;
      const img = await loadImageStrict(altUrl);
      if (img) return img;
    }

    return null;
  }

  async function resolveConfig(configInput) {
    if (!configInput) return null;
    if (typeof configInput === "object") {
      return configInput;
    }
    if (typeof configInput === "string") {
      if (typeof fetch !== "function") return null;
      const resp = await fetch(encodeURI(configInput.trim()));
      if (!resp || !resp.ok) return null;
      return await resp.json();
    }
    return null;
  }

  function buildCacheKey(opts) {
    if (!opts) return "";
    if (typeof opts.cacheKey === "string" && opts.cacheKey) return opts.cacheKey;
    const cfgPart = typeof opts.config === "string" ? opts.config.trim() : "";
    if (!cfgPart) return "";
    const dirPart = normalizeBaseDir(opts.baseDir || "");
    const imgPart = opts.images && typeof opts.images === "object"
      ? JSON.stringify(opts.images)
      : "";
    return `${cfgPart}|${dirPart}|${imgPart}`;
  }

  function putInCache(key, entry) {
    if (!key) return;
    if (sceneCache.has(key)) {
      sceneCache.delete(key);
    }
    sceneCache.set(key, entry);
    while (sceneCache.size > MAX_CACHE_SCENES) {
      const oldestKey = sceneCache.keys().next().value;
      sceneCache.delete(oldestKey);
    }
  }

  function getFromCache(key) {
    if (!key || !sceneCache.has(key)) return null;
    const entry = sceneCache.get(key);
    // Обновляем позицию в LRU
    sceneCache.delete(key);
    sceneCache.set(key, entry);
    return entry;
  }

  function normalizeLayersFromConfig(cfg) {
    const rawLayers = Array.isArray(cfg && cfg.layers) ? cfg.layers : [];
    const out = [];
    for (let i = 0; i < rawLayers.length; i++) {
      const item = rawLayers[i];
      if (!item || typeof item !== "object") continue;
      out.push({
        id: String(item.id || `layer_${i}`),
        name: String(item.name || item.id || `Слой ${i + 1}`),
        x: Number(item.x) || 0,
        y: Number(item.y) || 0,
        scale: Number.isFinite(Number(item.scale)) ? Number(item.scale) : 100,
        rotation: Number(item.rotation) || 0,
        pivotX: Number.isFinite(Number(item.pivotX)) ? Number(item.pivotX) : 50,
        pivotY: Number.isFinite(Number(item.pivotY)) ? Number(item.pivotY) : 50,
        visible: item.visible !== false,
        locked: Boolean(item.locked),
        parentToTorso: Boolean(item.parentToTorso),
        fileName: typeof item.fileName === "string" ? item.fileName : "",
        img: null,
        loadSeq: 0
      });
    }
    return out;
  }

  async function loadSceneBundle(opts) {
    const cacheKey = buildCacheKey(opts);
    const cached = getFromCache(cacheKey);
    if (cached) {
      return cached;
    }

    const cfg = await resolveConfig(opts.config);
    if (!cfg || !Array.isArray(cfg.layers)) return null;

    const baseDir = opts.baseDir || "";
    const imagesMap = (opts.images && typeof opts.images === "object") ? opts.images : {};

    const loadedImages = {};
    let allLoaded = true;
    const tasks = cfg.layers.map((layer) => {
      if (!layer || !layer.id) return Promise.resolve();
      const rawSrc = imagesMap[layer.id] || layer.fileName || "";
      if (!rawSrc) {
        loadedImages[layer.id] = null;
        return Promise.resolve();
      }
      return loadImageWithFallback(rawSrc, baseDir).then((img) => {
        loadedImages[layer.id] = img;
        if (!img) {
          allLoaded = false;
        }
      });
    });

    await Promise.all(tasks);

    const bundle = { cfg, loadedImages };
    if (cacheKey && allLoaded) {
      putInCache(cacheKey, bundle);
    }
    return bundle;
  }

  /* --------------------------------------------------------------------------
   * 5. ДВИЖОК АНИМАЦИЙ (1-В-1 МАТЕМАТИКА ИЗ 2D РИГ-РЕДАКТОРА СЦЕНЫ)
   * ------------------------------------------------------------------------ */
  function computeTargetAnim(scene, partId, t) {
    const cfg = scene && scene.animations ? scene.animations[partId] : null;
    if (!cfg || cfg.preset === "none" || cfg.intensity === 0) {
      return { dx: 0, dy: 0, rot: 0, sx: 1, sy: 1 };
    }
    const amp = cfg.intensity / 100;
    const spd = cfg.speed;
    const tt = t * spd;

    let dx = 0, dy = 0, rot = 0, sx = 1, sy = 1;

    if (partId === "torso") {
      if (cfg.preset === "idle_breath") {
        const b = Math.sin(tt * 1.6);
        dy = b * 4.5 * amp;
        sy = 1 + (b * -0.008 * amp);
        sx = 1 + (b * 0.004 * amp);
        rot = Math.sin(tt * 0.8) * 0.4 * amp;
      } else if (cfg.preset === "heavy_breath") {
        const b = Math.sin(tt * 3.1) + 0.25 * Math.sin(tt * 6.2);
        dy = b * 8.5 * amp;
        sy = 1 + (b * -0.016 * amp);
        sx = 1 + (b * 0.009 * amp);
        rot = Math.sin(tt * 1.55) * 1.1 * amp;
      }
    } else if (partId === "head") {
      if (cfg.preset === "idle_sway") {
        rot = (Math.sin(tt * 0.95) * 2.2 + Math.sin(tt * 0.42) * 1.0) * amp;
        dx = Math.sin(tt * 0.95 - 0.5) * 3.5 * amp;
        dy = Math.sin(tt * 1.9) * 2.5 * amp;
      } else if (cfg.preset === "talking") {
        const cadence = Math.sin(tt * 5.2) * 0.5 + Math.sin(tt * 8.7) * 0.3 + Math.sin(tt * 2.3) * 0.4;
        const envelope = 0.65 + 0.35 * Math.sin(tt * 1.4);
        dy = cadence * 4.2 * envelope * amp;
        rot = (Math.sin(tt * 2.6) * 2.4 + Math.sin(tt * 6.1) * 1.1) * envelope * amp;
        dx = Math.sin(tt * 1.8) * 3.0 * amp;
        const pulse = Math.max(0, cadence) * 0.014 * envelope * amp;
        sx = 1 + pulse;
        sy = 1 + pulse;
      } else if (cfg.preset === "threat") {
        const lean = 0.5 + 0.5 * Math.sin(tt * 1.1);
        dy = (6 + Math.sin(tt * 2.2) * 3.5) * amp;
        rot = (-3.2 + Math.sin(tt * 1.3) * 1.8) * amp;
        sx = 1 + (0.025 + lean * 0.02) * amp;
        sy = 1 + (0.025 + lean * 0.02) * amp;
      } else if (cfg.preset === "nervous") {
        dx = (Math.sin(tt * 3.7) * 4.5 + Math.sin(tt * 7.9) * 1.8) * amp;
        dy = Math.sin(tt * 5.1) * 2.2 * amp;
        rot = (Math.sin(tt * 2.9) * 2.6 + Math.sin(tt * 9.3) * 0.8) * amp;
      }
    } else if (partId === "hand") {
      if (cfg.preset === "tension") {
        dx = (Math.sin(tt * 11.5) * 0.9 + Math.sin(tt * 1.4) * 2.5) * amp;
        dy = (Math.cos(tt * 9.8) * 0.9 + Math.sin(tt * 1.7) * 3.5) * amp;
        rot = Math.sin(tt * 1.5) * 1.2 * amp;
      } else if (cfg.preset === "shake") {
        const jerk = Math.sin(tt * 10.5) + 0.45 * Math.sin(tt * 21.0);
        dx = jerk * 7.5 * amp;
        dy = (Math.cos(tt * 10.5) * 6.5 + Math.sin(tt * 5.2) * 4.0) * amp;
        rot = jerk * 2.8 * amp;
      } else if (cfg.preset === "pull") {
        const p = 0.5 + 0.5 * Math.sin(tt * 1.5);
        dy = (8 + p * 12) * amp;
        dx = Math.sin(tt * 3.0) * 2.0 * amp;
        rot = (-1.5 - p * 2.0) * amp;
        sx = 1 + p * 0.022 * amp;
        sy = 1 + p * 0.022 * amp;
      }
    } else if (partId === "weapon") {
      if (cfg.preset === "sway") {
        rot = Math.sin(tt * 1.6 - 0.85) * 1.6 * amp;
        dy = Math.sin(tt * 1.6 - 0.6) * 2.8 * amp;
      } else if (cfg.preset === "heavy_sway") {
        rot = (Math.sin(tt * 3.1 - 0.7) * 3.2 + Math.sin(tt * 6.2) * 0.8) * amp;
        dy = Math.sin(tt * 3.1 - 0.5) * 5.5 * amp;
        dx = Math.sin(tt * 2.0) * 2.5 * amp;
      }
    } else if (partId === "camera") {
      if (cfg.preset === "pov_breath") {
        dy = Math.sin(tt * 1.3) * 3.5 * amp;
        dx = Math.sin(tt * 0.65) * 2.2 * amp;
        rot = Math.sin(tt * 0.65) * 0.25 * amp;
      } else if (cfg.preset === "grab_shake") {
        dx = (Math.sin(tt * 10.5) * 5.0 + Math.sin(tt * 17.3) * 2.0) * amp;
        dy = (Math.cos(tt * 10.5) * 4.5 + Math.sin(tt * 13.1) * 1.8) * amp;
        rot = Math.sin(tt * 10.5) * 0.65 * amp;
        sx = 1.02;
        sy = 1.02;
      }
    }

    return { dx, dy, rot, sx, sy };
  }

  function updateSmoothAnims(scene, dt) {
    const blend = 1 - Math.exp(-dt * 10);
    for (let i = 0; i < ANIM_PARTS.length; i++) {
      const id = ANIM_PARTS[i];
      const target = computeTargetAnim(scene, id, scene.animTime);
      const cur = scene.smoothAnim[id];
      cur.dx = lerp(cur.dx, target.dx, blend);
      cur.dy = lerp(cur.dy, target.dy, blend);
      cur.rot = lerp(cur.rot, target.rot, blend);
      cur.sx = lerp(cur.sx, target.sx, blend);
      cur.sy = lerp(cur.sy, target.sy, blend);
    }
  }

  function getLayerDimensions(scene, layer) {
    const src = layer && layer.img;
    if (!src) return { w: scene.baseW, h: scene.baseH };
    return {
      w: src.naturalWidth || src.width || scene.baseW,
      h: src.naturalHeight || src.height || scene.baseH
    };
  }

  function applyLayerTransform(drawCtx, scene, layer, includeTorsoParent) {
    if (includeTorsoParent && layer.parentToTorso && layer.id !== "torso") {
      const torsoLayer = scene.torsoLayer;
      if (torsoLayer) {
        const td = getLayerDimensions(scene, torsoLayer);
        const tAnim = scene.smoothAnim.torso;
        const tpx = torsoLayer.x + (td.w * torsoLayer.pivotX / 100);
        const tpy = torsoLayer.y + (td.h * torsoLayer.pivotY / 100);
        drawCtx.translate(tpx + tAnim.dx, tpy + tAnim.dy);
        drawCtx.rotate(tAnim.rot * Math.PI / 180);
        drawCtx.scale(tAnim.sx, tAnim.sy);
        drawCtx.translate(-tpx, -tpy);
      }
    }

    const dim = getLayerDimensions(scene, layer);
    const anim = scene.smoothAnim[layer.id] || { dx: 0, dy: 0, rot: 0, sx: 1, sy: 1 };
    const px = dim.w * (layer.pivotX / 100);
    const py = dim.h * (layer.pivotY / 100);
    const baseScale = layer.scale / 100;

    drawCtx.translate(layer.x + px + anim.dx, layer.y + py + anim.dy);
    drawCtx.rotate((layer.rotation + anim.rot) * Math.PI / 180);
    drawCtx.scale(baseScale * anim.sx, baseScale * anim.sy);
    drawCtx.translate(-px, -py);
  }

  function renderFrame(scene) {
    if (!ctx || !canvasEl || !scene) return;

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
    ctx.save();
    ctx.scale(scene.renderScale, scene.renderScale);

    // POV-камера (в координатах baseW × baseH)
    const cam = scene.smoothAnim.camera;
    if (cam.dx !== 0 || cam.dy !== 0 || cam.rot !== 0 || cam.sx !== 1 || cam.sy !== 1) {
      ctx.translate(scene.baseW / 2 + cam.dx, scene.baseH / 2 + cam.dy);
      ctx.rotate(cam.rot * Math.PI / 180);
      ctx.scale(cam.sx, cam.sy);
      ctx.translate(-scene.baseW / 2, -scene.baseH / 2);
    }

    // Отрисовка произвольного числа слоёв в Z-порядке из cfg.layers
    for (let i = 0; i < scene.layers.length; i++) {
      const layer = scene.layers[i];
      if (!layer.visible || !layer.img) continue;

      ctx.save();
      applyLayerTransform(ctx, scene, layer, true);
      ctx.drawImage(layer.img, 0, 0);
      ctx.restore();
    }

    ctx.restore();
  }

  /* --------------------------------------------------------------------------
   * 6. ЦИКЛ ОТРИСОВКИ (С ОГРАНИЧЕНИЕМ FPS И ПАУЗОЙ ПО visibilitychange)
   * ------------------------------------------------------------------------ */
  function cancelLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function startLoop() {
    if (!activeScene || rafId !== null) return;
    if (typeof document !== "undefined" && document.hidden) return;

    activeScene.lastFrameTs = 0;
    activeScene.lastRenderTs = 0;

    const tick = (ts) => {
      rafId = null;
      if (!activeScene) return;
      if (typeof document !== "undefined" && document.hidden) return;

      const minInterval = activeScene.minFrameMs;
      if (activeScene.lastRenderTs && minInterval > 0 && (ts - activeScene.lastRenderTs) < minInterval) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      if (!activeScene.lastFrameTs) activeScene.lastFrameTs = ts;
      const rawDt = Math.min(0.05, Math.max(0.001, (ts - activeScene.lastFrameTs) / 1000));
      activeScene.lastFrameTs = ts;
      activeScene.lastRenderTs = ts;

      activeScene.animTime += rawDt * activeScene.globalSpeed;
      updateSmoothAnims(activeScene, rawDt);
      renderFrame(activeScene);

      if (activeScene) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
  }

  function onVisibilityChange() {
    if (!activeScene) return;
    if (document.hidden) {
      cancelLoop();
    } else {
      startLoop();
    }
  }

  function bindVisibilityListener() {
    if (visibilityBound || typeof document === "undefined") return;
    document.addEventListener("visibilitychange", onVisibilityChange);
    visibilityBound = true;
  }

  function unbindVisibilityListener() {
    if (!visibilityBound || typeof document === "undefined") return;
    document.removeEventListener("visibilitychange", onVisibilityChange);
    visibilityBound = false;
  }

  /* --------------------------------------------------------------------------
   * 7. УПРАВЛЕНИЕ АКТИВНОЙ СЦЕНОЙ И ПУБЛИЧНЫЙ API window.SceneRigPlayer
   * ------------------------------------------------------------------------ */
  function applyStateToActive(stateKey) {
    if (!activeScene) return false;
    if (stateKey === "config") {
      activeScene.animations = cloneAnimMap(activeScene.configAnimations);
      activeScene.baseHeadPreset = activeScene.calmHeadOverride || (activeScene.animations.head.preset === "talking"
        ? "idle_sway"
        : activeScene.animations.head.preset);
      return true;
    }
    if (SCENE_STATES[stateKey]) {
      activeScene.animations = cloneAnimMap(SCENE_STATES[stateKey]);
      if (stateKey !== "talk") {
        activeScene.baseHeadPreset = activeScene.animations.head.preset;
      }
      return true;
    }
    return false;
  }

  function setTalking(isTalking) {
    if (!activeScene || !activeScene.animations || !activeScene.animations.head) return false;
    const head = activeScene.animations.head;
    if (isTalking) {
      if (!activeScene.calmHeadOverride && head.preset !== "talking") {
        activeScene.baseHeadPreset = head.preset || "idle_sway";
      }
      head.preset = "talking";
      head.intensity = Math.max(115, activeScene.baseHeadIntensity || 100);
      head.speed = Math.max(1.0, activeScene.baseHeadSpeed || 1.0);
    } else {
      const calmPreset = activeScene.calmHeadOverride || (activeScene.baseHeadPreset && activeScene.baseHeadPreset !== "talking"
        ? activeScene.baseHeadPreset
        : "idle_sway");
      head.preset = calmPreset;
      if (calmPreset === "threat") {
        head.intensity = Math.max(120, activeScene.baseHeadIntensity || 100);
        head.speed = Math.max(1.05, activeScene.baseHeadSpeed || 1.0);
      } else {
        head.intensity = activeScene.baseHeadIntensity || 100;
        head.speed = activeScene.baseHeadSpeed || 1.0;
      }
    }
    return true;
  }

  function setPartAnim(partId, partialCfg) {
    if (!activeScene || !activeScene.animations || !activeScene.animations[partId]) return false;
    if (!partialCfg || typeof partialCfg !== "object") return false;
    const dst = activeScene.animations[partId];
    if (typeof partialCfg.preset === "string") {
      dst.preset = partialCfg.preset;
      if (partId === "head" && partialCfg.preset !== "talking") {
        activeScene.baseHeadPreset = partialCfg.preset;
      }
    }
    if (partialCfg.intensity !== undefined && Number.isFinite(Number(partialCfg.intensity))) {
      dst.intensity = Number(partialCfg.intensity);
    }
    if (partialCfg.speed !== undefined && Number.isFinite(Number(partialCfg.speed)) && Number(partialCfg.speed) > 0) {
      dst.speed = Number(partialCfg.speed);
    }
    return true;
  }

  async function setLayerImage(layerId, src) {
    if (!activeScene || !layerId) return false;
    const myScene = activeScene;
    const layer = myScene.layers.find((l) => l.id === layerId);
    if (!layer) return false;

    const seq = ++layer.loadSeq;
    if (!src) {
      layer.img = null;
      if (activeScene === myScene) renderFrame(myScene);
      return true;
    }

    const img = await loadImageWithFallback(src, myScene.baseDir);
    if (activeScene !== myScene || layer.loadSeq !== seq) return false;
    if (!img) return false;

    layer.img = img;
    renderFrame(myScene);
    return true;
  }

  function finalizeStop() {
    cancelLoop();
    unbindVisibilityListener();
    activeScene = null;
    if (fadeOutTimer) {
      clearTimeout(fadeOutTimer);
      fadeOutTimer = null;
    }
    if (ctx && canvasEl) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
    }
    if (canvasEl) {
      canvasEl.style.opacity = "0";
      canvasEl.style.display = "none";
    }
  }

  function stop(fadeOutMs = 0) {
    runToken++;
    if (fadeOutTimer) {
      clearTimeout(fadeOutTimer);
      fadeOutTimer = null;
    }
    const ms = Math.max(0, Math.round(Number(fadeOutMs) || 0));
    if (ms <= 0 || !canvasEl || canvasEl.style.display === "none") {
      finalizeStop();
      return;
    }
    canvasEl.style.transition = `opacity ${ms}ms ease`;
    canvasEl.style.opacity = "0";
    const myToken = runToken;
    fadeOutTimer = setTimeout(() => {
      fadeOutTimer = null;
      if (runToken !== myToken) return;
      finalizeStop();
    }, ms + 16);
  }

  async function preload(opts) {
    if (!opts || typeof opts !== "object") return false;
    try {
      const bundle = await loadSceneBundle(opts);
      return Boolean(bundle);
    } catch (_) {
      return false;
    }
  }

  async function show(opts) {
    if (!opts || typeof opts !== "object") return null;

    const myToken = ++runToken;
    if (fadeOutTimer) {
      clearTimeout(fadeOutTimer);
      fadeOutTimer = null;
    }

    let bundle = null;
    try {
      bundle = await loadSceneBundle(opts);
    } catch (_) {
      bundle = null;
    }

    if (myToken !== runToken || !bundle || !bundle.cfg) {
      return null;
    }

    const canvas = ensureCanvasMounted();
    if (!canvas || !ctx) return null;

    const cfg = bundle.cfg;
    const baseW = (cfg.canvas && Number(cfg.canvas.width)) || DEFAULT_W;
    const baseH = (cfg.canvas && Number(cfg.canvas.height)) || DEFAULT_H;
    const renderScale = Math.min(1, MAX_RENDER_WIDTH / Math.max(1, baseW));
    const targetW = Math.max(1, Math.round(baseW * renderScale));
    const targetH = Math.max(1, Math.round(baseH * renderScale));

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const layers = normalizeLayersFromConfig(cfg);
    for (let i = 0; i < layers.length; i++) {
      const layer = layers[i];
      layer.img = bundle.loadedImages[layer.id] || null;
    }

    const configAnimations = cloneAnimMap(cfg.animations || SCENE_STATES.idle);
    const reqState = opts.state;
    const initialAnimations = (reqState && reqState !== "config" && SCENE_STATES[reqState])
      ? cloneAnimMap(SCENE_STATES[reqState])
      : cloneAnimMap(configAnimations);

    const fps = Number.isFinite(Number(opts.fps)) && Number(opts.fps) > 0 ? Number(opts.fps) : 30;
    const minFrameMs = fps >= 60 ? 0 : (1000 / fps) * 0.92;
    const globalSpeed = Number.isFinite(Number(cfg.globalSpeed)) && Number(cfg.globalSpeed) > 0
      ? Number(cfg.globalSpeed)
      : 1.0;

    const calmOverride = (typeof opts.calmHeadPreset === "string" && opts.calmHeadPreset && opts.calmHeadPreset !== "talking")
      ? opts.calmHeadPreset
      : null;
    const baseHeadPreset = calmOverride || (initialAnimations.head.preset === "talking"
      ? "idle_sway"
      : (initialAnimations.head.preset || "idle_sway"));
    const baseHeadIntensity = initialAnimations.head.intensity;
    const baseHeadSpeed = initialAnimations.head.speed;

    if (calmOverride && initialAnimations.head.preset === calmOverride) {
      initialAnimations.head.intensity = Math.max(115, initialAnimations.head.intensity);
    }

    cancelLoop();

    activeScene = {
      token: myToken,
      baseW,
      baseH,
      renderScale,
      baseDir: opts.baseDir || "",
      globalSpeed,
      minFrameMs,
      layers,
      torsoLayer: layers.find((l) => l.id === "torso") || null,
      configAnimations,
      animations: initialAnimations,
      calmHeadOverride: calmOverride,
      baseHeadPreset,
      baseHeadIntensity,
      baseHeadSpeed,
      smoothAnim: createZeroSmoothAnim(),
      animTime: 0,
      lastFrameTs: 0,
      lastRenderTs: 0
    };

    // Первый кадр сразу в буфер до показа, чтобы избежать мигания пустым экраном
    renderFrame(activeScene);

    const fadeInMs = opts.fadeInMs !== undefined && Number.isFinite(Number(opts.fadeInMs))
      ? Math.max(0, Math.round(Number(opts.fadeInMs)))
      : 240;

    canvas.style.transition = fadeInMs > 0 ? `opacity ${fadeInMs}ms ease` : "none";
    canvas.style.display = "block";
    if (fadeInMs <= 0) {
      canvas.style.opacity = "1";
    } else {
      canvas.style.opacity = "0";
      // Принудительный reflow перед запуском плавного появления
      void canvas.offsetWidth;
      canvas.style.opacity = "1";
    }

    bindVisibilityListener();
    startLoop();

    const controller = {
      setState(stateKey) {
        if (!activeScene || activeScene.token !== myToken) return false;
        return applyStateToActive(stateKey);
      },
      setTalking(flag) {
        if (!activeScene || activeScene.token !== myToken) return false;
        return setTalking(Boolean(flag));
      },
      setLayerImage(layerId, src) {
        if (!activeScene || activeScene.token !== myToken) return Promise.resolve(false);
        return setLayerImage(layerId, src);
      },
      setPartAnim(partId, partialCfg) {
        if (!activeScene || activeScene.token !== myToken) return false;
        return setPartAnim(partId, partialCfg);
      },
      stop(fadeMs = 0) {
        if (!activeScene || activeScene.token !== myToken) return;
        stop(fadeMs);
      }
    };

    return controller;
  }

  function isActive() {
    return Boolean(activeScene && canvasEl && canvasEl.style.display !== "none");
  }

  function clearCache() {
    sceneCache.clear();
  }

  window.SceneRigPlayer = {
    show,
    setState: applyStateToActive,
    setTalking,
    setPartAnim,
    setLayerImage,
    preload,
    stop,
    isActive,
    clearCache
  };
})();