(function () {
  "use strict";

  if (window.__KOLA_TIME_SYSTEM_LOADED__) return;
  window.__KOLA_TIME_SYSTEM_LOADED__ = true;

  const START_DAY = 1;
  const START_MINUTES = 210; // 03:30
  const MINUTES_PER_DAY = 1440;
  const REAL_SECONDS_PER_GAME_DAY = 1800; // 30 real minutes
  const BASE_GAME_MINUTES_PER_REAL_SEC = MINUTES_PER_DAY / REAL_SECONDS_PER_GAME_DAY; // 0.8
  const TICK_INTERVAL_MS = 200;

  const PHASE_LABELS = {
    night: "Ночь",
    early_morning: "Раннее утро",
    day: "День",
    evening: "Вечер"
  };

  let day = START_DAY;
  let dayMinutes = START_MINUTES;
  let totalMinutes = START_MINUTES;

  let running = false;
  let intervalId = null;
  let lastTickMs = nowMs();

  const pauseReasons = new Set(["menu"]);
  let lastPausedFlag = true;

  let slowdownActive = false;
  let slowdownMult = 0.25;

  const listeners = {
    minute: new Set(),
    phase: new Set(),
    day: new Set(),
    pause: new Set()
  };

  function nowMs() {
    if (typeof performance !== "undefined" && typeof performance.now === "function") {
      return performance.now();
    }
    return Date.now();
  }

  function computePhase(minsFloat) {
    const m = Math.floor(((minsFloat % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY);
    if (m < 360) return "night";
    if (m < 540) return "early_morning";
    if (m < 1080) return "day";
    return "evening";
  }

  function formatTime(minsFloat) {
    const m = Math.floor(((minsFloat % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY);
    const hh = Math.floor(m / 60);
    const mm = m % 60;
    return String(hh).padStart(2, "0") + ":" + String(mm).padStart(2, "0");
  }

  function emit(eventName, payload) {
    const bucket = listeners[eventName];
    if (!bucket || bucket.size === 0) return;
    const snapshot = Array.from(bucket);
    for (let i = 0; i < snapshot.length; i++) {
      try {
        snapshot[i](payload);
      } catch (_) {}
    }
  }

  function isElementVisible(el) {
    if (!el) return false;
    try {
      if (el.classList && (el.classList.contains("visible") || el.classList.contains("open"))) {
        return true;
      }
      if (typeof window.getComputedStyle === "function") {
        const style = window.getComputedStyle(el);
        if (style) {
          const disp = style.display;
          const vis = style.visibility;
          const op = style.opacity;
          if (disp !== "none" && vis !== "hidden" && op !== "0" && parseFloat(op) !== 0) {
            return true;
          }
        }
      }
    } catch (_) {}
    return false;
  }

  function isAutoPaused() {
    try {
      if (typeof document !== "undefined" && document.hidden === true) {
        return true;
      }
    } catch (_) {}

    try {
      if (window.DiaryModule && typeof window.DiaryModule.isOpen === "function" && window.DiaryModule.isOpen()) {
        return true;
      }
    } catch (_) {}

    try {
      if (window.GameSettings && typeof window.GameSettings.isOpen === "function" && window.GameSettings.isOpen()) {
        return true;
      }
    } catch (_) {}

    try {
      if (typeof document !== "undefined" && typeof document.getElementById === "function") {
        const settingsModal = document.getElementById("settings-modal");
        if (settingsModal && isElementVisible(settingsModal)) {
          return true;
        }
        const preloaderOverlay = document.getElementById("preloader-overlay");
        if (preloaderOverlay && preloaderOverlay.classList && preloaderOverlay.classList.contains("visible")) {
          return true;
        }
      }
    } catch (_) {}

    return false;
  }

  function isPaused() {
    return !running || pauseReasons.size > 0 || isAutoPaused();
  }

  function checkPauseEvent() {
    const pausedNow = isPaused();
    if (pausedNow !== lastPausedFlag) {
      lastPausedFlag = pausedNow;
      emit("pause", {
        paused: pausedNow,
        reasons: Array.from(pauseReasons)
      });
    }
    return pausedNow;
  }

  function buildStateSnapshot() {
    const wholeMins = Math.floor(((dayMinutes % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY);
    const hours = Math.floor(wholeMins / 60);
    const minutes = wholeMins % 60;
    const phase = computePhase(dayMinutes);
    return {
      day: day,
      hours: hours,
      minutes: minutes,
      floatMinutes: dayMinutes,
      totalMinutes: totalMinutes,
      formattedTime: formatTime(dayMinutes),
      phase: phase,
      phaseLabel: PHASE_LABELS[phase] || "Ночь",
      running: running,
      paused: isPaused(),
      pauseReasons: Array.from(pauseReasons),
      slowdownActive: slowdownActive,
      slowdownMult: slowdownMult
    };
  }

  function applyDeltaMinutes(deltaMin) {
    if (!Number.isFinite(deltaMin) || deltaMin <= 0) return;

    const prevWholeMin = Math.floor(dayMinutes);
    const prevPhase = computePhase(dayMinutes);
    const prevDay = day;

    dayMinutes += deltaMin;
    totalMinutes += deltaMin;

    while (dayMinutes >= MINUTES_PER_DAY) {
      dayMinutes -= MINUTES_PER_DAY;
      day += 1;
    }

    const nextWholeMin = Math.floor(dayMinutes);
    const nextPhase = computePhase(dayMinutes);
    const nextDay = day;

    if (nextWholeMin !== prevWholeMin || nextDay !== prevDay) {
      emit("minute", buildStateSnapshot());
    }

    if (nextPhase !== prevPhase) {
      emit("phase", {
        prevPhase: prevPhase,
        phase: nextPhase,
        state: buildStateSnapshot()
      });
    }

    if (nextDay !== prevDay) {
      emit("day", {
        prevDay: prevDay,
        day: nextDay,
        state: buildStateSnapshot()
      });
    }
  }

  function syncNow() {
    const now = nowMs();
    if (checkPauseEvent()) {
      lastTickMs = now;
      return;
    }

    const rawDtSec = Math.max(0, (now - lastTickMs) / 1000);
    lastTickMs = now;

    const dtSec = Math.min(1.0, rawDtSec);
    if (dtSec <= 0) return;

    const speedMult = slowdownActive ? slowdownMult : 1.0;
    const deltaGameMin = dtSec * BASE_GAME_MINUTES_PER_REAL_SEC * speedMult;
    applyDeltaMinutes(deltaGameMin);
  }

  function step() {
    syncNow();
  }

  function start() {
    running = true;
    lastTickMs = nowMs();
    if (intervalId === null) {
      intervalId = setInterval(step, TICK_INTERVAL_MS);
    }
    checkPauseEvent();
  }

  function stop() {
    syncNow();
    running = false;
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
    checkPauseEvent();
  }

  function reset(opts) {
    const options = opts && typeof opts === "object" ? opts : {};
    day = START_DAY;
    dayMinutes = START_MINUTES;
    totalMinutes = START_MINUTES;
    slowdownActive = false;
    pauseReasons.clear();
    if (options.startPaused === true) {
      const pauseKey = typeof options.pauseKey === "string" && options.pauseKey.trim()
        ? options.pauseKey.trim()
        : "menu";
      pauseReasons.add(pauseKey);
    }
    lastTickMs = nowMs();
    checkPauseEvent();
  }

  function pause(key) {
    const reason = typeof key === "string" && key.trim() ? key.trim() : "manual";
    syncNow();
    pauseReasons.add(reason);
    lastTickMs = nowMs();
    checkPauseEvent();
  }

  function resume(key) {
    const reason = typeof key === "string" && key.trim() ? key.trim() : "manual";
    pauseReasons.delete(reason);
    if (pauseReasons.size === 0) {
      lastTickMs = nowMs();
    }
    checkPauseEvent();
  }

  function clearPauses() {
    pauseReasons.clear();
    lastTickMs = nowMs();
    checkPauseEvent();
  }

  function getPauseReasons() {
    return Array.from(pauseReasons);
  }

  function setSlowdown(active, mult) {
    syncNow();
    slowdownActive = Boolean(active);
    if (mult !== undefined) {
      const num = Number(mult);
      if (Number.isFinite(num)) {
        slowdownMult = Math.max(0.05, Math.min(1.0, num));
      }
    }
  }

  function isSlowdownActive() {
    return slowdownActive;
  }

  function getDay() {
    return day;
  }

  function getHours() {
    const wholeMins = Math.floor(((dayMinutes % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY);
    return Math.floor(wholeMins / 60);
  }

  function getMinutes() {
    const wholeMins = Math.floor(((dayMinutes % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY);
    return wholeMins % 60;
  }

  function getFloatMinutes() {
    syncNow();
    return dayMinutes;
  }

  function getTotalMinutes() {
    syncNow();
    return totalMinutes;
  }

  function getFormattedTime() {
    return formatTime(dayMinutes);
  }

  function getPhase() {
    return computePhase(dayMinutes);
  }

  function getPhaseLabel() {
    const phase = computePhase(dayMinutes);
    return PHASE_LABELS[phase] || "Ночь";
  }

  function getState() {
    return buildStateSnapshot();
  }

  function advanceMinutes(mins) {
    const num = Number(mins);
    if (!Number.isFinite(num) || num <= 0) return;
    lastTickMs = nowMs();
    applyDeltaMinutes(num);
  }

  function on(eventName, cb) {
    if (typeof cb !== "function") return;
    if (!listeners[eventName]) return;
    listeners[eventName].add(cb);
  }

  function off(eventName, cb) {
    if (!listeners[eventName]) return;
    listeners[eventName].delete(cb);
  }

  if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
    document.addEventListener("visibilitychange", function () {
      lastTickMs = nowMs();
      checkPauseEvent();
    });
  }

  window.TimeSystem = {
    BASE_MINUTES_PER_REAL_SEC: BASE_GAME_MINUTES_PER_REAL_SEC,
    START_DAY: START_DAY,
    START_MINUTES: START_MINUTES,
    start: start,
    stop: stop,
    reset: reset,
    pause: pause,
    resume: resume,
    clearPauses: clearPauses,
    isPaused: isPaused,
    getPauseReasons: getPauseReasons,
    setSlowdown: setSlowdown,
    isSlowdownActive: isSlowdownActive,
    getDay: getDay,
    getHours: getHours,
    getMinutes: getMinutes,
    getFloatMinutes: getFloatMinutes,
    getTotalMinutes: getTotalMinutes,
    getFormattedTime: getFormattedTime,
    getPhase: getPhase,
    getPhaseLabel: getPhaseLabel,
    getState: getState,
    advanceMinutes: advanceMinutes,
    on: on,
    off: off
  };
})();