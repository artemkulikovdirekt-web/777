/* ============================================================================
 * KOLA PATHOGEN — fmv_module.js
 * Полностью автономный модуль FMV-видеопереходов:
 *   - Таблицы видеопереходов (STAIR_AFTER, STREET_REPLACE, PATH_AFTER)
 *   - Один переиспользуемый <video id="fmv-transition-video"> внутри #stage-16x9
 *   - Оптимизация под iOS Safari, Android, Telegram Mini App и слабые ПК:
 *     нулевая предзагрузка при старте, тихий HTTP-prefetch, мгновенное
 *     освобождение декодера и RAM после каждого ролика, защита от гонок
 * ========================================================================== */
(function () {
  "use strict";

  if (window.__KOLA_FMV_MODULE_LOADED__) return;
  window.__KOLA_FMV_MODULE_LOADED__ = true;

  /* --------------------------------------------------------------------------
   * 1. ТАБЛИЦЫ ВИДЕОПЕРЕХОДОВ (папка видеоассеты/, расширение .mp4)
   * ------------------------------------------------------------------------ */
  const VIDEO_DIR = "видеоассеты/";
  const VIDEO_EXT = ".mp4";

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
  let startTimer = null;
  let playTimer = null;
  let fadeTimer = null;
  let fadeRafId = null;
  let activeResolve = null;

  const prefetchedSet = new Set();

  /* --------------------------------------------------------------------------
   * 3. ДИНАМИЧЕСКАЯ ВСТАВКА СТИЛЕЙ И <video id="fmv-transition-video">
   * ------------------------------------------------------------------------ */
  function injectStyles() {
    if (document.getElementById("fmv-module-styles")) return;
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
        transition: opacity 0.22s ease;
        background: #000;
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
   * 4. УТИЛИТЫ ОЧИСТКИ ТАЙМЕРОВ, ОБРАБОТЧИКОВ И ОСВОБОЖДЕНИЯ ДЕКОДЕРА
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
    video.style.opacity = "0";
    try {
      video.pause();
    } catch (_) {}
    video.removeAttribute("src");
    try {
      video.load();
    } catch (_) {}
    video.style.display = "none";
  }

  /* --------------------------------------------------------------------------
   * 5. ПУБЛИЧНЫЕ МЕТОДЫ: stop(), isPlaying(), prefetch(), play()
   * ------------------------------------------------------------------------ */
  function stop() {
    playToken++;
    clearTimers();
    if (videoEl) {
      detachHandlers(videoEl);
      releaseVideoElement(videoEl);
    }
    playing = false;
    if (typeof activeResolve === "function") {
      const resolvePrev = activeResolve;
      activeResolve = null;
      resolvePrev();
    }
  }

  function isPlaying() {
    return Boolean(playing);
  }

  function prefetch(fileNameNoExt) {
    if (!fileNameNoExt || typeof fileNameNoExt !== "string") return;
    if (prefetchedSet.has(fileNameNoExt)) return;
    prefetchedSet.add(fileNameNoExt);

    if (typeof window.fetch !== "function") return;
    try {
      window.fetch(buildVideoUrl(fileNameNoExt))
        .then((res) => (res && res.ok ? res.arrayBuffer() : null))
        .catch(() => { prefetchedSet.delete(fileNameNoExt); });
    } catch (_) {
      prefetchedSet.delete(fileNameNoExt);
    }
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

    // Чисто останавливаем предыдущий запуск и резолвим его промис без гонок
    stop();

    const video = ensureMounted();
    if (!video || !fileNameNoExt || typeof fileNameNoExt !== "string") {
      if (onBeforeFadeOut) {
        try {
          onBeforeFadeOut();
        } catch (_) {}
      }
      return Promise.resolve();
    }

    const myToken = ++playToken;
    playing = true;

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

      // Настройка мобильных свойств и сброс предыдущего состояния (без video.currentTime = 0 до метаданных)
      detachHandlers(video);
      applyMobileVideoAttrs(video);
      try {
        video.pause();
      } catch (_) {}
      video.removeAttribute("src");

      video.style.display = "block";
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

          video.style.opacity = "0";
          fadeTimer = setTimeout(() => {
            fadeTimer = null;
            if (myToken !== playToken || settled) return;

            releaseVideoElement(video);
            restoreWalkingIfNeeded();
            settle();
          }, 230);
        });
      };

      video.onerror = () => {
        if (myToken !== playToken || settled) return;
        handleFail();
      };

      video.src = buildVideoUrl(fileNameNoExt);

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
   * 6. ЭКСПОРТ API И ИНИЦИАЛИЗАЦИЯ
   * ------------------------------------------------------------------------ */
  window.FmvModule = {
    STAIR_AFTER,
    STREET_REPLACE,
    PATH_AFTER,
    getStairVideo,
    getPathAfterVideo,
    getReplaceVideo,
    isReplacedScene,
    play,
    stop,
    isPlaying,
    prefetch
  };

  function init() {
    ensureMounted();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();