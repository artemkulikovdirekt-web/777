/* ============================================================================
 * KOLA PATHOGEN — economy_barter.js
 * Автономный модуль экономики, бартера (22 торгующих + 12 неторгующих NPC),
 * интеграции кубиков из localStorage («Очко») и состояний выживания героя.
 * Подключается через <script src="economy_barter.js"></script>.
 * ========================================================================== */
(function () {
  "use strict";

  if (window.__KOLA_ECONOMY_BARTER_LOADED__) return;
  window.__KOLA_ECONOMY_BARTER_LOADED__ = true;

  /* --------------------------------------------------------------------------
   * 1. СПРАВОЧНИК ПРЕДМЕТОВ И КУБИКОВ
   * ------------------------------------------------------------------------ */
  const ITEMS_CATALOG = {
    // Свет / топливо
    candle: {
      id: "candle", name: "Восковая свеча", category: "light",
      value: 2, tradable: true, special: false, usable: true,
      sheet: 1, icon: 7,
      desc: "Восковая свеча — даёт ровный свет в темноте."
    },
    kerosene: {
      id: "kerosene", name: "Керосин", category: "light",
      value: 4, tradable: true, special: false, usable: true,
      sheet: 3, icon: 9,
      desc: "Бутылка керосина для заправки керосиновой лампы (+10 мин света)."
    },
    kerosene_lamp: {
      id: "kerosene_lamp", name: "Керосиновая лампа", category: "light",
      value: 0, tradable: false, special: true, usable: true,
      sheet: 1, icon: 7,
      desc: "Надёжная керосиновая лампа. Работает на керосине и освещает всю комнату."
    },
    gasoline: {
      id: "gasoline", name: "Канистра бензина", category: "light",
      value: 18, tradable: true, special: true, usable: false,
      sheet: 3, icon: 9,
      desc: "Полная канистра бензина — бесценное топливо для генератора или транспорта."
    },

    // Еда
    potato: {
      id: "potato", name: "Картошка (порция)", category: "food",
      value: 2, tradable: true, special: false, usable: true,
      sheet: 2, icon: 14,
      desc: "Порция картошки — простой перекус или разменная монета."
    },
    stew: {
      id: "stew", name: "Тушёнка", category: "food",
      value: 6, tradable: true, special: false, usable: true,
      sheet: 2, icon: 3,
      desc: "Банка армейской тушёнки — ценная еда и твёрдая валюта в посёлке."
    },
    sweets: {
      id: "sweets", name: "Сладости", category: "food",
      value: 6, tradable: true, special: false, usable: true,
      sheet: 2, icon: 13,
      desc: "Сгущёнка и конфеты — быстро бодрят (+2 ч без сна) и ценятся редко."
    },
    coffee: {
      id: "coffee", name: "Кофе", category: "food",
      value: 6, tradable: true, special: false, usable: true,
      sheet: 1, icon: 2,
      desc: "Крепкий молотый кофе — прогоняет сонливость (+5 ч бодрости)."
    },

    // Медицина
    bandage: {
      id: "bandage", name: "Бинт", category: "med",
      value: 2, tradable: true, special: false, usable: true,
      sheet: 3, icon: 5,
      desc: "Стерильный бинт — останавливает кровотечение и закрывает рану."
    },
    iodine: {
      id: "iodine", name: "Йод", category: "med",
      value: 2, tradable: true, special: false, usable: true,
      sheet: 3, icon: 6,
      desc: "Флакон йода — обеззараживает рану и снимает риск заражения и жара."
    },
    valerian: {
      id: "valerian", name: "Настой валерианы", category: "med",
      value: 2, tradable: true, special: false, usable: true,
      sheet: 1, icon: 2,
      desc: "Успокоительный настой — позволяет уснуть раньше наступления усталости."
    },
    paracetamol: {
      id: "paracetamol", name: "Парацетамол", category: "med",
      value: 2, tradable: true, special: false, usable: true,
      sheet: 3, icon: 4,
      desc: "Жаропонижающие таблетки — снимают озноб и жар."
    },
    alcohol: {
      id: "alcohol", name: "Спирт 70%", category: "med",
      value: 12, tradable: true, special: true, usable: false,
      sheet: 1, icon: 2,
      desc: "Медицинский спирт 70% — редчайшее средство для дезинфекции и обмена."
    },

    // Фракционные (не участвуют в бартере)
    admin_pills: {
      id: "admin_pills", name: "Таблетки ГО", category: "faction",
      value: 0, tradable: false, special: false, usable: false,
      sheet: 3, icon: 4,
      desc: "Белые таблетки без маркировки от оперативной группы штаба ЧС."
    },
    leaflet: {
      id: "leaflet", name: "Листовка Сопротивления", category: "faction",
      value: 0, tradable: false, special: false, usable: false,
      sheet: 3, icon: 4,
      desc: "Сложенная листовка Сопротивления с предупреждением о таблетках ГО."
    }
  };

  const CORE_ITEM_IDS = new Set(["candle", "potato", "stew"]);

  const EXTRA_ITEM_IDS = [
    "kerosene", "kerosene_lamp", "gasoline",
    "sweets", "coffee",
    "bandage", "iodine", "valerian", "paracetamol", "alcohol",
    "admin_pills", "leaflet"
  ];

  const DICE_CATALOG = [
    { index: 0, name: "Берёзовый кубик",          tier: 1, value: 0.5 },
    { index: 1, name: "Олений рог",               tier: 2, value: 1   },
    { index: 2, name: "Моржовый бивень",          tier: 2, value: 1   },
    { index: 3, name: "Китовое ребро",            tier: 2, value: 1   },
    { index: 4, name: "Эвдиалитовый кубик",       tier: 3, value: 2   },
    { index: 5, name: "Астрофиллитовый кубик",    tier: 3, value: 2   },
    { index: 6, name: "Шерловый кубик",           tier: 3, value: 2   },
    { index: 7, name: "Редкий минеральный кубик", tier: 3, value: 2   }
  ];

  const DEFAULT_OWNED_COUNTS = [6, 0, 0, 0, 0, 0, 0, 0];
  const MIN_DICE_TOTAL = 6;
  const KEROSENE_REFILL_MS = 600000; // 10 реальных минут

  const ICON_SHEETS = {
    1: "ИКОНКИ.jpg",
    2: "ИКОНКИ 2.jpg",
    3: "ИКОНКИ 3.jpg",
    4: "иконки 4.jpg",
    5: "иконки 5.jpg"
  };

  const SHEET_METRICS = {
    1: { colX: [1.8, 21.4, 41.0, 60.6, 80.2], rowY: [7.2, 38.8, 70.3], boxW: 18.0, boxH: 25.0 },
    2: { colX: [2.0, 21.8, 41.8, 61.8, 81.6], rowY: [7.5, 39.0, 70.5], boxW: 16.4, boxH: 22.0 },
    3: { colX: [2.1, 21.9, 41.8, 61.7, 81.6], rowY: [7.4, 39.0, 70.6], boxW: 16.2, boxH: 21.8 },
    4: { colX: [2.0, 21.8, 41.6, 61.5, 81.3], rowY: [6.4, 38.0, 69.8], boxW: 16.6, boxH: 22.2 },
    5: { colX: [2.0, 21.8, 41.6, 61.5, 81.3], rowY: [6.4, 38.0, 69.8], boxW: 16.6, boxH: 22.2 }
  };

  /* --------------------------------------------------------------------------
   * 2. БАЗА БАРТЕРА (22 ТОРГУЮЩИХ + 12 НЕТОРГУЮЩИХ = 34 ЖИЛЬЦА)
   *    Итоговые остатки по всем 22 NPC:
   *      14 свечей, 4 керосина, 1 лампа, 1 бензин,
   *      4 картошки, 2 тушёнки, 2 сладости, 2 кофе,
   *      3 бинта, 3 йода, 2 валерианы, 3 парацетамола, 2 спирта.
   * ------------------------------------------------------------------------ */
  function makeValueOffer(itemId, qty, price) {
    const cat = ITEMS_CATALOG[itemId];
    return {
      itemId,
      qty: Number(qty) || 1,
      initialQty: Number(qty) || 1,
      mode: "value",
      price: typeof price === "number" ? price : (cat ? cat.value : 2)
    };
  }

  function makeExactOffer(itemId, qty, reqItems, reqDice, reqLabel) {
    return {
      itemId,
      qty: Number(qty) || 1,
      initialQty: Number(qty) || 1,
      mode: "exact",
      price: 0,
      reqItems: reqItems ? { ...reqItems } : null,
      reqDice: reqDice ? { ...reqDice } : null,
      reqLabel: reqLabel || ""
    };
  }

  const BARTER_DB_TEMPLATE = {
    /* ======================== 12 NPC БЕЗ БАРТЕРА ======================== */
    "2:guard8": {
      key: "2:guard8", building: 2, aptOrPair: "guard8",
      slotId: "b2_slot_1796699405509",
      label: "Охранник Сопротивления (8 этаж)",
      canBarter: false, isTrader: false, offers: []
    },
    "1:17": {
      key: "1:17", building: 1, aptOrPair: "17",
      slotId: "slot_1796609353588",
      label: "Бабушка из кв. 17",
      canBarter: false, isTrader: false, offers: []
    },
    "2:31-32:first": {
      key: "2:31-32:first", building: 2, aptOrPair: "31-32",
      slotId: "b2_slot_1796710084121",
      label: "Дочка-саамка (кв. 31–32)",
      canBarter: false, isTrader: false, offers: []
    },
    "2:31-32:second": {
      key: "2:31-32:second", building: 2, aptOrPair: "31-32",
      slotId: "b2_slot_1796710384184",
      label: "Дед-саам (кв. 31–32)",
      canBarter: false, isTrader: false, offers: []
    },
    "2:29-30": {
      key: "2:29-30", building: 2, aptOrPair: "29-30",
      slotId: "b2_slot_1796699096616",
      label: "Лидер Сопротивления (кв. 29–30)",
      canBarter: false, isTrader: false, offers: []
    },
    "1:21": {
      key: "1:21", building: 1, aptOrPair: "21",
      slotId: "slot_1796609357088",
      label: "Счетовод из кв. 21",
      canBarter: false, isTrader: false, offers: []
    },
    "1:25": {
      key: "1:25", building: 1, aptOrPair: "25",
      slotId: "slot_1796609360326",
      label: "Жиличка из кв. 25",
      canBarter: false, isTrader: false, offers: []
    },
    "2:9-10:first": {
      key: "2:9-10:first", building: 2, aptOrPair: "9-10",
      slotId: "b2_slot_1796695697008",
      label: "Жилец из кв. 9–10",
      canBarter: false, isTrader: false, offers: []
    },
    "2:27-28:first": {
      key: "2:27-28:first", building: 2, aptOrPair: "27-28",
      slotId: "b2_slot_1796709458711",
      label: "Руководительница (кв. 27–28)",
      canBarter: false, isTrader: false, offers: []
    },
    "2:15-16:second": {
      key: "2:15-16:second", building: 2, aptOrPair: "15-16",
      slotId: "b2_slot_1796696420939",
      label: "Старый дед (кв. 15–16)",
      canBarter: false, isTrader: false, offers: []
    },
    "2:27-28:second": {
      key: "2:27-28:second", building: 2, aptOrPair: "27-28",
      slotId: "b2_slot_1796709820187",
      label: "Старушка-мать (кв. 27–28)",
      canBarter: false, isTrader: false, offers: []
    },
    "2:33-34:second": {
      key: "2:33-34:second", building: 2, aptOrPair: "33-34",
      slotId: "b2_slot_1796710876080",
      label: "Тихий дедок (кв. 33–34)",
      canBarter: false, isTrader: false, offers: []
    },

    /* ======================== 2 ТОРГОВЦА (11 СЛОТОВ) ======================== */
    "1:27": {
      key: "1:27", building: 1, aptOrPair: "27",
      slotId: "slot_1796609361326",
      label: "Торговец 5-этажки (кв. 27)",
      canBarter: true, isTrader: true,
      offers: [
        makeValueOffer("candle", 1, 2),
        makeValueOffer("potato", 1, 2),
        makeValueOffer("bandage", 1, 2),
        makeExactOffer("alcohol", 1, { stew: 3 }, null, "Строго: 3× Тушёнка")
      ]
    },
    "2:17-18:first": {
      key: "2:17-18:first", building: 2, aptOrPair: "17-18",
      slotId: "b2_slot_1796696617790",
      label: "Завмаг (кв. 17–18)",
      canBarter: true, isTrader: true,
      offers: [
        makeValueOffer("candle", 1, 2),
        makeValueOffer("kerosene", 1, 4),
        makeValueOffer("coffee", 1, 6),
        makeValueOffer("iodine", 1, 2),
        makeValueOffer("paracetamol", 1, 2),
        makeExactOffer(
          "kerosene_lamp", 1, null, { 1: 1, 2: 1, 3: 1 },
          "Строго: набор костяных кубиков (Олений рог + Моржовый бивень + Китовое ребро)"
        ),
        makeExactOffer(
          "gasoline", 1, null, { 4: 3, 5: 3, 6: 3 },
          "Строго: 3× Эвдиалит + 3× Астрофиллит + 3× Шерл"
        )
      ]
    },

    /* ================ 10 ОБЫЧНЫХ NPC С 1 СЛОТОМ (10 СЛОТОВ) ================ */
    "1:16": {
      key: "1:16", building: 1, aptOrPair: "16",
      slotId: "slot_1796604504746",
      label: "Девушка из кв. 16",
      canBarter: true, isTrader: false,
      offers: [
        makeExactOffer("alcohol", 1, { sweets: 2 }, null, "Строго: 2× Сладости")
      ]
    },
    "1:18": {
      key: "1:18", building: 1, aptOrPair: "18",
      slotId: "slot_1796609355805",
      label: "Жилец из кв. 18",
      canBarter: true, isTrader: false,
      offers: [makeValueOffer("candle", 1, 2)]
    },
    "1:20": {
      key: "1:20", building: 1, aptOrPair: "20",
      slotId: "slot_1796609356507",
      label: "Сосед из кв. 20",
      canBarter: true, isTrader: false,
      offers: [makeValueOffer("potato", 1, 2)]
    },
    "1:23": {
      key: "1:23", building: 1, aptOrPair: "23",
      slotId: "slot_1796609357796",
      label: "Моряк из кв. 23",
      canBarter: true, isTrader: false,
      offers: [makeValueOffer("coffee", 1, 6)]
    },
    "1:26": {
      key: "1:26", building: 1, aptOrPair: "26",
      slotId: "slot_1796609360452",
      label: "Мясник из кв. 26",
      canBarter: true, isTrader: false,
      offers: [makeValueOffer("stew", 1, 6)]
    },
    "2:1-2": {
      key: "2:1-2", building: 2, aptOrPair: "1-2",
      slotId: "b2_slot_1796604504746",
      label: "Пацан с ножом (кв. 1–2)",
      canBarter: true, isTrader: false,
      offers: [makeValueOffer("candle", 1, 2)]
    },
    "2:3-4:first": {
      key: "2:3-4:first", building: 2, aptOrPair: "3-4",
      slotId: "b2_slot_1796694883890",
      label: "Геофизик-молчун (кв. 3–4)",
      canBarter: true, isTrader: false,
      offers: [makeValueOffer("candle", 1, 2)]
    },
    "2:9-10:second": {
      key: "2:9-10:second", building: 2, aptOrPair: "9-10",
      slotId: "b2_slot_1796698868545",
      label: "Сосед по секции (кв. 9–10)",
      canBarter: true, isTrader: false,
      offers: [makeValueOffer("candle", 1, 2)]
    },
    "2:23-24": {
      key: "2:23-24", building: 2, aptOrPair: "23-24",
      slotId: "b2_slot_1796698016073",
      label: "Хмурый дед (кв. 23–24)",
      canBarter: true, isTrader: false,
      offers: [makeValueOffer("potato", 1, 2)]
    },
    "2:25-26": {
      key: "2:25-26", building: 2, aptOrPair: "25-26",
      slotId: "b2_slot_1796698485558",
      label: "Девушка из кв. 25–26",
      canBarter: true, isTrader: false,
      offers: [makeValueOffer("sweets", 1, 6)]
    },

    /* ================ 10 ОБЫЧНЫХ NPC С 2 СЛОТАМИ (20 СЛОТОВ) ================ */
    "1:19": {
      key: "1:19", building: 1, aptOrPair: "19",
      slotId: "slot_1796609356194",
      label: "Дембель из кв. 19",
      canBarter: true, isTrader: false,
      offers: [
        makeValueOffer("candle", 2, 2),
        makeValueOffer("bandage", 1, 2)
      ]
    },
    "1:28": {
      key: "1:28", building: 1, aptOrPair: "28",
      slotId: "slot_1796609362184",
      label: "Суровый дед из кв. 28",
      canBarter: true, isTrader: false,
      offers: [
        makeValueOffer("candle", 1, 2),
        makeValueOffer("paracetamol", 1, 2)
      ]
    },
    "2:3-4:second": {
      key: "2:3-4:second", building: 2, aptOrPair: "3-4",
      slotId: "b2_slot_1796698288491",
      label: "Геофизик-болтун (кв. 3–4)",
      canBarter: true, isTrader: false,
      offers: [
        makeValueOffer("candle", 1, 2),
        makeValueOffer("iodine", 1, 2)
      ]
    },
    "2:5-6": {
      key: "2:5-6", building: 2, aptOrPair: "5-6",
      slotId: "b2_slot_1796695199355",
      label: "Бабуля-архивариус (кв. 5–6)",
      canBarter: true, isTrader: false,
      offers: [
        makeValueOffer("valerian", 1, 2),
        makeValueOffer("sweets", 1, 6)
      ]
    },
    "2:7-8": {
      key: "2:7-8", building: 2, aptOrPair: "7-8",
      slotId: "b2_slot_1796695471463",
      label: "Милиционер (кв. 7–8)",
      canBarter: true, isTrader: false,
      offers: [
        makeValueOffer("candle", 1, 2),
        makeValueOffer("stew", 1, 6)
      ]
    },
    "2:11-12": {
      key: "2:11-12", building: 2, aptOrPair: "11-12",
      slotId: "b2_slot_1796695926743",
      label: "Девушка-медик (кв. 11–12)",
      canBarter: true, isTrader: false,
      offers: [
        makeValueOffer("bandage", 1, 2),
        makeValueOffer("iodine", 1, 2)
      ]
    },
    "2:15-16:first": {
      key: "2:15-16:first", building: 2, aptOrPair: "15-16",
      slotId: "b2_slot_1796696237329",
      label: "Работяга (кв. 15–16)",
      canBarter: true, isTrader: false,
      offers: [
        makeValueOffer("kerosene", 1, 4),
        makeValueOffer("candle", 1, 2)
      ]
    },
    "2:17-18:second": {
      key: "2:17-18:second", building: 2, aptOrPair: "17-18",
      slotId: "b2_slot_1796696888311",
      label: "Жена завмага (кв. 17–18)",
      canBarter: true, isTrader: false,
      offers: [
        makeValueOffer("valerian", 1, 2),
        makeValueOffer("potato", 1, 2)
      ]
    },
    "2:33-34:first": {
      key: "2:33-34:first", building: 2, aptOrPair: "33-34",
      slotId: "b2_slot_1796697099278",
      label: "Выживальщик с винтовкой (кв. 33–34)",
      canBarter: true, isTrader: false,
      offers: [
        makeValueOffer("kerosene", 1, 4),
        makeValueOffer("paracetamol", 1, 2)
      ]
    },
    "2:35-36": {
      key: "2:35-36", building: 2, aptOrPair: "35-36",
      slotId: "b2_slot_1796710574871",
      label: "Проходчик (кв. 35–36)",
      canBarter: true, isTrader: false,
      offers: [
        makeValueOffer("candle", 2, 2),
        makeValueOffer("kerosene", 1, 4)
      ]
    }
  };

  /* --------------------------------------------------------------------------
   * 3. СОСТОЯНИЕ МОДУЛЯ И МОСТ С index.html
   * ------------------------------------------------------------------------ */
  let hostBridge = null;
  let barterDbRuntime = {};
  let slotIdToProfileKey = new Map();

  let extraInventory = {};
  let fallbackCoreInventory = { candle: 0, potato: 0, stew: 0 };

  let survival = {
    awakeSinceMinutes: 210,
    sleepOffsetHours: 0,
    valerianActive: false,
    injured: false,
    woundNeedsDisinfection: false,
    woundDisinfected: false,
    chills: false,
    keroseneFuelMs: 0,
    hasKeroseneLamp: false,
    keroseneLampActive: false
  };

  function cloneBarterDb() {
    const out = {};
    slotIdToProfileKey = new Map();
    const keys = Object.keys(BARTER_DB_TEMPLATE);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      const tpl = BARTER_DB_TEMPLATE[k];
      out[k] = {
        key: tpl.key,
        building: tpl.building,
        aptOrPair: tpl.aptOrPair,
        slotId: tpl.slotId,
        label: tpl.label,
        canBarter: tpl.canBarter,
        isTrader: tpl.isTrader,
        offers: tpl.offers.map((o) => ({
          itemId: o.itemId,
          qty: o.qty,
          initialQty: o.initialQty,
          mode: o.mode,
          price: o.price,
          reqItems: o.reqItems ? { ...o.reqItems } : null,
          reqDice: o.reqDice ? { ...o.reqDice } : null,
          reqLabel: o.reqLabel || ""
        }))
      };
      if (tpl.slotId) {
        slotIdToProfileKey.set(tpl.slotId, k);
      }
    }
    return out;
  }

  function resetExtraInventory() {
    extraInventory = {};
    for (let i = 0; i < EXTRA_ITEM_IDS.length; i++) {
      extraInventory[EXTRA_ITEM_IDS[i]] = 0;
    }
    fallbackCoreInventory = { candle: 0, potato: 0, stew: 0 };
  }

  function resetSurvival() {
    survival = {
      awakeSinceMinutes: 210,
      sleepOffsetHours: 0,
      valerianActive: false,
      injured: false,
      woundNeedsDisinfection: false,
      woundDisinfected: false,
      chills: false,
      keroseneFuelMs: 0,
      hasKeroseneLamp: false,
      keroseneLampActive: false
    };
  }

  barterDbRuntime = cloneBarterDb();
  resetExtraInventory();

  function safeBridgeCall(name, ...args) {
    if (!hostBridge || typeof hostBridge[name] !== "function") return undefined;
    try {
      return hostBridge[name](...args);
    } catch (_) {
      return undefined;
    }
  }

  function playUiSound(type) {
    safeBridgeCall("playSound", type);
  }

  function setUiEventText(text) {
    if (!text) return;
    safeBridgeCall("setEventText", text);
  }

  function defaultApplyIconSprite(el, sheetNum, iconNum) {
    if (!el) return;
    const idx = Math.max(0, (Number(iconNum) || 1) - 1);
    const col = idx % 5;
    const row = Math.floor(idx / 5);
    const m = SHEET_METRICS[sheetNum] || SHEET_METRICS[1];
    const scaleX = (100 / m.boxW) * 100;
    const scaleY = (100 / m.boxH) * 100;
    const posX = (m.colX[col] / (100 - m.boxW)) * 100;
    const posY = (m.rowY[row] / (100 - m.boxH)) * 100;
    el.style.backgroundImage = `url("${encodeURI(ICON_SHEETS[sheetNum] || ICON_SHEETS[1])}")`;
    el.style.backgroundSize = `${scaleX.toFixed(2)}% ${scaleY.toFixed(2)}%`;
    el.style.backgroundPosition = `${posX.toFixed(2)}% ${posY.toFixed(2)}%`;
    el.style.backgroundRepeat = "no-repeat";
  }

  function renderIconToEl(el, sheet, icon) {
    if (!el) return;
    if (hostBridge && typeof hostBridge.applyIconSprite === "function") {
      try {
        hostBridge.applyIconSprite(el, sheet, icon);
        return;
      } catch (_) {}
    }
    defaultApplyIconSprite(el, sheet, icon);
  }

  /* --------------------------------------------------------------------------
   * 4. ИНВЕНТАРЬ И СИНХРОНИЗАЦИЯ С ОСНОВНЫМ СОСТОЯНИЕМ index.html
   * ------------------------------------------------------------------------ */
  function readCoreState() {
    const cs = safeBridgeCall("getCoreState");
    return cs && typeof cs === "object" ? cs : null;
  }

  function getItemCount(itemId) {
    if (!ITEMS_CATALOG[itemId]) return 0;
    if (CORE_ITEM_IDS.has(itemId)) {
      const cs = readCoreState();
      if (cs) {
        if (itemId === "stew") return Math.max(0, Math.floor(Number(cs.invStew) || 0));
        if (itemId === "potato") return Math.max(0, Math.floor(Number(cs.invPotato) || 0));
        if (itemId === "candle") return Math.max(0, Math.floor(Number(cs.candlesCount) || 0));
      }
      return Math.max(0, Math.floor(Number(fallbackCoreInventory[itemId]) || 0));
    }
    return Math.max(0, Math.floor(Number(extraInventory[itemId]) || 0));
  }

  function setCoreItemCount(itemId, nextVal) {
    const clean = Math.max(0, Math.floor(Number(nextVal) || 0));
    const cs = readCoreState();
    if (cs) {
      if (itemId === "stew") {
        safeBridgeCall("syncCoreState", { invStew: clean });
      } else if (itemId === "potato") {
        safeBridgeCall("syncCoreState", { invPotato: clean });
      } else if (itemId === "candle") {
        safeBridgeCall("syncCoreState", { candlesCount: clean, hasCandle: clean > 0 });
      }
    } else {
      fallbackCoreInventory[itemId] = clean;
    }
  }

  function addItem(itemId, qty = 1) {
    const n = Math.max(0, Math.floor(Number(qty) || 0));
    if (!ITEMS_CATALOG[itemId] || n <= 0) return getItemCount(itemId);
    const cur = getItemCount(itemId);
    const next = cur + n;

    if (CORE_ITEM_IDS.has(itemId)) {
      setCoreItemCount(itemId, next);
    } else {
      extraInventory[itemId] = next;
      if (itemId === "kerosene_lamp") {
        survival.hasKeroseneLamp = true;
      }
    }
    safeBridgeCall("onInventoryChanged");
    return next;
  }

  function removeItem(itemId, qty = 1) {
    const n = Math.max(0, Math.floor(Number(qty) || 0));
    if (!ITEMS_CATALOG[itemId] || n <= 0) return false;
    const cur = getItemCount(itemId);
    if (cur < n) return false;
    const next = cur - n;

    if (CORE_ITEM_IDS.has(itemId)) {
      setCoreItemCount(itemId, next);
    } else {
      extraInventory[itemId] = next;
      if (itemId === "kerosene_lamp" && next <= 0) {
        survival.hasKeroseneLamp = false;
        survival.keroseneLampActive = false;
      }
    }
    safeBridgeCall("onInventoryChanged");
    return true;
  }

  function getExtraInventoryItems() {
    const list = [];
    for (let i = 0; i < EXTRA_ITEM_IDS.length; i++) {
      const id = EXTRA_ITEM_IDS[i];
      const count = getItemCount(id);
      if (count <= 0) continue;
      const cat = ITEMS_CATALOG[id];
      let caption = cat.name;
      if (id === "kerosene_lamp") {
        const mins = Math.ceil(survival.keroseneFuelMs / 60000);
        caption = survival.keroseneFuelMs > 0
          ? `${cat.name} (${mins} мин)`
          : `${cat.name} (пустая)`;
      } else if (count > 1) {
        caption = `${cat.name} (${count} шт.)`;
      }
      list.push({
        key: id,
        id,
        name: cat.name,
        caption,
        count,
        category: cat.category,
        value: cat.value,
        tradable: cat.tradable,
        special: cat.special,
        usable: cat.usable,
        sheet: cat.sheet,
        icon: cat.icon,
        desc: cat.desc
      });
    }
    return list;
  }

  function getTradeInventory() {
    const items = [];
    const ids = Object.keys(ITEMS_CATALOG);
    for (let i = 0; i < ids.length; i++) {
      const id = ids[i];
      const cat = ITEMS_CATALOG[id];
      if (!cat.tradable || cat.value <= 0) continue;
      const count = getItemCount(id);
      if (count <= 0) continue;
      items.push({
        id,
        name: cat.name,
        category: cat.category,
        value: cat.value,
        count,
        sheet: cat.sheet,
        icon: cat.icon
      });
    }
    return items;
  }

  /* --------------------------------------------------------------------------
   * 5. КУБИКИ (localStorage ochko_owned_counts И ochko_player_skins)
   * ------------------------------------------------------------------------ */
  function readDiceStorageRaw() {
    let ownedCounts = DEFAULT_OWNED_COUNTS.slice();
    let playerSkins = [];
    try {
      if (window.localStorage) {
        const rawOwned = window.localStorage.getItem("ochko_owned_counts");
        if (rawOwned) {
          const parsed = JSON.parse(rawOwned);
          if (Array.isArray(parsed)) {
            ownedCounts = Array.from({ length: 8 }, (_, idx) => {
              const v = Math.floor(Number(parsed[idx]) || 0);
              return v > 0 ? v : 0;
            });
          }
        }
        const rawSkins = window.localStorage.getItem("ochko_player_skins");
        if (rawSkins) {
          const parsedSkins = JSON.parse(rawSkins);
          if (Array.isArray(parsedSkins)) {
            playerSkins = parsedSkins.map((s) => {
              const v = Math.floor(Number(s) || 0);
              return (v >= 0 && v < 8) ? v : 0;
            });
          }
        }
      }
    } catch (_) {}
    return { ownedCounts, playerSkins };
  }

  function getTotalDiceCount(ownedCounts) {
    const arr = Array.isArray(ownedCounts) ? ownedCounts : readDiceStorageRaw().ownedCounts;
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
      sum += Math.max(0, Math.floor(Number(arr[i]) || 0));
    }
    return sum;
  }

  function getDiceInventory() {
    const { ownedCounts, playerSkins } = readDiceStorageRaw();
    const totalCount = getTotalDiceCount(ownedCounts);
    const tradableExtraCount = Math.max(0, totalCount - MIN_DICE_TOTAL);
    return {
      ownedCounts,
      playerSkins,
      totalCount,
      tradableExtraCount,
      minReserve: MIN_DICE_TOTAL,
      catalog: DICE_CATALOG.map((d) => ({
        ...d,
        count: ownedCounts[d.index] || 0
      }))
    };
  }

  function spendDice(deltaByIndex) {
    if (!deltaByIndex || typeof deltaByIndex !== "object") return false;
    const { ownedCounts, playerSkins } = readDiceStorageRaw();
    const currentTotal = getTotalDiceCount(ownedCounts);

    let spendTotal = 0;
    const cleanDelta = {};
    const keys = Object.keys(deltaByIndex);
    for (let i = 0; i < keys.length; i++) {
      const idx = Number(keys[i]);
      const qty = Math.floor(Number(deltaByIndex[keys[i]]) || 0);
      if (qty <= 0) continue;
      if (!Number.isInteger(idx) || idx < 0 || idx >= 8) return false;
      if ((ownedCounts[idx] || 0) < qty) return false;
      cleanDelta[idx] = qty;
      spendTotal += qty;
    }

    if (spendTotal <= 0) return true;
    // Защита от софтлока «Очко»: суммарно должно остаться >= 6 кубиков
    if (currentTotal - spendTotal < MIN_DICE_TOTAL) return false;

    const nextOwned = ownedCounts.slice();
    const dKeys = Object.keys(cleanDelta);
    for (let i = 0; i < dKeys.length; i++) {
      const idx = Number(dKeys[i]);
      nextOwned[idx] -= cleanDelta[idx];
    }

    // Синхронизация ochko_player_skins: не допускаем ссылок сверх остатка в owned_counts
    const remainingForSkins = nextOwned.slice();
    const nextSkins = playerSkins.slice();
    const overflowPositions = [];

    for (let i = 0; i < nextSkins.length; i++) {
      const skinIdx = nextSkins[i];
      if (skinIdx >= 0 && skinIdx < 8 && remainingForSkins[skinIdx] > 0) {
        remainingForSkins[skinIdx]--;
      } else {
        overflowPositions.push(i);
      }
    }

    for (let p = 0; p < overflowPositions.length; p++) {
      const pos = overflowPositions[p];
      let replacement = 0;
      if (remainingForSkins[0] > 0) {
        replacement = 0;
        remainingForSkins[0]--;
      } else {
        let found = -1;
        for (let idx = 0; idx < 8; idx++) {
          if (remainingForSkins[idx] > 0) {
            found = idx;
            remainingForSkins[idx]--;
            break;
          }
        }
        if (found >= 0) {
          replacement = found;
        } else {
          const fallbackIdx = nextOwned.findIndex((c) => c > 0);
          replacement = fallbackIdx >= 0 ? fallbackIdx : 0;
        }
      }
      nextSkins[pos] = replacement;
    }

    try {
      if (window.localStorage) {
        window.localStorage.setItem("ochko_owned_counts", JSON.stringify(nextOwned));
        window.localStorage.setItem("ochko_player_skins", JSON.stringify(nextSkins));
      }
    } catch (_) {
      return false;
    }

    safeBridgeCall("onInventoryChanged");
    return true;
  }

  /* --------------------------------------------------------------------------
   * 6. СОСТОЯНИЯ ВЫЖИВАНИЯ ГЕРОЯ (БЕЗ АРКАДНЫХ ПОЛОСОК)
   * ------------------------------------------------------------------------ */
  function getCurrentGameTotalMinutes() {
    if (window.TimeSystem) {
      if (typeof window.TimeSystem.getState === "function") {
        const st = window.TimeSystem.getState();
        if (st && Number.isFinite(st.totalMinutes)) {
          return st.totalMinutes;
        }
        if (st && Number.isFinite(st.day) && Number.isFinite(st.dayMinutes)) {
          return (st.day - 1) * 1440 + st.dayMinutes;
        }
      }
      if (typeof window.TimeSystem.getFloatMinutes === "function") {
        const fm = window.TimeSystem.getFloatMinutes();
        const day = (typeof window.TimeSystem.getDay === "function" ? window.TimeSystem.getDay() : 1) || 1;
        if (Number.isFinite(fm)) {
          return (day - 1) * 1440 + fm;
        }
      }
    }
    return survival.awakeSinceMinutes;
  }

  function getEffectiveAwakeHours() {
    const curMin = getCurrentGameTotalMinutes();
    const rawHours = (curMin - survival.awakeSinceMinutes) / 60;
    return Math.max(0, rawHours - survival.sleepOffsetHours);
  }

  function canSleepNow() {
    const awakeH = getEffectiveAwakeHours();
    if (awakeH >= 17 || survival.valerianActive) {
      return { canSleep: true, reason: "", effectiveAwakeHours: awakeH };
    }
    return {
      canSleep: false,
      reason: "Спать пока не хочется — до усталости ещё далеко. Без валерианы не уснёшь.",
      effectiveAwakeHours: awakeH
    };
  }

  function performSleep(hours = 6) {
    const h = Math.max(1, Number(hours) || 6);
    const mins = Math.round(h * 60);
    let chillsTriggered = false;

    if ((survival.injured || survival.woundNeedsDisinfection) && !survival.woundDisinfected) {
      survival.chills = true;
      chillsTriggered = true;
    }

    if (window.TimeSystem && typeof window.TimeSystem.advanceMinutes === "function") {
      window.TimeSystem.advanceMinutes(mins);
      survival.awakeSinceMinutes = getCurrentGameTotalMinutes();
    } else {
      survival.awakeSinceMinutes = getCurrentGameTotalMinutes() + mins;
    }

    survival.sleepOffsetHours = 0;
    survival.valerianActive = false;
    survival.woundNeedsDisinfection = false;

    safeBridgeCall("onSleep", { hours: h, minutes: mins, chillsTriggered, survival: getSurvivalState() });

    return {
      ok: true,
      sleptHours: h,
      chillsTriggered,
      text: chillsTriggered
        ? "Ты проспал несколько часов, но необработанная рана воспалилась — тело бьёт озноб."
        : "Ты провалился в тяжёлый сон и немного восстановил силы."
    };
  }

  function setInjured(val) {
    survival.injured = Boolean(val);
    if (survival.injured) {
      survival.woundNeedsDisinfection = true;
      survival.woundDisinfected = false;
    } else {
      survival.woundDisinfected = false;
    }
    return survival.injured;
  }

  function setChills(val) {
    survival.chills = Boolean(val);
    return survival.chills;
  }

  function getSurvivalState() {
    return {
      ...survival,
      effectiveAwakeHours: getEffectiveAwakeHours()
    };
  }

  function getSubtleVisualEffects() {
    const awakeH = getEffectiveAwakeHours();
    let fatigueBlurOpacity = 0;
    if (awakeH >= 17) {
      const k = Math.min(1, Math.max(0, (awakeH - 17) / 3));
      fatigueBlurOpacity = Number((k * 0.45).toFixed(3));
    }
    return {
      fatigueBlurOpacity,
      chillsTint: Boolean(survival.chills),
      injuredPulse: Boolean(survival.injured)
    };
  }

  function consumeKeroseneTick(deltaMs) {
    const dt = Number(deltaMs) || 0;
    if (dt <= 0) return false;
    const cs = readCoreState();
    const lampBurning = survival.keroseneLampActive || Boolean(cs && cs.lightMode === "kerosene" && survival.hasKeroseneLamp);
    if (!lampBurning || !survival.hasKeroseneLamp) return false;
    if (survival.keroseneFuelMs <= 0) {
      survival.keroseneLampActive = false;
      return true;
    }
    survival.keroseneFuelMs = Math.max(0, survival.keroseneFuelMs - dt);
    if (survival.keroseneFuelMs <= 0) {
      survival.keroseneLampActive = false;
      safeBridgeCall("onKeroseneLampToggle", false);
      safeBridgeCall("onInventoryChanged");
      return true;
    }
    return false;
  }

  function useItem(itemId, hooks) {
    const h = hooks && typeof hooks === "object" ? hooks : {};
    const cat = ITEMS_CATALOG[itemId];
    if (!cat) {
      return { ok: false, consumed: false, text: "Неизвестный предмет." };
    }
    if (getItemCount(itemId) <= 0) {
      return { ok: false, consumed: false, text: `У вас нет предмета «${cat.name}».` };
    }

    let result = { ok: false, consumed: false, text: "Этот предмет нельзя использовать напрямую." };

    if (itemId === "coffee") {
      removeItem("coffee", 1);
      survival.sleepOffsetHours += 5;
      result = {
        ok: true, consumed: true,
        text: "Ты сжевал ложку горького кофе — в висках прояснилось, усталость отступила на несколько часов."
      };
    } else if (itemId === "valerian") {
      removeItem("valerian", 1);
      survival.valerianActive = true;
      result = {
        ok: true, consumed: true,
        text: "Ты выпил настой валерианы. Напряжение спало — теперь можно лечь спать, не дожидаясь изнеможения."
      };
    } else if (itemId === "bandage") {
      if (!survival.injured) {
        result = { ok: false, consumed: false, text: "Сейчас ран нет — бинт лучше поберечь." };
      } else {
        removeItem("bandage", 1);
        survival.injured = false;
        const needIodine = !survival.woundDisinfected;
        result = {
          ok: true, consumed: true,
          text: needIodine
            ? "Ты туго перебинтовал рану, кровотечение остановилось. Без йода всё ещё остаётся риск воспаления и жара."
            : "Ты перебинтовал обработанную рану — кровотечение остановлено."
        };
      }
    } else if (itemId === "iodine") {
      if (!survival.injured && !survival.woundNeedsDisinfection && survival.woundDisinfected) {
        result = { ok: false, consumed: false, text: "Рана уже обработана йодом." };
      } else if (!survival.injured && !survival.woundNeedsDisinfection && !survival.chills) {
        // Если раны нет, но ещё не помечена дезинфекция — не тратим впустую, только при ранении или риске
        result = { ok: false, consumed: false, text: "Сейчас нечего обрабатывать — йод пригодится при ранении." };
      } else {
        removeItem("iodine", 1);
        survival.woundDisinfected = true;
        survival.woundNeedsDisinfection = false;
        result = {
          ok: true, consumed: true,
          text: "Йод резко обжёг кожу, но рана обеззаражена — риск воспаления и жара снят."
        };
      }
    } else if (itemId === "paracetamol") {
      if (!survival.chills) {
        result = { ok: false, consumed: false, text: "Жара и озноба нет — парацетамол лучше приберечь." };
      } else {
        removeItem("paracetamol", 1);
        survival.chills = false;
        result = {
          ok: true, consumed: true,
          text: "Ты проглотил таблетку парацетамола. Дрожь и озноб постепенно отступают."
        };
      }
    } else if (itemId === "sweets") {
      removeItem("sweets", 1);
      survival.sleepOffsetHours += 2;
      result = {
        ok: true, consumed: true,
        text: "Ты перекусил сладким — немного согрелся и взбодрился."
      };
    } else if (itemId === "potato") {
      removeItem("potato", 1);
      result = {
        ok: true, consumed: true,
        text: "Ты перекусил картошкой — голод немного притупился."
      };
    } else if (itemId === "kerosene") {
      if (!survival.hasKeroseneLamp && getItemCount("kerosene_lamp") <= 0) {
        result = {
          ok: false, consumed: false,
          text: "Керосин некуда залить — сначала нужна керосиновая лампа."
        };
      } else {
        removeItem("kerosene", 1);
        survival.keroseneFuelMs += KEROSENE_REFILL_MS;
        const mins = Math.round(survival.keroseneFuelMs / 60000);
        result = {
          ok: true, consumed: true,
          text: `Ты заправил керосиновую лампу. Запаса топлива хватит примерно на ${mins} мин.`
        };
      }
    } else if (itemId === "kerosene_lamp") {
      if (survival.keroseneFuelMs <= 0) {
        result = {
          ok: false, consumed: false,
          text: "В керосиновой лампе пусто — сначала заправь её керосином."
        };
      } else {
        survival.keroseneLampActive = !survival.keroseneLampActive;
        const toggleFn = typeof h.onToggleKeroseneLamp === "function"
          ? h.onToggleKeroseneLamp
          : (hostBridge && typeof hostBridge.onKeroseneLampToggle === "function" ? hostBridge.onKeroseneLampToggle : null);
        if (toggleFn) {
          try { toggleFn(survival.keroseneLampActive); } catch (_) {}
        }
        result = {
          ok: true, consumed: false, active: survival.keroseneLampActive,
          text: survival.keroseneLampActive
            ? "Ты зажёг керосиновую лампу — вокруг разлился ровный тёплый свет."
            : "Ты прикрутил фитиль и погасил керосиновую лампу."
        };
      }
    }

    if (result.ok) {
      const cb = typeof h.onItemUsed === "function" ? h.onItemUsed : null;
      if (cb) {
        try { cb(itemId, result); } catch (_) {}
      }
      safeBridgeCall("onItemUsed", itemId, result);
      safeBridgeCall("onInventoryChanged");
    }
    return result;
  }

  /* --------------------------------------------------------------------------
   * 7. РЕЗОЛВ ПРОФИЛЯ БАРТЕРА ДЛЯ NPC
   * ------------------------------------------------------------------------ */
  function normalizeAptKey(building, aptOrPair) {
    const b = Number(building) === 2 ? 2 : 1;
    const raw = String(aptOrPair === undefined || aptOrPair === null ? "" : aptOrPair)
      .trim()
      .replace(/^b2_/, "")
      .replace(/–|—/g, "-");
    return `${b}:${raw}`;
  }

  function getProfileForNpc(building, aptOrPair, slotId) {
    // 1) Приоритет — точный slotId из npcs_narrative_db.js
    if (slotId && slotIdToProfileKey.has(String(slotId))) {
      const key = slotIdToProfileKey.get(String(slotId));
      return barterDbRuntime[key] || null;
    }

    const baseKey = normalizeAptKey(building, aptOrPair);

    // 2) Явный суффикс "first" / "second" в slotId
    if (slotId === "first" || slotId === "second") {
      const comp = `${baseKey}:${slotId}`;
      if (barterDbRuntime[comp]) return barterDbRuntime[comp];
    }

    // 3) Прямой ключ building:aptOrPair
    if (barterDbRuntime[baseKey]) return barterDbRuntime[baseKey];

    // 4) Фолбэк на :first для парных дверей, если slotId не передан
    if (barterDbRuntime[`${baseKey}:first`]) return barterDbRuntime[`${baseKey}:first`];

    return null;
  }

  function isNpcOnPills(building, aptOrPair, slotId, npcState) {
    if (npcState === "on_pills") return true;
    if (npcState && typeof npcState === "object" && (npcState.npcState === "on_pills" || npcState.state === "on_pills")) return true;
    if (window.NpcNarrativeDB) {
      try {
        if (typeof window.NpcNarrativeDB.getNpcState === "function" && window.NpcNarrativeDB.getNpcState(building, aptOrPair, slotId) === "on_pills") {
          return true;
        }
      } catch (_) {}
      if (slotId && typeof window.NpcNarrativeDB.getNpcBySlotId === "function") {
        try {
          const npc = window.NpcNarrativeDB.getNpcBySlotId(slotId);
          if (npc && (npc.npcState === "on_pills" || npc.state === "on_pills")) return true;
        } catch (_) {}
      }
    }
    return false;
  }

  function canNpcBarter(building, aptOrPair, slotId, npcState) {
    if (isNpcOnPills(building, aptOrPair, slotId, npcState)) return false;
    const profile = getProfileForNpc(building, aptOrPair, slotId);
    return Boolean(profile && profile.canBarter);
  }

  /* --------------------------------------------------------------------------
   * 8. КОМПАКТНЫЙ DIEGETIC UI БАРТЕРА (#barter-modal)
   * ------------------------------------------------------------------------ */
  let modalEl = null;
  let stylesInjected = false;
  let activeSession = null;
  let escapeBound = false;

  function injectBarterStyles() {
    if (stylesInjected || document.getElementById("economy-barter-styles")) {
      stylesInjected = true;
      return;
    }
    const style = document.createElement("style");
    style.id = "economy-barter-styles";
    style.textContent = `
      #barter-modal {
        position: absolute;
        left: 50%;
        bottom: 14px;
        transform: translateX(-50%);
        width: 890px;
        max-width: calc(100% - 28px);
        max-height: 298px;
        z-index: 38;
        display: none;
        flex-direction: column;
        background: rgba(18, 16, 14, 0.96);
        border: 1px solid rgba(168, 138, 98, 0.55);
        border-radius: 6px;
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.92), inset 0 0 0 1px rgba(255, 232, 195, 0.06);
        color: #e6dccb;
        font-family: 'Georgia', serif;
        overflow: hidden;
        pointer-events: auto;
      }
      #barter-modal.visible {
        display: flex;
      }
      .eb-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 7px 14px;
        background: rgba(12, 10, 9, 0.95);
        border-bottom: 1px solid rgba(168, 138, 98, 0.34);
        gap: 10px;
      }
      .eb-title {
        font-size: 14px;
        font-weight: bold;
        color: #e6d5b8;
        letter-spacing: 0.4px;
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .eb-trader-badge {
        font-size: 10.5px;
        font-weight: normal;
        color: #5eead4;
        border: 1px solid rgba(45, 212, 191, 0.45);
        background: rgba(13, 148, 136, 0.14);
        border-radius: 3px;
        padding: 1px 6px;
        letter-spacing: 0.3px;
      }
      .eb-close-btn {
        background: #171411;
        color: #d8cbb6;
        border: 1px solid rgba(168, 138, 98, 0.48);
        border-radius: 4px;
        padding: 4px 12px;
        font: bold 12px 'Georgia', serif;
        cursor: pointer;
        transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease;
      }
      .eb-close-btn:hover {
        border-color: #c9a368;
        color: #fff6e6;
        background: #221d17;
      }
      .eb-body {
        display: grid;
        grid-template-columns: 1fr 1.25fr;
        min-height: 0;
        flex: 1;
        overflow: hidden;
      }
      .eb-col {
        display: flex;
        flex-direction: column;
        min-height: 0;
        padding: 9px 12px;
        overflow: hidden;
      }
      .eb-col-left {
        border-right: 1px solid rgba(168, 138, 98, 0.28);
      }
      .eb-col-title {
        font-size: 11.5px;
        text-transform: uppercase;
        letter-spacing: 0.7px;
        color: rgba(210, 190, 158, 0.78);
        margin-bottom: 7px;
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .eb-list {
        display: flex;
        flex-direction: column;
        gap: 5px;
        overflow-y: auto;
        padding-right: 3px;
        min-height: 0;
        flex: 1;
      }
      .eb-offer-row {
        display: flex;
        align-items: center;
        gap: 9px;
        width: 100%;
        text-align: left;
        background: rgba(24, 20, 16, 0.92);
        border: 1px solid rgba(168, 138, 98, 0.34);
        border-radius: 4px;
        padding: 5px 8px;
        color: #e6dccb;
        font-family: 'Georgia', serif;
        cursor: pointer;
        transition: border-color 0.15s ease, background 0.15s ease;
      }
      .eb-offer-row:hover:not(:disabled) {
        border-color: #c9a368;
        background: rgba(34, 28, 22, 0.96);
      }
      .eb-offer-row.selected {
        border-color: #2dd4bf;
        background: rgba(15, 36, 35, 0.75);
        box-shadow: 0 0 10px rgba(45, 212, 191, 0.24);
      }
      .eb-offer-row:disabled {
        opacity: 0.42;
        cursor: default;
      }
      .eb-icon {
        width: 30px;
        height: 30px;
        flex-shrink: 0;
        border-radius: 3px;
        background-color: #161412;
        border: 1px solid rgba(168, 138, 98, 0.28);
      }
      .eb-dice-icon {
        width: 30px;
        height: 30px;
        flex-shrink: 0;
        border-radius: 3px;
        background: radial-gradient(circle at 35% 30%, #3a3228 0%, #17130f 100%);
        border: 1px solid rgba(168, 138, 98, 0.42);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 14px;
        color: #dfd0b4;
      }
      .eb-offer-meta {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .eb-offer-name {
        font-size: 12.5px;
        font-weight: bold;
        color: #f0e6d6;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .eb-offer-sub {
        font-size: 11px;
        color: rgba(215, 198, 170, 0.78);
        line-height: 1.25;
      }
      .eb-offer-sub.exact-req {
        color: #99f6e4;
      }
      .eb-qty-pill {
        font-size: 11px;
        font-weight: bold;
        color: #d8c3a5;
        background: #14110e;
        border: 1px solid rgba(168, 138, 98, 0.36);
        border-radius: 3px;
        padding: 2px 6px;
        flex-shrink: 0;
      }
      .eb-qty-pill.sold {
        color: rgba(200, 180, 155, 0.55);
        font-weight: normal;
      }
      .eb-picker-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 5px;
        overflow-y: auto;
        padding-right: 3px;
        min-height: 0;
        flex: 1;
        align-content: start;
      }
      .eb-pick-card {
        display: flex;
        align-items: center;
        gap: 7px;
        background: rgba(22, 19, 15, 0.94);
        border: 1px solid rgba(168, 138, 98, 0.32);
        border-radius: 4px;
        padding: 4px 6px;
        min-width: 0;
      }
      .eb-pick-card.picked {
        border-color: #2dd4bf;
        background: rgba(14, 34, 33, 0.7);
      }
      .eb-pick-info {
        flex: 1;
        min-width: 0;
      }
      .eb-pick-name {
        font-size: 11.5px;
        font-weight: bold;
        color: #ede2cf;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .eb-pick-val {
        font-size: 10.5px;
        color: rgba(210, 190, 158, 0.76);
      }
      .eb-stepper {
        display: flex;
        align-items: center;
        gap: 3px;
        flex-shrink: 0;
      }
      .eb-step-btn {
        width: 21px;
        height: 21px;
        background: #14110e;
        color: #e6d5b8;
        border: 1px solid rgba(168, 138, 98, 0.48);
        border-radius: 3px;
        font: bold 12px/1 'Georgia', serif;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .eb-step-btn:hover:not(:disabled) {
        border-color: #2dd4bf;
        color: #99f6e4;
      }
      .eb-step-btn:disabled {
        opacity: 0.28;
        cursor: default;
      }
      .eb-step-cnt {
        min-width: 16px;
        text-align: center;
        font-size: 11.5px;
        font-weight: bold;
        color: #99f6e4;
      }
      .eb-checklist {
        display: flex;
        flex-direction: column;
        gap: 5px;
        overflow-y: auto;
        flex: 1;
      }
      .eb-check-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 6px 9px;
        background: rgba(22, 19, 15, 0.92);
        border: 1px solid rgba(168, 138, 98, 0.3);
        border-radius: 4px;
        font-size: 12px;
      }
      .eb-check-row.ok {
        border-color: rgba(45, 212, 191, 0.55);
      }
      .eb-check-status {
        font-weight: bold;
        font-size: 11.5px;
      }
      .eb-check-status.ok { color: #5eead4; }
      .eb-check-status.miss { color: #e29578; }
      .eb-empty-note {
        font-size: 12px;
        font-style: italic;
        color: rgba(215, 198, 170, 0.6);
        padding: 10px 4px;
      }
      .eb-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 7px 14px;
        background: rgba(11, 9, 8, 0.96);
        border-top: 1px solid rgba(168, 138, 98, 0.34);
      }
      .eb-summary {
        font-size: 12.5px;
        color: #dfd1b8;
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
      }
      .eb-summary strong {
        color: #5eead4;
      }
      .eb-nochange {
        font-size: 11px;
        font-style: italic;
        color: rgba(215, 190, 145, 0.78);
      }
      .eb-confirm-btn {
        background: #142b29;
        color: #ccfbf1;
        border: 1px solid #2dd4bf;
        border-radius: 4px;
        padding: 6px 20px;
        font: bold 13px 'Georgia', serif;
        cursor: pointer;
        box-shadow: 0 0 12px rgba(45, 212, 191, 0.25);
        transition: background 0.15s ease, box-shadow 0.15s ease, opacity 0.15s ease;
      }
      .eb-confirm-btn:hover:not(:disabled) {
        background: #1a3c39;
        box-shadow: 0 0 16px rgba(45, 212, 191, 0.45);
      }
      .eb-confirm-btn:disabled {
        background: #181512;
        color: rgba(215, 200, 178, 0.42);
        border-color: rgba(168, 138, 98, 0.3);
        box-shadow: none;
        cursor: default;
      }
    `;
    document.head.appendChild(style);
    stylesInjected = true;
  }

  function ensureBarterModalMounted() {
    injectBarterStyles();
    if (modalEl && modalEl.isConnected) return modalEl;
    const host = document.getElementById("stage-16x9") || document.body;
    if (!host) return null;

    modalEl = document.createElement("div");
    modalEl.id = "barter-modal";
    modalEl.setAttribute("role", "dialog");
    modalEl.setAttribute("aria-label", "Обмен с соседом");
    host.appendChild(modalEl);

    if (!escapeBound) {
      escapeBound = true;
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && isBarterOpen()) {
          e.preventDefault();
          closeBarterUI();
        }
      });
    }
    return modalEl;
  }

  function formatNumberCompact(num) {
    const rounded = Math.round(num * 10) / 10;
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
  }

  function computeOfferEffectivePrice(offer, discount) {
    if (!offer || offer.mode !== "value") return 0;
    const disc = Math.max(0, Number(discount) || 0);
    return Math.max(0.5, offer.price - disc);
  }

  function computeSelectedOfferedValue(session) {
    let total = 0;
    const itemKeys = Object.keys(session.selectedItems);
    for (let i = 0; i < itemKeys.length; i++) {
      const id = itemKeys[i];
      const qty = session.selectedItems[id] || 0;
      const cat = ITEMS_CATALOG[id];
      if (qty > 0 && cat) total += qty * cat.value;
    }
    const diceKeys = Object.keys(session.selectedDice);
    for (let i = 0; i < diceKeys.length; i++) {
      const idx = Number(diceKeys[i]);
      const qty = session.selectedDice[idx] || 0;
      const d = DICE_CATALOG[idx];
      if (qty > 0 && d) total += qty * d.value;
    }
    return Math.round(total * 100) / 100;
  }

  function computeSelectedDiceTotal(selectedDice) {
    let total = 0;
    const keys = Object.keys(selectedDice || {});
    for (let i = 0; i < keys.length; i++) {
      total += Math.max(0, Math.floor(Number(selectedDice[keys[i]]) || 0));
    }
    return total;
  }

  function evaluateExactOffer(offer) {
    const diceInv = getDiceInventory();
    const rows = [];
    let allMet = true;
    let totalReqDice = 0;

    if (offer.reqItems) {
      const ids = Object.keys(offer.reqItems);
      for (let i = 0; i < ids.length; i++) {
        const id = ids[i];
        const need = offer.reqItems[id];
        const have = getItemCount(id);
        const ok = have >= need;
        if (!ok) allMet = false;
        rows.push({
          label: (ITEMS_CATALOG[id] && ITEMS_CATALOG[id].name) || id,
          have,
          need,
          ok
        });
      }
    }

    if (offer.reqDice) {
      const idxs = Object.keys(offer.reqDice);
      for (let i = 0; i < idxs.length; i++) {
        const idx = Number(idxs[i]);
        const need = offer.reqDice[idx];
        const have = diceInv.ownedCounts[idx] || 0;
        const ok = have >= need;
        if (!ok) allMet = false;
        totalReqDice += need;
        rows.push({
          label: (DICE_CATALOG[idx] && DICE_CATALOG[idx].name) || `Кубик #${idx}`,
          have,
          need,
          ok
        });
      }
    }

    const diceReserveOk = totalReqDice === 0 || (diceInv.totalCount - totalReqDice >= MIN_DICE_TOTAL);
    if (!diceReserveOk) {
      allMet = false;
      rows.push({
        label: `Минимум ${MIN_DICE_TOTAL} костей должно остаться для «Очко»`,
        have: diceInv.totalCount - totalReqDice,
        need: MIN_DICE_TOTAL,
        ok: false
      });
    }

    return { allMet, rows, totalReqDice, diceReserveOk };
  }

  function executeCurrentTrade() {
    if (!activeSession) return;
    const { profile, selectedOfferIdx, discount } = activeSession;
    const offer = profile.offers[selectedOfferIdx];
    if (!offer || offer.qty <= 0) return;

    if (offer.mode === "exact") {
      const check = evaluateExactOffer(offer);
      if (!check.allMet) return;

      if (offer.reqDice && !spendDice(offer.reqDice)) return;
      if (offer.reqItems) {
        const ids = Object.keys(offer.reqItems);
        for (let i = 0; i < ids.length; i++) {
          if (!removeItem(ids[i], offer.reqItems[ids[i]])) return;
        }
      }
    } else {
      const effPrice = computeOfferEffectivePrice(offer, discount);
      const offeredVal = computeSelectedOfferedValue(activeSession);
      if (offeredVal + 1e-9 < effPrice) return;

      const diceInv = getDiceInventory();
      const selDiceTotal = computeSelectedDiceTotal(activeSession.selectedDice);
      if (selDiceTotal > 0 && diceInv.totalCount - selDiceTotal < MIN_DICE_TOTAL) return;

      // Проверяем достаточность всех выбранных предметов до списания
      const itemIds = Object.keys(activeSession.selectedItems);
      for (let i = 0; i < itemIds.length; i++) {
        const id = itemIds[i];
        const qty = activeSession.selectedItems[id] || 0;
        if (qty > 0 && getItemCount(id) < qty) return;
      }

      if (selDiceTotal > 0 && !spendDice(activeSession.selectedDice)) return;
      for (let i = 0; i < itemIds.length; i++) {
        const id = itemIds[i];
        const qty = activeSession.selectedItems[id] || 0;
        if (qty > 0) removeItem(id, qty);
      }
    }

    offer.qty = Math.max(0, offer.qty - 1);
    addItem(offer.itemId, 1);

    activeSession.selectedItems = {};
    activeSession.selectedDice = {};
    if (offer.qty <= 0) {
      const nextAvail = profile.offers.findIndex((o) => o.qty > 0);
      activeSession.selectedOfferIdx = nextAvail;
    }

    const boughtName = (ITEMS_CATALOG[offer.itemId] && ITEMS_CATALOG[offer.itemId].name) || offer.itemId;
    playUiSound("deal");
    setUiEventText(`Сделка состоялась: вы получили «${boughtName}».`);

    if (typeof activeSession.onTradeDone === "function") {
      try {
        activeSession.onTradeDone({
          itemId: offer.itemId,
          itemName: boughtName,
          profileKey: profile.key
        });
      } catch (_) {}
    }

    renderBarterModal();
  }

  function renderBarterModal() {
    if (!activeSession || !modalEl) return;
    const { profile, npcName, discount, selectedOfferIdx } = activeSession;
    const selectedOffer = selectedOfferIdx >= 0 ? profile.offers[selectedOfferIdx] : null;
    const diceInv = getDiceInventory();
    const tradeItems = getTradeInventory();

    modalEl.innerHTML = "";

    // Заголовок
    const header = document.createElement("div");
    header.className = "eb-header";

    const title = document.createElement("div");
    title.className = "eb-title";
    title.textContent = `Обмен: ${npcName || profile.label}`;
    if (profile.isTrader) {
      const badge = document.createElement("span");
      badge.className = "eb-trader-badge";
      badge.textContent = "Торговец";
      title.appendChild(badge);
    }

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "eb-close-btn";
    closeBtn.textContent = "Закрыть";
    closeBtn.onclick = () => closeBarterUI();

    header.appendChild(title);
    header.appendChild(closeBtn);
    modalEl.appendChild(header);

    // Тело из 2 колонок
    const body = document.createElement("div");
    body.className = "eb-body";

    // Левая колонка: «У соседа»
    const leftCol = document.createElement("div");
    leftCol.className = "eb-col eb-col-left";

    const leftTitle = document.createElement("div");
    leftTitle.className = "eb-col-title";
    leftTitle.textContent = "У соседа";
    leftCol.appendChild(leftTitle);

    const leftList = document.createElement("div");
    leftList.className = "eb-list";

    profile.offers.forEach((offer, idx) => {
      const cat = ITEMS_CATALOG[offer.itemId];
      const row = document.createElement("button");
      row.type = "button";
      row.className = "eb-offer-row" + (idx === selectedOfferIdx ? " selected" : "");
      row.disabled = offer.qty <= 0;

      const iconEl = document.createElement("div");
      iconEl.className = "eb-icon";
      if (cat) renderIconToEl(iconEl, cat.sheet, cat.icon);

      const meta = document.createElement("div");
      meta.className = "eb-offer-meta";

      const nameEl = document.createElement("div");
      nameEl.className = "eb-offer-name";
      nameEl.textContent = cat ? cat.name : offer.itemId;

      const subEl = document.createElement("div");
      subEl.className = "eb-offer-sub" + (offer.mode === "exact" ? " exact-req" : "");
      if (offer.mode === "exact") {
        subEl.textContent = offer.reqLabel || "Точный обмен";
      } else {
        const effPrice = computeOfferEffectivePrice(offer, discount);
        subEl.textContent = `Цена: ${formatNumberCompact(effPrice)}`;
      }

      meta.appendChild(nameEl);
      meta.appendChild(subEl);

      const qtyEl = document.createElement("span");
      qtyEl.className = "eb-qty-pill" + (offer.qty <= 0 ? " sold" : "");
      qtyEl.textContent = offer.qty > 0 ? `×${offer.qty}` : "Нет в наличии";

      row.appendChild(iconEl);
      row.appendChild(meta);
      row.appendChild(qtyEl);

      row.onclick = () => {
        if (offer.qty <= 0) return;
        playUiSound("click");
        activeSession.selectedOfferIdx = idx;
        activeSession.selectedItems = {};
        activeSession.selectedDice = {};
        renderBarterModal();
      };

      leftList.appendChild(row);
    });

    leftCol.appendChild(leftList);
    body.appendChild(leftCol);

    // Правая колонка: «Твой вещмешок и кости»
    const rightCol = document.createElement("div");
    rightCol.className = "eb-col";

    const rightTitle = document.createElement("div");
    rightTitle.className = "eb-col-title";
    const rtLeft = document.createElement("span");
    rtLeft.textContent = "Твой вещмешок и кости";
    const rtRight = document.createElement("span");
    rtRight.textContent = `Костей лишних: ${diceInv.tradableExtraCount}`;
    rightTitle.appendChild(rtLeft);
    rightTitle.appendChild(rtRight);
    rightCol.appendChild(rightTitle);

    let canConfirm = false;
    let summaryHtml = "";

    if (!selectedOffer || selectedOffer.qty <= 0) {
      const empty = document.createElement("div");
      empty.className = "eb-empty-note";
      empty.textContent = profile.offers.some((o) => o.qty > 0)
        ? "Выберите товар слева, чтобы предложить обмен."
        : "У этого жильца больше ничего не осталось на обмен.";
      rightCol.appendChild(empty);
      summaryHtml = "Выберите товар для обмена";
    } else if (selectedOffer.mode === "exact") {
      const check = evaluateExactOffer(selectedOffer);
      canConfirm = check.allMet;

      const listEl = document.createElement("div");
      listEl.className = "eb-checklist";
      check.rows.forEach((r) => {
        const row = document.createElement("div");
        row.className = "eb-check-row" + (r.ok ? " ok" : "");

        const lbl = document.createElement("span");
        lbl.textContent = r.label;

        const st = document.createElement("span");
        st.className = "eb-check-status " + (r.ok ? "ok" : "miss");
        st.textContent = r.ok ? `Готово ✓ (${r.have}/${r.need})` : `Есть ${Math.max(0, r.have)}/${r.need}`;

        row.appendChild(lbl);
        row.appendChild(st);
        listEl.appendChild(row);
      });
      rightCol.appendChild(listEl);

      summaryHtml = canConfirm
        ? "<strong>Комплект собран</strong> — можно совершить обмен"
        : "Не хватает предметов или кубиков для точного обмена";
    } else {
      const effPrice = computeOfferEffectivePrice(selectedOffer, discount);
      const offeredVal = computeSelectedOfferedValue(activeSession);
      const selDiceTotal = computeSelectedDiceTotal(activeSession.selectedDice);
      const remainingExtraDice = Math.max(0, diceInv.tradableExtraCount - selDiceTotal);

      canConfirm = offeredVal + 1e-9 >= effPrice;

      const grid = document.createElement("div");
      grid.className = "eb-picker-grid";

      // Предметы из вещмешка
      tradeItems.forEach((item) => {
        const picked = activeSession.selectedItems[item.id] || 0;
        const card = document.createElement("div");
        card.className = "eb-pick-card" + (picked > 0 ? " picked" : "");

        const iconEl = document.createElement("div");
        iconEl.className = "eb-icon";
        renderIconToEl(iconEl, item.sheet, item.icon);

        const info = document.createElement("div");
        info.className = "eb-pick-info";
        const nm = document.createElement("div");
        nm.className = "eb-pick-name";
        nm.textContent = item.name;
        const vl = document.createElement("div");
        vl.className = "eb-pick-val";
        vl.textContent = `Ценность: ${formatNumberCompact(item.value)} • Есть: ${item.count}`;
        info.appendChild(nm);
        info.appendChild(vl);

        const stepper = document.createElement("div");
        stepper.className = "eb-stepper";

        const minusBtn = document.createElement("button");
        minusBtn.type = "button";
        minusBtn.className = "eb-step-btn";
        minusBtn.textContent = "−";
        minusBtn.disabled = picked <= 0;
        minusBtn.onclick = () => {
          if (picked <= 0) return;
          playUiSound("click");
          activeSession.selectedItems[item.id] = picked - 1;
          renderBarterModal();
        };

        const cntEl = document.createElement("span");
        cntEl.className = "eb-step-cnt";
        cntEl.textContent = String(picked);

        const plusBtn = document.createElement("button");
        plusBtn.type = "button";
        plusBtn.className = "eb-step-btn";
        plusBtn.textContent = "+";
        plusBtn.disabled = picked >= item.count;
        plusBtn.onclick = () => {
          if (picked >= item.count) return;
          playUiSound("click");
          activeSession.selectedItems[item.id] = picked + 1;
          renderBarterModal();
        };

        stepper.appendChild(minusBtn);
        stepper.appendChild(cntEl);
        stepper.appendChild(plusBtn);

        card.appendChild(iconEl);
        card.appendChild(info);
        card.appendChild(stepper);
        grid.appendChild(card);
      });

      // Лишние кубики (при условии totalDice - selDiceTotal >= 6)
      if (diceInv.tradableExtraCount > 0) {
        diceInv.catalog.forEach((d) => {
          if (d.count <= 0) return;
          const picked = activeSession.selectedDice[d.index] || 0;
          const card = document.createElement("div");
          card.className = "eb-pick-card" + (picked > 0 ? " picked" : "");

          const iconEl = document.createElement("div");
          iconEl.className = "eb-dice-icon";
          iconEl.textContent = "⚄";

          const info = document.createElement("div");
          info.className = "eb-pick-info";
          const nm = document.createElement("div");
          nm.className = "eb-pick-name";
          nm.textContent = d.name;
          const vl = document.createElement("div");
          vl.className = "eb-pick-val";
          vl.textContent = `Ценность: ${formatNumberCompact(d.value)} • Есть: ${d.count}`;
          info.appendChild(nm);
          info.appendChild(vl);

          const stepper = document.createElement("div");
          stepper.className = "eb-stepper";

          const minusBtn = document.createElement("button");
          minusBtn.type = "button";
          minusBtn.className = "eb-step-btn";
          minusBtn.textContent = "−";
          minusBtn.disabled = picked <= 0;
          minusBtn.onclick = () => {
            if (picked <= 0) return;
            playUiSound("click");
            activeSession.selectedDice[d.index] = picked - 1;
            renderBarterModal();
          };

          const cntEl = document.createElement("span");
          cntEl.className = "eb-step-cnt";
          cntEl.textContent = String(picked);

          const plusBtn = document.createElement("button");
          plusBtn.type = "button";
          plusBtn.className = "eb-step-btn";
          plusBtn.textContent = "+";
          plusBtn.disabled = picked >= d.count || remainingExtraDice <= 0;
          plusBtn.onclick = () => {
            if (picked >= d.count || remainingExtraDice <= 0) return;
            playUiSound("click");
            activeSession.selectedDice[d.index] = picked + 1;
            renderBarterModal();
          };

          stepper.appendChild(minusBtn);
          stepper.appendChild(cntEl);
          stepper.appendChild(plusBtn);

          card.appendChild(iconEl);
          card.appendChild(info);
          card.appendChild(stepper);
          grid.appendChild(card);
        });
      }

      if (grid.children.length === 0) {
        const empty = document.createElement("div");
        empty.className = "eb-empty-note";
        empty.textContent = "В вещмешке пока нет предметов и лишних кубиков для обмена.";
        rightCol.appendChild(empty);
      } else {
        rightCol.appendChild(grid);
      }

      const overpayNote = offeredVal > effPrice + 1e-9
        ? ` <span class="eb-nochange">(без сдачи)</span>`
        : "";
      summaryHtml = `Предложено: <strong>${formatNumberCompact(offeredVal)} / ${formatNumberCompact(effPrice)}</strong>${overpayNote}`;
    }

    body.appendChild(rightCol);
    modalEl.appendChild(body);

    // Нижняя панель с итогом и кнопкой «Обменять»
    const footer = document.createElement("div");
    footer.className = "eb-footer";

    const summaryEl = document.createElement("div");
    summaryEl.className = "eb-summary";
    summaryEl.innerHTML = summaryHtml;

    const confirmBtn = document.createElement("button");
    confirmBtn.type = "button";
    confirmBtn.className = "eb-confirm-btn";
    confirmBtn.textContent = "Обменять";
    confirmBtn.disabled = !canConfirm;
    confirmBtn.onclick = () => executeCurrentTrade();

    footer.appendChild(summaryEl);
    footer.appendChild(confirmBtn);
    modalEl.appendChild(footer);
  }

  function openBarterUI(opts) {
    const o = opts && typeof opts === "object" ? opts : {};
    const profile = getProfileForNpc(o.building, o.aptOrPair, o.slotId);
    if (!profile || !profile.canBarter || isNpcOnPills(o.building, o.aptOrPair, o.slotId, o.npcState)) {
      return false;
    }

    const modal = ensureBarterModalMounted();
    if (!modal) return false;

    if (window.HandsModule && typeof window.HandsModule.hideWatch === "function") {
      try { window.HandsModule.hideWatch(true); } catch (_) {}
    }
    if (window.TimeSystem && typeof window.TimeSystem.pause === "function") {
      try { window.TimeSystem.pause("barter"); } catch (_) {}
    }

    const firstAvailIdx = profile.offers.findIndex((item) => item.qty > 0);
    activeSession = {
      profile,
      npcName: o.npcName || profile.label,
      discount: Number(o.discount) || 0,
      selectedOfferIdx: firstAvailIdx,
      selectedItems: {},
      selectedDice: {},
      onTradeDone: typeof o.onTradeDone === "function" ? o.onTradeDone : null,
      onClose: typeof o.onClose === "function" ? o.onClose : null
    };

    renderBarterModal();
    modal.classList.add("visible");
    safeBridgeCall("onBarterOpenChange", true);
    playUiSound("click");
    return true;
  }

  function closeBarterUI() {
    if (!activeSession && (!modalEl || !modalEl.classList.contains("visible"))) return;
    const onCloseCb = activeSession && activeSession.onClose;
    activeSession = null;
    if (modalEl) {
      modalEl.classList.remove("visible");
      safeBridgeCall("onBarterOpenChange", false);
      modalEl.innerHTML = "";
    }
    if (window.TimeSystem && typeof window.TimeSystem.resume === "function") {
      try { window.TimeSystem.resume("barter"); } catch (_) {}
    }
    playUiSound("click");
    if (typeof onCloseCb === "function") {
      try { onCloseCb(); } catch (_) {}
    }
  }

  function isBarterOpen() {
    return Boolean(activeSession && modalEl && modalEl.classList.contains("visible"));
  }

  /* --------------------------------------------------------------------------
   * 9. ИНИЦИАЛИЗАЦИЯ, СБРОС И ПУБЛИЧНЫЙ API window.EconomyBarter
   * ------------------------------------------------------------------------ */
  function init(bridge) {
    hostBridge = bridge && typeof bridge === "object" ? bridge : null;
    if (typeof document !== "undefined" && document.head) {
      injectBarterStyles();
    }
    return window.EconomyBarter;
  }

  function reset() {
    closeBarterUI();
    barterDbRuntime = cloneBarterDb();
    if (window.EconomyBarter) window.EconomyBarter.BARTER_DB = barterDbRuntime;
    resetExtraInventory();
    resetSurvival();
    safeBridgeCall("onInventoryChanged");
  }

  window.EconomyBarter = {
    ITEMS_CATALOG,
    DICE_CATALOG,
    BARTER_DB: barterDbRuntime,
    init,
    reset,
    getProfileForNpc,
    canNpcBarter,
    openBarterUI,
    closeBarterUI,
    isBarterOpen,
    getExtraInventoryItems,
    getTradeInventory,
    addItem,
    removeItem,
    getItemCount,
    useItem,
    getSurvivalState,
    getEffectiveAwakeHours,
    canSleepNow,
    performSleep,
    setInjured,
    setChills,
    getSubtleVisualEffects,
    consumeKeroseneTick,
    getDiceInventory,
    spendDice
  };
})();