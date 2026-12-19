/* ============================================================================
 * KOLA PATHOGEN — peephole_factions.js
 * Автономный модуль трёх систем:
 *   1. Патруль ГО в глазке (панель текста слева + ветки отказа/замка/молчания)
 *   2. Гости у входной двери в глазке (строго без ночёвок; кости / бартер /
 *      таблеточник / мародёр с мгновенной концовкой без новых видеоассетов)
 *   3. Фракционная раздача таблеток ГО и листовок Сопротивления
 *      (скрытые счётчики, 3 состояния людей: healthy / infected / on_pills)
 * Подключается через <script src="peephole_factions.js"></script>.
 * ========================================================================== */
(function () {
  "use strict";

  if (window.__KOLA_PEEPHOLE_FACTIONS_LOADED__) return;
  window.__KOLA_PEEPHOLE_FACTIONS_LOADED__ = true;

  /* --------------------------------------------------------------------------
   * 0. ЕДИНЫЙ РЕДАКТИРУЕМЫЙ СЛОВАРЬ РЕПЛИК И ТЕКСТОВ (1980-е, коротко и сухо)
   * ------------------------------------------------------------------------ */
  const TEXTS = {
    speakers: {
      patrol: "ОПЕРАТИВНАЯ ГРУППА ГО",
      narration: "КВАРТИРА • ДВЕРЬ",
      dembel19: "ДЕМБЕЛЬ • КВ. 19",
      cop78: "МИЛИЦИОНЕР • КВ. 7–8",
      leader2930: "ЛИДЕР СОПРОТИВЛЕНИЯ • КВ. 29–30",
      resident: "ЖИЛЕЦ",
      guest: "ГОСТЬ ЗА ДВЕРЬЮ"
    },

    patrol: {
      step1: "«Гражданин! Оперативная группа штаба ГО. Идёт поквартирный учёт и выдача профилактических средств. Откройте дверь.»",
      refuseNormal: "«Не дурите, гражданин. За дверью слышны шаги — отказ от проверки оформляется как нарушение режима ЧС. Открывайте.»",
      refuseSawWindow: "«Не надо прятаться. Мы видели, как вы высовывались из окна кухни — в квартире есть жильцы. Открывайте по-хорошему.»",
      enterCalm: "«Проходим, отойдите от прохода. Быстрый осмотр помещения... Вот предписание и пять таблеток. Принимать строго по норме.»",
      enterAfterRefuse: "«Долго же вы тянули. Отойдите к стене, осмотр. Вот ваши таблетки и предписание — больше так не задерживайте.»",
      enterLeafletsSeized: "«А это что за бумажки в вещмешке? Листовки изымаем. Ещё раз попадётесь с этой дрянью — поедете в изолятор. Таблетки держите и принимайте.»",
      lieLock: "«Чёрт, совсем замки промёрзли... Ладно, некогда возиться. Просовываем предписание и пачку таблеток под дверь — подберёте, как отогреете.»",
      staySilent: "«Молчите? Хорошо. Сейчас сходим за инструментом и вскроем дверь принудительно.»",
      breachAtHome: "«Мы предупреждали! Замок сорван, оформляем протокол. Вот таблетки по предписанию — попробуйте только выкинуть.»",
      breachAtHomeLeaflets: "«Замок сорван, сами напросились! И листовки в вещмешке нашлись — забираем всё. Вот таблетки, и сидите тихо.»",
      breachAwayNotice: "Входная дверь приоткрыта, язычок замка вырван с мясом. На полу у порога лежит листок предписания и блистер таблеток ГО.",
      leaveDone: "Патруль ГО вышел на площадку и тяжёлыми шагами пошёл дальше по этажу."
    },

    guests: {
      knockNotice: "Во входную дверь снова стучат — негромко, не как патруль. Стоит глянуть в глазок.",
      safeDiceGreet: "«Сосед, это я из двадцатой. Скучно в темноте сидеть — пусти на пять минут, перекинемся в костяшки и я пойду.»",
      safeBarter27Greet: "«Здорово, сосед. Я с четвёртого, из двадцать седьмой. Принёс кое-что на обмен, пока по этажам тихо — впустишь на минутку?»",
      safeBarter19Greet: "«Открывай, свои, с девятнадцатой. Есть пара вещей на обмен, давай быстро порешаем, пока дубак не добил.»",
      onPillsGreet: "«Сосед... открой на секунду. Я не замёрз, всё ровно, просто хотел зайти... передать... или переждать минуту.»",
      killerGreet: "«Эй, открой, я твой сосед со второго, из двадцать пятой. Батарея потекла, ключи забыл. Ты вообще один в квартире?»",

      refuseCalm: "«Ну ладно, дело твоё. Не буду мешать.»",
      refusePushyBarter: "«Чего ты жмёшься? Я ж не с пустыми руками пришёл. Открой на минуту, не морозь на площадке!»",
      refusePushyKiller: "«Слышь, не закрывайся! Ты там один сидишь, я слышал. Открывай давай, по-хорошему прошу.»",

      threatPatrol: "«Ладно, ладно, понял... Вон их грузовик во дворе стоит. Не шуми, я уже ухожу.»",
      threatWeapon: "«Тише ты, дурак, убери железку! Всё, ухожу, не лезу.»",

      onPillsInside: "«Тут тепло... или нет, всё равно. Снег белый, часы стоят, а голова пустая... Я, пожалуй, пойду обратно.»",
      onPillsDropped: "Сосед выронил на пол пустой блистер от таблеток ГО, даже не заметил этого и молча вышел обратно на мороз.",

      safeLeave: "Гость коротко кивнул на прощание и вышел за дверь.",
      killerInsideBeforeLunge: "«Значит, и правда один...»",
      killerGameOver: "Вы впустили чужака в квартиру. Короткий удар в темноте, тихие шаги по комнатам — и больше вы уже не поднялись."
    },

    factions: {
      coreTabletRefuse: "«Ты мне эту отраву суёшь?! Убери, пока по зубам не получил. Иди к своим в противогазах, если им продался.»",
      dembelLeaflet: "«Держи одну листовку, прочти и передай нормальным людям. На восьмом этаже в девятиэтажке, в 29–30, сидит наш старший — сходи к нему.»",
      copLeaflet: "«Возьми листовку, только патрулю не свети. Если хочешь помочь делу — поднимайся на восьмой этаж, к старшему в 29–30.»",
      leaderLeaflets: "«Хорошо, что пришёл. Держи шесть листовок — раздай по квартирам тем, кто ещё в своём уме. На таблеточников время не трать.»",
      tabletGiven: "Жилец молча взял блистер, повертел в пальцах и закинул таблетку в рот. Взгляд почти сразу стал пустым и безразличным.",
      leafletAcceptedBarter: "«Значит, не мне одному эта химия подозрительной кажется... Спасибо. Заходи меняться — скину тебе единицу по-соседски.»",
      leafletAcceptedSimple: "«Спасибо, сосед. Спрячу подальше от глаз. Хоть кто-то правду пишет.»",
      leafletRefusedPills: "«Не надо мне твоих бумажек... Всё спокойно. Иди.»"
    },

    cards: {
      patrolOpen: "Открыть",
      patrolRefuse: "Не открывать",
      patrolLieLock: "Соврать про замок",
      patrolStaySilent: "Затаиться и молчать",
      patrolFinish: "Продолжить",
      guestLetIn: "Впустить",
      guestLetInYield: "Уступить и впустить",
      guestRefuse: "Отказать",
      guestThreatPatrol: "Пригрозить патрулём",
      guestThreatWeapon: "Пригрозить оружием",
      guestDone: "Проводить гостя",
      claimLeaflet: "Взять листовки",
      claimLeafletOne: "Взять листовку",
      giveTablet: "Дать таблетку ГО",
      giveLeaflet: "Дать листовку"
    }
  };

  /* --------------------------------------------------------------------------
   * 1. ПУЛ ВИЗИТОВ ГОСТЕЙ В ГЛАЗКЕ (СТРОГО БЕЗ НОЧЁВОК)
   * ------------------------------------------------------------------------ */
  const GUEST_ENCOUNTERS = [
    {
      id: "guest_dice_20",
      type: "safe_dice",
      slotId: "slot_1796609356507",
      name: "Сосед из кв. 20",
      building: 1,
      aptOrPair: "20",
      opponentId: 1,
      pushy: false,
      isFemale: false,
      greetText: TEXTS.guests.safeDiceGreet,
      refuseText: TEXTS.guests.refuseCalm
    },
    {
      id: "guest_barter_27",
      type: "safe_barter",
      slotId: "slot_1796609361326",
      name: "Торговец из кв. 27",
      building: 1,
      aptOrPair: "27",
      pushy: false,
      isFemale: false,
      greetText: TEXTS.guests.safeBarter27Greet,
      refuseText: TEXTS.guests.refuseCalm
    },
    {
      id: "guest_pills_21",
      type: "on_pills",
      slotId: "slot_1796609357088",
      name: "Счетовод из кв. 21",
      building: 1,
      aptOrPair: "21",
      pushy: false,
      isFemale: false,
      greetText: TEXTS.guests.onPillsGreet,
      refuseText: TEXTS.guests.refuseCalm
    },
    {
      id: "guest_barter_19",
      type: "safe_barter",
      slotId: "slot_1796609356194",
      name: "Дембель из кв. 19",
      building: 1,
      aptOrPair: "19",
      pushy: false,
      isFemale: false,
      greetText: TEXTS.guests.safeBarter19Greet,
      refuseText: TEXTS.guests.refuseCalm
    },
    {
      id: "guest_killer_b2",
      type: "killer",
      slotId: "b2_slot_1796604504746",
      name: "Незнакомец на площадке",
      building: 2,
      aptOrPair: "1-2",
      pushy: true,
      isFemale: false,
      greetText: TEXTS.guests.killerGreet,
      refuseText: TEXTS.guests.refusePushyKiller
    }
  ];

  const RESISTANCE_CORE_KEYS = new Set(["1:19", "2:7-8", "2:29-30"]);
  const NO_PILLS_DOOR_KEYS = new Set(["2:31-32"]);
  const PATROL_BREACH_DELAY_MS = 210000; // 3.5 минуты реального времени (~3 игровых часа)
  const DEFAULT_GUEST_DELAY_MS = 95000;

  /* --------------------------------------------------------------------------
   * 2. ВНУТРЕННИЕ СОСТОЯНИЯ МОДУЛЯ
   * ------------------------------------------------------------------------ */
  let bridge = null;
  let stylesInjected = false;
  let gameOverEl = null;
  let lungeRunToken = 0;

  let patrolState = createInitialPatrolState();
  let guestState = createInitialGuestState();
  let factions = createInitialFactionsState();

  function createInitialPatrolState() {
    return {
      phase: "idle", // "idle" | "peephole_step1" | "peephole_step2" | "inside" | "done"
      refusedOnce: false,
      liedAboutLock: false,
      stayedSilent: false,
      breachTimerId: null,
      breachDueAt: 0,
      breachRemainingMs: 0,
      breachPendingOnReturn: false,
      doorLockBroken: false
    };
  }

  function createInitialGuestState() {
    return {
      phase: "idle", // "idle" | "guest_step1" | "guest_step2" | "inside"
      activeGuest: null,
      pendingGuest: null,
      schedulerTimerId: null,
      schedulerDueAt: 0,
      schedulerRemainingMs: 0,
      visitedIds: new Set(),
      threatenedGuestIds: new Set(),
      lungeInProgress: false
    };
  }

  function createInitialFactionsState() {
    return {
      pillsGivenTo: new Set(),
      leafletsGivenTo: new Set(),
      leafletsRefusedBy: new Set(),
      leafletDiscountKeys: new Set(),
      leafletSourcesClaimed: {
        dembel19: false,
        cop78: false,
        leader2930: false
      },
      pillsGivenCount: 0,
      leafletsGivenCount: 0,
      resistanceCoreHostile: false
    };
  }

  /* --------------------------------------------------------------------------
   * 3. ВСПОМОГАТЕЛЬНЫЕ ХЕЛПЕРЫ МОСТА, АУДИО И СТИЛЕЙ
   * ------------------------------------------------------------------------ */
  function callBridge(name, ...args) {
    if (!bridge || typeof bridge[name] !== "function") return undefined;
    try {
      return bridge[name](...args);
    } catch (_) {
      return undefined;
    }
  }

  function getHostState() {
    const st = callBridge("getState");
    return st && typeof st === "object" ? st : {};
  }

  function isPlayerOutside() {
    const st = getHostState();
    return Boolean(
      st.logicalRoom === "landing" ||
      st.logicalRoom === "street_hub" ||
      st.activeBuilding === 2
    );
  }

  function isDomModalVisible(id) {
    if (typeof document === "undefined") return false;
    const el = document.getElementById(id);
    if (!el) return false;
    if (el.classList && (el.classList.contains("visible") || el.classList.contains("open") || el.classList.contains("active"))) {
      return true;
    }
    if (el.style && el.style.display && el.style.display !== "none") {
      return true;
    }
    try {
      if (typeof window.getComputedStyle === "function") {
        const cs = window.getComputedStyle(el);
        if (cs && cs.display !== "none" && cs.visibility !== "hidden" && Number(cs.opacity) !== 0) {
          return true;
        }
      }
    } catch (_) {}
    return false;
  }

  function isHostBusyForEvent() {
    const st = getHostState();
    return Boolean(
      callBridge("isUiBusy") ||
      st.isWalking ||
      st.backBtnTarget ||
      st.inPeepholeDialog ||
      st.neighborInsideForDice ||
      st.inGasMasksPeephole ||
      st.gasMasksInApartment ||
      isActivePeepholeEvent() ||
      isDomModalVisible("inventory-screen") ||
      isDomModalVisible("brochure-modal") ||
      isDomModalVisible("loot-center-modal") ||
      isDomModalVisible("barter-modal") ||
      isDomModalVisible("ochko-modal-wrap") ||
      isDomModalVisible("settings-modal") ||
      (window.DiaryModule && typeof window.DiaryModule.isOpen === "function" && window.DiaryModule.isOpen()) ||
      (window.GameSettings && typeof window.GameSettings.isOpen === "function" && window.GameSettings.isOpen()) ||
      (window.EconomyBarter && typeof window.EconomyBarter.isBarterOpen === "function" && window.EconomyBarter.isBarterOpen())
    );
  }

  function setDialogSideLeft(enabled) {
    if (typeof document !== "undefined" && document.body) {
      document.body.classList.toggle("dialog-side-left", Boolean(enabled));
    }
    if (window.DialogUI && typeof window.DialogUI.setTempSide === "function") {
      window.DialogUI.setTempSide(enabled ? "left" : null);
    }
  }

  function playLowThumpAudio() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.exponentialRampToValueAtTime(28, now + 0.24);
      gain.gain.setValueAtTime(0.95, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
      setTimeout(() => {
        try { ctx.close(); } catch (_) {}
      }, 450);
    } catch (_) {}
  }

  function injectStyles() {
    if (stylesInjected || typeof document === "undefined" || !document.head) return;
    if (document.getElementById("peephole-factions-styles")) {
      stylesInjected = true;
      return;
    }
    const style = document.createElement("style");
    style.id = "peephole-factions-styles";
    style.textContent = `
      /* Резкий рывок камеры при нападении мародёра (0 новых видеоассетов) */
      #stage-16x9.killer-lunge #npc-layer,
      #stage-16x9.killer-lunge .scene-slot.current,
      #npc-layer.killer-lunge {
        transform-origin: 50% 42% !important;
        transform: scale(1.38) !important;
        transition: transform 0.16s cubic-bezier(0.15, 0.85, 0.35, 1) !important;
      }

      /* Мгновенный чёрный экран конца игры */
      #kola-gameover-overlay {
        position: absolute;
        inset: 0;
        z-index: 140;
        background: #000000;
        display: none;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 22px;
        padding: 36px;
        text-align: center;
        color: #e6dccb;
        font-family: 'Georgia', serif;
      }
      #kola-gameover-overlay.visible {
        display: flex;
      }
      .pf-go-title {
        font-size: 32px;
        letter-spacing: 4px;
        text-transform: uppercase;
        color: #c84b31;
        text-shadow: 0 2px 14px rgba(200, 75, 49, 0.45);
      }
      .pf-go-reason {
        max-width: 620px;
        font-size: 16.5px;
        line-height: 1.5;
        color: #dfd3c0;
      }
      .pf-go-actions {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 16px;
        margin-top: 8px;
      }
      .pf-go-btn {
        cursor: pointer;
        padding: 10px 26px;
        background: #14110e;
        color: #e6dccb;
        border: 1px solid rgba(168, 138, 98, 0.55);
        border-radius: 4px;
        font: bold 14px 'Georgia', serif;
        letter-spacing: 0.4px;
        transition: border-color 0.16s ease, background 0.16s ease, color 0.16s ease;
      }
      .pf-go-btn:hover {
        background: #1f1a15;
        border-color: #2dd4bf;
        color: #99f6e4;
      }
    `;
    document.head.appendChild(style);
    stylesInjected = true;
  }

  /* --------------------------------------------------------------------------
   * 4. ЭКРАН КОНЦА ИГРЫ (#kola-gameover-overlay)
   * ------------------------------------------------------------------------ */
  function showGameOver(reasonText) {
    injectStyles();
    if (typeof document === "undefined") return;
    const host = document.getElementById("stage-16x9") || document.body;
    if (!host) return;

    if (window.TimeSystem && typeof window.TimeSystem.pause === "function") {
      try { window.TimeSystem.pause("gameover"); } catch (_) {}
    }
    if (window.HandsModule && typeof window.HandsModule.hideWatch === "function") {
      try { window.HandsModule.hideWatch(true); } catch (_) {}
    }
    callBridge("stopDoorKnockLoop");
    callBridge("pauseLightForView");

    if (!gameOverEl || !gameOverEl.isConnected) {
      gameOverEl = document.createElement("div");
      gameOverEl.id = "kola-gameover-overlay";
      host.appendChild(gameOverEl);
    }

    gameOverEl.innerHTML = "";
    const title = document.createElement("div");
    title.className = "pf-go-title";
    title.textContent = "ВЫ ПОГИБЛИ";

    const reason = document.createElement("div");
    reason.className = "pf-go-reason";
    reason.textContent = reasonText || TEXTS.guests.killerGameOver;

    const actions = document.createElement("div");
    actions.className = "pf-go-actions";

    const restartBtn = document.createElement("button");
    restartBtn.type = "button";
    restartBtn.className = "pf-go-btn";
    restartBtn.textContent = "Начать заново";
    restartBtn.onclick = () => {
      hideGameOver();
      callBridge("restartGame");
    };

    const menuBtn = document.createElement("button");
    menuBtn.type = "button";
    menuBtn.className = "pf-go-btn";
    menuBtn.textContent = "Главное меню";
    menuBtn.onclick = () => {
      hideGameOver();
      if (bridge && typeof bridge.openMainMenuAfterDeath === "function") {
        callBridge("openMainMenuAfterDeath");
      } else {
        callBridge("openMainMenu");
      }
    };

    actions.appendChild(restartBtn);
    actions.appendChild(menuBtn);
    gameOverEl.appendChild(title);
    gameOverEl.appendChild(reason);
    gameOverEl.appendChild(actions);
    gameOverEl.classList.add("visible");
  }

  function hideGameOver() {
    if (typeof document !== "undefined") {
      const stage = document.getElementById("stage-16x9");
      const npcLayer = document.getElementById("npc-layer");
      if (stage) stage.classList.remove("killer-lunge");
      if (npcLayer) npcLayer.classList.remove("killer-lunge");
    }
    if (gameOverEl) {
      gameOverEl.classList.remove("visible");
    }
    if (window.TimeSystem && typeof window.TimeSystem.resume === "function") {
      try { window.TimeSystem.resume("gameover"); } catch (_) {}
    }
  }

  /* --------------------------------------------------------------------------
   * 5. СИСТЕМА 1 — ПАТРУЛЬ ГО В ГЛАЗКЕ
   * ------------------------------------------------------------------------ */
  function clearPatrolBreachTimer() {
    if (patrolState.breachTimerId) {
      clearTimeout(patrolState.breachTimerId);
      patrolState.breachTimerId = null;
    }
    patrolState.breachDueAt = 0;
  }

  function grantPatrolPills(qty = 5) {
    const st = getHostState();
    st.hasAdminPills = true;
    if (window.EconomyBarter && typeof window.EconomyBarter.addItem === "function") {
      window.EconomyBarter.addItem("admin_pills", qty);
    }
  }

  function confiscatePlayerLeaflets() {
    if (!window.EconomyBarter || typeof window.EconomyBarter.getItemCount !== "function") return 0;
    const cnt = window.EconomyBarter.getItemCount("leaflet");
    if (cnt > 0 && typeof window.EconomyBarter.removeItem === "function") {
      window.EconomyBarter.removeItem("leaflet", cnt);
    }
    return cnt;
  }

  function preloadPatrol() {
    if (window.MonsterRigPlayer && typeof window.MonsterRigPlayer.preload === "function") {
      return window.MonsterRigPlayer.preload({ sceneId: "slot_1796800517022", context: "hallway" }).catch(() => {});
    }
    return Promise.resolve();
  }

  async function startPatrolPeephole() {
    injectStyles();
    if (window.HandsModule && typeof window.HandsModule.hideWatch === "function") {
      try { window.HandsModule.hideWatch(false); } catch (_) {}
    }

    patrolState.phase = "peephole_step1";
    setDialogSideLeft(true);

    const st = getHostState();
    st.inGasMasksPeephole = true;

    callBridge("stopDoorKnockLoop");
    callBridge("pauseLightForView");

    const preloadPromise = preloadPatrol();

    if (st.currentScene !== "ev_peephole_lit_2") {
      await callBridge("crossfadeToScene", "ev_peephole_lit_1", false);
      await Promise.all([new Promise((r) => setTimeout(r, 220)), preloadPromise]);
      await callBridge("crossfadeToScene", "ev_peephole_lit_2", false);
      await callBridge("showNpcForContext", {
        player: "monster",
        sceneId: "slot_1796800517022",
        rigContext: "hallway",
        emotion: "neutral",
        speechMode: "talk"
      });
    } else {
      await preloadPromise;
      await callBridge("showNpcForContext", {
        player: "monster",
        sceneId: "slot_1796800517022",
        rigContext: "hallway",
        emotion: "neutral",
        speechMode: "talk"
      });
    }

    callBridge("setEventText", TEXTS.patrol.step1, {
      speaker: TEXTS.speakers.patrol,
      speakerKind: "npc"
    });
    callBridge("renderUI", true);
    callBridge("playGasMasksVoice");
  }

  async function handlePatrolOpen(isBreach = false) {
    clearPatrolBreachTimer();
    const st = getHostState();
    st.inGasMasksPeephole = false;
    st.gasMasksVisited = true;
    st.gasMasksInApartment = true;

    patrolState.phase = "inside";
    setDialogSideLeft(false);

    callBridge("stopDoorKnockLoop");
    callBridge("hideNpc");
    callBridge("resumeLightFromView");

    if (isBreach) {
      callBridge("playSnd2", "СТУК 2", 0.95);
    }
    callBridge("playSnd1", "ВХОДНАЯ ДВЕРЬ", 0.92);
    callBridge("playDoorCreakSound");

    const seized = confiscatePlayerLeaflets();
    grantPatrolPills(5);
    const patrolEmotion = (isBreach || patrolState.refusedOnce || seized > 0) ? "angry" : "neutral";

    st.logicalRoom = "entrance";
    st.isWalking = true;
    try {
      await callBridge("crossfadeToScene", "entrance", false);
      await callBridge("showNpcForContext", {
        player: "monster",
        sceneId: "slot_1796800517022",
        rigContext: "apartment",
        emotion: patrolEmotion,
        speechMode: "talk"
      });
    } finally {
      st.isWalking = false;
    }

    let msg = TEXTS.patrol.enterCalm;
    if (isBreach) {
      msg = seized > 0 ? TEXTS.patrol.breachAtHomeLeaflets : TEXTS.patrol.breachAtHome;
    } else if (seized > 0) {
      msg = TEXTS.patrol.enterLeafletsSeized;
    } else if (patrolState.refusedOnce) {
      msg = TEXTS.patrol.enterAfterRefuse;
    }

    callBridge("setEventText", msg, {
      speaker: TEXTS.speakers.patrol,
      speakerKind: "npc"
    });
    callBridge("renderUI", true);
    callBridge("playGasMasksVoice");
  }

  async function handlePatrolRefuse() {
    patrolState.refusedOnce = true;
    patrolState.phase = "peephole_step2";
    const st = getHostState();
    st.gasMasksRefused = true;

    callBridge("setNpcEmotion", "angry");
    callBridge("playGasMasksVoice");

    const msg = st.carsWindowLooked ? TEXTS.patrol.refuseSawWindow : TEXTS.patrol.refuseNormal;
    callBridge("setEventText", msg, {
      speaker: TEXTS.speakers.patrol,
      speakerKind: "npc"
    });
    callBridge("renderUI", true);
  }

  async function handlePatrolLieLock() {
    patrolState.liedAboutLock = true;
    patrolState.phase = "done";
    const st = getHostState();
    st.inGasMasksPeephole = false;
    st.gasMasksVisited = true;
    st.gasMasksInApartment = false;

    callBridge("playSnd1", "ВХОДНАЯ ДВЕРЬ", 0.92);
    callBridge("setNpcEmotion", "angry");
    callBridge("playGasMasksVoice");
    callBridge("setEventText", TEXTS.patrol.lieLock, {
      speaker: TEXTS.speakers.patrol,
      speakerKind: "npc"
    });

    grantPatrolPills(5);

    await new Promise((r) => setTimeout(r, 1150));
    setDialogSideLeft(false);
    callBridge("hideNpc");
    callBridge("resumeLightFromView");
    st.logicalRoom = "entrance";
    await callBridge("crossfadeToScene", "entrance", false);
    callBridge("renderUI", true);
    scheduleGuestVisit(DEFAULT_GUEST_DELAY_MS);
  }

  function schedulePatrolBreachReturn(delayMs = PATROL_BREACH_DELAY_MS) {
    clearPatrolBreachTimer();
    const waitMs = Math.max(1500, Number(delayMs) || PATROL_BREACH_DELAY_MS);
    patrolState.breachRemainingMs = 0;
    patrolState.breachDueAt = performance.now() + waitMs;
    patrolState.breachTimerId = setTimeout(() => {
      patrolState.breachTimerId = null;
      patrolState.breachDueAt = 0;
      if (patrolState.phase === "done") return;

      if (isPlayerOutside()) {
        patrolState.doorLockBroken = true;
        patrolState.breachPendingOnReturn = true;
        return;
      }
      if (isHostBusyForEvent()) {
        schedulePatrolBreachReturn(3000);
        return;
      }
      patrolState.doorLockBroken = true;
      handlePatrolOpen(true);
    }, waitMs);
  }

  async function handlePatrolStaySilent() {
    patrolState.stayedSilent = true;
    patrolState.phase = "idle";
    const st = getHostState();
    st.inGasMasksPeephole = false;
    st.gasMasksVisited = true;
    st.gasMasksInApartment = false;

    callBridge("setNpcEmotion", "angry");
    callBridge("playGasMasksVoice");
    callBridge("setEventText", TEXTS.patrol.staySilent, {
      speaker: TEXTS.speakers.patrol,
      speakerKind: "npc"
    });

    await new Promise((r) => setTimeout(r, 1100));
    setDialogSideLeft(false);
    callBridge("hideNpc");
    callBridge("resumeLightFromView");
    st.logicalRoom = "entrance";
    await callBridge("crossfadeToScene", "entrance", false);
    callBridge("renderUI", true);

    schedulePatrolBreachReturn(PATROL_BREACH_DELAY_MS);
  }

  function handlePatrolFinishInside() {
    patrolState.phase = "done";
    setDialogSideLeft(false);
    const st = getHostState();
    st.gasMasksInApartment = false;
    callBridge("hideNpc");
    if (window.MonsterRigPlayer && typeof window.MonsterRigPlayer.clearCache === "function") {
      try { window.MonsterRigPlayer.clearCache(); } catch (_) {}
    }
    callBridge("setEventText", TEXTS.patrol.leaveDone, {
      speaker: TEXTS.speakers.narration,
      speakerKind: "narration"
    });
    callBridge("renderUI", true);
    scheduleGuestVisit(DEFAULT_GUEST_DELAY_MS);
  }

  /* --------------------------------------------------------------------------
   * 6. СИСТЕМА 2 — ГОСТИ В ГЛАЗКЕ (БЕЗ НОЧЁВОК)
   * ------------------------------------------------------------------------ */
  function clearGuestScheduler() {
    if (guestState.schedulerTimerId) {
      clearTimeout(guestState.schedulerTimerId);
      guestState.schedulerTimerId = null;
    }
    guestState.schedulerDueAt = 0;
  }

  function pickNextGuest(guestIdOrAuto) {
    if (guestIdOrAuto && typeof guestIdOrAuto === "object") return guestIdOrAuto;
    if (typeof guestIdOrAuto === "string") {
      const found = GUEST_ENCOUNTERS.find((g) => g.id === guestIdOrAuto);
      if (found) return found;
    }
    const pool = GUEST_ENCOUNTERS.filter((g) => {
      if (guestState.visitedIds.has(g.id)) return false;
      if (g.type === "safe_barter") {
        if (!window.EconomyBarter) return false;
        if (typeof window.EconomyBarter.canNpcBarter === "function" &&
            !window.EconomyBarter.canNpcBarter(g.building, g.aptOrPair, g.slotId)) {
          return false;
        }
        if (typeof window.EconomyBarter.getProfileForNpc === "function") {
          const profile = window.EconomyBarter.getProfileForNpc(g.building, g.aptOrPair, g.slotId);
          if (!profile || !Array.isArray(profile.offers) || !profile.offers.some((o) => o.qty > 0)) {
            return false;
          }
        }
      }
      return true;
    });
    if (pool.length === 0) return null;
    return pool[0];
  }

  function triggerGuestVisit(guestIdOrAuto) {
    const chosen = pickNextGuest(guestIdOrAuto);
    if (!chosen) return false;
    if (window.NpcRigPlayer && typeof window.NpcRigPlayer.preload === "function") {
      window.NpcRigPlayer.preload({ npcId: chosen.slotId, context: "peephole" }).catch(() => {});
    }
    guestState.pendingGuest = chosen;

    if (!isPlayerOutside() && !isHostBusyForEvent()) {
      callBridge("startDoorKnockLoop");
      callBridge("setEventText", TEXTS.guests.knockNotice, {
        speaker: TEXTS.speakers.narration,
        speakerKind: "narration"
      });
      callBridge("renderUI", true);
    }
    return true;
  }

  function scheduleGuestVisit(delayMs = DEFAULT_GUEST_DELAY_MS) {
    clearGuestScheduler();
    if (guestState.pendingGuest) return;
    const nextGuest = pickNextGuest();
    if (!nextGuest) return;

    const waitMs = Math.max(5000, Number(delayMs) || DEFAULT_GUEST_DELAY_MS);
    guestState.schedulerRemainingMs = 0;
    guestState.schedulerDueAt = performance.now() + waitMs;
    guestState.schedulerTimerId = setTimeout(() => {
      guestState.schedulerTimerId = null;
      guestState.schedulerDueAt = 0;
      if (guestState.pendingGuest) return;
      if (isPlayerOutside()) {
        guestState.pendingGuest = pickNextGuest();
        return;
      }
      if (isHostBusyForEvent()) {
        scheduleGuestVisit(5000);
        return;
      }
      triggerGuestVisit();
    }, waitMs);
  }

  function hasPendingGuest() {
    return Boolean(guestState.pendingGuest);
  }

  async function startGuestPeephole(guestObj) {
    injectStyles();
    const guest = pickNextGuest(guestObj || guestState.pendingGuest);
    if (!guest) return false;

    guestState.pendingGuest = null;
    guestState.activeGuest = guest;
    guestState.phase = "guest_step1";
    guestState.visitedIds.add(guest.id);
    setDialogSideLeft(false);

    if (window.HandsModule && typeof window.HandsModule.hideWatch === "function") {
      try { window.HandsModule.hideWatch(false); } catch (_) {}
    }

    callBridge("stopDoorKnockLoop");
    callBridge("pauseLightForView");

    const preloadPromise = (window.NpcRigPlayer && typeof window.NpcRigPlayer.preload === "function")
      ? window.NpcRigPlayer.preload({ npcId: guest.slotId, context: "peephole" }).catch(() => {})
      : Promise.resolve();

    const st = getHostState();
    if (st.currentScene !== "ev_peephole_lit_2") {
      await callBridge("crossfadeToScene", "ev_peephole_lit_1", false);
      await Promise.all([new Promise((r) => setTimeout(r, 220)), preloadPromise]);
      await callBridge("crossfadeToScene", "ev_peephole_lit_2", false);
      await callBridge("showNpcForContext", {
        type: "peephole",
        npcId: guest.slotId,
        emotion: "neutral",
        speechMode: "talk"
      });
    } else {
      await preloadPromise;
      await callBridge("showNpcForContext", {
        type: "peephole",
        npcId: guest.slotId,
        emotion: "neutral",
        speechMode: "talk"
      });
    }

    callBridge("setEventText", guest.greetText, {
      speaker: guest.name || TEXTS.speakers.guest,
      speakerKind: "npc"
    });
    callBridge("renderUI", true);
    callBridge("playDoorNpcVoice", Boolean(guest.isFemale), "neutral");
    return true;
  }

  async function finishGuestScene(leaveText) {
    guestState.phase = "idle";
    guestState.activeGuest = null;
    guestState.lungeInProgress = false;

    callBridge("clearGoTakeStew");
    callBridge("hideNpc");
    callBridge("resumeLightFromView");
    const st = getHostState();
    st.logicalRoom = "entrance";
    await callBridge("crossfadeToScene", "entrance", false);
    if (leaveText) {
      callBridge("setEventText", leaveText, {
        speaker: TEXTS.speakers.narration,
        speakerKind: "narration"
      });
    }
    callBridge("renderUI", true);
    scheduleGuestVisit(DEFAULT_GUEST_DELAY_MS);
  }

  async function handleGuestRefuse() {
    const guest = guestState.activeGuest;
    if (!guest) return;

    if (!guest.pushy) {
      callBridge("setEventText", guest.refuseText || TEXTS.guests.refuseCalm, {
        speaker: guest.name || TEXTS.speakers.guest,
        speakerKind: "npc"
      });
      callBridge("playDoorNpcVoice", Boolean(guest.isFemale), "neutral");
      await new Promise((r) => setTimeout(r, 900));
      await finishGuestScene(TEXTS.guests.safeLeave);
      return;
    }

    guestState.phase = "guest_step2";
    callBridge("setNpcEmotion", "angry");
    callBridge("setEventText", guest.refuseText || TEXTS.guests.refusePushyKiller, {
      speaker: guest.name || TEXTS.speakers.guest,
      speakerKind: "npc"
    });
    callBridge("playDoorNpcVoice", Boolean(guest.isFemale), "angry");
    callBridge("renderUI", true);
  }

  async function handleGuestThreaten(kind) {
    const guest = guestState.activeGuest;
    if (!guest) return;
    if (kind === "weapon") {
      guestState.threatenedGuestIds.add(guest.id);
    }
    const line = kind === "patrol" ? TEXTS.guests.threatPatrol : TEXTS.guests.threatWeapon;
    callBridge("setNpcEmotion", "neutral");
    callBridge("setEventText", line, {
      speaker: guest.name || TEXTS.speakers.guest,
      speakerKind: "npc"
    });
    callBridge("playDoorNpcVoice", Boolean(guest.isFemale), "neutral");
    await new Promise((r) => setTimeout(r, 950));
    await finishGuestScene(TEXTS.guests.safeLeave);
  }

  async function handleGuestLetIn() {
    const guest = guestState.activeGuest;
    if (!guest || guestState.lungeInProgress) return;

    guestState.phase = "inside";
    callBridge("hideNpc");
    callBridge("resumeLightFromView");
    callBridge("playSnd1", "ВХОДНАЯ ДВЕРЬ", 0.92);
    callBridge("playDoorCreakSound");

    const st = getHostState();
    st.logicalRoom = "entrance";
    await callBridge("crossfadeToScene", "entrance", false);

    await callBridge("showNpcForContext", {
      type: "apartment",
      npcId: guest.slotId,
      emotion: "neutral",
      speechMode: "talk"
    });

    if (guest.type === "killer") {
      const myToken = ++lungeRunToken;
      guestState.lungeInProgress = true;
      callBridge("renderUI", false);
      callBridge("setEventText", TEXTS.guests.killerInsideBeforeLunge, {
        speaker: guest.name || TEXTS.speakers.guest,
        speakerKind: "npc"
      });
      callBridge("playDoorNpcVoice", Boolean(guest.isFemale), "neutral");

      // 1) Риг гостя держится 700 мс
      await new Promise((r) => setTimeout(r, 700));
      if (myToken !== lungeRunToken) return;
      // 2) Эмоция резко меняется на angry
      callBridge("setNpcEmotion", "angry");
      // 3) Рывок камеры вперёд (scale 1.38 за 160 мс) + глухой удар
      const stage = document.getElementById("stage-16x9");
      const npcLayer = document.getElementById("npc-layer");
      if (stage) stage.classList.add("killer-lunge");
      if (npcLayer) npcLayer.classList.add("killer-lunge");
      callBridge("playSnd2", "СТУК 2", 1.0);
      playLowThumpAudio();

      await new Promise((r) => setTimeout(r, 180));
      if (myToken !== lungeRunToken) return;
      // 4) Мгновенный чёрный оверлей + тихие шаги
      callBridge("hideNpc");
      callBridge("playSnd1", "ШАГИ ОБУВЬ СКРИП", 0.45);
      guestState.phase = "idle";
      guestState.activeGuest = null;
      guestState.lungeInProgress = false;
      showGameOver(TEXTS.guests.killerGameOver);
      return;
    }

    if (guest.type === "on_pills") {
      callBridge("setEventText", TEXTS.guests.onPillsInside, {
        speaker: guest.name || TEXTS.speakers.guest,
        speakerKind: "npc"
      });
      callBridge("playDoorNpcVoice", Boolean(guest.isFemale), "neutral");
      callBridge("renderUI", true);
      return;
    }

    if (guest.type === "safe_dice") {
      callBridge("renderUI", true);
      const started = callBridge("openOchkoMatch", guest.opponentId || 1);
      if (started === false) {
        // Если не хватило ставки — оставляем кнопку «Проводить гостя»
        callBridge("renderUI", true);
      }
      return;
    }

    if (guest.type === "safe_barter") {
      callBridge("renderUI", true);
      let opened = false;
      if (window.EconomyBarter && typeof window.EconomyBarter.openBarterUI === "function") {
        const discount = getBarterDiscountForNpc(guest.building, guest.aptOrPair, guest.slotId);
        opened = Boolean(window.EconomyBarter.openBarterUI({
          building: guest.building,
          aptOrPair: guest.aptOrPair,
          slotId: guest.slotId,
          npcName: guest.name,
          discount,
          onClose: () => {
            if (guestState.phase === "inside" && guestState.activeGuest && guestState.activeGuest.id === guest.id) {
              finishGuestScene(TEXTS.guests.safeLeave);
            }
          }
        }));
      }
      if (!opened) {
        callBridge("setEventText", TEXTS.guests.onPillsInside, {
          speaker: guest.name || TEXTS.speakers.guest,
          speakerKind: "npc"
        });
        callBridge("renderUI", true);
      }
    }
  }

  /* --------------------------------------------------------------------------
   * 7. КАРТОЧКИ ДЛЯ ЦЕНТРАЛЬНОГО ОВЕРЛЕЯ (#neighbor-choice-overlay)
   * ------------------------------------------------------------------------ */
  function isActivePeepholeEvent() {
    return (
      patrolState.phase === "peephole_step1" ||
      patrolState.phase === "peephole_step2" ||
      patrolState.phase === "inside" ||
      guestState.phase === "guest_step1" ||
      guestState.phase === "guest_step2" ||
      guestState.phase === "inside"
    );
  }

  function getCenterCards() {
    // 1) Патруль ГО
    if (patrolState.phase === "peephole_step1") {
      return [
        {
          id: "patrol_open", sheet: 3, icon: 12, isPriority: false,
          caption: TEXTS.cards.patrolOpen,
          action: () => handlePatrolOpen(false)
        },
        {
          id: "patrol_refuse", sheet: 2, icon: 8, isPriority: false,
          caption: TEXTS.cards.patrolRefuse,
          action: () => handlePatrolRefuse()
        }
      ];
    }

    if (patrolState.phase === "peephole_step2") {
      return [
        {
          id: "patrol_open", sheet: 3, icon: 12, isPriority: false,
          caption: TEXTS.cards.patrolOpen,
          action: () => handlePatrolOpen(false)
        },
        {
          id: "patrol_lie_lock", sheet: 3, icon: 4, isPriority: false,
          caption: TEXTS.cards.patrolLieLock,
          action: () => handlePatrolLieLock()
        },
        {
          id: "patrol_stay_silent", sheet: 2, icon: 8, isPriority: false,
          caption: TEXTS.cards.patrolStaySilent,
          action: () => handlePatrolStaySilent()
        }
      ];
    }

    if (patrolState.phase === "inside") {
      return [
        {
          id: "patrol_finish_inside", sheet: 5, icon: 6, isPriority: false,
          caption: TEXTS.cards.patrolFinish,
          action: () => handlePatrolFinishInside()
        }
      ];
    }

    // 2) Гость в глазке
    if (guestState.phase === "guest_step1") {
      return [
        {
          id: "guest_let_in", sheet: 3, icon: 12, isPriority: false,
          caption: TEXTS.cards.guestLetIn,
          action: () => handleGuestLetIn()
        },
        {
          id: "guest_refuse", sheet: 2, icon: 8, isPriority: false,
          caption: TEXTS.cards.guestRefuse,
          action: () => handleGuestRefuse()
        }
      ];
    }

    if (guestState.phase === "guest_step2") {
      const st = getHostState();
      const cards = [
        {
          id: "guest_let_in", sheet: 3, icon: 12, isPriority: false,
          caption: TEXTS.cards.guestLetInYield,
          action: () => handleGuestLetIn()
        }
      ];
      if (st.carsEventTriggered) {
        cards.push({
          id: "guest_threat_patrol", sheet: 3, icon: 4, isPriority: false,
          caption: TEXTS.cards.guestThreatPatrol,
          action: () => handleGuestThreaten("patrol")
        });
      }
      cards.push({
        id: "guest_threat_weapon", sheet: 2, icon: 8, isPriority: false,
        caption: TEXTS.cards.guestThreatWeapon,
        action: () => handleGuestThreaten("weapon")
      });
      return cards;
    }

    if (guestState.phase === "inside" && !guestState.lungeInProgress) {
      const g = guestState.activeGuest;
      const doneText = g && g.type === "on_pills" ? TEXTS.guests.onPillsDropped : TEXTS.guests.safeLeave;
      return [
        {
          id: "guest_finish_inside", sheet: 5, icon: 6, isPriority: false,
          caption: TEXTS.cards.guestDone,
          action: () => finishGuestScene(doneText)
        }
      ];
    }

    return [];
  }

  /* --------------------------------------------------------------------------
   * 8. СИСТЕМА 3 — ФРАКЦИИ: ТАБЛЕТКИ ГО И ЛИСТОВКИ СОПРОТИВЛЕНИЯ
   * ------------------------------------------------------------------------ */
  function makeDoorKey(building, aptOrPair) {
    const b = Number(building) === 2 ? 2 : 1;
    const raw = String(aptOrPair === undefined || aptOrPair === null ? "" : aptOrPair)
      .trim()
      .replace(/^b2_/, "")
      .replace(/–|—/g, "-");
    return `${b}:${raw}`;
  }

  function makeNpcKey(building, aptOrPair, slotId) {
    return `${makeDoorKey(building, aptOrPair)}:${slotId || "default"}`;
  }

  function resolveNpcEffectiveState(building, aptOrPair, slotId, npcState) {
    const npcKey = makeNpcKey(building, aptOrPair, slotId);
    if (factions.pillsGivenTo.has(npcKey)) return "on_pills";
    if (window.NpcNarrativeDB && typeof window.NpcNarrativeDB.getNpcState === "function") {
      try {
        const liveState = window.NpcNarrativeDB.getNpcState(building, aptOrPair, slotId);
        if (liveState === "healthy" || liveState === "infected" || liveState === "on_pills") {
          return liveState;
        }
      } catch (_) {}
    }
    if (slotId && window.NpcNarrativeDB && typeof window.NpcNarrativeDB.getNpcBySlotId === "function") {
      try {
        const npc = window.NpcNarrativeDB.getNpcBySlotId(slotId);
        const dbState = npc && (npc.npcState || npc.state);
        if (dbState === "healthy" || dbState === "infected" || dbState === "on_pills") {
          return dbState;
        }
      } catch (_) {}
    }
    if (typeof npcState === "string" && (npcState === "healthy" || npcState === "infected" || npcState === "on_pills")) {
      return npcState;
    }
    if (npcState && typeof npcState === "object") {
      const objState = npcState.npcState || npcState.state;
      if (objState === "healthy" || objState === "infected" || objState === "on_pills") {
        return objState;
      }
    }
    return "healthy";
  }

  function claimLeafletFromNpc(building, aptOrPair) {
    const doorKey = makeDoorKey(building, aptOrPair);
    if (factions.resistanceCoreHostile) {
      callBridge("setNpcEmotion", "angry");
      callBridge("setEventText", TEXTS.factions.coreTabletRefuse, {
        speaker: TEXTS.speakers.resident,
        speakerKind: "npc"
      });
      return { ok: false, qty: 0 };
    }

    let qty = 0;
    let text = "";
    let speaker = TEXTS.speakers.resident;

    if (doorKey === "1:19" && !factions.leafletSourcesClaimed.dembel19) {
      factions.leafletSourcesClaimed.dembel19 = true;
      qty = 1;
      text = TEXTS.factions.dembelLeaflet;
      speaker = TEXTS.speakers.dembel19;
    } else if (doorKey === "2:7-8" && !factions.leafletSourcesClaimed.cop78) {
      factions.leafletSourcesClaimed.cop78 = true;
      qty = 1;
      text = TEXTS.factions.copLeaflet;
      speaker = TEXTS.speakers.cop78;
    } else if (doorKey === "2:29-30" && !factions.leafletSourcesClaimed.leader2930) {
      factions.leafletSourcesClaimed.leader2930 = true;
      qty = 6;
      text = TEXTS.factions.leaderLeaflets;
      speaker = TEXTS.speakers.leader2930;
    } else {
      return { ok: false, qty: 0 };
    }

    if (window.EconomyBarter && typeof window.EconomyBarter.addItem === "function") {
      window.EconomyBarter.addItem("leaflet", qty);
    }
    callBridge("setNpcEmotion", "neutral");
    callBridge("playDoorNpcVoice", false, "neutral");
    callBridge("setEventText", text, { speaker, speakerKind: "npc" });
    callBridge("renderUI", true);
    return { ok: true, qty, text };
  }

  function giveTabletToNpc(building, aptOrPair, slotId, npcState) {
    const doorKey = makeDoorKey(building, aptOrPair);
    const npcKey = makeNpcKey(building, aptOrPair, slotId);

    // Попытка дать таблетку ядру Сопротивления (1:19, 2:7-8, 2:29-30)
    if (RESISTANCE_CORE_KEYS.has(doorKey)) {
      factions.resistanceCoreHostile = true;
      callBridge("setNpcEmotion", "angry");
      callBridge("playDoorNpcVoice", false, "angry");
      callBridge("setEventText", TEXTS.factions.coreTabletRefuse, {
        speaker: doorKey === "1:19"
          ? TEXTS.speakers.dembel19
          : (doorKey === "2:7-8" ? TEXTS.speakers.cop78 : TEXTS.speakers.leader2930),
        speakerKind: "npc"
      });
      callBridge("renderUI", true);
      return { ok: false, hostile: true };
    }

    if (NO_PILLS_DOOR_KEYS.has(doorKey)) return { ok: false };
    if (factions.pillsGivenTo.has(npcKey)) return { ok: false };
    if (resolveNpcEffectiveState(building, aptOrPair, slotId, npcState) === "on_pills") {
      return { ok: false };
    }

    if (window.EconomyBarter && typeof window.EconomyBarter.removeItem === "function") {
      if (!window.EconomyBarter.removeItem("admin_pills", 1)) return { ok: false };
    }

    const st = getHostState();
    st.hasAdminPills = Boolean(
      window.EconomyBarter &&
      typeof window.EconomyBarter.getItemCount === "function" &&
      window.EconomyBarter.getItemCount("admin_pills") > 0
    );

    factions.pillsGivenTo.add(npcKey);
    factions.pillsGivenCount++;

    if (slotId && window.NpcNarrativeDB && typeof window.NpcNarrativeDB.setNpcState === "function") {
      try { window.NpcNarrativeDB.setNpcState(slotId, "on_pills"); } catch (_) {}
    }

    callBridge("setNpcEmotion", "neutral");
    callBridge("setEventText", TEXTS.factions.tabletGiven, {
      speaker: TEXTS.speakers.narration,
      speakerKind: "narration"
    });
    callBridge("renderUI", true);
    return { ok: true, state: "on_pills" };
  }

  function giveLeafletToNpc(building, aptOrPair, slotId, npcState) {
    const doorKey = makeDoorKey(building, aptOrPair);
    const npcKey = makeNpcKey(building, aptOrPair, slotId);
    if (RESISTANCE_CORE_KEYS.has(doorKey)) return { ok: false };
    if (factions.leafletsGivenTo.has(npcKey)) return { ok: false };

    const npc = (slotId && window.NpcNarrativeDB && typeof window.NpcNarrativeDB.getNpcBySlotId === "function")
      ? window.NpcNarrativeDB.getNpcBySlotId(slotId)
      : null;
    const speaker = (npc && npc.speaker) ? npc.speaker : TEXTS.speakers.resident;
    const isFemale = Boolean(npc && npc.isFemale);

    const effState = resolveNpcEffectiveState(building, aptOrPair, slotId, npcState);
    if (effState === "on_pills") {
      factions.leafletsRefusedBy.add(npcKey);
      callBridge("setNpcEmotion", "neutral");
      callBridge("playDoorNpcVoice", isFemale, "neutral");
      callBridge("setEventText", TEXTS.factions.leafletRefusedPills, {
        speaker,
        speakerKind: "npc"
      });
      callBridge("renderUI", true);
      return { ok: false, refused: true };
    }

    if (window.EconomyBarter && typeof window.EconomyBarter.removeItem === "function") {
      if (!window.EconomyBarter.removeItem("leaflet", 1)) return { ok: false };
    }

    factions.leafletsGivenTo.add(npcKey);
    factions.leafletsGivenCount++;

    const canBarter = Boolean(
      window.EconomyBarter &&
      typeof window.EconomyBarter.canNpcBarter === "function" &&
      window.EconomyBarter.canNpcBarter(building, aptOrPair, slotId, effState)
    );
    if (canBarter) {
      factions.leafletDiscountKeys.add(npcKey);
    }

    const reply = canBarter ? TEXTS.factions.leafletAcceptedBarter : TEXTS.factions.leafletAcceptedSimple;
    callBridge("setNpcEmotion", "happy");
    callBridge("playDoorNpcVoice", isFemale, "neutral");
    callBridge("setEventText", reply, {
      speaker,
      speakerKind: "npc"
    });
    callBridge("renderUI", true);
    return { ok: true, discount: canBarter ? 1 : 0 };
  }

  function getBarterDiscountForNpc(building, aptOrPair, slotId) {
    const npcKey = makeNpcKey(building, aptOrPair, slotId);
    return factions.leafletDiscountKeys.has(npcKey) ? 1 : 0;
  }

  function getDoorFactionActions(building, aptOrPair, slotId, npcState) {
    const actions = [];
    const doorKey = makeDoorKey(building, aptOrPair);
    const npcKey = makeNpcKey(building, aptOrPair, slotId);
    const effState = resolveNpcEffectiveState(building, aptOrPair, slotId, npcState);

    const pillsCount = window.EconomyBarter && typeof window.EconomyBarter.getItemCount === "function"
      ? window.EconomyBarter.getItemCount("admin_pills")
      : 0;
    const leafletsCount = window.EconomyBarter && typeof window.EconomyBarter.getItemCount === "function"
      ? window.EconomyBarter.getItemCount("leaflet")
      : 0;

    // 1) Получение листовок от ядра Сопротивления
    if (!factions.resistanceCoreHostile) {
      if (doorKey === "1:19" && !factions.leafletSourcesClaimed.dembel19) {
        actions.push({
          id: "claim_leaflet", sheet: 3, icon: 4, isPriority: false,
          caption: TEXTS.cards.claimLeafletOne,
          action: () => claimLeafletFromNpc(building, aptOrPair)
        });
      } else if (doorKey === "2:7-8" && !factions.leafletSourcesClaimed.cop78) {
        actions.push({
          id: "claim_leaflet", sheet: 3, icon: 4, isPriority: false,
          caption: TEXTS.cards.claimLeafletOne,
          action: () => claimLeafletFromNpc(building, aptOrPair)
        });
      } else if (doorKey === "2:29-30" && !factions.leafletSourcesClaimed.leader2930) {
        actions.push({
          id: "claim_leaflet", sheet: 3, icon: 4, isPriority: false,
          caption: TEXTS.cards.claimLeaflet,
          action: () => claimLeafletFromNpc(building, aptOrPair)
        });
      }
    }

    // 2) Передача таблетки ГО (разрешаем предложить и ядру Сопротивления, чтобы сработал конфликт)
    if (pillsCount > 0 && effState !== "on_pills" && !NO_PILLS_DOOR_KEYS.has(doorKey) && !factions.pillsGivenTo.has(npcKey)) {
      if (!(RESISTANCE_CORE_KEYS.has(doorKey) && factions.resistanceCoreHostile)) {
        actions.push({
          id: "give_tablet", sheet: 3, icon: 4, isPriority: false,
          caption: TEXTS.cards.giveTablet,
          action: () => giveTabletToNpc(building, aptOrPair, slotId, effState)
        });
      }
    }

    // 3) Передача листовки Сопротивления (только обычным жильцам)
    if (leafletsCount > 0 && !RESISTANCE_CORE_KEYS.has(doorKey) && !factions.leafletsGivenTo.has(npcKey) && !factions.leafletsRefusedBy.has(npcKey)) {
      actions.push({
        id: "give_leaflet", sheet: 3, icon: 4, isPriority: false,
        caption: TEXTS.cards.giveLeaflet,
        action: () => giveLeafletToNpc(building, aptOrPair, slotId, effState)
      });
    }

    return actions;
  }

  /* --------------------------------------------------------------------------
   * 9. ПАУЗА ТАЙМЕРОВ И ПЕРЕХОДЫ В КВАРТИРУ / ИЗ КВАРТИРЫ
   * ------------------------------------------------------------------------ */
  function pauseTimers() {
    const now = performance.now();
    if (patrolState.breachTimerId) {
      patrolState.breachRemainingMs = Math.max(0, patrolState.breachDueAt - now);
      clearTimeout(patrolState.breachTimerId);
      patrolState.breachTimerId = null;
    }
    if (guestState.schedulerTimerId) {
      guestState.schedulerRemainingMs = Math.max(0, guestState.schedulerDueAt - now);
      clearTimeout(guestState.schedulerTimerId);
      guestState.schedulerTimerId = null;
    }
  }

  function resumeTimers() {
    if (patrolState.breachRemainingMs > 0 && patrolState.phase !== "done") {
      const rem = patrolState.breachRemainingMs;
      patrolState.breachRemainingMs = 0;
      schedulePatrolBreachReturn(rem);
    }
    if (guestState.schedulerRemainingMs > 0 && !guestState.pendingGuest) {
      const rem = guestState.schedulerRemainingMs;
      guestState.schedulerRemainingMs = 0;
      scheduleGuestVisit(rem);
    }
  }

  function onEnterApartment() {
    if (patrolState.breachPendingOnReturn) {
      patrolState.breachPendingOnReturn = false;
      patrolState.doorLockBroken = true;
      patrolState.phase = "done";
      grantPatrolPills(5);
      callBridge("setEventText", TEXTS.patrol.breachAwayNotice, {
        speaker: TEXTS.speakers.narration,
        speakerKind: "narration"
      });
      callBridge("renderUI", true);
      scheduleGuestVisit(DEFAULT_GUEST_DELAY_MS);
      return;
    }

    if (guestState.pendingGuest && !isHostBusyForEvent()) {
      callBridge("startDoorKnockLoop");
      callBridge("setEventText", TEXTS.guests.knockNotice, {
        speaker: TEXTS.speakers.narration,
        speakerKind: "narration"
      });
      callBridge("renderUI", true);
    }
  }

  function onLeaveApartment() {
    setDialogSideLeft(false);
  }

  /* --------------------------------------------------------------------------
   * 10. ИНИЦИАЛИЗАЦИЯ, СБРОС И ПУБЛИЧНЫЙ API window.PeepholeFactions
   * ------------------------------------------------------------------------ */
  function init(hostBridge) {
    bridge = hostBridge && typeof hostBridge === "object" ? hostBridge : null;
    injectStyles();

    if (window.TimeSystem && typeof window.TimeSystem.on === "function") {
      window.TimeSystem.on("pause", (payload) => {
        if (payload && payload.paused) pauseTimers();
        else resumeTimers();
      });
    }
    return window.PeepholeFactions;
  }

  function onOchkoMatchFinished() {
    if (guestState.phase === "inside" && guestState.activeGuest && guestState.activeGuest.type === "safe_dice") {
      finishGuestScene(TEXTS.guests.safeLeave);
    }
  }

  function reset() {
    lungeRunToken++;
    clearPatrolBreachTimer();
    clearGuestScheduler();
    setDialogSideLeft(false);
    hideGameOver();

    patrolState = createInitialPatrolState();
    guestState = createInitialGuestState();
    factions = createInitialFactionsState();
  }

  function isDoorLockBroken() {
    return Boolean(patrolState.doorLockBroken);
  }

  function getHiddenStats() {
    return {
      pillsGivenCount: factions.pillsGivenCount,
      leafletsGivenCount: factions.leafletsGivenCount,
      doorLockBroken: Boolean(patrolState.doorLockBroken),
      resistanceCoreHostile: Boolean(factions.resistanceCoreHostile)
    };
  }

  window.PeepholeFactions = {
    TEXTS,
    GUEST_ENCOUNTERS,
    init,
    reset,
    isActivePeepholeEvent,
    getCenterCards,
    preloadPatrol,
    startPatrolPeephole,
    startGuestPeephole,
    triggerGuestVisit,
    hasPendingGuest,
    scheduleGuestVisit,
    scheduleNextGuestVisit: scheduleGuestVisit,
    onEnterApartment,
    onLeaveApartment,
    onOchkoMatchFinished,
    getDoorFactionActions,
    getBarterDiscountForNpc,
    claimLeafletFromNpc,
    giveTabletToNpc,
    giveLeafletToNpc,
    isDoorLockBroken,
    getHiddenStats,
    showGameOver,
    hideGameOver
  };
})();