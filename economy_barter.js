/* ============================================================================
 * KOLA PATHOGEN — economy_barter.js
 * Автономный модуль экономики, бартера (24 торгующих + 10 неторгующих NPC),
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
      value: 1, tradable: true, special: false, usable: true,
      sheet: 1, icon: 7,
      desc: "Восковая свеча — даёт ровный свет в темноте."
    },
    kerosene: {
      id: "kerosene", name: "Керосин", category: "light",
      value: 6, tradable: true, special: false, usable: false,
      sheet: 3, icon: 9,
      desc: "Бутылка керосина для заправки керосиновой лампы (+10 мин света)."
    },
    kerosene_lamp: {
      id: "kerosene_lamp", name: "Керосиновая лампа", category: "light",
      value: 9, tradable: false, special: true, usable: false,
      sheet: 1, icon: 7,
      desc: "Надёжная керосиновая лампа. Работает на керосине и освещает всю комнату."
    },
    gasoline: {
      id: "gasoline", name: "Канистра бензина", category: "light",
      value: 18, tradable: false, special: true, usable: false,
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
      value: 9, tradable: true, special: false, usable: true,
      sheet: 2, icon: 13,
      desc: "Сгущёнка и конфеты — быстро бодрят (+2 ч без сна) и ценятся редко."
    },
    coffee: {
      id: "coffee", name: "Кофе", category: "food",
      value: 3, tradable: true, special: false, usable: true,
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
      value: 3, tradable: true, special: false, usable: true,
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
      value: 18, tradable: false, special: true, usable: false,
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
    { index: 0, name: "Карболитовый кубик",          tier: 0, value: 0, tradable: false },
    { index: 1, name: "Кап карликовой берёзы",       tier: 1, value: 0, tradable: false },
    { index: 2, name: "Саамский (олений рог)",       tier: 2, value: 1, tradable: false },
    { index: 3, name: "Поморский (китовое ребро)",   tier: 2, value: 1, tradable: false },
    { index: 4, name: "Арктический (моржовый клык)", tier: 2, value: 1, tradable: false },
    { index: 5, name: "Эвдиалитовый",                tier: 3, value: 2, tradable: false },
    { index: 6, name: "Шерловый",                    tier: 3, value: 2, tradable: false },
    { index: 7, name: "Астрофиллитовый",             tier: 3, value: 2, tradable: false }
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
   * 2. БАЗА БАРТЕРА (24 ТОРГУЮЩИХ + 10 НЕТОРГУЮЩИХ = 34 ЖИЛЬЦА)
   *    Базовая единица курса: 1 Восковая свеча = 1.
   * ------------------------------------------------------------------------ */
  function makeValueOffer(itemId, qty, price, isBuyback = false) {
    const cat = ITEMS_CATALOG[itemId];
    return {
      itemId,
      qty: Number(qty) || 1,
      initialQty: Number(qty) || 1,
      mode: "value",
      price: typeof price === "number" ? price : (cat ? cat.value : 1),
      isBuyback: Boolean(isBuyback)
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
    /* ======================== 10 NPC БЕЗ БАРТЕРА ======================== */
    "1:17": {
      key: "1:17", building: 1, aptOrPair: "17",
      slotId: "slot_1796609353588",
      label: "Бабушка из кв. 17",
      canBarter: false, isTrader: false, offers: []
    },
    "1:25": {
      key: "1:25", building: 1, aptOrPair: "25",
      slotId: "slot_1796609360326",
      label: "Соседка из кв. 25",
      canBarter: false, isTrader: false, offers: []
    },
    "2:3-4:first": {
      key: "2:3-4:first", building: 2, aptOrPair: "3-4",
      slotId: "b2_slot_1796694883890",
      label: "Геофизик-молчун (кв. 3–4)",
      canBarter: false, isTrader: false, offers: []
    },
    "2:3-4:second": {
      key: "2:3-4:second", building: 2, aptOrPair: "3-4",
      slotId: "b2_slot_1796698288491",
      label: "Геофизик-болтун (кв. 3–4)",
      canBarter: false, isTrader: false, offers: []
    },
    "2:15-16:first": {
      key: "2:15-16:first", building: 2, aptOrPair: "15-16",
      slotId: "b2_slot_1796696237329",
      label: "Работяга (кв. 15–16)",
      canBarter: false, isTrader: false, offers: []
    },
    "2:27-28:second": {
      key: "2:27-28:second", building: 2, aptOrPair: "27-28",
      slotId: "b2_slot_1796709820187",
      label: "Старушка-мать (кв. 27–28)",
      canBarter: false, isTrader: false, offers: []
    },
    "2:guard8": {
      key: "2:guard8", building: 2, aptOrPair: "guard8",
      slotId: "b2_slot_1796699405509",
      label: "Охранник Сопротивления (8 этаж)",
      canBarter: false, isTrader: false, offers: []
    },
    "2:29-30": {
      key: "2:29-30", building: 2, aptOrPair: "29-30",
      slotId: "b2_slot_1796699096616",
      label: "Лидер Сопротивления (кв. 29–30)",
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

    /* =================== 24 ТОРГУЮЩИХ NPC: ДОМ 1 (9 NPC) =================== */
    "1:16": {
      key: "1:16", building: 1, aptOrPair: "16",
      slotId: "slot_1796604504746",
      label: "Девушка из кв. 16",
      canBarter: true, isTrader: false,
      offers: [
        makeExactOffer("gasoline", 1, { sweets: 2 }, null, "Строго: 2× Сладости")
      ]
    },
    "1:18": {
      key: "1:18", building: 1, aptOrPair: "18",
      slotId: "slot_1796609355805",
      label: "Жилец из кв. 18",
      canBarter: true, isTrader: false,
      offers: [makeValueOffer("candle", 2, 1)]
    },
    "1:19": {
      key: "1:19", building: 1, aptOrPair: "19",
      slotId: "slot_1796609356194",
      label: "Дембель из кв. 19",
      canBarter: true, isTrader: false,
      offers: [
        makeValueOffer("candle", 2, 1),
        makeValueOffer("bandage", 1, 2)
      ]
    },
    "1:20": {
      key: "1:20", building: 1, aptOrPair: "20",
      slotId: "slot_1796609356507",
      label: "Сосед из кв. 20",
      canBarter: true, isTrader: false,
      offers: [makeValueOffer("potato", 1, 2)]
    },
    "1:21": {
      key: "1:21", building: 1, aptOrPair: "21",
      slotId: "slot_1796609357088",
      label: "Счетовод из кв. 21",
      canBarter: true, isTrader: false, allowOnPillsBarter: true,
      offers: [
        makeExactOffer("potato", 1, { stew: 1 }, null, "Строго: 1× Тушёнка")
      ]
    },
    "1:23": {
      key: "1:23", building: 1, aptOrPair: "23",
      slotId: "slot_1796609357796",
      label: "Моряк из кв. 23",
      canBarter: true, isTrader: false,
      offers: [
        makeExactOffer("coffee", 1, null, { 3: 3 }, "Строго: 3× Поморский (китовое ребро)"),
        makeValueOffer("candle", 1, 1)
      ]
    },
    "1:26": {
      key: "1:26", building: 1, aptOrPair: "26",
      slotId: "slot_1796609360452",
      label: "Мясник из кв. 26",
      canBarter: true, isTrader: false,
      offers: [makeValueOffer("stew", 1, 6)]
    },
    "1:27": {
      key: "1:27", building: 1, aptOrPair: "27",
      slotId: "slot_1796609361326",
      label: "Торговец 5-этажки (кв. 27)",
      canBarter: true, isTrader: true,
      offers: [
        makeValueOffer("candle", 2, 1),
        makeValueOffer("bandage", 1, 2),
        makeValueOffer("coffee", 1, 3),
        makeExactOffer("alcohol", 1, { potato: 9 }, null, "Строго: 9× Картошка")
      ]
    },
    "1:28": {
      key: "1:28", building: 1, aptOrPair: "28",
      slotId: "slot_1796609362184",
      label: "Суровый дед из кв. 28",
      canBarter: true, isTrader: false,
      offers: [makeValueOffer("paracetamol", 1, 2)]
    },

    /* ================== 24 ТОРГУЮЩИХ NPC: ДОМ 2 (15 NPC) ================== */
    "2:1-2": {
      key: "2:1-2", building: 2, aptOrPair: "1-2",
      slotId: "b2_slot_1796604504746",
      label: "Пацан с ножом (кв. 1–2)",
      canBarter: true, isTrader: false,
      offers: [makeValueOffer("candle", 2, 1)]
    },
    "2:5-6": {
      key: "2:5-6", building: 2, aptOrPair: "5-6",
      slotId: "b2_slot_1796695199355",
      label: "Бабуля-архивариус (кв. 5–6)",
      canBarter: true, isTrader: false,
      offers: [makeValueOffer("valerian", 1, 3)]
    },
    "2:7-8": {
      key: "2:7-8", building: 2, aptOrPair: "7-8",
      slotId: "b2_slot_1796695471463",
      label: "Милиционер (кв. 7–8)",
      canBarter: true, isTrader: false,
      offers: [
        makeValueOffer("candle", 2, 1),
        makeValueOffer("stew", 1, 6)
      ]
    },
    "2:9-10:first": {
      key: "2:9-10:first", building: 2, aptOrPair: "9-10",
      slotId: "b2_slot_1796695697008",
      label: "Жилец из кв. 9–10",
      canBarter: true, isTrader: false, allowOnPillsBarter: true,
      offers: [
        makeExactOffer("kerosene", 1, { candle: 6 }, null, "Строго: 6× Восковая свеча")
      ]
    },
    "2:9-10:second": {
      key: "2:9-10:second", building: 2, aptOrPair: "9-10",
      slotId: "b2_slot_1796698868545",
      label: "Сосед по секции (кв. 9–10)",
      canBarter: true, isTrader: false,
      offers: [makeValueOffer("candle", 1, 1)]
    },
    "2:11-12": {
      key: "2:11-12", building: 2, aptOrPair: "11-12",
      slotId: "b2_slot_1796695926743",
      label: "Девушка-медик (кв. 11–12)",
      canBarter: true, isTrader: false,
      offers: [
        makeValueOffer("bandage", 1, 2),
        makeExactOffer("sweets", 1, { bandage: 1, iodine: 1, paracetamol: 2, candle: 1 }, null, "Строго: 1× Бинт + 1× Йод + 2× Парацетамол + 1× Восковая свеча")
      ]
    },
    "2:15-16:second": {
      key: "2:15-16:second", building: 2, aptOrPair: "15-16",
      slotId: "b2_slot_1796696420939",
      label: "Старый дед (кв. 15–16)",
      canBarter: true, isTrader: false,
      offers: [
        makeValueOffer("potato", 1, 2),
        makeExactOffer("alcohol", 1, { kerosene: 3 }, null, "Строго: 3× Керосин")
      ]
    },
    "2:17-18:first": {
      key: "2:17-18:first", building: 2, aptOrPair: "17-18",
      slotId: "b2_slot_1796696617790",
      label: "Завмаг (кв. 17–18)",
      canBarter: true, isTrader: true,
      offers: [
        makeValueOffer("candle", 2, 1),
        makeValueOffer("kerosene", 1, 6),
        makeValueOffer("coffee", 1, 3),
        makeValueOffer("iodine", 1, 2),
        makeValueOffer("paracetamol", 1, 2),
        makeExactOffer(
          "kerosene_lamp", 1, null, { 2: 3, 3: 3, 4: 3 },
          "Строго: 3× Олений рог + 3× Китовое ребро + 3× Моржовый клык"
        ),
        makeExactOffer(
          "gasoline", 1, null, { 5: 3, 6: 3, 7: 3 },
          "Строго: 3× Эвдиалит + 3× Шерл + 3× Астрофиллит"
        )
      ]
    },
    "2:17-18:second": {
      key: "2:17-18:second", building: 2, aptOrPair: "17-18",
      slotId: "b2_slot_1796696888311",
      label: "Жена завмага (кв. 17–18)",
      canBarter: true, isTrader: false,
      offers: [
        makeValueOffer("valerian", 1, 3),
        makeValueOffer("potato", 1, 2)
      ]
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
      offers: [
        makeValueOffer("bandage", 1, 2),
        makeValueOffer("sweets", 1, 9)
      ]
    },
    "2:27-28:first": {
      key: "2:27-28:first", building: 2, aptOrPair: "27-28",
      slotId: "b2_slot_1796709458711",
      label: "Руководительница (кв. 27–28)",
      canBarter: true, isTrader: false, allowOnPillsBarter: true,
      offers: [
        makeExactOffer("iodine", 1, { paracetamol: 1 }, null, "Строго: 1× Парацетамол"),
        makeExactOffer("iodine", 1, { paracetamol: 1 }, null, "Строго: 1× Парацетамол")
      ]
    },
    "2:33-34:first": {
      key: "2:33-34:first", building: 2, aptOrPair: "33-34",
      slotId: "b2_slot_1796697099278",
      label: "Выживальщик с винтовкой (кв. 33–34)",
      canBarter: true, isTrader: false,
      offers: [
        makeValueOffer("kerosene", 1, 6),
        makeValueOffer("paracetamol", 1, 2)
      ]
    },
    "2:33-34:second": {
      key: "2:33-34:second", building: 2, aptOrPair: "33-34",
      slotId: "b2_slot_1796710876080",
      label: "Тихий дедок (кв. 33–34)",
      canBarter: true, isTrader: false,
      offers: [
        makeExactOffer("iodine", 1, { candle: 2 }, null, "Строго: 2× Восковая свеча")
      ]
    },
    "2:35-36": {
      key: "2:35-36", building: 2, aptOrPair: "35-36",
      slotId: "b2_slot_1796710574871",
      label: "Проходчик (кв. 35–36)",
      canBarter: true, isTrader: false,
      offers: [
        makeExactOffer("kerosene", 1, null, { 7: 3 }, "Строго: 3× Астрофиллитовый"),
        makeValueOffer("candle", 2, 1)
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
        allowOnPillsBarter: Boolean(tpl.allowOnPillsBarter),
        offers: tpl.offers.map((o) => ({
          itemId: o.itemId,
          qty: o.qty,
          initialQty: o.initialQty,
          mode: o.mode,
          price: o.price,
          isBuyback: Boolean(o.isBuyback),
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

  function setUiEventText(text, opts) {
    if (!text) return;
    safeBridgeCall("setEventText", text, opts);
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

  function getTradableItemCount(itemId) {
    const count = getItemCount(itemId);
    if (itemId === "candle") {
      const cs = readCoreState();
      if (cs && cs.lightMode === "candle") {
        return Math.max(0, count - 1);
      }
    }
    return count;
  }

  function getExtraInventoryItems() {
    const list = [];
    for (let i = 0; i < EXTRA_ITEM_IDS.length; i++) {
      const id = EXTRA_ITEM_IDS[i];
      const count = getItemCount(id);
      if (count <= 0) continue;
      const cat = ITEMS_CATALOG[id];
      const caption = count > 1 ? `${cat.name} (${count} шт.)` : cat.name;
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
      const count = getTradableItemCount(id);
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
        const rawOwned = window.localStorage.getItem("ochko_owned_counts")
          || window.localStorage.getItem("ochko_player_inventory");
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
    let wonDiceCount = 0;
    for (let i = 1; i < 8; i++) {
      wonDiceCount += Math.max(0, Math.floor(Number(ownedCounts[i]) || 0));
    }
    const tradableExtraCount = Math.min(wonDiceCount, Math.max(0, totalCount - MIN_DICE_TOTAL));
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
      if (!Number.isInteger(idx) || idx <= 0 || idx >= 8) return false;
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
        const serializedOwned = JSON.stringify(nextOwned);
        window.localStorage.setItem("ochko_owned_counts", serializedOwned);
        window.localStorage.setItem("ochko_player_inventory", serializedOwned);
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
      if (!survival.injured && !survival.woundNeedsDisinfection) {
        if (survival.woundDisinfected) {
          result = { ok: false, consumed: false, text: "Рана уже обработана йодом." };
        } else if (survival.chills) {
          result = { ok: false, consumed: false, text: "Йод от озноба не поможет — он нужен для обработки раны." };
        } else {
          result = { ok: false, consumed: false, text: "Сейчас нечего обрабатывать — йод пригодится при ранении." };
        }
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
    } else if (itemId === "stew") {
      removeItem("stew", 1);
      result = {
        ok: true, consumed: true,
        text: "Ты открыл и съел банку тушёнки. Стало немного теплее."
      };
    } else if (itemId === "kerosene" || itemId === "kerosene_lamp") {
      result = { ok: false, consumed: false, text: cat.desc };
    }

    if (result.ok) {
      if (itemId === "coffee" || itemId === "valerian") {
        playUiSound("water");
      } else if (itemId === "sweets" || itemId === "potato" || itemId === "stew") {
        playUiSound("can");
      } else if (itemId === "bandage" || itemId === "iodine" || itemId === "paracetamol") {
        playUiSound("click");
      }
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
    const profile = getProfileForNpc(building, aptOrPair, slotId);
    if (!profile || !profile.canBarter) return false;
    if (isNpcOnPills(building, aptOrPair, slotId, npcState) && !profile.allowOnPillsBarter) {
      return false;
    }
    return true;
  }

  function depositItemToProfile(profile, itemId, qty, isBuyback = true) {
    const n = Math.floor(Number(qty) || 0);
    const cat = ITEMS_CATALOG[itemId];
    if (!profile || !cat || n <= 0 || cat.value <= 0) return false;
    const buybackFlag = Boolean(isBuyback);
    const existing = profile.offers.find(
      (o) => o.mode === "value" && o.itemId === itemId && Boolean(o.isBuyback) === buybackFlag
    );
    if (existing) {
      existing.qty += n;
    } else {
      profile.offers.push(makeValueOffer(itemId, n, cat.value, buybackFlag));
    }
    return true;
  }

  function addItemToNpcBarter(building, aptOrPair, slotId, itemId, qty = 1) {
    const profile = getProfileForNpc(building, aptOrPair, slotId);
    if (!profile) return false;
    const added = depositItemToProfile(profile, itemId, Math.floor(Number(qty) || 0));
    if (added && isBarterOpen() && activeSession && activeSession.profile === profile) {
      renderBarterModal();
    }
    return added;
  }

  /* --------------------------------------------------------------------------
   * 8. DIEGETIC 3D-ИНТЕРФЕЙС БАРТЕРА (#barter-overlay)
   * ------------------------------------------------------------------------ */
  let overlayEl = null;
  let threeCanvasEl = null;
  let helpBodyHintEl = null;
  let stylesInjected = false;
  let activeSession = null;
  let escapeBound = false;

  // Единый лёгкий Three.js-контекст для всех 3D-предметов и кубиков в бартере
  let THREE = null;
  let GLTFLoaderCtor = null;
  let gltfLoaderInstance = null;
  let threeLoadPromise = null;
  let threeRenderer = null;
  let threeScene = null;
  let threeCamera = null;
  let threeAmbientLight = null;
  let threeKeyLight = null;
  let threeRimLight = null;
  let threeRafId = null;
  let threeLastTime = 0;

  // Реестр активных 3D-слотов на экране и кэши
  let renderSlots = [];
  const thumbDataUrlCache = new Map();
  const grayTextureCache = new WeakMap();
  const glbTemplateCache = new Map(); // key -> THREE.Group | "loading" | "missing"
  const diceMaterialCache = new Map(); // diceIdx -> { colorMat, grayMat }

  // Ассеты текстур из рюкзака и Очко
  const BARTER_OUTLINE_THICKNESS = 0.028;
  const BARTER_ASSETS = {
    started: false,
    trim1Src: null,
    trim2Src: null,
    trim3Src: null,
    diceTrimCanvas: null,
    diceGeo: null,
    diceGlbAttempted: false
  };
  const barterTex = {
    trim1: null, trim2: null, trim3: null,
    potatoColor: null, potatoBump: null,
    candleColor: null, candleBump: null,
    paracetamolPack: null
  };
  const barterMats = {
    ready: false,
    trim1: null, trim1Metal: null, trim2: null, trim3: null, glass: null,
    potato: null, candle: null, wick: null, darkRim: null, coffeeSide: null,
    paracetamolBox: null, gasolineBody: null, gasolineCap: null,
    lampBrass: null, lampGlass: null, fallbackBox: null,
    outline: null
  };

  const SHORT_UPPER_NAMES = {
    candle: "СВЕЧА",
    kerosene: "КЕРОСИН",
    kerosene_lamp: "ЛАМПА",
    gasoline: "БЕНЗИН",
    potato: "КАРТОШКА",
    stew: "ТУШЁНКА",
    sweets: "СЛАДОСТИ",
    coffee: "КОФЕ",
    bandage: "БИНТ",
    iodine: "ЙОД",
    valerian: "ВАЛЕРИАНА",
    paracetamol: "ПАРАЦЕТАМОЛ",
    alcohol: "СПИРТ 70%",
    admin_pills: "ТАБЛЕТКИ ГО",
    leaflet: "ЛИСТОВКА"
  };

  const SHORT_DICE_NAMES = {
    0: "КАРБОЛИТ",
    1: "БЕРЁЗОВЫЙ КАП",
    2: "ОЛЕНИЙ РОГ",
    3: "КИТОВОЕ РЕБРО",
    4: "МОРЖОВЫЙ КЛЫК",
    5: "ЭВДИАЛИТ",
    6: "ШЕРЛ",
    7: "АСТРОФИЛЛИТ"
  };

  // Таблица 8 видов кубиков и UV Т-креста из Очко (6).html
  const OCHKO_DICE_TYPES = [
    { id: 0, col: 0, baseRow: 0, pipRow: 1, roughness: 0.22, metalness: 0.05, fallbackBase: "#241410", fallbackPip: "#dcd5c9" },
    { id: 1, col: 1, baseRow: 0, pipRow: 1, roughness: 0.30, metalness: 0.04, fallbackBase: "#8e4d18", fallbackPip: "#23150e" },
    { id: 2, col: 2, baseRow: 0, pipRow: 1, roughness: 0.38, metalness: 0.05, fallbackBase: "#a8a295", fallbackPip: "#3b3833" },
    { id: 3, col: 3, baseRow: 0, pipRow: 1, roughness: 0.28, metalness: 0.04, fallbackBase: "#d6a856", fallbackPip: "#0d0f13" },
    { id: 4, col: 0, baseRow: 2, pipRow: 3, roughness: 0.26, metalness: 0.04, fallbackBase: "#e5cda5", fallbackPip: "#b28448" },
    { id: 5, col: 1, baseRow: 2, pipRow: 3, roughness: 0.20, metalness: 0.08, fallbackBase: "#8f223b", fallbackPip: "#111114" },
    { id: 6, col: 2, baseRow: 2, pipRow: 3, roughness: 0.16, metalness: 0.15, fallbackBase: "#141619", fallbackPip: "#d4dae0" },
    { id: 7, col: 3, baseRow: 2, pipRow: 3, roughness: 0.22, metalness: 0.22, fallbackBase: "#2b1b11", fallbackPip: "#e3b94b" }
  ];

  const OCHKO_T_SLOTS = {
    3: { gx: 1, gy: 0 },
    6: { gx: 0, gy: 1 },
    5: { gx: 1, gy: 1 },
    1: { gx: 2, gy: 1 },
    2: { gx: 3, gy: 1 },
    4: { gx: 1, gy: 2 }
  };

  const OCHKO_PIP_LAYOUTS = {
    1: [[1 / 2, 1 / 2, 1.14]],
    5: [[0.31, 0.31, 1], [0.69, 0.31, 1], [1 / 2, 1 / 2, 1], [0.31, 0.69, 1], [0.69, 0.69, 1]],
    4: [[0.31, 0.31, 1], [0.69, 0.31, 1], [0.31, 0.69, 1], [0.69, 0.69, 1]],
    6: [
      [0.30, 0.30, 1], [1 / 2, 0.30, 1], [0.70, 0.30, 1],
      [0.30, 0.70, 1], [1 / 2, 0.70, 1], [0.70, 0.70, 1]
    ],
    3: [[0.31, 0.31, 1], [1 / 2, 1 / 2, 1], [0.69, 0.69, 1]],
    2: [[0.31, 0.31, 1], [0.69, 0.69, 1]]
  };

  function getShortItemLabel(itemId) {
    if (SHORT_UPPER_NAMES[itemId]) return SHORT_UPPER_NAMES[itemId];
    const cat = ITEMS_CATALOG[itemId];
    return (cat ? cat.name : String(itemId || "")).toUpperCase();
  }

  function getShortDiceLabel(diceIdx) {
    if (SHORT_DICE_NAMES[diceIdx]) return SHORT_DICE_NAMES[diceIdx];
    const d = DICE_CATALOG[diceIdx];
    return (d ? d.name : `КУБИК #${diceIdx}`).toUpperCase();
  }

  function playBarterClickSound() {
    try {
      if (window.AudioSystem && typeof window.AudioSystem.playCardSound === "function") {
        window.AudioSystem.playCardSound("hover");
        return;
      }
    } catch (_) {}
    playUiSound("click");
  }

  function injectBarterStyles() {
    if (stylesInjected || document.getElementById("economy-barter-styles")) {
      stylesInjected = true;
      return;
    }
    const style = document.createElement("style");
    style.id = "economy-barter-styles";
    style.textContent = `
      body.barter-open #top-event-box,
      body.barter-open #bottom-hud,
      body.barter-open #scene-back-btn,
      body.barter-open #menu-top-btn,
      body.barter-open #settings-top-btn,
      body.barter-open #backpack-btn,
      body.barter-open #watch-top-btn,
      body.barter-open #diary-btn,
      body.barter-open #diary-toast,
      body.barter-open #fullscreen-btn {
        opacity: 0 !important;
        pointer-events: none !important;
      }

      #barter-overlay {
        position: absolute;
        inset: 0;
        z-index: 38;
        display: none;
        pointer-events: auto;
        font-family: 'Georgia', serif;
        color: #ebe2d2;
        user-select: none;
        -webkit-user-select: none;
        overflow: hidden;
      }
      #barter-overlay.visible {
        display: block;
      }
      .eb-bottom-vignette {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 40%;
        background: linear-gradient(
          to bottom,
          rgba(0, 0, 0, 0) 0%,
          rgba(0, 0, 0, 0.52) 34%,
          rgba(0, 0, 0, 0.84) 72%,
          rgba(0, 0, 0, 0.94) 100%
        );
        pointer-events: none;
        z-index: 1;
      }
      .eb-three-canvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 3;
      }
      /* Контейнер основной сцены бартера — синхронно сдвигается при открытии справки */
      #barter-main-stage {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        right: 0;
        z-index: 4;
        pointer-events: none;
        transition: right 0.38s cubic-bezier(0.22, 1, 0.36, 1);
      }
      #barter-overlay.help-open #barter-main-stage {
        right: 432px;
      }

      /* Правый верхний угол рабочей области: ? + ЗАКРЫТЬ */
      .eb-top-actions {
        position: absolute;
        top: 16px;
        right: 18px;
        z-index: 6;
        display: flex;
        align-items: center;
        gap: 8px;
        pointer-events: auto;
      }
      .eb-help-toggle-btn {
        width: 36px;
        height: 36px;
        background: linear-gradient(180deg, rgba(32, 33, 35, 0.94) 0%, rgba(20, 21, 23, 0.96) 100%);
        color: #dfd6c6;
        border: 1px solid rgba(255, 255, 255, 0.14);
        border-radius: 3px;
        font: 700 15px/1 'Georgia', serif;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.06);
        transition: color 180ms ease, border-color 180ms ease, background 180ms ease, box-shadow 180ms ease;
      }
      .eb-help-toggle-btn:hover {
        color: #f6efe0;
        border-color: rgba(215, 195, 160, 0.38);
      }
      .eb-help-toggle-btn.active {
        background: linear-gradient(180deg, rgba(24, 38, 39, 0.95) 0%, rgba(14, 24, 25, 0.97) 100%);
        color: #99f6e4;
        border-color: rgba(45, 212, 191, 0.55);
        box-shadow: 0 0 14px rgba(45, 212, 191, 0.28);
      }
      .eb-close-btn {
        background: linear-gradient(180deg, rgba(32, 33, 35, 0.94) 0%, rgba(20, 21, 23, 0.96) 100%);
        color: #dfd6c6;
        border: 1px solid rgba(255, 255, 255, 0.14);
        border-radius: 3px;
        padding: 10px 22px;
        font: 600 12.5px/1 'Georgia', serif;
        letter-spacing: 1.4px;
        text-transform: uppercase;
        cursor: pointer;
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.06);
        transition: color 180ms ease, border-color 180ms ease, background 180ms ease;
      }
      .eb-close-btn:hover {
        color: #f6efe0;
        border-color: rgba(215, 195, 160, 0.38);
        background: linear-gradient(180deg, rgba(44, 45, 48, 0.96) 0%, rgba(26, 27, 30, 0.98) 100%);
      }

      /* Верхний центр: переключатель предложений */
      #barter-offer-switcher {
        position: absolute;
        top: 18px;
        left: 50%;
        transform: translateX(-50%);
        display: flex;
        align-items: flex-start;
        justify-content: center;
        gap: 16px;
        z-index: 5;
        pointer-events: auto;
      }
      #barter-offer-switcher.many-offers {
        gap: 10px;
      }
      #barter-offer-switcher.many-offers .eb-thumb-circle {
        width: 44px;
        height: 44px;
      }
      #barter-offer-switcher.many-offers .eb-thumb-img {
        width: 38px;
        height: 38px;
      }
      #barter-overlay.help-open #barter-offer-switcher.many-offers {
        gap: 7px;
        top: 18px;
      }
      #barter-overlay.help-open #barter-offer-switcher.many-offers .eb-thumb-circle {
        width: 38px;
        height: 38px;
      }
      #barter-overlay.help-open #barter-offer-switcher.many-offers .eb-thumb-img {
        width: 32px;
        height: 32px;
      }
      .eb-thumb-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        cursor: pointer;
        background: none;
        border: none;
        padding: 0;
        color: inherit;
        font-family: 'Georgia', serif;
      }
      .eb-thumb-circle {
        position: relative;
        width: 56px;
        height: 56px;
        border-radius: 50%;
        background: radial-gradient(circle at 50% 42%, rgba(36, 30, 24, 0.72) 0%, rgba(10, 9, 8, 0.86) 100%);
        border: 1px solid rgba(255, 255, 255, 0.18);
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        filter: grayscale(1) brightness(0.55);
        transition: filter 200ms ease, border-color 200ms ease, box-shadow 200ms ease, transform 200ms ease;
      }
      .eb-thumb-wrap:hover .eb-thumb-circle {
        filter: grayscale(0.4) brightness(0.8);
        transform: translateY(-1px);
      }
      .eb-thumb-wrap.selected .eb-thumb-circle {
        filter: grayscale(0) brightness(1.04);
        border-color: rgba(225, 185, 115, 0.85);
        box-shadow: 0 0 16px rgba(225, 185, 115, 0.42), inset 0 0 10px rgba(225, 185, 115, 0.22);
      }
      .eb-thumb-img {
        width: 48px;
        height: 48px;
        object-fit: contain;
        pointer-events: none;
      }
      .eb-thumb-fallback {
        width: 34px;
        height: 34px;
        border-radius: 4px;
        pointer-events: none;
      }
      .eb-thumb-caption {
        font-size: 10.5px;
        letter-spacing: 0.9px;
        text-transform: uppercase;
        color: #e6d9c2;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.95);
        padding-bottom: 2px;
        border-bottom: 1px solid rgba(225, 185, 115, 0.45);
        white-space: nowrap;
      }

      /* Нижняя строка обмена (ZERO boxes, ZERO borders) */
      .eb-stage-row {
        position: absolute;
        left: 50%;
        bottom: 84px;
        transform: translateX(-50%);
        width: min(95%, 1040px);
        display: flex;
        align-items: flex-end;
        justify-content: center;
        gap: 26px;
        z-index: 4;
        pointer-events: none;
      }
      #barter-overlay.help-open .eb-stage-row {
        gap: 18px;
      }
      .eb-npc-side {
        flex: 0 0 auto;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-end;
        padding-right: 0;
        pointer-events: none;
      }
      .eb-npc-offer-group {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
      }
      .eb-slot-npc {
        position: relative;
        width: 148px;
        height: 148px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .eb-slot-glow {
        position: absolute;
        inset: -16px;
        border-radius: 50%;
        background: radial-gradient(
          circle at 50% 52%,
          rgba(232, 184, 112, 0.32) 0%,
          rgba(204, 145, 70, 0.12) 44%,
          rgba(0, 0, 0, 0) 74%
        );
        opacity: 0;
        transition: opacity 200ms ease;
        pointer-events: none;
        z-index: 1;
      }
      .eb-slot-glow.on {
        opacity: 1;
      }
      .eb-3d-mount {
        position: relative;
        width: 100%;
        height: 100%;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .eb-2d-fallback {
        width: 62%;
        height: 62%;
        border-radius: 8px;
        transition: filter 200ms ease, transform 200ms ease, opacity 200ms ease;
      }
      .eb-2d-fallback.dim {
        filter: grayscale(1) brightness(0.45);
        opacity: 0.78;
      }
      .eb-npc-label {
        font-size: 14.5px;
        font-weight: 600;
        letter-spacing: 1.3px;
        text-transform: uppercase;
        color: #ede4d3;
        text-shadow: 0 2px 8px rgba(0, 0, 0, 0.95);
        white-space: nowrap;
      }
      .eb-arrows {
        flex: 0 0 auto;
        font-size: 40px;
        line-height: 1;
        color: #e8e0cf;
        opacity: 0.92;
        margin-bottom: 58px;
        text-shadow: 0 2px 12px rgba(0, 0, 0, 0.92);
        pointer-events: none;
      }
      #barter-overlay.help-open .eb-arrows {
        font-size: 32px;
      }
      .eb-player-side {
        flex: 0 1 auto;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-end;
        padding-left: 0;
        min-width: 0;
        pointer-events: auto;
      }
      .eb-player-block {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        max-width: 100%;
      }
      .eb-items-row {
        display: flex;
        flex-direction: row;
        align-items: flex-end;
        justify-content: center;
        gap: 12px;
        flex-wrap: nowrap;
      }
      #barter-overlay.help-open .eb-items-row.wrap-items {
        flex-wrap: wrap;
        max-width: 480px;
      }
      .eb-player-slot {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        cursor: pointer;
        background: none;
        border: none;
        padding: 0;
        color: inherit;
        font-family: 'Georgia', serif;
        transition: transform 180ms ease;
      }
      .eb-player-slot.interactive:hover {
        transform: translateY(-4px);
      }
      .eb-player-slot.static-slot {
        cursor: default;
      }
      .eb-slot-box {
        position: relative;
        width: 108px;
        height: 108px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .eb-items-row.compact .eb-slot-box,
      #barter-overlay.help-open .eb-slot-box {
        width: 82px;
        height: 82px;
      }
      .eb-items-row.ultra-compact .eb-slot-box,
      #barter-overlay.help-open .eb-items-row.compact .eb-slot-box {
        width: 68px;
        height: 68px;
      }
      #barter-overlay.help-open .eb-slot-npc {
        width: 128px;
        height: 128px;
      }
      .eb-slot-minus {
        position: absolute;
        top: 2px;
        right: 2px;
        z-index: 6;
        width: 22px;
        height: 22px;
        border-radius: 50%;
        background: rgba(16, 17, 19, 0.88);
        border: 1px solid rgba(225, 185, 115, 0.45);
        color: #ebe2d2;
        font: bold 14px/1 'Georgia', serif;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        opacity: 0;
        transition: opacity 160ms ease, background 160ms ease;
      }
      .eb-player-slot:hover .eb-slot-minus,
      .eb-slot-minus:focus {
        opacity: 1;
      }
      .eb-slot-minus:hover {
        background: rgba(46, 36, 26, 0.96);
      }
      .eb-slot-qty {
        min-height: 17px;
        font-size: 13px;
        font-weight: 600;
        letter-spacing: 0.6px;
        color: #f0e4cc;
        text-shadow: 0 1px 6px rgba(0, 0, 0, 0.95);
        transition: opacity 200ms ease, color 200ms ease;
      }
      .eb-slot-qty.dim {
        color: rgba(196, 188, 174, 0.46);
      }
      .eb-progress-line {
        font-size: 13.5px;
        font-weight: 600;
        letter-spacing: 1.1px;
        text-transform: uppercase;
        color: rgba(196, 188, 174, 0.56);
        text-shadow: 0 2px 8px rgba(0, 0, 0, 0.95);
        transition: color 200ms ease;
        text-align: center;
        white-space: normal;
        max-width: 480px;
        line-height: 1.32;
      }
      .eb-progress-line.ready {
        color: #f3e9d6;
      }
      .eb-empty-msg {
        font-size: 13px;
        font-style: italic;
        color: rgba(205, 194, 176, 0.58);
        padding: 36px 8px;
        text-shadow: 0 2px 8px rgba(0, 0, 0, 0.95);
      }
      /* Нижний центр: кнопка ОБМЕНЯТЬ */
      .eb-confirm-wrap {
        position: absolute;
        left: 50%;
        bottom: 24px;
        transform: translateX(-50%);
        z-index: 6;
        pointer-events: auto;
      }
      .eb-confirm-btn {
        background: linear-gradient(180deg, rgba(28, 30, 32, 0.94) 0%, rgba(16, 17, 19, 0.96) 100%);
        color: rgba(168, 166, 160, 0.46);
        border: 1px solid rgba(255, 255, 255, 0.11);
        border-radius: 3px;
        padding: 10px 34px;
        font: 600 13.5px/1 'Georgia', serif;
        letter-spacing: 1.6px;
        text-transform: uppercase;
        cursor: default;
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.72);
        transition: color 200ms ease, border-color 200ms ease, box-shadow 200ms ease, background 200ms ease;
      }
      .eb-confirm-btn:not(:disabled) {
        background: linear-gradient(180deg, rgba(24, 38, 39, 0.95) 0%, rgba(14, 24, 25, 0.97) 100%);
        color: #d8f3ef;
        border: 1px solid rgba(45, 212, 191, 0.55);
        box-shadow: 0 0 18px rgba(45, 212, 191, 0.32), inset 0 0 10px rgba(45, 212, 191, 0.12);
        cursor: pointer;
      }
      .eb-confirm-btn:not(:disabled):hover {
        background: linear-gradient(180deg, rgba(28, 48, 49, 0.98) 0%, rgba(16, 30, 31, 0.98) 100%);
        box-shadow: 0 0 24px rgba(45, 212, 191, 0.48), inset 0 0 14px rgba(45, 212, 191, 0.18);
      }

      /* Правая чёрная полоса справки #barter-help-panel в стиле Static Dread */
      #barter-help-panel {
        position: absolute;
        top: 0;
        bottom: 0;
        right: 42px;
        width: 384px;
        z-index: 8;
        pointer-events: none;
        opacity: 0;
        transform: translate3d(440px, 0, 0);
        transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease;
      }
      #barter-overlay.help-open #barter-help-panel {
        opacity: 1;
        pointer-events: auto;
        transform: translate3d(0, 0, 0);
      }
      #barter-help-panel::before {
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
      .eb-help-surface {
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
      .eb-help-inner {
        position: relative;
        z-index: 2;
        height: 100%;
        padding: 58px 28px 34px 28px;
        display: flex;
        flex-direction: column;
        gap: 18px;
        box-sizing: border-box;
      }
      .eb-help-head {
        text-align: center;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
      }
      .eb-help-npc {
        font-family: 'Georgia', serif;
        font-size: 17px;
        font-weight: 700;
        letter-spacing: 1.8px;
        text-transform: uppercase;
        color: #f4f2ec;
        text-shadow: 0 2px 10px rgba(0, 0, 0, 0.9);
      }
      .eb-help-badge {
        font-family: 'Courier New', Consolas, monospace;
        font-size: 11px;
        letter-spacing: 1.1px;
        text-transform: uppercase;
        color: #7ee8d8;
        border: 1px solid rgba(45, 212, 191, 0.42);
        background: rgba(13, 148, 136, 0.14);
        padding: 2px 8px;
        border-radius: 2px;
      }
      .eb-help-section {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .eb-help-sec-title {
        font-family: 'Georgia', serif;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 1.5px;
        text-transform: uppercase;
        color: #d6c3a1;
      }
      .eb-help-item-title {
        font-family: 'Georgia', serif;
        font-size: 15px;
        font-weight: 700;
        color: #f2ede2;
      }
      .eb-help-buyback-tag {
        display: inline-block;
        margin-left: 6px;
        font-family: 'Courier New', Consolas, monospace;
        font-size: 10.5px;
        text-transform: uppercase;
        color: #e6c48a;
        border: 1px solid rgba(225, 185, 115, 0.42);
        padding: 1px 6px;
        border-radius: 2px;
        vertical-align: middle;
      }
      .eb-help-text {
        font-family: 'Courier New', Consolas, monospace;
        font-size: 13.5px;
        line-height: 1.52;
        color: #dcd6ca;
      }
      .eb-help-rate {
        font-family: 'Courier New', Consolas, monospace;
        font-size: 13px;
        color: #99f6e4;
      }
      .eb-help-collapse-btn {
        margin-top: auto;
        width: 100%;
        height: 42px;
        border: none;
        outline: none;
        background: #171a1d;
        color: #dfd9ce;
        cursor: pointer;
        font-family: 'Georgia', serif;
        font-size: 12.5px;
        font-weight: 700;
        letter-spacing: 1.3px;
        text-transform: uppercase;
        clip-path: polygon(
          3px 2px, 14% 0px, 29% 2px, 46% 1px, 64% 3px, 82% 0px, calc(100% - 4px) 2px,
          100% 24%, calc(100% - 2px) 54%, 100% 82%, calc(100% - 3px) calc(100% - 1px),
          84% 100%, 67% calc(100% - 2px), 48% 100%, 26% calc(100% - 2px), 11% 100%, 2px calc(100% - 2px),
          0px 72%, 2px 42%, 0px 18%
        );
        transition: background-color 0.2s ease, color 0.2s ease;
      }
      .eb-help-collapse-btn:hover {
        background-color: #242a2e;
        color: #99f6e4;
      }
    `;
    document.head.appendChild(style);
    stylesInjected = true;
  }

  /* ---- 8A. ЗАГРУЗКА THREE.JS + GLTFLoader И РЕАЛЬНЫХ ТЕКСТУР / МОДЕЛЕЙ ---- */
  function lerpNum(a, b, t) { return a + (b - a) * t; }

  function makeOffscreenCanvas(w, h) {
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(w));
    c.height = Math.max(1, Math.round(h));
    return c;
  }

  function loadImageCandidates(paths) {
    return new Promise((resolve) => {
      if (typeof Image === "undefined" || !paths || !paths.length) {
        resolve(null);
        return;
      }
      let idx = 0;
      const next = () => {
        if (idx >= paths.length) { resolve(null); return; }
        const img = new Image();
        img.onload = () => {
          if (img.naturalWidth > 0) resolve(img);
          else { idx++; next(); }
        };
        img.onerror = () => { idx++; next(); };
        img.src = encodeURI(paths[idx]);
      };
      next();
    });
  }

  function buildFallbackTrim1() {
    const c = makeOffscreenCanvas(768, 432);
    const g = c.getContext("2d");
    if (!g) return c;
    g.fillStyle = "#000"; g.fillRect(0, 0, 768, 432);
    const cw = 256, ch = 144;
    const cell = (col, row, bg, fn) => {
      const x = col * cw + 2, y = row * ch + 2, w = cw - 4, h = ch - 4;
      g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
      g.fillStyle = bg; g.fillRect(x, y, w, h); fn(x, y, w, h); g.restore();
    };
    cell(0, 0, "#d7c39c", (x, y, w, h) => {
      g.fillStyle = "#a33327"; g.fillRect(x, y, w, h * 0.24); g.fillRect(x, y + h * 0.78, w, h * 0.22);
      g.fillStyle = "#221a14"; g.font = "bold 28px Georgia"; g.textAlign = "center";
      g.fillText("ТУШЁНКА", x + w / 2, y + h * 0.58);
    });
    cell(1, 0, "#6e7170", (x, y, w, h) => {
      for (let r = 56; r >= 16; r -= 14) {
        g.beginPath(); g.arc(x + w / 2, y + h / 2, r, 0, Math.PI * 2);
        g.strokeStyle = "#2b2c2b"; g.lineWidth = 3; g.stroke();
      }
    });
    cell(2, 0, "#b8965d", (x, y, w, h) => {
      for (let i = 0; i < 60; i++) {
        g.fillStyle = i % 2 ? "rgba(72,50,24,0.34)" : "rgba(230,206,158,0.22)";
        g.beginPath(); g.arc(x + ((i * 37) % w), y + ((i * 53) % h), 3, 0, Math.PI * 2); g.fill();
      }
    });
    cell(0, 1, "#ece9e1", (x, y, w, h) => {
      for (let i = 0; i < 40; i++) {
        g.fillStyle = i % 2 ? "rgba(255,255,255,0.22)" : "rgba(130,115,92,0.16)";
        g.fillRect(x + ((i * 41) % w), y + ((i * 29) % h), 18, 3);
      }
    });
    cell(1, 1, "#e7dec9", (x, y, w, h) => {
      const labels = ["ВАЛЕРИАНА", "ЙОД 5%", "СПИРТ 70%"];
      const stripes = ["#8c7c48", "#8f5127", "#3d6b94"];
      labels.forEach((txt, i) => {
        const sy = y + i * (h / 3);
        g.strokeStyle = stripes[i]; g.lineWidth = 3; g.strokeRect(x + 6, sy + 4, w - 12, h / 3 - 8);
        g.fillStyle = "#1d1a16"; g.font = "bold 20px Georgia"; g.textAlign = "center";
        g.fillText(txt, x + w / 2, sy + h / 6 + 7);
      });
    });
    cell(2, 1, "#382419", (x, y, w, h) => {
      for (let gx = x + 6; gx < x + w; gx += 12) { g.fillStyle = "#1c100a"; g.fillRect(gx, y, 5, h); }
    });
    cell(0, 2, "#d8d1c3", (x, y, w, h) => {
      g.fillStyle = "#b0322a";
      g.fillRect(x + w / 2 - 14, y + 18, 28, 9); g.fillRect(x + w / 2 - 4, y + 9, 9, 28);
      g.fillStyle = "#2a4459"; g.font = "bold 18px sans-serif"; g.textAlign = "center";
      g.fillText("БИНТ СТЕРИЛЬНЫЙ", x + w / 2, y + h * 0.65);
    });
    cell(1, 2, "#cfc6b4", (x, y, w, h) => {
      g.strokeStyle = "rgba(90,78,60,0.32)"; g.lineWidth = 1;
      for (let gx = x; gx < x + w; gx += 6) { g.beginPath(); g.moveTo(gx, y); g.lineTo(gx, y + h); g.stroke(); }
      for (let gy = y; gy < y + h; gy += 6) { g.beginPath(); g.moveTo(x, gy); g.lineTo(x + w, gy); g.stroke(); }
    });
    cell(2, 2, "#e8eef2", (x, y, w, h) => {
      g.fillStyle = "#1d6c9e"; g.fillRect(x, y + 10, w, h * 0.24); g.fillRect(x, y + h * 0.72, w, h * 0.22);
      g.fillStyle = "#14496e"; g.font = "bold 17px sans-serif"; g.textAlign = "center";
      g.fillText("СГУЩЁННОЕ", x + w / 2, y + h * 0.48); g.fillText("МОЛОКО", x + w / 2, y + h * 0.64);
    });
    return c;
  }

  function buildFallbackTrim2() {
    const c = makeOffscreenCanvas(768, 432);
    const g = c.getContext("2d");
    if (!g) return c;
    g.fillStyle = "#000"; g.fillRect(0, 0, 768, 432);
    const cw = 256, ch = 144;
    const cell = (col, row, bg, fn) => {
      const x = col * cw + 2, y = row * ch + 2, w = cw - 4, h = ch - 4;
      g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
      g.fillStyle = bg; g.fillRect(x, y, w, h); fn(x, y, w, h); g.restore();
    };
    cell(0, 0, "#dfd2b4", (x, y, w, h) => {
      g.strokeStyle = "#3a3124"; g.lineWidth = 2; g.strokeRect(x + 8, y + 8, w - 16, h - 16);
      g.fillStyle = "#1c1914"; g.font = "bold 26px Georgia"; g.textAlign = "center";
      g.fillText("КЕРОСИН", x + w / 2, y + h * 0.56);
    });
    cell(1, 0, "#541c09", (x, y, w, h) => { g.fillStyle = "rgba(255,190,140,0.18)"; g.fillRect(x + w * 0.24, y, w * 0.14, h); });
    cell(2, 0, "#a9b7b0", (x, y, w, h) => { g.fillStyle = "rgba(255,255,255,0.28)"; g.fillRect(x + w * 0.24, y, w * 0.14, h); });
    cell(0, 1, "#5c5115", (x, y, w, h) => { g.fillStyle = "rgba(255,240,160,0.18)"; g.fillRect(x + w * 0.24, y, w * 0.14, h); });
    cell(1, 1, "#4b2c1d", (x, y, w, h) => {
      for (let r = 52; r >= 14; r -= 14) {
        g.beginPath(); g.arc(x + w / 2, y + h / 2, r, 0, Math.PI * 2);
        g.strokeStyle = "#1f110a"; g.lineWidth = 3; g.stroke();
      }
    });
    cell(2, 1, "#b48c60", (x, y, w, h) => {
      g.strokeStyle = "#3a2515"; g.lineWidth = 3; g.strokeRect(x + 48, y + 20, w - 96, h - 40);
      g.fillStyle = "#2b190d"; g.font = "bold 26px Georgia"; g.textAlign = "center";
      g.fillText("КОФЕ", x + w / 2, y + h * 0.56);
    });
    cell(0, 2, "#ecebe8", () => {});
    cell(1, 2, "#87bcc2", () => {});
    cell(2, 2, "#354014", (x, y, w, h) => { g.fillStyle = "rgba(220,245,160,0.16)"; g.fillRect(x + w * 0.24, y, w * 0.14, h); });
    return c;
  }

  function buildFallbackDiceTrim() {
    const size = 512;
    const c = makeOffscreenCanvas(size, size);
    const ctx = c.getContext("2d");
    if (!ctx) return c;
    const s = size / 4;
    const paintCell = (x, y, hex, seed) => {
      ctx.fillStyle = hex;
      ctx.fillRect(x, y, s, s);
      for (let i = 0; i < 36; i++) {
        ctx.strokeStyle = i % 2 === 0 ? "rgba(255,245,225,0.08)" : "rgba(0,0,0,0.22)";
        ctx.lineWidth = 1 + (i % 2);
        ctx.beginPath();
        const sx = x + ((i * 43 + seed * 29) % s);
        const sy = y + ((i * 61 + seed * 19) % s);
        ctx.moveTo(sx, sy);
        ctx.bezierCurveTo(sx + 18, sy - 10, sx - 12, sy + 20, x + ((sx + 45) % s), y + ((sy + 40) % s));
        ctx.stroke();
      }
    };
    OCHKO_DICE_TYPES.forEach((t) => {
      paintCell(t.col * s, t.baseRow * s, t.fallbackBase, t.id);
      paintCell(t.col * s, t.pipRow * s, t.fallbackPip, t.id + 20);
    });
    return c;
  }

  function makeSafeThreeTexture(source, isColor = true) {
    const tex = new THREE.Texture(source);
    tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.anisotropy = 4;
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.needsUpdate = true;
    return tex;
  }

  function getOrCreateGrayTexture(srcTex) {
    if (!srcTex || !srcTex.image) return null;
    if (grayTextureCache.has(srcTex)) return grayTextureCache.get(srcTex);
    try {
      const img = srcTex.image;
      const w = img.naturalWidth || img.width || 128;
      const h = img.naturalHeight || img.height || 128;
      const maxS = 512;
      const sc = Math.min(1, maxS / Math.max(w, h));
      const dw = Math.max(2, Math.round(w * sc));
      const dh = Math.max(2, Math.round(h * sc));
      const c = makeOffscreenCanvas(dw, dh);
      const ctx = c.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, dw, dh);
      const im = ctx.getImageData(0, 0, dw, dh);
      const d = im.data;
      for (let i = 0; i < d.length; i += 4) {
        const lum = Math.round((0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) * 0.54 + 14);
        d[i] = d[i + 1] = d[i + 2] = Math.min(255, lum);
      }
      ctx.putImageData(im, 0, 0);
      const gTex = new THREE.CanvasTexture(c);
      gTex.colorSpace = THREE.SRGBColorSpace;
      gTex.wrapS = srcTex.wrapS;
      gTex.wrapT = srcTex.wrapT;
      gTex.flipY = srcTex.flipY;
      gTex.needsUpdate = true;
      grayTextureCache.set(srcTex, gTex);
      return gTex;
    } catch (_) {
      return null;
    }
  }

  function buildPotatoTextures(trim1Src) {
    const W = 256, H = 256;
    const drawCell = (srcImg) => {
      const c = makeOffscreenCanvas(W, H);
      const ctx = c.getContext("2d", { willReadFrequently: true });
      const sw = srcImg.naturalWidth || srcImg.width;
      const sh = srcImg.naturalHeight || srcImg.height;
      const cellW = sw / 3, cellH = sh / 3;
      const insetX = cellW * 0.08, insetY = cellH * 0.08;
      ctx.drawImage(srcImg, Math.floor(cellW * 2 + insetX), Math.floor(insetY), Math.floor(cellW - insetX * 2), Math.floor(cellH - insetY * 2), 0, 0, W, H);
      return ctx.getImageData(0, 0, W, H).data;
    };
    let rawData;
    try {
      rawData = drawCell(trim1Src);
    } catch (_) {
      rawData = drawCell(buildFallbackTrim1());
    }

    let sumR = 0, sumG = 0, sumB = 0;
    const totalPx = W * H;
    for (let i = 0; i < rawData.length; i += 4) {
      sumR += rawData[i]; sumG += rawData[i + 1]; sumB += rawData[i + 2];
    }
    const avgR = sumR / totalPx, avgG = sumG / totalPx, avgB = sumB / totalPx;

    const colC = makeOffscreenCanvas(W, H);
    const cg = colC.getContext("2d");
    const colIm = cg.createImageData(W, H);
    const cd = colIm.data;

    const bumpC = makeOffscreenCanvas(W, H);
    const bg = bumpC.getContext("2d");
    const bumpIm = bg.createImageData(W, H);
    const bd = bumpIm.data;

    const halfW = W >> 1;
    const blendHalf = Math.round(W * 0.07);
    const poleBand = Math.round(H * 0.12);

    for (let y = 0; y < H; y++) {
      let poleFade = 0;
      if (y < poleBand) {
        const u = 1 - y / poleBand;
        poleFade = (1 - Math.cos(u * Math.PI)) / 2;
      } else if (y >= H - poleBand) {
        const u = (y - (H - poleBand) + 1) / poleBand;
        poleFade = (1 - Math.cos(u * Math.PI)) / 2;
      }
      for (let x = 0; x < W; x++) {
        const sxA = (x + halfW) % W;
        const idxA = (y * W + sxA) * 4;
        let r = rawData[idxA], g = rawData[idxA + 1], b = rawData[idxA + 2];
        const distSeam = Math.abs(x - halfW);
        if (distSeam < blendHalf) {
          const mix = (1 + Math.cos((distSeam / blendHalf) * Math.PI)) / 2;
          const idxB = (y * W + x) * 4;
          r = r * (1 - mix) + rawData[idxB] * mix;
          g = g * (1 - mix) + rawData[idxB + 1] * mix;
          b = b * (1 - mix) + rawData[idxB + 2] * mix;
        }
        if (poleFade > 0) {
          r = r * (1 - poleFade) + avgR * poleFade;
          g = g * (1 - poleFade) + avgG * poleFade;
          b = b * (1 - poleFade) + avgB * poleFade;
        }
        const o = (y * W + x) * 4;
        cd[o] = Math.round(r); cd[o + 1] = Math.round(g); cd[o + 2] = Math.round(b); cd[o + 3] = 255;
        let lum = 0.299 * r + 0.587 * g + 0.114 * b;
        lum = Math.max(0, Math.min(255, (lum - 128) * 1.85 + 128));
        bd[o] = bd[o + 1] = bd[o + 2] = Math.round(lum); bd[o + 3] = 255;
      }
    }
    cg.putImageData(colIm, 0, 0);
    bg.putImageData(bumpIm, 0, 0);
    return { colC, bumpC };
  }

  function buildCandleCanvases(trim1Src) {
    let colC = makeOffscreenCanvas(256, 256);
    let cg = colC.getContext("2d", { willReadFrequently: true });
    let im;
    try {
      const sw = trim1Src.naturalWidth || trim1Src.width;
      const sh = trim1Src.naturalHeight || trim1Src.height;
      cg.drawImage(trim1Src, 0, Math.floor(sh / 3), Math.floor(sw / 3), Math.floor(sh / 3), 0, 0, 256, 256);
      im = cg.getImageData(0, 0, 256, 256);
    } catch (_) {
      colC = makeOffscreenCanvas(256, 256);
      cg = colC.getContext("2d", { willReadFrequently: true });
      const fb = buildFallbackTrim1();
      const sw = fb.naturalWidth || fb.width;
      const sh = fb.naturalHeight || fb.height;
      cg.drawImage(fb, 0, Math.floor(sh / 3), Math.floor(sw / 3), Math.floor(sh / 3), 0, 0, 256, 256);
      im = cg.getImageData(0, 0, 256, 256);
    }
    const d = im.data;
    const bumpC = makeOffscreenCanvas(256, 256);
    const bg = bumpC.getContext("2d");
    const bim = bg.createImageData(256, 256);
    const bd = bim.data;
    let seed = 1337;
    const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    for (let i = 0; i < d.length; i += 4) {
      const grain = (rand() - 1 / 2) * 14;
      const r = Math.max(0, Math.min(255, (d[i] - 128) * 1.45 + 128 + grain));
      const gr = Math.max(0, Math.min(255, (d[i + 1] - 128) * 1.45 + 128 + grain));
      const b = Math.max(0, Math.min(255, (d[i + 2] - 128) * 1.45 + 128 + grain));
      d[i] = r; d[i + 1] = gr; d[i + 2] = b; d[i + 3] = 255;
      const lum = Math.max(0, Math.min(255, ((0.3 * r + 0.59 * gr + 0.11 * b) - 128) * 1.7 + 128));
      bd[i] = bd[i + 1] = bd[i + 2] = lum; bd[i + 3] = 255;
    }
    cg.putImageData(im, 0, 0);
    bg.putImageData(bim, 0, 0);
    return { colC, bumpC };
  }

  function initBarterBaseMaterials() {
    if (!THREE) return;
    if (!BARTER_ASSETS.trim1Src) BARTER_ASSETS.trim1Src = buildFallbackTrim1();
    if (!BARTER_ASSETS.trim2Src) BARTER_ASSETS.trim2Src = buildFallbackTrim2();
    if (!BARTER_ASSETS.diceTrimCanvas) BARTER_ASSETS.diceTrimCanvas = buildFallbackDiceTrim();

    const refreshTrim1 = () => {
      const old1 = barterTex.trim1, oldPC = barterTex.potatoColor, oldPB = barterTex.potatoBump;
      const oldCC = barterTex.candleColor, oldCB = barterTex.candleBump;
      barterTex.trim1 = makeSafeThreeTexture(BARTER_ASSETS.trim1Src, true);
      const { colC, bumpC } = buildPotatoTextures(BARTER_ASSETS.trim1Src);
      barterTex.potatoColor = makeSafeThreeTexture(colC, true);
      barterTex.potatoColor.wrapS = THREE.RepeatWrapping;
      barterTex.potatoColor.wrapT = THREE.ClampToEdgeWrapping;
      barterTex.potatoBump = makeSafeThreeTexture(bumpC, false);
      barterTex.potatoBump.wrapS = THREE.RepeatWrapping;
      barterTex.potatoBump.wrapT = THREE.ClampToEdgeWrapping;
      const { colC: cCol, bumpC: cBump } = buildCandleCanvases(BARTER_ASSETS.trim1Src);
      barterTex.candleColor = makeSafeThreeTexture(cCol, true);
      barterTex.candleColor.wrapS = barterTex.candleColor.wrapT = THREE.RepeatWrapping;
      barterTex.candleBump = makeSafeThreeTexture(cBump, false);
      barterTex.candleBump.wrapS = barterTex.candleBump.wrapT = THREE.RepeatWrapping;
      if (old1) old1.dispose();
      if (oldPC) oldPC.dispose();
      if (oldPB) oldPB.dispose();
      if (oldCC) oldCC.dispose();
      if (oldCB) oldCB.dispose();
    };

    if (!barterMats.ready) {
      refreshTrim1();
      barterTex.trim2 = makeSafeThreeTexture(BARTER_ASSETS.trim2Src, true);
      barterTex.trim3 = BARTER_ASSETS.trim3Src ? makeSafeThreeTexture(BARTER_ASSETS.trim3Src, true) : null;

      barterMats.trim1 = new THREE.MeshStandardMaterial({ map: barterTex.trim1, roughness: 0.82, metalness: 0.04 });
      barterMats.trim1Metal = new THREE.MeshStandardMaterial({ map: barterTex.trim1, roughness: 0.62, metalness: 0.08 });
      barterMats.trim2 = new THREE.MeshStandardMaterial({ map: barterTex.trim2, roughness: 0.78, metalness: 0.04 });
      barterMats.trim3 = new THREE.MeshStandardMaterial({ map: barterTex.trim3, color: 0xffffff, roughness: 0.78, metalness: 0.04 });
      barterMats.glass = new THREE.MeshStandardMaterial({ map: barterTex.trim2, roughness: 0.28, metalness: 0.06 });
      barterMats.darkRim = new THREE.MeshStandardMaterial({ color: 0x73706a, roughness: 0.48, metalness: 0.32 });
      barterMats.wick = new THREE.MeshStandardMaterial({ color: 0x12100e, roughness: 0.96 });
      barterMats.coffeeSide = new THREE.MeshStandardMaterial({ color: 0x9f7a52, roughness: 0.88 });
      barterMats.potato = new THREE.MeshStandardMaterial({
        map: barterTex.potatoColor, bumpMap: barterTex.potatoBump, bumpScale: 0.028,
        roughness: 0.92, metalness: 0.02, color: 0xf4e8d2
      });
      barterMats.candle = new THREE.MeshStandardMaterial({
        map: barterTex.candleColor, bumpMap: barterTex.candleBump, bumpScale: 0.032,
        roughness: 0.76, metalness: 0.02, color: 0xe3d5be
      });

      const packC = makeOffscreenCanvas(256, 160);
      const pCtx = packC.getContext("2d");
      if (pCtx) {
        pCtx.fillStyle = "#dfd7c4"; pCtx.fillRect(0, 0, 256, 160);
        pCtx.fillStyle = "#2b5b59"; pCtx.fillRect(0, 0, 256, 36);
        pCtx.strokeStyle = "#3c352c"; pCtx.lineWidth = 6; pCtx.strokeRect(4, 4, 248, 152);
        pCtx.fillStyle = "#1d1a16"; pCtx.font = "bold 24px Georgia"; pCtx.textAlign = "center";
        pCtx.fillText("ПАРАЦЕТАМОЛ", 128, 96);
        pCtx.font = "14px Courier New"; pCtx.fillText("0,5 г • 10 ТАБЛ.", 128, 126);
      }
      barterTex.paracetamolPack = new THREE.CanvasTexture(packC);
      barterTex.paracetamolPack.colorSpace = THREE.SRGBColorSpace;
      barterMats.paracetamolBox = new THREE.MeshStandardMaterial({
        map: barterTex.paracetamolPack, roughness: 0.78, metalness: 0.02
      });
      barterMats.gasolineBody = new THREE.MeshStandardMaterial({ color: 0x4b5742, roughness: 0.72, metalness: 0.28 });
      barterMats.gasolineCap = new THREE.MeshStandardMaterial({ color: 0x262825, roughness: 0.68, metalness: 0.45 });
      barterMats.lampBrass = new THREE.MeshStandardMaterial({ color: 0x9c7b43, roughness: 0.66, metalness: 0.48 });
      barterMats.lampGlass = new THREE.MeshStandardMaterial({
        color: 0xf0ddb0, emissive: 0xd98a2b, emissiveIntensity: 0.35,
        roughness: 0.22, transparent: true, opacity: 0.86
      });
      barterMats.fallbackBox = new THREE.MeshStandardMaterial({ color: 0x9e8f76, roughness: 0.8 });

      barterMats.outline = new THREE.MeshBasicMaterial({ color: 0x0b0a09, side: THREE.BackSide });
      barterMats.ready = true;
    }

    if (!BARTER_ASSETS.started) {
      BARTER_ASSETS.started = true;
      loadImageCandidates(["рюкзак/trim1.png", "рюкзак/trim1.jpg", "рюкзак/trim1.webp"]).then((img) => {
        if (!img || !THREE) return;
        BARTER_ASSETS.trim1Src = img;
        refreshTrim1();
        barterMats.trim1.map = barterTex.trim1; barterMats.trim1.needsUpdate = true;
        barterMats.trim1Metal.map = barterTex.trim1; barterMats.trim1Metal.needsUpdate = true;
        barterMats.potato.map = barterTex.potatoColor; barterMats.potato.bumpMap = barterTex.potatoBump; barterMats.potato.needsUpdate = true;
        barterMats.candle.map = barterTex.candleColor; barterMats.candle.bumpMap = barterTex.candleBump; barterMats.candle.needsUpdate = true;
        thumbDataUrlCache.clear();
        if (isBarterOpen()) renderBarterModal();
      });
      loadImageCandidates(["рюкзак/trim2.png", "рюкзак/trim2.jpg", "рюкзак/trim2.webp"]).then((img) => {
        if (!img || !THREE) return;
        BARTER_ASSETS.trim2Src = img;
        const old2 = barterTex.trim2;
        barterTex.trim2 = makeSafeThreeTexture(img, true);
        barterMats.trim2.map = barterTex.trim2; barterMats.trim2.needsUpdate = true;
        barterMats.glass.map = barterTex.trim2; barterMats.glass.needsUpdate = true;
        if (old2) old2.dispose();
        thumbDataUrlCache.clear();
        if (isBarterOpen()) renderBarterModal();
      });
      loadImageCandidates(["рюкзак/trim3.jpg", "рюкзак/trim3.png", "рюкзак/trim3.webp"]).then((img) => {
        if (!img || !THREE) return;
        BARTER_ASSETS.trim3Src = img;
        const old3 = barterTex.trim3;
        barterTex.trim3 = makeSafeThreeTexture(img, true);
        barterMats.trim3.map = barterTex.trim3; barterMats.trim3.needsUpdate = true;
        if (old3) old3.dispose();
        thumbDataUrlCache.clear();
        if (isBarterOpen()) renderBarterModal();
      });
      loadImageCandidates([
        "ТРИМ ЛИСТ.jpg", "Трим лист.jpg", "трим лист.jpg", "ТРИМ ЛИСТ.png", "события/ТРИМ ЛИСТ.jpg"
      ]).then((img) => {
        if (!img || !THREE) return;
        const c = makeOffscreenCanvas(512, 512);
        const ctx = c.getContext("2d");
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, 512, 512);
        BARTER_ASSETS.diceTrimCanvas = c;
        for (const oldMat of diceMaterialCache.values()) {
          if (!oldMat) continue;
          if (oldMat.map && typeof oldMat.map.dispose === "function") oldMat.map.dispose();
          if (oldMat.bumpMap && typeof oldMat.bumpMap.dispose === "function") oldMat.bumpMap.dispose();
          if (typeof oldMat.dispose === "function") oldMat.dispose();
        }
        diceMaterialCache.clear();
        if (isBarterOpen()) renderBarterModal();
      });
    }
  }

  function ensureThreeLoaded() {
    if (THREE) return Promise.resolve(true);
    if (threeLoadPromise) return threeLoadPromise;
    threeLoadPromise = (async () => {
      try {
        const threeMod = await import("https://esm.sh/three@0.160.0");
        const gltfMod = await import("https://esm.sh/three@0.160.0/examples/jsm/loaders/GLTFLoader.js");
        THREE = threeMod;
        GLTFLoaderCtor = (gltfMod && gltfMod.GLTFLoader) ? gltfMod.GLTFLoader : null;
        if (GLTFLoaderCtor) gltfLoaderInstance = new GLTFLoaderCtor();
        return Boolean(THREE);
      } catch (_) {
        try {
          THREE = await import("https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js");
          GLTFLoaderCtor = null;
          gltfLoaderInstance = null;
          return Boolean(THREE);
        } catch (_) {
          if (typeof window !== "undefined" && window.THREE) {
            THREE = window.THREE;
            GLTFLoaderCtor = null;
            return true;
          }
          return false;
        }
      }
    })();
    return threeLoadPromise;
  }

  function initThreeRenderer() {
    if (!THREE || !threeCanvasEl) return false;
    initBarterBaseMaterials();
    if (threeRenderer) return true;
    try {
      threeRenderer = new THREE.WebGLRenderer({
        canvas: threeCanvasEl,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
        preserveDrawingBuffer: false
      });
      threeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      threeRenderer.setSize(1280, 720, false);
      threeRenderer.setClearColor(0x000000, 0);
      threeRenderer.outputColorSpace = THREE.SRGBColorSpace;

      threeScene = new THREE.Scene();
      threeCamera = new THREE.PerspectiveCamera(32, 1, 0.1, 30);
      threeCamera.position.set(0, 0.52, 3.45);
      threeCamera.lookAt(0, 0, 0);

      threeAmbientLight = new THREE.AmbientLight(0xfff1dc, 0.78);
      threeScene.add(threeAmbientLight);

      threeKeyLight = new THREE.DirectionalLight(0xffdfb0, 1.45);
      threeKeyLight.position.set(2.2, 3.4, 3.0);
      threeScene.add(threeKeyLight);

      threeRimLight = new THREE.DirectionalLight(0xd99b56, 0.78);
      threeRimLight.position.set(-2.5, 1.2, -1.6);
      threeScene.add(threeRimLight);

      return true;
    } catch (_) {
      threeRenderer = null;
      return false;
    }
  }

  /* ---- 8B. UV-УТИЛИТЫ И РЕАЛЬНЫЕ 3D-МЕШИ ИЗ backpack_module + Очко + GLB ---- */
  function remapUVSubRect(geo, col, row, u0, u1, v0, v1) {
    const uv = geo.attributes.uv;
    if (!uv) return;
    const U0 = (col + u0) / 3, U1 = (col + u1) / 3;
    const V_top = 1 - (row + v0) / 3, V_bot = 1 - (row + v1) / 3;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, lerpNum(U0, U1, uv.getX(i)), lerpNum(V_bot, V_top, uv.getY(i)));
    }
    uv.needsUpdate = true;
  }

  function remapUVCell(geo, col, row, insetX = 0.015, insetY = 0.015) {
    remapUVSubRect(geo, col, row, insetX, 1 - insetX, insetY, 1 - insetY);
  }

  function remapUVMedLabel(geo, stripIdx) {
    const uv = geo.attributes.uv;
    const u0 = (1 + 0.04) / 3, u1 = (2 - 0.04) / 3;
    const cellTop = 1 - 1 / 3, cellH = 1 / 3;
    const v1 = cellTop - (stripIdx / 3) * cellH - 0.012;
    const v0 = cellTop - ((stripIdx + 1) / 3) * cellH + 0.012;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, lerpNum(u0, u1, uv.getX(i)), lerpNum(v0, v1, uv.getY(i)));
    }
    uv.needsUpdate = true;
  }

  function addOutlineToMesh(mesh, thickness = BARTER_OUTLINE_THICKNESS) {
    if (!mesh || !mesh.geometry || !barterMats.outline) return;
    const out = new THREE.Mesh(mesh.geometry, barterMats.outline);
    out.name = "__outline__";
    out.scale.setScalar(1 + thickness);
    mesh.add(out);
  }

  function weldSharedVertexNormals(geo) {
    geo.computeVertexNormals();
    const pos = geo.attributes.position;
    const norm = geo.attributes.normal;
    const map = new Map();
    for (let i = 0; i < pos.count; i++) {
      const key = `${Math.round(pos.getX(i) * 1000)},${Math.round(pos.getY(i) * 1000)},${Math.round(pos.getZ(i) * 1000)}`;
      let acc = map.get(key);
      if (!acc) { acc = [0, 0, 0, []]; map.set(key, acc); }
      acc[0] += norm.getX(i);
      acc[1] += norm.getY(i);
      acc[2] += norm.getZ(i);
      acc[3].push(i);
    }
    for (const acc of map.values()) {
      const len = Math.hypot(acc[0], acc[1], acc[2]) || 1;
      const nx = acc[0] / len, ny = acc[1] / len, nz = acc[2] / len;
      for (const idx of acc[3]) norm.setXYZ(idx, nx, ny, nz);
    }
    norm.needsUpdate = true;
  }

  function normalizeGroupToUnitSlot(group, targetSize = 1.22) {
    group.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(group);
    if (box.isEmpty()) return group;
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const s = targetSize / maxDim;
    const wrapper = new THREE.Group();
    group.position.sub(center);
    group.scale.multiplyScalar(s);
    wrapper.add(group);
    return wrapper;
  }

  function cloneMeshMaterialsForSlot(root) {
    const tracked = [];
    root.traverse((obj) => {
      if (!obj.isMesh || obj.name === "__outline__" || obj.material === barterMats.outline) return;
      const cloneOne = (m) => {
        if (!m || m === barterMats.outline) return m;
        const c = m.clone();
        c.userData = {
          origColor: c.color ? c.color.clone() : new THREE.Color(0xffffff),
          origEmissive: c.emissive ? c.emissive.clone() : new THREE.Color(0x000000),
          origMap: c.map || null,
          grayMap: c.map ? getOrCreateGrayTexture(c.map) : null
        };
        tracked.push(c);
        return c;
      };
      if (Array.isArray(obj.material)) {
        obj.material = obj.material.map(cloneOne);
      } else {
        obj.material = cloneOne(obj.material);
      }
    });
    return tracked;
  }

  function projectTCrossUVs(geometry) {
    const geo = geometry.index ? geometry.toNonIndexed() : geometry.clone();
    geo.computeBoundingBox();
    const bb = geo.boundingBox;
    const center = new THREE.Vector3(), size = new THREE.Vector3();
    bb.getCenter(center); bb.getSize(size);
    const hx = (size.x / 2) || 1;
    const hy = (size.y / 2) || 1;
    const hz = (size.z / 2) || 1;

    const pos = geo.attributes.position;
    const uvArray = new Float32Array(pos.count * 2);
    const vA = new THREE.Vector3(), vB = new THREE.Vector3(), vC = new THREE.Vector3();
    const triCenter = new THREE.Vector3();

    for (let i = 0; i < pos.count; i += 3) {
      vA.fromBufferAttribute(pos, i).sub(center);
      vB.fromBufferAttribute(pos, i + 1).sub(center);
      vC.fromBufferAttribute(pos, i + 2).sub(center);

      triCenter.copy(vA).add(vB).add(vC).divideScalar(3);
      const nx = triCenter.x / hx, ny = triCenter.y / hy, nz = triCenter.z / hz;
      const ax = Math.abs(nx), ay = Math.abs(ny), az = Math.abs(nz);

      let face = 5;
      if (ay >= ax && ay >= az) face = ny >= 0 ? 5 : 2;
      else if (ax >= ay && ax >= az) face = nx >= 0 ? 1 : 6;
      else face = nz >= 0 ? 4 : 3;

      const slot = OCHKO_T_SLOTS[face];
      const verts = [vA, vB, vC];
      for (let k = 0; k < 3; k++) {
        const v = verts[k];
        const vx = Math.max(-1, Math.min(1, v.x / hx));
        const vy = Math.max(-1, Math.min(1, v.y / hy));
        const vz = Math.max(-1, Math.min(1, v.z / hz));
        let uLoc = 1 / 2, vLoc = 1 / 2;
        if (face === 5)      { uLoc = (vx + 1) / 2;  vLoc = (vz + 1) / 2; }
        else if (face === 2) { uLoc = (-vx + 1) / 2; vLoc = (vz + 1) / 2; }
        else if (face === 1) { uLoc = (-vz + 1) / 2; vLoc = (-vy + 1) / 2; }
        else if (face === 6) { uLoc = (vz + 1) / 2;  vLoc = (-vy + 1) / 2; }
        else if (face === 4) { uLoc = (vx + 1) / 2;  vLoc = (-vy + 1) / 2; }
        else if (face === 3) { uLoc = (vx + 1) / 2;  vLoc = (vy + 1) / 2; }
        uLoc = 0.04 + uLoc * 0.92;
        vLoc = 0.04 + vLoc * 0.92;
        const idx = (i + k) * 2;
        uvArray[idx] = (slot.gx + uLoc) * 0.25;
        uvArray[idx + 1] = 1.0 - (slot.gy + vLoc) * 0.25;
      }
    }
    geo.setAttribute("uv", new THREE.BufferAttribute(uvArray, 2));
    return geo;
  }

  function createSmoothRoundedCube(size = 0.88, radius = 0.15, segs = 6) {
    const box = new THREE.BoxGeometry(size, size, size, segs, segs, segs);
    const pos = box.attributes.position, norm = box.attributes.normal;
    const half = size / 2, core = half - radius;
    const p = new THREE.Vector3(), c = new THREE.Vector3(), n = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      p.fromBufferAttribute(pos, i);
      c.set(Math.max(-core, Math.min(core, p.x)), Math.max(-core, Math.min(core, p.y)), Math.max(-core, Math.min(core, p.z)));
      n.copy(p).sub(c);
      if (n.lengthSq() > 1e-6) {
        n.normalize();
        p.copy(c).addScaledVector(n, radius);
      } else {
        n.fromBufferAttribute(norm, i).normalize();
      }
      pos.setXYZ(i, p.x, p.y, p.z);
      norm.setXYZ(i, n.x, n.y, n.z);
    }
    const projected = projectTCrossUVs(box);
    box.dispose();
    return projected;
  }

  function getDiceBaseMaterial(typeId) {
    const safeId = OCHKO_DICE_TYPES[typeId] ? typeId : 0;
    if (diceMaterialCache.has(safeId)) return diceMaterialCache.get(safeId);
    const spec = OCHKO_DICE_TYPES[safeId];
    const trimC = BARTER_ASSETS.diceTrimCanvas || buildFallbackDiceTrim();

    const texSize = 256;
    const cellOut = texSize / 4;
    const cellW = trimC.width / 4, cellH = trimC.height / 4;
    const baseX = spec.col * cellW, baseY = spec.baseRow * cellH;
    const pipX = spec.col * cellW, pipY = spec.pipRow * cellH;

    const diffC = makeOffscreenCanvas(texSize, texSize);
    const dCtx = diffC.getContext("2d");
    const bumpC = makeOffscreenCanvas(texSize, texSize);
    const bCtx = bumpC.getContext("2d");

    for (let gx = 0; gx < 4; gx++) {
      for (let gy = 0; gy < 4; gy++) {
        dCtx.drawImage(trimC, baseX, baseY, cellW, cellH, gx * cellOut, gy * cellOut, cellOut, cellOut);
      }
    }
    bCtx.fillStyle = "#c8c8c8";
    bCtx.fillRect(0, 0, texSize, texSize);

    const rBase = 21.0 * (cellOut / 256);
    Object.entries(OCHKO_T_SLOTS).forEach(([faceNum, slot]) => {
      const sx = slot.gx * cellOut, sy = slot.gy * cellOut;
      OCHKO_PIP_LAYOUTS[faceNum].forEach(([px, py, sc], idx) => {
        const cx = sx + px * cellOut, cy = sy + py * cellOut, r = rBase * sc;
        const bGrad = bCtx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r * 1.18);
        bGrad.addColorStop(0.0, "#080808");
        bGrad.addColorStop(0.76, "#282828");
        bGrad.addColorStop(0.94, "#ffffff");
        bGrad.addColorStop(1.0, "#c8c8c8");
        bCtx.fillStyle = bGrad;
        bCtx.beginPath(); bCtx.arc(cx, cy, r * 1.18, 0, Math.PI * 2); bCtx.fill();

        dCtx.save();
        dCtx.beginPath(); dCtx.arc(cx, cy, r * 1.07, 0, Math.PI * 2);
        dCtx.fillStyle = "rgba(10, 6, 3, 0.78)"; dCtx.fill();
        dCtx.beginPath(); dCtx.arc(cx, cy, r, 0, Math.PI * 2); dCtx.clip();
        dCtx.translate(cx, cy);
        const ang = idx * 1.3 + Number(faceNum) * 0.8;
        dCtx.rotate(ang);
        dCtx.drawImage(trimC, pipX + cellW * 0.18, pipY + cellH * 0.18, cellW * 0.64, cellH * 0.64, -r * 1.2, -r * 1.2, r * 2.4, r * 2.4);
        dCtx.restore();
      });
    });

    const diffTex = new THREE.CanvasTexture(diffC);
    diffTex.colorSpace = THREE.SRGBColorSpace;
    const bumpTex = new THREE.CanvasTexture(bumpC);
    const mat = new THREE.MeshStandardMaterial({
      map: diffTex,
      bumpMap: bumpTex,
      bumpScale: 0.042,
      roughness: spec.roughness,
      metalness: spec.metalness
    });
    diceMaterialCache.set(safeId, mat);
    return mat;
  }

  function ensureDiceGeometry() {
    if (!BARTER_ASSETS.diceGeo) {
      const geo = createSmoothRoundedCube(0.88, 0.15, 6);
      geo.userData = geo.userData || {};
      geo.userData.__sharedBarterGeo = true;
      BARTER_ASSETS.diceGeo = geo;
    }
    if (!BARTER_ASSETS.diceGlbAttempted && gltfLoaderInstance) {
      BARTER_ASSETS.diceGlbAttempted = true;
      const tryPaths = ["dice.glb", "Dice.glb", "события/dice.glb"];
      let idx = 0;
      const attempt = () => {
        if (idx >= tryPaths.length) return;
        try {
          gltfLoaderInstance.load(
            encodeURI(tryPaths[idx]),
            (gltf) => {
              let found = null;
              if (gltf && gltf.scene) {
                gltf.scene.traverse((n) => { if (n.isMesh && !found) found = n; });
              }
              if (found && found.geometry) {
                const raw = found.geometry.clone();
                raw.computeBoundingBox();
                const center = new THREE.Vector3(), size = new THREE.Vector3();
                raw.boundingBox.getCenter(center); raw.boundingBox.getSize(size);
                raw.translate(-center.x, -center.y, -center.z);
                const sc = 0.88 / (Math.max(size.x, size.y, size.z) || 1);
                raw.scale(sc, sc, sc);
                const proj = projectTCrossUVs(raw);
                proj.userData = proj.userData || {};
                proj.userData.__sharedBarterGeo = true;
                raw.dispose();
                if (BARTER_ASSETS.diceGeo) BARTER_ASSETS.diceGeo.dispose();
                BARTER_ASSETS.diceGeo = proj;
                if (isBarterOpen()) renderBarterModal();
              }
            },
            undefined,
            () => { idx++; attempt(); }
          );
        } catch (_) {
          idx++; attempt();
        }
      };
      attempt();
    }
    return BARTER_ASSETS.diceGeo;
  }

  function requestGlbAsset(key, paths) {
    if (!gltfLoaderInstance || glbTemplateCache.has(key)) return;
    glbTemplateCache.set(key, "loading");
    let idx = 0;
    const attempt = () => {
      if (idx >= paths.length) {
        glbTemplateCache.set(key, "missing");
        return;
      }
      try {
        gltfLoaderInstance.load(
          encodeURI(paths[idx]),
          (gltf) => {
            if (!gltf || !gltf.scene) { idx++; attempt(); return; }
            const root = gltf.scene;
            const sourceMeshes = [];
            root.traverse((obj) => {
              if (obj.isMesh && obj.name !== "__outline__") sourceMeshes.push(obj);
            });
            for (let i = 0; i < sourceMeshes.length; i++) {
              const obj = sourceMeshes[i];
              const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
              mats.forEach((m) => {
                if (!m) return;
                const isGlass = Boolean(m.transparent || (m.opacity !== undefined && m.opacity < 0.95));
                if (!isGlass && typeof m.roughness === "number" && m.roughness < 0.68) {
                  m.roughness = 0.68;
                }
              });
              if (obj.geometry) {
                obj.geometry.userData = obj.geometry.userData || {};
                obj.geometry.userData.__sharedBarterGeo = true;
              }
              addOutlineToMesh(obj, BARTER_OUTLINE_THICKNESS);
            }
            const normalized = normalizeGroupToUnitSlot(root, 1.24);
            glbTemplateCache.set(key, normalized);
            thumbDataUrlCache.delete(key);
            if (isBarterOpen()) renderBarterModal();
          },
          undefined,
          () => { idx++; attempt(); }
        );
      } catch (_) {
        idx++; attempt();
      }
    };
    attempt();
  }

  function buildDiceMesh3D(diceIdx) {
    const geo = ensureDiceGeometry();
    const g = new THREE.Group();
    const mesh = new THREE.Mesh(geo, getDiceBaseMaterial(diceIdx));
    addOutlineToMesh(mesh, 0.024);
    mesh.rotation.set(0.42, 0.62, 0.08);
    g.add(mesh);
    const materials = cloneMeshMaterialsForSlot(g);
    return { group: g, materials };
  }

  function buildCanMesh(r, h, col, row) {
    const g = new THREE.Group();
    for (let side = 0; side < 2; side++) {
      const sideGeo = new THREE.CylinderGeometry(r, r, h, 20, 1, true, side * Math.PI, Math.PI);
      remapUVCell(sideGeo, col, row, 0.02, 0.03);
      g.add(new THREE.Mesh(sideGeo, barterMats.trim1));
    }
    const lidGeo = new THREE.CircleGeometry(r * 0.995, 24);
    remapUVSubRect(lidGeo, 1, 0, 0.272, 0.728, 0.088, 0.912);
    const top = new THREE.Mesh(lidGeo, barterMats.trim1Metal);
    top.rotation.x = -Math.PI / 2; top.position.y = h / 2;
    g.add(top);
    const bot = new THREE.Mesh(lidGeo, barterMats.trim1Metal);
    bot.rotation.x = Math.PI / 2; bot.position.y = -h / 2;
    g.add(bot);

    const rimGeo = new THREE.TorusGeometry(r - 0.004, 0.008, 8, 24);
    const rimTop = new THREE.Mesh(rimGeo, barterMats.darkRim);
    rimTop.rotation.x = Math.PI / 2; rimTop.position.y = h / 2; g.add(rimTop);
    const rimBot = new THREE.Mesh(rimGeo, barterMats.darkRim);
    rimBot.rotation.x = Math.PI / 2; rimBot.position.y = -h / 2; g.add(rimBot);

    const shellGeo = new THREE.CylinderGeometry(r, r, h * 0.995, 20);
    const out = new THREE.Mesh(shellGeo, barterMats.outline);
    out.name = "__outline__";
    out.scale.setScalar(1 + BARTER_OUTLINE_THICKNESS);
    g.add(out);
    return g;
  }

  function buildBottleMesh(type) {
    const g = new THREE.Group();
    const specs = {
      kerosene: { r: 0.41, h: 1.60, glassCell: [2, 2], labelMode: "trim2_00", neckR: 0.14, neckH: 0.34, lblH: 0.56, lblY: -0.05 },
      alcohol:  { r: 0.30, h: 1.24, glassCell: [2, 0], labelMode: "med_2",    neckR: 0.12, neckH: 0.24, lblH: 0.44, lblY: -0.04 },
      iodine:   { r: 0.25, h: 0.88, glassCell: [1, 0], labelMode: "med_1",    neckR: 0.11, neckH: 0.18, lblH: 0.34, lblY: -0.02 },
      valerian: { r: 0.25, h: 0.92, glassCell: [0, 1], labelMode: "med_0",    neckR: 0.11, neckH: 0.19, lblH: 0.36, lblY: -0.02 }
    };
    const sp = specs[type];
    const y0 = -sp.h / 2, shoulderY = sp.h / 2 - sp.neckH - 0.14, neckTopY = sp.h / 2 - 0.11;
    const pts = [
      new THREE.Vector2(0, y0), new THREE.Vector2(sp.r * 0.94, y0),
      new THREE.Vector2(sp.r, y0 + 0.05), new THREE.Vector2(sp.r, shoulderY),
      new THREE.Vector2(sp.neckR, shoulderY + 0.14), new THREE.Vector2(sp.neckR, neckTopY),
      new THREE.Vector2(0, neckTopY)
    ];
    const bodyGeo = new THREE.LatheGeometry(pts, 20);
    remapUVCell(bodyGeo, sp.glassCell[0], sp.glassCell[1], 0.03, 0.03);
    const body = new THREE.Mesh(bodyGeo, barterMats.glass);
    addOutlineToMesh(body, BARTER_OUTLINE_THICKNESS);
    g.add(body);

    const lblGeo = new THREE.CylinderGeometry(sp.r + 0.008, sp.r + 0.008, sp.lblH, 16, 1, true, -Math.PI * 0.575, Math.PI * 1.15);
    let lblMat = barterMats.trim1;
    if (sp.labelMode === "trim2_00") { remapUVCell(lblGeo, 0, 0, 0.03, 0.04); lblMat = barterMats.trim2; }
    else remapUVMedLabel(lblGeo, Number(sp.labelMode.split("_")[1]));
    const lbl = new THREE.Mesh(lblGeo, lblMat);
    lbl.position.y = sp.lblY;
    g.add(lbl);

    const capH = 0.12;
    const capGeo = new THREE.CylinderGeometry(sp.neckR * 1.14, sp.neckR * 1.14, capH, 16, 1, true);
    remapUVCell(capGeo, 2, 1, 0.02, 0.02);
    const cap = new THREE.Mesh(capGeo, barterMats.trim1);
    cap.position.y = sp.h / 2 - capH / 2;
    g.add(cap);

    const capTopGeo = new THREE.CircleGeometry(sp.neckR * 1.14, 16);
    remapUVSubRect(capTopGeo, 1, 1, 0.27, 0.73, 0.08, 0.92);
    const capTop = new THREE.Mesh(capTopGeo, barterMats.trim2);
    capTop.rotation.x = -Math.PI / 2; capTop.position.y = sp.h / 2;
    g.add(capTop);
    return g;
  }

  function buildItemMesh3D(itemId) {
    initBarterBaseMaterials();

    // Проверка GLB для канистры бензина и керосиновой лампы
    if (itemId === "gasoline" || itemId === "kerosene_lamp") {
      const glbPaths = itemId === "gasoline"
        ? ["рюкзак/gasoline.glb", "gasoline.glb"]
        : ["рюкзак/kerosene_lamp.glb", "kerosene_lamp.glb"];
      requestGlbAsset(itemId, glbPaths);
      const cached = glbTemplateCache.get(itemId);
      if (cached && typeof cached === "object" && cached.isObject3D) {
        const cloned = cached.clone(true);
        const materials = cloneMeshMaterialsForSlot(cloned);
        return { group: cloned, materials };
      }
    }

    let raw = new THREE.Group();

    if (itemId === "stew") {
      raw = buildCanMesh(0.56, 0.62, 0, 0);
      raw.rotation.set(0.18, -0.35, 0);
    } else if (itemId === "sweets") {
      raw = buildCanMesh(0.45, 0.76, 2, 2);
      raw.rotation.set(0.16, -0.32, 0);
    } else if (itemId === "potato") {
      const geo = new THREE.SphereGeometry(0.36, 24, 18);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x0 = pos.getX(i), y0 = pos.getY(i), z0 = pos.getZ(i);
        const n1 = Math.sin(x0 * 7.5 + 3.2) * Math.cos(y0 * 6.5 + 4.1) * Math.sin(z0 * 7.0 + 1.1);
        const n2 = Math.cos((x0 + z0) * 5.2 - 4.1) * Math.sin((y0 - x0) * 5.8);
        const disp = 1.0 + (n1 * 0.65 + n2 * 0.35) * 0.1;
        pos.setXYZ(i, x0 * 1.14 * disp, (y0 * 0.90 + 0.04 * (x0 * x0) * 1.4) * disp, z0 * 0.96 * disp);
      }
      pos.needsUpdate = true;
      weldSharedVertexNormals(geo);
      const mesh = new THREE.Mesh(geo, barterMats.potato);
      addOutlineToMesh(mesh, BARTER_OUTLINE_THICKNESS);
      raw.add(mesh);
      raw.rotation.set(0.24, 0.38, -0.14);
    } else if (itemId === "candle") {
      // Строго вертикально (без rotation.z = Math.PI / 2)
      const r = 0.185, half = 0.68;
      const bodyTop = half - 0.045, bodyBot = -half;
      const pts = [
        new THREE.Vector2(0.0, bodyBot), new THREE.Vector2(r, bodyBot),
        new THREE.Vector2(r, bodyTop - 0.03), new THREE.Vector2(r * 0.92, bodyTop),
        new THREE.Vector2(0.0, bodyTop)
      ];
      const bodyMesh = new THREE.Mesh(new THREE.LatheGeometry(pts, 20), barterMats.candle);
      raw.add(bodyMesh);
      const outCyl = new THREE.Mesh(
        new THREE.CylinderGeometry(r * 1.01, r * 1.01, bodyTop - bodyBot - 0.02, 18),
        barterMats.outline
      );
      outCyl.name = "__outline__";
      outCyl.position.y = (bodyTop + bodyBot) / 2;
      outCyl.scale.setScalar(1 + BARTER_OUTLINE_THICKNESS);
      raw.add(outCyl);
      const wick = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.020, 0.075, 8), barterMats.wick);
      wick.position.y = bodyTop + 0.035;
      raw.add(wick);
      raw.rotation.set(0.12, 0.18, 0);
    } else if (itemId === "bandage") {
      // Строго вертикально (без rotation.z = Math.PI / 2)
      const r = 0.26, len = 0.96;
      const bodyGeo = new THREE.CylinderGeometry(r, r, len, 22, 1, false);
      remapUVCell(bodyGeo, 1, 2, 0.02, 0.02);
      const body = new THREE.Mesh(bodyGeo, barterMats.trim1);
      addOutlineToMesh(body, BARTER_OUTLINE_THICKNESS);
      raw.add(body);
      const arcLen = Math.PI * 0.65;
      for (let side = 0; side < 2; side++) {
        const thetaStart = side * Math.PI - arcLen / 2;
        const lblGeo = new THREE.CylinderGeometry(r + 0.006, r + 0.006, 0.52, 16, 1, true, thetaStart, arcLen);
        const uv = lblGeo.attributes.uv;
        for (let i = 0; i < uv.count; i++) {
          const u = uv.getX(i), v = uv.getY(i);
          uv.setXY(i, v, 1 - u);
        }
        uv.needsUpdate = true;
        remapUVCell(lblGeo, 0, 2, 0.03, 0.04);
        raw.add(new THREE.Mesh(lblGeo, barterMats.trim1));
      }
      raw.rotation.set(0.14, -0.35, 0);
    } else if (itemId === "kerosene" || itemId === "alcohol" || itemId === "iodine" || itemId === "valerian") {
      raw = buildBottleMesh(itemId);
      raw.rotation.set(0.12, -0.22, 0);
    } else if (itemId === "coffee") {
      const geo = new THREE.BoxGeometry(1.16, 0.22, 0.74, 6, 2, 6);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const nx = pos.getX(i) / 0.58, nz = pos.getZ(i) / 0.37;
        const pillow = Math.max(0.18, 1 - 0.55 * (nx * nx * 0.6 + nz * nz * 0.65));
        pos.setY(i, pos.getY(i) * pillow);
      }
      pos.needsUpdate = true;
      geo.computeVertexNormals();
      remapUVCell(geo, 2, 1, 0.02, 0.03);
      const coffeeMats = [barterMats.coffeeSide, barterMats.coffeeSide, barterMats.trim2, barterMats.trim2, barterMats.coffeeSide, barterMats.coffeeSide];
      const m = new THREE.Mesh(geo, coffeeMats);
      addOutlineToMesh(m, BARTER_OUTLINE_THICKNESS);
      raw.add(m);
      raw.rotation.set(0.95, -0.25, 0.14);
    } else if (itemId === "paracetamol") {
      // Советская пачка + 2 таблетки в стиле trim2 с чёрной обводкой (материалы из barterMats)
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.60, 0.24), barterMats.paracetamolBox);
      addOutlineToMesh(box, BARTER_OUTLINE_THICKNESS);
      raw.add(box);
      const pillGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.06, 14);
      remapUVCell(pillGeo, 0, 2, 0.12, 0.12);
      for (let i = 0; i < 2; i++) {
        const pill = new THREE.Mesh(pillGeo, barterMats.trim2);
        pill.rotation.x = Math.PI / 2;
        pill.position.set(-0.22 + i * 0.44, -0.34, 0.16);
        addOutlineToMesh(pill, BARTER_OUTLINE_THICKNESS);
        raw.add(pill);
      }
      raw.rotation.set(0.22, -0.36, 0.06);
    } else if (itemId === "gasoline") {
      // Фолбэк-заглушка плоской армейской канистры с чёрной обводкой
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.84, 1.02, 0.34), barterMats.gasolineBody);
      body.position.y = -0.06;
      addOutlineToMesh(body, BARTER_OUTLINE_THICKNESS);
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.10, 0.10), barterMats.gasolineBody);
      handle.position.set(-0.08, 0.50, 0);
      addOutlineToMesh(handle, BARTER_OUTLINE_THICKNESS);
      const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.18, 14), barterMats.gasolineCap);
      spout.position.set(0.26, 0.50, 0);
      spout.rotation.z = -0.35;
      addOutlineToMesh(spout, BARTER_OUTLINE_THICKNESS);
      raw.add(body, handle, spout);
      raw.rotation.set(0.14, -0.40, 0);
    } else if (itemId === "kerosene_lamp") {
      // Фолбэк-заглушка керосиновой лампы с чёрной обводкой
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.44, 0.34, 20), barterMats.lampBrass);
      base.position.y = -0.38;
      addOutlineToMesh(base, BARTER_OUTLINE_THICKNESS);
      const globe = new THREE.Mesh(new THREE.SphereGeometry(0.27, 18, 14), barterMats.lampGlass);
      globe.scale.set(1, 1.32, 1);
      globe.position.y = 0.08;
      addOutlineToMesh(globe, BARTER_OUTLINE_THICKNESS);
      const hood = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.32, 0.20, 18), barterMats.lampBrass);
      hood.position.y = 0.48;
      addOutlineToMesh(hood, BARTER_OUTLINE_THICKNESS);
      raw.add(base, globe, hood);
      raw.rotation.set(0.14, 0.22, 0);
    } else {
      const m = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.6, 0.3), barterMats.fallbackBox);
      addOutlineToMesh(m, BARTER_OUTLINE_THICKNESS);
      raw.add(m);
    }

    const normalized = normalizeGroupToUnitSlot(raw, 1.24);
    const materials = cloneMeshMaterialsForSlot(normalized);
    return { group: normalized, materials };
  }

  function applySlotSaturation(slot, blend) {
    if (!slot || !slot.materials) return;
    const b = Math.max(0, Math.min(1, blend));
    const useGrayMap = b < 0.48;
    for (let i = 0; i < slot.materials.length; i++) {
      const m = slot.materials[i];
      if (!m || m === barterMats.outline) continue;
      const ud = m.userData || {};
      if (ud.origMap) {
        const targetMap = (useGrayMap && ud.grayMap) ? ud.grayMap : ud.origMap;
        if (m.map !== targetMap) {
          m.map = targetMap;
          m.needsUpdate = true;
        }
      }
      if (ud.origColor) {
        if (ud.origMap && ud.grayMap) {
          const tint = 0.72 + 0.28 * b;
          m.color.setRGB(ud.origColor.r * tint, ud.origColor.g * tint, ud.origColor.b * tint);
        } else {
          const lum = ud.origColor.r * 0.299 + ud.origColor.g * 0.587 + ud.origColor.b * 0.114;
          const dimGray = lum * 0.42 + 0.08;
          m.color.setRGB(
            dimGray + (ud.origColor.r - dimGray) * b,
            dimGray + (ud.origColor.g - dimGray) * b,
            dimGray + (ud.origColor.b - dimGray) * b
          );
        }
      }
      if (ud.origEmissive && m.emissive) {
        m.emissive.setRGB(ud.origEmissive.r * b, ud.origEmissive.g * b, ud.origEmissive.b * b);
      }
    }
  }

  function getOrRenderThumbDataUrl(itemId) {
    if (thumbDataUrlCache.has(itemId)) return thumbDataUrlCache.get(itemId);
    if (!THREE || !initThreeRenderer()) return null;

    const pr = threeRenderer.getPixelRatio();
    const targetW = Math.round(1280 * pr);
    const targetH = Math.round(720 * pr);
    if (threeCanvasEl.width !== targetW || threeCanvasEl.height !== targetH) {
      threeRenderer.setSize(1280, 720, false);
    }

    const size = 112;
    threeRenderer.setViewport(0, 0, size, size);
    threeRenderer.setScissor(0, 0, size, size);
    threeRenderer.setScissorTest(true);
    threeRenderer.clear();

    const built = buildItemMesh3D(itemId);
    threeScene.add(built.group);
    threeCamera.aspect = 1;
    threeCamera.updateProjectionMatrix();
    threeAmbientLight.intensity = 0.85;
    threeKeyLight.intensity = 1.60;
    threeRimLight.intensity = 0.85;

    threeRenderer.render(threeScene, threeCamera);
    let url = null;
    try {
      const thumbCvs = makeOffscreenCanvas(size, size);
      const thumbCtx = thumbCvs.getContext("2d");
      const srcSize = Math.round(size * pr);
      if (thumbCtx && srcSize > 0) {
        thumbCtx.drawImage(
          threeCanvasEl,
          0,
          threeCanvasEl.height - srcSize,
          srcSize,
          srcSize,
          0,
          0,
          size,
          size
        );
        url = thumbCvs.toDataURL("image/png");
      }
    } catch (_) {}

    threeScene.remove(built.group);
    disposeMeshGroup(built.group);
    threeRenderer.setScissorTest(false);
    threeRenderer.clear();

    if (url) thumbDataUrlCache.set(itemId, url);
    return url;
  }

  function disposeMeshGroup(group) {
    if (!group) return;
    group.traverse((obj) => {
      if (
        obj.geometry &&
        obj.geometry !== BARTER_ASSETS.diceGeo &&
        !(obj.geometry.userData && obj.geometry.userData.__sharedBarterGeo) &&
        typeof obj.geometry.dispose === "function"
      ) {
        obj.geometry.dispose();
      }
      if (obj.material && obj.material !== barterMats.outline) {
        const arr = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (let i = 0; i < arr.length; i++) {
          if (arr[i] && arr[i] !== barterMats.outline && typeof arr[i].dispose === "function") {
            arr[i].dispose();
          }
        }
      }
    });
  }

  function clearRenderSlots() {
    for (let i = 0; i < renderSlots.length; i++) {
      if (threeScene && renderSlots[i].group) {
        threeScene.remove(renderSlots[i].group);
      }
      disposeMeshGroup(renderSlots[i].group);
    }
    renderSlots = [];
  }

  function stopThreeLoop() {
    if (threeRafId !== null) {
      cancelAnimationFrame(threeRafId);
      threeRafId = null;
    }
    if (threeRenderer) {
      try {
        threeRenderer.setScissorTest(false);
        threeRenderer.clear();
      } catch (_) {}
    }
  }

  function startThreeLoop() {
    if (!THREE || !initThreeRenderer() || !isBarterOpen()) return;
    if (threeRafId !== null) return;
    threeLastTime = performance.now();

    const tick = (now) => {
      if (!isBarterOpen() || !threeRenderer || !overlayEl) {
        threeRafId = null;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - threeLastTime) / 1000));
      threeLastTime = now;

      const ovRect = overlayEl.getBoundingClientRect();
      const pr = threeRenderer.getPixelRatio();
      const targetW = Math.round(1280 * pr);
      const targetH = Math.round(720 * pr);
      if (threeCanvasEl.width !== targetW || threeCanvasEl.height !== targetH) {
        threeRenderer.setSize(1280, 720, false);
      }

      const scaleX = ovRect.width / 1280 || 1;
      const scaleY = ovRect.height / 720 || 1;

      threeRenderer.setScissorTest(false);
      threeRenderer.clear();
      threeRenderer.setScissorTest(true);

      for (let i = 0; i < renderSlots.length; i++) {
        const slot = renderSlots[i];
        if (!slot.mountEl || !slot.mountEl.isConnected || !slot.group) continue;
        const r = slot.mountEl.getBoundingClientRect();
        if (r.width <= 2 || r.height <= 2) continue;

        const vx = Math.round((r.left - ovRect.left) / scaleX);
        const vy = Math.round((ovRect.bottom - r.bottom) / scaleY);
        const vw = Math.max(1, Math.round(r.width / scaleX));
        const vh = Math.max(1, Math.round(r.height / scaleY));

        const step = dt / 0.2;
        if (slot.activeBlend < slot.targetActive) {
          slot.activeBlend = Math.min(slot.targetActive, slot.activeBlend + step);
        } else if (slot.activeBlend > slot.targetActive) {
          slot.activeBlend = Math.max(slot.targetActive, slot.activeBlend - step);
        }
        applySlotSaturation(slot, slot.activeBlend);

        // Вращаются ТОЛЬКО подсвеченные предметы (targetActive === 1); невыбранные серые стоят статично
        if (slot.targetActive === 1) {
          slot.group.rotation.y += dt * 0.55;
        } else {
          slot.group.rotation.y = slot.baseRotY;
        }
        slot.group.position.y = 0;
        slot.group.scale.setScalar(slot.scale * (0.94 + 0.06 * slot.activeBlend));

        const b = slot.activeBlend;
        threeAmbientLight.intensity = 0.44 + 0.42 * b;
        threeKeyLight.intensity = 0.60 + 1.05 * b;
        threeRimLight.intensity = 0.08 + 0.82 * b;

        threeCamera.aspect = vw / Math.max(1, vh);
        threeCamera.updateProjectionMatrix();
        threeRenderer.setViewport(vx, vy, vw, vh);
        threeRenderer.setScissor(vx, vy, vw, vh);

        threeScene.add(slot.group);
        threeRenderer.render(threeScene, threeCamera);
        threeScene.remove(slot.group);
      }

      threeRenderer.setScissorTest(false);
      threeRafId = requestAnimationFrame(tick);
    };

    threeRafId = requestAnimationFrame(tick);
  }

  function register3DSlot(mountEl, opts) {
    if (!mountEl) return;
    const isActive = Boolean(opts.active);
    if (THREE && initThreeRenderer()) {
      const built = opts.isDice
        ? buildDiceMesh3D(opts.diceIdx)
        : buildItemMesh3D(opts.itemId);
      const slot = {
        mountEl,
        itemId: opts.itemId || null,
        isDice: Boolean(opts.isDice),
        diceIdx: opts.diceIdx || 0,
        group: built.group,
        materials: built.materials,
        baseRotY: built.group.rotation.y,
        scale: opts.scale || 1.0,
        targetActive: isActive ? 1 : 0,
        activeBlend: isActive ? 1 : 0
      };
      applySlotSaturation(slot, slot.activeBlend);
      renderSlots.push(slot);
      return { slot, fbEl: null };
    } else {
      const fb = document.createElement("div");
      fb.className = "eb-2d-fallback" + (isActive ? "" : " dim");
      if (opts.isDice) {
        fb.style.display = "flex";
        fb.style.alignItems = "center";
        fb.style.justifyContent = "center";
        fb.style.fontSize = "38px";
        fb.style.color = "#e6cfa0";
        fb.textContent = "⚄";
      } else {
        const cat = ITEMS_CATALOG[opts.itemId];
        if (cat) renderIconToEl(fb, cat.sheet, cat.icon);
      }
      mountEl.appendChild(fb);
      return { slot: null, fbEl: fb };
    }
  }

  function ensureBarterModalMounted() {
    injectBarterStyles();
    if (overlayEl && overlayEl.isConnected) return overlayEl;
    const host = document.getElementById("stage-16x9") || document.body;
    if (!host) return null;

    overlayEl = document.createElement("div");
    overlayEl.id = "barter-overlay";
    overlayEl.setAttribute("role", "dialog");
    overlayEl.setAttribute("aria-label", "Обмен с соседом");
    host.appendChild(overlayEl);

    if (!escapeBound) {
      escapeBound = true;
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && isBarterOpen()) {
          e.preventDefault();
          closeBarterUI();
        }
      });
    }
    return overlayEl;
  }

  function formatNumberCompact(num) {
    const rounded = Math.round(num * 10) / 10;
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
  }

  function computeOfferEffectivePrice(offer, discount) {
    if (!offer || offer.mode !== "value") return 0;
    if (offer.isBuyback) return offer.price;
    const disc = Math.max(0, Number(discount) || 0);
    if (disc <= 0 || offer.price < 3) return offer.price;
    return Math.max(1, offer.price - disc);
  }

  function computeSelectedOfferedValue(session) {
    let total = 0;
    const itemKeys = Object.keys(session.selectedItems || {});
    for (let i = 0; i < itemKeys.length; i++) {
      const id = itemKeys[i];
      const qty = session.selectedItems[id] || 0;
      const cat = ITEMS_CATALOG[id];
      if (qty > 0 && cat && cat.tradable) total += qty * cat.value;
    }
    return Math.round(total * 100) / 100;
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
        const have = getTradableItemCount(id);
        const ok = have >= need;
        if (!ok) allMet = false;
        rows.push({
          kind: "item",
          id,
          label: (ITEMS_CATALOG[id] && ITEMS_CATALOG[id].name) || id,
          shortLabel: getShortItemLabel(id),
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
          kind: "dice",
          diceIdx: idx,
          label: (DICE_CATALOG[idx] && DICE_CATALOG[idx].name) || `Кубик #${idx}`,
          shortLabel: getShortDiceLabel(idx),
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
        kind: "reserve",
        label: `Минимум ${MIN_DICE_TOTAL} костей должно остаться для «Очко»`,
        shortLabel: `МИН. ${MIN_DICE_TOTAL} КОСТЕЙ`,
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

      const itemIds = Object.keys(activeSession.selectedItems);
      for (let i = 0; i < itemIds.length; i++) {
        const id = itemIds[i];
        const qty = activeSession.selectedItems[id] || 0;
        if (qty > 0 && getTradableItemCount(id) < qty) return;
      }

      for (let i = 0; i < itemIds.length; i++) {
        const id = itemIds[i];
        const qty = activeSession.selectedItems[id] || 0;
        if (qty > 0) {
          removeItem(id, qty);
          depositItemToProfile(profile, id, qty, true);
        }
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
    setUiEventText(`Сделка состоялась: вы получили «${boughtName}».`, {
      speaker: activeSession.npcName || profile.label,
      speakerKind: "npc"
    });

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

  function updateHelpHoverHint(hintHtml) {
    if (!helpBodyHintEl) return;
    if (hintHtml) {
      helpBodyHintEl.innerHTML = hintHtml;
    } else {
      helpBodyHintEl.textContent =
        "Курс: 1 Восковая свеча = база. ЛКМ по предмету — добавить в обмен, ПКМ или «−» — убрать. В точных сделках требуется ровно указанный комплект.";
    }
  }

  function toggleBarterHelp(nextExpanded) {
    if (!activeSession || !overlayEl) return;
    activeSession.helpExpanded = Boolean(nextExpanded);
    overlayEl.classList.toggle("help-open", activeSession.helpExpanded);
    const helpBtn = overlayEl.querySelector(".eb-help-toggle-btn");
    if (helpBtn) helpBtn.classList.toggle("active", activeSession.helpExpanded);
    if (window.SceneCamera && typeof window.SceneCamera.setBarterLayout === "function") {
      try { window.SceneCamera.setBarterLayout(true, activeSession.helpExpanded); } catch (_) {}
    }
    playBarterClickSound();
  }

  function syncValueSelectionUI() {
    if (!activeSession || !activeSession.valueUi) return;
    const { profile, discount, selectedOfferIdx, valueUi } = activeSession;
    const selectedOffer = selectedOfferIdx >= 0 ? profile.offers[selectedOfferIdx] : null;
    if (!selectedOffer || selectedOffer.mode !== "value") return;

    const effPrice = computeOfferEffectivePrice(selectedOffer, discount);
    const offeredVal = computeSelectedOfferedValue(activeSession);
    const canConfirm = offeredVal + 1e-9 >= effPrice;

    for (let i = 0; i < valueUi.entries.length; i++) {
      const entry = valueUi.entries[i];
      const picked = Math.min(entry.item.count, activeSession.selectedItems[entry.item.id] || 0);
      activeSession.selectedItems[entry.item.id] = picked;
      const isLit = picked > 0;
      if (entry.slot) {
        entry.slot.targetActive = isLit ? 1 : 0;
      }
      if (entry.fbEl) {
        entry.fbEl.classList.toggle("dim", !isLit);
      }
      if (entry.glowEl) {
        entry.glowEl.classList.toggle("on", isLit);
      }
      if (entry.qtyEl) {
        entry.qtyEl.textContent = isLit ? `×${picked}` : "";
        entry.qtyEl.classList.toggle("dim", !isLit);
      }
      if (entry.minusBtnEl) {
        entry.minusBtnEl.style.display = isLit ? "flex" : "none";
      }
    }

    if (valueUi.progressEl) {
      valueUi.progressEl.textContent = `ВЫБРАНО: ${formatNumberCompact(offeredVal)} / ${formatNumberCompact(effPrice)}`;
      valueUi.progressEl.classList.toggle("ready", canConfirm);
    }
    if (valueUi.confirmBtn) {
      valueUi.confirmBtn.disabled = !canConfirm;
    }
  }

  function renderBarterModal() {
    if (!activeSession || !overlayEl) return;
    const { profile, npcName, discount, selectedOfferIdx } = activeSession;
    activeSession.valueUi = null;
    const availIndices = [];
    for (let i = 0; i < profile.offers.length; i++) {
      if (profile.offers[i].qty > 0) availIndices.push(i);
    }

    if (selectedOfferIdx < 0 || !profile.offers[selectedOfferIdx] || profile.offers[selectedOfferIdx].qty <= 0) {
      activeSession.selectedOfferIdx = availIndices.length > 0 ? availIndices[0] : -1;
    }
    const curOfferIdx = activeSession.selectedOfferIdx;
    const selectedOffer = curOfferIdx >= 0 ? profile.offers[curOfferIdx] : null;
    const tradeItems = getTradeInventory();

    clearRenderSlots();
    overlayEl.innerHTML = "";
    overlayEl.classList.toggle("help-open", Boolean(activeSession.helpExpanded));

    // Нижний затемняющий градиент (~40% снизу, NPC в центре полностью открыт)
    const vignette = document.createElement("div");
    vignette.className = "eb-bottom-vignette";
    overlayEl.appendChild(vignette);

    // Единый прозрачный Three.js-канвас
    if (!threeCanvasEl) {
      threeCanvasEl = document.createElement("canvas");
      threeCanvasEl.className = "eb-three-canvas";
    }
    overlayEl.appendChild(threeCanvasEl);

    // Контейнер основной сцены бартера (#barter-main-stage)
    const mainStage = document.createElement("div");
    mainStage.id = "barter-main-stage";

    // Верхний правый угол рабочей зоны: кнопка ? и кнопка ЗАКРЫТЬ
    const topActions = document.createElement("div");
    topActions.className = "eb-top-actions";

    const helpBtn = document.createElement("button");
    helpBtn.type = "button";
    helpBtn.className = "eb-help-toggle-btn" + (activeSession.helpExpanded ? " active" : "");
    helpBtn.textContent = "?";
    helpBtn.title = "Справка по обмену";
    helpBtn.onclick = () => toggleBarterHelp(!activeSession.helpExpanded);

    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "eb-close-btn";
    closeBtn.textContent = "ЗАКРЫТЬ";
    closeBtn.onclick = () => closeBarterUI();

    topActions.appendChild(helpBtn);
    topActions.appendChild(closeBtn);
    mainStage.appendChild(topActions);

    // Верхний центр: переключатель предложений (если доступных предложений > 1)
    if (availIndices.length > 1) {
      const switcher = document.createElement("div");
      switcher.id = "barter-offer-switcher";
      if (availIndices.length >= 5) {
        switcher.classList.add("many-offers");
      }

      const totalAvail = availIndices.length;
      availIndices.forEach((offerIdx, pos) => {
        const offer = profile.offers[offerIdx];
        const isSel = offerIdx === curOfferIdx;
        const wrap = document.createElement("button");
        wrap.type = "button";
        wrap.className = "eb-thumb-wrap" + (isSel ? " selected" : "");
        wrap.title = (ITEMS_CATALOG[offer.itemId] && ITEMS_CATALOG[offer.itemId].name) || offer.itemId;

        const circle = document.createElement("div");
        circle.className = "eb-thumb-circle";

        const thumbUrl = getOrRenderThumbDataUrl(offer.itemId);
        if (thumbUrl) {
          const img = document.createElement("img");
          img.className = "eb-thumb-img";
          img.src = thumbUrl;
          img.alt = "";
          circle.appendChild(img);
        } else {
          const fb = document.createElement("div");
          fb.className = "eb-thumb-fallback";
          const cat = ITEMS_CATALOG[offer.itemId];
          if (cat) renderIconToEl(fb, cat.sheet, cat.icon);
          circle.appendChild(fb);
        }

        wrap.appendChild(circle);

        if (isSel) {
          const cap = document.createElement("div");
          cap.className = "eb-thumb-caption";
          cap.textContent = `ОБМЕН ${pos + 1}/${totalAvail}`;
          wrap.appendChild(cap);
        }

        wrap.onclick = () => {
          if (offerIdx === activeSession.selectedOfferIdx) return;
          playBarterClickSound();
          activeSession.selectedOfferIdx = offerIdx;
          activeSession.selectedItems = {};
          activeSession.selectedDice = {};
          renderBarterModal();
        };

        switcher.appendChild(wrap);
      });

      mainStage.appendChild(switcher);
    }

    // Нижняя строка обмена
    const stageRow = document.createElement("div");
    stageRow.className = "eb-stage-row";

    let canConfirm = false;

    // Левая сторона: парящий 3D-предмет NPC
    const npcSide = document.createElement("div");
    npcSide.className = "eb-npc-side";

    if (selectedOffer && selectedOffer.qty > 0) {
      const npcGroup = document.createElement("div");
      npcGroup.className = "eb-npc-offer-group";

      const npcSlot = document.createElement("div");
      npcSlot.className = "eb-slot-npc";

      const glow = document.createElement("div");
      glow.className = "eb-slot-glow on";
      npcSlot.appendChild(glow);

      const mount = document.createElement("div");
      mount.className = "eb-3d-mount";
      npcSlot.appendChild(mount);
      register3DSlot(mount, {
        itemId: selectedOffer.itemId,
        isDice: false,
        active: true,
        scale: 1.16
      });

      const npcLabel = document.createElement("div");
      npcLabel.className = "eb-npc-label";
      npcLabel.textContent = `${getShortItemLabel(selectedOffer.itemId)} ×${selectedOffer.qty}`;

      npcGroup.appendChild(npcSlot);
      npcGroup.appendChild(npcLabel);
      npcSide.appendChild(npcGroup);
    }
    stageRow.appendChild(npcSide);

    // Центр: символ обмена ⇄
    const arrows = document.createElement("div");
    arrows.className = "eb-arrows";
    arrows.textContent = "⇄";
    stageRow.appendChild(arrows);

    // Правая сторона: предметы игрока или комплект exact-сделки
    const playerSide = document.createElement("div");
    playerSide.className = "eb-player-side";

    const playerBlock = document.createElement("div");
    playerBlock.className = "eb-player-block";

    if (!selectedOffer || selectedOffer.qty <= 0) {
      const empty = document.createElement("div");
      empty.className = "eb-empty-msg";
      empty.textContent = "У соседа больше ничего не осталось на обмен.";
      playerBlock.appendChild(empty);
    } else if (selectedOffer.mode === "exact") {
      const check = evaluateExactOffer(selectedOffer);
      canConfirm = check.allMet;

      const reqRows = check.rows.filter((r) => r.kind === "item" || r.kind === "dice");
      const totalUnits = reqRows.reduce((acc, r) => acc + (r.need || 0), 0);
      const expandUnits = totalUnits > 0 && totalUnits <= 4;

      const itemsRow = document.createElement("div");
      const exactSlotCount = expandUnits ? totalUnits : reqRows.length;
      itemsRow.className = "eb-items-row"
        + (reqRows.length >= 4 || totalUnits >= 4 ? " compact" : "")
        + (exactSlotCount >= 5 ? " wrap-items" : "");

      const bindExactHover = (el, r) => {
        const show = () => {
          updateHelpHoverHint(
            `<strong>${r.label}</strong><br>Требуется: ${r.need} шт. • У вас есть: ${r.have} шт.`
          );
        };
        el.onmouseenter = show;
        el.onfocus = show;
        el.onmouseleave = () => updateHelpHoverHint(null);
      };

      if (expandUnits) {
        reqRows.forEach((r) => {
          const usableHave = r.kind === "dice"
            ? (check.diceReserveOk ? r.have : Math.min(r.have, Math.max(0, getDiceInventory().totalCount - MIN_DICE_TOTAL)))
            : r.have;
          for (let u = 0; u < r.need; u++) {
            const lit = u < usableHave;
            const slotEl = document.createElement("div");
            slotEl.className = "eb-player-slot static-slot";
            slotEl.title = `${r.label} (${Math.min(r.have, r.need)}/${r.need})`;
            bindExactHover(slotEl, r);

            const box = document.createElement("div");
            box.className = "eb-slot-box";

            const glow = document.createElement("div");
            glow.className = "eb-slot-glow" + (lit ? " on" : "");
            box.appendChild(glow);

            const mount = document.createElement("div");
            mount.className = "eb-3d-mount";
            box.appendChild(mount);
            register3DSlot(mount, {
              itemId: r.kind === "item" ? r.id : null,
              isDice: r.kind === "dice",
              diceIdx: r.diceIdx || 0,
              active: lit,
              scale: r.kind === "dice" ? 1.06 : 1.0
            });

            slotEl.appendChild(box);
            itemsRow.appendChild(slotEl);
          }
        });
      } else {
        reqRows.forEach((r) => {
          const lit = r.ok && (r.kind !== "dice" || check.diceReserveOk);
          const slotEl = document.createElement("div");
          slotEl.className = "eb-player-slot static-slot";
          slotEl.title = `${r.label} (${r.have}/${r.need})`;
          bindExactHover(slotEl, r);

          const box = document.createElement("div");
          box.className = "eb-slot-box";

          const glow = document.createElement("div");
          glow.className = "eb-slot-glow" + (lit ? " on" : "");
          box.appendChild(glow);

          const mount = document.createElement("div");
          mount.className = "eb-3d-mount";
          box.appendChild(mount);
          register3DSlot(mount, {
            itemId: r.kind === "item" ? r.id : null,
            isDice: r.kind === "dice",
            diceIdx: r.diceIdx || 0,
            active: lit,
            scale: r.kind === "dice" ? 1.04 : 1.0
          });

          const qtyEl = document.createElement("div");
          qtyEl.className = "eb-slot-qty" + (lit ? "" : " dim");
          qtyEl.textContent = `${Math.min(r.have, r.need)}/${r.need}`;

          slotEl.appendChild(box);
          slotEl.appendChild(qtyEl);
          itemsRow.appendChild(slotEl);
        });
      }

      playerBlock.appendChild(itemsRow);

      const prog = document.createElement("div");
      prog.className = "eb-progress-line" + (canConfirm ? " ready" : "");
      if (reqRows.length === 1) {
        const only = reqRows[0];
        prog.textContent = `СТРОГО: ${only.shortLabel} ${Math.min(only.have, only.need)} / ${only.need}`;
      } else {
        const parts = reqRows.map((r) => `${r.shortLabel} ${Math.min(r.have, r.need)}/${r.need}`);
        prog.textContent = `СТРОГО: ${parts.join(" + ")}`;
      }
      if (!check.diceReserveOk && reqRows.every((r) => r.ok)) {
        prog.textContent += ` (МИН. ${MIN_DICE_TOTAL} КОСТЕЙ)`;
      }
      playerBlock.appendChild(prog);
    } else {
      // Обычный обмен (mode === "value"): только предметы вещмешка, без кубиков
      const effPrice = computeOfferEffectivePrice(selectedOffer, discount);
      const offeredVal = computeSelectedOfferedValue(activeSession);
      canConfirm = offeredVal + 1e-9 >= effPrice;
      const valueUiEntries = [];

      if (tradeItems.length === 0) {
        const empty = document.createElement("div");
        empty.className = "eb-empty-msg";
        empty.textContent = "В вещмешке нет предметов для обмена.";
        playerBlock.appendChild(empty);
      } else {
        const itemsRow = document.createElement("div");
        let sizeCls = "";
        if (tradeItems.length >= 6) sizeCls = " ultra-compact";
        else if (tradeItems.length >= 4) sizeCls = " compact";
        if (tradeItems.length >= 5) sizeCls += " wrap-items";
        itemsRow.className = "eb-items-row" + sizeCls;

        tradeItems.forEach((item) => {
          const picked = Math.min(item.count, activeSession.selectedItems[item.id] || 0);
          activeSession.selectedItems[item.id] = picked;
          const isLit = picked > 0;

          const slotEl = document.createElement("div");
          slotEl.className = "eb-player-slot interactive";
          slotEl.title = `${item.name} — ценность ${formatNumberCompact(item.value)} (в наличии: ${item.count})`;

          const showItemHint = () => {
            updateHelpHoverHint(
              `<strong>${item.name}</strong><br>Ценность: ${formatNumberCompact(item.value)} св. • В вещмешке: ${item.count} шт.`
            );
          };
          slotEl.onmouseenter = showItemHint;
          slotEl.onfocus = showItemHint;
          slotEl.onmouseleave = () => updateHelpHoverHint(null);

          const box = document.createElement("div");
          box.className = "eb-slot-box";

          const glow = document.createElement("div");
          glow.className = "eb-slot-glow" + (isLit ? " on" : "");
          box.appendChild(glow);

          const mount = document.createElement("div");
          mount.className = "eb-3d-mount";
          box.appendChild(mount);
          const reg = register3DSlot(mount, {
            itemId: item.id,
            isDice: false,
            active: isLit,
            scale: 1.0
          }) || { slot: null, fbEl: null };

          const minusBtn = document.createElement("button");
          minusBtn.type = "button";
          minusBtn.className = "eb-slot-minus";
          minusBtn.textContent = "−";
          minusBtn.title = "Убрать 1";
          minusBtn.style.display = isLit ? "flex" : "none";
          minusBtn.onclick = (ev) => {
            ev.stopPropagation();
            const cur = activeSession.selectedItems[item.id] || 0;
            if (cur <= 0) return;
            playBarterClickSound();
            activeSession.selectedItems[item.id] = Math.max(0, cur - 1);
            syncValueSelectionUI();
          };
          box.appendChild(minusBtn);

          const qtyEl = document.createElement("div");
          qtyEl.className = "eb-slot-qty" + (isLit ? "" : " dim");
          qtyEl.textContent = picked > 0 ? `×${picked}` : "";

          slotEl.appendChild(box);
          slotEl.appendChild(qtyEl);

          slotEl.onclick = () => {
            playBarterClickSound();
            const cur = activeSession.selectedItems[item.id] || 0;
            activeSession.selectedItems[item.id] = cur >= item.count ? 0 : cur + 1;
            syncValueSelectionUI();
          };
          slotEl.oncontextmenu = (ev) => {
            ev.preventDefault();
            const cur = activeSession.selectedItems[item.id] || 0;
            if (cur <= 0) return;
            playBarterClickSound();
            activeSession.selectedItems[item.id] = cur - 1;
            syncValueSelectionUI();
          };

          valueUiEntries.push({
            item,
            slot: reg.slot,
            fbEl: reg.fbEl,
            glowEl: glow,
            qtyEl,
            minusBtnEl: minusBtn
          });

          itemsRow.appendChild(slotEl);
        });

        playerBlock.appendChild(itemsRow);
      }

      const prog = document.createElement("div");
      prog.className = "eb-progress-line" + (canConfirm ? " ready" : "");
      prog.textContent = `ВЫБРАНО: ${formatNumberCompact(offeredVal)} / ${formatNumberCompact(effPrice)}`;
      playerBlock.appendChild(prog);

      activeSession.valueUi = {
        entries: valueUiEntries,
        progressEl: prog,
        confirmBtn: null
      };
    }

    playerSide.appendChild(playerBlock);
    stageRow.appendChild(playerSide);
    mainStage.appendChild(stageRow);

    // Нижний центр: кнопка ОБМЕНЯТЬ
    const confirmWrap = document.createElement("div");
    confirmWrap.className = "eb-confirm-wrap";

    const confirmBtn = document.createElement("button");
    confirmBtn.type = "button";
    confirmBtn.className = "eb-confirm-btn";
    confirmBtn.textContent = "ОБМЕНЯТЬ";
    confirmBtn.disabled = !canConfirm;
    confirmBtn.onclick = () => executeCurrentTrade();
    if (activeSession.valueUi) {
      activeSession.valueUi.confirmBtn = confirmBtn;
    }

    confirmWrap.appendChild(confirmBtn);
    mainStage.appendChild(confirmWrap);
    overlayEl.appendChild(mainStage);

    // Правая чёрная полоса справки #barter-help-panel
    const helpPanel = document.createElement("aside");
    helpPanel.id = "barter-help-panel";

    const helpSurface = document.createElement("div");
    helpSurface.className = "eb-help-surface";
    helpPanel.appendChild(helpSurface);

    const helpInner = document.createElement("div");
    helpInner.className = "eb-help-inner";

    const helpHead = document.createElement("div");
    helpHead.className = "eb-help-head";
    const npcTitle = document.createElement("div");
    npcTitle.className = "eb-help-npc";
    npcTitle.textContent = npcName || profile.label;
    helpHead.appendChild(npcTitle);
    if (profile.isTrader) {
      const badge = document.createElement("span");
      badge.className = "eb-help-badge";
      badge.textContent = "Торговец";
      helpHead.appendChild(badge);
    }
    helpInner.appendChild(helpHead);

    // Блок «Выбранный товар»
    const selSec = document.createElement("div");
    selSec.className = "eb-help-section";
    const selSecTitle = document.createElement("div");
    selSecTitle.className = "eb-help-sec-title";
    selSecTitle.textContent = "Выбранный товар";
    selSec.appendChild(selSecTitle);

    if (selectedOffer && selectedOffer.qty > 0) {
      const cat = ITEMS_CATALOG[selectedOffer.itemId];
      const itemTitleEl = document.createElement("div");
      itemTitleEl.className = "eb-help-item-title";
      itemTitleEl.textContent = cat ? cat.name : selectedOffer.itemId;
      if (selectedOffer.isBuyback) {
        const bbTag = document.createElement("span");
        bbTag.className = "eb-help-buyback-tag";
        bbTag.textContent = "Обратный выкуп";
        itemTitleEl.appendChild(bbTag);
      }
      selSec.appendChild(itemTitleEl);

      const descEl = document.createElement("div");
      descEl.className = "eb-help-text";
      descEl.textContent = (cat && cat.desc) || "";
      selSec.appendChild(descEl);

      const rateEl = document.createElement("div");
      rateEl.className = "eb-help-rate";
      if (selectedOffer.mode === "exact") {
        rateEl.textContent = selectedOffer.reqLabel || "Точный обмен комплектом";
      } else {
        const effP = computeOfferEffectivePrice(selectedOffer, discount);
        rateEl.textContent = `Курс: ${formatNumberCompact(effP)} св. (в наличии: ×${selectedOffer.qty})`;
      }
      selSec.appendChild(rateEl);
    } else {
      const noItemEl = document.createElement("div");
      noItemEl.className = "eb-help-text";
      noItemEl.textContent = "У соседа больше нет товаров на обмен.";
      selSec.appendChild(noItemEl);
    }
    helpInner.appendChild(selSec);

    // Блок «Подсказка по обмену»
    const hintSec = document.createElement("div");
    hintSec.className = "eb-help-section";
    const hintSecTitle = document.createElement("div");
    hintSecTitle.className = "eb-help-sec-title";
    hintSecTitle.textContent = "Подсказка по обмену";
    hintSec.appendChild(hintSecTitle);

    helpBodyHintEl = document.createElement("div");
    helpBodyHintEl.className = "eb-help-text";
    updateHelpHoverHint(null);
    hintSec.appendChild(helpBodyHintEl);
    helpInner.appendChild(hintSec);

    const collapseBtn = document.createElement("button");
    collapseBtn.type = "button";
    collapseBtn.className = "eb-help-collapse-btn";
    collapseBtn.textContent = "Свернуть справку";
    collapseBtn.onclick = () => toggleBarterHelp(false);
    helpInner.appendChild(collapseBtn);

    helpPanel.appendChild(helpInner);
    overlayEl.appendChild(helpPanel);

    if (THREE) {
      startThreeLoop();
    } else {
      ensureThreeLoaded().then((ok) => {
        if (ok && isBarterOpen()) {
          renderBarterModal();
        }
      });
    }
  }

  function openBarterUI(opts) {
    const o = opts && typeof opts === "object" ? opts : {};
    const profile = getProfileForNpc(o.building, o.aptOrPair, o.slotId);
    if (!profile || !profile.canBarter || (isNpcOnPills(o.building, o.aptOrPair, o.slotId, o.npcState) && !profile.allowOnPillsBarter)) {
      return false;
    }

    const overlay = ensureBarterModalMounted();
    if (!overlay) return false;

    if (window.HandsModule && typeof window.HandsModule.hideWatch === "function") {
      try { window.HandsModule.hideWatch(true); } catch (_) {}
    }
    if (window.TimeSystem && typeof window.TimeSystem.pause === "function") {
      try { window.TimeSystem.pause("barter"); } catch (_) {}
    }

    let helpDefaultExpanded = false;
    try {
      if (window.GameSettings && typeof window.GameSettings.get === "function") {
        helpDefaultExpanded = window.GameSettings.get().barterHelpDefault === "expanded";
      }
    } catch (_) {}

    const firstAvailIdx = profile.offers.findIndex((item) => item.qty > 0);
    activeSession = {
      profile,
      npcName: o.npcName || profile.label,
      discount: Number(o.discount) || 0,
      helpExpanded: helpDefaultExpanded,
      selectedOfferIdx: firstAvailIdx,
      selectedItems: {},
      selectedDice: {},
      onTradeDone: typeof o.onTradeDone === "function" ? o.onTradeDone : null,
      onClose: typeof o.onClose === "function" ? o.onClose : null
    };

    if (document.body && document.body.classList) {
      document.body.classList.add("barter-open");
    }
    if (window.SceneCamera && typeof window.SceneCamera.setBarterLayout === "function") {
      try { window.SceneCamera.setBarterLayout(true, activeSession.helpExpanded); } catch (_) {}
    }

    overlay.classList.add("visible");
    renderBarterModal();
    safeBridgeCall("onBarterOpenChange", true);
    playBarterClickSound();
    return true;
  }

  function closeBarterUI() {
    if (!activeSession && (!overlayEl || !overlayEl.classList.contains("visible"))) return;
    const onCloseCb = activeSession && activeSession.onClose;
    activeSession = null;
    helpBodyHintEl = null;
    stopThreeLoop();
    clearRenderSlots();
    if (document.body && document.body.classList) {
      document.body.classList.remove("barter-open");
    }
    if (window.SceneCamera && typeof window.SceneCamera.setBarterLayout === "function") {
      try { window.SceneCamera.setBarterLayout(false, false); } catch (_) {}
    }
    if (overlayEl) {
      overlayEl.classList.remove("visible");
      overlayEl.classList.remove("help-open");
      safeBridgeCall("onBarterOpenChange", false);
      overlayEl.innerHTML = "";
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
    return Boolean(activeSession && overlayEl && overlayEl.classList.contains("visible"));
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
    addItemToNpcBarter,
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