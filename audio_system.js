/* ============================================================================
 * KOLA PATHOGEN — audio_system.js
 * Автономный звуковой движок (WebAudio + HTMLAudio fallback):
 *   - Звуки карт (синтез + точка подмены .mp3)
 *   - Умный загрузчик/кеш одноразовых звуков (playAudioSmart / playSnd1 / playSnd2)
 *   - Бесшовные петли: метель (0.42), ЗИЛ (0.72), шаги по снегу (0.88), шаги в подъезде (0.85)
 *   - Одноканальные шаги, скрип дверей, цикл стука с мгновенной остановкой
 *   - Фоновая музыка главного меню
 *   - Автопауза и восстановление петель по visibilitychange
 * Подключается через <script src="audio_system.js"></script>.
 * ========================================================================== */
(function () {
  "use strict";

  if (window.__KOLA_AUDIO_SYSTEM_LOADED__) return;
  window.__KOLA_AUDIO_SYSTEM_LOADED__ = true;

  /* --------------------------------------------------------------------------
   * 0. МОСТ С ХОСТОМ (index.html)
   * ------------------------------------------------------------------------ */
  let hostBridge = null;

  function getFootstepContext() {
    if (hostBridge && typeof hostBridge.getFootstepContext === "function") {
      try {
        const ctx = hostBridge.getFootstepContext();
        if (ctx && typeof ctx === "object") {
          return {
            logicalRoom: ctx.logicalRoom || "bedroom",
            hasShoes: Boolean(ctx.hasShoes)
          };
        }
      } catch (_) {}
    }
    return { logicalRoom: "bedroom", hasShoes: false };
  }

  function isHostMenuOpen() {
    if (hostBridge && typeof hostBridge.isMenuOpen === "function") {
      try { return Boolean(hostBridge.isMenuOpen()); } catch (_) {}
    }
    return false;
  }

  function isHostMenuReadyForAudio() {
    if (hostBridge && typeof hostBridge.isMenuReadyForAudio === "function") {
      try { return Boolean(hostBridge.isMenuReadyForAudio()); } catch (_) {}
    }
    return isHostMenuOpen();
  }

  function syncHostKnocking(val) {
    if (hostBridge && typeof hostBridge.setKnocking === "function") {
      try { hostBridge.setKnocking(Boolean(val)); } catch (_) {}
    }
  }

  function isHostKnocking() {
    if (hostBridge && typeof hostBridge.isKnocking === "function") {
      try { return Boolean(hostBridge.isKnocking()); } catch (_) {}
    }
    return knockingActive;
  }

  /* --------------------------------------------------------------------------
   * 1. БАЗОВЫЙ КОНТЕКСТ, КЕШ, ДЕКОДИРОВАНИЕ И ОБРЕЗКА ТИШИНЫ
   * ------------------------------------------------------------------------ */
  let stepBareToggle = 0;
  let stepShoesToggle = 0;
  let doorCreakToggle = 0;
  let knockTimerId = null;
  let knockToggle = 0;
  let knockingActive = false;
  let audioCtx = null;
  let lastCardHoverSoundTime = 0;

  const AUDIO_SETTINGS_KEY = "kola_audio_settings_v1";
  const VALID_CARD_SELECT_SOUNDS = ["1", "2"];
  const CARD_SELECT_OPTIONS = [
    { value: "1", label: "Вариант 1" },
    { value: "2", label: "Вариант 2" }
  ];

  function loadAudioSettings() {
    const def = { cardSelectSound: "1" };
    try {
      const raw = window.localStorage && window.localStorage.getItem(AUDIO_SETTINGS_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      return {
        cardSelectSound: VALID_CARD_SELECT_SOUNDS.includes(String(parsed.cardSelectSound))
          ? String(parsed.cardSelectSound)
          : def.cardSelectSound
      };
    } catch (_) {
      return def;
    }
  }

  function saveAudioSettings(cfg) {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(AUDIO_SETTINGS_KEY, JSON.stringify({
          cardSelectSound: cfg.cardSelectSound
        }));
      }
    } catch (_) {}
  }

  const audioSettings = loadAudioSettings();

  const resolvedAudioCache = new Map();
  const decodedLoopBuffers = new Map();
  const pendingDecodedLoopBuffers = new Map();
  const MAX_DECODED_LOOP_BUFFERS = 4;
  const SFX_DEFAULT_FOLDERS = ["АУДИО 2", "АУДИО", "рюкзак"];
  const decodedSfxBuffers = new Map();
  const pendingSfxLoads = new Map();

  function unlockAudioContext() {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
    } catch (e) {}
    prewarmCardSoundsOnce();
  }

  function ensureLoopAudioCtx() {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx && audioCtx.state === "suspended" && typeof audioCtx.resume === "function") {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx || null;
    } catch (e) {
      return null;
    }
  }

  function decodeAudioDataCompat(ctx, arrBuf) {
    return new Promise((resolve, reject) => {
      let settled = false;
      const ok = (buf) => { if (!settled) { settled = true; resolve(buf); } };
      const fail = (err) => { if (!settled) { settled = true; reject(err); } };
      try {
        const maybePromise = ctx.decodeAudioData(arrBuf, ok, fail);
        if (maybePromise && typeof maybePromise.then === "function") {
          maybePromise.then(ok, fail);
        }
      } catch (err) {
        fail(err);
      }
    });
  }

  function trimAudioBufferSilence(buffer, threshold = 0.008) {
    const numCh = buffer.numberOfChannels || 1;
    const len = buffer.length || 0;
    const sr = buffer.sampleRate || 44100;
    let firstIdx = len;
    let lastIdx = -1;

    for (let ch = 0; ch < numCh; ch++) {
      const data = buffer.getChannelData(ch);
      for (let i = 0; i < len && i < firstIdx; i++) {
        if (Math.abs(data[i]) >= threshold) {
          firstIdx = i;
          break;
        }
      }
      for (let i = len - 1; i >= 0 && i > lastIdx; i--) {
        if (Math.abs(data[i]) >= threshold) {
          lastIdx = i;
          break;
        }
      }
    }

    if (firstIdx >= len || lastIdx <= firstIdx) {
      return { buffer, startSec: 0, endSec: buffer.duration };
    }
    const startSec = firstIdx / sr;
    const endSec = Math.min(buffer.duration, (lastIdx + 1) / sr);
    if (endSec - startSec < 0.05) {
      return { buffer, startSec: 0, endSec: buffer.duration };
    }
    return { buffer, startSec, endSec };
  }

  function buildAudioQueueSmart(folders, names) {
    const fList = Array.isArray(folders) ? folders : [folders];
    const nList = Array.isArray(names) ? names : [names];
    const cacheKey = `${fList.join("|")}::${nList.join("|")}`;
    if (resolvedAudioCache.has(cacheKey)) {
      const cached = resolvedAudioCache.get(cacheKey);
      return { cacheKey, queue: cached ? [cached] : [] };
    }
    const queue = [];
    for (const f of fList) {
      for (const n of nList) {
        const cap = n.charAt(0).toUpperCase() + n.slice(1).toLowerCase();
        [n, n.toUpperCase(), n.toLowerCase(), cap].forEach((variant) => {
          const path = encodeURI(`${f}/${variant}.mp3`);
          if (!queue.includes(path)) queue.push(path);
        });
      }
    }
    return { cacheKey, queue };
  }

  async function loadDecodedLoopBuffer(folders, name) {
    const { cacheKey, queue } = buildAudioQueueSmart(folders, name);
    if (decodedLoopBuffers.has(cacheKey)) return decodedLoopBuffers.get(cacheKey);
    if (pendingDecodedLoopBuffers.has(cacheKey)) return pendingDecodedLoopBuffers.get(cacheKey);
    if (!queue.length || typeof window.fetch !== "function") return null;

    const ctx = ensureLoopAudioCtx();
    if (!ctx) return null;

    const task = (async () => {
      for (let i = 0; i < queue.length; i++) {
        const url = queue[i];
        try {
          const res = await window.fetch(url);
          if (!res || !res.ok) continue;
          const arrBuf = await res.arrayBuffer();
          if (!arrBuf || arrBuf.byteLength === 0) continue;
          const decoded = await decodeAudioDataCompat(ctx, arrBuf);
          if (!decoded || !Number.isFinite(decoded.duration) || decoded.duration <= 0) continue;
          resolvedAudioCache.set(cacheKey, url);
          const entry = trimAudioBufferSilence(decoded, 0.008);
          if (decodedLoopBuffers.size >= MAX_DECODED_LOOP_BUFFERS && !decodedLoopBuffers.has(cacheKey)) {
            const oldestKey = decodedLoopBuffers.keys().next().value;
            if (oldestKey !== undefined) decodedLoopBuffers.delete(oldestKey);
          }
          decodedLoopBuffers.set(cacheKey, entry);
          return entry;
        } catch (e) {}
      }
      return null;
    })();

    pendingDecodedLoopBuffers.set(cacheKey, task);
    try {
      return await task;
    } finally {
      pendingDecodedLoopBuffers.delete(cacheKey);
    }
  }

  async function loadDecodedSfx(names, folders = SFX_DEFAULT_FOLDERS) {
    const { cacheKey, queue } = buildAudioQueueSmart(folders, names);
    if (decodedSfxBuffers.has(cacheKey)) return decodedSfxBuffers.get(cacheKey);
    if (pendingSfxLoads.has(cacheKey)) return pendingSfxLoads.get(cacheKey);
    if (!queue.length) {
      decodedSfxBuffers.set(cacheKey, null);
      return null;
    }
    if (typeof window.fetch !== "function") return null;

    const ctx = ensureLoopAudioCtx();
    if (!ctx) return null;

    const task = (async () => {
      let sawHttpResponse = false;
      for (let i = 0; i < queue.length; i++) {
        const url = queue[i];
        try {
          const res = await window.fetch(url);
          if (!res) continue;
          sawHttpResponse = true;
          if (!res.ok) continue;
          const arrBuf = await res.arrayBuffer();
          if (!arrBuf || arrBuf.byteLength === 0) continue;
          const decoded = await decodeAudioDataCompat(ctx, arrBuf);
          if (!decoded || !Number.isFinite(decoded.duration) || decoded.duration <= 0) continue;
          resolvedAudioCache.set(cacheKey, url);
          const entry = trimAudioBufferSilence(decoded, 0.005);
          decodedSfxBuffers.set(cacheKey, entry);
          return entry;
        } catch (_) {}
      }
      if (sawHttpResponse) {
        resolvedAudioCache.set(cacheKey, null);
        decodedSfxBuffers.set(cacheKey, null);
      }
      return null;
    })();

    pendingSfxLoads.set(cacheKey, task);
    try {
      return await task;
    } finally {
      pendingSfxLoads.delete(cacheKey);
    }
  }

  function playDecodedSfxEntry(entry, vol) {
    const ctx = ensureLoopAudioCtx();
    if (!ctx || !entry || !entry.buffer) return false;
    try {
      const src = ctx.createBufferSource();
      src.buffer = entry.buffer;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      src.connect(gain);
      gain.connect(ctx.destination);
      const dur = Math.max(0.02, entry.endSec - entry.startSec);
      src.onended = () => {
        try { src.disconnect(); } catch (_) {}
        try { gain.disconnect(); } catch (_) {}
      };
      src.start(0, entry.startSec, dur);
      return true;
    } catch (_) {
      return false;
    }
  }

  function playSfx(names, vol = 0.85, folders = SFX_DEFAULT_FOLDERS) {
    const { cacheKey } = buildAudioQueueSmart(folders, names);
    if (decodedSfxBuffers.has(cacheKey)) {
      const entry = decodedSfxBuffers.get(cacheKey);
      if (!entry) return Promise.resolve(false);
      if (playDecodedSfxEntry(entry, vol)) {
        return Promise.resolve(true);
      }
    }

    const canWebAudioFetch = typeof window.fetch === "function" && ensureLoopAudioCtx() !== null;
    if (!canWebAudioFetch) {
      return playAudioSmart(folders, names, vol);
    }

    return loadDecodedSfx(names, folders).then((entry) => {
      if (entry && playDecodedSfxEntry(entry, vol)) {
        return true;
      }
      if (decodedSfxBuffers.has(cacheKey) && decodedSfxBuffers.get(cacheKey) === null) {
        return false;
      }
      return playAudioSmart(folders, names, vol);
    }).catch(() => false);
  }

  function prewarmSfx(names, folders = SFX_DEFAULT_FOLDERS) {
    if (Array.isArray(names)) {
      return Promise.all(names.map((n) => loadDecodedSfx(n, folders).catch(() => null)));
    }
    return loadDecodedSfx(names, folders).catch(() => null);
  }

  /* --------------------------------------------------------------------------
   * 2. ЗВУКИ КАРТОЧЕК (СИНТЕЗ + ТОЧКА ПОДМЕНЫ .MP3)
   * ------------------------------------------------------------------------ */
  const CARD_SOUND_MP3_ASSETS = {
    hover: null,
    shuffle: null,
    flip: null,
    deal: null,
    click: null
  };
  const CARD_HOVER_SOUNDS = ["перебор 1", "перебор 2", "перебор 3"];
  let lastHoverSoundIdx = -1;
  let cardSoundsPrewarmed = false;

  function prewarmCardSoundsOnce() {
    if (cardSoundsPrewarmed) return;
    cardSoundsPrewarmed = true;
    prewarmSfx(["карта", "карта 2", "перебор 1", "перебор 2", "перебор 3"]);
  }

  function playCardNoiseBurst(startTime, dur, freqStart, freqEnd, qVal, gainVal, decayPow) {
    const sampleCount = Math.max(1, Math.floor(audioCtx.sampleRate * dur));
    const buf = audioCtx.createBuffer(1, sampleCount, audioCtx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const t = i / data.length;
      data[i] = (Math.random() * 2 - 1) * Math.sin(t * Math.PI) * Math.pow(1 - t, decayPow);
    }
    const src = audioCtx.createBufferSource();
    src.buffer = buf;
    const flt = audioCtx.createBiquadFilter();
    flt.type = "bandpass";
    flt.frequency.setValueAtTime(freqStart, startTime);
    flt.frequency.exponentialRampToValueAtTime(freqEnd, startTime + dur);
    flt.Q.value = qVal;
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(gainVal, startTime);
    src.connect(flt);
    flt.connect(gain);
    gain.connect(audioCtx.destination);
    src.start(startTime);
  }

  function playCardSynthFallback(type) {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const t0 = audioCtx.currentTime;

      if (type === "hover") {
        playCardNoiseBurst(t0, 0.042, 1350, 2350, 2.0, 0.22, 1.9);
        return;
      }
      if (type === "shuffle") {
        for (let i = 0; i < 4; i++) {
          const offset = i * 0.045;
          const pitchJitter = 1 + (i - 1.5) * 0.08;
          playCardNoiseBurst(t0 + offset, 0.052, 820 * pitchJitter, 1850 * pitchJitter, 1.55, 0.32, 1.7);
        }
        return;
      }

      const dur = type === "flip" ? 0.11 : (type === "deal" ? 0.065 : 0.03);
      const fStart = type === "flip" ? 650 : 950;
      const fEnd = type === "flip" ? 1950 : 1400;
      const gVal = type === "flip" ? 0.55 : 0.35;
      const dPow = type === "flip" ? 1.15 : 2.2;
      playCardNoiseBurst(t0, dur, fStart, fEnd, 1.4, gVal, dPow);
    } catch (e) {}
  }

  function playCardSound(type) {
    if (type === "hover") {
      const nowMs = performance.now();
      if (nowMs - lastCardHoverSoundTime < 55) return;
      lastCardHoverSoundTime = nowMs;
    }

    const customAsset = CARD_SOUND_MP3_ASSETS[type];
    if (customAsset) {
      try {
        const a = new window.Audio(encodeURI(customAsset));
        a.volume = type === "hover" ? 0.45 : (type === "shuffle" ? 0.65 : 0.75);
        a.play().catch(() => {});
        return;
      } catch (e) {}
    }

    if (type === "hover") {
      let nextIdx = Math.floor(Math.random() * CARD_HOVER_SOUNDS.length);
      if (CARD_HOVER_SOUNDS.length > 1 && nextIdx === lastHoverSoundIdx) {
        nextIdx = (nextIdx + 1 + Math.floor(Math.random() * (CARD_HOVER_SOUNDS.length - 1))) % CARD_HOVER_SOUNDS.length;
      }
      lastHoverSoundIdx = nextIdx;
      playSfx(CARD_HOVER_SOUNDS[nextIdx], 0.52).then((played) => {
        if (!played) playCardSynthFallback("hover");
      }).catch(() => playCardSynthFallback("hover"));
      return;
    }

    if (type === "flip") {
      const trackName = audioSettings.cardSelectSound === "2" ? "карта 2" : "карта";
      playSfx(trackName, 0.82).then((played) => {
        if (!played) playCardSynthFallback("flip");
      }).catch(() => playCardSynthFallback("flip"));
      return;
    }

    playCardSynthFallback(type);
  }

  /* --------------------------------------------------------------------------
   * 3. ИСПРАВЛЕННЫЙ playAudioSmart / playSnd1 / playSnd2
   * ------------------------------------------------------------------------ */
  function playAudioSmart(folders, names, vol = 0.85, onAudioCreated = null) {
    const fList = Array.isArray(folders) ? folders : [folders];
    const nList = Array.isArray(names) ? names : [names];
    const cacheKey = `${fList.join("|")}::${nList.join("|")}`;

    if (resolvedAudioCache.has(cacheKey)) {
      const cachedPath = resolvedAudioCache.get(cacheKey);
      if (!cachedPath) return Promise.resolve(false);
      return new Promise((res) => {
        let settled = false;
        const resolveOnce = (v) => { if (!settled) { settled = true; res(v); } };
        const a = new window.Audio(cachedPath);
        a.volume = vol;
        a._abortSmartPlay = () => {
          a.onended = null;
          a.onerror = null;
          resolveOnce(false);
        };
        if (typeof onAudioCreated === "function") onAudioCreated(a);
        a.onended = () => resolveOnce(true);
        a.onerror = () => resolveOnce(false);
        a.play().catch(() => resolveOnce(false));
      });
    }

    const queue = [];
    for (const f of fList) {
      for (const n of nList) {
        const cap = n.charAt(0).toUpperCase() + n.slice(1).toLowerCase();
        [n, n.toUpperCase(), n.toLowerCase(), cap].forEach((variant) => {
          const path = encodeURI(`${f}/${variant}.mp3`);
          if (!queue.includes(path)) queue.push(path);
        });
      }
    }
    return new Promise((res) => {
      let settled = false;
      const resolveOnce = (v) => { if (!settled) { settled = true; res(v); } };
      let idx = 0;
      let hadPlayBlocked = false;
      function tryNext() {
        if (settled) return;
        if (idx >= queue.length) {
          if (!hadPlayBlocked) resolvedAudioCache.set(cacheKey, null);
          return resolveOnce(false);
        }
        const path = queue[idx++];
        const a = new window.Audio(path);
        a.volume = vol;
        let failed = false;
        a._abortSmartPlay = () => {
          failed = true;
          a.onended = null;
          a.onerror = null;
          resolveOnce(false);
        };
        if (typeof onAudioCreated === "function") onAudioCreated(a);
        const onFail = (err) => {
          if (failed || settled) return;
          failed = true;
          a.onerror = null;
          a.onended = null;
          if (err && (err.name === "NotAllowedError" || err.name === "AbortError")) {
            hadPlayBlocked = true;
            return resolveOnce(false);
          }
          tryNext();
        };
        a.onended = () => resolveOnce(true);
        a.onerror = () => onFail();
        a.play().then(() => {
          resolvedAudioCache.set(cacheKey, path);
        }).catch((err) => onFail(err));
      }
      tryNext();
    });
  }

  const playSnd1 = (n, v = 0.85, onAudio = null) => playAudioSmart(["АУДИО", "АУДИО 2"], n, v, onAudio);
  const playSnd2 = (n, v = 0.85, onAudio = null) => playAudioSmart(["АУДИО 2", "АУДИО"], n, v, onAudio);

  /* --------------------------------------------------------------------------
   * 4. БЕСШОВНЫЕ ПЕТЛИ: МЕТЕЛЬ (0.42), ЗИЛ (0.72), СНЕГ (0.88), ПОДЪЕЗД (0.85)
   * ------------------------------------------------------------------------ */
  // 4.1. Метель (0.42)
  let blizzardAudio = null;
  let blizzardFadeTimer = null;
  let blizzardWanted = false;
  let blizzardSessionToken = 0;
  let blizzardMasterGain = null;
  let blizzardScheduleTimer = null;
  const blizzardActiveSources = new Set();

  function isBlizzardLoopActive() {
    return Boolean(blizzardWanted);
  }

  function clearBlizzardFadeTimer() {
    if (blizzardFadeTimer !== null) {
      clearInterval(blizzardFadeTimer);
      blizzardFadeTimer = null;
    }
  }

  function clearBlizzardScheduleTimer() {
    if (blizzardScheduleTimer !== null) {
      clearTimeout(blizzardScheduleTimer);
      blizzardScheduleTimer = null;
    }
  }

  function stopBlizzardFallbackAudio(fadeMs) {
    clearBlizzardFadeTimer();
    const a = blizzardAudio;
    if (!a) return;
    if (!fadeMs || fadeMs <= 0) {
      a.onerror = null;
      try { a.pause(); a.currentTime = 0; } catch (e) {}
      blizzardAudio = null;
      return;
    }
    const startVol = a.volume;
    const steps = Math.max(1, Math.round(fadeMs / 30));
    let step = 0;
    blizzardFadeTimer = setInterval(() => {
      if (blizzardWanted || blizzardAudio !== a) {
        clearBlizzardFadeTimer();
        return;
      }
      step++;
      a.volume = Math.max(0, startVol * (1 - step / steps));
      if (step >= steps) {
        clearBlizzardFadeTimer();
        a.onerror = null;
        try { a.pause(); a.currentTime = 0; } catch (e) {}
        if (blizzardAudio === a) blizzardAudio = null;
      }
    }, 30);
  }

  function startBlizzardFallbackAudio(myToken) {
    const targetVol = 0.42;
    if (blizzardAudio) {
      blizzardAudio.volume = targetVol;
      if (blizzardAudio.paused) blizzardAudio.play().catch(() => {});
      return;
    }
    const { cacheKey, queue } = buildAudioQueueSmart(["АУДИО 2", "АУДИО"], "СИЛЬНАЯ МЕТЕЛЬ");
    if (!queue.length) return;
    let idx = 0;
    let hadPlayBlocked = false;
    function tryNext() {
      if (!blizzardWanted || myToken !== blizzardSessionToken) return;
      if (idx >= queue.length) {
        if (!hadPlayBlocked) resolvedAudioCache.set(cacheKey, null);
        return;
      }
      const path = queue[idx++];
      const a = new window.Audio(path);
      a.loop = true;
      a.volume = 0;
      let failed = false;
      const onFail = (err) => {
        if (failed) return;
        failed = true;
        a.onerror = null;
        if (err && (err.name === "NotAllowedError" || err.name === "AbortError")) {
          hadPlayBlocked = true;
          return;
        }
        tryNext();
      };
      a.onerror = () => onFail();
      a.play().then(() => {
        resolvedAudioCache.set(cacheKey, path);
        if (!blizzardWanted || myToken !== blizzardSessionToken || (blizzardAudio && blizzardAudio !== a)) {
          a.onerror = null;
          try { a.pause(); a.currentTime = 0; } catch (e) {}
          return;
        }
        blizzardAudio = a;
        clearBlizzardFadeTimer();
        let step = 0;
        const steps = 10;
        blizzardFadeTimer = setInterval(() => {
          if (!blizzardAudio || blizzardAudio !== a || !blizzardWanted || myToken !== blizzardSessionToken) {
            clearBlizzardFadeTimer();
            return;
          }
          step++;
          a.volume = Math.min(targetVol, (targetVol * step) / steps);
          if (step >= steps) {
            a.volume = targetVol;
            clearBlizzardFadeTimer();
          }
        }, 30);
      }).catch((err) => onFail(err));
    }
    tryNext();
  }

  function startBlizzardLoop() {
    const wasActiveWeb = Boolean(blizzardWanted && blizzardMasterGain && blizzardActiveSources.size > 0);
    const wasActiveFallback = Boolean(blizzardWanted && blizzardAudio && !blizzardAudio.paused);
    if (wasActiveWeb || wasActiveFallback) return;

    blizzardWanted = true;
    clearBlizzardFadeTimer();
    clearBlizzardScheduleTimer();
    const myToken = ++blizzardSessionToken;
    const ctx = ensureLoopAudioCtx();

    if (!ctx) {
      startBlizzardFallbackAudio(myToken);
      return;
    }

    loadDecodedLoopBuffer(["АУДИО 2", "АУДИО"], "СИЛЬНАЯ МЕТЕЛЬ").then((entry) => {
      if (!blizzardWanted || myToken !== blizzardSessionToken) return;
      if (!entry || !entry.buffer || !audioCtx) {
        startBlizzardFallbackAudio(myToken);
        return;
      }

      const c = audioCtx;
      if (c.state === "suspended" && typeof c.resume === "function") {
        c.resume().catch(() => {});
      }

      const overlapSec = 0.18;
      const startSec = entry.startSec;
      const endSec = entry.endSec;
      const sliceDur = Math.max(0.25, endSec - startSec);
      const fadeSec = Math.min(overlapSec, sliceDur * 0.4);

      const masterGain = c.createGain();
      const now = c.currentTime;
      masterGain.gain.setValueAtTime(0, now);
      masterGain.gain.linearRampToValueAtTime(0.42, now + 0.25);
      masterGain.connect(c.destination);
      blizzardMasterGain = masterGain;

      function scheduleBlizzardSlice(when) {
        if (!blizzardWanted || myToken !== blizzardSessionToken || blizzardMasterGain !== masterGain) return;
        const startAt = Math.max(c.currentTime + 0.015, when);
        const src = c.createBufferSource();
        src.buffer = entry.buffer;
        const sliceGain = c.createGain();
        sliceGain.gain.setValueAtTime(0, startAt);
        sliceGain.gain.linearRampToValueAtTime(1, startAt + fadeSec);
        sliceGain.gain.setValueAtTime(1, Math.max(startAt + fadeSec, startAt + sliceDur - fadeSec));
        sliceGain.gain.linearRampToValueAtTime(0, startAt + sliceDur);

        src.connect(sliceGain);
        sliceGain.connect(masterGain);
        blizzardActiveSources.add(src);
        src.onended = () => {
          blizzardActiveSources.delete(src);
          try { src.disconnect(); } catch (e) {}
          try { sliceGain.disconnect(); } catch (e) {}
        };

        try {
          src.start(startAt, startSec, sliceDur);
        } catch (e) {
          blizzardActiveSources.delete(src);
          return;
        }

        const nextStartAt = startAt + sliceDur - fadeSec;
        const waitMs = Math.max(20, Math.round((nextStartAt - c.currentTime - 0.12) * 1000));
        clearBlizzardScheduleTimer();
        blizzardScheduleTimer = setTimeout(() => {
          blizzardScheduleTimer = null;
          scheduleBlizzardSlice(nextStartAt);
        }, waitMs);
      }

      scheduleBlizzardSlice(now + 0.02);
    });
  }

  function stopBlizzardLoop(fadeMs = 380) {
    hiddenResumeBlizzard = false;
    blizzardWanted = false;
    blizzardSessionToken++;
    clearBlizzardScheduleTimer();

    const masterGain = blizzardMasterGain;
    blizzardMasterGain = null;
    const sourcesToStop = Array.from(blizzardActiveSources);
    blizzardActiveSources.clear();

    if (masterGain && audioCtx) {
      const c = audioCtx;
      const now = c.currentTime;
      const stopAllWeb = () => {
        sourcesToStop.forEach((src) => {
          src.onended = null;
          try { src.stop(0); } catch (e) {}
          try { src.disconnect(); } catch (e) {}
        });
        try { masterGain.disconnect(); } catch (e) {}
      };

      if (!fadeMs || fadeMs <= 0) {
        try {
          masterGain.gain.cancelScheduledValues(now);
          masterGain.gain.setValueAtTime(0, now);
        } catch (e) {}
        stopAllWeb();
      } else {
        const fadeSec = fadeMs / 1000;
        try {
          masterGain.gain.cancelScheduledValues(now);
          masterGain.gain.setValueAtTime(Math.max(0, masterGain.gain.value), now);
          masterGain.gain.linearRampToValueAtTime(0, now + fadeSec);
        } catch (e) {}
        setTimeout(stopAllWeb, fadeMs + 35);
      }
    } else if (sourcesToStop.length > 0) {
      sourcesToStop.forEach((src) => {
        src.onended = null;
        try { src.stop(0); } catch (e) {}
        try { src.disconnect(); } catch (e) {}
      });
    }

    stopBlizzardFallbackAudio(fadeMs);
  }

  // 4.2. ЗИЛ (0.72)
  let zilAudio = null;
  let zilFadeTimer = null;
  let zilWanted = false;
  let zilSessionToken = 0;
  let zilMasterGain = null;
  let zilScheduleTimer = null;
  const zilActiveSources = new Set();

  function isZilLoopActive() {
    return Boolean(zilWanted);
  }

  function clearZilFadeTimer() {
    if (zilFadeTimer !== null) {
      clearInterval(zilFadeTimer);
      zilFadeTimer = null;
    }
  }

  function clearZilScheduleTimer() {
    if (zilScheduleTimer !== null) {
      clearTimeout(zilScheduleTimer);
      zilScheduleTimer = null;
    }
  }

  function stopZilFallbackAudio(fadeMs) {
    clearZilFadeTimer();
    const a = zilAudio;
    if (!a) return;
    if (!fadeMs || fadeMs <= 0) {
      a.onerror = null;
      try { a.pause(); a.currentTime = 0; } catch (e) {}
      zilAudio = null;
      return;
    }
    const startVol = a.volume;
    const steps = Math.max(1, Math.round(fadeMs / 30));
    let step = 0;
    zilFadeTimer = setInterval(() => {
      if (zilWanted || zilAudio !== a) {
        clearZilFadeTimer();
        return;
      }
      step++;
      a.volume = Math.max(0, startVol * (1 - step / steps));
      if (step >= steps) {
        clearZilFadeTimer();
        a.onerror = null;
        try { a.pause(); a.currentTime = 0; } catch (e) {}
        if (zilAudio === a) zilAudio = null;
      }
    }, 30);
  }

  function startZilFallbackAudio(myToken) {
    const targetVol = 0.72;
    if (zilAudio) {
      zilAudio.volume = targetVol;
      if (zilAudio.paused) zilAudio.play().catch(() => {});
      return;
    }
    const { cacheKey, queue } = buildAudioQueueSmart(["АУДИО", "АУДИО 2"], "зил звук");
    if (!queue.length) return;
    let idx = 0;
    let hadPlayBlocked = false;
    function tryNext() {
      if (!zilWanted || myToken !== zilSessionToken) return;
      if (idx >= queue.length) {
        if (!hadPlayBlocked) resolvedAudioCache.set(cacheKey, null);
        return;
      }
      const path = queue[idx++];
      const a = new window.Audio(path);
      a.loop = true;
      a.volume = 0;
      let failed = false;
      const onFail = (err) => {
        if (failed) return;
        failed = true;
        a.onerror = null;
        if (err && (err.name === "NotAllowedError" || err.name === "AbortError")) {
          hadPlayBlocked = true;
          return;
        }
        tryNext();
      };
      a.onerror = () => onFail();
      a.play().then(() => {
        resolvedAudioCache.set(cacheKey, path);
        if (!zilWanted || myToken !== zilSessionToken || (zilAudio && zilAudio !== a)) {
          a.onerror = null;
          try { a.pause(); a.currentTime = 0; } catch (e) {}
          return;
        }
        zilAudio = a;
        clearZilFadeTimer();
        let step = 0;
        const steps = 10;
        zilFadeTimer = setInterval(() => {
          if (!zilAudio || zilAudio !== a || !zilWanted || myToken !== zilSessionToken) {
            clearZilFadeTimer();
            return;
          }
          step++;
          a.volume = Math.min(targetVol, (targetVol * step) / steps);
          if (step >= steps) {
            a.volume = targetVol;
            clearZilFadeTimer();
          }
        }, 30);
      }).catch((err) => onFail(err));
    }
    tryNext();
  }

  function startZilLoop() {
    const wasActiveWeb = Boolean(zilWanted && zilMasterGain && zilActiveSources.size > 0);
    const wasActiveFallback = Boolean(zilWanted && zilAudio && !zilAudio.paused);
    if (wasActiveWeb || wasActiveFallback) return;

    zilWanted = true;
    clearZilFadeTimer();
    clearZilScheduleTimer();
    const myToken = ++zilSessionToken;
    const ctx = ensureLoopAudioCtx();

    if (!ctx) {
      startZilFallbackAudio(myToken);
      return;
    }

    loadDecodedLoopBuffer(["АУДИО", "АУДИО 2"], "зил звук").then((entry) => {
      if (!zilWanted || myToken !== zilSessionToken) return;
      if (!entry || !entry.buffer || !audioCtx) {
        startZilFallbackAudio(myToken);
        return;
      }

      const c = audioCtx;
      if (c.state === "suspended" && typeof c.resume === "function") {
        c.resume().catch(() => {});
      }

      const overlapSec = 0.18;
      const startSec = entry.startSec;
      const endSec = entry.endSec;
      const sliceDur = Math.max(0.25, endSec - startSec);
      const fadeSec = Math.min(overlapSec, sliceDur * 0.4);

      const masterGain = c.createGain();
      const now = c.currentTime;
      masterGain.gain.setValueAtTime(0, now);
      masterGain.gain.linearRampToValueAtTime(0.72, now + 0.25);
      masterGain.connect(c.destination);
      zilMasterGain = masterGain;

      function scheduleZilSlice(when) {
        if (!zilWanted || myToken !== zilSessionToken || zilMasterGain !== masterGain) return;
        const startAt = Math.max(c.currentTime + 0.015, when);
        const src = c.createBufferSource();
        src.buffer = entry.buffer;
        const sliceGain = c.createGain();
        sliceGain.gain.setValueAtTime(0, startAt);
        sliceGain.gain.linearRampToValueAtTime(1, startAt + fadeSec);
        sliceGain.gain.setValueAtTime(1, Math.max(startAt + fadeSec, startAt + sliceDur - fadeSec));
        sliceGain.gain.linearRampToValueAtTime(0, startAt + sliceDur);

        src.connect(sliceGain);
        sliceGain.connect(masterGain);
        zilActiveSources.add(src);
        src.onended = () => {
          zilActiveSources.delete(src);
          try { src.disconnect(); } catch (e) {}
          try { sliceGain.disconnect(); } catch (e) {}
        };

        try {
          src.start(startAt, startSec, sliceDur);
        } catch (e) {
          zilActiveSources.delete(src);
          return;
        }

        const nextStartAt = startAt + sliceDur - fadeSec;
        const waitMs = Math.max(20, Math.round((nextStartAt - c.currentTime - 0.12) * 1000));
        clearZilScheduleTimer();
        zilScheduleTimer = setTimeout(() => {
          zilScheduleTimer = null;
          scheduleZilSlice(nextStartAt);
        }, waitMs);
      }

      scheduleZilSlice(now + 0.02);
    });
  }

  function stopZilLoop(fadeMs = 380) {
    hiddenResumeZil = false;
    zilWanted = false;
    zilSessionToken++;
    clearZilScheduleTimer();

    const masterGain = zilMasterGain;
    zilMasterGain = null;
    const sourcesToStop = Array.from(zilActiveSources);
    zilActiveSources.clear();

    if (masterGain && audioCtx) {
      const c = audioCtx;
      const now = c.currentTime;
      const stopAllWeb = () => {
        sourcesToStop.forEach((src) => {
          src.onended = null;
          try { src.stop(0); } catch (e) {}
          try { src.disconnect(); } catch (e) {}
        });
        try { masterGain.disconnect(); } catch (e) {}
      };

      if (!fadeMs || fadeMs <= 0) {
        try {
          masterGain.gain.cancelScheduledValues(now);
          masterGain.gain.setValueAtTime(0, now);
        } catch (e) {}
        stopAllWeb();
      } else {
        const fadeSec = fadeMs / 1000;
        try {
          masterGain.gain.cancelScheduledValues(now);
          masterGain.gain.setValueAtTime(Math.max(0, masterGain.gain.value), now);
          masterGain.gain.linearRampToValueAtTime(0, now + fadeSec);
        } catch (e) {}
        setTimeout(stopAllWeb, fadeMs + 35);
      }
    } else if (sourcesToStop.length > 0) {
      sourcesToStop.forEach((src) => {
        src.onended = null;
        try { src.stop(0); } catch (e) {}
        try { src.disconnect(); } catch (e) {}
      });
    }

    stopZilFallbackAudio(fadeMs);
  }

  // 4.3. Шаги по снегу (0.88)
  let snowStepsToken = 0;
  let snowStepsWanted = false;
  let snowStepsAudio = null;
  let snowStepsToggle = 0;
  let snowStepsMasterGain = null;
  let snowStepsScheduleTimer = null;
  const snowStepsActiveSources = new Set();

  function isSnowStepsActive() {
    return Boolean(snowStepsWanted);
  }

  function clearSnowStepsScheduleTimer() {
    if (snowStepsScheduleTimer !== null) {
      clearTimeout(snowStepsScheduleTimer);
      snowStepsScheduleTimer = null;
    }
  }

  function playNextSnowStepFallback(myToken) {
    if (!snowStepsWanted || myToken !== snowStepsToken) return;
    const trackName = (snowStepsToggle++ % 2 === 0) ? "ШАГИ СНЕГ" : "ШАГИ СНЕГ 2";
    const { cacheKey, queue } = buildAudioQueueSmart(["АУДИО 2", "АУДИО"], trackName);
    if (!queue.length) return;
    let idx = 0;
    let hadPlayBlocked = false;
    function tryNext() {
      if (!snowStepsWanted || myToken !== snowStepsToken) return;
      if (idx >= queue.length) {
        if (!hadPlayBlocked) resolvedAudioCache.set(cacheKey, null);
        return;
      }
      const path = queue[idx++];
      const a = new window.Audio(path);
      a.volume = 0.88;
      let failed = false;
      const onFail = (err) => {
        if (failed) return;
        failed = true;
        a.onended = null;
        a.onerror = null;
        if (err && (err.name === "NotAllowedError" || err.name === "AbortError")) {
          hadPlayBlocked = true;
          return;
        }
        if (snowStepsWanted && myToken === snowStepsToken) tryNext();
      };
      a.onended = () => {
        if (snowStepsWanted && myToken === snowStepsToken) playNextSnowStepFallback(myToken);
      };
      a.onerror = () => onFail();
      if (snowStepsAudio && snowStepsAudio !== a) {
        snowStepsAudio.onended = null;
        snowStepsAudio.onerror = null;
        try { snowStepsAudio.pause(); } catch (e) {}
      }
      snowStepsAudio = a;
      a.play().then(() => {
        resolvedAudioCache.set(cacheKey, path);
        if (!snowStepsWanted || myToken !== snowStepsToken || snowStepsAudio !== a) {
          a.onended = null;
          a.onerror = null;
          try { a.pause(); a.currentTime = 0; } catch (e) {}
          return;
        }
      }).catch((err) => onFail(err));
    }
    tryNext();
  }

  function startSnowStepsLoop() {
    const wasActiveWeb = Boolean(snowStepsWanted && snowStepsMasterGain && snowStepsActiveSources.size > 0);
    const wasActiveFallback = Boolean(snowStepsWanted && snowStepsAudio && !snowStepsAudio.paused);
    if (wasActiveWeb || wasActiveFallback) return;

    snowStepsWanted = true;
    clearSnowStepsScheduleTimer();
    const myToken = ++snowStepsToken;
    const ctx = ensureLoopAudioCtx();

    if (!ctx) {
      playNextSnowStepFallback(myToken);
      return;
    }

    Promise.all([
      loadDecodedLoopBuffer(["АУДИО 2", "АУДИО"], "ШАГИ СНЕГ"),
      loadDecodedLoopBuffer(["АУДИО 2", "АУДИО"], "ШАГИ СНЕГ 2")
    ]).then((entries) => {
      if (!snowStepsWanted || myToken !== snowStepsToken) return;
      const valid = entries.filter((e) => e && e.buffer);
      if (valid.length === 0 || !audioCtx) {
        playNextSnowStepFallback(myToken);
        return;
      }

      const c = audioCtx;
      if (c.state === "suspended" && typeof c.resume === "function") {
        c.resume().catch(() => {});
      }

      const masterGain = c.createGain();
      masterGain.gain.setValueAtTime(0.88, c.currentTime);
      masterGain.connect(c.destination);
      snowStepsMasterGain = masterGain;

      const overlapSec = 0.08;

      function scheduleSnowSlice(when) {
        if (!snowStepsWanted || myToken !== snowStepsToken || snowStepsMasterGain !== masterGain) return;
        const entry = valid[snowStepsToggle++ % valid.length];
        const sliceDur = Math.max(0.12, entry.endSec - entry.startSec);
        const fadeSec = Math.min(overlapSec, sliceDur * 0.35);
        const startAt = Math.max(c.currentTime + 0.015, when);

        const src = c.createBufferSource();
        src.buffer = entry.buffer;
        const sliceGain = c.createGain();
        sliceGain.gain.setValueAtTime(0, startAt);
        sliceGain.gain.linearRampToValueAtTime(1, startAt + fadeSec);
        sliceGain.gain.setValueAtTime(1, Math.max(startAt + fadeSec, startAt + sliceDur - fadeSec));
        sliceGain.gain.linearRampToValueAtTime(0, startAt + sliceDur);

        src.connect(sliceGain);
        sliceGain.connect(masterGain);
        snowStepsActiveSources.add(src);
        src.onended = () => {
          snowStepsActiveSources.delete(src);
          try { src.disconnect(); } catch (e) {}
          try { sliceGain.disconnect(); } catch (e) {}
        };

        try {
          src.start(startAt, entry.startSec, sliceDur);
        } catch (e) {
          snowStepsActiveSources.delete(src);
          return;
        }

        const nextStartAt = startAt + sliceDur - fadeSec;
        const waitMs = Math.max(20, Math.round((nextStartAt - c.currentTime - 0.1) * 1000));
        clearSnowStepsScheduleTimer();
        snowStepsScheduleTimer = setTimeout(() => {
          snowStepsScheduleTimer = null;
          scheduleSnowSlice(nextStartAt);
        }, waitMs);
      }

      scheduleSnowSlice(c.currentTime + 0.02);
    });
  }

  function stopSnowStepsLoop() {
    hiddenResumeSnow = false;
    snowStepsWanted = false;
    snowStepsToken++;
    clearSnowStepsScheduleTimer();

    snowStepsActiveSources.forEach((src) => {
      src.onended = null;
      try { src.stop(0); } catch (e) {}
      try { src.disconnect(); } catch (e) {}
    });
    snowStepsActiveSources.clear();

    if (snowStepsMasterGain) {
      try { snowStepsMasterGain.disconnect(); } catch (e) {}
      snowStepsMasterGain = null;
    }

    if (snowStepsAudio) {
      snowStepsAudio.onended = null;
      snowStepsAudio.onerror = null;
      try { snowStepsAudio.pause(); snowStepsAudio.currentTime = 0; } catch (e) {}
      snowStepsAudio = null;
    }
  }

  // 4.4. Шаги по лестнице в подъезде (0.85)
  let stairStepsToken = 0;
  let stairStepsWanted = false;
  let stairStepsAudio = null;
  let stairStepsToggle = 0;
  let stairStepsMasterGain = null;
  let stairStepsScheduleTimer = null;
  const stairStepsActiveSources = new Set();

  function isStairStepsActive() {
    return Boolean(stairStepsWanted);
  }

  function clearStairStepsScheduleTimer() {
    if (stairStepsScheduleTimer !== null) {
      clearTimeout(stairStepsScheduleTimer);
      stairStepsScheduleTimer = null;
    }
  }

  function playNextStairStepFallback(myToken) {
    if (!stairStepsWanted || myToken !== stairStepsToken) return;
    const trackName = (stairStepsToggle++ % 2 === 0) ? "ШАГИ ПОДЪЕЗД" : "ШАГИ ПОДЪЕЗД 2";
    const { cacheKey, queue } = buildAudioQueueSmart(["АУДИО 2", "АУДИО"], trackName);
    if (!queue.length) return;
    let idx = 0;
    let hadPlayBlocked = false;
    function tryNext() {
      if (!stairStepsWanted || myToken !== stairStepsToken) return;
      if (idx >= queue.length) {
        if (!hadPlayBlocked) resolvedAudioCache.set(cacheKey, null);
        return;
      }
      const path = queue[idx++];
      const a = new window.Audio(path);
      a.volume = 0.85;
      let failed = false;
      const onFail = (err) => {
        if (failed) return;
        failed = true;
        a.onended = null;
        a.onerror = null;
        if (err && (err.name === "NotAllowedError" || err.name === "AbortError")) {
          hadPlayBlocked = true;
          return;
        }
        if (stairStepsWanted && myToken === stairStepsToken) tryNext();
      };
      a.onended = () => {
        if (stairStepsAudio === a) stairStepsAudio = null;
        if (stairStepsWanted && myToken === stairStepsToken) playNextStairStepFallback(myToken);
      };
      a.onerror = () => onFail();
      if (stairStepsAudio && stairStepsAudio !== a) {
        stairStepsAudio.onended = null;
        stairStepsAudio.onerror = null;
        try { stairStepsAudio.pause(); stairStepsAudio.currentTime = 0; } catch (e) {}
      }
      stairStepsAudio = a;
      a.play().then(() => {
        resolvedAudioCache.set(cacheKey, path);
        if (!stairStepsWanted || myToken !== stairStepsToken || stairStepsAudio !== a) {
          a.onended = null;
          a.onerror = null;
          try { a.pause(); a.currentTime = 0; } catch (e) {}
          return;
        }
      }).catch((err) => onFail(err));
    }
    tryNext();
  }

  function startStairStepsLoop() {
    const wasActiveWeb = Boolean(stairStepsWanted && stairStepsMasterGain && stairStepsActiveSources.size > 0);
    const wasActiveFallback = Boolean(stairStepsWanted && stairStepsAudio && !stairStepsAudio.paused);
    if (wasActiveWeb || wasActiveFallback) return;

    stairStepsWanted = true;
    clearStairStepsScheduleTimer();
    const myToken = ++stairStepsToken;
    const ctx = ensureLoopAudioCtx();

    if (!ctx) {
      playNextStairStepFallback(myToken);
      return;
    }

    Promise.all([
      loadDecodedLoopBuffer(["АУДИО 2", "АУДИО"], "ШАГИ ПОДЪЕЗД"),
      loadDecodedLoopBuffer(["АУДИО 2", "АУДИО"], "ШАГИ ПОДЪЕЗД 2")
    ]).then((entries) => {
      if (!stairStepsWanted || myToken !== stairStepsToken) return;
      const valid = entries.filter((e) => e && e.buffer);
      if (valid.length === 0 || !audioCtx) {
        playNextStairStepFallback(myToken);
        return;
      }

      const c = audioCtx;
      if (c.state === "suspended" && typeof c.resume === "function") {
        c.resume().catch(() => {});
      }

      const masterGain = c.createGain();
      masterGain.gain.setValueAtTime(0.85, c.currentTime);
      masterGain.connect(c.destination);
      stairStepsMasterGain = masterGain;

      const overlapSec = 0.08;

      function scheduleStairSlice(when) {
        if (!stairStepsWanted || myToken !== stairStepsToken || stairStepsMasterGain !== masterGain) return;
        const entry = valid[stairStepsToggle++ % valid.length];
        const sliceDur = Math.max(0.12, entry.endSec - entry.startSec);
        const fadeSec = Math.min(overlapSec, sliceDur * 0.35);
        const startAt = Math.max(c.currentTime + 0.015, when);

        const src = c.createBufferSource();
        src.buffer = entry.buffer;
        const sliceGain = c.createGain();
        sliceGain.gain.setValueAtTime(0, startAt);
        sliceGain.gain.linearRampToValueAtTime(1, startAt + fadeSec);
        sliceGain.gain.setValueAtTime(1, Math.max(startAt + fadeSec, startAt + sliceDur - fadeSec));
        sliceGain.gain.linearRampToValueAtTime(0, startAt + sliceDur);

        src.connect(sliceGain);
        sliceGain.connect(masterGain);
        stairStepsActiveSources.add(src);
        src.onended = () => {
          stairStepsActiveSources.delete(src);
          try { src.disconnect(); } catch (e) {}
          try { sliceGain.disconnect(); } catch (e) {}
        };

        try {
          src.start(startAt, entry.startSec, sliceDur);
        } catch (e) {
          stairStepsActiveSources.delete(src);
          return;
        }

        const nextStartAt = startAt + sliceDur - fadeSec;
        const waitMs = Math.max(20, Math.round((nextStartAt - c.currentTime - 0.1) * 1000));
        clearStairStepsScheduleTimer();
        stairStepsScheduleTimer = setTimeout(() => {
          stairStepsScheduleTimer = null;
          scheduleStairSlice(nextStartAt);
        }, waitMs);
      }

      scheduleStairSlice(c.currentTime + 0.02);
    });
  }

  function stopStairStepsLoop() {
    hiddenResumeStair = false;
    stairStepsWanted = false;
    stairStepsToken++;
    clearStairStepsScheduleTimer();

    stairStepsActiveSources.forEach((src) => {
      src.onended = null;
      try { src.stop(0); } catch (e) {}
      try { src.disconnect(); } catch (e) {}
    });
    stairStepsActiveSources.clear();

    if (stairStepsMasterGain) {
      try { stairStepsMasterGain.disconnect(); } catch (e) {}
      stairStepsMasterGain = null;
    }

    if (stairStepsAudio) {
      stairStepsAudio.onended = null;
      stairStepsAudio.onerror = null;
      try { stairStepsAudio.pause(); stairStepsAudio.currentTime = 0; } catch (e) {}
      stairStepsAudio = null;
    }
  }

  /* --------------------------------------------------------------------------
   * 5. ОДНОКАНАЛЬНЫЕ ШАГИ И СКРИП ДВЕРЕЙ
   * ------------------------------------------------------------------------ */
  let activeFootstepAudio = null;

  function stopActiveFootstep() {
    if (!activeFootstepAudio) return;
    const audio = activeFootstepAudio;
    activeFootstepAudio = null;
    try {
      if (typeof audio._abortSmartPlay === "function") audio._abortSmartPlay();
      audio.onended = null;
      audio.onerror = null;
      audio.pause();
      audio.currentTime = 0;
    } catch (e) {}
  }

  function playFootstepSound() {
    stopActiveFootstep();
    const ctx = getFootstepContext();
    const onFootstep = (a) => { activeFootstepAudio = a; };
    if (ctx.logicalRoom === "landing") {
      playSnd2(stepShoesToggle++ % 2 === 0 ? "ШАГИ ПОДЪЕЗД" : "ШАГИ ПОДЪЕЗД 2", 0.85, onFootstep);
    } else if (ctx.hasShoes) {
      playSnd1(stepShoesToggle++ % 2 === 0 ? "ШАГИ ОБУВЬ БЕЗ СКРИПА" : "ШАГИ ОБУВЬ СКРИП", 0.85, onFootstep);
    } else {
      playSnd1(stepBareToggle++ % 2 === 0 ? "ШАГИ БЕЗ ОБУВИ СКРИП" : "ШАГИ БЕЗ ОБУВИ СКРИП 2", 0.85, onFootstep);
    }
  }

  function playDoorCreakSound() {
    const pick = doorCreakToggle++ % 2 === 0
      ? ["СКРИП ДВЕРИ", "СКРИП ДВЕРИ 2"]
      : ["СКРИП ДВЕРИ 2", "СКРИП ДВЕРИ"];
    return playAudioSmart(["АУДИО", "АУДИО 2"], pick, 0.85);
  }

  /* --------------------------------------------------------------------------
   * 6. СТУК В ДВЕРЬ (ЦИКЛ + ОБЩИЙ СЧЁТЧИК ДЛЯ ДВЕРНЫХ СТУКОВ)
   * ------------------------------------------------------------------------ */
  let activeDoorKnockAudio = null;

  function nextKnockIsSecond() {
    return (knockToggle++ % 2) !== 0;
  }

  function nextKnockVariant() {
    return nextKnockIsSecond() ? "СТУК 2" : "СТУК";
  }

  function isDoorKnockActive() {
    return Boolean(knockingActive || isHostKnocking());
  }

  function startDoorKnockLoop() {
    stopDoorKnockLoop();
    knockingActive = true;
    syncHostKnocking(true);
    (async function loop() {
      if (!knockingActive) return;
      await playSnd2(nextKnockVariant(), 0.78, (a) => {
        if (!knockingActive) {
          if (typeof a._abortSmartPlay === "function") a._abortSmartPlay();
          try { a.pause(); a.currentTime = 0; } catch (_) {}
          return;
        }
        activeDoorKnockAudio = a;
      });
      if (knockingActive) knockTimerId = setTimeout(loop, 2500);
    })();
  }

  function stopDoorKnockLoop() {
    hiddenResumeKnock = false;
    knockingActive = false;
    syncHostKnocking(false);
    if (knockTimerId) {
      clearTimeout(knockTimerId);
      knockTimerId = null;
    }
    if (activeDoorKnockAudio) {
      const audio = activeDoorKnockAudio;
      activeDoorKnockAudio = null;
      try {
        if (typeof audio._abortSmartPlay === "function") audio._abortSmartPlay();
        audio.onended = null;
        audio.onerror = null;
        audio.pause();
        audio.currentTime = 0;
      } catch (_) {}
    }
  }

  /* --------------------------------------------------------------------------
   * 7. ФОНОВАЯ МУЗЫКА ГЛАВНОГО МЕНЮ
   * ------------------------------------------------------------------------ */
  const MENU_AUDIO_CANDIDATES = [
    "аудиофон.mp3", "Аудиофон.mp3", "АУДИОФОН.mp3",
    "АУДИО/аудиофон.mp3", "АУДИО/Аудиофон.mp3", "АУДИО/АУДИОФОН.mp3",
    "АУДИО 2/аудиофон.mp3", "АУДИО 2/Аудиофон.mp3", "АУДИО 2/АУДИОФОН.mp3",
    "аудиофон.ogg", "аудиофон.wav"
  ];
  let menuAudio = null;
  let menuAudioIdx = 0;
  let menuAudioFadeTimer = null;

  function cancelMenuAudioFade() {
    if (menuAudioFadeTimer) {
      clearInterval(menuAudioFadeTimer);
      menuAudioFadeTimer = null;
    }
  }

  function initMenuBackgroundAudio() {
    if (menuAudio || !isHostMenuReadyForAudio()) return;
    menuAudio = new window.Audio();
    menuAudio.loop = true;
    menuAudio.volume = 0.65;
    menuAudio.addEventListener("error", () => {
      if (!isHostMenuOpen()) return;
      menuAudioIdx++;
      if (menuAudioIdx < MENU_AUDIO_CANDIDATES.length) {
        menuAudio.src = encodeURI(MENU_AUDIO_CANDIDATES[menuAudioIdx]);
        menuAudio.load();
        menuAudio.play().catch(() => {});
      }
    });
    menuAudio.src = encodeURI(MENU_AUDIO_CANDIDATES[0]);
    menuAudio.play().catch(() => {});
  }

  function ensureMenuAudioPlaying() {
    if (!isHostMenuReadyForAudio()) return;
    cancelMenuAudioFade();
    if (!menuAudio) {
      initMenuBackgroundAudio();
    } else {
      menuAudio.volume = 0.65;
      if (menuAudio.paused) menuAudio.play().catch(() => {});
    }
  }

  function stopMenuAudioFade() {
    if (!menuAudio) return;
    cancelMenuAudioFade();
    menuAudioFadeTimer = setInterval(() => {
      if (!menuAudio || isHostMenuOpen()) {
        cancelMenuAudioFade();
        return;
      }
      if (menuAudio.volume > 0.06) {
        menuAudio.volume = Math.max(0, menuAudio.volume - 0.06);
      } else {
        cancelMenuAudioFade();
        try { menuAudio.pause(); } catch (e) {}
      }
    }, 50);
  }

  function pauseMenuAudioImmediate() {
    cancelMenuAudioFade();
    if (menuAudio) {
      try { menuAudio.pause(); } catch (_) {}
    }
  }

  function isMenuAudioPlaying() {
    return Boolean(menuAudio && !menuAudio.paused);
  }

  /* --------------------------------------------------------------------------
   * 8. АВТОПАУЗА ПРИ СВОРАЧИВАНИИ ВКЛАДКИ (visibilitychange)
   * ------------------------------------------------------------------------ */
  let hiddenResumeBlizzard = false;
  let hiddenResumeZil = false;
  let hiddenResumeSnow = false;
  let hiddenResumeStair = false;
  let hiddenResumeKnock = false;
  let hiddenResumeMenuAudio = false;

  function handleVisibilityChange() {
    if (typeof document === "undefined") return;
    if (document.hidden) {
      const prevBlizzard = isBlizzardLoopActive();
      const prevZil = isZilLoopActive();
      const prevSnow = isSnowStepsActive();
      const prevStair = isStairStepsActive();
      const prevKnock = isDoorKnockActive();
      const prevMenuAudio = Boolean(isHostMenuOpen() && isMenuAudioPlaying());

      stopBlizzardLoop(0);
      stopZilLoop(0);
      stopSnowStepsLoop();
      stopStairStepsLoop();
      stopActiveFootstep();
      if (prevKnock) stopDoorKnockLoop();
      pauseMenuAudioImmediate();

      hiddenResumeBlizzard = prevBlizzard;
      hiddenResumeZil = prevZil;
      hiddenResumeSnow = prevSnow;
      hiddenResumeStair = prevStair;
      hiddenResumeKnock = prevKnock;
      hiddenResumeMenuAudio = prevMenuAudio;
    } else {
      if (isHostMenuOpen()) {
        if (hiddenResumeMenuAudio) ensureMenuAudioPlaying();
      } else {
        if (hiddenResumeBlizzard) startBlizzardLoop();
        if (hiddenResumeZil) startZilLoop();
        if (hiddenResumeSnow) startSnowStepsLoop();
        if (hiddenResumeStair) startStairStepsLoop();
        if (hiddenResumeKnock) startDoorKnockLoop();
      }
      hiddenResumeBlizzard = false;
      hiddenResumeZil = false;
      hiddenResumeSnow = false;
      hiddenResumeStair = false;
      hiddenResumeKnock = false;
      hiddenResumeMenuAudio = false;
    }
  }

  if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
    document.addEventListener("visibilitychange", handleVisibilityChange);
  }

  /* --------------------------------------------------------------------------
   * 9. ПРОГРЕВ ЗВУКОВ ДВЕРИ, ОСТАНОВКА ПЕТЕЛЬ И ПУБЛИЧНЫЙ API window.AudioSystem
   * ------------------------------------------------------------------------ */
  let doorSoundsPrewarmPromise = null;

  async function prewarmSingleSmartSound(folders, name) {
    if (typeof window.fetch !== "function") return null;
    const { cacheKey, queue } = buildAudioQueueSmart(folders, name);
    if (!queue.length) return null;
    for (let i = 0; i < queue.length; i++) {
      const url = queue[i];
      try {
        const res = await window.fetch(url);
        if (!res || !res.ok) continue;
        await res.arrayBuffer().catch(() => {});
        resolvedAudioCache.set(cacheKey, url);
        return url;
      } catch (_) {}
    }
    return null;
  }

  function prewarmDoorSounds() {
    prewarmCardSoundsOnce();
    if (doorSoundsPrewarmPromise) return doorSoundsPrewarmPromise;
    doorSoundsPrewarmPromise = Promise.all([
      prewarmSingleSmartSound(["АУДИО 2", "АУДИО"], "СТУК"),
      prewarmSingleSmartSound(["АУДИО 2", "АУДИО"], "СТУК 2"),
      prewarmSingleSmartSound(["АУДИО", "АУДИО 2"], "СКРИП ДВЕРИ"),
      prewarmSingleSmartSound(["АУДИО", "АУДИО 2"], "СКРИП ДВЕРИ 2")
    ]).catch(() => []);
    return doorSoundsPrewarmPromise;
  }

  /* --------------------------------------------------------------------------
   * 9.1. ИНТЕГРАЦИЯ НАСТРОЙКИ «ЗВУК ВЫБОРА КАРТОЧКИ» В #settings-modal
   * ------------------------------------------------------------------------ */
  let audioSettingsObserver = null;

  function syncAudioSettingsButtons() {
    if (typeof document === "undefined") return;
    document.querySelectorAll("[data-audio-setting='cardSelectSound']").forEach((btn) => {
      const val = btn.getAttribute("data-audio-value");
      btn.classList.toggle("active", val === audioSettings.cardSelectSound);
    });
  }

  function setCardSelectSound(val) {
    const str = String(val);
    if (!VALID_CARD_SELECT_SOUNDS.includes(str)) return;
    audioSettings.cardSelectSound = str;
    saveAudioSettings(audioSettings);
    syncAudioSettingsButtons();
    const trackName = str === "2" ? "карта 2" : "карта";
    playSfx(trackName, 0.82).then((played) => {
      if (!played) playCardSynthFallback("flip");
    }).catch(() => {});
  }

  function tryInjectAudioSettingsControls() {
    if (typeof document === "undefined") return false;
    const modal = document.getElementById("settings-modal");
    if (!modal) return false;
    const body = modal.querySelector(".sd-settings-body");
    if (!body) return false;
    if (body.querySelector("[data-audio-setting-row='cardSelectSound']")) {
      syncAudioSettingsButtons();
      return true;
    }

    const row = document.createElement("div");
    row.className = "sd-setting-row";
    row.setAttribute("data-audio-setting-row", "cardSelectSound");

    const label = document.createElement("div");
    label.className = "sd-setting-label";
    label.textContent = "Звук выбора карточки";

    const group = document.createElement("div");
    group.className = "sd-seg-group";

    CARD_SELECT_OPTIONS.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sd-seg-btn";
      btn.setAttribute("data-audio-setting", "cardSelectSound");
      btn.setAttribute("data-audio-value", opt.value);
      btn.textContent = opt.label;
      btn.addEventListener("click", () => {
        setCardSelectSound(opt.value);
      });
      group.appendChild(btn);
    });

    row.appendChild(label);
    row.appendChild(group);
    body.appendChild(row);
    syncAudioSettingsButtons();
    return true;
  }

  function mountAudioSettingsIntegration() {
    if (typeof document === "undefined") return;
    if (tryInjectAudioSettingsControls()) return;
    if (audioSettingsObserver || typeof MutationObserver !== "function") return;
    const target = document.getElementById("stage-16x9") || document.body;
    if (!target) return;
    audioSettingsObserver = new MutationObserver(() => {
      if (tryInjectAudioSettingsControls()) {
        audioSettingsObserver.disconnect();
        audioSettingsObserver = null;
      }
    });
    audioSettingsObserver.observe(target, { childList: true, subtree: true });
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mountAudioSettingsIntegration, { once: true });
    } else {
      mountAudioSettingsIntegration();
    }
  }

  function stopAllGameplayLoops() {
    stopSnowStepsLoop();
    stopStairStepsLoop();
    stopActiveFootstep();
    stopBlizzardLoop(0);
    stopZilLoop(0);
    stopDoorKnockLoop();
    hiddenResumeBlizzard = false;
    hiddenResumeZil = false;
    hiddenResumeSnow = false;
    hiddenResumeStair = false;
    hiddenResumeKnock = false;
    hiddenResumeMenuAudio = false;
  }

  function init(bridge) {
    hostBridge = bridge && typeof bridge === "object" ? bridge : null;
    return window.AudioSystem;
  }

  window.AudioSystem = {
    init,
    unlockAudioContext,
    loadDecodedLoopBuffer,
    playSfx,
    prewarmSfx,
    setCardSelectSound,
    getSettings: () => ({ cardSelectSound: audioSettings.cardSelectSound }),
    playCardSound,
    playAudioSmart,
    playSnd1,
    playSnd2,
    startBlizzardLoop,
    stopBlizzardLoop,
    isBlizzardLoopActive,
    startZilLoop,
    stopZilLoop,
    isZilLoopActive,
    startSnowStepsLoop,
    stopSnowStepsLoop,
    isSnowStepsActive,
    startStairStepsLoop,
    stopStairStepsLoop,
    isStairStepsActive,
    playFootstepSound,
    stopActiveFootstep,
    playDoorCreakSound,
    startDoorKnockLoop,
    stopDoorKnockLoop,
    isDoorKnockActive,
    nextKnockVariant,
    nextKnockIsSecond,
    initMenuBackgroundAudio,
    ensureMenuAudioPlaying,
    stopMenuAudioFade,
    pauseMenuAudioImmediate,
    isMenuAudioPlaying,
    prewarmDoorSounds,
    stopAllGameplayLoops,
    CARD_SOUND_MP3_ASSETS,
    MENU_AUDIO_CANDIDATES
  };
})();