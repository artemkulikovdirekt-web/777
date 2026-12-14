/* ============================================================================
 * KOLA PATHOGEN — fmv_module.js
 * Полностью автономный модуль FMV-видеопереходов:
 *   - Таблицы видеопереходов (STAIR_AFTER, STREET_REPLACE, PATH_AFTER)
 *   - Один переиспользуемый <video id="fmv-transition-video"> внутри #stage-16x9
 *   - Одноразовые видеопереходы (play), зацикленные сцены (playLoop) и прогрев (warmup)
 *   - Связь с window.KOLA_TIMINGS (timings_config.js) + окно «Настройки» (localStorage)
 *   - Оптимизация под iOS Safari, Android, Telegram Mini App и слабые ПК:
 *     нулевая предзагрузка при старте, тихий HTTP-prefetch, параллельный прогрев
 *     декодера перед стартом, мгновенное освобождение RAM после каждого ролика
 * ========================================================================== */
(function () {
  "use strict";

  if (window.__KOLA_FMV_MODULE_LOADED__) return;
  window.__KOLA_FMV_MODULE_LOADED__ = true;

  /* --------------------------------------------------------------------------
   * 1. ТАБЛИЦЫ ВИДЕОПЕРЕХОДОВ И НАСТРОЙКИ ТАЙМИНГОВ
   * ------------------------------------------------------------------------ */
  const VIDEO_DIR = "видеоассеты/";
  const VIDEO_EXT = ".mp4";

  const FMV_STORAGE_KEY = "kola_fmv_settings_v1";
  const VALID_PRE_VIDEO_MS = [150, 250, 430, 600, 860];
  const VALID_POST_VIDEO_MS = [0, 250, 450, 700];
  const DEFAULT_FMV_SETTINGS = {
    preVideoMs: 430,
    postVideoMs: 250
  };

  const PRE_VIDEO_OPTIONS = [
    { value: 150, label: "0.15 с" },
    { value: 250, label: "0.25 с" },
    { value: 430, label: "0.43 с" },
    { value: 600, label: "0.60 с" },
    { value: 860, label: "0.86 с" }
  ];

  const POST_VIDEO_OPTIONS = [
    { value: 0, label: "0 с" },
    { value: 250, label: "0.25 с" },
    { value: 450, label: "0.45 с" },
    { value: 700, label: "0.70 с" }
  ];

  let userChangedInSession = false;

  function loadFmvSettings() {
    const out = { ...DEFAULT_FMV_SETTINGS };
    try {
      const raw = window.localStorage && window.localStorage.getItem(FMV_STORAGE_KEY);
      if (!raw) return out;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        const pre = Number(parsed.preVideoMs);
        if (VALID_PRE_VIDEO_MS.includes(pre)) out.preVideoMs = pre;
        const post = Number(parsed.postVideoMs);
        if (VALID_POST_VIDEO_MS.includes(post)) out.postVideoMs = post;
      }
    } catch (_) {}
    return out;
  }

  function saveFmvSettings(cfg) {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(FMV_STORAGE_KEY, JSON.stringify({
          preVideoMs: cfg.preVideoMs,
          postVideoMs: cfg.postVideoMs
        }));
      }
    } catch (_) {}
  }

  const fmvSettings = loadFmvSettings();

  function getVideoFadeInMs() {
    const sec = window.KOLA_TIMINGS && window.KOLA_TIMINGS.fmv && window.KOLA_TIMINGS.fmv.videoFadeInSec;
    const val = (sec !== null && sec !== undefined && sec !== "") ? Number(sec) : 0.10;
    return Math.max(40, Math.round((Number.isFinite(val) ? val : 0.10) * 1000));
  }

  function getVideoFadeOutMs() {
    const sec = window.KOLA_TIMINGS && window.KOLA_TIMINGS.fmv && window.KOLA_TIMINGS.fmv.videoFadeOutSec;
    const val = (sec !== null && sec !== undefined && sec !== "") ? Number(sec) : 0.16;
    return Math.max(40, Math.round((Number.isFinite(val) ? val : 0.16) * 1000));
  }

  const STAIR_AFTER = Object.freeze({
    "p2_3->p2_4": "пять вверх 1",
    "p2_6->p2_7": "пять вверх 2",
    "p2_9->p2_10": "пять вверх 2",
    "p2_12->p2_13": "пять вверх 2",
    "p1_3->p1_4": "пять вниз 3",
    "p1_6->p1_7": "пять вниз 3",
    "p1_10->p1_11": "пять вниз 2",
    "p1_14->p1_15": "пять вниз 1"
  });

  const STREET_REPLACE = Object.freeze({
    "street_5": "походка",
    "street_10": "походка",
    "street_14": "походка",
    "b2_path_12": "походка",
    "b2_path_17": "походка"
  });

  const PATH_AFTER = Object.freeze({
    "b2_path_8->b2_path_9": "девятина"
  });

  function hasOwn(obj, key) {
    return Object.prototype.hasOwnProperty.call(obj, key);
  }

  function buildVideoUrl(fileNameNoExt) {
    return encodeURI(VIDEO_DIR + fileNameNoExt + VIDEO_EXT);
  }

  function getStairVideo(fromKey, toKey) {
    if (!fromKey || !toKey) return null;
    const pairKey = `${fromKey}->${toKey}`;
    return hasOwn(STAIR_AFTER, pairKey) ? STAIR_AFTER[pairKey] : null;
  }

  function getPathAfterVideo(fromKey, toKey) {
    if (!fromKey || !toKey) return null;
    const pairKey = `${fromKey}->${toKey}`;
    return hasOwn(PATH_AFTER, pairKey) ? PATH_AFTER[pairKey] : null;
  }

  function getReplaceVideo(sceneKey) {
    if (!sceneKey) return null;
    return hasOwn(STREET_REPLACE, sceneKey) ? STREET_REPLACE[sceneKey] : null;
  }

  function isReplacedScene(sceneKey) {
    return Boolean(sceneKey && hasOwn(STREET_REPLACE, sceneKey));
  }

  /* --------------------------------------------------------------------------
   * 2. СОСТОЯНИЕ МОДУЛЯ И ССЫЛКИ НА DOM / ТАЙМЕРЫ
   * ------------------------------------------------------------------------ */
  let videoEl = null;
  let playToken = 0;
  let playing = false;
  let looping = false;
  let startTimer = null;
  let playTimer = null;
  let fadeTimer = null;
  let fadeRafId = null;
  let activeResolve = null;
  let settingsObserver = null;

  const blobUrlMap = new Map();
  const inFlightPrefetchMap = new Map();
  let blobCacheEpoch = 0;

  function resolveVideoUrl(fileNameNoExt) {
    if (fileNameNoExt && typeof fileNameNoExt === "string" && blobUrlMap.has(fileNameNoExt)) {
      return blobUrlMap.get(fileNameNoExt);
    }
    return buildVideoUrl(fileNameNoExt);
  }

  /* --------------------------------------------------------------------------
   * 3. ДИНАМИЧЕСКАЯ ВСТАВКА СТИЛЕЙ И <video id="fmv-transition-video">
   * ------------------------------------------------------------------------ */
  function injectStyles() {
    if (document.getElementById("fmv-module-styles")) return;
    const fadeInMs = getVideoFadeInMs();
    const style = document.createElement("style");
    style.id = "fmv-module-styles";
    style.textContent = `
      #fmv-transition-video {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        z-index: 3;
        pointer-events: none;
        opacity: 0;
        display: none;
        transition: opacity ${fadeInMs}ms ease;
        background: #000;
      }

      #settings-modal .sd-settings-card {
        max-height: 94%;
        display: flex;
        flex-direction: column;
      }
      #settings-modal .sd-settings-body {
        overflow-y: auto;
      }
      .fmv-settings-seg .sd-seg-btn {
        padding: 8px 6px;
        font-size: 11.5px;
        white-space: nowrap;
      }
    `;
    (document.head || document.documentElement).appendChild(style);
  }

  function applyMobileVideoAttrs(video) {
    video.muted = true;
    video.defaultMuted = true;
    video.volume = 0;
    video.playsInline = true;
    video.controls = false;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.setAttribute("preload", "none");
    video.setAttribute("disablepictureinpicture", "");
    video.setAttribute("disableremoteplayback", "");
  }

  function ensureMounted() {
    injectStyles();

    if (videoEl && videoEl.isConnected) return videoEl;

    const existing = document.getElementById("fmv-transition-video");
    if (existing && existing.tagName === "VIDEO") {
      videoEl = existing;
      applyMobileVideoAttrs(videoEl);
      return videoEl;
    }

    const stage = document.getElementById("stage-16x9");
    if (!stage) return null;

    const video = document.createElement("video");
    video.id = "fmv-transition-video";
    applyMobileVideoAttrs(video);

    const darkCanvas = document.getElementById("darkness-canvas");
    if (darkCanvas && darkCanvas.parentNode === stage) {
      stage.insertBefore(video, darkCanvas);
    } else {
      stage.appendChild(video);
    }

    videoEl = video;
    return videoEl;
  }

  /* --------------------------------------------------------------------------
   * 4. ИНТЕГРАЦИЯ НАСТРОЕК В ОКНО «НАСТРОЙКИ» (#settings-modal)
   * ------------------------------------------------------------------------ */
  function syncFmvSettingsButtons() {
    const modal = document.getElementById("settings-modal");
    if (!modal) return;
    modal.querySelectorAll("[data-fmv-setting]").forEach((btn) => {
      const key = btn.getAttribute("data-fmv-setting");
      const val = Number(btn.getAttribute("data-fmv-value"));
      let active = false;
      if (key === "preVideoMs") active = fmvSettings.preVideoMs === val;
      else if (key === "postVideoMs") active = fmvSettings.postVideoMs === val;
      btn.classList.toggle("active", active);
    });
  }

  function getPreVideoMs() {
    if (window.KOLA_TIMINGS && window.KOLA_TIMINGS.overrideSettingsMenu && !userChangedInSession) {
      const sec = window.KOLA_TIMINGS.fmv && window.KOLA_TIMINGS.fmv.preVideoSec;
      if (sec !== null && sec !== undefined && sec !== "") {
        const num = Number(sec);
        if (Number.isFinite(num)) return Math.max(0, Math.round(num * 1000));
      }
    }
    return fmvSettings.preVideoMs;
  }

  function getPostVideoMs() {
    if (window.KOLA_TIMINGS && window.KOLA_TIMINGS.overrideSettingsMenu && !userChangedInSession) {
      const sec = window.KOLA_TIMINGS.fmv && window.KOLA_TIMINGS.fmv.postVideoHoldSec;
      if (sec !== null && sec !== undefined && sec !== "") {
        const num = Number(sec);
        if (Number.isFinite(num)) return Math.max(0, Math.round(num * 1000));
      }
    }
    return fmvSettings.postVideoMs;
  }

  function getSettings() {
    return {
      preVideoMs: getPreVideoMs(),
      postVideoMs: getPostVideoMs()
    };
  }

  function setSettings(partial) {
    if (partial && typeof partial === "object") {
      let changed = false;
      if (partial.preVideoMs !== undefined) {
        const pre = Number(partial.preVideoMs);
        if (VALID_PRE_VIDEO_MS.includes(pre) && fmvSettings.preVideoMs !== pre) {
          fmvSettings.preVideoMs = pre;
          changed = true;
        }
      }
      if (partial.postVideoMs !== undefined) {
        const post = Number(partial.postVideoMs);
        if (VALID_POST_VIDEO_MS.includes(post) && fmvSettings.postVideoMs !== post) {
          fmvSettings.postVideoMs = post;
          changed = true;
        }
      }
      if (changed) {
        saveFmvSettings(fmvSettings);
      }
    }
    syncFmvSettingsButtons();
    return getSettings();
  }

  function buildTimingSettingRow(labelText, settingKey, options) {
    const row = document.createElement("div");
    row.className = "sd-setting-row fmv-injected-setting";

    const label = document.createElement("div");
    label.className = "sd-setting-label";
    label.textContent = labelText;

    const group = document.createElement("div");
    group.className = "sd-seg-group fmv-settings-seg";

    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sd-seg-btn";
      btn.textContent = opt.label;
      btn.setAttribute("data-fmv-setting", settingKey);
      btn.setAttribute("data-fmv-value", String(opt.value));
      btn.addEventListener("click", () => {
        userChangedInSession = true;
        setSettings({ [settingKey]: opt.value });
      });
      group.appendChild(btn);
    });

    row.appendChild(label);
    row.appendChild(group);
    return row;
  }

  function tryInjectFmvSettingsControls() {
    const bodyEl = document.querySelector("#settings-modal .sd-settings-body");
    if (!bodyEl) return false;
    if (bodyEl.querySelector(".fmv-injected-setting")) {
      syncFmvSettingsButtons();
      return true;
    }

    bodyEl.appendChild(buildTimingSettingRow("Кадр до видео", "preVideoMs", PRE_VIDEO_OPTIONS));
    bodyEl.appendChild(buildTimingSettingRow("Кадр после видео", "postVideoMs", POST_VIDEO_OPTIONS));
    syncFmvSettingsButtons();
    return true;
  }

  function mountSettingsIntegration() {
    if (tryInjectFmvSettingsControls()) return;
    if (settingsObserver || typeof MutationObserver !== "function") return;
    const host = document.getElementById("stage-16x9") || document.body;
    if (!host) return;

    settingsObserver = new MutationObserver(() => {
      if (tryInjectFmvSettingsControls()) {
        settingsObserver.disconnect();
        settingsObserver = null;
      }
    });
    settingsObserver.observe(host, { childList: true, subtree: true });
  }

  /* --------------------------------------------------------------------------
   * 5. УТИЛИТЫ ОЧИСТКИ ТАЙМЕРОВ, ОБРАБОТЧИКОВ И ОСВОБОЖДЕНИЯ ДЕКОДЕРА
   * ------------------------------------------------------------------------ */
  function clearTimers() {
    if (startTimer !== null) {
      clearTimeout(startTimer);
      startTimer = null;
    }
    if (playTimer !== null) {
      clearTimeout(playTimer);
      playTimer = null;
    }
    if (fadeTimer !== null) {
      clearTimeout(fadeTimer);
      fadeTimer = null;
    }
    if (fadeRafId !== null) {
      cancelAnimationFrame(fadeRafId);
      fadeRafId = null;
    }
  }

  function detachHandlers(video) {
    if (!video) return;
    video.onplaying = null;
    video.onended = null;
    video.onerror = null;
  }

  function releaseVideoElement(video) {
    if (!video) return;
    video.loop = false;
    video.removeAttribute("loop");
    delete video.dataset.warmedUrl;
    video.setAttribute("preload", "none");
    video.style.opacity = "0";
    try {
      video.pause();
    } catch (_) {}
    video.removeAttribute("src");
    try {
      video.load();
    } catch (_) {}
    video.style.visibility = "hidden";
    video.style.display = "none";
  }

  /* --------------------------------------------------------------------------
   * 6. ПУБЛИЧНЫЕ МЕТОДЫ: stop(), isPlaying(), isLooping(), prefetch(), warmup(), play(), playLoop()
   * ------------------------------------------------------------------------ */
  function stop() {
    playToken++;
    clearTimers();
    if (videoEl) {
      videoEl.loop = false;
      videoEl.removeAttribute("loop");
      delete videoEl.dataset.warmedUrl;
      videoEl.setAttribute("preload", "none");
      detachHandlers(videoEl);
      releaseVideoElement(videoEl);
    }
    playing = false;
    looping = false;
    if (typeof activeResolve === "function") {
      const resolvePrev = activeResolve;
      activeResolve = null;
      resolvePrev();
    }
  }

  function isPlaying() {
    return Boolean(playing);
  }

  function isLooping() {
    return Boolean(looping);
  }

  function isCached(fileNameNoExt) {
    return Boolean(fileNameNoExt && typeof fileNameNoExt === "string" && blobUrlMap.has(fileNameNoExt));
  }

  function clearBlobCache() {
    blobCacheEpoch++;
    blobUrlMap.forEach((blobUrl) => {
      try {
        if (typeof URL !== "undefined" && typeof URL.revokeObjectURL === "function") {
          URL.revokeObjectURL(blobUrl);
        }
      } catch (_) {}
    });
    blobUrlMap.clear();
    inFlightPrefetchMap.clear();
    if (videoEl && !playing) {
      delete videoEl.dataset.warmedUrl;
    }
  }

  function prefetch(fileNameNoExt) {
    if (!fileNameNoExt || typeof fileNameNoExt !== "string") {
      return Promise.resolve(false);
    }
    if (blobUrlMap.has(fileNameNoExt)) {
      return Promise.resolve(true);
    }
    if (inFlightPrefetchMap.has(fileNameNoExt)) {
      return inFlightPrefetchMap.get(fileNameNoExt);
    }
    if (
      typeof window.fetch !== "function" ||
      typeof URL === "undefined" ||
      typeof URL.createObjectURL !== "function"
    ) {
      return Promise.resolve(false);
    }

    const epoch = blobCacheEpoch;
    const promise = Promise.resolve()
      .then(() => window.fetch(buildVideoUrl(fileNameNoExt)))
      .then((res) => {
        if (!res || !res.ok) return null;
        return res.blob();
      })
      .then((blob) => {
        if (!blob || !blob.size) return false;
        if (epoch !== blobCacheEpoch) return false;
        if (blobUrlMap.has(fileNameNoExt)) return true;
        const blobUrl = URL.createObjectURL(blob);
        blobUrlMap.set(fileNameNoExt, blobUrl);
        return true;
      })
      .catch(() => false)
      .finally(() => {
        if (inFlightPrefetchMap.get(fileNameNoExt) === promise) {
          inFlightPrefetchMap.delete(fileNameNoExt);
        }
      });

    inFlightPrefetchMap.set(fileNameNoExt, promise);
    return promise;
  }

  function preloadVideos(fileNames, onProgress, opts = {}) {
    const options = opts && typeof opts === "object" ? opts : {};
    const rawConcurrency = Number(options.concurrency);
    const concurrency = Number.isFinite(rawConcurrency) && rawConcurrency >= 1
      ? Math.floor(rawConcurrency)
      : 2;
    const progressCb = typeof onProgress === "function" ? onProgress : null;

    const uniqueNames = [];
    const seen = new Set();
    if (Array.isArray(fileNames)) {
      for (let i = 0; i < fileNames.length; i++) {
        const raw = fileNames[i];
        if (typeof raw !== "string") continue;
        const name = raw.trim();
        if (!name || seen.has(name)) continue;
        seen.add(name);
        uniqueNames.push(name);
      }
    }

    const total = uniqueNames.length;
    if (total === 0) {
      return Promise.resolve({ done: 0, total: 0, loaded: 0 });
    }

    let nextIdx = 0;
    let done = 0;
    let loaded = 0;

    const workerCount = Math.min(concurrency, total);
    const workers = [];
    for (let w = 0; w < workerCount; w++) {
      workers.push((async () => {
        while (nextIdx < total) {
          const fileName = uniqueNames[nextIdx++];
          const ok = await prefetch(fileName).catch(() => false);
          if (ok) loaded++;
          done++;
          if (progressCb) {
            try {
              progressCb(done, total, fileName);
            } catch (_) {}
          }
        }
      })());
    }

    return Promise.all(workers).then(() => ({ done, total, loaded }));
  }

  function warmup(fileNameNoExt) {
    if (playing) return;
    if (!fileNameNoExt || typeof fileNameNoExt !== "string") return;

    const video = ensureMounted();
    if (!video) return;

    const url = resolveVideoUrl(fileNameNoExt);
    if (video.dataset.warmedUrl === url && !video.error && video.networkState !== 3) return;

    detachHandlers(video);
    applyMobileVideoAttrs(video);
    video.loop = false;
    video.removeAttribute("loop");
    video.setAttribute("preload", "auto");
    video.style.display = "block";
    video.style.visibility = "hidden";
    video.style.opacity = "0";
    video.dataset.warmedUrl = url;
    video.src = url;
    try {
      video.load();
    } catch (_) {}
  }

  function play(fileNameNoExt, opts = {}) {
    const options = opts && typeof opts === "object" ? opts : {};
    const onBeforeFadeOut = typeof options.onBeforeFadeOut === "function"
      ? options.onBeforeFadeOut
      : null;
    const startTimeoutMs =
      typeof options.startTimeoutMs === "number" && Number.isFinite(options.startTimeoutMs) && options.startTimeoutMs > 0
        ? options.startTimeoutMs
        : 4000;
    const maxPlayMs =
      typeof options.maxPlayMs === "number" && Number.isFinite(options.maxPlayMs) && options.maxPlayMs > 0
        ? options.maxPlayMs
        : 12000;

    const targetUrl = (fileNameNoExt && typeof fileNameNoExt === "string")
      ? resolveVideoUrl(fileNameNoExt)
      : "";
    const reuseWarmed = Boolean(
      !playing &&
      videoEl &&
      videoEl.isConnected &&
      targetUrl &&
      videoEl.dataset.warmedUrl === targetUrl &&
      !videoEl.error &&
      videoEl.networkState !== 3
    );

    if (!reuseWarmed) {
      // Чисто останавливаем предыдущий запуск и резолвим его промис без гонок
      stop();
    } else {
      clearTimers();
      if (typeof activeResolve === "function") {
        const resolvePrev = activeResolve;
        activeResolve = null;
        resolvePrev();
      }
    }

    const video = reuseWarmed ? videoEl : ensureMounted();
    if (!video || !targetUrl) {
      if (onBeforeFadeOut) {
        try {
          onBeforeFadeOut();
        } catch (_) {}
      }
      return Promise.resolve();
    }

    const myToken = ++playToken;
    playing = true;
    looping = false;

    return new Promise((resolve) => {
      activeResolve = resolve;

      let settled = false;
      let startedPlaying = false;
      let beforeFadeOutCalled = false;
      let removedWalking = false;

      function runBeforeFadeOutOnce() {
        if (beforeFadeOutCalled) return;
        beforeFadeOutCalled = true;
        if (onBeforeFadeOut) {
          try {
            onBeforeFadeOut();
          } catch (_) {}
        }
      }

      function restoreWalkingIfNeeded() {
        if (removedWalking && document.body) {
          document.body.classList.add("is-walking");
          removedWalking = false;
        }
      }

      function settle() {
        if (settled) return;
        settled = true;
        if (myToken === playToken) {
          playing = false;
          looping = false;
          if (activeResolve === resolve) {
            activeResolve = null;
          }
        }
        resolve();
      }

      function handleFail() {
        if (myToken !== playToken || settled) return;
        // Снимаем обработчики ДО очистки src, чтобы removeAttribute("src") + load() не вызвали повторный error
        detachHandlers(video);
        clearTimers();
        runBeforeFadeOutOnce();
        releaseVideoElement(video);
        restoreWalkingIfNeeded();
        settle();
      }

      detachHandlers(video);
      if (reuseWarmed) {
        video.muted = true;
        video.defaultMuted = true;
        video.volume = 0;
        video.playsInline = true;
        video.controls = false;
        video.loop = false;
        video.removeAttribute("loop");
      } else {
        // Настройка мобильных свойств и сброс предыдущего состояния (без video.currentTime = 0 до метаданных)
        applyMobileVideoAttrs(video);
        delete video.dataset.warmedUrl;
        video.loop = false;
        video.removeAttribute("loop");
        try {
          video.pause();
        } catch (_) {}
        video.removeAttribute("src");
      }

      const fadeInMs = getVideoFadeInMs();
      video.style.transitionDuration = `${fadeInMs}ms`;
      video.style.display = "block";
      video.style.visibility = "visible";
      video.style.opacity = "0";

      video.onplaying = () => {
        if (myToken !== playToken || settled) return;

        if (startTimer !== null) {
          clearTimeout(startTimer);
          startTimer = null;
        }

        if (startedPlaying) return;
        startedPlaying = true;

        // Снимаем is-walking именно в onplaying, чтобы CSS walkBob не тряс сцену во время ролика
        if (document.body && document.body.classList.contains("is-walking")) {
          removedWalking = true;
          document.body.classList.remove("is-walking");
        }

        video.style.transitionDuration = `${getVideoFadeInMs()}ms`;
        video.style.opacity = "1";

        const playLimitMs = Math.min(
          maxPlayMs,
          Number.isFinite(video.duration) && video.duration > 0
            ? Math.round(video.duration * 1000) + 1500
            : 7500
        );

        playTimer = setTimeout(() => {
          playTimer = null;
          if (myToken !== playToken) return;
          handleFail();
        }, playLimitMs);
      };

      video.onended = () => {
        if (myToken !== playToken || settled) return;

        // 1. Снимаем все обработчики и сбрасываем таймеры
        detachHandlers(video);
        if (startTimer !== null) {
          clearTimeout(startTimer);
          startTimer = null;
        }
        if (playTimer !== null) {
          clearTimeout(playTimer);
          playTimer = null;
        }

        // 2. Пока видео стоит на последнем кадре с opacity: 1, подменяем сцену под ним
        runBeforeFadeOutOnce();

        // 3. Плавно уводим видео в прозрачность и освобождаем декодер/RAM
        if (document.hidden) {
          releaseVideoElement(video);
          restoreWalkingIfNeeded();
          settle();
          return;
        }

        fadeRafId = requestAnimationFrame(() => {
          fadeRafId = null;
          if (myToken !== playToken || settled) return;

          const fadeOutMs = getVideoFadeOutMs();
          video.style.transitionDuration = `${fadeOutMs}ms`;
          video.style.opacity = "0";
          fadeTimer = setTimeout(() => {
            fadeTimer = null;
            if (myToken !== playToken || settled) return;

            releaseVideoElement(video);
            restoreWalkingIfNeeded();
            settle();
          }, fadeOutMs + 15);
        });
      };

      video.onerror = () => {
        if (myToken !== playToken || settled) return;
        handleFail();
      };

      if (!reuseWarmed) {
        video.src = targetUrl;
      }

      startTimer = setTimeout(() => {
        startTimer = null;
        if (myToken !== playToken) return;
        handleFail();
      }, startTimeoutMs);

      try {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {
            if (myToken !== playToken) return;
            handleFail();
          });
        }
      } catch (_) {
        handleFail();
      }
    });
  }

  function playLoop(fileNameNoExt, opts = {}) {
    const options = opts && typeof opts === "object" ? opts : {};
    const onPlaying = typeof options.onPlaying === "function"
      ? options.onPlaying
      : null;
    const onFallback = typeof options.onFallback === "function"
      ? options.onFallback
      : null;
    const startTimeoutMs =
      typeof options.startTimeoutMs === "number" && Number.isFinite(options.startTimeoutMs) && options.startTimeoutMs > 0
        ? options.startTimeoutMs
        : 4000;

    const targetUrl = (fileNameNoExt && typeof fileNameNoExt === "string")
      ? resolveVideoUrl(fileNameNoExt)
      : "";
    const reuseWarmed = Boolean(
      !playing &&
      videoEl &&
      videoEl.isConnected &&
      targetUrl &&
      videoEl.dataset.warmedUrl === targetUrl &&
      !videoEl.error &&
      videoEl.networkState !== 3
    );

    if (!reuseWarmed) {
      // Чисто останавливаем предыдущий запуск и резолвим его промис без гонок
      stop();
    } else {
      clearTimers();
      if (typeof activeResolve === "function") {
        const resolvePrev = activeResolve;
        activeResolve = null;
        resolvePrev();
      }
    }

    const video = reuseWarmed ? videoEl : ensureMounted();
    if (!video || !targetUrl) {
      if (onFallback) {
        try {
          onFallback();
        } catch (_) {}
      }
      return Promise.resolve();
    }

    const myToken = ++playToken;
    playing = true;
    looping = true;

    return new Promise((resolve) => {
      activeResolve = resolve;

      let resolved = false;
      let startedPlaying = false;
      let failed = false;

      function resolveOnce() {
        if (resolved) return;
        resolved = true;
        if (myToken === playToken && activeResolve === resolve) {
          activeResolve = null;
        }
        resolve();
      }

      function handleFail() {
        if (myToken !== playToken || failed) return;
        failed = true;
        // Снимаем обработчики ДО очистки src, чтобы removeAttribute("src") + load() не вызвали повторный error
        detachHandlers(video);
        clearTimers();
        releaseVideoElement(video);
        playing = false;
        looping = false;
        if (onFallback) {
          try {
            onFallback();
          } catch (_) {}
        }
        resolveOnce();
      }

      detachHandlers(video);
      if (reuseWarmed) {
        video.muted = true;
        video.defaultMuted = true;
        video.volume = 0;
        video.playsInline = true;
        video.controls = false;
        video.loop = true;
        video.setAttribute("loop", "");
      } else {
        // Настройка мобильных свойств и бесконечного цикла (без playTimer и без video.currentTime = 0 до метаданных)
        applyMobileVideoAttrs(video);
        delete video.dataset.warmedUrl;
        video.loop = true;
        video.setAttribute("loop", "");
        try {
          video.pause();
        } catch (_) {}
        video.removeAttribute("src");
      }

      const fadeInMs = getVideoFadeInMs();
      video.style.transitionDuration = `${fadeInMs}ms`;
      video.style.display = "block";
      video.style.visibility = "visible";
      video.style.opacity = "0";

      video.onplaying = () => {
        if (myToken !== playToken || failed) return;

        if (startTimer !== null) {
          clearTimeout(startTimer);
          startTimer = null;
        }

        if (startedPlaying) return;
        startedPlaying = true;

        video.style.transitionDuration = `${getVideoFadeInMs()}ms`;
        video.style.opacity = "1";

        if (onPlaying) {
          try {
            onPlaying();
          } catch (_) {}
        }
        resolveOnce();
      };

      video.onerror = () => {
        if (myToken !== playToken || failed) return;
        handleFail();
      };

      if (!reuseWarmed) {
        video.src = targetUrl;
      }

      startTimer = setTimeout(() => {
        startTimer = null;
        if (myToken !== playToken) return;
        handleFail();
      }, startTimeoutMs);

      try {
        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {
            if (myToken !== playToken) return;
            handleFail();
          });
        }
      } catch (_) {
        handleFail();
      }
    });
  }

  /* --------------------------------------------------------------------------
   * 7. ЭКСПОРТ API И ИНИЦИАЛИЗАЦИЯ
   * ------------------------------------------------------------------------ */
  window.FmvModule = {
    STAIR_AFTER,
    STREET_REPLACE,
    PATH_AFTER,
    getStairVideo,
    getPathAfterVideo,
    getReplaceVideo,
    isReplacedScene,
    getPreVideoMs,
    getPostVideoMs,
    getSettings,
    setSettings,
    warmup,
    play,
    playLoop,
    stop,
    isPlaying,
    isLooping,
    prefetch,
    preloadVideos,
    isCached,
    clearBlobCache
  };

  function init() {
    ensureMounted();
    mountSettingsIntegration();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();