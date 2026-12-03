/* ============================================================================
 * KOLA PATHOGEN — cards_3d.js (Этап 2)
 * Полностью автономный модуль объёмных 3D-карт в духе Inscryption:
 *   - 6-гранная CSS 3D-геометрия (толщина 7px, 4 торца, лицо, рубашка, тень)
 *   - Автоматический перехват карт во всех 5 контейнерах index.html
 *   - 3D-веер, пружинная физика наклона за курсором (rAF строго по требованию)
 *   - Полная совместимость с анимациями cardDeal / cardActivateFan / cardRecover
 *     и тач-навигацией bindDeckTouchNavigation без единой правки index.html
 * ========================================================================== */
(function () {
  "use strict";

  if (window.__KOLA_CARDS_3D_LOADED__) return;
  window.__KOLA_CARDS_3D_LOADED__ = true;

  /* --------------------------------------------------------------------------
   * 0. КОНФИГУРАЦИЯ КОНТЕЙНЕРОВ И ТИПОВ КАРТ
   * ------------------------------------------------------------------------ */
  const CONTAINER_META = {
    "left-action-cards": { type: "action", label: "ДЕЙСТВИЕ", isDeck: true, priorityLabel: "ВАЖНО", restRx: 18 },
    "right-move-cards": { type: "move", label: "ПУТЬ", isDeck: true, priorityLabel: "ВАЖНО", restRx: 18 },
    "neighbor-choice-overlay": { type: "dialog", label: "ВЫБОР", isDeck: false, priorityLabel: "ВАЖНО", restRx: 10 },
    "loot-cards-row": { type: "loot", label: "НАХОДКА", isDeck: false, priorityLabel: "НАХОДКА", restRx: 7 },
    "inventory-grid": { type: "item", label: "ПРЕДМЕТ", isDeck: false, priorityLabel: "ПРЕДМЕТ", restRx: 7 }
  };

  const CONTAINER_IDS = Object.keys(CONTAINER_META);
  const canHoverFine = Boolean(
    window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );

  function clamp(v, min, max) {
    return v < min ? min : (v > max ? max : v);
  }

  /* --------------------------------------------------------------------------
   * 1. ИНЪЕКЦИЯ СТИЛЕЙ (<style id="cards-3d-styles">)
   * ------------------------------------------------------------------------ */
  function injectStyles() {
    if (document.getElementById("cards-3d-styles")) return;
    const style = document.createElement("style");
    style.id = "cards-3d-styles";
    style.textContent = `
      /* 1. 3D-ПЕРСПЕКТИВА НА КОНТЕЙНЕРАХ (БЕЗ ВМЕШАТЕЛЬСТВА В #bottom-hud И СПИЧКУ) */
      .deck-cards {
        perspective: 940px;
        perspective-origin: 50% 88%;
        transform-style: preserve-3d;
        min-height: 164px;
        padding: 0 8px 4px 8px;
      }
      #neighbor-choice-overlay {
        perspective: 980px;
        perspective-origin: 50% 72%;
        transform-style: preserve-3d;
        gap: 24px;
      }
      #loot-cards-row {
        perspective: 1050px;
        transform-style: preserve-3d;
        gap: 22px;
      }
      #inventory-grid {
        perspective: 1050px;
        transform-style: preserve-3d;
        gap: 22px;
      }
      .inv-item-wrap {
        perspective: 1050px;
        transform-style: preserve-3d;
      }

      /* Глянцевые стрелки прокрутки колод */
      .scroll-arrow {
        width: 26px;
        height: 118px;
        background: linear-gradient(180deg, #1b2026 0%, #0b0d10 52%, #14181e 100%);
        border: 1px solid rgba(135, 148, 162, 0.36);
        border-radius: 6px;
        color: #dfe6ec;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 6px 14px rgba(0, 0, 0, 0.88);
        transition: border-color 0.16s ease, transform 0.14s ease, background 0.16s ease, color 0.16s ease, box-shadow 0.16s ease;
      }
      @media (hover: hover) and (pointer: fine) {
        .scroll-arrow:hover:not(:disabled) {
          border-color: #2dd4bf;
          color: #99f6e4;
          background: linear-gradient(180deg, #1d292c 0%, #0b1114 55%, #121c20 100%);
          box-shadow: inset 0 1px 0 rgba(153, 246, 228, 0.32), 0 0 12px rgba(45, 212, 191, 0.35), 0 6px 14px rgba(0, 0, 0, 0.9);
          transform: scale(1.05);
        }
      }

      /* 2. ГАБАРИТЫ И БАЗОВАЯ 3D-СТРУКТУРА КАРТЫ */
      .choice-card.c3d-card {
        --card-t: 7px;
        --card-half-t: 3.5px;
        --tilt-rx: 0deg;
        --tilt-ry: 0deg;
        --glare-x: 50%;
        --glare-y: 24%;
        --sheen-pos: 28%;
        position: relative;
        flex-shrink: 0;
        width: 110px;
        height: 160px;
        background: transparent;
        border: none;
        padding: 0;
        transform-style: preserve-3d;
        transform-origin: center bottom;
        transition: transform 0.24s cubic-bezier(0.22, 1.22, 0.36, 1), opacity 0.22s ease;
      }

      .deck-cards .choice-card.c3d-card {
        width: 110px;
        height: 160px;
      }
      .deck-cards .choice-card.c3d-card:not(:first-child) {
        margin-left: -14px;
      }
      #neighbor-choice-overlay .choice-card.c3d-card {
        width: 124px;
        height: 178px;
      }
      #loot-cards-row .choice-card.c3d-card {
        width: 130px;
        height: 186px;
      }
      #inventory-grid .choice-card.c3d-card {
        width: 116px;
        height: 168px;
      }

      /* Сброс perspective: 800px из index.html, чтобы не ломать preserve-3d */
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

      /* 3. ПОЗЫ ПОКОЯ (3D-ВЕЕР В КОЛОДАХ И МЯГКИЙ НАКЛОН В МОДАЛКАХ) */
      .deck-cards .choice-card.c3d-card:not(.activating) {
        transform:
          translate3d(0, var(--c3d-y, 0px), var(--c3d-z, 0px))
          rotateX(var(--c3d-rx, 18deg))
          rotateY(var(--c3d-ry, 0deg))
          rotateZ(var(--c3d-rot, 0deg));
      }
      .deck-cards .choice-card.c3d-card.priority-card:not(.activating) {
        z-index: 6;
        transform:
          translate3d(0, calc(var(--c3d-y, 0px) - 10px), calc(var(--c3d-z, 0px) + 18px))
          rotateX(11deg)
          rotateY(var(--c3d-ry, 0deg))
          rotateZ(var(--c3d-rot, 0deg));
      }

      #neighbor-choice-overlay .choice-card.c3d-card:not(.activating) {
        transform: translate3d(0, 0px, 0px) rotateX(10deg);
      }
      #neighbor-choice-overlay .choice-card.c3d-card.priority-card:not(.activating) {
        z-index: 6;
        transform: translate3d(0, -10px, 18px) rotateX(6deg);
      }

      #loot-cards-row .choice-card.c3d-card:not(.activating),
      #inventory-grid .choice-card.c3d-card:not(.activating) {
        transform: translate3d(0, 0px, 0px) rotateX(7deg);
      }

      /* 4. ПОДНЯТИЕ К КАМЕРЕ И РАССТУПАНИЕ СОСЕДЕЙ */
      .deck-cards .choice-card.c3d-card.card-focused:not(:disabled):not(.activating),
      .deck-cards .choice-card.c3d-card.priority-card.card-focused:not(:disabled):not(.activating),
      #neighbor-choice-overlay .choice-card.c3d-card.card-focused:not(:disabled):not(.activating),
      #neighbor-choice-overlay .choice-card.c3d-card.priority-card.card-focused:not(:disabled):not(.activating) {
        transform: translate3d(0, -40px, 82px) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(1.22);
        z-index: 40;
      }

      #loot-cards-row .choice-card.c3d-card.card-focused:not(:disabled):not(.activating),
      #inventory-grid .choice-card.c3d-card.card-focused:not(:disabled):not(.activating) {
        transform: translate3d(0, -14px, 54px) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(1.10);
        z-index: 40;
      }

      .deck-cards .choice-card.c3d-card.card-focused:not(:disabled):not(.activating) + .choice-card.c3d-card:not(.activating) {
        transform:
          translate3d(14px, var(--c3d-y, 0px), var(--c3d-z, 0px))
          rotateX(var(--c3d-rx, 18deg))
          rotateY(calc(var(--c3d-ry, 0deg) - 6deg))
          rotateZ(calc(var(--c3d-rot, 0deg) + 2deg));
      }
      .deck-cards .choice-card.c3d-card.card-focused:not(:disabled):not(.activating) + .choice-card.c3d-card.priority-card:not(.activating) {
        transform:
          translate3d(14px, calc(var(--c3d-y, 0px) - 10px), calc(var(--c3d-z, 0px) + 18px))
          rotateX(11deg)
          rotateY(calc(var(--c3d-ry, 0deg) - 6deg))
          rotateZ(calc(var(--c3d-rot, 0deg) + 2deg));
      }
      .deck-cards .choice-card.c3d-card:not(.activating):has(+ .choice-card.c3d-card.card-focused:not(:disabled):not(.activating)) {
        transform:
          translate3d(-14px, var(--c3d-y, 0px), var(--c3d-z, 0px))
          rotateX(var(--c3d-rx, 18deg))
          rotateY(calc(var(--c3d-ry, 0deg) + 6deg))
          rotateZ(calc(var(--c3d-rot, 0deg) - 2deg));
      }
      .deck-cards .choice-card.c3d-card.priority-card:not(.activating):has(+ .choice-card.c3d-card.card-focused:not(:disabled):not(.activating)) {
        transform:
          translate3d(-14px, calc(var(--c3d-y, 0px) - 10px), calc(var(--c3d-z, 0px) + 18px))
          rotateX(11deg)
          rotateY(calc(var(--c3d-ry, 0deg) + 6deg))
          rotateZ(calc(var(--c3d-rot, 0deg) - 2deg));
      }

      @media (hover: hover) and (pointer: fine) {
        .deck-cards .choice-card.c3d-card:hover:not(:disabled):not(.activating),
        .deck-cards .choice-card.c3d-card.priority-card:hover:not(:disabled):not(.activating),
        #neighbor-choice-overlay .choice-card.c3d-card:hover:not(:disabled):not(.activating),
        #neighbor-choice-overlay .choice-card.c3d-card.priority-card:hover:not(:disabled):not(.activating) {
          transform: translate3d(0, -40px, 82px) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(1.22);
          z-index: 40;
        }
        #loot-cards-row .choice-card.c3d-card:hover:not(:disabled):not(.activating),
        #inventory-grid .choice-card.c3d-card:hover:not(:disabled):not(.activating) {
          transform: translate3d(0, -14px, 54px) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(1.10);
          z-index: 40;
        }

        .deck-cards .choice-card.c3d-card:hover:not(:disabled):not(.activating)::after,
        #neighbor-choice-overlay .choice-card.c3d-card:hover:not(:disabled):not(.activating)::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          top: 0;
          bottom: -46px;
          transform: translateZ(4px);
        }
        #loot-cards-row .choice-card.c3d-card:hover:not(:disabled):not(.activating)::after,
        #inventory-grid .choice-card.c3d-card:hover:not(:disabled):not(.activating)::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          top: 0;
          bottom: -18px;
          transform: translateZ(4px);
        }

        .deck-cards .choice-card.c3d-card:hover:not(:disabled):not(.activating) + .choice-card.c3d-card:not(.activating) {
          transform:
            translate3d(14px, var(--c3d-y, 0px), var(--c3d-z, 0px))
            rotateX(var(--c3d-rx, 18deg))
            rotateY(calc(var(--c3d-ry, 0deg) - 6deg))
            rotateZ(calc(var(--c3d-rot, 0deg) + 2deg));
        }
        .deck-cards .choice-card.c3d-card:hover:not(:disabled):not(.activating) + .choice-card.c3d-card.priority-card:not(.activating) {
          transform:
            translate3d(14px, calc(var(--c3d-y, 0px) - 10px), calc(var(--c3d-z, 0px) + 18px))
            rotateX(11deg)
            rotateY(calc(var(--c3d-ry, 0deg) - 6deg))
            rotateZ(calc(var(--c3d-rot, 0deg) + 2deg));
        }
        .deck-cards .choice-card.c3d-card:not(.activating):has(+ .choice-card.c3d-card:hover:not(:disabled):not(.activating)) {
          transform:
            translate3d(-14px, var(--c3d-y, 0px), var(--c3d-z, 0px))
            rotateX(var(--c3d-rx, 18deg))
            rotateY(calc(var(--c3d-ry, 0deg) + 6deg))
            rotateZ(calc(var(--c3d-rot, 0deg) - 2deg));
        }
        .deck-cards .choice-card.c3d-card.priority-card:not(.activating):has(+ .choice-card.c3d-card:hover:not(:disabled):not(.activating)) {
          transform:
            translate3d(-14px, calc(var(--c3d-y, 0px) - 10px), calc(var(--c3d-z, 0px) + 18px))
            rotateX(11deg)
            rotateY(calc(var(--c3d-ry, 0deg) + 6deg))
            rotateZ(calc(var(--c3d-rot, 0deg) - 2deg));
        }
      }

      /* 5. ПАДАЮЩАЯ 3D-ТЕНЬ */
      .c3d-cast-shadow {
        position: absolute;
        inset: 4px 5px 0 5px;
        border-radius: 12px;
        pointer-events: none;
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
        background: radial-gradient(
          ellipse at 50% 50%,
          rgba(0, 0, 0, 0.78) 0%,
          rgba(0, 0, 0, 0.44) 56%,
          rgba(0, 0, 0, 0) 100%
        );
        transform: translate3d(0, 12px, -18px) scale(0.95);
        opacity: 0.84;
        transition: transform 0.24s cubic-bezier(0.22, 1.22, 0.36, 1), opacity 0.24s ease;
      }
      .choice-card.c3d-card.card-focused:not(:disabled):not(.activating) .c3d-cast-shadow {
        transform: translate3d(0, 32px, -36px) scale(1.14);
        opacity: 0.94;
      }
      @media (hover: hover) and (pointer: fine) {
        .choice-card.c3d-card:hover:not(:disabled):not(.activating) .c3d-cast-shadow {
          transform: translate3d(0, 32px, -36px) scale(1.14);
          opacity: 0.94;
        }
      }

      /* 6. 6-ГРАННОЕ ТЕЛО КАРТЫ (ТОЛЩИНА 7px) */
      .c3d-body {
        position: relative;
        width: 100%;
        height: 100%;
        transform-style: preserve-3d;
        transform: rotateX(var(--tilt-rx, 0deg)) rotateY(var(--tilt-ry, 0deg));
      }

      /* Плавное 3D-покачивание на тач-экранах при фокусе */
      .choice-card.c3d-card.card-focused:not(.c3d-tilting):not(.activating):not(:disabled) .c3d-body {
        animation: c3dTouchSway 2.8s ease-in-out infinite;
      }
      @keyframes c3dTouchSway {
        0%, 100% { transform: rotateX(4deg) rotateY(-8deg); }
        25% { transform: rotateX(-3deg) rotateY(4deg); }
        50% { transform: rotateX(-4deg) rotateY(8deg); }
        75% { transform: rotateX(3deg) rotateY(-4deg); }
      }

      /* 4 реальных боковых торца толщиной 7px */
      .c3d-edge {
        position: absolute;
        pointer-events: none;
        backface-visibility: visible;
      }
      .c3d-edge-left {
        left: 0;
        top: 5px;
        bottom: 5px;
        width: 7px;
        transform-origin: left center;
        transform: translateZ(-3.5px) rotateY(-90deg);
        background: linear-gradient(90deg, #07080a 0%, #2e3540 36%, #505a68 62%, #111418 100%);
      }
      .c3d-edge-right {
        right: 0;
        top: 5px;
        bottom: 5px;
        width: 7px;
        transform-origin: right center;
        transform: translateZ(-3.5px) rotateY(90deg);
        background: linear-gradient(90deg, #111418 0%, #505a68 38%, #2e3540 64%, #07080a 100%);
      }
      .c3d-edge-top {
        top: 0;
        left: 5px;
        right: 5px;
        height: 7px;
        transform-origin: center top;
        transform: translateZ(-3.5px) rotateX(90deg);
        background: linear-gradient(180deg, #07080a 0%, #2e3540 36%, #505a68 62%, #111418 100%);
      }
      .c3d-edge-bottom {
        bottom: 0;
        left: 5px;
        right: 5px;
        height: 7px;
        transform-origin: center bottom;
        transform: translateZ(-3.5px) rotateX(-90deg);
        background: linear-gradient(180deg, #111418 0%, #505a68 38%, #2e3540 64%, #07080a 100%);
      }

      /* Бирюзовый металлический отлив торцов для .priority-card */
      .choice-card.c3d-card.priority-card .c3d-edge-left {
        background: linear-gradient(90deg, #0a1f1e 0%, #1b7a70 36%, #5eead4 62%, #091817 100%);
      }
      .choice-card.c3d-card.priority-card .c3d-edge-right {
        background: linear-gradient(90deg, #091817 0%, #5eead4 38%, #1b7a70 64%, #0a1f1e 100%);
      }
      .choice-card.c3d-card.priority-card .c3d-edge-top {
        background: linear-gradient(180deg, #0a1f1e 0%, #1b7a70 36%, #5eead4 62%, #091817 100%);
      }
      .choice-card.c3d-card.priority-card .c3d-edge-bottom {
        background: linear-gradient(180deg, #091817 0%, #5eead4 38%, #1b7a70 64%, #0a1f1e 100%);
      }

      /* 7. ЛИЦЕВАЯ ГРАНЬ (РОЯЛЬНО-ЧЁРНЫЙ ГЛЯНЕЦ) */
      .c3d-face-front {
        position: absolute;
        inset: 0;
        border-radius: 8px;
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
        transform-style: preserve-3d;
        transform: translateZ(3.5px);
        background: linear-gradient(158deg, #1d2229 0%, #0c0e12 34%, #040507 68%, #12161c 100%);
        box-shadow:
          inset 0 1px 0 rgba(255, 255, 255, 0.28),
          inset 0 -1px 0 rgba(0, 0, 0, 0.92),
          inset 0 0 0 1px rgba(96, 108, 124, 0.32);
        padding: 5px;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 3px;
      }

      .c3d-face-front > * {
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
      }

      .choice-card.c3d-card.priority-card .c3d-face-front {
        background: linear-gradient(158deg, #122628 0%, #091114 36%, #040709 70%, #0d1d1f 100%);
        box-shadow:
          inset 0 1px 0 rgba(153, 246, 228, 0.36),
          inset 0 -1px 0 rgba(0, 0, 0, 0.94),
          inset 0 0 0 1px rgba(45, 212, 191, 0.56);
      }

      .c3d-bevel {
        position: absolute;
        inset: 3px;
        border-radius: 6px;
        border: 1px solid rgba(255, 255, 255, 0.08);
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.09);
        pointer-events: none;
        z-index: 1;
        transform: translateZ(0.4px);
      }
      .choice-card.c3d-card.priority-card .c3d-bevel {
        border-color: rgba(45, 212, 191, 0.24);
      }

      /* Верхняя техническая полоса */
      .c3d-header {
        position: relative;
        z-index: 2;
        height: 11px;
        padding: 0 2px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-shrink: 0;
        transform: translateZ(2px);
      }
      .c3d-tag {
        font-family: 'Courier New', Consolas, monospace;
        font-size: 7.5px;
        font-weight: 700;
        letter-spacing: 0.9px;
        text-transform: uppercase;
        color: rgba(210, 218, 226, 0.66);
        line-height: 1;
      }
      .choice-card.c3d-card.priority-card .c3d-tag {
        color: #7ee8d8;
      }

      .c3d-dot {
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: #c9a368;
        box-shadow: 0 0 5px rgba(201, 163, 104, 0.65);
        flex-shrink: 0;
      }
      .choice-card.c3d-card.c3d-type-move .c3d-dot {
        background: #7aa2b8;
        box-shadow: 0 0 5px rgba(122, 162, 184, 0.65);
      }
      .choice-card.c3d-card.priority-card .c3d-dot {
        background: #2dd4bf;
        box-shadow: 0 0 7px rgba(45, 212, 191, 0.92);
      }

      /* Утопленный слот под 2D-арт */
      .c3d-art-well {
        position: relative;
        z-index: 2;
        width: 88%;
        margin: 0 auto;
        aspect-ratio: 1 / 1;
        border-radius: 5px;
        overflow: hidden;
        flex-shrink: 0;
        transform: translateZ(1px);
        background: #060709;
        box-shadow:
          inset 0 4px 10px rgba(0, 0, 0, 0.92),
          inset 0 0 0 1px rgba(0, 0, 0, 0.9),
          0 1px 0 rgba(255, 255, 255, 0.11);
      }
      .c3d-art-well .card-icon-frame {
        position: relative;
        z-index: 1;
        width: 100%;
        height: 100%;
        border-radius: 0;
        background-color: #0e0d0c;
        transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .choice-card.c3d-card.card-focused:not(:disabled):not(.activating) .c3d-art-well .card-icon-frame {
        transform: scale(1.06);
      }
      @media (hover: hover) and (pointer: fine) {
        .choice-card.c3d-card:hover:not(:disabled):not(.activating) .c3d-art-well .card-icon-frame {
          transform: scale(1.06);
        }
      }

      .c3d-art-vignette {
        position: absolute;
        inset: 0;
        z-index: 2;
        pointer-events: none;
        box-shadow:
          inset 0 4px 10px rgba(0, 0, 0, 0.82),
          inset 0 0 12px rgba(0, 0, 0, 0.65);
      }
      .c3d-art-gloss {
        position: absolute;
        inset: 0;
        z-index: 3;
        pointer-events: none;
        background: linear-gradient(
          132deg,
          rgba(255, 255, 255, 0.16) 0%,
          rgba(255, 255, 255, 0.04) 32%,
          rgba(255, 255, 255, 0) 54%,
          rgba(180, 210, 230, 0.04) 100%
        );
      }

      /* Нижняя табличка подписи */
      .c3d-plate {
        position: relative;
        z-index: 2;
        flex: 1;
        min-height: 0;
        overflow: hidden;
        width: 100%;
        transform: translateZ(2.5px);
        background: linear-gradient(180deg, rgba(20, 24, 30, 0.94) 0%, rgba(6, 8, 10, 0.98) 100%);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 4px;
        padding: 2px 3px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1);
      }
      .choice-card.c3d-card.priority-card .c3d-plate {
        border-color: rgba(45, 212, 191, 0.28);
        background: linear-gradient(180deg, rgba(12, 28, 30, 0.95) 0%, rgba(5, 11, 13, 0.98) 100%);
      }
      .c3d-plate .choice-caption {
        font-family: 'Georgia', serif;
        font-size: 10px;
        line-height: 1.1;
        color: #f3ece0;
        min-height: 0;
        margin: 0;
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.95);
      }
      #neighbor-choice-overlay .c3d-plate .choice-caption,
      #loot-cards-row .c3d-plate .choice-caption {
        font-size: 11px;
      }
      .choice-card.c3d-card.priority-card .c3d-plate .choice-caption {
        color: #99f6e4;
        text-shadow: 0 0 8px rgba(45, 212, 191, 0.55);
      }

      /* Живой динамический глянцевый блик */
      .c3d-gloss-sheen {
        pointer-events: none;
        position: absolute;
        inset: 0;
        border-radius: 7px;
        z-index: 5;
        transform: translateZ(3.2px);
        background:
          radial-gradient(
            circle at var(--glare-x, 50%) var(--glare-y, 24%),
            rgba(255, 255, 255, 0.25) 0%,
            rgba(255, 255, 255, 0.08) 25%,
            rgba(255, 255, 255, 0) 60%
          ),
          linear-gradient(
            118deg,
            rgba(255, 255, 255, 0) calc(var(--sheen-pos, 28%) - 18%),
            rgba(255, 255, 255, 0.14) var(--sheen-pos, 28%),
            rgba(255, 255, 255, 0) calc(var(--sheen-pos, 28%) + 18%)
          );
      }

      /* Контурный свет */
      .c3d-rim-light {
        pointer-events: none;
        position: absolute;
        inset: 0;
        border-radius: 8px;
        z-index: 6;
        transform: translateZ(3.6px);
        opacity: 0;
        box-shadow:
          inset 0 0 0 1.5px rgba(236, 196, 126, 0.78),
          0 0 16px rgba(236, 196, 126, 0.34);
        transition: opacity 0.18s ease;
      }
      .choice-card.c3d-card.priority-card .c3d-rim-light {
        opacity: 0.42;
        box-shadow:
          inset 0 0 0 1.5px rgba(94, 234, 212, 0.92),
          0 0 18px rgba(45, 212, 191, 0.44);
      }
      .choice-card.c3d-card.card-focused:not(:disabled):not(.activating) .c3d-rim-light {
        opacity: 1;
      }
      @media (hover: hover) and (pointer: fine) {
        .choice-card.c3d-card:hover:not(:disabled):not(.activating) .c3d-rim-light {
          opacity: 1;
        }
      }

      /* 8. РУБАШКА КАРТЫ (ВИДНА ПРИ 3D-ПЕРЕВОРОТЕ) */
      .c3d-face-back {
        position: absolute;
        inset: 0;
        border-radius: 8px;
        backface-visibility: hidden;
        -webkit-backface-visibility: hidden;
        pointer-events: none;
        transform: translateZ(-3.5px) rotateY(180deg);
        background:
          repeating-linear-gradient(
            -45deg,
            rgba(255, 255, 255, 0.03) 0px,
            rgba(255, 255, 255, 0.03) 2px,
            transparent 2px,
            transparent 7px
          ),
          radial-gradient(circle at 50% 45%, #222832 0%, #0b0d11 65%, #040507 100%);
        border: 1px solid rgba(128, 142, 160, 0.42);
        box-shadow:
          inset 0 0 0 5px #07090b,
          inset 0 0 0 6px rgba(201, 163, 104, 0.32);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .choice-card.c3d-card.priority-card .c3d-face-back {
        border-color: rgba(45, 212, 191, 0.56);
        box-shadow:
          inset 0 0 0 5px #070c0d,
          inset 0 0 0 6px rgba(45, 212, 191, 0.42);
      }
      .c3d-back-emblem {
        width: 44px;
        height: 44px;
        border-radius: 50%;
        border: 1px solid rgba(201, 163, 104, 0.45);
        background: radial-gradient(circle, rgba(201, 163, 104, 0.14) 0%, rgba(0, 0, 0, 0.4) 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        color: rgba(215, 175, 115, 0.72);
        font-size: 20px;
      }
      .choice-card.c3d-card.priority-card .c3d-back-emblem {
        border-color: rgba(45, 212, 191, 0.62);
        color: rgba(94, 234, 212, 0.85);
      }

      /* 9. 3D-АНИМАЦИИ С ТОЧНЫМИ ИМЕНАМИ ИЗ index.html */
      @keyframes cardDeal {
        0% {
          opacity: 0;
          transform: translate3d(0, 86px, -108px) rotateX(48deg) rotateY(180deg) rotateZ(-10deg) scale(0.68);
        }
        62% {
          opacity: 1;
          transform: translate3d(0, -10px, 24px) rotateX(8deg) rotateY(-12deg) rotateZ(2deg) scale(1.03);
        }
        100% {
          opacity: 1;
          transform:
            translate3d(0, var(--c3d-deal-y, 0px), var(--c3d-deal-z, 0px))
            rotateX(var(--c3d-deal-rx, 18deg))
            rotateY(var(--c3d-ry, 0deg))
            rotateZ(var(--c3d-rot, 0deg))
            scale(1);
        }
      }

      @keyframes cardActivateFan {
        0% {
          transform: translate3d(0, -40px, 82px) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(1.22);
          opacity: 1;
        }
        42% {
          transform: translate3d(0, -74px, 128px) rotateX(26deg) rotateY(5deg) rotateZ(0deg) scale(1.24);
          opacity: 0.94;
        }
        100% {
          transform: translate3d(0, -130px, 188px) rotateX(46deg) rotateY(6deg) rotateZ(0deg) scale(0.95);
          opacity: 0;
        }
      }

      @keyframes cardRecover {
        0% {
          opacity: 0;
          transform: translate3d(0, 22px, -34px) rotateX(28deg) scale(0.92);
        }
        100% {
          opacity: 1;
          transform:
            translate3d(0, var(--c3d-deal-y, 0px), var(--c3d-deal-z, 0px))
            rotateX(var(--c3d-deal-rx, 18deg))
            rotateY(var(--c3d-ry, 0deg))
            rotateZ(var(--c3d-rot, 0deg))
            scale(1);
        }
      }
    `;
    document.head.appendChild(style);
  }

  /* --------------------------------------------------------------------------
   * 2. ПРУЖИННАЯ 3D-ФИЗИКА НАКЛОНА ЗА КУРСОРОМ (rAF ТОЛЬКО ПО ТРЕБОВАНИЮ)
   * ------------------------------------------------------------------------ */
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
        targetRx: 0,
        targetRy: 0,
        targetGx: 50,
        targetGy: 24,
        targetSheen: 28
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
  }

  function resetTiltImmediately(btn) {
    const st = tiltStates.get(btn);
    if (st) {
      st.active = false;
      st.rx = 0;
      st.ry = 0;
      st.gx = 50;
      st.gy = 24;
      st.sheen = 28;
      st.targetRx = 0;
      st.targetRy = 0;
      st.targetGx = 50;
      st.targetGy = 24;
      st.targetSheen = 28;
    }
    btn.style.setProperty("--tilt-rx", "0deg");
    btn.style.setProperty("--tilt-ry", "0deg");
    btn.style.setProperty("--glare-x", "50%");
    btn.style.setProperty("--glare-y", "24%");
    btn.style.setProperty("--sheen-pos", "28%");
    btn.classList.remove("c3d-tilting");
    tiltingCards.delete(btn);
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

      const k = st.active ? 0.22 : 0.16;
      st.rx += (st.targetRx - st.rx) * k;
      st.ry += (st.targetRy - st.ry) * k;
      st.gx += (st.targetGx - st.gx) * k;
      st.gy += (st.targetGy - st.gy) * k;
      st.sheen += (st.targetSheen - st.sheen) * k;

      if (!st.active && Math.abs(st.rx) < 0.08 && Math.abs(st.ry) < 0.08) {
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

    // При клике/активации сбрасываем тилт, чтобы бросок cardActivateFan шёл ровно
    btn.addEventListener("pointerdown", () => {
      if (btn.classList.contains("activating") || btn.disabled) {
        resetTiltImmediately(btn);
      }
    }, { passive: true });

    btn.addEventListener("click", () => {
      resetTiltImmediately(btn);
    }, true);

    if (!canHoverFine) return;

    btn.addEventListener("pointermove", (e) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      if (btn.disabled || btn.classList.contains("activating")) {
        resetTiltImmediately(btn);
        return;
      }
      const bodyEl = btn.querySelector(".c3d-body");
      const rect = (bodyEl || btn).getBoundingClientRect();
      if (!rect || rect.width <= 0 || rect.height <= 0) return;

      const nx = clamp(((e.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
      const ny = clamp(((e.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);

      const st = getOrCreateTiltState(btn);
      st.active = true;
      st.targetRx = -ny * 17;
      st.targetRy = nx * 19;
      st.targetGx = 50 + nx * 42;
      st.targetGy = 50 + ny * 42;
      st.targetSheen = 50 + (nx * 0.65 + ny * 0.35) * 48;

      btn.classList.add("c3d-tilting");
      tiltingCards.add(btn);
      ensureTiltRaf();
    }, { passive: true });

    const onLeave = () => {
      const st = tiltStates.get(btn);
      if (!st) return;
      st.active = false;
      st.targetRx = 0;
      st.targetRy = 0;
      st.targetGx = 50;
      st.targetGy = 25;
      st.targetSheen = 28;
      tiltingCards.add(btn);
      ensureTiltRaf();
    };

    btn.addEventListener("pointerleave", onLeave, { passive: true });
    btn.addEventListener("pointercancel", onLeave, { passive: true });
  }

  /* --------------------------------------------------------------------------
   * 3. 3D-ВЕЕР И ПОСТРОЕНИЕ 6-ГРАННОЙ КАРТЫ БЕЗ ПЕРЕСОЗДАНИЯ <button>
   * ------------------------------------------------------------------------ */
  function getDeckFanPose(idx, total) {
    if (total <= 1) return { rot: 0, y: 0, z: 4, rx: 18, ry: 0 };
    if (total === 2) {
      return idx === 0
        ? { rot: -4.5, y: 4, z: -4, rx: 20, ry: 8 }
        : { rot: 4.5, y: 4, z: -4, rx: 20, ry: -8 };
    }
    if (idx === 0) return { rot: -6.8, y: 9, z: -10, rx: 21, ry: 11 };
    if (idx === 1) return { rot: 0, y: 0, z: 4, rx: 18, ry: 0 };
    return { rot: 6.8, y: 9, z: -10, rx: 21, ry: -11 };
  }

  function applyFanPoseVars(btn, meta, idx, total) {
    const isPriority = btn.classList.contains("priority-card");
    if (meta && meta.isDeck) {
      const pose = getDeckFanPose(idx, total);
      const dealY = isPriority ? pose.y - 10 : pose.y;
      const dealZ = isPriority ? pose.z + 18 : pose.z;
      const dealRx = isPriority ? 11 : pose.rx;
      btn.style.setProperty("--c3d-rot", `${pose.rot}deg`);
      btn.style.setProperty("--c3d-y", `${pose.y}px`);
      btn.style.setProperty("--c3d-z", `${pose.z}px`);
      btn.style.setProperty("--c3d-rx", `${pose.rx}deg`);
      btn.style.setProperty("--c3d-ry", `${pose.ry}deg`);
      btn.style.setProperty("--c3d-deal-y", `${dealY}px`);
      btn.style.setProperty("--c3d-deal-z", `${dealZ}px`);
      btn.style.setProperty("--c3d-deal-rx", `${dealRx}deg`);
    } else {
      const restRx = meta ? meta.restRx : 7;
      const isDialog = meta && meta.type === "dialog";
      const dealY = isDialog && isPriority ? -10 : 0;
      const dealZ = isDialog && isPriority ? 18 : 0;
      const dealRx = isDialog && isPriority ? 6 : restRx;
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

  function upgradeCard(btn, metaOverride, idx = 0, total = 1) {
    if (!btn || btn.nodeType !== 1) return btn;
    const meta = resolveMetaForCard(btn, metaOverride);
    const isPriority = btn.classList.contains("priority-card");
    const tagText = isPriority ? meta.priorityLabel : meta.label;

    if (btn.dataset.c3dBuilt === "1") {
      // Обновляем только метку и позу веера (если карта уже перестроена)
      const tagEl = btn.querySelector(".c3d-tag");
      if (tagEl && tagEl.textContent !== tagText) tagEl.textContent = tagText;
      applyFanPoseVars(btn, meta, idx, total);
      return btn;
    }

    // Извлекаем родные узлы (переносим без клонирования, сохраняя inline-стили спрайта)
    const iconFrame = btn.querySelector(".card-icon-frame");
    const captionEl = btn.querySelector(".choice-caption");

    // Очищаем старые оболочки (.card-inner, .card-back)
    while (btn.firstChild) {
      btn.removeChild(btn.firstChild);
    }

    btn.classList.add("c3d-card", `c3d-type-${meta.type}`);
    btn.dataset.c3dBuilt = "1";

    // 1. Падающая тень
    const castShadow = document.createElement("div");
    castShadow.className = "c3d-cast-shadow";
    castShadow.setAttribute("aria-hidden", "true");

    // 2. 6-гранный 3D-корпус
    const body = document.createElement("div");
    body.className = "c3d-body";

    // 4 торца толщиной 7px
    ["left", "right", "top", "bottom"].forEach((side) => {
      const edge = document.createElement("div");
      edge.className = `c3d-edge c3d-edge-${side}`;
      edge.setAttribute("aria-hidden", "true");
      body.appendChild(edge);
    });

    // Лицевая грань
    const front = document.createElement("div");
    front.className = "c3d-face-front";

    const bevel = document.createElement("div");
    bevel.className = "c3d-bevel";
    bevel.setAttribute("aria-hidden", "true");

    const header = document.createElement("div");
    header.className = "c3d-header";
    const tag = document.createElement("span");
    tag.className = "c3d-tag";
    tag.textContent = tagText;
    const dot = document.createElement("span");
    dot.className = "c3d-dot";
    dot.setAttribute("aria-hidden", "true");
    header.appendChild(tag);
    header.appendChild(dot);

    const artWell = document.createElement("div");
    artWell.className = "c3d-art-well";
    if (iconFrame) artWell.appendChild(iconFrame);
    const artVignette = document.createElement("div");
    artVignette.className = "c3d-art-vignette";
    artVignette.setAttribute("aria-hidden", "true");
    const artGloss = document.createElement("div");
    artGloss.className = "c3d-art-gloss";
    artGloss.setAttribute("aria-hidden", "true");
    artWell.appendChild(artVignette);
    artWell.appendChild(artGloss);

    const plate = document.createElement("div");
    plate.className = "c3d-plate";
    if (captionEl) plate.appendChild(captionEl);

    const glossSheen = document.createElement("div");
    glossSheen.className = "c3d-gloss-sheen";
    glossSheen.setAttribute("aria-hidden", "true");

    const rimLight = document.createElement("div");
    rimLight.className = "c3d-rim-light";
    rimLight.setAttribute("aria-hidden", "true");

    front.appendChild(bevel);
    front.appendChild(header);
    front.appendChild(artWell);
    front.appendChild(plate);
    front.appendChild(glossSheen);
    front.appendChild(rimLight);

    // Рубашка
    const back = document.createElement("div");
    back.className = "c3d-face-back";
    back.setAttribute("aria-hidden", "true");
    const emblem = document.createElement("div");
    emblem.className = "c3d-back-emblem";
    emblem.textContent = "★";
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
   * 4. НАБЛЮДАТЕЛИ НА 5 КОНТЕЙНЕРАХ И ИНИЦИАЛИЗАЦИЯ
   * ------------------------------------------------------------------------ */
  function attachObservers() {
    CONTAINER_IDS.forEach((id) => {
      const container = document.getElementById(id);
      if (!container || container.dataset.c3dObserved === "1") return;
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
    refreshAll
  };

  function init() {
    injectStyles();
    attachObservers();
    refreshAll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();