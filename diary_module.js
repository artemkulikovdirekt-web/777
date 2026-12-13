/* ============================================================================
 * KOLA PATHOGEN — diary_module.js (Этап 3)
 * Полностью автономный модуль 3D-блокнота (блокнот-v3.html):
 *   - Чистая изоляция через iframe + postMessage с выгрузкой в about:blank
 *   - Расширяемый реестр записей ENTRIES_REGISTRY и API window.DiaryModule
 *   - Кнопка #diary-btn в стиле #backpack-btn, бейдж непрочитанных и тост
 *   - Автоматические триггеры: щелчок выключателем (выключатель.jpg),
 *     синхронизация с Главным меню и автосброс при «Новой игре»
 * ========================================================================== */
(function () {
  "use strict";

  if (window.__KOLA_DIARY_MODULE_LOADED__) return;
  window.__KOLA_DIARY_MODULE_LOADED__ = true;

  /* --------------------------------------------------------------------------
   * 0. КОНСТАНТЫ И РЕЕСТР СЮЖЕТНЫХ ЗАПИСЕЙ (ПОД ЭТАП 5 — НАРРАТИВ)
   * ------------------------------------------------------------------------ */
  const NOTEBOOK_URL = encodeURI("блокнот-v3.html") + "?transparent=1";
  const INITIAL_ENTRY_ID = "nov29_arrival";
  const SWITCH_ENTRY_ID = "ev_switch";
  const SWITCH_BG_RE = /(?:^|\/)выключатель\.jpg$/i;
  const BEDROOM_BG_RE = /(?:^|\/)спальня\.jpg$/i;
  const LIGHT_CARD_RE = /включить\s+свет/i;

  const ENTRIES_REGISTRY = new Map();

  const DEFAULT_ENTRIES = [
    {
      id: "nov29_arrival",
      date: "Двадцать девятое ноября",
      text:
        "Добрался до полуострова с трудом. В это время полярная ночь тут в самом разгаре, также северное сияние почти не пропадает с неба — даже местных удивляет, что в этом году его видно так часто. " +
        "От Мурманска до посёлка меня довезли на снегоходе — дорогу наглухо перемело. " +
        "Коршунов заранее выбил мне служебную квартиру номер двадцать два по адресу Книповича, 13. " +
        "Самого его я ещё не застал — вахтёр сказал, что он на комбинате или у себя, в единственной на весь посёлок девятиэтажке, где селят специалистов. " +
        "Единственный, с кем успел перекинуться парой слов, — сосед из двадцатой квартиры. " +
        "Он смотрел на меня как на сумасшедшего: удивился, как я вообще прорвался из Ленинграда, если в посёлок уже больше недели не возят продукты. " +
        "Спросил в лоб: «Ты вообще понимаешь, куда попал? Что есть-то здесь будешь?» " +
        "Когда я обмолвился, что привёз с собой небольшой паёк на первые дни, у него аж глаза загорелись. Неужели тут и правда голодают? " +
        "Напоследок он бросил, что в посёлке в последнее время постоянно вырубают свет. Устал с дороги. Ложусь спать."
    },
    {
      id: "ev_switch",
      startOnNewPage: true,
      date: "Тридцатое ноября, ночь",
      text:
        "Проснулся от дикого холода и сухости во рту. Щёлкнул выключатель — глухо. Сосед из двадцатой не врал, электричества нет. В квартире хоть пар изо рта пускай. Надо хотя бы найти спички, накинуть что-то тёплое и понять, что происходит."
    }
  ];

  DEFAULT_ENTRIES.forEach((entry) => {
    ENTRIES_REGISTRY.set(entry.id, Object.assign({}, entry));
  });

  /* --------------------------------------------------------------------------
   * 1. СОСТОЯНИЕ ТЕКУЩЕЙ ИГРОВОЙ СЕССИИ
   * ------------------------------------------------------------------------ */
  let diaryUnlocked = false;
  let unlockedIds = [INITIAL_ENTRY_ID];
  const unreadIds = new Set();
  let isOpenState = false;

  let iframeReady = false;
  let openPayloadSent = false;
  let pendingOpenToLatest = false;
  let closeFallbackTimer = null;
  let onloadFallbackTimer = null;
  let toastHideTimer = null;
  let switchTriggerTimer = null;
  let switchTriggered = false;
  let prewarmTimer = null;
  let prewarmScheduled = false;

  let diaryBtnEl = null;
  let diaryBadgeEl = null;
  let diaryToastEl = null;
  let diaryModalWrapEl = null;
  let diaryIframeEl = null;

  /* --------------------------------------------------------------------------
   * 2. ЛЕНИВЫЙ ЗВУК КАРАНДАША / БУМАГИ (УЧИТЫВАЕТ GameSettings.getVolumeMultiplier)
   * ------------------------------------------------------------------------ */
  let audioCtx = null;

  function getVolumeMultiplier() {
    try {
      if (window.GameSettings && typeof window.GameSettings.getVolumeMultiplier === "function") {
        const v = Number(window.GameSettings.getVolumeMultiplier());
        if (Number.isFinite(v)) return Math.max(0, Math.min(1, v));
      }
    } catch (_) {}
    return 1;
  }

  function playNoteWriteSound() {
    const vol = getVolumeMultiplier();
    if (vol <= 0.001) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});

      const t0 = audioCtx.currentTime;
      const sr = audioCtx.sampleRate;

      // Два коротких мягких штриха графитового карандаша по бумаге
      const strokes = [
        { offset: 0.0, dur: 0.13, fStart: 1350, fEnd: 2100, amp: 0.11 },
        { offset: 0.16, dur: 0.15, fStart: 1500, fEnd: 1850, amp: 0.09 }
      ];

      strokes.forEach((st) => {
        const len = Math.max(1, Math.floor(sr * st.dur));
        const buf = audioCtx.createBuffer(1, len, sr);
        const ch = buf.getChannelData(0);
        for (let i = 0; i < len; i++) {
          const p = i / len;
          const env = Math.sin(p * Math.PI) * Math.pow(1 - p, 0.7);
          const grain = 0.65 + 0.35 * Math.sin(i * 0.17);
          ch[i] = (Math.random() * 2 - 1) * env * grain;
        }

        const src = audioCtx.createBufferSource();
        src.buffer = buf;

        const flt = audioCtx.createBiquadFilter();
        flt.type = "bandpass";
        flt.frequency.setValueAtTime(st.fStart, t0 + st.offset);
        flt.frequency.exponentialRampToValueAtTime(st.fEnd, t0 + st.offset + st.dur);
        flt.Q.value = 2.2;

        const isWebAudioScaledExternally = Boolean(
          typeof AudioNode !== "undefined" &&
          AudioNode.prototype &&
          AudioNode.prototype.connect &&
          AudioNode.prototype.connect.__sdConnectWrapped
        );
        const gain = audioCtx.createGain();
        gain.gain.setValueAtTime(isWebAudioScaledExternally ? st.amp : (st.amp * vol), t0 + st.offset);

        src.connect(flt);
        flt.connect(gain);
        gain.connect(audioCtx.destination);
        src.start(t0 + st.offset);
      });
    } catch (_) {}
  }

  /* --------------------------------------------------------------------------
   * 3. ИНЪЕКЦИЯ СТИЛЕЙ (<style id="diary-module-styles">)
   * ------------------------------------------------------------------------ */
  function injectStyles() {
    if (document.getElementById("diary-module-styles")) return;
    const style = document.createElement("style");
    style.id = "diary-module-styles";
    style.textContent = `
      /* Правые верхние кнопки HUD в ряд: fullscreen в углу, рюкзак и блокнот рядом (55x55) */
      #fullscreen-btn {
        top: 19px;
        right: 12px;
      }
      #backpack-btn {
        top: 10px;
        right: 58px;
      }

      /* Кнопка блокнота в HUD (1-в-1 в стиле #backpack-btn, рядом с рюкзаком) */
      #diary-btn {
        position: absolute;
        top: 10px;
        right: 122px;
        z-index: 18;
        width: 55px;
        height: 55px;
        background: #12100e;
        border: 1px solid rgba(168, 138, 98, 0.48);
        border-radius: 5px;
        padding: 7px;
        box-shadow: 0 3px 10px rgba(0, 0, 0, 0.85);
        cursor: pointer;
        touch-action: manipulation;
        display: none;
        align-items: center;
        justify-content: center;
        -webkit-tap-highlight-color: transparent;
        outline: none;
        transition: border-color 0.18s ease, background-color 0.18s ease, transform 0.16s ease, box-shadow 0.18s ease;
      }
      #diary-btn.visible {
        display: flex;
      }
      #diary-btn svg {
        width: 100%;
        height: 100%;
        display: block;
      }
      #diary-btn:active {
        transform: scale(0.95);
      }
      @media (hover: hover) and (pointer: fine) {
        #diary-btn:hover {
          border-color: #c9a368;
          background: #1b1714;
          transform: translateY(-1px);
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.92), 0 0 10px rgba(201, 163, 104, 0.18);
        }
      }

      #diary-btn.diary-first-reveal {
        animation: diaryBtnReveal 0.72s cubic-bezier(0.22, 1.15, 0.36, 1) both;
      }
      @keyframes diaryBtnReveal {
        0% {
          opacity: 0;
          transform: scale(0.76);
          border-color: #2dd4bf;
          box-shadow: 0 0 0 0 rgba(45, 212, 191, 0.65), 0 3px 10px rgba(0, 0, 0, 0.85);
        }
        55% {
          opacity: 1;
          transform: scale(1.06);
          border-color: #2dd4bf;
          box-shadow: 0 0 18px 2px rgba(45, 212, 191, 0.48), 0 3px 10px rgba(0, 0, 0, 0.85);
        }
        100% {
          opacity: 1;
          transform: scale(1);
          border-color: rgba(168, 138, 98, 0.48);
          box-shadow: 0 3px 10px rgba(0, 0, 0, 0.85);
        }
      }

      /* Бейдж непрочитанных записей */
      #diary-badge {
        position: absolute;
        bottom: -5px;
        right: -5px;
        min-width: 18px;
        height: 18px;
        padding: 0 4px;
        background: #0d2b2a;
        color: #5eead4;
        font: bold 10.5px/16px 'Georgia', serif;
        text-align: center;
        border: 1px solid #2dd4bf;
        border-radius: 3px;
        box-shadow: 0 0 8px rgba(45, 212, 191, 0.45);
        display: none;
        pointer-events: none;
      }
      #diary-badge.has-unread {
        display: block;
        animation: diaryBadgePulse 2.4s ease-in-out infinite;
      }
      @keyframes diaryBadgePulse {
        0%, 100% {
          box-shadow: 0 0 6px rgba(45, 212, 191, 0.36);
          transform: scale(1);
        }
        50% {
          box-shadow: 0 0 12px rgba(45, 212, 191, 0.78);
          transform: scale(1.07);
        }
      }

      /* Скрытие игрового HUD при открытом прозрачном блокноте */
      body.diary-open #fullscreen-btn,
      body.diary-open #top-event-box,
      body.diary-open #bottom-hud,
      body.diary-open #neighbor-choice-overlay,
      body.diary-open #scene-back-btn,
      body.diary-open #menu-top-btn,
      body.diary-open #settings-top-btn,
      body.diary-open #backpack-btn,
      body.diary-open #diary-btn,
      body.diary-open #diary-toast,
      body.diary-open #sd-dialog-panel,
      body.diary-open #sd-reopen-tab {
        opacity: 0 !important;
        pointer-events: none !important;
      }

      /* Уведомление «Новая запись в блокноте» */
      #diary-toast {
        position: absolute;
        top: 14px;
        left: 50%;
        right: auto;
        z-index: 27;
        pointer-events: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 9px;
        padding: 8px 13px 8px 11px;
        background: #0d1215;
        border: 1px solid rgba(45, 212, 191, 0.52);
        border-radius: 5px;
        box-shadow: 0 8px 22px rgba(0, 0, 0, 0.88), inset 0 1px 0 rgba(153, 246, 228, 0.12);
        color: #dff5f1;
        font: 12.5px/1.2 'Georgia', serif;
        letter-spacing: 0.25px;
        opacity: 0;
        visibility: hidden;
        transform: translate3d(-50%, -8px, 0);
        transition: opacity 0.28s ease, transform 0.28s ease, visibility 0.28s ease, border-color 0.18s ease, background-color 0.18s ease;
      }
      #diary-toast.visible {
        opacity: 1;
        visibility: visible;
        pointer-events: auto;
        transform: translate3d(-50%, 0, 0);
      }
      #diary-toast svg {
        width: 16px;
        height: 16px;
        flex-shrink: 0;
      }
      @media (hover: hover) and (pointer: fine) {
        #diary-toast:hover {
          border-color: #2dd4bf;
          background: #111b20;
        }
      }

      /* Модальная обёртка для iframe блокнота */
      #diary-modal-wrap {
        position: absolute;
        inset: 0;
        z-index: 48;
        display: block;
        visibility: hidden;
        opacity: 0;
        pointer-events: none;
        background: rgba(2, 4, 6, 0.22);
        transition: opacity 0.2s ease, visibility 0.2s ease;
      }
      #diary-modal-wrap.visible {
        visibility: visible;
        opacity: 1;
        pointer-events: auto;
      }
      #diary-iframe {
        width: 100%;
        height: 100%;
        border: none;
        background: transparent;
        display: block;
      }
    `;
    document.head.appendChild(style);
  }

  /* --------------------------------------------------------------------------
   * 4. СОЗДАНИЕ DOM-ЭЛЕМЕНТОВ ВНУТРИ #stage-16x9
   * ------------------------------------------------------------------------ */
  function createUiElements() {
    const stage = document.getElementById("stage-16x9");
    if (!stage) return false;

    if (!document.getElementById("diary-btn")) {
      diaryBtnEl = document.createElement("button");
      diaryBtnEl.id = "diary-btn";
      diaryBtnEl.type = "button";
      diaryBtnEl.title = "Блокнот";
      diaryBtnEl.setAttribute("aria-label", "Блокнот");
      diaryBtnEl.innerHTML = `
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <rect x="6" y="4" width="19" height="24" rx="2" fill="#26201a" stroke="#b89f7d" stroke-width="1.7"/>
          <line x1="10.5" y1="4.5" x2="10.5" y2="27.5" stroke="#b89f7d" stroke-width="1.3" opacity="0.8"/>
          <line x1="13.5" y1="10.5" x2="21.5" y2="10.5" stroke="#b89f7d" stroke-width="1.3" stroke-linecap="round" opacity="0.85"/>
          <line x1="13.5" y1="14.5" x2="21.5" y2="14.5" stroke="#b89f7d" stroke-width="1.3" stroke-linecap="round" opacity="0.72"/>
          <line x1="13.5" y1="18.5" x2="19.5" y2="18.5" stroke="#b89f7d" stroke-width="1.3" stroke-linecap="round" opacity="0.62"/>
          <path d="M19 4 L19 10 L21 8.4 L23 10 L23 4" fill="#b89f7d" opacity="0.9"/>
        </svg>
        <span id="diary-badge" aria-hidden="true"></span>
      `;
      diaryBadgeEl = diaryBtnEl.querySelector("#diary-badge");
      diaryBtnEl.addEventListener("click", () => {
        if (!canOpenDiaryNow()) return;
        openDiary(unreadIds.size > 0);
      });
      stage.appendChild(diaryBtnEl);
    } else {
      diaryBtnEl = document.getElementById("diary-btn");
      diaryBadgeEl = document.getElementById("diary-badge");
    }

    if (!document.getElementById("diary-toast")) {
      diaryToastEl = document.createElement("div");
      diaryToastEl.id = "diary-toast";
      diaryToastEl.setAttribute("role", "status");
      diaryToastEl.setAttribute("aria-live", "polite");
      diaryToastEl.innerHTML = `
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="3" width="15" height="18" rx="1.8" fill="none" stroke="#2dd4bf" stroke-width="1.7"/>
          <line x1="8" y1="3.5" x2="8" y2="20.5" stroke="#2dd4bf" stroke-width="1.2" opacity="0.75"/>
          <line x1="11" y1="8.5" x2="16" y2="8.5" stroke="#99f6e4" stroke-width="1.3" stroke-linecap="round"/>
          <line x1="11" y1="12" x2="16" y2="12" stroke="#99f6e4" stroke-width="1.3" stroke-linecap="round"/>
        </svg>
        <span>Новая запись в блокноте</span>
      `;
      diaryToastEl.addEventListener("click", () => {
        hideToast();
        if (!canOpenDiaryNow()) return;
        openDiary(true);
      });
      stage.appendChild(diaryToastEl);
    } else {
      diaryToastEl = document.getElementById("diary-toast");
    }

    if (!document.getElementById("diary-modal-wrap")) {
      diaryModalWrapEl = document.createElement("div");
      diaryModalWrapEl.id = "diary-modal-wrap";
      diaryModalWrapEl.setAttribute("role", "dialog");
      diaryModalWrapEl.setAttribute("aria-modal", "true");
      diaryModalWrapEl.setAttribute("aria-label", "Блокнот");

      diaryIframeEl = document.createElement("iframe");
      diaryIframeEl.id = "diary-iframe";
      diaryIframeEl.src = "about:blank";
      diaryIframeEl.setAttribute("allowtransparency", "true");
      diaryIframeEl.addEventListener("load", onIframeLoad);

      diaryModalWrapEl.appendChild(diaryIframeEl);
      stage.appendChild(diaryModalWrapEl);
    } else {
      diaryModalWrapEl = document.getElementById("diary-modal-wrap");
      diaryIframeEl = document.getElementById("diary-iframe");
    }

    return true;
  }

  /* --------------------------------------------------------------------------
   * 5. ВСПОМОГАТЕЛЬНЫЕ ПРОВЕРКИ И ОБНОВЛЕНИЕ HUD
   * ------------------------------------------------------------------------ */
  function isGameActive() {
    const menuTopBtn = document.getElementById("menu-top-btn");
    return Boolean(menuTopBtn && menuTopBtn.classList.contains("visible"));
  }

  function hasBlockingOverlayOpen() {
    const blockingIds = [
      "inventory-screen",
      "loot-center-modal",
      "brochure-modal",
      "ochko-modal-wrap",
      "settings-modal"
    ];
    for (let i = 0; i < blockingIds.length; i++) {
      const el = document.getElementById(blockingIds[i]);
      if (el && el.classList.contains("visible")) return true;
    }
    return false;
  }

  function canOpenDiaryNow() {
    if (isOpenState) return false;
    if (!isGameActive()) return false;
    if (document.body && document.body.classList.contains("is-walking")) return false;
    if (hasBlockingOverlayOpen()) return false;
    return true;
  }

  function updateBadge() {
    if (!diaryBadgeEl) return;
    if (unreadIds.size > 0) {
      diaryBadgeEl.textContent = String(unreadIds.size);
      diaryBadgeEl.classList.add("has-unread");
    } else {
      diaryBadgeEl.textContent = "";
      diaryBadgeEl.classList.remove("has-unread");
    }
  }

  function syncDiaryButtonVisibility(withFirstRevealAnim) {
    if (!diaryBtnEl) return;
    const shouldShow = diaryUnlocked && isGameActive();
    const wasVisible = diaryBtnEl.classList.contains("visible");
    diaryBtnEl.classList.toggle("visible", shouldShow);

    if (shouldShow && withFirstRevealAnim && !wasVisible) {
      diaryBtnEl.classList.remove("diary-first-reveal");
      void diaryBtnEl.offsetWidth;
      diaryBtnEl.classList.add("diary-first-reveal");
    } else if (!shouldShow) {
      diaryBtnEl.classList.remove("diary-first-reveal");
    }
    if (shouldShow) {
      scheduleBackgroundPrewarm();
    }
    updateBadge();
  }

  function showToast() {
    if (!diaryToastEl || !isGameActive()) return;
    if (toastHideTimer) {
      clearTimeout(toastHideTimer);
      toastHideTimer = null;
    }
    diaryToastEl.classList.add("visible");
    toastHideTimer = setTimeout(() => {
      hideToast();
    }, 4200);
  }

  function hideToast() {
    if (toastHideTimer) {
      clearTimeout(toastHideTimer);
      toastHideTimer = null;
    }
    if (diaryToastEl) {
      diaryToastEl.classList.remove("visible");
    }
  }

  function getUnlockedEntries() {
    const out = [];
    for (let i = 0; i < unlockedIds.length; i++) {
      const entry = ENTRIES_REGISTRY.get(unlockedIds[i]);
      if (entry) out.push(Object.assign({}, entry));
    }
    return out;
  }

  /* --------------------------------------------------------------------------
   * 6. ОТКРЫТИЕ, ЗАКРЫТИЕ И ОБМЕН СООБЩЕНИЯМИ С IFRAME (postMessage)
   * ------------------------------------------------------------------------ */
  function isIframeBlank() {
    if (!diaryIframeEl) return false;
    const attrSrc = diaryIframeEl.getAttribute("src") || "";
    return !attrSrc || attrSrc === "about:blank" || diaryIframeEl.src === "about:blank";
  }

  function isIframeOnNotebookUrl() {
    if (!diaryIframeEl) return false;
    const attrSrc = diaryIframeEl.getAttribute("src") || "";
    const propSrc = diaryIframeEl.src || "";
    return attrSrc === NOTEBOOK_URL || (propSrc !== "" && propSrc !== "about:blank" && propSrc.endsWith(NOTEBOOK_URL));
  }

  function scheduleBackgroundPrewarm() {
    if (prewarmScheduled || prewarmTimer || isOpenState || !diaryIframeEl) return;
    if (!isGameActive()) return;
    if (!isIframeBlank()) {
      prewarmScheduled = true;
      return;
    }
    prewarmTimer = setTimeout(() => {
      prewarmTimer = null;
      if (!isGameActive() || isOpenState || !diaryIframeEl) return;
      if (isIframeBlank()) {
        prewarmScheduled = true;
        diaryIframeEl.src = NOTEBOOK_URL;
      }
    }, 1500);
  }

  function sendOpenPayloadToIframe() {
    if (!isOpenState || openPayloadSent || !diaryIframeEl || !diaryIframeEl.contentWindow) return;
    openPayloadSent = true;
    try {
      diaryIframeEl.contentWindow.postMessage({
        type: "NOTEBOOK_SET_ENTRIES",
        entries: getUnlockedEntries()
      }, "*");
    } catch (_) {}
    try {
      diaryIframeEl.focus();
    } catch (_) {}
  }

  function onIframeLoad() {
    if (!diaryIframeEl || !isIframeOnNotebookUrl()) return;

    if (onloadFallbackTimer) clearTimeout(onloadFallbackTimer);
    onloadFallbackTimer = setTimeout(() => {
      onloadFallbackTimer = null;
      if (!isIframeOnNotebookUrl()) return;
      iframeReady = true;
      if (isOpenState && !openPayloadSent) {
        sendOpenPayloadToIframe();
      }
    }, 260);
  }

  function finalizeClose() {
    if (closeFallbackTimer) {
      clearTimeout(closeFallbackTimer);
      closeFallbackTimer = null;
    }
    if (onloadFallbackTimer) {
      clearTimeout(onloadFallbackTimer);
      onloadFallbackTimer = null;
    }
    isOpenState = false;
    openPayloadSent = false;
    pendingOpenToLatest = false;

    if (document.body) {
      document.body.classList.remove("diary-open");
    }
    if (diaryModalWrapEl) {
      diaryModalWrapEl.classList.remove("visible");
    }
  }

  function openDiary(openToLatest) {
    if (isOpenState) return;
    if (!diaryModalWrapEl || !diaryIframeEl) {
      if (!createUiElements()) return;
    }

    if (prewarmTimer) {
      clearTimeout(prewarmTimer);
      prewarmTimer = null;
    }
    prewarmScheduled = true;

    if (closeFallbackTimer) {
      clearTimeout(closeFallbackTimer);
      closeFallbackTimer = null;
    }

    const hasUnread = unreadIds.size > 0;
    pendingOpenToLatest = openToLatest !== undefined ? Boolean(openToLatest) : hasUnread;

    hideToast();
    unreadIds.clear();
    updateBadge();

    isOpenState = true;
    openPayloadSent = false;

    if (document.body) {
      document.body.classList.add("diary-open");
    }
    diaryModalWrapEl.classList.add("visible");

    if (isIframeOnNotebookUrl() && iframeReady) {
      if (onloadFallbackTimer) {
        clearTimeout(onloadFallbackTimer);
        onloadFallbackTimer = null;
      }
      sendOpenPayloadToIframe();
      return;
    }

    if (!isIframeOnNotebookUrl()) {
      if (onloadFallbackTimer) {
        clearTimeout(onloadFallbackTimer);
        onloadFallbackTimer = null;
      }
      iframeReady = false;
      diaryIframeEl.src = NOTEBOOK_URL;
    }
  }

  function closeDiary() {
    if (!isOpenState) return;
    if (!iframeReady || !diaryIframeEl || !diaryIframeEl.contentWindow) {
      finalizeClose();
      return;
    }

    let closedDirect = false;
    try {
      const cw = diaryIframeEl.contentWindow;
      if (cw.KolaNotebook && typeof cw.KolaNotebook.close === "function") {
        cw.KolaNotebook.close();
        closedDirect = true;
      }
    } catch (_) {}

    if (!closedDirect) {
      try {
        diaryIframeEl.contentWindow.postMessage({ type: "NOTEBOOK_CLOSE" }, "*");
      } catch (_) {
        finalizeClose();
        return;
      }
    }

    if (closeFallbackTimer) clearTimeout(closeFallbackTimer);
    closeFallbackTimer = setTimeout(() => {
      finalizeClose();
    }, 1100);
  }

  window.addEventListener("message", (e) => {
    if (!diaryIframeEl || !diaryIframeEl.contentWindow || e.source !== diaryIframeEl.contentWindow) {
      return;
    }
    const data = e.data;
    if (!data || typeof data !== "object") return;

    if (data.type === "NOTEBOOK_READY") {
      if (!isIframeOnNotebookUrl()) return;
      iframeReady = true;
      if (onloadFallbackTimer) {
        clearTimeout(onloadFallbackTimer);
        onloadFallbackTimer = null;
      }
      if (isOpenState) {
        sendOpenPayloadToIframe();
      }
    } else if (data.type === "NOTEBOOK_CLOSED") {
      finalizeClose();
    }
  });

  // Перехват клавиш в capture-фазе пока блокнот открыт
  window.addEventListener("keydown", (e) => {
    if (!isOpenState) return;
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      closeDiary();
      return;
    }
    if (
      e.key === "Enter" ||
      e.key === " " ||
      e.key === "ArrowLeft" ||
      e.key === "ArrowRight" ||
      e.key === "ArrowUp" ||
      e.key === "ArrowDown"
    ) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

  /* --------------------------------------------------------------------------
   * 7. УПРАВЛЕНИЕ ЗАПИСЯМИ И СБРОСОМ
   * ------------------------------------------------------------------------ */
  function unlockEntry(entryId, opts) {
    const options = opts && typeof opts === "object" ? opts : {};
    const wasUnlockedBefore = diaryUnlocked;
    const existsInRegistry = Boolean(entryId && ENTRIES_REGISTRY.has(entryId));
    const isNewEntry = existsInRegistry && !unlockedIds.includes(entryId);

    diaryUnlocked = true;

    if (isNewEntry) {
      unlockedIds.push(entryId);
      if (!options.markRead) {
        unreadIds.add(entryId);
      }
    }

    syncDiaryButtonVisibility(!wasUnlockedBefore);

    if (isNewEntry) {
      if (!options.noToast) showToast();
      if (!options.silent) playNoteWriteSound();

      if (isOpenState && iframeReady && diaryIframeEl && diaryIframeEl.contentWindow) {
        try {
          diaryIframeEl.contentWindow.postMessage({
            type: "NOTEBOOK_SET_ENTRIES",
            entries: getUnlockedEntries()
          }, "*");
        } catch (_) {}
      }
    }
    return isNewEntry;
  }

  function addEntry(entryObj, opts) {
    if (!entryObj || typeof entryObj !== "object") return false;
    const id = entryObj.id ? String(entryObj.id) : `entry_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const normalized = {
      id,
      date: entryObj.date || "",
      text: entryObj.text !== undefined ? String(entryObj.text) : "",
      startOnNewPage: Boolean(entryObj.startOnNewPage)
    };
    ENTRIES_REGISTRY.set(id, normalized);
    return unlockEntry(id, opts);
  }

  function registerEntries(entriesArr) {
    if (!Array.isArray(entriesArr)) return 0;
    let count = 0;
    entriesArr.forEach((item) => {
      if (!item || typeof item !== "object" || !item.id) return;
      const id = String(item.id);
      ENTRIES_REGISTRY.set(id, {
        id,
        date: item.date || "",
        text: item.text !== undefined ? String(item.text) : "",
        startOnNewPage: Boolean(item.startOnNewPage)
      });
      count++;
    });
    return count;
  }

  function resetDiary() {
    if (switchTriggerTimer) {
      clearTimeout(switchTriggerTimer);
      switchTriggerTimer = null;
    }
    if (prewarmTimer) {
      clearTimeout(prewarmTimer);
      prewarmTimer = null;
    }
    prewarmScheduled = false;
    hideToast();
    finalizeClose();

    iframeReady = false;
    if (diaryIframeEl) {
      diaryIframeEl.src = "about:blank";
    }

    diaryUnlocked = false;
    switchTriggered = false;
    unlockedIds = [INITIAL_ENTRY_ID];
    unreadIds.clear();

    syncDiaryButtonVisibility(false);
    updateBadge();
  }

  /* --------------------------------------------------------------------------
   * 8. АВТОМАТИЧЕСКИЕ ТРИГГЕРЫ (ВЫКЛЮЧАТЕЛЬ, МЕНЮ, НОВАЯ ИГРА)
   * ------------------------------------------------------------------------ */
  function extractDecodedBgPath(el) {
    if (!el || !el.style || !el.style.backgroundImage) return "";
    const m = el.style.backgroundImage.match(/url\(\s*["']?([^"')]+)["']?\s*\)/i);
    if (!m || !m[1]) return "";
    let raw = m[1].split("?")[0].split("#")[0];
    try {
      raw = decodeURIComponent(raw);
    } catch (_) {
      try {
        raw = decodeURI(raw);
      } catch (__) {}
    }
    return raw;
  }

  function getCurrentSceneBgPath() {
    const slotA = document.getElementById("slot-a");
    const slotB = document.getElementById("slot-b");
    let curSlot = null;
    if (slotA && slotA.classList.contains("current")) curSlot = slotA;
    else if (slotB && slotB.classList.contains("current")) curSlot = slotB;
    if (!curSlot) return "";
    const layerBg = curSlot.querySelector(".layer-bg");
    return extractDecodedBgPath(layerBg);
  }

  function evaluateSceneTriggers() {
    if (!isGameActive()) return;
    if (switchTriggerTimer || switchTriggered) return;
    const bgPath = getCurrentSceneBgPath();
    if (!bgPath) return;

    if (SWITCH_BG_RE.test(bgPath)) {
      switchTriggerTimer = setTimeout(() => {
        switchTriggerTimer = null;
        if (!isGameActive()) return;
        switchTriggered = true;
        unlockEntry(SWITCH_ENTRY_ID);
      }, 450);
    }
  }

  function checkBedroomNewRunReset() {
    if (!diaryUnlocked && !switchTriggered && !switchTriggerTimer) return;
    const bgPath = getCurrentSceneBgPath();
    if (!BEDROOM_BG_RE.test(bgPath)) return;

    const leftCards = document.getElementById("left-action-cards");
    if (!leftCards) return;
    const captions = leftCards.querySelectorAll(".choice-caption");
    for (let i = 0; i < captions.length; i++) {
      if (LIGHT_CARD_RE.test(captions[i].textContent || "")) {
        resetDiary();
        return;
      }
    }
  }

  function attachObservers() {
    // 1) Сцены (#slot-a, #slot-b и их .layer-bg)
    const slotIds = ["slot-a", "slot-b"];
    slotIds.forEach((id) => {
      const slot = document.getElementById(id);
      if (!slot) return;
      const slotObserver = new MutationObserver(() => {
        evaluateSceneTriggers();
      });
      slotObserver.observe(slot, { attributes: true, attributeFilter: ["class"] });

      const layerBg = slot.querySelector(".layer-bg");
      if (layerBg) {
        const bgObserver = new MutationObserver(() => {
          evaluateSceneTriggers();
        });
        bgObserver.observe(layerBg, { attributes: true, attributeFilter: ["style"] });
      }
    });

    // 2) Кнопка Главного меню (#menu-top-btn)
    const menuTopBtn = document.getElementById("menu-top-btn");
    if (menuTopBtn) {
      const menuObserver = new MutationObserver(() => {
        if (isGameActive()) {
          syncDiaryButtonVisibility(false);
          evaluateSceneTriggers();
          scheduleBackgroundPrewarm();
        } else {
          if (switchTriggerTimer) {
            clearTimeout(switchTriggerTimer);
            switchTriggerTimer = null;
          }
          hideToast();
          if (isOpenState) finalizeClose();
          syncDiaryButtonVisibility(false);
        }
      });
      menuObserver.observe(menuTopBtn, { attributes: true, attributeFilter: ["class"] });
    }

    // 3) Кнопка «Новая игра» (#menu-btn-new) — capture-фаза, БЕЗ preventDefault / stopPropagation
    const menuNewBtn = document.getElementById("menu-btn-new");
    if (menuNewBtn) {
      menuNewBtn.addEventListener("click", () => {
        resetDiary();
      }, true);
    }

    // 4) Резервный детектор новой игры по карточке «Включить свет» на стартовой сцене спальни
    const leftCards = document.getElementById("left-action-cards");
    if (leftCards) {
      const leftObserver = new MutationObserver(() => {
        checkBedroomNewRunReset();
      });
      leftObserver.observe(leftCards, { childList: true });
    }
  }

  /* --------------------------------------------------------------------------
   * 9. ПУБЛИЧНЫЙ API И ИНИЦИАЛИЗАЦИЯ
   * ------------------------------------------------------------------------ */
  window.DiaryModule = {
    open: openDiary,
    close: closeDiary,
    isOpen: () => Boolean(isOpenState),
    unlock: unlockEntry,
    addEntry,
    registerEntries,
    reset: resetDiary,
    getUnlockedIds: () => unlockedIds.slice()
  };

  function init() {
    injectStyles();
    createUiElements();
    attachObservers();
    syncDiaryButtonVisibility(false);
    evaluateSceneTriggers();
    if (isGameActive()) scheduleBackgroundPrewarm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();