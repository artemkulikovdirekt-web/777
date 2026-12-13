// КОНФИГ ТАЙМИНГОВ KOLA PATHOGEN
// Все значения задаются строго в СЕКУНДАХ — удобно править вручную в любом редакторе.

(function () {
  "use strict";

  window.KOLA_TIMINGS = {
    // Если true — значения fmv.preVideoSec и fmv.postVideoHoldSec из этого файла
    // имеют приоритет над сохранёнными кнопками в окне «Настройки».
    // Если false — приоритет у выбранных значений в «Настройках» внутри игры.
    overrideSettingsMenu: true,

    // Базовые длительности переходов по умолчанию (в секундах)
    defaults: {
      apartmentStepSec: 0.86, // шаг между комнатами в квартире
      stairStepSec: 0.86,     // обычный шаг по лестнице (5-этажка и 9-этажка)
      streetStepSec: 0.86,    // обычный шаг по улице (колонка и путь к 9-этажке)
      closeupSec: 0.86        // крупные планы / события
    },

    // Тайминги вокруг FMV-видеопереходов (в секундах)
    fmv: {
      preVideoSec: 0.20,      // длительность картинки прямо перед видео (сек)
      postVideoHoldSec: 0.20, // пауза на картинке сразу после видео (сек)
      videoFadeInSec: 0.10,   // плавное появление видео (сек)
      videoFadeOutSec: 0.16   // плавное исчезновение видео (сек)
    },

    // Событие «Посмотреть в окно» по шагам (в секундах)
    windowEvent: {
      window2:  { fadeSec: 0.45, holdSec: 0.0 },                    // окно 2.jpg
      stool:    { fadeSec: 0.45, holdSec: 0.35, waitAudio: false }, // Табуретка 1/2
      climb:    { fadeSec: 0.45, holdSec: 0.35, waitAudio: false }, // вылазит в окно 1/2/3
      inWindow: { fadeSec: 0.45, holdSec: 0.45 },                   // В окне 1/2 (старт метели)
      audioMaxWaitSec: 2.0 // максимум ожидания звука, если waitAudio: true
    },

    // Точечная настройка ЛЮБОЙ конкретной картинки: { fadeSec: 0.5, holdSec: 0.0 }
    // Если указать только одно из полей, второе возьмётся из значения по умолчанию.
    perScene: {
      // Примеры (раскомментируйте нужную строку для точечной правки):
      // "p1_10": { fadeSec: 0.18, holdSec: 0 },
      // "street_4": { fadeSec: 0.45, holdSec: 0 },
      // "b2_path_8": { fadeSec: 0.20, holdSec: 0 },
      "b2_p1_30": { fadeSec: 0.86, holdSec: 2.2 } // Сосед 17 на спуске со 2 на 1 этаж в 9-этажке
    }
  };

  function secToMs(sec, fallbackMs) {
    const fb = Number(fallbackMs);
    const safeFallback = Number.isFinite(fb) && fb >= 0 ? Math.round(fb) : 0;
    if (sec === null || sec === undefined || sec === "") return safeFallback;
    const val = Number(sec);
    if (!Number.isFinite(val)) return safeFallback;
    return Math.max(0, Math.round(val * 1000));
  }

  function getSceneTimingMs(sceneKey, defaultFadeSec, defaultHoldSec) {
    const cfg = window.KOLA_TIMINGS || {};
    const defaults = (cfg.defaults && typeof cfg.defaults === "object") ? cfg.defaults : {};
    const perScene = (cfg.perScene && typeof cfg.perScene === "object") ? cfg.perScene : null;

    const fallbackFadeMs = secToMs(defaultFadeSec, secToMs(defaults.closeupSec, 860));
    const fallbackHoldMs = secToMs(defaultHoldSec !== undefined ? defaultHoldSec : 0, 0);

    if (sceneKey && perScene && Object.prototype.hasOwnProperty.call(perScene, sceneKey)) {
      const custom = perScene[sceneKey];
      if (custom && typeof custom === "object") {
        return {
          fadeMs: secToMs(custom.fadeSec, fallbackFadeMs),
          holdMs: secToMs(custom.holdSec, fallbackHoldMs)
        };
      }
    }

    return {
      fadeMs: fallbackFadeMs,
      holdMs: fallbackHoldMs
    };
  }

  function getWindowStepMs(stepName) {
    const cfg = window.KOLA_TIMINGS || {};
    const we = (cfg.windowEvent && typeof cfg.windowEvent === "object") ? cfg.windowEvent : {};
    const step = (stepName && Object.prototype.hasOwnProperty.call(we, stepName) && we[stepName] && typeof we[stepName] === "object")
      ? we[stepName]
      : {};

    return {
      fadeMs: secToMs(step.fadeSec, 450),
      holdMs: secToMs(step.holdSec, 0),
      waitAudio: Boolean(step.waitAudio),
      audioMaxWaitMs: secToMs(we.audioMaxWaitSec, 2000)
    };
  }

  window.KolaTimings = {
    secToMs: secToMs,
    getSceneTimingMs: getSceneTimingMs,
    getWindowStepMs: getWindowStepMs
  };

  /*
   * ШПАРГАЛКА ПО КЛЮЧАМ СЦЕН (для раздела perScene):
   * - 5-этажка вниз:            p1_1 .. p1_18      (видео после p1_3, p1_6, p1_10, p1_14)
   * - 5-этажка вверх:           p2_1 .. p2_14      (видео после p2_3, p2_6, p2_9, p2_12)
   * - 9-этажка вниз:            b2_p1_1 .. b2_p1_34 (Сосед 17 на b2_p1_30)
   * - 9-этажка вверх:           b2_p2_1 .. b2_p2_34
   * - Улица к колонке:          street_1 .. street_16 (колонка на street_8; видео вместо street_5, street_10, street_14)
   * - Путь к 9-этажке и обратно: b2_path_1 .. b2_path_20 (девятина после b2_path_8; видео вместо b2_path_12, b2_path_17)
   */
})();