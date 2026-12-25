/* ============================================================================
 * KOLA PATHOGEN — dialog_ui.js (Этап 1)
 * Полностью автономный модуль:
 *   1. window.SceneCamera  — каркас #scene-camera-rig + синхронный автозум
 *   2. window.DialogUI     — боковой чёрный блок Static Dread + печать текста
 *   3. window.GameSettings — окно «Настройки» (Dark Loft) + управление звуком
 * Подключается одной строкой <script src="dialog_ui.js"></script> после npc_rig_player.js
 * ========================================================================== */
(function () {
  "use strict";

  if (window.__KOLA_DIALOG_UI_LOADED__) return;
  window.__KOLA_DIALOG_UI_LOADED__ = true;

  /* --------------------------------------------------------------------------
   * 0. УТИЛИТЫ И СОСТОЯНИЕ НАСТРОЕК
   * ------------------------------------------------------------------------ */
  const STAGE_W = 1280;
  const STAGE_H = 720;
  const SETTINGS_KEY = "kola_settings_v1";
  const ALLOWED_CHOICE_CARD_HEIGHTS = [145, 180, 215, 250];
  const DEFAULT_SETTINGS = {
    side: "right",                 // "right" | "left"
    autoZoom: true,                // true | false
    textSpeed: "normal",           // "normal" | "fast" | "instant"
    barterHelpDefault: "collapsed", // "collapsed" | "expanded"
    patrolSpeakerZoom: false,      // true | false
    choiceCardHeight: 145,         // 145 | 180 | 215 | 250
    volume: 100                    // 0..100
  };

  function clamp(val, min, max) {
    return val < min ? min : (val > max ? max : val);
  }

  function loadSettings() {
    const out = { ...DEFAULT_SETTINGS };
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          if (parsed.side === "left" || parsed.side === "right") out.side = parsed.side;
          if (typeof parsed.autoZoom === "boolean") out.autoZoom = parsed.autoZoom;
          if (parsed.textSpeed === "normal" || parsed.textSpeed === "fast" || parsed.textSpeed === "instant") {
            out.textSpeed = parsed.textSpeed;
          }
          if (parsed.barterHelpDefault === "collapsed" || parsed.barterHelpDefault === "expanded") {
            out.barterHelpDefault = parsed.barterHelpDefault;
          }
          if (typeof parsed.patrolSpeakerZoom === "boolean") {
            out.patrolSpeakerZoom = parsed.patrolSpeakerZoom;
          }
          if (ALLOWED_CHOICE_CARD_HEIGHTS.includes(Number(parsed.choiceCardHeight))) {
            out.choiceCardHeight = Number(parsed.choiceCardHeight);
          }
          if (typeof parsed.volume === "number" && Number.isFinite(parsed.volume)) {
            out.volume = clamp(Math.round(parsed.volume), 0, 100);
          }
        }
      }
    } catch (e) {}
    return out;
  }

  function saveSettings(cfg) {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(cfg));
    } catch (e) {}
  }

  const settings = loadSettings();

  function applyChoiceCardHeight() {
    document.documentElement.style.setProperty("--sd-choice-bottom", settings.choiceCardHeight + "px");
  }

  function getVolumeMultiplier() {
    return clamp((Number(settings.volume) || 0) / 100, 0, 1);
  }

  /* --------------------------------------------------------------------------
   * 1. ОБЁРТКА window.Audio И Web Audio (AudioNode.prototype.connect)
   * ------------------------------------------------------------------------ */
  const activeAudios = new Set();
  const ctxMasterGains = new WeakMap();
  const activeMasterGains = new Set();
  let twAudioCtx = null;

  const NativeAudio = window.Audio;
  const nativeVolDesc = (typeof HTMLMediaElement !== "undefined" && HTMLMediaElement.prototype)
    ? Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, "volume")
    : null;

  function applyMasterVolumeToAudio(audio) {
    if (!audio || !nativeVolDesc || typeof nativeVolDesc.set !== "function") return;
    const base = typeof audio._sdBaseVol === "number" && Number.isFinite(audio._sdBaseVol)
      ? audio._sdBaseVol
      : 1;
    try {
      nativeVolDesc.set.call(audio, clamp(base * getVolumeMultiplier(), 0, 1));
    } catch (e) {}
  }

  function syncAllAudioVolumes() {
    const mult = getVolumeMultiplier();
    activeAudios.forEach((audio) => {
      applyMasterVolumeToAudio(audio);
    });
    activeMasterGains.forEach((gainNode) => {
      try {
        gainNode.gain.value = mult;
      } catch (e) {}
    });
  }

  if (typeof NativeAudio === "function" && !NativeAudio.__sdWrapped) {
    const WrappedAudio = function Audio(src) {
      const audio = arguments.length > 0 ? new NativeAudio(src) : new NativeAudio();
      audio._sdBaseVol = 1;

      if (nativeVolDesc && typeof nativeVolDesc.set === "function") {
        try {
          Object.defineProperty(audio, "volume", {
            configurable: true,
            enumerable: true,
            get() {
              return this._sdBaseVol;
            },
            set(v) {
              const num = Number(v);
              if (!Number.isFinite(num)) return;
              this._sdBaseVol = clamp(num, 0, 1);
              try {
                nativeVolDesc.set.call(this, clamp(this._sdBaseVol * getVolumeMultiplier(), 0, 1));
              } catch (e) {}
            }
          });
          applyMasterVolumeToAudio(audio);
        } catch (e) {}
      }

      const attachOnPlay = () => {
        activeAudios.add(audio);
        applyMasterVolumeToAudio(audio);
      };
      const detachAudio = () => {
        activeAudios.delete(audio);
      };

      audio.addEventListener("play", attachOnPlay);
      audio.addEventListener("pause", detachAudio);
      audio.addEventListener("ended", detachAudio);
      audio.addEventListener("error", detachAudio);

      return audio;
    };

    WrappedAudio.prototype = NativeAudio.prototype;
    try {
      Object.setPrototypeOf(WrappedAudio, NativeAudio);
    } catch (e) {}
    WrappedAudio.__sdWrapped = true;
    window.Audio = WrappedAudio;
  }

  // Перехват Web Audio (playCardSound и другие звуки AudioContext в index.html)
  if (
    typeof AudioNode !== "undefined" &&
    AudioNode.prototype &&
    typeof AudioNode.prototype.connect === "function" &&
    !AudioNode.prototype.connect.__sdConnectWrapped
  ) {
    const origConnect = AudioNode.prototype.connect;
    const wrappedConnect = function connect(destination) {
      const ctx = this && this.context;
      if (ctx && ctx !== twAudioCtx && destination === ctx.destination) {
        let masterGain = ctxMasterGains.get(ctx);
        if (!masterGain && typeof ctx.createGain === "function") {
          try {
            masterGain = ctx.createGain();
            masterGain.gain.value = getVolumeMultiplier();
            ctxMasterGains.set(ctx, masterGain);
            activeMasterGains.add(masterGain);
            origConnect.call(masterGain, ctx.destination);
          } catch (e) {
            masterGain = null;
          }
        }
        if (masterGain && this !== masterGain) {
          const rest = Array.prototype.slice.call(arguments, 1);
          return origConnect.apply(this, [masterGain].concat(rest));
        }
      }
      return origConnect.apply(this, arguments);
    };
    wrappedConnect.__sdConnectWrapped = true;
    AudioNode.prototype.connect = wrappedConnect;
  }

  /* --------------------------------------------------------------------------
   * 2. ЛЕНИВЫЙ AudioContext ДЛЯ ТИКОВ ПЕЧАТНОЙ МАШИНКИ (С ФИКСОМ SAFARI / iOS)
   * ------------------------------------------------------------------------ */
  let twNoiseBuffer = null;
  let lastTickTimeMs = 0;

  function ensureTypewriterAudioCtx() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!twAudioCtx) twAudioCtx = new Ctx();
      if (!twNoiseBuffer && twAudioCtx) {
        const len = Math.max(1, Math.floor(twAudioCtx.sampleRate * 0.022));
        const buf = twAudioCtx.createBuffer(1, len, twAudioCtx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
          const t = i / len;
          data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 2.6);
        }
        twNoiseBuffer = buf;
      }
      return twAudioCtx;
    } catch (e) {
      return null;
    }
  }

  const TW_UNLOCK_EVENTS = ["pointerdown", "click", "touchend", "keydown"];

  function removeTypewriterUnlockListeners() {
    TW_UNLOCK_EVENTS.forEach((ev) => {
      window.removeEventListener(ev, unlockTypewriterAudio, true);
    });
  }

  function unlockTypewriterAudio() {
    const ctx = ensureTypewriterAudioCtx();
    if (!ctx) return;
    if (ctx.state === "running") {
      removeTypewriterUnlockListeners();
      return;
    }
    if (typeof ctx.resume === "function") {
      try {
        const res = ctx.resume();
        if (res && typeof res.then === "function") {
          res.then(() => {
            if (twAudioCtx && twAudioCtx.state === "running") {
              removeTypewriterUnlockListeners();
            }
          }).catch(() => {});
        }
      } catch (e) {}
    }
  }

  TW_UNLOCK_EVENTS.forEach((ev) => {
    window.addEventListener(ev, unlockTypewriterAudio, { capture: true, passive: true });
  });

  function playTypewriterTick(ch) {
    if (document.body && document.body.classList.contains("barter-open")) return;
    if (!twAudioCtx || twAudioCtx.state !== "running") return;
    const mult = getVolumeMultiplier();
    if (mult <= 0.001) return;
    if (!ch || /\s/.test(ch)) return;

    const nowMs = performance.now();
    if (nowMs - lastTickTimeMs < 24) return;
    lastTickTimeMs = nowMs;

    try {
      const t0 = twAudioCtx.currentTime;
      const gainVal = 0.065 * mult;

      if (twNoiseBuffer) {
        const src = twAudioCtx.createBufferSource();
        src.buffer = twNoiseBuffer;
        const flt = twAudioCtx.createBiquadFilter();
        flt.type = "bandpass";
        const baseFreq = /[.!?…,:;—-]/.test(ch) ? 1450 : (1850 + Math.random() * 480);
        flt.frequency.setValueAtTime(baseFreq, t0);
        flt.Q.value = 2.4;

        const gain = twAudioCtx.createGain();
        gain.gain.setValueAtTime(gainVal, t0);
        gain.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.02);

        src.connect(flt);
        flt.connect(gain);
        gain.connect(twAudioCtx.destination);
        src.start(t0);
      }
    } catch (e) {}
  }

  /* --------------------------------------------------------------------------
   * 3. ИНЪЕКЦИЯ СТИЛЕЙ (<style id="dialog-ui-styles">)
   * ------------------------------------------------------------------------ */
  function injectStyles() {
    if (document.getElementById("dialog-ui-styles")) return;
    const style = document.createElement("style");
    style.id = "dialog-ui-styles";
    style.textContent = `
      /* Скрытие старого верхнего блока текста */
      #top-event-box {
        display: none !important;
      }

      body.barter-open #sd-dialog-panel,
      body.barter-open #sd-reopen-tab {
        opacity: 0 !important;
        pointer-events: none !important;
        visibility: hidden !important;
      }
      body.barter-open #scene-camera-rig {
        transition-duration: 0.38s;
      }

      /* Каркас камеры #scene-camera-rig (без постоянного will-change) */
      #scene-camera-rig {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        z-index: 1;
        pointer-events: none;
        transform-origin: center center;
        transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
      }

      /* Совместимость с карточками выбора у двери / глазка */
      #neighbor-choice-overlay {
        padding-bottom: var(--sd-choice-bottom, 145px) !important;
        padding-top: 20px !important;
        flex-wrap: nowrap !important;
        align-items: flex-end !important;
        justify-content: center !important;
        transition: padding 0.25s ease, opacity 0.22s ease;
      }
      body.sd-side-right #neighbor-choice-overlay {
        padding-right: 432px !important;
        padding-left: 24px !important;
      }
      body.sd-side-left #neighbor-choice-overlay,
      body.dialog-side-left #neighbor-choice-overlay {
        padding-left: 432px !important;
        padding-right: 24px !important;
      }
      /* Когда диалоговая панель скрыта — центрируем карточки по всему экрану */
      body.sd-panel-collapsed #neighbor-choice-overlay {
        padding-left: 24px !important;
        padding-right: 24px !important;
      }
      #bottom-hud .deck-group {
        transition: opacity 0.22s ease;
      }
      body.sd-text-typing #neighbor-choice-overlay,
      body.sd-text-typing #bottom-hud .deck-group {
        opacity: 0 !important;
        pointer-events: none !important;
        visibility: hidden !important;
      }

      /* Боковой чёрный диалоговый блок в стиле Static Dread */
      #sd-dialog-panel {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 384px;
        z-index: 13;
        pointer-events: auto;
        visibility: visible;
        transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease, visibility 0s linear 0s;
      }
      body.sd-side-right #sd-dialog-panel {
        right: 42px;
        left: auto;
      }
      body.sd-side-left #sd-dialog-panel,
      body.dialog-side-left #sd-dialog-panel {
        left: 42px;
        right: auto;
      }

      #sd-dialog-panel.sd-hidden {
        opacity: 0;
        pointer-events: none;
        visibility: hidden;
        transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease, visibility 0s linear 0.38s;
      }
      body.sd-side-right #sd-dialog-panel.sd-hidden {
        transform: translate3d(440px, 0, 0);
      }
      body.sd-side-left #sd-dialog-panel.sd-hidden,
      body.dialog-side-left #sd-dialog-panel.sd-hidden {
        transform: translate3d(-440px, 0, 0);
      }

      /* Мягкая внешняя тень-растушёвка по бокам без затратного blur-фильтра */
      #sd-dialog-panel::before {
        content: "";
        position: absolute;
        top: 0;
        bottom: 0;
        left: -26px;
        right: -26px;
        pointer-events: none;
        z-index: 0;
        background: linear-gradient(
          to right,
          rgba(0, 0, 0, 0) 0%,
          rgba(2, 3, 4, 0.48) 22px,
          rgba(2, 3, 4, 0.85) 28px,
          rgba(2, 3, 4, 0.85) calc(100% - 28px),
          rgba(2, 3, 4, 0.48) calc(100% - 22px),
          rgba(0, 0, 0, 0) 100%
        );
      }

      /* Матовая чёрная полоса с органическими неровными вертикальными краями (1-3px) */
      .sd-panel-surface {
        position: absolute;
        inset: 0;
        z-index: 1;
        background: rgba(2, 3, 4, 0.985);
        clip-path: polygon(
          2px 0%,
          calc(100% - 1px) 0%,
          100% 7%,
          calc(100% - 2px) 15%,
          calc(100% - 1px) 24%,
          calc(100% - 3px) 34%,
          100% 45%,
          calc(100% - 2px) 56%,
          calc(100% - 1px) 67%,
          calc(100% - 3px) 78%,
          100% 89%,
          calc(100% - 2px) 100%,
          1px 100%,
          3px 91%,
          0px 81%,
          2px 70%,
          1px 59%,
          3px 48%,
          0px 37%,
          2px 26%,
          1px 16%,
          3px 7%
        );
        pointer-events: none;
      }

      .sd-panel-inner {
        position: relative;
        z-index: 2;
        height: 100%;
        padding: 84px 30px 156px 30px;
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
      }

      #sd-speaker {
        margin-top: 14px;
        font-family: 'Georgia', serif;
        text-transform: uppercase;
        text-align: center;
        font-size: 18.5px;
        font-weight: 700;
        letter-spacing: 2.2px;
        line-height: 1.28;
        color: #f4f2ec;
        text-shadow: 0 2px 10px rgba(0, 0, 0, 0.9);
        word-wrap: break-word;
      }
      #sd-speaker.sd-kind-radio {
        color: #7ee8d8;
        text-shadow: 0 0 12px rgba(45, 212, 191, 0.35), 0 2px 8px rgba(0, 0, 0, 0.95);
      }
      #sd-speaker.sd-kind-narration {
        font-size: 14px;
        letter-spacing: 1.9px;
        color: rgba(210, 218, 214, 0.68);
      }

      #sd-body {
        margin-top: 22px;
        max-height: 340px;
        overflow-y: auto;
        font-family: 'Courier New', Consolas, monospace;
        font-size: 15.5px;
        line-height: 1.56;
        color: #e8e4dc;
        text-align: left;
        white-space: pre-wrap;
        word-wrap: break-word;
        padding-right: 4px;
        scrollbar-width: thin;
        scrollbar-color: rgba(126, 232, 216, 0.25) transparent;
      }
      #sd-body::-webkit-scrollbar {
        width: 4px;
      }
      #sd-body::-webkit-scrollbar-track {
        background: transparent;
      }
      #sd-body::-webkit-scrollbar-thumb {
        background: rgba(210, 218, 214, 0.22);
        border-radius: 2px;
      }

      /* Анимированная кнопка продолжения / выхода с рваными угольными краями */
      #sd-action-btn {
        position: relative;
        margin-top: 18px;
        width: 100%;
        height: 42px;
        border: none;
        outline: none;
        background: #171a1d;
        color: #dfd9ce;
        cursor: pointer;
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        font-family: 'Georgia', serif;
        font-size: 13.5px;
        font-weight: 700;
        letter-spacing: 1.4px;
        text-transform: uppercase;
        clip-path: polygon(
          3px 2px, 14% 0px, 29% 2px, 46% 1px, 64% 3px, 82% 0px, calc(100% - 4px) 2px,
          100% 24%, calc(100% - 2px) 54%, 100% 82%, calc(100% - 3px) calc(100% - 1px),
          84% 100%, 67% calc(100% - 2px), 48% 100%, 26% calc(100% - 2px), 11% 100%, 2px calc(100% - 2px),
          0px 72%, 2px 42%, 0px 18%
        );
        opacity: 0;
        transform: translate3d(0, 10px, 0);
        pointer-events: none;
        transition: opacity 0.28s ease, transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), background-color 0.22s ease, color 0.22s ease;
      }
      #sd-action-btn.sd-btn-ready {
        opacity: 1;
        transform: translate3d(0, 0, 0);
        pointer-events: auto;
      }

      /* Многослойная графитовая текстура штрихов/сканлайнов внутри кнопки */
      .sd-btn-texture {
        position: absolute;
        inset: -12px -24px;
        pointer-events: none;
        z-index: 1;
        opacity: 0.55;
        background-image:
          repeating-linear-gradient(
            -12deg,
            rgba(255, 255, 255, 0.045) 0px,
            rgba(255, 255, 255, 0.045) 1px,
            transparent 1px,
            transparent 5px
          ),
          repeating-linear-gradient(
            0deg,
            rgba(0, 0, 0, 0.32) 0px,
            rgba(0, 0, 0, 0.32) 1px,
            transparent 1px,
            transparent 3px
          ),
          linear-gradient(
            90deg,
            rgba(10, 12, 14, 0.65) 0%,
            rgba(38, 44, 48, 0.35) 50%,
            rgba(10, 12, 14, 0.65) 100%
          );
        animation: sdGraphiteDrift 6.4s ease-in-out infinite;
      }

      /* Диагональный дымчато-бирюзовый блик-волна каждые ~3.2 сек */
      .sd-btn-sheen {
        position: absolute;
        top: -20%;
        bottom: -20%;
        left: -45%;
        width: 42%;
        z-index: 2;
        pointer-events: none;
        background: linear-gradient(
          112deg,
          rgba(45, 212, 191, 0) 0%,
          rgba(94, 234, 212, 0.09) 42%,
          rgba(153, 246, 228, 0.2) 50%,
          rgba(94, 234, 212, 0.08) 58%,
          rgba(45, 212, 191, 0) 100%
        );
        animation: sdTealSheen 3.2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
      }

      .sd-btn-label {
        position: relative;
        z-index: 3;
        transition: letter-spacing 0.24s ease, color 0.22s ease, text-shadow 0.22s ease;
      }

      .sd-btn-glyph {
        position: absolute;
        right: 16px;
        z-index: 3;
        font-size: 14px;
        line-height: 1;
        color: rgba(153, 246, 228, 0.78);
        animation: sdGlyphPulse 1.8s ease-in-out infinite;
      }

      @keyframes sdGraphiteDrift {
        0%, 100% { transform: translate3d(-8px, -2px, 0); }
        50% { transform: translate3d(8px, 2px, 0); }
      }
      @keyframes sdTealSheen {
        0% { transform: translate3d(0%, 0, 0); opacity: 0; }
        12% { opacity: 1; }
        46% { transform: translate3d(380%, 0, 0); opacity: 0.9; }
        54%, 100% { transform: translate3d(380%, 0, 0); opacity: 0; }
      }
      @keyframes sdGlyphPulse {
        0%, 100% { opacity: 0.55; transform: translate3d(0, 0, 0) scale(0.95); }
        50% { opacity: 1; transform: translate3d(2px, 0, 0) scale(1.1); }
      }

      @media (hover: hover) and (pointer: fine) {
        #sd-action-btn:hover {
          background-color: #242a2e;
        }
        #sd-action-btn:hover .sd-btn-label {
          color: #99f6e4;
          letter-spacing: 2.3px;
          text-shadow: 0 0 10px rgba(45, 212, 191, 0.45);
        }
        #sd-action-btn:hover .sd-btn-glyph {
          color: #99f6e4;
        }
      }

      /* Пауза CSS-анимаций кнопки, когда панель скрыта или открыто Главное меню */
      body.sd-anim-paused #sd-action-btn .sd-btn-texture,
      body.sd-anim-paused #sd-action-btn .sd-btn-sheen,
      body.sd-anim-paused #sd-action-btn .sd-btn-glyph,
      #sd-dialog-panel.sd-hidden #sd-action-btn .sd-btn-texture,
      #sd-dialog-panel.sd-hidden #sd-action-btn .sd-btn-sheen,
      #sd-dialog-panel.sd-hidden #sd-action-btn .sd-btn-glyph,
      #sd-action-btn:not(.sd-btn-ready) .sd-btn-texture,
      #sd-action-btn:not(.sd-btn-ready) .sd-btn-sheen,
      #sd-action-btn:not(.sd-btn-ready) .sd-btn-glyph {
        animation-play-state: paused !important;
      }

      /* Индикаторы страниц под кнопкой */
      #sd-page-dots {
        margin-top: 12px;
        display: none;
        align-items: center;
        justify-content: center;
        gap: 7px;
      }
      #sd-page-dots.visible {
        display: flex;
      }
      .sd-page-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: rgba(210, 218, 214, 0.25);
        transition: background-color 0.2s ease, transform 0.2s ease;
      }
      .sd-page-dot.active {
        background: #7ee8d8;
        transform: scale(1.25);
      }

      /* Язычок повторного открытия текста */
      #sd-reopen-tab {
        position: absolute;
        top: 50%;
        transform: translate3d(0, -50%, 0);
        z-index: 21;
        width: 30px;
        height: 76px;
        background: rgba(6, 9, 12, 0.94);
        border: 1px solid rgba(45, 212, 191, 0.36);
        color: #99f6e4;
        cursor: pointer;
        display: none;
        align-items: center;
        justify-content: center;
        font-size: 15px;
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.85);
        transition: background-color 0.18s ease, border-color 0.18s ease, width 0.18s ease, color 0.18s ease;
      }
      #sd-reopen-tab.visible {
        display: flex;
      }
      body.sd-side-right #sd-reopen-tab {
        right: 0;
        left: auto;
        border-right: none;
        border-radius: 6px 0 0 6px;
      }
      body.sd-side-left #sd-reopen-tab,
      body.dialog-side-left #sd-reopen-tab {
        left: 0;
        right: auto;
        border-left: none;
        border-radius: 0 6px 6px 0;
      }
      @media (hover: hover) and (pointer: fine) {
        #sd-reopen-tab:hover {
          width: 36px;
          background: #10191d;
          border-color: rgba(45, 212, 191, 0.8);
          color: #ccfbf1;
        }
      }

      /* Кнопка-шестерёнка настроек в игре */
      #settings-top-btn {
        position: absolute;
        top: 10px;
        left: 186px;
        z-index: 18;
        width: 42px;
        height: 42px;
        padding: 0;
        background: #12100e;
        border: 1px solid rgba(168, 138, 98, 0.48);
        border-radius: 5px;
        color: #dfd3c0;
        cursor: pointer;
        touch-action: manipulation;
        display: none;
        align-items: center;
        justify-content: center;
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.85);
        transition: border-color 0.18s ease, transform 0.15s ease, background 0.18s ease;
      }
      #settings-top-btn.visible {
        display: flex;
      }
      #settings-top-btn svg {
        width: 19px;
        height: 19px;
        stroke: #b89f7d;
        fill: none;
        stroke-width: 1.85;
        stroke-linecap: round;
        stroke-linejoin: round;
        transition: stroke 0.18s ease, transform 0.25s ease;
      }
      @media (hover: hover) and (pointer: fine) {
        #settings-top-btn:hover {
          border-color: #c9a368;
          background: #1b1714;
          transform: translateY(-1px);
        }
        #settings-top-btn:hover svg {
          stroke: #dfd0b8;
          transform: rotate(30deg);
        }
      }

      /* Модальное окно «Настройки» (Dark Loft) */
      #settings-modal {
        position: absolute;
        inset: 0;
        z-index: 115;
        background: rgba(3, 5, 8, 0.84);
        display: none;
        align-items: center;
        justify-content: center;
        padding: 24px;
      }
      #settings-modal.visible {
        display: flex;
      }
      .sd-settings-card {
        width: 560px;
        max-width: 94%;
        background: #0d1013;
        border: 1px solid rgba(45, 212, 191, 0.34);
        border-radius: 7px;
        box-shadow: 0 18px 46px rgba(0, 0, 0, 0.92), inset 0 1px 0 rgba(153, 246, 228, 0.08);
        color: #e2e8e6;
        font-family: 'Georgia', serif;
        overflow: hidden;
      }
      .sd-settings-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 16px 22px;
        background: #090c0e;
        border-bottom: 1px solid rgba(45, 212, 191, 0.22);
      }
      .sd-settings-title {
        font-size: 18px;
        font-weight: 700;
        letter-spacing: 2px;
        text-transform: uppercase;
        color: #2dd4bf;
      }
      .sd-settings-close {
        width: 32px;
        height: 32px;
        background: transparent;
        border: 1px solid rgba(45, 212, 191, 0.26);
        border-radius: 4px;
        color: #cbd5d3;
        font-size: 20px;
        line-height: 1;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: border-color 0.16s ease, color 0.16s ease, background-color 0.16s ease;
      }
      @media (hover: hover) and (pointer: fine) {
        .sd-settings-close:hover {
          border-color: #2dd4bf;
          color: #99f6e4;
          background: rgba(45, 212, 191, 0.1);
        }
      }
      .sd-settings-body {
        padding: 18px 22px 10px 22px;
        display: flex;
        flex-direction: column;
        gap: 14px;
        max-height: 490px;
        overflow-y: auto;
        scrollbar-width: thin;
        scrollbar-color: rgba(45, 212, 191, 0.32) transparent;
      }
      .sd-settings-body::-webkit-scrollbar {
        width: 5px;
      }
      .sd-settings-body::-webkit-scrollbar-track {
        background: transparent;
      }
      .sd-settings-body::-webkit-scrollbar-thumb {
        background: rgba(45, 212, 191, 0.32);
        border-radius: 3px;
      }
      .sd-setting-row {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .sd-setting-label-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .sd-setting-label {
        font-size: 13.5px;
        letter-spacing: 0.4px;
        color: #d4dedc;
      }
      .sd-setting-val {
        font-family: 'Courier New', Consolas, monospace;
        font-size: 13.5px;
        font-weight: 700;
        color: #2dd4bf;
      }
      .sd-seg-group {
        display: flex;
        gap: 8px;
      }
      .sd-seg-btn {
        flex: 1;
        padding: 9px 10px;
        background: #13181c;
        border: 1px solid rgba(148, 163, 168, 0.24);
        border-radius: 4px;
        color: rgba(214, 224, 222, 0.72);
        font-family: 'Georgia', serif;
        font-size: 12.5px;
        cursor: pointer;
        transition: border-color 0.16s ease, background-color 0.16s ease, color 0.16s ease;
      }
      .sd-seg-btn.active {
        background: rgba(13, 148, 136, 0.22);
        border-color: #2dd4bf;
        color: #99f6e4;
        font-weight: 700;
      }
      @media (hover: hover) and (pointer: fine) {
        .sd-seg-btn:hover:not(.active) {
          border-color: rgba(45, 212, 191, 0.55);
          color: #eef6f4;
        }
      }
      .sd-volume-slider {
        width: 100%;
        height: 6px;
        appearance: none;
        -webkit-appearance: none;
        background: #1a2126;
        border: 1px solid rgba(45, 212, 191, 0.28);
        border-radius: 999px;
        outline: none;
        cursor: pointer;
      }
      .sd-volume-slider::-webkit-slider-thumb {
        -webkit-appearance: none;
        appearance: none;
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: #2dd4bf;
        border: 2px solid #090c0e;
        cursor: pointer;
      }
      .sd-volume-slider::-moz-range-thumb {
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background: #2dd4bf;
        border: 2px solid #090c0e;
        cursor: pointer;
      }
      .sd-settings-footer {
        padding: 14px 22px 18px 22px;
        display: flex;
        justify-content: flex-end;
      }
      .sd-settings-done {
        padding: 9px 28px;
        background: rgba(13, 148, 136, 0.22);
        border: 1px solid #2dd4bf;
        border-radius: 4px;
        color: #ccfbf1;
        font-family: 'Georgia', serif;
        font-size: 13.5px;
        font-weight: 700;
        letter-spacing: 0.8px;
        cursor: pointer;
        transition: background-color 0.16s ease, color 0.16s ease;
      }
      @media (hover: hover) and (pointer: fine) {
        .sd-settings-done:hover {
          background: rgba(45, 212, 191, 0.32);
          color: #ffffff;
        }
      }
    `;
    document.head.appendChild(style);
  }

  /* --------------------------------------------------------------------------
   * 4. УТИЛИТЫ ЧТЕНИЯ СЦЕНЫ И СПИКЕРОВ
   * ------------------------------------------------------------------------ */
  const DOOR_SPEAKERS_B1 = {
    16: "СОСЕД • КВ. 16",
    17: "БАБУШКА • КВ. 17",
    18: "ЖИЛЕЦ • КВ. 18",
    19: "СОСЕД • КВ. 19",
    20: "СОСЕД • КВ. 20",
    21: "ЖИЛЕЦ • КВ. 21",
    23: "МОРЯК • КВ. 23",
    25: "СОСЕД • КВ. 25",
    26: "ИГРОК • КВ. 26",
    27: "ЖИЛЕЦ • КВ. 27",
    28: "ЖИЛЕЦ • КВ. 28"
  };

  const INHABITED_APTS_SET = new Set([16, 17, 18, 19, 20, 21, 23, 25, 26, 27, 28]);

  function getCurrentSceneBgDecoded() {
    const bgEl = document.querySelector(".scene-slot.current .layer-bg");
    if (!bgEl) return "";
    const raw = bgEl.style.backgroundImage || "";
    const m = raw.match(/url\(["']?([^"')]+)["']?\)/i);
    if (!m || !m[1]) return "";
    try {
      return decodeURI(m[1]).replace(/\\/g, "/");
    } catch (e) {
      return m[1].replace(/\\/g, "/");
    }
  }

  function isCabinetSceneActive() {
    const cabLayer = document.getElementById("cabinet-items-layer");
    if (cabLayer && cabLayer.classList.contains("visible")) return true;
    const bg = getCurrentSceneBgDecoded();
    return /(?:^|\/)шкаф еда\.jpg$/i.test(bg);
  }

  function isNpcLayerVisible() {
    const npcLayer = document.getElementById("npc-layer");
    return Boolean(npcLayer && npcLayer.classList.contains("visible"));
  }

  function detectSpeaker(text, sceneBgOverride) {
    const bg = typeof sceneBgOverride === "string" ? sceneBgOverride : getCurrentSceneBgDecoded();
    const txt = String(text || "").trim();

    // 1) Радио
    if (/(?:^|\/)радио\.jpg$/i.test(bg) || /^по радио(?=$|[\s.,!?:;—–-])/i.test(txt)) {
      return { speaker: "РАДИОЭФИР", kind: "radio" };
    }

    // 2) Открытая дверь 1-го дома (кроме 22)
    if (!/(?:^|\/)дом\//i.test(bg)) {
      const mDoor1 = bg.match(/(?:^|\/)двери\/(\d+)\s+открытая\.jpg$/i);
      if (mDoor1) {
        const num = Number(mDoor1[1]);
        if (num !== 22) {
          return {
            speaker: DOOR_SPEAKERS_B1[num] || `ЖИЛЕЦ • КВ. ${num}`,
            kind: "npc"
          };
        }
      }
    }

    // 3) Открытая дверь 9-этажки
    const mDoor2 = bg.match(/(?:^|\/)дом\/двери\/(\d+-\d+)\s+открытая\.jpg$/i);
    if (mDoor2) {
      return { speaker: `ЖИЛЕЦ • КВ. ${mDoor2[1]}`, kind: "npc" };
    }

    // 3.5) Оперативная группа ГО (в противогазах)
    if (/оперативная группа|режим чрезвычайного положения|обязательный досмотр помещения|предписанию штаба чс|уклонение от режима/i.test(txt)) {
      return { speaker: "ОПЕРАТИВНАЯ ГРУППА ГО", kind: "npc" };
    }

    // 4) Глазок с соседом
    if (/(?:^|\/)глазок 2\.jpg$/i.test(bg)) {
      return { speaker: "СОСЕД • КВ. 20", kind: "npc" };
    }

    // 6) Сосед из кв. 20 (по тексту или вход.jpg при видимом #npc-layer)
    if (
      /сосед из кв\.\s*20|сосед вздохнул|пустыми руками за стол/i.test(txt) ||
      (/(?:^|\/)вход\.jpg$/i.test(bg) && isNpcLayerVisible())
    ) {
      return { speaker: "СОСЕД • КВ. 20", kind: "npc" };
    }

    // 7) Бабушка из кв. 17
    if (
      /бабушк/i.test(txt) &&
      /(17|кв\.\s*17)/i.test(txt) &&
      !/^\s*(вы вернулись|вы взяли у бабушки)/i.test(txt)
    ) {
      return { speaker: "БАБУШКА • КВ. 17", kind: "npc" };
    }

    // 8) Закрытые двери
    const mClosed2 = bg.match(/(?:^|\/)дом\/двери\/(\d+-\d+)\.jpg$/i);
    if (mClosed2) {
      return { speaker: `КВ. ${mClosed2[1]}`, kind: "narration" };
    }
    const mClosed1 = bg.match(/(?:^|\/)двери\/(\d+)\.jpg$/i);
    if (mClosed1) {
      return { speaker: `КВ. ${mClosed1[1]}`, kind: "narration" };
    }

    // 9) Улица / двор
    if (/(?:^|\/)улица\//i.test(bg) || /(?:^|\/)дом\/путь\//i.test(bg) || /(?:^|\/)двор с окна\.jpg$/i.test(bg)) {
      return { speaker: "ДВОР • МЕТЕЛЬ", kind: "narration" };
    }

    // 11) Подъезд 9-этажки (проверяем до 1-го дома, чтобы Дом/Подъезд не совпал с подъезд)
    const mB2P1 = bg.match(/(?:^|\/)дом\/подъезд 1\/(\d+)\.jpg$/i);
    if (mB2P1) {
      const n = Number(mB2P1[1]);
      const floor = clamp(9 - Math.floor((n - 1) / 4), 1, 9);
      return { speaker: `9-ЭТАЖКА • ${floor} ЭТАЖ`, kind: "narration" };
    }
    const mB2P2 = bg.match(/(?:^|\/)дом\/подъезд 2\/(\d+)\.jpg$/i);
    if (mB2P2) {
      const n = Number(mB2P2[1]);
      const floor = clamp(1 + Math.floor((n - 1) / 4), 1, 9);
      return { speaker: `9-ЭТАЖКА • ${floor} ЭТАЖ`, kind: "narration" };
    }

    // 10) Подъезд 1-го дома
    const mP1 = bg.match(/(?:^|\/)подъезд 1\/(\d+)\.jpg$/i);
    if (mP1) {
      const n = Number(mP1[1]);
      let floor = 1;
      if (n <= 4) floor = 5;
      else if (n <= 8) floor = 4;
      else if (n <= 12) floor = 3;
      else if (n <= 16) floor = 2;
      else floor = 1;
      return { speaker: `ПОДЪЕЗД • ${floor} ЭТАЖ`, kind: "narration" };
    }
    const mP2 = bg.match(/(?:^|\/)подъезд 2\/(\d+)\.jpg$/i);
    if (mP2) {
      const n = Number(mP2[1]);
      let floor = 5;
      if (n <= 4) floor = 1;
      else if (n <= 7) floor = 2;
      else if (n <= 10) floor = 3;
      else if (n <= 13) floor = 4;
      else floor = 5;
      return { speaker: `ПОДЪЕЗД • ${floor} ЭТАЖ`, kind: "narration" };
    }

    // 12) По умолчанию
    return { speaker: "КВАРТИРА №22", kind: "narration" };
  }

  /* --------------------------------------------------------------------------
   * 5. РАЗБИВКА ДЛИННОГО ТЕКСТА НА СТРАНИЦЫ (> 240 СИМВОЛОВ)
   * ------------------------------------------------------------------------ */
  function splitTextIntoPages(text, maxLen = 240) {
    const clean = String(text || "").trim().replace(/\s+/g, " ");
    if (!clean) return [""];
    if (clean.length <= maxLen) return [clean];

    // Защищаем распространённые сокращения от ложного разрыва предложения
    const abbrRe = /(^|[\s(«"'])(кв|ул|д|г|ч|стр|рис|эт|т\.д|т\.п)\./gi;
    const masked = clean.replace(abbrRe, "$1$2\u0000");

    const rawSentences = [];
    const sentRe = /[^.!?…]+(?:[.!?…]+[»"”)]*)?/g;
    let match;
    while ((match = sentRe.exec(masked)) !== null) {
      const s = match[0].replace(/\u0000/g, ".").trim();
      if (s) rawSentences.push(s);
    }

    if (rawSentences.length === 0) rawSentences.push(clean);

    const pages = [];
    let current = "";

    const pushLongSentence = (sentence) => {
      let rest = sentence;
      while (rest.length > maxLen) {
        let cut = rest.lastIndexOf(" ", maxLen);
        if (cut < Math.floor(maxLen * 0.45)) cut = maxLen;
        pages.push(rest.slice(0, cut).trim());
        rest = rest.slice(cut).trim();
      }
      if (rest) current = rest;
    };

    for (const s of rawSentences) {
      if (!current) {
        if (s.length <= maxLen) current = s;
        else pushLongSentence(s);
      } else if (current.length + 1 + s.length <= maxLen) {
        current += " " + s;
      } else {
        pages.push(current);
        current = "";
        if (s.length <= maxLen) current = s;
        else pushLongSentence(s);
      }
    }
    if (current) pages.push(current);

    return pages.length > 0 ? pages : [clean];
  }

  /* --------------------------------------------------------------------------
   * 6. УПРАВЛЕНИЕ ЭФФЕКТИВНОЙ СТОРОНОЙ ПАНЕЛИ
   * ------------------------------------------------------------------------ */
  let cameraForcedSide = null;
  let tempForcedSide = null;
  let reopenTabEl = null;

  function getBaseSideWithCabinetGuard() {
    if (isCabinetSceneActive()) return "right";
    return settings.side === "left" ? "left" : "right";
  }

  function getEffectiveSide() {
    if (isCabinetSceneActive()) return "right";
    if (tempForcedSide === "left" || tempForcedSide === "right") {
      return tempForcedSide;
    }
    if (document.body.classList.contains("dialog-side-left")) {
      return "left";
    }
    if (cameraForcedSide === "left" || cameraForcedSide === "right") {
      return cameraForcedSide;
    }
    return settings.side === "left" ? "left" : "right";
  }

  function applyEffectiveSideToDom() {
    const side = getEffectiveSide();
    document.body.classList.toggle("sd-side-right", side === "right");
    document.body.classList.toggle("sd-side-left", side === "left");
    if (reopenTabEl) {
      reopenTabEl.textContent = side === "right" ? "◂" : "▸";
      reopenTabEl.title = "Показать текст";
    }
  }

  /* --------------------------------------------------------------------------
   * 7. КАМЕРА #scene-camera-rig И СИНХРОННЫЙ АВТОЗУМ (window.SceneCamera)
   * ------------------------------------------------------------------------ */
  let cameraRigEl = null;
  let cameraState = null;          // { type: "door"|"peephole"|"npc_center", apt?, b2Pair? }
  let barterLayout = { active: false, helpExpanded: false };
  let patrolFocus = "none";        // "none" | "left"
  let cameraTimer = null;
  let lastAutoFocusSig = "none";
  let doorZoomPendingSig = null;
  let lastUsedFallbackBox = false;

  function escapeRegExp(str) {
    return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function findDoorBoxInDatabase(focus) {
    if (!focus || focus.type !== "door") return null;
    if (!window.NpcRigPlayer || typeof window.NpcRigPlayer.getDatabase !== "function") return null;
    let db = null;
    try {
      db = window.NpcRigPlayer.getDatabase();
    } catch (e) {
      return null;
    }
    if (!db || typeof db !== "object") return null;

    const pairedHintRe = /\d+\s*-\s*\d+/;
    const isPairedDoor = (d) => Boolean(d && d.fileHint && pairedHintRe.test(String(d.fileHint)));
    const isValidBox = (b) => Boolean(
      b &&
      typeof b.x1 === "number" && Number.isFinite(b.x1) &&
      typeof b.y1 === "number" && Number.isFinite(b.y1) &&
      typeof b.x2 === "number" && Number.isFinite(b.x2) &&
      typeof b.y2 === "number" && Number.isFinite(b.y2)
    );

    if (focus.b2Pair) {
      const pair = String(focus.b2Pair);
      const pEsc = escapeRegExp(pair);
      const exactFileRe = new RegExp(`(?:^|\\/)${pEsc}\\s+открытая\\.(jpg|jpeg|png)$`, "i");
      const exactTokenRe = new RegExp(`(?:^|[^0-9])${pEsc}(?:$|[^0-9])`);
      const matches = (d) => {
        if (!d) return false;
        const fh = String(d.fileHint || "").replace(/\\/g, "/");
        if (fh && exactFileRe.test(fh)) return true;
        if (d.name && exactTokenRe.test(String(d.name))) return true;
        if (d.id && exactTokenRe.test(String(d.id))) return true;
        return false;
      };
      if (Array.isArray(db.doors)) {
        const hit = db.doors.find((d) => matches(d) && isValidBox(d.box));
        if (hit) return hit.box;
      }
      if (db.doorsByApt) {
        const direct = db.doorsByApt[pair] || db.doorsByApt[`b2_${pair}`];
        if (direct && isValidBox(direct.box)) return direct.box;
        const vals = Object.values(db.doorsByApt);
        const hit = vals.find((d) => matches(d) && isValidBox(d.box));
        if (hit) return hit.box;
      }
      return null;
    }

    if (focus.apt !== undefined && focus.apt !== null) {
      const aptNum = Number(focus.apt);
      const exactFileRe = new RegExp(`(?:^|\\/)${escapeRegExp(aptNum)}\\s+открытая\\.(jpg|jpeg|png)$`, "i");
      if (Array.isArray(db.doors)) {
        for (const d of db.doors) {
          if (!d || isPairedDoor(d) || !isValidBox(d.box)) continue;
          const hasExplicitApt = d.aptNumber !== undefined && d.aptNumber !== null && d.aptNumber !== "";
          if (hasExplicitApt) {
            if (Number(d.aptNumber) === aptNum) return d.box;
          } else if (d.id === `door_${aptNum}` || (d.fileHint && exactFileRe.test(String(d.fileHint).replace(/\\/g, "/")))) {
            return d.box;
          }
        }
      }
      if (db.doorsByApt) {
        const byApt = db.doorsByApt[String(aptNum)];
        if (byApt && !isPairedDoor(byApt) && isValidBox(byApt.box)) return byApt.box;
      }
    }

    return null;
  }

  function computePanForSide(cx, cy, scale, side) {
    const targetX = side === "right" ? 0.33 : 0.67;
    const rawTx = (targetX - 0.5 - (cx - 0.5) * scale) * STAGE_W;
    const rawTy = (0.48 - 0.5 - (cy - 0.5) * scale) * STAGE_H;
    const maxPanX = ((scale - 1) * 0.5 + 0.042 * scale) * STAGE_W;
    const maxPanY = ((scale - 1) * 0.5 + 0.036 * scale) * STAGE_H;
    return {
      tx: clamp(rawTx, -maxPanX, maxPanX),
      ty: clamp(rawTy, -maxPanY, maxPanY)
    };
  }

  function computeCameraPlan(focus) {
    if (barterLayout.active === true) {
      const effectiveFocus = focus || { type: "npc_center" };
      let cx = 0.5;
      let cy = 0.46;
      let usedFallbackBox = false;
      if (effectiveFocus.type === "door") {
        const box = findDoorBoxInDatabase(effectiveFocus);
        if (box) {
          cx = (box.x1 + box.x2) * 0.5;
          cy = box.y1 + (box.y2 - box.y1) * 0.42;
        } else {
          usedFallbackBox = true;
        }
      }

      const targetX = barterLayout.helpExpanded ? 0.33 : 0.50;
      const targetY = 0.42;
      const scale = barterLayout.helpExpanded
        ? clamp(1.28 + Math.max(0, cx - 0.5) * 0.75, 1.28, 1.50)
        : 1.24;

      const rawTx = (targetX - 0.5 - (cx - 0.5) * scale) * STAGE_W;
      const rawTy = (targetY - 0.5 - (cy - 0.5) * scale) * STAGE_H;
      const maxPanX = ((scale - 1) * 0.5 + 0.042 * scale) * STAGE_W;
      const maxPanY = ((scale - 1) * 0.5 + 0.036 * scale) * STAGE_H;
      const tx = clamp(rawTx, -maxPanX, maxPanX);
      const ty = clamp(rawTy, -maxPanY, maxPanY);

      return { tx, ty, scale, forcedSide: null, active: true, usedFallbackBox };
    }

    if (patrolFocus === "left" && settings.patrolSpeakerZoom === true) {
      const cx = 0.29;
      const cy = 0.42;
      const scale = 1.28;
      const side = getEffectiveSide();
      const targetX = side === "right" ? 0.34 : 0.66;
      const targetY = 0.44;
      const rawTx = (targetX - 0.5 - (cx - 0.5) * scale) * STAGE_W;
      const rawTy = (targetY - 0.5 - (cy - 0.5) * scale) * STAGE_H;
      const maxPanX = ((scale - 1) * 0.5 + 0.042 * scale) * STAGE_W;
      const maxPanY = ((scale - 1) * 0.5 + 0.036 * scale) * STAGE_H;
      const tx = clamp(rawTx, -maxPanX, maxPanX);
      const ty = clamp(rawTy, -maxPanY, maxPanY);
      return { tx, ty, scale, forcedSide: null, active: true, usedFallbackBox: false };
    }

    if (!focus || !settings.autoZoom) {
      return { tx: 0, ty: 0, scale: 1, forcedSide: null, active: false, usedFallbackBox: false };
    }

    const side = getBaseSideWithCabinetGuard();
    const cabinetLocked = isCabinetSceneActive();

    let cx = 0.5;
    let cy = 0.46;
    let scale = 1.28;
    let usedFallbackBox = false;

    if (focus.type === "door") {
      const box = findDoorBoxInDatabase(focus);
      if (box) {
        cx = (box.x1 + box.x2) * 0.5;
        cy = box.y1 + (box.y2 - box.y1) * 0.42;
      } else {
        usedFallbackBox = true;
      }
      const sameSideShift = side === "right" ? Math.max(0, cx - 0.5) : Math.max(0, 0.5 - cx);
      scale = clamp(1.28 + sameSideShift * 0.75, 1.28, 1.50);
    } else if (focus.type === "peephole") {
      cx = 0.5;
      cy = 0.5;
      scale = 1.22;
    } else if (focus.type === "npc_center") {
      cx = 0.5;
      cy = 0.46;
      scale = 1.18;
    }

    let { tx, ty } = computePanForSide(cx, cy, scale, side);
    let forcedSide = null;

    // Автозеркалирование для крайних щелей
    if (!cabinetLocked) {
      const finalX = (0.5 + (cx - 0.5) * scale) * STAGE_W + tx;
      if ((side === "right" && finalX > 740) || (side === "left" && finalX < 540)) {
        forcedSide = side === "right" ? "left" : "right";
        scale = 1.28;
        const mirrored = computePanForSide(cx, cy, scale, forcedSide);
        tx = mirrored.tx;
        ty = mirrored.ty;
      }
    }

    return { tx, ty, scale, forcedSide, active: true, usedFallbackBox };
  }

  function applyCameraTransform(plan) {
    if (!cameraRigEl) return;
    if (!plan || !plan.active) {
      cameraRigEl.style.transform = "";
      return;
    }
    cameraRigEl.style.transform =
      `translate3d(${plan.tx.toFixed(1)}px, ${plan.ty.toFixed(1)}px, 0) scale(${plan.scale.toFixed(4)})`;
  }

  function prepareEarlySideWithoutZoom(focus, sig) {
    if (cameraTimer) {
      clearTimeout(cameraTimer);
      cameraTimer = null;
    }
    cameraState = focus;
    doorZoomPendingSig = sig;
    const earlyPlan = computeCameraPlan(focus);
    lastUsedFallbackBox = Boolean(earlyPlan.usedFallbackBox);
    cameraForcedSide = earlyPlan.forcedSide;
    applyEffectiveSideToDom();
  }

  function startCameraFocus(focus, delayMs = 160) {
    if (cameraTimer) {
      clearTimeout(cameraTimer);
      cameraTimer = null;
    }
    cameraState = focus;
    doorZoomPendingSig = null;

    // Синхронно на t=0ms выставляем сторону, чтобы панель и карточки открылись без прыжка
    const earlyPlan = computeCameraPlan(focus);
    lastUsedFallbackBox = Boolean(earlyPlan.usedFallbackBox);
    cameraForcedSide = earlyPlan.forcedSide;
    applyEffectiveSideToDom();

    if (!settings.autoZoom) {
      applyCameraTransform(null);
      return;
    }

    cameraTimer = setTimeout(() => {
      cameraTimer = null;
      if (!cameraState) return;
      const plan = computeCameraPlan(cameraState);
      lastUsedFallbackBox = Boolean(plan.usedFallbackBox);
      cameraForcedSide = plan.forcedSide;
      applyEffectiveSideToDom();
      applyCameraTransform(plan);
    }, delayMs);
  }

  const SceneCamera = {
    computeCameraPlan,
    focusOnDoor(opts) {
      if (!opts) return;
      if (opts.b2Pair) {
        startCameraFocus({ type: "door", b2Pair: String(opts.b2Pair) }, 140);
      } else if (opts.apt !== undefined && opts.apt !== null) {
        const aptNum = Number(opts.apt);
        if (aptNum === 22) {
          this.reset();
          return;
        }
        startCameraFocus({ type: "door", apt: aptNum }, 140);
      }
    },
    focusOnPeephole() {
      this.reset();
    },
    focusOnNpcCenter() {
      this.reset();
    },
    setBarterLayout(isOpen, helpExpanded = false) {
      barterLayout.active = Boolean(isOpen);
      barterLayout.helpExpanded = Boolean(isOpen && helpExpanded);
      if (barterLayout.active) {
        if (cameraTimer) { clearTimeout(cameraTimer); cameraTimer = null; }
        const plan = computeCameraPlan(cameraState || { type: "npc_center" });
        applyCameraTransform(plan);
      } else {
        this.reapply();
      }
    },
    setPatrolFocus(mode, instant = false) {
      patrolFocus = (mode === "left") ? "left" : "none";
      if (barterLayout.active) return;
      if (cameraTimer) { clearTimeout(cameraTimer); cameraTimer = null; }
      const applyFocus = () => {
        if (patrolFocus === "left" && settings.patrolSpeakerZoom) {
          const plan = computeCameraPlan(null);
          applyCameraTransform(plan);
        } else {
          this.reapply();
        }
      };
      if (instant === true && cameraRigEl) {
        cameraRigEl.style.transition = "none";
        applyFocus();
        void cameraRigEl.offsetWidth;
        cameraRigEl.style.transition = "";
      } else {
        applyFocus();
      }
    },
    reset() {
      if (cameraTimer) {
        clearTimeout(cameraTimer);
        cameraTimer = null;
      }
      barterLayout.active = false;
      barterLayout.helpExpanded = false;
      patrolFocus = "none";
      cameraState = null;
      cameraForcedSide = null;
      doorZoomPendingSig = null;
      lastUsedFallbackBox = false;
      applyEffectiveSideToDom();
      if (cameraRigEl) cameraRigEl.style.transform = "";
    },
    reapply() {
      if (cameraTimer) {
        clearTimeout(cameraTimer);
        cameraTimer = null;
      }
      doorZoomPendingSig = null;
      if (barterLayout.active === true) {
        const plan = computeCameraPlan(cameraState || { type: "npc_center" });
        applyCameraTransform(plan);
        return;
      }
      if (!barterLayout.active && patrolFocus === "left" && settings.patrolSpeakerZoom) {
        const plan = computeCameraPlan(null);
        applyCameraTransform(plan);
        return;
      }
      if (!cameraState) {
        cameraForcedSide = null;
        lastUsedFallbackBox = false;
        applyEffectiveSideToDom();
        if (cameraRigEl) cameraRigEl.style.transform = "";
        return;
      }
      const plan = computeCameraPlan(cameraState);
      lastUsedFallbackBox = Boolean(plan.usedFallbackBox);
      cameraForcedSide = plan.forcedSide;
      applyEffectiveSideToDom();
      applyCameraTransform(plan);
    },
    getState() {
      return cameraState ? { ...cameraState } : null;
    }
  };

  function evaluateSceneCameraAndCabinet() {
    applyEffectiveSideToDom();

    const bg = getCurrentSceneBgDecoded();
    let targetSig = "none";
    let targetFocus = null;
    let isDoorTarget = false;

    if (!/(?:^|\/)дом\//i.test(bg)) {
      const mDoor1 = bg.match(/(?:^|\/)двери\/(\d+)\s+открытая\.jpg$/i);
      if (mDoor1) {
        const apt = Number(mDoor1[1]);
        if (INHABITED_APTS_SET.has(apt) && apt !== 22) {
          targetSig = `door:b1:${apt}`;
          targetFocus = { type: "door", apt };
          isDoorTarget = true;
        }
      }
    }

    if (targetSig === "none") {
      const mDoor2 = bg.match(/(?:^|\/)дом\/двери\/(\d+-\d+)\s+открытая\.jpg$/i);
      if (mDoor2) {
        const pair = mDoor2[1];
        targetSig = `door:b2:${pair}`;
        targetFocus = { type: "door", b2Pair: pair };
        isDoorTarget = true;
      }
    }

    if (isDoorTarget) {
      const curSlot = document.querySelector(".scene-slot.current");
      const crossfadeDone = Boolean(curSlot && !curSlot.classList.contains("transitioning"));
      const doorReady = crossfadeDone || isNpcLayerVisible();

      if (targetSig !== lastAutoFocusSig) {
        lastAutoFocusSig = targetSig;
        if (!doorReady) {
          // Идёт 860мс открывания двери — выставляем сторону сразу, зум ждёт появления соседа/конца кроссфейда
          prepareEarlySideWithoutZoom(targetFocus, targetSig);
          return;
        }
        startCameraFocus(targetFocus, 140);
        return;
      }

      // Тот же дверной targetSig: проверяем завершение ожидания или догрузку базы NpcRigPlayer
      if (doorZoomPendingSig === targetSig && doorReady) {
        startCameraFocus(targetFocus, 140);
        return;
      }
      if (
        doorZoomPendingSig === null &&
        lastUsedFallbackBox &&
        cameraState &&
        cameraState.type === "door" &&
        findDoorBoxInDatabase(cameraState)
      ) {
        lastUsedFallbackBox = false;
        SceneCamera.reapply();
      }
      return;
    }

    if (targetSig === lastAutoFocusSig) return;
    lastAutoFocusSig = targetSig;

    SceneCamera.reset();
  }

  /* --------------------------------------------------------------------------
   * 8. ДИАЛОГОВЫЙ БЛОК STATIC DREAD (window.DialogUI)
   * ------------------------------------------------------------------------ */
  let panelEl = null;
  let speakerEl = null;
  let bodyEl = null;
  let actionBtnEl = null;
  let actionLabelEl = null;
  let actionGlyphEl = null;
  let pageDotsEl = null;

  let isGameVisible = false;
  let hasShownInitialNarrative = false;
  let pendingNarrativeText = null;
  let userCollapsedPanel = false;

  let currentPages = [""];
  let currentPageIdx = 0;
  let currentSpeaker = "КВАРТИРА №22";
  let currentSpeakerKind = "narration";
  let currentButtonLabel = "Закрыть";
  let currentOnDone = null;
  let currentOnTypingDone = null;

  let isTyping = false;
  let typingTimer = null;
  let typingCharIdx = 0;
  let lastShownRawText = "";

  function fireTypingDoneOnce() {
    const cb = currentOnTypingDone;
    currentOnTypingDone = null;
    if (cb) {
      try { cb(); } catch (err) {}
    }
  }

  function stopTyping() {
    if (typingTimer) {
      clearTimeout(typingTimer);
      typingTimer = null;
    }
    isTyping = false;
    if (document.body) {
      document.body.classList.remove("sd-text-typing");
    }
  }

  function updateAnimPausedState() {
    const panelHidden = !panelEl || panelEl.classList.contains("sd-hidden");
    const shouldPause = !isGameVisible || panelHidden;
    document.body.classList.toggle("sd-anim-paused", shouldPause);
  }

  function renderPageDots() {
    if (!pageDotsEl) return;
    if (currentPages.length <= 1) {
      pageDotsEl.classList.remove("visible");
      pageDotsEl.innerHTML = "";
      return;
    }
    pageDotsEl.innerHTML = "";
    for (let i = 0; i < currentPages.length; i++) {
      const dot = document.createElement("span");
      dot.className = i === currentPageIdx ? "sd-page-dot active" : "sd-page-dot";
      pageDotsEl.appendChild(dot);
    }
    pageDotsEl.classList.add("visible");
  }

  function updateActionButtonContent(ready) {
    if (!actionBtnEl || !actionLabelEl || !actionGlyphEl) return;
    const hasNext = currentPageIdx < currentPages.length - 1;
    actionLabelEl.textContent = hasNext ? "..." : (currentButtonLabel || "Закрыть");
    actionGlyphEl.textContent = hasNext ? "▸" : "";
    actionGlyphEl.style.display = hasNext ? "" : "none";
    actionBtnEl.classList.toggle("sd-btn-ready", Boolean(ready));
  }

  function finishTypingCurrentPage() {
    stopTyping();
    if (bodyEl) {
      bodyEl.textContent = currentPages[currentPageIdx] || "";
      bodyEl.scrollTop = bodyEl.scrollHeight;
    }
    updateActionButtonContent(true);
    fireTypingDoneOnce();
  }

  function getCharDelayMs(ch) {
    if (settings.textSpeed === "instant") return 0;
    const isFast = settings.textSpeed === "fast";
    const base = isFast ? 11 : 25;
    if (/[.!?…]/.test(ch)) return base + (isFast ? 95 : 210);
    if (/[,—:;]/.test(ch)) return base + (isFast ? 48 : 110);
    return base;
  }

  function startTypingCurrentPage() {
    stopTyping();
    const pageText = currentPages[currentPageIdx] || "";
    renderPageDots();

    if (!isGameVisible) {
      if (bodyEl) bodyEl.textContent = pageText;
      updateActionButtonContent(true);
      return;
    }

    if (
      settings.textSpeed === "instant" ||
      pageText.length === 0 ||
      (document.body && document.body.classList.contains("barter-open"))
    ) {
      finishTypingCurrentPage();
      return;
    }

    isTyping = true;
    if (document.body) {
      document.body.classList.add("sd-text-typing");
    }
    typingCharIdx = 0;
    if (bodyEl) {
      bodyEl.textContent = "";
      bodyEl.scrollTop = 0;
    }
    updateActionButtonContent(false);

    const step = () => {
      if (!isTyping || !isGameVisible) {
        stopTyping();
        return;
      }
      typingCharIdx++;
      const slice = pageText.slice(0, typingCharIdx);
      const ch = pageText.charAt(typingCharIdx - 1);
      if (bodyEl) {
        bodyEl.textContent = slice;
        bodyEl.scrollTop = bodyEl.scrollHeight;
      }
      playTypewriterTick(ch);

      if (typingCharIdx >= pageText.length) {
        stopTyping();
        updateActionButtonContent(true);
        fireTypingDoneOnce();
        return;
      }
      typingTimer = setTimeout(step, getCharDelayMs(ch));
    };

    typingTimer = setTimeout(step, settings.textSpeed === "fast" ? 10 : 20);
  }

  function setPanelVisible(visible) {
    if (!panelEl || !reopenTabEl) return;
    if (!isGameVisible) {
      panelEl.classList.add("sd-hidden");
      reopenTabEl.classList.remove("visible");
      document.body.classList.toggle("sd-panel-collapsed", true);
      updateAnimPausedState();
      return;
    }
    if (visible) {
      userCollapsedPanel = false;
      panelEl.classList.remove("sd-hidden");
      reopenTabEl.classList.remove("visible");
    } else {
      panelEl.classList.add("sd-hidden");
      if (lastShownRawText) reopenTabEl.classList.add("visible");
    }
    document.body.classList.toggle("sd-panel-collapsed", !visible || !isGameVisible);
    updateAnimPausedState();
  }

  const DialogUI = {
    detectSpeaker,
    splitTextIntoPages,
    getEffectiveSide,
    applyEffectiveSideToDom,
    setTempSide(sideOrNull) {
      tempForcedSide = (sideOrNull === "left" || sideOrNull === "right") ? sideOrNull : null;
      applyEffectiveSideToDom();
    },
    stopTyping,
    skipTyping() {
      if (isTyping) finishTypingCurrentPage();
    },
    clear() {
      currentOnTypingDone = null;
      stopTyping();
      lastShownRawText = "";
      pendingNarrativeText = null;
      currentPages = [""];
      currentPageIdx = 0;
      currentOnDone = null;
      userCollapsedPanel = false;
      if (bodyEl) bodyEl.textContent = "";
      renderPageDots();
      updateActionButtonContent(false);
      if (panelEl) panelEl.classList.add("sd-hidden");
      if (reopenTabEl) reopenTabEl.classList.remove("visible");
      document.body.classList.toggle("sd-panel-collapsed", true);
      updateAnimPausedState();
    },
    show(text, opts = {}) {
      currentOnTypingDone = null;
      const clean = String(text || "").trim();
      if (!clean && (!Array.isArray(opts.pages) || opts.pages.length === 0)) {
        DialogUI.clear();
        return;
      }

      lastShownRawText = clean || (Array.isArray(opts.pages) ? opts.pages.join(" ") : "");

      const auto = detectSpeaker(lastShownRawText);
      currentSpeaker = opts.speaker ? String(opts.speaker) : auto.speaker;
      currentSpeakerKind = opts.speakerKind || auto.kind || "narration";
      currentButtonLabel = opts.buttonLabel || "Закрыть";
      currentOnDone = typeof opts.onDone === "function" ? opts.onDone : null;
      currentOnTypingDone = typeof opts.onTypingDone === "function" ? opts.onTypingDone : null;

      if (Array.isArray(opts.pages) && opts.pages.length > 0) {
        currentPages = opts.pages.map((p) => String(p || "").trim()).filter(Boolean);
        if (currentPages.length === 0) currentPages = [clean];
      } else {
        currentPages = [clean];
      }
      currentPageIdx = 0;

      if (speakerEl) {
        speakerEl.textContent = currentSpeaker;
        speakerEl.className = "";
        if (currentSpeakerKind === "radio") speakerEl.classList.add("sd-kind-radio");
        else if (currentSpeakerKind === "narration") speakerEl.classList.add("sd-kind-narration");
      }

      applyEffectiveSideToDom();

      if (!isGameVisible) {
        pendingNarrativeText = lastShownRawText;
        stopTyping();
        return;
      }

      pendingNarrativeText = null;
      setPanelVisible(true);
      startTypingCurrentPage();
    },
    hide() {
      stopTyping();
      userCollapsedPanel = true;
      setPanelVisible(false);
    },
    reopen() {
      if (!isGameVisible || !lastShownRawText) return;
      userCollapsedPanel = false;
      setPanelVisible(true);
      if (bodyEl && !isTyping) {
        bodyEl.textContent = currentPages[currentPageIdx] || "";
        bodyEl.scrollTop = bodyEl.scrollHeight;
        renderPageDots();
        updateActionButtonContent(true);
      }
    }
  };

  /* --------------------------------------------------------------------------
   * 9. ОКНО «НАСТРОЙКИ» (DARK LOFT, window.GameSettings)
   * ------------------------------------------------------------------------ */
  let settingsTopBtnEl = null;
  let settingsModalEl = null;
  let settingsModalOpen = false;
  let volSliderEl = null;
  let volValueEl = null;

  function positionSettingsTopBtn() {
    if (!settingsTopBtnEl) return;
    const menuBtn = document.getElementById("menu-top-btn");
    if (!menuBtn || !menuBtn.classList.contains("visible")) return;
    const leftPx = menuBtn.offsetLeft + menuBtn.offsetWidth + 8;
    if (leftPx > 40) {
      settingsTopBtnEl.style.left = `${leftPx}px`;
    }
  }

  function syncSettingsModalUI() {
    if (!settingsModalEl) return;
    settingsModalEl.querySelectorAll("[data-sd-setting]").forEach((btn) => {
      const key = btn.getAttribute("data-sd-setting");
      const val = btn.getAttribute("data-sd-value");
      let active = false;
      if (key === "side") active = settings.side === val;
      else if (key === "autoZoom") active = String(settings.autoZoom) === val;
      else if (key === "textSpeed") active = settings.textSpeed === val;
      else if (key === "barterHelpDefault") active = settings.barterHelpDefault === val;
      else if (key === "patrolSpeakerZoom") active = String(settings.patrolSpeakerZoom) === val;
      else if (key === "choiceCardHeight") active = String(settings.choiceCardHeight) === val;
      btn.classList.toggle("active", active);
    });
    if (volSliderEl) volSliderEl.value = String(settings.volume);
    if (volValueEl) volValueEl.textContent = `${settings.volume}%`;
  }

  function applySettingsChange(partial) {
    if (!partial || typeof partial !== "object") return;
    let sideChanged = false;
    let zoomChanged = false;
    let volChanged = false;
    let speedChanged = false;
    let choiceHeightChanged = false;

    if (partial.side === "left" || partial.side === "right") {
      if (settings.side !== partial.side) {
        settings.side = partial.side;
        sideChanged = true;
      }
    }
    if (typeof partial.autoZoom === "boolean") {
      if (settings.autoZoom !== partial.autoZoom) {
        settings.autoZoom = partial.autoZoom;
        zoomChanged = true;
      }
    }
    if (partial.textSpeed === "normal" || partial.textSpeed === "fast" || partial.textSpeed === "instant") {
      if (settings.textSpeed !== partial.textSpeed) {
        settings.textSpeed = partial.textSpeed;
        speedChanged = true;
      }
    }
    if (partial.barterHelpDefault === "collapsed" || partial.barterHelpDefault === "expanded") {
      settings.barterHelpDefault = partial.barterHelpDefault;
    }
    if (typeof partial.patrolSpeakerZoom === "boolean") {
      settings.patrolSpeakerZoom = partial.patrolSpeakerZoom;
      zoomChanged = true;
    }
    if (partial.choiceCardHeight !== undefined) {
      const h = Number(partial.choiceCardHeight);
      if (ALLOWED_CHOICE_CARD_HEIGHTS.includes(h) && settings.choiceCardHeight !== h) {
        settings.choiceCardHeight = h;
        choiceHeightChanged = true;
      }
    }
    if (typeof partial.volume === "number" && Number.isFinite(partial.volume)) {
      const v = clamp(Math.round(partial.volume), 0, 100);
      if (settings.volume !== v) {
        settings.volume = v;
        volChanged = true;
      }
    }

    saveSettings(settings);
    syncSettingsModalUI();

    if (sideChanged || zoomChanged) {
      applyEffectiveSideToDom();
      SceneCamera.reapply();
    }
    if (speedChanged && settings.textSpeed === "instant" && isTyping) {
      finishTypingCurrentPage();
    }
    if (choiceHeightChanged) {
      applyChoiceCardHeight();
    }
    if (volChanged) {
      syncAllAudioVolumes();
    }
  }

  const GameSettings = {
    STORAGE_KEY: SETTINGS_KEY,
    open() {
      if (!settingsModalEl) return;
      syncSettingsModalUI();
      settingsModalOpen = true;
      settingsModalEl.classList.add("visible");
    },
    close() {
      if (!settingsModalEl) return;
      settingsModalOpen = false;
      settingsModalEl.classList.remove("visible");
    },
    isOpen() {
      return settingsModalOpen;
    },
    get() {
      return { ...settings };
    },
    set(partial) {
      applySettingsChange(partial);
    },
    getVolumeMultiplier
  };

  /* --------------------------------------------------------------------------
   * 10. СБОРКА DOM, НАБЛЮДАТЕЛИ И ПЕРЕХВАТЧИКИ
   * ------------------------------------------------------------------------ */
  function buildCameraRig(stage) {
    let rig = document.getElementById("scene-camera-rig");
    const slotA = document.getElementById("slot-a");
    const slotB = document.getElementById("slot-b");
    const npcLayer = document.getElementById("npc-layer");
    const cabinetLayer = document.getElementById("cabinet-items-layer");

    if (!rig) {
      rig = document.createElement("div");
      rig.id = "scene-camera-rig";
      if (slotA && slotA.parentNode === stage) {
        stage.insertBefore(rig, slotA);
      } else {
        stage.insertBefore(rig, stage.firstChild);
      }
    }

    [slotA, slotB, npcLayer, cabinetLayer].forEach((node) => {
      if (node && node.parentNode !== rig) {
        rig.appendChild(node);
      }
    });

    cameraRigEl = rig;
  }

  function buildDialogDom(stage) {
    panelEl = document.createElement("div");
    panelEl.id = "sd-dialog-panel";
    panelEl.className = "sd-hidden";
    panelEl.innerHTML = `
      <div class="sd-panel-surface"></div>
      <div class="sd-panel-inner">
        <div id="sd-speaker">КВАРТИРА №22</div>
        <div id="sd-body"></div>
        <button type="button" id="sd-action-btn">
          <span class="sd-btn-texture" aria-hidden="true"></span>
          <span class="sd-btn-sheen" aria-hidden="true"></span>
          <span class="sd-btn-label">Закрыть</span>
          <span class="sd-btn-glyph" aria-hidden="true"></span>
        </button>
        <div id="sd-page-dots" aria-hidden="true"></div>
      </div>
    `;
    stage.appendChild(panelEl);

    speakerEl = panelEl.querySelector("#sd-speaker");
    bodyEl = panelEl.querySelector("#sd-body");
    actionBtnEl = panelEl.querySelector("#sd-action-btn");
    actionLabelEl = panelEl.querySelector(".sd-btn-label");
    actionGlyphEl = panelEl.querySelector(".sd-btn-glyph");
    pageDotsEl = panelEl.querySelector("#sd-page-dots");

    panelEl.addEventListener("click", (e) => {
      if (isTyping) {
        e.stopPropagation();
        finishTypingCurrentPage();
      }
    });

    actionBtnEl.addEventListener("click", (e) => {
      e.stopPropagation();
      if (isTyping) {
        finishTypingCurrentPage();
        return;
      }
      if (currentPageIdx < currentPages.length - 1) {
        currentPageIdx++;
        startTypingCurrentPage();
      } else {
        const doneCb = currentOnDone;
        currentOnDone = null;
        DialogUI.hide();
        if (doneCb) {
          try { doneCb(); } catch (err) {}
        }
      }
    });

    reopenTabEl = document.createElement("button");
    reopenTabEl.type = "button";
    reopenTabEl.id = "sd-reopen-tab";
    reopenTabEl.setAttribute("aria-label", "Показать текст");
    reopenTabEl.textContent = "◂";
    reopenTabEl.addEventListener("click", () => {
      DialogUI.reopen();
    });
    stage.appendChild(reopenTabEl);
  }

  function buildSettingsDom(stage) {
    settingsTopBtnEl = document.createElement("button");
    settingsTopBtnEl.type = "button";
    settingsTopBtnEl.id = "settings-top-btn";
    settingsTopBtnEl.title = "Настройки";
    settingsTopBtnEl.setAttribute("aria-label", "Настройки");
    settingsTopBtnEl.innerHTML = `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="3.2"></circle>
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 .92-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 .92 1.51h.08a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51.92H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51.92z"></path>
      </svg>
    `;
    settingsTopBtnEl.addEventListener("click", () => {
      if (document.body.classList.contains("is-walking")) return;
      GameSettings.open();
    });
    stage.appendChild(settingsTopBtnEl);

    settingsModalEl = document.createElement("div");
    settingsModalEl.id = "settings-modal";
    settingsModalEl.setAttribute("role", "dialog");
    settingsModalEl.setAttribute("aria-modal", "true");
    settingsModalEl.setAttribute("aria-label", "Настройки");
    settingsModalEl.innerHTML = `
      <div class="sd-settings-card">
        <div class="sd-settings-header">
          <div class="sd-settings-title">Настройки</div>
          <button type="button" class="sd-settings-close" aria-label="Закрыть">&times;</button>
        </div>
        <div class="sd-settings-body">
          <div class="sd-setting-row">
            <div class="sd-setting-label">Сторона текстового блока</div>
            <div class="sd-seg-group">
              <button type="button" class="sd-seg-btn" data-sd-setting="side" data-sd-value="right">Справа (как в Static Dread)</button>
              <button type="button" class="sd-seg-btn" data-sd-setting="side" data-sd-value="left">Слева</button>
            </div>
          </div>

          <div class="sd-setting-row">
            <div class="sd-setting-label">Автозум на соседа в двери</div>
            <div class="sd-seg-group">
              <button type="button" class="sd-seg-btn" data-sd-setting="autoZoom" data-sd-value="true">Включён</button>
              <button type="button" class="sd-seg-btn" data-sd-setting="autoZoom" data-sd-value="false">Выключен</button>
            </div>
          </div>

          <div class="sd-setting-row">
            <div class="sd-setting-label">Скорость печати текста</div>
            <div class="sd-seg-group">
              <button type="button" class="sd-seg-btn" data-sd-setting="textSpeed" data-sd-value="normal">Обычная</button>
              <button type="button" class="sd-seg-btn" data-sd-setting="textSpeed" data-sd-value="fast">Быстрая</button>
              <button type="button" class="sd-seg-btn" data-sd-setting="textSpeed" data-sd-value="instant">Сразу</button>
            </div>
          </div>

          <div class="sd-setting-row">
            <div class="sd-setting-label">Справка в бартере</div>
            <div class="sd-seg-group">
              <button type="button" class="sd-seg-btn" data-sd-setting="barterHelpDefault" data-sd-value="collapsed">Свёрнута</button>
              <button type="button" class="sd-seg-btn" data-sd-setting="barterHelpDefault" data-sd-value="expanded">Открыта</button>
            </div>
          </div>

          <div class="sd-setting-row">
            <div class="sd-setting-label">Камера с патрулём ГО</div>
            <div class="sd-seg-group">
              <button type="button" class="sd-seg-btn" data-sd-setting="patrolSpeakerZoom" data-sd-value="false">Без зума</button>
              <button type="button" class="sd-seg-btn" data-sd-setting="patrolSpeakerZoom" data-sd-value="true">Зум на говорящего</button>
            </div>
          </div>

          <div class="sd-setting-row">
            <div class="sd-setting-label">Высота карточек выбора</div>
            <div class="sd-seg-group">
              <button type="button" class="sd-seg-btn" data-sd-setting="choiceCardHeight" data-sd-value="145">Стандарт</button>
              <button type="button" class="sd-seg-btn" data-sd-setting="choiceCardHeight" data-sd-value="180">Выше</button>
              <button type="button" class="sd-seg-btn" data-sd-setting="choiceCardHeight" data-sd-value="215">Высоко</button>
              <button type="button" class="sd-seg-btn" data-sd-setting="choiceCardHeight" data-sd-value="250">Макс.</button>
            </div>
          </div>

          <div class="sd-setting-row">
            <div class="sd-setting-label-row">
              <span class="sd-setting-label">Общая громкость звуков</span>
              <span class="sd-setting-val" id="sd-vol-val">100%</span>
            </div>
            <input type="range" class="sd-volume-slider" id="sd-vol-slider" min="0" max="100" step="1" value="100" />
          </div>
        </div>
        <div class="sd-settings-footer">
          <button type="button" class="sd-settings-done">Готово</button>
        </div>
      </div>
    `;
    stage.appendChild(settingsModalEl);

    volSliderEl = settingsModalEl.querySelector("#sd-vol-slider");
    volValueEl = settingsModalEl.querySelector("#sd-vol-val");

    settingsModalEl.addEventListener("click", (e) => {
      if (e.target === settingsModalEl) GameSettings.close();
    });
    settingsModalEl.querySelector(".sd-settings-close").addEventListener("click", () => {
      GameSettings.close();
    });
    settingsModalEl.querySelector(".sd-settings-done").addEventListener("click", () => {
      GameSettings.close();
    });

    settingsModalEl.querySelectorAll("[data-sd-setting]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-sd-setting");
        const val = btn.getAttribute("data-sd-value");
        if (key === "side") applySettingsChange({ side: val });
        else if (key === "autoZoom") applySettingsChange({ autoZoom: val === "true" });
        else if (key === "textSpeed") applySettingsChange({ textSpeed: val });
        else if (key === "barterHelpDefault") applySettingsChange({ barterHelpDefault: val });
        else if (key === "patrolSpeakerZoom") applySettingsChange({ patrolSpeakerZoom: val === "true" });
        else if (key === "choiceCardHeight") applySettingsChange({ choiceCardHeight: Number(val) });
      });
    });

    volSliderEl.addEventListener("input", () => {
      applySettingsChange({ volume: Number(volSliderEl.value) });
    });

    syncSettingsModalUI();
  }

  function handleGameVisibilityChange() {
    const menuBtn = document.getElementById("menu-top-btn");
    const nowVisible = Boolean(menuBtn && menuBtn.classList.contains("visible"));

    if (nowVisible === isGameVisible) {
      if (nowVisible) positionSettingsTopBtn();
      return;
    }

    isGameVisible = nowVisible;

    if (settingsTopBtnEl) {
      settingsTopBtnEl.classList.toggle("visible", isGameVisible);
      if (isGameVisible) {
        positionSettingsTopBtn();
        requestAnimationFrame(positionSettingsTopBtn);
      }
    }

    if (!isGameVisible) {
      // Выход в Главное меню: скрыть панель/язычок/шестерёнку и остановить печать
      stopTyping();
      setPanelVisible(false);
      updateAnimPausedState();
      return;
    }

    // Вход или возврат в игру
    evaluateSceneCameraAndCabinet();

    if (pendingNarrativeText !== null) {
      const txt = pendingNarrativeText;
      pendingNarrativeText = null;
      hasShownInitialNarrative = true;
      DialogUI.show(txt);
    } else if (!hasShownInitialNarrative) {
      hasShownInitialNarrative = true;
      const narrEl = document.getElementById("narrative-text");
      const initText = narrEl ? narrEl.textContent.trim() : "";
      if (initText) DialogUI.show(initText);
    } else if (userCollapsedPanel) {
      setPanelVisible(false);
    } else if (lastShownRawText) {
      DialogUI.reopen();
    } else {
      setPanelVisible(false);
    }

    updateAnimPausedState();
  }

  function isMainMenuSettingsKeyboardReady() {
    const mainMenu = document.getElementById("main-menu");
    const introGate = document.getElementById("intro-play-gate");
    const preloader = document.getElementById("preloader-overlay");
    const settingsBtn = document.getElementById("menu-btn-settings");
    if (!mainMenu || !settingsBtn) return false;
    if (preloader && preloader.classList.contains("visible")) return false;

    const menuVisible = !mainMenu.classList.contains("hidden") && mainMenu.style.display !== "none";
    const gateHidden = !introGate || introGate.classList.contains("hidden") || introGate.style.display === "none";
    return menuVisible && gateHidden && settingsBtn.classList.contains("active");
  }

  function bindObserversAndInterceptors() {
    // 1. Наблюдатель за #narrative-text
    const narrativeEl = document.getElementById("narrative-text");
    if (narrativeEl) {
      const narrObserver = new MutationObserver(() => {
        const nextText = (narrativeEl.textContent || "").trim();
        if (!nextText) {
          DialogUI.clear();
          return;
        }
        DialogUI.show(nextText);
      });
      narrObserver.observe(narrativeEl, {
        childList: true,
        characterData: true,
        subtree: true
      });
    }

    // 2. Наблюдатель за #menu-top-btn (активная игра vs Главное меню)
    const menuTopBtn = document.getElementById("menu-top-btn");
    if (menuTopBtn) {
      const menuBtnObserver = new MutationObserver(handleGameVisibilityChange);
      menuBtnObserver.observe(menuTopBtn, {
        attributes: true,
        attributeFilter: ["class"]
      });
    }

    // 3. Лёгкие наблюдатели за сценами, NPC и шкафом
    const sceneObserver = new MutationObserver(() => {
      evaluateSceneCameraAndCabinet();
    });
    ["slot-a", "slot-b", "npc-layer", "cabinet-items-layer"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        sceneObserver.observe(el, {
          attributes: true,
          attributeFilter: ["class"]
        });
      }
    });
    // Наблюдение за прямой сменой backgroundImage на .layer-bg
    document.querySelectorAll("#slot-a .layer-bg, #slot-b .layer-bg").forEach((bgEl) => {
      sceneObserver.observe(bgEl, {
        attributes: true,
        attributeFilter: ["style"]
      });
    });

    // 3.5. Наблюдение за внешним переключением body.dialog-side-left (например, из peephole_factions.js)
    let lastBodyDialogSideLeft = document.body.classList.contains("dialog-side-left");
    const bodySideObserver = new MutationObserver(() => {
      const hasLeft = document.body.classList.contains("dialog-side-left");
      if (hasLeft !== lastBodyDialogSideLeft) {
        lastBodyDialogSideLeft = hasLeft;
        applyEffectiveSideToDom();
      }
    });
    bodySideObserver.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"]
    });

    // 4. Надёжный true-capture перехват клика по «Настройки» на родителе #main-menu
    const menuCaptureTarget = document.getElementById("main-menu") || document;
    menuCaptureTarget.addEventListener("click", (e) => {
      const hit = e.target && e.target.closest && e.target.closest("#menu-btn-settings");
      if (!hit) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      GameSettings.open();
    }, true);

    // 5. Capture-перехватчик клавиатуры для Главного меню и модалки Настроек
    const BLOCKED_MODAL_KEYS = new Set(["Enter", " ", "ArrowUp", "ArrowDown", "w", "W", "s", "S"]);
    window.addEventListener("keydown", (e) => {
      if (settingsModalOpen) {
        if (e.key === "Escape") {
          e.preventDefault();
          e.stopImmediatePropagation();
          GameSettings.close();
          return;
        }
        if (BLOCKED_MODAL_KEYS.has(e.key)) {
          e.preventDefault();
          e.stopImmediatePropagation();
        }
        return;
      }

      if ((e.key === "Enter" || e.key === " ") && isMainMenuSettingsKeyboardReady()) {
        e.preventDefault();
        e.stopImmediatePropagation();
        GameSettings.open();
      }
    }, true);

    window.addEventListener("resize", positionSettingsTopBtn, { passive: true });
  }

  /* --------------------------------------------------------------------------
   * 11. ЭКСПОРТ API И ИНИЦИАЛИЗАЦИЯ
   * ------------------------------------------------------------------------ */
  window.SceneCamera = SceneCamera;
  window.DialogUI = DialogUI;
  window.GameSettings = GameSettings;

  function init() {
    const stage = document.getElementById("stage-16x9");
    if (!stage) return;

    injectStyles();
    applyChoiceCardHeight();
    buildCameraRig(stage);
    buildDialogDom(stage);
    buildSettingsDom(stage);
    applyEffectiveSideToDom();
    bindObserversAndInterceptors();
    handleGameVisibilityChange();
    evaluateSceneCameraAndCabinet();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();