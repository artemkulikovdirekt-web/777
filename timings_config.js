// КОНФИГ И ЗАГРУЗЧИК ТАЙМИНГОВ KOLA PATHOGEN
// Все значения задаются строго в СЕКУНДАХ — удобно править вручную или через timings_editor.html.
// При запуске игры синхронно выставляются значения по умолчанию, затем автоматически подгружается timings_config.json.

(function () {
  "use strict";

  var CONFIG_URL = "timings_config.json";

  function createDefaultTimings() {
    return {
      // Если true — значения fmv.preVideoSec и fmv.postVideoHoldSec из этого конфига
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
        "b2_p1_30": { fadeSec: 0.86, holdSec: 2.2 } // Сосед 17 на спуске со 2 на 1 этаж в 9-этажке
      }
    };
  }

  function isPlainObject(val) {
    return Boolean(val) && typeof val === "object" && !Array.isArray(val);
  }

  function toValidSec(val, fallbackSec) {
    if (val === null || val === undefined || val === "") return fallbackSec;
    var num = Number(val);
    if (!Number.isFinite(num) || num < 0) return fallbackSec;
    return num;
  }

  function mergeNumericMap(baseMap, incomingMap) {
    var result = {};
    var key;
    for (key in baseMap) {
      if (Object.prototype.hasOwnProperty.call(baseMap, key)) {
        result[key] = baseMap[key];
      }
    }
    if (isPlainObject(incomingMap)) {
      for (key in incomingMap) {
        if (Object.prototype.hasOwnProperty.call(incomingMap, key)) {
          var fallback = Object.prototype.hasOwnProperty.call(result, key) ? result[key] : undefined;
          var parsed = toValidSec(incomingMap[key], fallback);
          if (parsed !== undefined) {
            result[key] = parsed;
          }
        }
      }
    }
    return result;
  }

  function mergeWindowEvent(baseWe, incomingWe) {
    var result = {
      window2:  { fadeSec: baseWe.window2.fadeSec,  holdSec: baseWe.window2.holdSec },
      stool:    { fadeSec: baseWe.stool.fadeSec,    holdSec: baseWe.stool.holdSec, waitAudio: Boolean(baseWe.stool.waitAudio) },
      climb:    { fadeSec: baseWe.climb.fadeSec,    holdSec: baseWe.climb.holdSec, waitAudio: Boolean(baseWe.climb.waitAudio) },
      inWindow: { fadeSec: baseWe.inWindow.fadeSec, holdSec: baseWe.inWindow.holdSec },
      audioMaxWaitSec: baseWe.audioMaxWaitSec
    };

    if (!isPlainObject(incomingWe)) return result;

    if (Object.prototype.hasOwnProperty.call(incomingWe, "audioMaxWaitSec")) {
      result.audioMaxWaitSec = toValidSec(incomingWe.audioMaxWaitSec, result.audioMaxWaitSec);
    }

    var key;
    for (key in incomingWe) {
      if (!Object.prototype.hasOwnProperty.call(incomingWe, key) || key === "audioMaxWaitSec") continue;
      var stepIn = incomingWe[key];
      if (!isPlainObject(stepIn)) continue;

      var stepBase = isPlainObject(result[key]) ? result[key] : { fadeSec: 0.45, holdSec: 0.0 };
      var mergedStep = {
        fadeSec: toValidSec(stepIn.fadeSec, stepBase.fadeSec),
        holdSec: toValidSec(stepIn.holdSec, stepBase.holdSec)
      };

      if (typeof stepIn.waitAudio === "boolean") {
        mergedStep.waitAudio = stepIn.waitAudio;
      } else if (Object.prototype.hasOwnProperty.call(stepBase, "waitAudio")) {
        mergedStep.waitAudio = Boolean(stepBase.waitAudio);
      }

      result[key] = mergedStep;
    }

    return result;
  }

  function normalizePerScene(basePerScene, incomingPerScene) {
    var result = {};
    var key;

    if (!isPlainObject(incomingPerScene)) {
      for (key in basePerScene) {
        if (Object.prototype.hasOwnProperty.call(basePerScene, key)) {
          result[key] = {
            fadeSec: basePerScene[key].fadeSec,
            holdSec: basePerScene[key].holdSec
          };
        }
      }
      return result;
    }

    for (key in incomingPerScene) {
      if (!Object.prototype.hasOwnProperty.call(incomingPerScene, key)) continue;
      var entry = incomingPerScene[key];
      if (!isPlainObject(entry)) continue;

      var cleanEntry = {};
      if (Object.prototype.hasOwnProperty.call(entry, "fadeSec")) {
        var f = toValidSec(entry.fadeSec, undefined);
        if (f !== undefined) cleanEntry.fadeSec = f;
      }
      if (Object.prototype.hasOwnProperty.call(entry, "holdSec")) {
        var h = toValidSec(entry.holdSec, undefined);
        if (h !== undefined) cleanEntry.holdSec = h;
      }
      if (Object.prototype.hasOwnProperty.call(cleanEntry, "fadeSec") || Object.prototype.hasOwnProperty.call(cleanEntry, "holdSec")) {
        result[key] = cleanEntry;
      }
    }

    return result;
  }

  function applyTimingsData(data) {
    if (!isPlainObject(data)) return false;

    var base = createDefaultTimings();
    var target = isPlainObject(window.KOLA_TIMINGS) ? window.KOLA_TIMINGS : createDefaultTimings();

    target.overrideSettingsMenu = typeof data.overrideSettingsMenu === "boolean"
      ? data.overrideSettingsMenu
      : base.overrideSettingsMenu;

    target.defaults = mergeNumericMap(base.defaults, data.defaults);
    target.fmv = mergeNumericMap(base.fmv, data.fmv);
    target.windowEvent = mergeWindowEvent(base.windowEvent, data.windowEvent);
    target.perScene = normalizePerScene(base.perScene, data.perScene);

    window.KOLA_TIMINGS = target;
    return true;
  }

  // 1. Синхронная инициализация значениями по умолчанию
  window.KOLA_TIMINGS = createDefaultTimings();

  function secToMs(sec, fallbackMs) {
    var fb = Number(fallbackMs);
    var safeFallback = Number.isFinite(fb) && fb >= 0 ? Math.round(fb) : 0;
    if (sec === null || sec === undefined || sec === "") return safeFallback;
    var val = Number(sec);
    if (!Number.isFinite(val)) return safeFallback;
    return Math.max(0, Math.round(val * 1000));
  }

  function getSceneTimingMs(sceneKey, defaultFadeSec, defaultHoldSec) {
    var cfg = window.KOLA_TIMINGS || {};
    var defaults = isPlainObject(cfg.defaults) ? cfg.defaults : {};
    var perScene = isPlainObject(cfg.perScene) ? cfg.perScene : null;

    var fallbackFadeMs = secToMs(defaultFadeSec, secToMs(defaults.closeupSec, 860));
    var fallbackHoldMs = secToMs(defaultHoldSec !== undefined ? defaultHoldSec : 0, 0);

    if (sceneKey && perScene && Object.prototype.hasOwnProperty.call(perScene, sceneKey)) {
      var custom = perScene[sceneKey];
      if (isPlainObject(custom)) {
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
    var cfg = window.KOLA_TIMINGS || {};
    var we = isPlainObject(cfg.windowEvent) ? cfg.windowEvent : {};
    var step = (stepName && Object.prototype.hasOwnProperty.call(we, stepName) && isPlainObject(we[stepName]))
      ? we[stepName]
      : {};

    return {
      fadeMs: secToMs(step.fadeSec, 450),
      holdMs: secToMs(step.holdSec, 0),
      waitAudio: Boolean(step.waitAudio),
      audioMaxWaitMs: secToMs(we.audioMaxWaitSec, 2000)
    };
  }

  // 2. Автоматическая и повторная загрузка timings_config.json без ошибок в консоли
  function reloadFromJson() {
    if (typeof fetch !== "function") {
      return Promise.resolve(false);
    }

    try {
      return fetch(CONFIG_URL, { cache: "no-store" })
        .then(function (response) {
          if (!response || !response.ok) return null;
          return response.json();
        })
        .then(function (jsonData) {
          if (!isPlainObject(jsonData)) return false;
          return applyTimingsData(jsonData);
        })
        .catch(function () {
          return false;
        });
    } catch (_) {
      return Promise.resolve(false);
    }
  }

  var initialReadyPromise = reloadFromJson();

  window.KolaTimings = {
    secToMs: secToMs,
    getSceneTimingMs: getSceneTimingMs,
    getWindowStepMs: getWindowStepMs,
    reloadFromJson: reloadFromJson,
    ready: initialReadyPromise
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