(function () {
  'use strict';

  const PROGRESS_KEY = 'hanziku_v1_progress';
  const CUSTOM_KEY = 'hanziku_v1_custom';

  const MASTERY_LABELS = ['Baru', 'Belajar', 'Familiar', 'Hafal'];

  const memoryStorage = {};

  function safeGet(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return Object.prototype.hasOwnProperty.call(memoryStorage, key) ? memoryStorage[key] : null;
    }
  }

  function safeSet(key, value) {
    memoryStorage[key] = value;
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      // Fall back silently to memoryStorage
    }
  }

  function defaultProgress() {
    return {
      cards: {},
      completedDialogs: [],
      stats: {
        xp: 0,
        dailyStreak: 0,
        lastPlayDate: '',
        bestCombo: 0,
        totalAnswered: 0,
        totalCorrect: 0
      }
    };
  }

  function loadProgress() {
    const raw = safeGet(PROGRESS_KEY);
    if (!raw) return defaultProgress();
    try {
      const parsed = JSON.parse(raw);
      const base = defaultProgress();
      return {
        cards: parsed && typeof parsed.cards === 'object' && parsed.cards !== null ? parsed.cards : {},
        completedDialogs: parsed && Array.isArray(parsed.completedDialogs) ? parsed.completedDialogs.slice() : [],
        stats: Object.assign(base.stats, parsed && parsed.stats ? parsed.stats : {})
      };
    } catch (e) {
      return defaultProgress();
    }
  }

  function saveProgress(data) {
    safeSet(PROGRESS_KEY, JSON.stringify(data));
  }

  function loadCustom() {
    const raw = safeGet(CUSTOM_KEY);
    if (!raw) return [];
    try {
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function saveCustom(arr) {
    safeSet(CUSTOM_KEY, JSON.stringify(arr));
  }

  function stripToneMarks(str) {
    if (!str) return '';
    return str
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/ü/g, 'v')
      .replace(/Ü/g, 'v')
      .toLowerCase();
  }

  function getTodayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function getYesterdayStr() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function touchDailyStreak(stats) {
    const today = getTodayStr();
    if (stats.lastPlayDate === today) return;
    if (stats.lastPlayDate === getYesterdayStr()) {
      stats.dailyStreak = (stats.dailyStreak || 0) + 1;
    } else {
      stats.dailyStreak = 1;
    }
    stats.lastPlayDate = today;
  }

  function createEmptyCard() {
    return {
      level: 0,
      correct: 0,
      wrong: 0,
      streak: 0,
      lastSeen: 0,
      nextReview: 0
    };
  }

  let state = loadProgress();
  let customChars = loadCustom();

  function getAllCharacters() {
    const builtIn = Array.isArray(window.HANZI_DATA) ? window.HANZI_DATA : [];
    return builtIn.concat(customChars);
  }

  function getCardProgress(id) {
    const c = state.cards[id];
    if (!c) return createEmptyCard();
    return Object.assign(createEmptyCard(), c);
  }

  function getMasteryLabel(level) {
    return MASTERY_LABELS[Math.max(0, Math.min(3, Number(level) || 0))];
  }

  function isWeak(id) {
    const c = state.cards[id];
    if (!c) return false;
    return c.wrong > 0 && (c.wrong >= c.correct || c.level <= 1);
  }

  function getWeakIds() {
    const all = getAllCharacters();
    return all
      .filter(function (item) {
        return isWeak(item.id);
      })
      .map(function (item) {
        return item.id;
      });
  }

  function scheduleNextReview(level, isCorrect) {
    const now = Date.now();
    if (!isCorrect) {
      return now + 60 * 1000; // Review again in 1 minute
    }
    const intervals = [
      5 * 60 * 1000,         // level 0 -> 5 min
      30 * 60 * 1000,        // level 1 -> 30 min
      12 * 60 * 60 * 1000,   // level 2 -> 12 jam
      48 * 60 * 60 * 1000    // level 3 -> 48 jam
    ];
    return now + intervals[Math.max(0, Math.min(3, level))];
  }

  function recordAnswer(id, isCorrect, usedHint, currentCombo) {
    const card = getCardProgress(id);
    const now = Date.now();
    card.lastSeen = now;
    state.stats.totalAnswered += 1;
    touchDailyStreak(state.stats);

    let gainedXp = 0;

    if (isCorrect) {
      card.correct += 1;
      card.streak += 1;
      state.stats.totalCorrect += 1;

      if (usedHint) {
        card.level = Math.max(card.level, 1);
        gainedXp = 5;
      } else {
        if (card.level === 0) {
          card.level = 1;
        } else if (card.level === 1 && card.streak >= 2) {
          card.level = 2;
        } else if (card.level === 2 && card.streak >= 3) {
          card.level = 3;
        }
        gainedXp = 12 + Math.min(15, (currentCombo || 0) * 2);
      }
      card.nextReview = scheduleNextReview(card.level, true);
    } else {
      card.wrong += 1;
      card.streak = 0;
      card.level = Math.max(0, card.level - 1);
      card.nextReview = scheduleNextReview(card.level, false);
      gainedXp = 2;
    }

    if ((currentCombo || 0) > state.stats.bestCombo) {
      state.stats.bestCombo = currentCombo;
    }

    state.stats.xp += gainedXp;
    state.cards[id] = card;
    saveProgress(state);

    return { card: card, gainedXp: gainedXp };
  }

  function setSelfRating(id, rating) {
    const card = getCardProgress(id);
    card.lastSeen = Date.now();
    touchDailyStreak(state.stats);

    if (rating === 'forgot') {
      card.wrong += 1;
      card.streak = 0;
      card.level = 0;
      card.nextReview = scheduleNextReview(0, false);
      state.stats.xp += 2;
    } else if (rating === 'unsure') {
      card.correct += 1;
      card.streak = Math.max(1, card.streak);
      card.level = 1;
      card.nextReview = scheduleNextReview(1, true);
      state.stats.xp += 5;
    } else if (rating === 'known') {
      card.correct += 1;
      card.streak = Math.max(2, card.streak + 1);
      card.level = card.level >= 2 ? 3 : 2;
      card.nextReview = scheduleNextReview(card.level, true);
      state.stats.xp += 10;
    }

    state.cards[id] = card;
    saveProgress(state);
    return card;
  }

  function setManualLevel(id, level) {
    const card = getCardProgress(id);
    card.level = Math.max(0, Math.min(3, Number(level) || 0));
    card.lastSeen = Date.now();
    card.nextReview = scheduleNextReview(card.level, true);
    state.cards[id] = card;
    saveProgress(state);
    return card;
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function pickAdaptiveBatch(pool, count) {
    if (!Array.isArray(pool) || pool.length === 0) return [];
    const targetCount = Math.min(count, pool.length);
    const now = Date.now();

    // Score each item: higher priority = should be practiced sooner
    const scored = pool.map(function (item) {
      const p = getCardProgress(item.id);
      let score = Math.random() * 10; // tie-breaker jitter

      if (isWeak(item.id)) score += 60;
      if (p.nextReview > 0 && p.nextReview <= now) score += 45;
      if (p.level === 0 && p.lastSeen === 0) score += 35; // unseen
      else if (p.level === 1) score += 25;
      else if (p.level === 2) score += 12;
      else if (p.level === 3) score += 2; // light review

      return { item: item, score: score };
    });

    scored.sort(function (a, b) {
      return b.score - a.score;
    });

    const selected = scored.slice(0, targetCount).map(function (entry) {
      return entry.item;
    });
    return shuffle(selected);
  }

  function addCustomHanzi(payload) {
    const hanzi = (payload.hanzi || '').trim();
    const pinyin = (payload.pinyin || '').trim();
    const meaning = (payload.meaning || '').trim();
    const tone = Math.max(1, Math.min(5, Number(payload.tone) || 1));

    if (!hanzi || !pinyin || !meaning) {
      throw new Error('Hanzi, Pinyin, dan Arti wajib diisi.');
    }

    const existing = getAllCharacters().find(function (c) {
      return c.hanzi === hanzi;
    });
    if (existing) {
      throw new Error('Karakter "' + hanzi + '" sudah ada di kamus.');
    }

    const item = {
      id: 'custom_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      hanzi: hanzi,
      pinyin: pinyin,
      pinyinPlain: stripToneMarks(pinyin),
      tone: tone,
      meaning: meaning,
      category: 'custom',
      hsk: 0,
      radicals: (payload.radicals || '').trim() || 'Catatan pribadi',
      parts: null,
      mnemonic: (payload.mnemonic || '').trim() || 'Kartu buatanmu sendiri — bayangkan bentuknya saat mengucap artinya.',
      example: {
        hanzi: (payload.exampleHanzi || '').trim() || hanzi,
        pinyin: (payload.examplePinyin || '').trim() || pinyin,
        meaning: (payload.exampleMeaning || '').trim() || meaning
      },
      isCustom: true
    };

    customChars.push(item);
    saveCustom(customChars);
    return item;
  }

  function deleteCustomHanzi(id) {
    const before = customChars.length;
    customChars = customChars.filter(function (c) {
      return c.id !== id;
    });
    if (customChars.length !== before) {
      saveCustom(customChars);
      if (state.cards[id]) {
        delete state.cards[id];
        saveProgress(state);
      }
      return true;
    }
    return false;
  }

  function getStats() {
    return Object.assign({}, state.stats);
  }

  function getMasteryCounts() {
    const all = getAllCharacters();
    const counts = { 0: 0, 1: 0, 2: 0, 3: 0, total: all.length, weak: 0 };
    all.forEach(function (item) {
      const lvl = getCardProgress(item.id).level;
      counts[lvl] = (counts[lvl] || 0) + 1;
      if (isWeak(item.id)) counts.weak += 1;
    });
    return counts;
  }

  function resetProgress() {
    state = defaultProgress();
    saveProgress(state);
  }

  function getCompletedDialogs() {
    return Array.isArray(state.completedDialogs) ? state.completedDialogs.slice() : [];
  }

  function isDialogCompleted(dialogId) {
    return getCompletedDialogs().indexOf(dialogId) !== -1;
  }

  function markDialogCompleted(dialogId, xpBonus) {
    if (!Array.isArray(state.completedDialogs)) {
      state.completedDialogs = [];
    }
    const firstTime = state.completedDialogs.indexOf(dialogId) === -1;
    if (firstTime) {
      state.completedDialogs.push(dialogId);
    }
    touchDailyStreak(state.stats);
    const gainedXp = firstTime ? (typeof xpBonus === 'number' ? xpBonus : 25) : 10;
    state.stats.xp += gainedXp;
    saveProgress(state);
    return { firstTime: firstTime, gainedXp: gainedXp };
  }

  function exportBackup() {
    return JSON.stringify(
      {
        app: 'HanziKu',
        version: 1,
        exportedAt: new Date().toISOString(),
        progress: state,
        custom: customChars
      },
      null,
      2
    );
  }

  function importBackup(rawJson) {
    let parsed;
    try {
      parsed = JSON.parse(rawJson);
    } catch (e) {
      throw new Error('File backup tidak valid (bukan format JSON).');
    }
    if (!parsed || typeof parsed !== 'object' || !parsed.progress || typeof parsed.progress !== 'object') {
      throw new Error('Struktur file backup HanziKu tidak dikenali.');
    }

    const base = defaultProgress();
    const importedProgress = {
      cards:
        parsed.progress.cards && typeof parsed.progress.cards === 'object'
          ? parsed.progress.cards
          : {},
      completedDialogs: Array.isArray(parsed.progress.completedDialogs)
        ? parsed.progress.completedDialogs.slice()
        : [],
      stats: Object.assign(
        base.stats,
        parsed.progress.stats && typeof parsed.progress.stats === 'object'
          ? parsed.progress.stats
          : {}
      )
    };

    const importedCustom = Array.isArray(parsed.custom)
      ? parsed.custom.filter(function (c) {
          return c && c.id && c.hanzi && c.pinyin && c.meaning;
        })
      : [];

    state = importedProgress;
    customChars = importedCustom;
    saveProgress(state);
    saveCustom(customChars);

    return {
      cardsCount: Object.keys(state.cards).length,
      customCount: customChars.length,
      dialogsCount: state.completedDialogs.length
    };
  }

  window.HanziStore = {
    MASTERY_LABELS: MASTERY_LABELS,
    getAllCharacters: getAllCharacters,
    getCardProgress: getCardProgress,
    getMasteryLabel: getMasteryLabel,
    isWeak: isWeak,
    getWeakIds: getWeakIds,
    recordAnswer: recordAnswer,
    setSelfRating: setSelfRating,
    setManualLevel: setManualLevel,
    pickAdaptiveBatch: pickAdaptiveBatch,
    addCustomHanzi: addCustomHanzi,
    deleteCustomHanzi: deleteCustomHanzi,
    getStats: getStats,
    getMasteryCounts: getMasteryCounts,
    resetProgress: resetProgress,
    getCompletedDialogs: getCompletedDialogs,
    isDialogCompleted: isDialogCompleted,
    markDialogCompleted: markDialogCompleted,
    exportBackup: exportBackup,
    importBackup: importBackup
  };
})();
