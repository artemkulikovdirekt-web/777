/* ============================================================================
 * KOLA PATHOGEN — cards_3d.js (Этап 2, v2 — полная переработка)
 * Полностью автономный модуль тонких реалистичных 3D-карт:
 *   - 100% надёжные клики и тапы (без preserve-3d на плоских контейнерах,
 *     z >= 0 в покое, pointer-events: none на обёртках, мост ::after снизу)
 *   - Тонкий 2px-срез картона/лака (6 граней: лицо, рубашка, 4 торца 2px)
 *   - Усиленный 3D-поворот (±36° / ±26°) на ПК и полноценный touch-поворот
 *     на телефонах ({ passive: true }, без конфликта с bindDeckTouchNavigation)
 *   - 4 пресета размера (Компакт / Стандарт / Крупный / Макс) с автовыбором
 *   - 4 художественных стиля (Пергамент Inscryption / Чёрный глянец / Архив ГО / Иней)
 *   - Встроенные переключатели размера и стиля прямо в #settings-modal
 * ========================================================================== */
(function () {
  "use strict";

  if (window.__KOLA_CARDS_3D_LOADED__) return;
  window.__KOLA_CARDS_3D_LOADED__ = true;

  /* --------------------------------------------------------------------------
   * 0. КОНФИГУРАЦИЯ КОНТЕЙНЕРОВ, РАЗМЕРОВ И СТИЛЕЙ
   * ------------------------------------------------------------------------ */
  const STORAGE_KEY = "kola_cards_settings_v1";

  const VALID_SIZES = ["compact", "standard", "large", "xlarge"];
  const VALID_THEMES = ["inscryption", "gloss", "soviet", "obsidian"];

  const SIZE_OPTIONS = [
    { value: "compact", label: "Компакт" },
    { value: "standard", label: "Стандарт" },
    { value: "large", label: "Крупный" },
    { value: "xlarge", label: "Макс" }
  ];

  const THEME_OPTIONS = [
    { value: "inscryption", label: "Пергамент" },
    { value: "gloss", label: "Чёрный глянец" },
    { value: "soviet", label: "Архив ГО" },
    { value: "obsidian", label: "Иней" }
  ];

  const CONTAINER_META = {
    "left-action-cards": { type: "action", label: "ДЕЙСТВИЕ", isDeck: true, priorityLabel: "ВАЖНО", restRx: 10 },
    "right-move-cards": { type: "move", label: "ПУТЬ", isDeck: true, priorityLabel: "ВАЖНО", restRx: 10 },
    "neighbor-choice-overlay": { type: "dialog", label: "ВЫБОР", isDeck: false, priorityLabel: "ВАЖНО", restRx: 6 },
    "loot-cards-row": { type: "loot", label: "НАХОДКА", isDeck: false, priorityLabel: "НАХОДКА", restRx: 4 },
    "inventory-grid": { type: "item", label: "ПРЕДМЕТ", isDeck: false, priorityLabel: "ПРЕДМЕТ", restRx: 4 }
  };

  const CONTAINER_IDS = Object.keys(CONTAINER_META);

  const canHoverFine = Boolean(
    window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );
  const isCoarseTouch = Boolean(
    (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) ||
    (navigator.maxTouchPoints > 0 && !canHoverFine)
  );

  function clamp(v, min, max) {
    return v < min ? min : (v > max ? max : v);
  }

  /* --------------------------------------------------------------------------
   * 1. НАСТРОЙКИ РАЗМЕРА И СТИЛЯ КАРТОЧЕК (localStorage)
   * ------------------------------------------------------------------------ */
  function getDefaultSettings() {
    return {
      size: isCoarseTouch ? "large" : "standard",
      theme: "gloss"
    };
  }

  function loadSettings() {
    const def = getDefaultSettings();
    try {
      const raw = window.localStorage && window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      const parsed = JSON.parse(raw);
      return {
        size: VALID_SIZES.includes(parsed.size) ? parsed.size : def.size,
        theme: VALID_THEMES.includes(parsed.theme) ? parsed.theme : def.theme
      };
    } catch (_) {
      return def;
    }
  }

  function saveSettings(cfg) {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
          size: cfg.size,
          theme: cfg.theme
        }));
      }
    } catch (_) {
      // Игнорируем ограничения приватного режима браузера
    }
  }

  const cardSettings = loadSettings();

  function applySettingsClasses() {
    if (!document.body) return;
    VALID_SIZES.forEach((s) => document.body.classList.remove(`c3d-size-${s}`));
    VALID_THEMES.forEach((t) => document.body.classList.remove(`c3d-theme-${t}`));
    document.body.classList.add(`c3d-size-${cardSettings.size}`);
    document.body.classList.add(`c3d-theme-${cardSettings.theme}`);
  }

  function syncSettingsButtons() {
    const modal = document.getElementById("settings-modal");
    if (!modal) return;
    modal.querySelectorAll("[data-c3d-setting='size']").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-c3d-value") === cardSettings.size);
    });
    modal.querySelectorAll("[data-c3d-setting='theme']").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-c3d-value") === cardSettings.theme);
    });
  }

  function setCardSize(size) {
    if (!VALID_SIZES.includes(size)) return cardSettings.size;
    cardSettings.size = size;
    applySettingsClasses();
    saveSettings(cardSettings);
    syncSettingsButtons();
    refreshAll();
    return cardSettings.size;
  }

  function setCardTheme(theme) {
    if (!VALID_THEMES.includes(theme)) return cardSettings.theme;
    cardSettings.theme = theme;
    applySettingsClasses();
    saveSettings(cardSettings);
    syncSettingsButtons();
    refreshAll();
    return cardSettings.theme;
  }

  /* --------------------------------------------------------------------------
   * 2. ИНЪЕКЦИЯ СТИЛЕЙ (<style id="cards-3d-styles">)
   * ------------------------------------------------------------------------ */
  function injectStyles() {
    if (document.getElementById("cards-3d-styles")) return;
    const style = document.createElement("style");
    style.id = "cards-3d-styles";
    style.textContent = `
      /* ======================================================================
       * A. СТРАХОВКА ОКНА НАСТРОЕК ПОД ДОПОЛНИТЕЛЬНЫЕ СТРОКИ
       * ==================================================================== */
      .sd-settings-body {
        max-height: 510px;
        overflow-y: auto;
      }
      .c3d-settings-seg .sd-seg-btn {
        padding: 8px 6px;
        font-size: 11.5px;
        white-space: nowrap;
      }

      /* ======================================================================
       * B. ПЛОСКИЕ КОНТЕЙНЕРЫ: ТОЛЬКО PERSPECTIVE, НИКАКОГО PRESERVE-3D!
       *    pointer-events: none на обёртках, pointer-events: auto на картах.
       * ==================================================================== */
      .deck-cards {
        perspective: 640px;
        perspective-origin: 50% 82%;
        transform-style: flat;
        pointer-events: none;
        min-height: 186px;
        padding: 0 8px 4px 8px;
      }
      #neighbor-choice-overlay {
        perspective: 680px;
        perspective-origin: 50% 72%;
        transform-style: flat;
        gap: 24px;
      }
      #loot-cards-row {
        perspective: 720px;
        transform-style: flat;
        pointer-events: none;
        gap: 22px;
      }
      #inventory-grid {
        transform-style: flat;
        gap: 22px;
      }
      .inv-item-wrap {
        perspective: 720px;
        transform-style: flat;
        pointer-events: none;
      }
      .inv-sub-btn {
        pointer-events: auto;
      }

      /* Стрелки прокрутки колод */
      .scroll-arrow {
        width: 26px;
        height: 124px;
        background: linear-gradient(180deg, #1b1815 0%, #0b0a09 52%, #151210 100%);
        border: 1px solid rgba(175, 146, 102, 0.42);
        border-radius: 5px;
        color: #eadcc4;
        box-shadow: inset 0 1px 0 rgba(255, 240, 210, 0.16), 0 6px 14px rgba(0, 0, 0, 0.88);
        transition: border-color 0.16s ease, transform 0.14s ease, background 0.16s ease, color 0.16s ease, box-shadow 0.16s ease;
      }
      @media (hover: hover) and (pointer: fine) {
        .scroll-arrow:hover:not(:disabled) {
          border-color: #d4a65a;
          color: #fff3da;
          background: linear-gradient(180deg, #272018 0%, #100d0a 55%, #1c1610 100%);
          box-shadow: inset 0 1px 0 rgba(255, 232, 185, 0.25), 0 0 12px rgba(212, 166, 90, 0.32), 0 6px 14px rgba(0, 0, 0, 0.9);
          transform: scale(1.05);
        }
      }

      /* ======================================================================
       * C. РАЗМЕРЫ КАРТОЧЕК (4 ПРЕСЕТА ЧЕРЕЗ CSS-ПЕРЕМЕННЫЕ НА BODY)
       * ==================================================================== */
      body.c3d-size-compact {
        --c3d-deck-w: 114px;
        --c3d-deck-h: 162px;
        --c3d-deck-overlap: -12px;
        --c3d-deck-min-h: 166px;
        --c3d-dialog-w: 126px;
        --c3d-dialog-h: 178px;
        --c3d-loot-w: 130px;
        --c3d-loot-h: 184px;
        --c3d-inv-w: 118px;
        --c3d-inv-h: 168px;
        --c3d-lift-scale: 1.18;
        --c3d-face-pad: 6px 6px 5px 6px;
        --c3d-title-fs: 11px;
        --c3d-title-fs-lg: 12px;
        --c3d-footer-fs: 7px;
      }

      body.c3d-size-standard {
        --c3d-deck-w: 128px;
        --c3d-deck-h: 182px;
        --c3d-deck-overlap: -14px;
        --c3d-deck-min-h: 186px;
        --c3d-dialog-w: 140px;
        --c3d-dialog-h: 198px;
        --c3d-loot-w: 142px;
        --c3d-loot-h: 200px;
        --c3d-inv-w: 128px;
        --c3d-inv-h: 182px;
        --c3d-lift-scale: 1.18;
        --c3d-face-pad: 7px 7px 5px 7px;
        --c3d-title-fs: 12px;
        --c3d-title-fs-lg: 13px;
        --c3d-footer-fs: 7.5px;
      }

      body.c3d-size-large {
        --c3d-deck-w: 144px;
        --c3d-deck-h: 204px;
        --c3d-deck-overlap: -18px;
        --c3d-deck-min-h: 208px;
        --c3d-dialog-w: 154px;
        --c3d-dialog-h: 218px;
        --c3d-loot-w: 152px;
        --c3d-loot-h: 214px;
        --c3d-inv-w: 138px;
        --c3d-inv-h: 196px;
        --c3d-lift-scale: 1.14;
        --c3d-face-pad: 8px 8px 6px 8px;
        --c3d-title-fs: 13px;
        --c3d-title-fs-lg: 14px;
        --c3d-footer-fs: 8px;
      }

      body.c3d-size-xlarge {
        --c3d-deck-w: 162px;
        --c3d-deck-h: 228px;
        --c3d-deck-overlap: -22px;
        --c3d-deck-min-h: 232px;
        --c3d-dialog-w: 168px;
        --c3d-dialog-h: 236px;
        --c3d-loot-w: 160px;
        --c3d-loot-h: 224px;
        --c3d-inv-w: 146px;
        --c3d-inv-h: 206px;
        --c3d-lift-scale: 1.14;
        --c3d-face-pad: 9px 9px 7px 9px;
        --c3d-title-fs: 14px;
        --c3d-title-fs-lg: 15px;
        --c3d-footer-fs: 8.5px;
      }

      .deck-cards {
        min-height: var(--c3d-deck-min-h, 186px);
      }

      /* ======================================================================
       * D. БАЗОВАЯ 3D-КАРТА (ТОЛЩИНА СТРОГО 2px, Z >= 0 В ПОКОЕ)
       * ==================================================================== */
      .choice-card.c3d-card {
        --card-t: 2px;
        --card-half-t: 1px;
        --tilt-rx: 0deg;
        --tilt-ry: 0deg;
        --glare-x: 50%;
        --glare-y: 24%;
        --sheen-pos: 28%;
        --shadow-x: 0px;
        --shadow-y: 0px;
        position: relative;
        flex-shrink: 0;
        width: var(--c3d-deck-w, 128px);
        height: var(--c3d-deck-h, 182px);
        background: transparent;
        border: none;
        padding: 0;
        pointer-events: auto;
        transform-style: preserve-3d;
        transform-origin: center bottom;
        transition: transform 0.24s cubic-bezier(0.22, 1.2, 0.36, 1), opacity 0.22s ease;
      }

      .deck-cards .choice-card.c3d-card {
        width: var(--c3d-deck-w, 128px);
        height: var(--c3d-deck-h, 182px);
      }
      .deck-cards .choice-card.c3d-card:not(:first-child) {
        margin-left: var(--c3d-deck-overlap, -14px);
      }
      #neighbor-choice-overlay .choice-card.c3d-card {
        width: var(--c3d-dialog-w, 140px);
        height: var(--c3d-dialog-h, 198px);
      }
      #loot-cards-row .choice-card.c3d-card {
        width: var(--c3d-loot-w, 142px);
        height: var(--c3d-loot-h, 200px);
      }
      #inventory-grid .choice-card.c3d-card {
        width: var(--c3d-inv-w, 128px);
        height: var(--c3d-inv-h, 182px);
      }

      /* Анимации с точными именами из index.html */
      .choice-card.c3d-card.deal-anim {
        perspective: none;
        transform-style: preserve-3d;
        will-change: transform, opacity;
        animation: cardDeal 0.56s cubic-bezier(0.2, 1.18, 0.32, 1) backwards;
        animation-delay: var(--deal-delay, 0ms);
      }
      .choice-card.c3d-card.activating {
        z-index: 45;
        pointer-events: none;
        will-change: transform, opacity;
        animation: cardActivateFan 0.38s cubic-bezier(0.22, 1, 0.36, 1) forwards !important;
      }
      .choice-card.c3d-card.card-recovering {
        will-change: transform, opacity;
        animation: cardRecover 0.24s cubic-bezier(0.22, 1, 0.36, 1) both;
      }
      .choice-card.c3d-card.c3d-tilting,
      .choice-card.c3d-card.c3d-tilting .c3d-body {
        will-change: transform;
      }

      /* Позы покоя (СТРОГО z >= 0: 0px..12px) */
      .deck-cards .choice-card.c3d-card:not(.activating) {
        transform:
          translate3d(0, var(--c3d-y, 0px), var(--c3d-z, 0px))
          rotateX(var(--c3d-rx, 10deg))
          rotateY(var(--c3d-ry, 0deg))
          rotateZ(var(--c3d-rot, 0deg));
      }
      .deck-cards .choice-card.c3d-card.priority-card:not(.activating) {
        z-index: 6;
        transform:
          translate3d(0, calc(var(--c3d-y, 0px) - 8px), calc(var(--c3d-z, 0px) + 6px))
          rotateX(7deg)
          rotateY(var(--c3d-ry, 0deg))
          rotateZ(var(--c3d-rot, 0deg));
      }

      #neighbor-choice-overlay .choice-card.c3d-card:not(.activating) {
        transform: translate3d(0, 0px, 0px) rotateX(6deg);
      }
      #neighbor-choice-overlay .choice-card.c3d-card.priority-card:not(.activating) {
        z-index: 6;
        transform: translate3d(0, -8px, 10px) rotateX(4deg);
      }

      #loot-cards-row .choice-card.c3d-card:not(.activating),
      #inventory-grid .choice-card.c3d-card:not(.activating) {
        transform: translate3d(0, 0px, 0px) rotateX(4deg);
      }

      /* Поднятие к камере (фокус на таче и hover на ПК: z = +48..+58px) */
      .deck-cards .choice-card.c3d-card.card-focused:not(:disabled):not(.activating),
      .deck-cards .choice-card.c3d-card.priority-card.card-focused:not(:disabled):not(.activating),
      #neighbor-choice-overlay .choice-card.c3d-card.card-focused:not(:disabled):not(.activating),
      #neighbor-choice-overlay .choice-card.c3d-card.priority-card.card-focused:not(:disabled):not(.activating) {
        transform: translate3d(0, -34px, 58px) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(var(--c3d-lift-scale, 1.18));
        z-index: 40;
      }

      #loot-cards-row .choice-card.c3d-card.card-focused:not(:disabled):not(.activating),
      #inventory-grid .choice-card.c3d-card.card-focused:not(:disabled):not(.activating) {
        transform: translate3d(0, -14px, 48px) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(1.10);
        z-index: 40;
      }

      /* Расступание соседей в колоде при фокусе */
      .deck-cards .choice-card.c3d-card.card-focused:not(:disabled):not(.activating) + .choice-card.c3d-card:not(.activating) {
        transform:
          translate3d(14px, var(--c3d-y, 0px), var(--c3d-z, 0px))
          rotateX(var(--c3d-rx, 10deg))
          rotateY(calc(var(--c3d-ry, 0deg) - 6deg))
          rotateZ(calc(var(--c3d-rot, 0deg) + 2deg));
      }
      .deck-cards .choice-card.c3d-card.card-focused:not(:disabled):not(.activating) + .choice-card.c3d-card.priority-card:not(.activating) {
        transform:
          translate3d(14px, calc(var(--c3d-y, 0px) - 8px), calc(var(--c3d-z, 0px) + 6px))
          rotateX(7deg)
          rotateY(calc(var(--c3d-ry, 0deg) - 6deg))
          rotateZ(calc(var(--c3d-rot, 0deg) + 2deg));
      }
      .deck-cards .choice-card.c3d-card:not(.activating):has(+ .choice-card.c3d-card.card-focused:not(:disabled):not(.activating)) {
        transform:
          translate3d(-14px, var(--c3d-y, 0px), var(--c3d-z, 0px))
          rotateX(var(--c3d-rx, 10deg))
          rotateY(calc(var(--c3d-ry, 0deg) + 6deg))
          rotateZ(calc(var(--c3d-rot, 0deg) - 2deg));
      }
      .deck-cards .choice-card.c3d-card.priority-card:not(.activating):has(+ .choice-card.c3d-card.card-focused:not(:disabled):not(.activating)) {
        transform:
          translate3d(-14px, calc(var(--c3d-y, 0px) - 8px), calc(var(--c3d-z, 0px) + 6px))
          rotateX(7deg)
          rotateY(calc(var(--c3d-ry, 0deg) + 6deg))
          rotateZ(calc(var(--c3d-rot, 0deg) - 2deg));
      }

      @media (hover: hover) and (pointer: fine) {
        .deck-cards .choice-card.c3d-card:hover:not(:disabled):not(.activating),
        .deck-cards .choice-card.c3d-card.priority-card:hover:not(:disabled):not(.activating),
        #neighbor-choice-overlay .choice-card.c3d-card:hover:not(:disabled):not(.activating),
        #neighbor-choice-overlay .choice-card.c3d-card.priority-card:hover:not(:disabled):not(.activating) {
          transform: translate3d(0, -34px, 58px) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(var(--c3d-lift-scale, 1.18));
          z-index: 40;
        }
        #loot-cards-row .choice-card.c3d-card:hover:not(:disabled):not(.activating),
        #inventory-grid .choice-card.c3d-card:hover:not(:disabled):not(.activating) {
          transform: translate3d(0, -14px, 48px) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(1.10);
          z-index: 40;
        }

        /* Хитбокс-мост СТРОГО снизу под поднятой картой (НЕ накрывает карту и кнопки .inv-sub-btn) */
        .deck-cards .choice-card.c3d-card:hover:not(:disabled):not(.activating)::after,
        #neighbor-choice-overlay .choice-card.c3d-card:hover:not(:disabled):not(.activating)::after {
          content: "";
          position: absolute;
          top: 100%;
          left: -4px;
          right: -4px;
          height: 38px;
        }
        #loot-cards-row .choice-card.c3d-card:hover:not(:disabled):not(.activating)::after,
        #inventory-grid .choice-card.c3d-card:hover:not(:disabled):not(.activating)::after {
          content: "";
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          height: 14px;
        }

        .deck-cards .choice-card.c3d-card:hover:not(:disabled):not(.activating) + .choice-card.c3d-card:not(.activating) {
          transform:
            translate3d(14px, var(--c3d-y, 0px), var(--c3d-z, 0px))
            rotateX(var(--c3d-rx, 10deg))
            rotateY(calc(var(--c3d-ry, 0deg) - 6deg))
            rotateZ(calc(var(--c3d-rot, 0deg) + 2deg));
        }
        .deck-cards .choice-card.c3d-card:hover:not(:disabled):not(.activating) + .choice-card.c3d-card.priority-card:not(.activating) {
          transform:
            translate3d(14px, calc(var(--c3d-y, 0px) - 8px), calc(var(--c3d-z, 0px) + 6px))
            rotateX(7deg)
            rotateY(calc(var(--c3d-ry, 0deg) - 6deg))
            rotateZ(calc(var(--c3d-rot, 0deg) + 2deg));
        }
        .deck-cards .choice-card.c3d-card:not(.activating):has(+ .choice-card.c3d-card:hover:not(:disabled):not(.activating)) {
          transform:
            translate3d(-14px, var(--c3d-y, 0px), var(--c3d-z, 0px))
            rotateX(var(--c3d-rx, 10deg))
            rotateY(calc(var(--c3d-ry, 0deg) + 6deg))
            rotateZ(calc(var(--c3d-rot, 0deg) - 2deg));
        }
        .deck-cards .choice-card.c3d-card.priority-card:not(.activating):has(+ .choice-card.c3d-card:hover:not(:disabled):not(.activating)) {
          transform:
            translate3d(-14px, calc(var(--c3d-y, 0px) - 8px), calc(var(--c3d-z, 0px) + 6px))
            rotateX(7deg)
            rotateY(calc(var(--c3d-ry, 0deg) + 6deg))
            rotateZ(calc(var(--c3d-rot, 0deg) - 2deg));
        }
      }

      /* ======================================================================
       * E. ПАДАЮЩАЯ 3D-ТЕНЬ (РЕАГИРУЕТ НА НАКЛОН --shadow-x / --shadow-y)
       * ==================================================================== */
      .c3d-cast-shadow {
        position: absolute;
        inset: 5px 6px 0 6px;
        border-radius: 6px;
        pointer-events: none;
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
        background: radial-gradient(
          ellipse at 50% 50%,
          rgba(0, 0, 0, 0.74) 0%,
          rgba(0, 0, 0, 0.38) 58%,
          rgba(0, 0, 0, 0) 100%
        );
        transform: translate3d(var(--shadow-x, 0px), calc(10px + var(--shadow-y, 0px)), -14px) scale(0.96);
        opacity: 0.82;
        transition: transform 0.22s cubic-bezier(0.22, 1.2, 0.36, 1), opacity 0.22s ease;
      }
      .choice-card.c3d-card.c3d-tilting .c3d-cast-shadow {
        transition: opacity 0.2s ease;
      }
      .choice-card.c3d-card.card-focused:not(:disabled):not(.activating) .c3d-cast-shadow {
        transform: translate3d(var(--shadow-x, 0px), calc(26px + var(--shadow-y, 0px)), -28px) scale(1.12);
        opacity: 0.92;
      }
      @media (hover: hover) and (pointer: fine) {
        .choice-card.c3d-card:hover:not(:disabled):not(.activating) .c3d-cast-shadow {
          transform: translate3d(var(--shadow-x, 0px), calc(26px + var(--shadow-y, 0px)), -28px) scale(1.12);
          opacity: 0.92;
        }
      }

      /* ======================================================================
       * F. 6-ГРАННОЕ ТЕЛО КАРТЫ (ТОЛЩИНА 2px, ВРАЩЕНИЕ ВОКРУГ ЦЕНТРА)
       * ==================================================================== */
      .c3d-body {
        position: relative;
        width: 100%;
        height: 100%;
        transform-style: preserve-3d;
        transform-origin: center center;
        transform: rotateX(var(--tilt-rx, 0deg)) rotateY(var(--tilt-ry, 0deg));
      }

      /* Плавное 3D-дыхание сфокусированной карты на таче (когда палец отпущен) */
      .choice-card.c3d-card.card-focused:not(.c3d-tilting):not(.activating):not(:disabled) .c3d-body {
        animation: c3dTouchSway 3.2s ease-in-out infinite;
      }
      @keyframes c3dTouchSway {
        0%, 100% { transform: rotateX(4deg) rotateY(-9deg); }
        25% { transform: rotateX(-3deg) rotateY(4deg); }
        50% { transform: rotateX(-4deg) rotateY(9deg); }
        75% { transform: rotateX(3deg) rotateY(-4deg); }
      }

      /* 4 тонких среза картона/края толщиной ровно 2px */
      .c3d-edge {
        position: absolute;
        pointer-events: none;
        backface-visibility: visible;
      }
      .c3d-edge-left {
        left: 0;
        top: 3px;
        bottom: 3px;
        width: 2px;
        transform-origin: left center;
        transform: translateZ(-1px) rotateY(-90deg);
      }
      .c3d-edge-right {
        right: 0;
        top: 3px;
        bottom: 3px;
        width: 2px;
        transform-origin: right center;
        transform: translateZ(-1px) rotateY(90deg);
      }
      .c3d-edge-top {
        top: 0;
        left: 3px;
        right: 3px;
        height: 2px;
        transform-origin: center top;
        transform: translateZ(-1px) rotateX(90deg);
      }
      .c3d-edge-bottom {
        bottom: 0;
        left: 3px;
        right: 3px;
        height: 2px;
        transform-origin: center bottom;
        transform: translateZ(-1px) rotateX(-90deg);
      }

      /* ======================================================================
       * G. БАЗОВАЯ КОМПОЗИЦИЯ ЛИЦЕВОЙ ГРАНИ (НАСТОЛЬНАЯ КАРТА, БЕЗ ВЕБ-СЛОПА)
       *    1) Заголовок сверху + тонкий разделитель
       *    2) Крупный квадратный 1:1 арт в центре
       *    3) Тонкая гравированная подпись-метка внизу
       * ==================================================================== */
      .c3d-face-front {
        position: absolute;
        inset: 0;
        overflow: hidden;
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
        transform: translateZ(1px);
        padding: var(--c3d-face-pad, 7px 7px 5px 7px);
        display: flex;
        flex-direction: column;
        align-items: stretch;
        justify-content: space-between;
        gap: 3px;
      }
      .c3d-face-front > * {
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
      }

      /* Внутренняя художественная рамка */
      .c3d-frame-deco {
        position: absolute;
        inset: 3px;
        pointer-events: none;
        z-index: 1;
      }

      /* 1) Верхняя полоса заголовка (как на референсе Inscryption) */
      .c3d-title-band {
        position: relative;
        z-index: 2;
        flex: 0 0 auto;
        min-height: 30px;
        padding: 2px 4px 4px 4px;
        display: flex;
        align-items: center;
        justify-content: center;
        text-align: center;
      }
      .c3d-title-band .choice-caption {
        margin: 0;
        min-height: 0;
        font-family: 'Segoe UI', 'Trebuchet MS', 'Helvetica Neue', Arial, sans-serif;
        font-size: var(--c3d-title-fs, 12px);
        line-height: 1.18;
        font-weight: 600;
        letter-spacing: 0.25px;
        -webkit-font-smoothing: antialiased;
        text-rendering: optimizeLegibility;
        text-align: center;
        word-break: break-word;
      }
      #neighbor-choice-overlay .c3d-title-band .choice-caption,
      #loot-cards-row .c3d-title-band .choice-caption {
        font-size: var(--c3d-title-fs-lg, 13px);
      }

      /* 2) Окно под 2D-иллюстрацию (СТРОГО квадратное 1:1) */
      .c3d-art-frame {
        position: relative;
        z-index: 2;
        width: 82%;
        margin: auto;
        aspect-ratio: 1 / 1;
        overflow: hidden;
        flex: 0 0 auto;
      }
      .c3d-art-frame .card-icon-frame {
        position: relative;
        z-index: 1;
        width: 100%;
        height: 100%;
        border-radius: 0;
        background-color: #0e0c0a;
        transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .choice-card.c3d-card.card-focused:not(:disabled):not(.activating) .c3d-art-frame .card-icon-frame {
        transform: scale(1.05);
      }
      @media (hover: hover) and (pointer: fine) {
        .choice-card.c3d-card:hover:not(:disabled):not(.activating) .c3d-art-frame .card-icon-frame {
          transform: scale(1.05);
        }
      }
      .c3d-art-vignette {
        position: absolute;
        inset: 0;
        z-index: 2;
        pointer-events: none;
      }

      /* 3) Нижняя тонкая гравированная подпись-метка */
      .c3d-footer-mark {
        position: relative;
        z-index: 2;
        flex: 0 0 auto;
        height: 13px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: var(--c3d-footer-fs, 7.5px);
        font-weight: 700;
        letter-spacing: 1.1px;
        text-transform: uppercase;
        line-height: 1;
        white-space: nowrap;
        opacity: 0.86;
      }

      /* Динамический световой блик поверхности */
      .c3d-gloss-sheen {
        pointer-events: none;
        position: absolute;
        inset: 0;
        z-index: 5;
      }

      /* Подсветка фокуса/наведения */
      .c3d-rim-light {
        pointer-events: none;
        position: absolute;
        inset: 0;
        z-index: 6;
        opacity: 0;
        transition: opacity 0.18s ease;
      }
      .choice-card.c3d-card.card-focused:not(:disabled):not(.activating) .c3d-rim-light {
        opacity: 1;
      }
      @media (hover: hover) and (pointer: fine) {
        .choice-card.c3d-card:hover:not(:disabled):not(.activating) .c3d-rim-light {
          opacity: 1;
        }
      }

      /* Рубашка карты (видна при 3D-перевороте cardDeal) */
      .c3d-face-back {
        position: absolute;
        inset: 0;
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
        pointer-events: none;
        transform: translateZ(-1px) rotateY(180deg);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .c3d-back-emblem {
        width: 44px;
        height: 44px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 20px;
      }

      /* ======================================================================
       * СТИЛЬ 1 (ПО УМОЛЧАНИЮ): ПЕРГАМЕНТ (INSCRYPTION)
       * ==================================================================== */
      body.c3d-theme-inscryption .c3d-face-front,
      body.c3d-theme-inscryption .c3d-face-back,
      body.c3d-theme-inscryption .c3d-gloss-sheen,
      body.c3d-theme-inscryption .c3d-rim-light {
        border-radius: 3px;
      }
      body.c3d-theme-inscryption .c3d-face-front {
        background:
          radial-gradient(ellipse at 18% 14%, rgba(255, 224, 165, 0.24) 0%, transparent 46%),
          radial-gradient(ellipse at 82% 84%, rgba(56, 28, 8, 0.34) 0%, transparent 50%),
          repeating-linear-gradient(
            90deg,
            rgba(45, 24, 8, 0.03) 0px,
            rgba(45, 24, 8, 0.03) 1px,
            transparent 1px,
            transparent 4px
          ),
          repeating-linear-gradient(
            0deg,
            rgba(255, 232, 182, 0.04) 0px,
            rgba(255, 232, 182, 0.04) 1px,
            transparent 1px,
            transparent 5px
          ),
          radial-gradient(ellipse at 50% 45%, #d19b4c 0%, #bd8235 58%, #985e20 100%);
        box-shadow:
          inset 0 0 0 1.5px #1a1008,
          inset 0 0 14px rgba(34, 16, 4, 0.56),
          inset 0 1px 0 rgba(255, 226, 170, 0.35);
      }
      body.c3d-theme-inscryption .c3d-frame-deco {
        inset: 4px;
        border: 1.5px solid rgba(22, 13, 6, 0.86);
        box-shadow: inset 0 0 0 1px rgba(240, 198, 128, 0.18);
      }
      body.c3d-theme-inscryption .c3d-title-band {
        border-bottom: 1.5px solid rgba(22, 13, 6, 0.84);
      }
      body.c3d-theme-inscryption .c3d-title-band .choice-caption {
        font-family: 'Georgia', 'Times New Roman', serif;
        color: #140c06;
        text-transform: uppercase;
        letter-spacing: 0.45px;
        text-shadow: 0 1px 0 rgba(255, 222, 165, 0.32);
      }
      body.c3d-theme-inscryption .c3d-art-frame {
        border: 2px solid #190f07;
        border-radius: 2px;
        box-shadow:
          inset 0 0 0 1px rgba(215, 165, 92, 0.28),
          0 1px 0 rgba(255, 222, 165, 0.24);
      }
      body.c3d-theme-inscryption .c3d-art-vignette {
        box-shadow:
          inset 0 0 12px rgba(26, 13, 4, 0.62),
          inset 0 0 2px rgba(0, 0, 0, 0.85);
        background: radial-gradient(circle at 50% 50%, rgba(214, 152, 68, 0.04) 45%, rgba(44, 22, 6, 0.28) 100%);
      }
      body.c3d-theme-inscryption .c3d-footer-mark {
        font-family: 'Georgia', serif;
        color: rgba(24, 14, 6, 0.84);
        border-top: 1px solid rgba(22, 13, 6, 0.36);
        padding-top: 2px;
      }
      body.c3d-theme-inscryption .c3d-gloss-sheen {
        background:
          radial-gradient(
            circle at var(--glare-x, 50%) var(--glare-y, 24%),
            rgba(255, 236, 195, 0.22) 0%,
            rgba(255, 220, 158, 0.06) 32%,
            rgba(255, 220, 158, 0) 64%
          ),
          linear-gradient(
            116deg,
            rgba(255, 235, 190, 0) calc(var(--sheen-pos, 28%) - 20%),
            rgba(255, 235, 190, 0.11) var(--sheen-pos, 28%),
            rgba(255, 235, 190, 0) calc(var(--sheen-pos, 28%) + 20%)
          );
      }
      body.c3d-theme-inscryption .c3d-rim-light {
        box-shadow:
          inset 0 0 0 1.5px rgba(255, 218, 145, 0.72),
          0 0 14px rgba(215, 148, 56, 0.34);
      }
      /* Тонкий 2px срез слоистого картона */
      body.c3d-theme-inscryption .c3d-edge-left,
      body.c3d-theme-inscryption .c3d-edge-right {
        background: linear-gradient(90deg, #4a3016 0%, #7a5228 50%, #2b1a0a 100%);
      }
      body.c3d-theme-inscryption .c3d-edge-top,
      body.c3d-theme-inscryption .c3d-edge-bottom {
        background: linear-gradient(180deg, #4a3016 0%, #7a5228 50%, #2b1a0a 100%);
      }
      /* Приоритетная карта в Inscryption (тлеющий янтарно-медный/кровавый штамп) */
      body.c3d-theme-inscryption .choice-card.c3d-card.priority-card .c3d-face-front {
        background:
          radial-gradient(ellipse at 50% 42%, #dfa652 0%, #c67d2d 56%, #8e4818 100%);
        box-shadow:
          inset 0 0 0 1.5px #2b0f05,
          inset 0 0 16px rgba(120, 32, 8, 0.52);
      }
      body.c3d-theme-inscryption .choice-card.c3d-card.priority-card .c3d-frame-deco {
        border-color: #6f1d0b;
        box-shadow: inset 0 0 0 1px rgba(255, 198, 108, 0.35);
      }
      body.c3d-theme-inscryption .choice-card.c3d-card.priority-card .c3d-footer-mark {
        color: #5e1306;
        border-top-color: rgba(111, 29, 11, 0.55);
      }
      body.c3d-theme-inscryption .choice-card.c3d-card.priority-card .c3d-rim-light {
        opacity: 0.45;
        box-shadow:
          inset 0 0 0 1.5px rgba(245, 158, 66, 0.85),
          0 0 14px rgba(196, 86, 26, 0.42);
      }
      /* Рубашка Inscryption */
      body.c3d-theme-inscryption .c3d-face-back {
        background:
          repeating-linear-gradient(
            45deg,
            rgba(0, 0, 0, 0.14) 0px,
            rgba(0, 0, 0, 0.14) 2px,
            transparent 2px,
            transparent 6px
          ),
          radial-gradient(circle at 50% 50%, #4d3219 0%, #2b1a0c 68%, #180e06 100%);
        border: 1.5px solid #120903;
        box-shadow:
          inset 0 0 0 5px #1e1208,
          inset 0 0 0 6px rgba(196, 142, 72, 0.45);
      }
      body.c3d-theme-inscryption .c3d-back-emblem {
        border: 1.5px solid rgba(204, 152, 82, 0.55);
        border-radius: 50%;
        color: rgba(218, 168, 96, 0.8);
        background: rgba(18, 10, 4, 0.55);
      }

      /* ======================================================================
       * СТИЛЬ 2: ЧЁРНЫЙ ГЛЯНЕЦ (РОЯЛЬНЫЙ ЛАК + ЗОЛОТАЯ ГРАВИРОВКА)
       * ==================================================================== */
      body.c3d-theme-gloss .c3d-face-front,
      body.c3d-theme-gloss .c3d-face-back,
      body.c3d-theme-gloss .c3d-gloss-sheen,
      body.c3d-theme-gloss .c3d-rim-light {
        border-radius: 5px;
      }
      body.c3d-theme-gloss .c3d-face-front {
        background: linear-gradient(156deg, #1b1f26 0%, #090b0e 38%, #030405 74%, #11151b 100%);
        box-shadow:
          inset 0 1px 0 rgba(255, 255, 255, 0.24),
          inset 0 -1px 0 rgba(0, 0, 0, 0.94),
          inset 0 0 0 1px rgba(212, 178, 120, 0.45);
      }
      body.c3d-theme-gloss .c3d-frame-deco {
        inset: 4px;
        border-radius: 3px;
        border: 1px solid rgba(212, 178, 120, 0.32);
      }
      body.c3d-theme-gloss .c3d-title-band {
        border-bottom: 1px solid rgba(212, 178, 120, 0.34);
      }
      body.c3d-theme-gloss .c3d-title-band .choice-caption {
        font-family: 'Segoe UI', 'Trebuchet MS', 'Helvetica Neue', Arial, sans-serif;
        color: #f3ead8;
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.95);
      }
      body.c3d-theme-gloss .c3d-art-frame {
        border: 1px solid rgba(212, 178, 120, 0.44);
        border-radius: 3px;
        box-shadow: inset 0 3px 10px rgba(0, 0, 0, 0.9);
      }
      body.c3d-theme-gloss .c3d-art-vignette {
        box-shadow: inset 0 0 14px rgba(0, 0, 0, 0.78);
      }
      body.c3d-theme-gloss .c3d-footer-mark {
        font-family: 'Georgia', serif;
        color: rgba(212, 178, 120, 0.78);
      }
      body.c3d-theme-gloss .c3d-gloss-sheen {
        background:
          radial-gradient(
            circle at var(--glare-x, 50%) var(--glare-y, 24%),
            rgba(255, 255, 255, 0.34) 0%,
            rgba(255, 255, 255, 0.11) 24%,
            rgba(255, 255, 255, 0) 58%
          ),
          linear-gradient(
            118deg,
            rgba(255, 255, 255, 0) calc(var(--sheen-pos, 28%) - 16%),
            rgba(255, 255, 255, 0.20) var(--sheen-pos, 28%),
            rgba(255, 255, 255, 0) calc(var(--sheen-pos, 28%) + 16%)
          );
      }
      body.c3d-theme-gloss .c3d-rim-light {
        box-shadow:
          inset 0 0 0 1.5px rgba(232, 198, 138, 0.85),
          0 0 16px rgba(212, 178, 120, 0.34);
      }
      body.c3d-theme-gloss .c3d-edge-left,
      body.c3d-theme-gloss .c3d-edge-right {
        background: linear-gradient(90deg, #101317 0%, #4b5460 50%, #07080a 100%);
      }
      body.c3d-theme-gloss .c3d-edge-top,
      body.c3d-theme-gloss .c3d-edge-bottom {
        background: linear-gradient(180deg, #101317 0%, #4b5460 50%, #07080a 100%);
      }
      /* Приоритетная карта в Чёрном глянце (бирюзово-серебряная гравировка) */
      body.c3d-theme-gloss .choice-card.c3d-card.priority-card .c3d-face-front {
        background: linear-gradient(156deg, #102124 0%, #081013 40%, #030608 75%, #0c191c 100%);
        box-shadow:
          inset 0 1px 0 rgba(153, 246, 228, 0.34),
          inset 0 0 0 1px rgba(45, 212, 191, 0.58);
      }
      body.c3d-theme-gloss .choice-card.c3d-card.priority-card .c3d-frame-deco,
      body.c3d-theme-gloss .choice-card.c3d-card.priority-card .c3d-title-band,
      body.c3d-theme-gloss .choice-card.c3d-card.priority-card .c3d-art-frame {
        border-color: rgba(45, 212, 191, 0.45);
      }
      body.c3d-theme-gloss .choice-card.c3d-card.priority-card .c3d-title-band .choice-caption {
        color: #ccfbf1;
      }
      body.c3d-theme-gloss .choice-card.c3d-card.priority-card .c3d-footer-mark {
        color: #5eead4;
      }
      body.c3d-theme-gloss .choice-card.c3d-card.priority-card .c3d-rim-light {
        opacity: 0.44;
        box-shadow:
          inset 0 0 0 1.5px rgba(94, 234, 212, 0.9),
          0 0 16px rgba(45, 212, 191, 0.42);
      }
      body.c3d-theme-gloss .c3d-face-back {
        background:
          repeating-linear-gradient(-45deg, rgba(255, 255, 255, 0.03) 0px, rgba(255, 255, 255, 0.03) 2px, transparent 2px, transparent 7px),
          radial-gradient(circle at 50% 45%, #202630 0%, #090b0f 68%, #030406 100%);
        border: 1px solid rgba(212, 178, 120, 0.45);
        box-shadow: inset 0 0 0 5px #06080b, inset 0 0 0 6px rgba(212, 178, 120, 0.3);
      }
      body.c3d-theme-gloss .c3d-back-emblem {
        border: 1px solid rgba(212, 178, 120, 0.5);
        border-radius: 50%;
        color: rgba(226, 192, 134, 0.8);
      }

      /* ======================================================================
       * СТИЛЬ 3: АРХИВ ГО СССР (СОВЕТСКИЙ КАРТОН + ТИПОГРАФСКАЯ ПЕЧАТЬ)
       * ==================================================================== */
      body.c3d-theme-soviet .c3d-face-front,
      body.c3d-theme-soviet .c3d-face-back,
      body.c3d-theme-soviet .c3d-gloss-sheen,
      body.c3d-theme-soviet .c3d-rim-light {
        border-radius: 2px;
      }
      body.c3d-theme-soviet .c3d-face-front {
        background:
          linear-gradient(132deg, rgba(255, 250, 236, 0.14) 0%, transparent 45%, rgba(40, 36, 28, 0.18) 100%),
          repeating-linear-gradient(
            0deg,
            rgba(38, 34, 26, 0.035) 0px,
            rgba(38, 34, 26, 0.035) 1px,
            transparent 1px,
            transparent 4px
          ),
          linear-gradient(160deg, #beb49c 0%, #a29880 54%, #877e68 100%);
        box-shadow:
          inset 0 0 0 1px #2e2a22,
          inset 0 0 12px rgba(40, 36, 26, 0.42);
      }
      body.c3d-theme-soviet .c3d-frame-deco {
        inset: 4px;
        border: 1px solid rgba(36, 33, 27, 0.72);
        box-shadow: inset 0 0 0 2px transparent, inset 0 0 0 3px rgba(36, 33, 27, 0.25);
      }
      body.c3d-theme-soviet .c3d-title-band {
        border-bottom: 1px solid rgba(36, 33, 27, 0.72);
      }
      body.c3d-theme-soviet .c3d-title-band .choice-caption {
        font-family: 'Courier New', Consolas, monospace;
        color: #1c1a15;
        text-transform: uppercase;
        letter-spacing: 0.2px;
        text-shadow: none;
      }
      body.c3d-theme-soviet .c3d-art-frame {
        border: 1.5px solid #2b2720;
        border-radius: 1px;
        box-shadow: 0 1px 0 rgba(255, 250, 236, 0.28);
      }
      body.c3d-theme-soviet .c3d-art-vignette {
        box-shadow: inset 0 0 10px rgba(34, 30, 22, 0.56);
      }
      body.c3d-theme-soviet .c3d-footer-mark {
        font-family: 'Courier New', Consolas, monospace;
        color: #2d2921;
        border-top: 1px dashed rgba(36, 33, 27, 0.45);
        padding-top: 2px;
      }
      body.c3d-theme-soviet .c3d-gloss-sheen {
        background:
          radial-gradient(
            circle at var(--glare-x, 50%) var(--glare-y, 24%),
            rgba(255, 250, 232, 0.20) 0%,
            rgba(255, 250, 232, 0) 58%
          );
      }
      body.c3d-theme-soviet .c3d-rim-light {
        box-shadow:
          inset 0 0 0 1.5px rgba(158, 34, 28, 0.82),
          0 0 12px rgba(158, 34, 28, 0.28);
      }
      body.c3d-theme-soviet .c3d-edge-left,
      body.c3d-theme-soviet .c3d-edge-right {
        background: linear-gradient(90deg, #5a5547 0%, #8d8672 50%, #3c382f 100%);
      }
      body.c3d-theme-soviet .c3d-edge-top,
      body.c3d-theme-soviet .c3d-edge-bottom {
        background: linear-gradient(180deg, #5a5547 0%, #8d8672 50%, #3c382f 100%);
      }
      /* Приоритетная карта в Архиве ГО (красный штамп СРОЧНО) */
      body.c3d-theme-soviet .choice-card.c3d-card.priority-card .c3d-frame-deco {
        border-color: rgba(154, 28, 24, 0.86);
        box-shadow: inset 0 0 0 2px transparent, inset 0 0 0 3px rgba(154, 28, 24, 0.34);
      }
      body.c3d-theme-soviet .choice-card.c3d-card.priority-card .c3d-title-band {
        border-bottom-color: rgba(154, 28, 24, 0.78);
      }
      body.c3d-theme-soviet .choice-card.c3d-card.priority-card .c3d-title-band .choice-caption {
        color: #6b110d;
        text-shadow: none;
      }
      body.c3d-theme-soviet .choice-card.c3d-card.priority-card .c3d-footer-mark {
        color: #8f1a16;
        border-top-color: rgba(154, 28, 24, 0.56);
      }
      body.c3d-theme-soviet .choice-card.c3d-card.priority-card .c3d-rim-light {
        opacity: 0.48;
        box-shadow:
          inset 0 0 0 1.5px rgba(176, 36, 30, 0.88),
          0 0 14px rgba(154, 28, 24, 0.36);
      }
      body.c3d-theme-soviet .c3d-face-back {
        background: linear-gradient(160deg, #7f7763 0%, #5c5646 65%, #423e33 100%);
        border: 1px solid #2b2720;
        box-shadow: inset 0 0 0 5px #544e3f, inset 0 0 0 6px rgba(32, 29, 24, 0.55);
      }
      body.c3d-theme-soviet .c3d-back-emblem {
        border: 1.5px solid rgba(154, 28, 24, 0.72);
        border-radius: 50%;
        color: rgba(154, 28, 24, 0.85);
      }

      /* ======================================================================
       * СТИЛЬ 4: ИНЕЙ / ПАТОГЕН (ПРОМЁРЗШИЙ СЛАНЕЦ + ЛЕДЯНОЙ БЛИК)
       * ==================================================================== */
      body.c3d-theme-obsidian .c3d-face-front,
      body.c3d-theme-obsidian .c3d-face-back,
      body.c3d-theme-obsidian .c3d-gloss-sheen,
      body.c3d-theme-obsidian .c3d-rim-light {
        border-radius: 4px;
      }
      body.c3d-theme-obsidian .c3d-face-front {
        background:
          radial-gradient(ellipse at 50% 0%, rgba(125, 211, 224, 0.12) 0%, transparent 55%),
          linear-gradient(162deg, #131c21 0%, #090f12 46%, #040709 100%);
        box-shadow:
          inset 0 1px 0 rgba(186, 236, 245, 0.24),
          inset 0 0 0 1px rgba(96, 152, 166, 0.42),
          inset 0 0 14px rgba(24, 52, 62, 0.42);
      }
      body.c3d-theme-obsidian .c3d-frame-deco {
        inset: 4px;
        border-radius: 2px;
        border: 1px solid rgba(114, 182, 196, 0.26);
      }
      body.c3d-theme-obsidian .c3d-title-band {
        border-bottom: 1px solid rgba(114, 182, 196, 0.28);
      }
      body.c3d-theme-obsidian .c3d-title-band .choice-caption {
        font-family: 'Segoe UI', 'Trebuchet MS', 'Helvetica Neue', Arial, sans-serif;
        color: #cfe8ec;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.95);
      }
      body.c3d-theme-obsidian .c3d-art-frame {
        border: 1px solid rgba(114, 182, 196, 0.36);
        border-radius: 2px;
        box-shadow: inset 0 3px 10px rgba(0, 0, 0, 0.92);
      }
      body.c3d-theme-obsidian .c3d-art-vignette {
        box-shadow: inset 0 0 14px rgba(3, 12, 16, 0.82);
      }
      body.c3d-theme-obsidian .c3d-footer-mark {
        font-family: 'Courier New', Consolas, monospace;
        color: rgba(140, 206, 218, 0.72);
      }
      body.c3d-theme-obsidian .c3d-gloss-sheen {
        background:
          radial-gradient(
            circle at var(--glare-x, 50%) var(--glare-y, 24%),
            rgba(186, 242, 250, 0.26) 0%,
            rgba(130, 212, 226, 0.08) 28%,
            rgba(130, 212, 226, 0) 60%
          ),
          linear-gradient(
            120deg,
            rgba(180, 240, 248, 0) calc(var(--sheen-pos, 28%) - 18%),
            rgba(180, 240, 248, 0.16) var(--sheen-pos, 28%),
            rgba(180, 240, 248, 0) calc(var(--sheen-pos, 28%) + 18%)
          );
      }
      body.c3d-theme-obsidian .c3d-rim-light {
        box-shadow:
          inset 0 0 0 1.5px rgba(153, 246, 228, 0.82),
          0 0 16px rgba(56, 189, 198, 0.36);
      }
      body.c3d-theme-obsidian .c3d-edge-left,
      body.c3d-theme-obsidian .c3d-edge-right {
        background: linear-gradient(90deg, #16262b 0%, #3d6b73 50%, #0a1215 100%);
      }
      body.c3d-theme-obsidian .c3d-edge-top,
      body.c3d-theme-obsidian .c3d-edge-bottom {
        background: linear-gradient(180deg, #16262b 0%, #3d6b73 50%, #0a1215 100%);
      }
      body.c3d-theme-obsidian .choice-card.c3d-card.priority-card .c3d-face-front {
        box-shadow:
          inset 0 1px 0 rgba(167, 252, 240, 0.36),
          inset 0 0 0 1px rgba(45, 212, 191, 0.62),
          inset 0 0 18px rgba(16, 78, 86, 0.5);
      }
      body.c3d-theme-obsidian .choice-card.c3d-card.priority-card .c3d-footer-mark {
        color: #5eead4;
      }
      body.c3d-theme-obsidian .choice-card.c3d-card.priority-card .c3d-rim-light {
        opacity: 0.48;
        box-shadow:
          inset 0 0 0 1.5px rgba(94, 234, 212, 0.94),
          0 0 18px rgba(45, 212, 191, 0.46);
      }
      body.c3d-theme-obsidian .c3d-face-back {
        background: radial-gradient(circle at 50% 45%, #192b32 0%, #0a1317 68%, #04080a 100%);
        border: 1px solid rgba(96, 168, 182, 0.45);
        box-shadow: inset 0 0 0 5px #060c0f, inset 0 0 0 6px rgba(96, 168, 182, 0.32);
      }
      body.c3d-theme-obsidian .c3d-back-emblem {
        border: 1px solid rgba(124, 206, 220, 0.5);
        border-radius: 50%;
        color: rgba(153, 236, 242, 0.8);
      }

      /* ======================================================================
       * H. 3D-АНИМАЦИИ С ТОЧНЫМИ ИМЕНАМИ ИЗ index.html
       * ==================================================================== */
      @keyframes cardDeal {
        0% {
          opacity: 0;
          transform: translate3d(0, 76px, -64px) rotateX(44deg) rotateY(180deg) rotateZ(-9deg) scale(0.72);
        }
        62% {
          opacity: 1;
          transform: translate3d(0, -10px, 22px) rotateX(6deg) rotateY(-10deg) rotateZ(2deg) scale(1.03);
        }
        100% {
          opacity: 1;
          transform:
            translate3d(0, var(--c3d-deal-y, 0px), var(--c3d-deal-z, 0px))
            rotateX(var(--c3d-deal-rx, 10deg))
            rotateY(var(--c3d-ry, 0deg))
            rotateZ(var(--c3d-rot, 0deg))
            scale(1);
        }
      }

      @keyframes cardActivateFan {
        0% {
          transform: translate3d(0, -34px, 58px) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(var(--c3d-lift-scale, 1.18));
          opacity: 1;
        }
        42% {
          transform: translate3d(0, -68px, 108px) rotateX(24deg) rotateY(6deg) rotateZ(0deg) scale(1.20);
          opacity: 0.94;
        }
        100% {
          transform: translate3d(0, -124px, 168px) rotateX(44deg) rotateY(8deg) rotateZ(0deg) scale(0.94);
          opacity: 0;
        }
      }

      @keyframes cardRecover {
        0% {
          opacity: 0;
          transform: translate3d(0, 20px, -24px) rotateX(24deg) scale(0.92);
        }
        100% {
          opacity: 1;
          transform:
            translate3d(0, var(--c3d-deal-y, 0px), var(--c3d-deal-z, 0px))
            rotateX(var(--c3d-deal-rx, 10deg))
            rotateY(var(--c3d-ry, 0deg))
            rotateZ(var(--c3d-rot, 0deg))
            scale(1);
        }
      }
    `;
    document.head.appendChild(style);
  }

  /* --------------------------------------------------------------------------
   * 3. УСИЛЕННАЯ 3D-ФИЗИКА НАКЛОНА (±36° / ±26°) ДЛЯ ПК И ТЕЛЕФОНОВ
   *    rAF запускается строго по требованию и полностью гаснет в покое.
   * ------------------------------------------------------------------------ */
  const MAX_TILT_RY = 36;
  const MAX_TILT_RX = 26;

  const tiltStates = new WeakMap();
  const tiltingCards = new Set();
  let tiltRafId = null;

  function getOrCreateTiltState(btn) {
    let st = tiltStates.get(btn);
    if (!st) {
      st = {
        active: false,
        rx: 0,
        ry: 0,
        gx: 50,
        gy: 24,
        sheen: 28,
        sx: 0,
        sy: 0,
        targetRx: 0,
        targetRy: 0,
        targetGx: 50,
        targetGy: 24,
        targetSheen: 28,
        targetSx: 0,
        targetSy: 0
      };
      tiltStates.set(btn, st);
    }
    return st;
  }

  function applyTiltVars(btn, st) {
    btn.style.setProperty("--tilt-rx", `${st.rx.toFixed(2)}deg`);
    btn.style.setProperty("--tilt-ry", `${st.ry.toFixed(2)}deg`);
    btn.style.setProperty("--glare-x", `${st.gx.toFixed(1)}%`);
    btn.style.setProperty("--glare-y", `${st.gy.toFixed(1)}%`);
    btn.style.setProperty("--sheen-pos", `${st.sheen.toFixed(1)}%`);
    btn.style.setProperty("--shadow-x", `${st.sx.toFixed(1)}px`);
    btn.style.setProperty("--shadow-y", `${st.sy.toFixed(1)}px`);
  }

  function resetTiltImmediately(btn) {
    if (!btn) return;
    const st = tiltStates.get(btn);
    if (st) {
      st.active = false;
      st.rx = 0;
      st.ry = 0;
      st.gx = 50;
      st.gy = 24;
      st.sheen = 28;
      st.sx = 0;
      st.sy = 0;
      st.targetRx = 0;
      st.targetRy = 0;
      st.targetGx = 50;
      st.targetGy = 24;
      st.targetSheen = 28;
      st.targetSx = 0;
      st.targetSy = 0;
    }
    btn.style.setProperty("--tilt-rx", "0deg");
    btn.style.setProperty("--tilt-ry", "0deg");
    btn.style.setProperty("--glare-x", "50%");
    btn.style.setProperty("--glare-y", "24%");
    btn.style.setProperty("--sheen-pos", "28%");
    btn.style.setProperty("--shadow-x", "0px");
    btn.style.setProperty("--shadow-y", "0px");
    btn.classList.remove("c3d-tilting");
    tiltingCards.delete(btn);
  }

  function releaseCardTilt(btn) {
    if (!btn) return;
    const st = tiltStates.get(btn);
    if (!st) return;
    st.active = false;
    st.targetRx = 0;
    st.targetRy = 0;
    st.targetGx = 50;
    st.targetGy = 24;
    st.targetSheen = 28;
    st.targetSx = 0;
    st.targetSy = 0;
    tiltingCards.add(btn);
    ensureTiltRaf();
  }

  function driveTiltFromPoint(btn, clientX, clientY, isInitialTapImpulse) {
    if (!btn || btn.disabled || btn.classList.contains("activating")) {
      resetTiltImmediately(btn);
      return;
    }
    const rect = btn.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) return;

    let nx = clamp(((clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
    let ny = clamp(((clientY - rect.top) / rect.height) * 2 - 1, -1, 1);

    // Если первый тап пришёлся ровно в центр карты — задаём лёгкий живой импульс
    if (isInitialTapImpulse && Math.abs(nx) < 0.14 && Math.abs(ny) < 0.14) {
      nx = nx < 0 ? -0.32 : 0.32;
      ny = -0.24;
    }

    const ry = nx * MAX_TILT_RY;
    const rx = -ny * MAX_TILT_RX;

    const st = getOrCreateTiltState(btn);
    st.active = true;
    st.targetRx = rx;
    st.targetRy = ry;
    st.targetGx = 50 + nx * 46;
    st.targetGy = 50 + ny * 46;
    st.targetSheen = 50 + (nx * 0.68 + ny * 0.32) * 54;
    st.targetSx = -ry * 0.58;
    st.targetSy = rx * 0.42;

    btn.classList.add("c3d-tilting");
    tiltingCards.add(btn);
    ensureTiltRaf();
  }

  function ensureTiltRaf() {
    if (tiltRafId !== null || tiltingCards.size === 0 || document.hidden) return;
    tiltRafId = requestAnimationFrame(tiltLoop);
  }

  function tiltLoop() {
    tiltRafId = null;
    if (document.hidden) return;

    tiltingCards.forEach((btn) => {
      if (!btn || !btn.isConnected || btn.disabled || btn.classList.contains("activating")) {
        resetTiltImmediately(btn);
        return;
      }
      const st = tiltStates.get(btn);
      if (!st) {
        tiltingCards.delete(btn);
        return;
      }

      const k = st.active ? 0.24 : 0.15;
      st.rx += (st.targetRx - st.rx) * k;
      st.ry += (st.targetRy - st.ry) * k;
      st.gx += (st.targetGx - st.gx) * k;
      st.gy += (st.targetGy - st.gy) * k;
      st.sheen += (st.targetSheen - st.sheen) * k;
      st.sx += (st.targetSx - st.sx) * k;
      st.sy += (st.targetSy - st.sy) * k;

      if (
        !st.active &&
        Math.abs(st.rx) < 0.08 &&
        Math.abs(st.ry) < 0.08 &&
        Math.abs(st.sx) < 0.12 &&
        Math.abs(st.sy) < 0.12
      ) {
        resetTiltImmediately(btn);
        return;
      }
      applyTiltVars(btn, st);
    });

    if (tiltingCards.size > 0 && !document.hidden) {
      tiltRafId = requestAnimationFrame(tiltLoop);
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (tiltRafId !== null) {
        cancelAnimationFrame(tiltRafId);
        tiltRafId = null;
      }
    } else if (tiltingCards.size > 0) {
      ensureTiltRaf();
    }
  });

  function bindCardTiltHandlers(btn) {
    if (btn.dataset.c3dTiltBound === "1") return;
    btn.dataset.c3dTiltBound = "1";

    btn.addEventListener("pointerdown", () => {
      if (btn.classList.contains("activating") || btn.disabled) {
        resetTiltImmediately(btn);
      }
    }, { passive: true });

    btn.addEventListener("click", () => {
      resetTiltImmediately(btn);
    }, true);

    // ПК (мышь / стилус)
    btn.addEventListener("pointermove", (e) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      driveTiltFromPoint(btn, e.clientX, e.clientY, false);
    }, { passive: true });

    const onPointerLeave = () => {
      releaseCardTilt(btn);
    };
    btn.addEventListener("pointerleave", onPointerLeave, { passive: true });
    btn.addEventListener("pointercancel", onPointerLeave, { passive: true });
  }

  function bindContainerTouchTilt(container) {
    if (!container || container.dataset.c3dTouchBound === "1") return;
    container.dataset.c3dTouchBound = "1";

    let tiltedCard = null;
    const usesFocus = (
      container.id === "left-action-cards" ||
      container.id === "right-move-cards" ||
      container.id === "neighbor-choice-overlay"
    );

    // Централизованный тач-наклон (СТРОГО passive: true, без блокировки свайпов и фокуса)
    container.addEventListener("touchstart", (e) => {
      if (!e.touches || e.touches.length === 0) return;
      const hit = e.target && e.target.closest ? e.target.closest(".choice-card.c3d-card") : null;
      if (hit && container.contains(hit) && !hit.disabled && !hit.classList.contains("activating")) {
        if (tiltedCard && tiltedCard !== hit) {
          releaseCardTilt(tiltedCard);
        }
        tiltedCard = hit;
        const t = e.touches[0];
        driveTiltFromPoint(hit, t.clientX, t.clientY, true);
      }
    }, { passive: true });

    container.addEventListener("touchmove", (e) => {
      if (!e.touches || e.touches.length === 0) return;
      const target = usesFocus
        ? container.querySelector(".choice-card.c3d-card.card-focused:not(:disabled):not(.activating)")
        : ((tiltedCard && tiltedCard.isConnected && !tiltedCard.disabled) ? tiltedCard : null);

      if (tiltedCard && tiltedCard !== target) {
        releaseCardTilt(tiltedCard);
      }
      tiltedCard = target;
      if (target) {
        const t = e.touches[0];
        driveTiltFromPoint(target, t.clientX, t.clientY, false);
      }
    }, { passive: true });

    const onContainerTouchEnd = () => {
      if (tiltedCard) {
        releaseCardTilt(tiltedCard);
        tiltedCard = null;
      }
    };
    container.addEventListener("touchend", onContainerTouchEnd, { passive: true });
    container.addEventListener("touchcancel", onContainerTouchEnd, { passive: true });
  }

  /* --------------------------------------------------------------------------
   * 4. 3D-ВЕЕР (Z >= 0) И СБОРКА НАСТОЛЬНОЙ 6-ГРАННОЙ КАРТЫ
   * ------------------------------------------------------------------------ */
  function getDeckFanPose(idx, total) {
    if (total <= 1) return { rot: 0, y: 0, z: 4, rx: 10, ry: 0 };
    if (total === 2) {
      return idx === 0
        ? { rot: -4.2, y: 4, z: 0, rx: 12, ry: 7 }
        : { rot: 4.2, y: 4, z: 0, rx: 12, ry: -7 };
    }
    if (idx === 0) return { rot: -6.2, y: 8, z: 0, rx: 12, ry: 10 };
    if (idx === 1) return { rot: 0, y: 0, z: 6, rx: 10, ry: 0 };
    return { rot: 6.2, y: 8, z: 0, rx: 12, ry: -10 };
  }

  function applyFanPoseVars(btn, meta, idx, total) {
    const isPriority = btn.classList.contains("priority-card");
    if (meta && meta.isDeck) {
      const pose = getDeckFanPose(idx, total);
      const dealY = isPriority ? pose.y - 8 : pose.y;
      const dealZ = isPriority ? pose.z + 6 : pose.z;
      const dealRx = isPriority ? 7 : pose.rx;
      btn.style.setProperty("--c3d-rot", `${pose.rot}deg`);
      btn.style.setProperty("--c3d-y", `${pose.y}px`);
      btn.style.setProperty("--c3d-z", `${pose.z}px`);
      btn.style.setProperty("--c3d-rx", `${pose.rx}deg`);
      btn.style.setProperty("--c3d-ry", `${pose.ry}deg`);
      btn.style.setProperty("--c3d-deal-y", `${dealY}px`);
      btn.style.setProperty("--c3d-deal-z", `${dealZ}px`);
      btn.style.setProperty("--c3d-deal-rx", `${dealRx}deg`);
    } else {
      const restRx = meta ? meta.restRx : 4;
      const isDialog = meta && meta.type === "dialog";
      const dealY = isDialog && isPriority ? -8 : 0;
      const dealZ = isDialog && isPriority ? 10 : 0;
      const dealRx = isDialog && isPriority ? 4 : restRx;
      btn.style.setProperty("--c3d-rot", "0deg");
      btn.style.setProperty("--c3d-y", "0px");
      btn.style.setProperty("--c3d-z", "0px");
      btn.style.setProperty("--c3d-rx", `${restRx}deg`);
      btn.style.setProperty("--c3d-ry", "0deg");
      btn.style.setProperty("--c3d-deal-y", `${dealY}px`);
      btn.style.setProperty("--c3d-deal-z", `${dealZ}px`);
      btn.style.setProperty("--c3d-deal-rx", `${dealRx}deg`);
    }
  }

  function resolveMetaForCard(btn, explicitMeta) {
    if (explicitMeta) return explicitMeta;
    for (let i = 0; i < CONTAINER_IDS.length; i++) {
      const id = CONTAINER_IDS[i];
      const c = document.getElementById(id);
      if (c && c.contains(btn)) return CONTAINER_META[id];
    }
    return CONTAINER_META["left-action-cards"];
  }

  function formatFooterMark(label, isPriority) {
    if (isPriority) return `◆ ${label} ◆`;
    return `• ${label} •`;
  }

  function upgradeCard(btn, metaOverride, idx = 0, total = 1) {
    if (!btn || btn.nodeType !== 1) return btn;
    const meta = resolveMetaForCard(btn, metaOverride);
    const isPriority = btn.classList.contains("priority-card");
    const labelText = isPriority ? meta.priorityLabel : meta.label;
    const footerText = formatFooterMark(labelText, isPriority);

    if (btn.dataset.c3dBuilt === "1") {
      const footerEl = btn.querySelector(".c3d-footer-mark");
      if (footerEl && footerEl.textContent !== footerText) {
        footerEl.textContent = footerText;
      }
      applyFanPoseVars(btn, meta, idx, total);
      return btn;
    }

    // Сохраняем родные узлы без клонирования (инлайн-стили ICON_SHEETS остаются нетронутыми)
    const iconFrame = btn.querySelector(".card-icon-frame");
    const captionEl = btn.querySelector(".choice-caption");

    while (btn.firstChild) {
      btn.removeChild(btn.firstChild);
    }

    btn.classList.add("c3d-card", `c3d-type-${meta.type}`);
    btn.dataset.c3dBuilt = "1";

    // 1. Падающая тень
    const castShadow = document.createElement("div");
    castShadow.className = "c3d-cast-shadow";
    castShadow.setAttribute("aria-hidden", "true");

    // 2. 6-гранное тело карты (толщина 2px)
    const body = document.createElement("div");
    body.className = "c3d-body";

    ["left", "right", "top", "bottom"].forEach((side) => {
      const edge = document.createElement("div");
      edge.className = `c3d-edge c3d-edge-${side}`;
      edge.setAttribute("aria-hidden", "true");
      body.appendChild(edge);
    });

    // Лицевая грань (композиция настольной карты)
    const front = document.createElement("div");
    front.className = "c3d-face-front";

    const frameDeco = document.createElement("div");
    frameDeco.className = "c3d-frame-deco";
    frameDeco.setAttribute("aria-hidden", "true");

    const titleBand = document.createElement("div");
    titleBand.className = "c3d-title-band";
    if (captionEl) titleBand.appendChild(captionEl);

    const artFrame = document.createElement("div");
    artFrame.className = "c3d-art-frame";
    if (iconFrame) artFrame.appendChild(iconFrame);
    const artVignette = document.createElement("div");
    artVignette.className = "c3d-art-vignette";
    artVignette.setAttribute("aria-hidden", "true");
    artFrame.appendChild(artVignette);

    const footerMark = document.createElement("div");
    footerMark.className = "c3d-footer-mark";
    footerMark.textContent = footerText;

    const glossSheen = document.createElement("div");
    glossSheen.className = "c3d-gloss-sheen";
    glossSheen.setAttribute("aria-hidden", "true");

    const rimLight = document.createElement("div");
    rimLight.className = "c3d-rim-light";
    rimLight.setAttribute("aria-hidden", "true");

    front.appendChild(frameDeco);
    front.appendChild(titleBand);
    front.appendChild(artFrame);
    front.appendChild(footerMark);
    front.appendChild(glossSheen);
    front.appendChild(rimLight);

    // Рубашка
    const back = document.createElement("div");
    back.className = "c3d-face-back";
    back.setAttribute("aria-hidden", "true");
    const emblem = document.createElement("div");
    emblem.className = "c3d-back-emblem";
    emblem.textContent = "✦";
    back.appendChild(emblem);

    body.appendChild(front);
    body.appendChild(back);

    btn.appendChild(castShadow);
    btn.appendChild(body);

    applyFanPoseVars(btn, meta, idx, total);
    bindCardTiltHandlers(btn);
    return btn;
  }

  function upgradeContainer(containerOrId) {
    const el = typeof containerOrId === "string"
      ? document.getElementById(containerOrId)
      : containerOrId;
    if (!el) return 0;

    const meta = CONTAINER_META[el.id] || CONTAINER_META["left-action-cards"];
    const cards = Array.from(el.querySelectorAll(".choice-card"));
    const total = cards.length;
    for (let i = 0; i < total; i++) {
      upgradeCard(cards[i], meta, i, total);
    }
    return total;
  }

  function refreshAll() {
    let count = 0;
    for (let i = 0; i < CONTAINER_IDS.length; i++) {
      count += upgradeContainer(CONTAINER_IDS[i]);
    }
    return count;
  }

  /* --------------------------------------------------------------------------
   * 5. ИНТЕГРАЦИЯ ПЕРЕКЛЮЧАТЕЛЕЙ В ОКНО «НАСТРОЙКИ» (#settings-modal)
   * ------------------------------------------------------------------------ */
  function buildSettingRow(title, settingKey, options, onSelect) {
    const row = document.createElement("div");
    row.className = "sd-setting-row c3d-injected-setting";

    const label = document.createElement("div");
    label.className = "sd-setting-label";
    label.textContent = title;

    const group = document.createElement("div");
    group.className = "sd-seg-group c3d-settings-seg";

    options.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sd-seg-btn";
      btn.textContent = opt.label;
      btn.setAttribute("data-c3d-setting", settingKey);
      btn.setAttribute("data-c3d-value", opt.value);
      btn.addEventListener("click", () => {
        onSelect(opt.value);
      });
      group.appendChild(btn);
    });

    row.appendChild(label);
    row.appendChild(group);
    return row;
  }

  function tryInjectSettingsControls() {
    const bodyEl = document.querySelector("#settings-modal .sd-settings-body");
    if (!bodyEl) return false;
    if (bodyEl.querySelector(".c3d-injected-setting")) {
      syncSettingsButtons();
      return true;
    }

    const sizeRow = buildSettingRow("Размер карточек", "size", SIZE_OPTIONS, setCardSize);
    const themeRow = buildSettingRow("Стиль карточек", "theme", THEME_OPTIONS, setCardTheme);

    bodyEl.appendChild(sizeRow);
    bodyEl.appendChild(themeRow);
    syncSettingsButtons();
    return true;
  }

  function mountSettingsIntegration() {
    if (tryInjectSettingsControls()) return;
    const host = document.getElementById("stage-16x9") || document.body;
    if (!host) return;

    const mo = new MutationObserver(() => {
      if (tryInjectSettingsControls()) {
        mo.disconnect();
      }
    });
    mo.observe(host, { childList: true, subtree: true });
  }

  /* --------------------------------------------------------------------------
   * 6. НАБЛЮДАТЕЛИ НА 5 КОНТЕЙНЕРАХ И ИНИЦИАЛИЗАЦИЯ
   * ------------------------------------------------------------------------ */
  function attachObservers() {
    CONTAINER_IDS.forEach((id) => {
      const container = document.getElementById(id);
      if (!container) return;
      bindContainerTouchTilt(container);
      if (container.dataset.c3dObserved === "1") return;
      container.dataset.c3dObserved = "1";
      const observer = new MutationObserver(() => {
        upgradeContainer(container);
      });
      observer.observe(container, { childList: true });
    });
  }

  window.Cards3D = {
    upgradeContainer,
    upgradeCard,
    refreshAll,
    setSize: setCardSize,
    setTheme: setCardTheme,
    getSettings: () => ({ size: cardSettings.size, theme: cardSettings.theme })
  };

  function init() {
    injectStyles();
    applySettingsClasses();
    attachObservers();
    refreshAll();
    mountSettingsIntegration();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();