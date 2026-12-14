(function () {
  'use strict';

  const Store = window.HanziStore;
  const AudioFX = window.HanziAudio;
  const CATEGORIES = window.HANZI_CATEGORIES || [];
  const ORIGINS = window.HANZI_ORIGINS || {};
  const FORMATIONS = window.HANZI_FORMATIONS || {};
  const CONVERSATIONS = window.HANZI_CONVERSATIONS || [];
  const GRAMMAR = window.HANZI_GRAMMAR || [];
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition || null;

  const state = {
    mode: 'tebak',
    deckFilter: 'all',

    tebak: {
      subMode: 'hanzi-to-meaning',
      autoSpeak: true,
      batch: [],
      index: 0,
      options: [],
      answered: false,
      hintLevel: 0,
      combo: 0,
      score: 0,
      xpEarned: 0,
      mistakes: []
    },

    match: {
      showPinyin: false,
      tiles: [],
      selectedTileIndex: null,
      matchedIds: new Set(),
      mistakes: 0,
      combo: 0,
      bestCombo: 0,
      seconds: 0,
      timerId: null,
      locked: false
    },

    rakit: {
      pool: [],
      index: 0,
      target: null,
      tiles: [],
      slots: [null, null], // stores tile indices in rakit.tiles
      solved: false,
      hadWrongAttempt: false,
      hintShown: false
    },

    kartu: {
      deck: [],
      index: 0,
      flipped: false,
      showPinyin: true,
      showGhost: true
    },

    kamus: {
      query: '',
      statusFilter: 'all',
      activeDetailId: null
    },

    sejarah: {
      query: '',
      formation: 'all'
    },

    conv: {
      activeScenarioId: null,
      replyMode: 'choice', // 'choice' | 'builder'
      showPinyin: true,
      showMeaning: true,
      autoSpeak: true,
      turnIndex: 0,
      messages: [],
      currentOptions: [],
      builderBank: [],
      builderSelected: [],
      finished: false,
      mistakes: 0,
      recognizing: false,
      advanceTimerId: null
    }
  };

  // ==================== HELPERS ====================
  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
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

  function formatSeconds(totalSec) {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function getCategoryName(catId) {
    if (catId === 'custom') return 'Buatan Sendiri';
    const found = CATEGORIES.find(function (c) {
      return c.id === catId;
    });
    return found ? found.name : 'Umum';
  }

  function getOriginInfo(item) {
    if (item && ORIGINS[item.id]) {
      return ORIGINS[item.id];
    }
    return {
      formation: 'custom',
      trad: null,
      era: 'Catatan Pribadi',
      history: (item && item.mnemonic) || 'Kartu buatan sendiri.',
      philosophy: (item && item.radicals) || 'Dibuat untuk latihan pribadi.'
    };
  }

  function getFormationMeta(formationKey) {
    if (FORMATIONS[formationKey]) return FORMATIONS[formationKey];
    return {
      id: 'custom',
      hanzi: '自',
      name: 'Catatan Pribadi',
      short: 'Kartu buatan sendiri',
      desc: 'Aksara tambahan milikmu sendiri.'
    };
  }

  function showToast(message) {
    const container = $('toastContainer');
    if (!container) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 2800);
  }

  function speakChar(text, force) {
    const res = AudioFX.speak(text, 0.85, force);
    if (res && !res.ok && res.fallback && force) {
      showToast('Browser ini belum memiliki suara Mandarin (zh-CN).');
    }
    return res;
  }

  function getFilteredPool() {
    const all = Store.getAllCharacters();
    if (state.deckFilter === 'all') return all;
    if (state.deckFilter === 'weak') {
      return all.filter(function (c) {
        return Store.isWeak(c.id);
      });
    }
    if (state.deckFilter === 'unmastered') {
      return all.filter(function (c) {
        return Store.getCardProgress(c.id).level < 3;
      });
    }
    if (state.deckFilter === 'custom') {
      return all.filter(function (c) {
        return Boolean(c.isCustom);
      });
    }
    return all.filter(function (c) {
      return c.category === state.deckFilter;
    });
  }

  // ==================== HEADER & DECK PILLS ====================
  function updateHeaderMetrics() {
    const stats = Store.getStats();
    const counts = Store.getMasteryCounts();
    $('streakCount').textContent = (stats.dailyStreak || 0) + ' hari';
    $('masteryCountText').textContent = counts[3] + '/' + counts.total + ' Hafal';

    const muted = AudioFX.isMuted();
    const btn = $('soundToggleBtn');
    $('soundToggleIcon').textContent = muted ? '🔇' : '🔊';
    $('soundToggleLabel').textContent = muted ? 'Bisu' : 'Suara';
    btn.classList.toggle('is-muted', muted);
    btn.setAttribute('aria-label', muted ? 'Suara dibisukan, klik untuk aktifkan' : 'Suara aktif, klik untuk bisukan');
  }

  function renderDeckPills() {
    const all = Store.getAllCharacters();
    const weakCount = Store.getWeakIds().length;
    const customCount = all.filter(function (c) {
      return Boolean(c.isCustom);
    }).length;

    const pills = [
      { id: 'all', label: 'Semua (' + all.length + ')' }
    ];

    if (weakCount > 0) {
      pills.push({ id: 'weak', label: 'Fokus Sulit (' + weakCount + ')', isWeak: true });
    } else if (state.deckFilter === 'weak') {
      state.deckFilter = 'all';
    }

    pills.push({ id: 'unmastered', label: 'Belum Hafal' });

    if (customCount > 0) {
      pills.push({ id: 'custom', label: 'Buatan Sendiri (' + customCount + ')' });
    } else if (state.deckFilter === 'custom') {
      state.deckFilter = 'all';
    }

    CATEGORIES.forEach(function (cat) {
      pills.push({ id: cat.id, label: cat.name });
    });

    const container = $('deckPills');
    container.innerHTML = pills
      .map(function (p) {
        const cls = ['deck-pill'];
        if (p.isWeak) cls.push('is-weak');
        if (state.deckFilter === p.id) cls.push('is-active');
        return (
          '<button type="button" class="' +
          cls.join(' ') +
          '" data-deck="' +
          escapeHtml(p.id) +
          '">' +
          escapeHtml(p.label) +
          '</button>'
        );
      })
      .join('');
  }

  function onDeckChanged() {
    renderDeckPills();
    if (state.mode === 'tebak') startTebakRound();
    else if (state.mode === 'cocokkan') startMatchRound();
    else if (state.mode === 'rakit') startRakitSession();
    else if (state.mode === 'kartu') initKartuDeck(false);
  }

  // ==================== MODE SWITCHING ====================
  function switchMode(mode) {
    if (state.mode === 'cocokkan' && mode !== 'cocokkan') {
      stopMatchTimer();
    }
    state.mode = mode;

    document.querySelectorAll('#navTabs .mode-tab').forEach(function (btn) {
      const active = btn.dataset.mode === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    document.querySelectorAll('.view-panel').forEach(function (panel) {
      panel.classList.toggle('is-active', panel.id === 'view-' + mode);
    });

    $('deckFilterBar').classList.toggle(
      'is-hidden',
      mode === 'kamus' || mode === 'sejarah' || mode === 'percakapan'
    );

    if (mode === 'tebak' && state.tebak.batch.length === 0) {
      startTebakRound();
    } else if (mode === 'cocokkan') {
      startMatchRound();
    } else if (mode === 'rakit') {
      startRakitSession();
    } else if (mode === 'kartu') {
      initKartuDeck(false);
      resizeTraceCanvas();
    } else if (mode === 'percakapan') {
      if (state.conv.activeScenarioId) {
        renderConvRoom();
      } else {
        renderConvPicker();
      }
    } else if (mode === 'sejarah') {
      renderSejarahView();
    } else if (mode === 'kamus') {
      renderKamusView();
    }
  }

  // ==================== MODE 1: TEBAK (ADAPTIVE QUIZ) ====================
  function startTebakRound(customBatch) {
    const t = state.tebak;
    t.index = 0;
    t.score = 0;
    t.xpEarned = 0;
    t.combo = 0;
    t.mistakes = [];
    t.answered = false;
    t.hintLevel = 0;

    if (Array.isArray(customBatch) && customBatch.length > 0) {
      t.batch = shuffle(customBatch);
    } else {
      const pool = getFilteredPool();
      t.batch = Store.pickAdaptiveBatch(pool, 10);
    }

    $('tebakSummaryCard').classList.add('is-hidden');

    if (t.batch.length === 0) {
      $('tebakActiveCard').classList.add('is-hidden');
      $('tebakEmptyState').classList.remove('is-hidden');
      $('tebakProgressText').textContent = 'Soal 0/0';
      $('tebakProgressFill').style.width = '0%';
      return;
    }

    $('tebakEmptyState').classList.add('is-hidden');
    $('tebakActiveCard').classList.remove('is-hidden');
    renderTebakQuestion();
  }

  const TONE_MARKS = {
    a: ['a', 'ā', 'á', 'ǎ', 'à', 'a'],
    o: ['o', 'ō', 'ó', 'ǒ', 'ò', 'o'],
    e: ['e', 'ē', 'é', 'ě', 'è', 'e'],
    i: ['i', 'ī', 'í', 'ǐ', 'ì', 'i'],
    u: ['u', 'ū', 'ú', 'ǔ', 'ù', 'u'],
    v: ['ü', 'ǖ', 'ǘ', 'ǚ', 'ǜ', 'ü']
  };

  function buildPinyinWithTone(plain, tone) {
    const s = String(plain || '').trim().toLowerCase();
    const t = Math.max(1, Math.min(5, Number(tone) || 5));
    if (!s) return '';

    let markIdx = -1;
    const aIdx = s.indexOf('a');
    const eIdx = s.indexOf('e');
    const ouIdx = s.indexOf('ou');

    if (aIdx !== -1) {
      markIdx = aIdx;
    } else if (eIdx !== -1) {
      markIdx = eIdx;
    } else if (ouIdx !== -1) {
      markIdx = ouIdx;
    } else {
      for (let i = s.length - 1; i >= 0; i--) {
        if (Object.prototype.hasOwnProperty.call(TONE_MARKS, s[i])) {
          markIdx = i;
          break;
        }
      }
    }

    let out = '';
    for (let i = 0; i < s.length; i++) {
      const ch = s[i];
      if (i === markIdx && TONE_MARKS[ch]) {
        out += TONE_MARKS[ch][t];
      } else if (ch === 'v') {
        out += 'ü';
      } else {
        out += ch;
      }
    }
    return out;
  }

  function buildToneOptions(target) {
    const candidateTones = [1, 2, 3, 4].filter(function (n) {
      return n !== target.tone;
    });
    const chosen = [
      {
        id: target.id,
        hanzi: target.hanzi,
        pinyin: target.pinyin,
        tone: target.tone,
        isCorrect: true
      }
    ];
    const usedPinyin = new Set([target.pinyin.toLowerCase()]);

    candidateTones.forEach(function (toneNum) {
      if (chosen.length >= 4) return;
      const variant = buildPinyinWithTone(target.pinyinPlain, toneNum);
      if (variant && !usedPinyin.has(variant.toLowerCase())) {
        usedPinyin.add(variant.toLowerCase());
        chosen.push({
          id: target.id + '_t' + toneNum,
          hanzi: target.hanzi,
          pinyin: variant,
          tone: toneNum,
          isCorrect: false
        });
      }
    });

    if (chosen.length < 4) {
      const others = shuffle(Store.getAllCharacters());
      for (let i = 0; i < others.length && chosen.length < 4; i++) {
        const c = others[i];
        if (!usedPinyin.has(c.pinyin.toLowerCase())) {
          usedPinyin.add(c.pinyin.toLowerCase());
          chosen.push({
            id: c.id,
            hanzi: c.hanzi,
            pinyin: c.pinyin,
            tone: c.tone,
            isCorrect: false
          });
        }
      }
    }

    return shuffle(chosen);
  }

  function buildQuizOptions(target) {
    if (state.tebak.subMode === 'hanzi-to-pinyin') {
      return buildToneOptions(target);
    }

    const all = Store.getAllCharacters();
    const sameCat = all.filter(function (c) {
      return c.id !== target.id && c.category === target.category;
    });
    const others = all.filter(function (c) {
      return c.id !== target.id && c.category !== target.category;
    });

    const candidates = shuffle(sameCat).concat(shuffle(others));
    const chosen = [target];
    const usedHanzi = new Set([target.hanzi]);
    const usedMeanings = new Set([target.meaning.toLowerCase()]);

    for (let i = 0; i < candidates.length && chosen.length < 4; i++) {
      const item = candidates[i];
      const meaningKey = item.meaning.toLowerCase();
      if (!usedHanzi.has(item.hanzi) && !usedMeanings.has(meaningKey)) {
        chosen.push(item);
        usedHanzi.add(item.hanzi);
        usedMeanings.add(meaningKey);
      }
    }
    return shuffle(chosen);
  }

  function renderTebakQuestion() {
    const t = state.tebak;
    const item = t.batch[t.index];
    if (!item) return;

    t.answered = false;
    t.hintLevel = 0;
    t.options = buildQuizOptions(item);

    const total = t.batch.length;
    $('tebakProgressText').textContent = 'Soal ' + (t.index + 1) + '/' + total;
    $('tebakProgressFill').style.width = Math.round(((t.index + 1) / total) * 100) + '%';

    const comboBadge = $('tebakComboBadge');
    comboBadge.textContent = 'Kombo ' + t.combo + 'x';
    comboBadge.classList.toggle('is-hot', t.combo >= 3);

    const promptBox = $('tebakPromptBox');
    if (t.subMode === 'hanzi-to-meaning') {
      promptBox.innerHTML =
        '<div class="tianzi-ge tianzi-lg"><span class="hanzi-glyph">' +
        escapeHtml(item.hanzi) +
        '</span></div>' +
        '<button type="button" class="audio-pill-btn" id="tebakPromptSpeakBtn">🔊 Dengar pelafalan <kbd>A</kbd></button>';
    } else if (t.subMode === 'hanzi-to-pinyin') {
      promptBox.innerHTML =
        '<div class="tianzi-ge tianzi-lg"><span class="hanzi-glyph">' +
        escapeHtml(item.hanzi) +
        '</span></div>' +
        '<p class="prompt-meaning-sub">Arti: <strong>' +
        escapeHtml(item.meaning) +
        '</strong> · Pilih Pinyin &amp; nada yang tepat</p>';
    } else if (t.subMode === 'meaning-to-hanzi') {
      promptBox.innerHTML =
        '<div class="prompt-meaning-card">' +
        '<p class="prompt-meaning-text">' +
        escapeHtml(item.meaning) +
        '</p>' +
        '</div>' +
        '<button type="button" class="audio-pill-btn" id="tebakPromptSpeakBtn">🔊 Dengar bunyinya <kbd>A</kbd></button>';
    } else {
      promptBox.innerHTML =
        '<button type="button" class="prompt-audio-btn-lg" id="tebakPromptSpeakBtn">' +
        '🔊 Putar suara Mandarin <kbd>A</kbd>' +
        '</button>' +
        '<p class="mode-guide" style="margin:0;">Dengarkan pelafalannya, lalu pilih karakter Hanzi yang cocok.</p>';
    }

    const speakBtn = $('tebakPromptSpeakBtn');
    if (speakBtn) {
      speakBtn.addEventListener('click', function () {
        speakChar(item.hanzi, true);
      });
    }

    $('tebakHintBtn').disabled = false;
    $('tebakHintLevel').textContent = 'Maksimal 2 petunjuk';
    $('tebakHintReveal').classList.add('is-hidden');
    $('tebakHintReveal').innerHTML = '';
    $('tebakRevealPanel').classList.add('is-hidden');
    $('tebakRevealPanel').innerHTML = '';

    const grid = $('tebakOptionsGrid');
    grid.innerHTML = t.options
      .map(function (opt, idx) {
        let contentHtml;
        if (t.subMode === 'hanzi-to-meaning') {
          contentHtml = '<span class="option-text-meaning">' + escapeHtml(opt.meaning) + '</span>';
        } else if (t.subMode === 'hanzi-to-pinyin') {
          contentHtml = '<span class="option-text-pinyin">' + escapeHtml(opt.pinyin) + '</span>';
        } else {
          contentHtml = '<span class="option-text-hanzi">' + escapeHtml(opt.hanzi) + '</span>';
        }
        return (
          '<button type="button" class="option-btn" data-opt-index="' +
          idx +
          '">' +
          '<span class="option-key">' +
          (idx + 1) +
          '</span>' +
          contentHtml +
          '</button>'
        );
      })
      .join('');

    if (t.autoSpeak && t.subMode !== 'hanzi-to-pinyin' && !AudioFX.isMuted()) {
      speakChar(item.hanzi, false);
    }
  }

  function triggerTebakHint() {
    const t = state.tebak;
    if (t.answered || t.hintLevel >= 2) return;
    const item = t.batch[t.index];
    if (!item) return;

    t.hintLevel += 1;
    const box = $('tebakHintReveal');
    box.classList.remove('is-hidden');

    let html;
    if (t.subMode === 'hanzi-to-pinyin') {
      html = '<div><strong>Radikal:</strong> ' + escapeHtml(item.radicals) + '</div>';
    } else {
      html =
        '<div><strong>Radikal &amp; nada:</strong> ' +
        escapeHtml(item.radicals) +
        ' · <span class="pinyin-badge tone-' +
        item.tone +
        '">' +
        escapeHtml(item.pinyin) +
        '</span></div>';
    }

    if (t.hintLevel >= 2) {
      html += '<div><strong>Cerita ingat:</strong> ' + escapeHtml(item.mnemonic) + '</div>';
      $('tebakHintBtn').disabled = true;
      $('tebakHintLevel').textContent = 'Semua petunjuk dibuka';
    } else {
      $('tebakHintLevel').textContent = 'Klik lagi untuk cerita ingat';
    }
    box.innerHTML = html;
  }

  function handleTebakAnswer(optIndex) {
    const t = state.tebak;
    if (t.answered) return;
    const item = t.batch[t.index];
    const chosen = t.options[optIndex];
    if (!item || !chosen) return;

    t.answered = true;
    const isCorrect =
      t.subMode === 'hanzi-to-pinyin' ? Boolean(chosen.isCorrect) : chosen.id === item.id;
    const usedHint = t.hintLevel > 0;

    if (isCorrect) {
      t.score += 1;
      t.combo += 1;
      AudioFX.playSfx(t.combo >= 3 ? 'combo' : 'correct');
    } else {
      t.combo = 0;
      t.mistakes.push(item);
      AudioFX.playSfx('wrong');
    }

    const res = Store.recordAnswer(item.id, isCorrect, usedHint, t.combo);
    t.xpEarned += res.gainedXp;

    if (!AudioFX.isMuted()) {
      speakChar(item.hanzi, false);
    }

    const buttons = $('tebakOptionsGrid').querySelectorAll('.option-btn');
    buttons.forEach(function (btn, idx) {
      btn.disabled = true;
      const opt = t.options[idx];
      const optRight =
        t.subMode === 'hanzi-to-pinyin' ? Boolean(opt.isCorrect) : opt.id === item.id;
      if (optRight) {
        btn.classList.add('is-correct');
      } else if (idx === optIndex && !isCorrect) {
        btn.classList.add('is-wrong');
      }
    });

    const comboBadge = $('tebakComboBadge');
    comboBadge.textContent = 'Kombo ' + t.combo + 'x';
    comboBadge.classList.toggle('is-hot', t.combo >= 3);

    const reveal = $('tebakRevealPanel');
    reveal.classList.remove('is-hidden', 'is-right', 'is-miss');
    reveal.classList.add(isCorrect ? 'is-right' : 'is-miss');

    const levelLabel = Store.getMasteryLabel(res.card.level);
    const isLast = t.index >= t.batch.length - 1;
    const origin = getOriginInfo(item);
    const fmt = getFormationMeta(origin.formation);

    reveal.innerHTML =
      '<div class="reveal-head">' +
      '<div>' +
      '<span class="reveal-hanzi-inline">' +
      escapeHtml(item.hanzi) +
      '</span>' +
      '<span class="pinyin-badge tone-' +
      item.tone +
      '">' +
      escapeHtml(item.pinyin) +
      '</span> ' +
      '<strong class="reveal-title">' +
      escapeHtml(item.meaning) +
      '</strong> ' +
      '<span class="tag-chip formation-chip formation-' +
      escapeHtml(origin.formation) +
      '">' +
      escapeHtml(fmt.name) +
      '</span>' +
      '</div>' +
      '<button type="button" class="audio-pill-btn" id="revealSpeakBtn">🔊 Dengar</button>' +
      '</div>' +
      '<div class="reveal-details">' +
      '<div><strong>Radikal:</strong> ' +
      escapeHtml(item.radicals) +
      '</div>' +
      '<div><strong>Filosofi bentuk:</strong> ' +
      escapeHtml(origin.philosophy) +
      '</div>' +
      '<div><strong>Cerita ingat:</strong> ' +
      escapeHtml(item.mnemonic) +
      '</div>' +
      '<div><strong>Contoh:</strong> ' +
      escapeHtml(item.example.hanzi) +
      ' (' +
      escapeHtml(item.example.pinyin) +
      ') — ' +
      escapeHtml(item.example.meaning) +
      '</div>' +
      '<div><button type="button" class="link-btn" id="tebakOriginLink">Baca sejarah lengkapnya</button></div>' +
      '</div>' +
      '<div class="reveal-footer">' +
      '<span class="mastery-tag" data-level="' +
      res.card.level +
      '">Status: ' +
      escapeHtml(levelLabel) +
      ' (+' +
      res.gainedXp +
      ' XP)</span>' +
      '<button type="button" class="btn-primary" id="tebakNextBtn">' +
      (isLast ? 'Lihat ringkasan' : 'Lanjut') +
      ' <kbd>Enter</kbd></button>' +
      '</div>';

    $('revealSpeakBtn').addEventListener('click', function () {
      speakChar(item.hanzi, true);
    });
    $('tebakOriginLink').addEventListener('click', function () {
      openDetailModal(item.id);
    });
    $('tebakNextBtn').addEventListener('click', advanceTebak);

    updateHeaderMetrics();
    renderDeckPills();
  }

  function advanceTebak() {
    const t = state.tebak;
    if (!t.answered) return;
    if (t.index < t.batch.length - 1) {
      t.index += 1;
      renderTebakQuestion();
    } else {
      showTebakSummary();
    }
  }

  function showTebakSummary() {
    const t = state.tebak;
    $('tebakActiveCard').classList.add('is-hidden');
    $('tebakSummaryCard').classList.remove('is-hidden');

    const total = t.batch.length;
    const acc = total > 0 ? Math.round((t.score / total) * 100) : 0;

    $('summaryScoreValue').textContent = t.score + '/' + total;
    $('summaryAccuracyValue').textContent = acc + '%';
    $('summaryXpValue').textContent = '+' + t.xpEarned + ' XP';

    const mistakesBox = $('summaryMistakesList');
    if (t.mistakes.length === 0) {
      mistakesBox.innerHTML =
        '<p style="text-align:center;color:var(--accent-jade);font-weight:700;">Sempurna! Tidak ada salah tebak di ronde ini.</p>';
      $('summaryRetryMistakesBtn').classList.add('is-hidden');
    } else {
      mistakesBox.innerHTML =
        '<p class="detail-label" style="margin-bottom:0.5rem;">Perlu diulang (' +
        t.mistakes.length +
        '):</p>' +
        t.mistakes
          .map(function (m) {
            return (
              '<div class="mistake-row">' +
              '<div><span class="mistake-hanzi">' +
              escapeHtml(m.hanzi) +
              '</span> <span class="pinyin-badge tone-' +
              m.tone +
              '">' +
              escapeHtml(m.pinyin) +
              '</span></div>' +
              '<div><strong>' +
              escapeHtml(m.meaning) +
              '</strong></div>' +
              '</div>'
            );
          })
          .join('');
      $('summaryRetryMistakesBtn').classList.remove('is-hidden');
    }

    AudioFX.playSfx('win');
  }

  // ==================== MODE 2: COCOKKAN (MATCH BOARD) ====================
  function stopMatchTimer() {
    if (state.match.timerId) {
      clearInterval(state.match.timerId);
      state.match.timerId = null;
    }
  }

  function startMatchRound() {
    stopMatchTimer();
    const m = state.match;
    let pool = getFilteredPool();
    if (pool.length < 2) {
      pool = Store.getAllCharacters();
    }

    const batch = Store.pickAdaptiveBatch(pool, 6);
    const tiles = [];
    batch.forEach(function (item) {
      tiles.push({ kind: 'hanzi', item: item });
      tiles.push({ kind: 'meaning', item: item });
    });

    m.tiles = shuffle(tiles);
    m.selectedTileIndex = null;
    m.matchedIds = new Set();
    m.mistakes = 0;
    m.combo = 0;
    m.bestCombo = 0;
    m.seconds = 0;
    m.locked = false;

    $('matchSummary').classList.add('is-hidden');
    $('matchBoard').classList.remove('is-hidden');
    updateMatchHud();
    renderMatchBoard();

    m.timerId = setInterval(function () {
      m.seconds += 1;
      $('matchTimer').textContent = formatSeconds(m.seconds);
    }, 1000);
  }

  function updateMatchHud() {
    const m = state.match;
    const totalPairs = Math.floor(m.tiles.length / 2);
    $('matchTimer').textContent = formatSeconds(m.seconds);
    $('matchPairsLeft').textContent = String(totalPairs - m.matchedIds.size);
    $('matchCombo').textContent = m.combo + 'x';
  }

  function renderMatchBoard() {
    const m = state.match;
    const board = $('matchBoard');
    board.innerHTML = m.tiles
      .map(function (tile, idx) {
        const isMatched = m.matchedIds.has(tile.item.id);
        const isSelected = m.selectedTileIndex === idx;
        const cls = ['match-tile'];
        if (isMatched) cls.push('is-matched');
        if (isSelected) cls.push('is-selected');

        let inner = '';
        if (tile.kind === 'hanzi') {
          inner =
            '<span class="match-tile-hanzi">' +
            escapeHtml(tile.item.hanzi) +
            '</span>' +
            (m.showPinyin
              ? '<span class="match-tile-pinyin tone-' +
                tile.item.tone +
                '">' +
                escapeHtml(tile.item.pinyin) +
                '</span>'
              : '');
        } else {
          inner = '<span class="match-tile-meaning">' + escapeHtml(tile.item.meaning) + '</span>';
        }

        return (
          '<button type="button" class="' +
          cls.join(' ') +
          '" data-tile-index="' +
          idx +
          '"' +
          (isMatched ? ' disabled' : '') +
          '>' +
          inner +
          '</button>'
        );
      })
      .join('');
  }

  function handleMatchTileClick(idx) {
    const m = state.match;
    if (m.locked) return;
    const tile = m.tiles[idx];
    if (!tile || m.matchedIds.has(tile.item.id)) return;

    if (m.selectedTileIndex === null) {
      m.selectedTileIndex = idx;
      if (tile.kind === 'hanzi' && !AudioFX.isMuted()) {
        speakChar(tile.item.hanzi, false);
      }
      renderMatchBoard();
      return;
    }

    if (m.selectedTileIndex === idx) {
      m.selectedTileIndex = null;
      renderMatchBoard();
      return;
    }

    const first = m.tiles[m.selectedTileIndex];
    if (first.kind === tile.kind) {
      m.selectedTileIndex = idx;
      if (tile.kind === 'hanzi' && !AudioFX.isMuted()) {
        speakChar(tile.item.hanzi, false);
      }
      renderMatchBoard();
      return;
    }

    // Evaluate pair
    if (first.item.id === tile.item.id) {
      m.matchedIds.add(tile.item.id);
      m.selectedTileIndex = null;
      m.combo += 1;
      if (m.combo > m.bestCombo) m.bestCombo = m.combo;
      Store.recordAnswer(tile.item.id, true, false, m.combo);
      AudioFX.playSfx(m.combo >= 3 ? 'combo' : 'correct');
      if (!AudioFX.isMuted()) speakChar(tile.item.hanzi, false);

      updateMatchHud();
      renderMatchBoard();
      updateHeaderMetrics();
      renderDeckPills();

      if (m.matchedIds.size >= Math.floor(m.tiles.length / 2)) {
        finishMatchRound();
      }
    } else {
      m.locked = true;
      m.mistakes += 1;
      m.combo = 0;
      const hanziItem = first.kind === 'hanzi' ? first.item : tile.item;
      Store.recordAnswer(hanziItem.id, false, false, 0);
      AudioFX.playSfx('wrong');
      updateMatchHud();
      updateHeaderMetrics();
      renderDeckPills();

      const firstBtn = $('matchBoard').querySelector('[data-tile-index="' + m.selectedTileIndex + '"]');
      const secondBtn = $('matchBoard').querySelector('[data-tile-index="' + idx + '"]');
      if (firstBtn) firstBtn.classList.add('is-wrong');
      if (secondBtn) secondBtn.classList.add('is-wrong');

      setTimeout(function () {
        m.selectedTileIndex = null;
        m.locked = false;
        renderMatchBoard();
      }, 420);
    }
  }

  function finishMatchRound() {
    stopMatchTimer();
    const m = state.match;
    AudioFX.playSfx('win');
    $('matchBoard').classList.add('is-hidden');
    $('matchSummary').classList.remove('is-hidden');
    $('matchSummaryTime').textContent = formatSeconds(m.seconds);
    $('matchSummaryMistakes').textContent = String(m.mistakes);
    $('matchSummaryCombo').textContent = m.bestCombo + 'x';
  }

  // ==================== MODE 3: RAKIT (RADICAL ASSEMBLY) ====================
  function getCompoundCharacters(pool) {
    return pool.filter(function (c) {
      return Array.isArray(c.parts) && c.parts.length === 2;
    });
  }

  function startRakitSession() {
    const r = state.rakit;
    const filteredCompounds = getCompoundCharacters(getFilteredPool());
    const allCompounds = getCompoundCharacters(Store.getAllCharacters());
    const notice = $('rakitFallbackNotice');

    if (filteredCompounds.length < 3 && state.deckFilter !== 'all') {
      r.pool = Store.pickAdaptiveBatch(allCompounds, allCompounds.length);
      notice.textContent =
        'Topik ini memiliki sedikit aksara rakitan, jadi tantangan diambil dari seluruh aksara rakitan (' +
        allCompounds.length +
        ' huruf).';
      notice.classList.remove('is-hidden');
    } else {
      r.pool = Store.pickAdaptiveBatch(
        filteredCompounds.length ? filteredCompounds : allCompounds,
        filteredCompounds.length || allCompounds.length
      );
      notice.classList.add('is-hidden');
    }

    r.index = 0;
    loadRakitChallenge();
  }

  function buildRakitTilePool(target, allCompounds) {
    const targetParts = target.parts.slice();
    const targetChars = new Set(
      targetParts.map(function (p) {
        return p.char;
      })
    );

    const distractorMap = new Map();
    shuffle(allCompounds).forEach(function (c) {
      c.parts.forEach(function (p) {
        if (!targetChars.has(p.char) && !distractorMap.has(p.char)) {
          distractorMap.set(p.char, { char: p.char, label: p.label });
        }
      });
    });

    const distractors = Array.from(distractorMap.values()).slice(0, 6);
    const pool = targetParts
      .map(function (p) {
        return { char: p.char, label: p.label };
      })
      .concat(distractors);

    return shuffle(pool);
  }

  function loadRakitChallenge() {
    const r = state.rakit;
    if (!r.pool.length) return;
    if (r.index >= r.pool.length) {
      r.pool = Store.pickAdaptiveBatch(r.pool, r.pool.length);
      r.index = 0;
    }

    const target = r.pool[r.index];
    const allCompounds = getCompoundCharacters(Store.getAllCharacters());

    r.target = target;
    r.tiles = buildRakitTilePool(target, allCompounds);
    r.slots = [null, null];
    r.solved = false;
    r.hadWrongAttempt = false;
    r.hintShown = false;

    $('rakitProgressText').textContent = 'Tantangan ' + (r.index + 1) + ' / ' + r.pool.length;
    $('rakitTargetMeaning').textContent = target.meaning;

    const pyBadge = $('rakitTargetPinyin');
    pyBadge.textContent = target.pinyin;
    pyBadge.className = 'pinyin-badge tone-' + target.tone;

    const resultBox = $('rakitResultBox');
    resultBox.classList.remove('is-solved');
    resultBox.innerHTML = '<span class="hanzi-glyph">?</span>';

    $('rakitFeedback').classList.add('is-hidden');
    $('rakitFeedback').innerHTML = '';
    $('rakitNextBtn').classList.add('is-hidden');
    $('rakitHintBtn').disabled = false;
    $('rakitRevealAnswerBtn').disabled = false;

    renderRakitSlots();
    renderRakitPool();
  }

  function renderRakitSlots() {
    const r = state.rakit;
    [0, 1].forEach(function (slotIdx) {
      const el = $('rakitSlot' + slotIdx);
      const tileIdx = r.slots[slotIdx];
      el.classList.remove('is-filled', 'is-wrong', 'is-solved');

      if (tileIdx === null) {
        el.innerHTML = '<span class="slot-placeholder">Bagian ' + (slotIdx + 1) + '</span>';
      } else {
        const tile = r.tiles[tileIdx];
        el.classList.add('is-filled');
        if (r.solved) el.classList.add('is-solved');
        el.innerHTML =
          '<span class="slot-char">' +
          escapeHtml(tile.char) +
          '</span>' +
          '<span class="slot-label">' +
          escapeHtml(tile.label) +
          '</span>';
      }
    });
  }

  function renderRakitPool() {
    const r = state.rakit;
    const pickedSet = new Set(
      r.slots.filter(function (v) {
        return v !== null;
      })
    );

    $('rakitTilePool').innerHTML = r.tiles
      .map(function (tile, idx) {
        const picked = pickedSet.has(idx);
        return (
          '<button type="button" class="radical-tile' +
          (picked ? ' is-picked' : '') +
          '" data-rakit-tile="' +
          idx +
          '"' +
          (picked || r.solved ? ' disabled' : '') +
          '>' +
          '<span class="radical-tile-char">' +
          escapeHtml(tile.char) +
          '</span>' +
          '<span class="radical-tile-lbl">' +
          escapeHtml(tile.label) +
          '</span>' +
          '</button>'
        );
      })
      .join('');
  }

  function handleRakitTileClick(tileIdx) {
    const r = state.rakit;
    if (r.solved) return;
    if (r.slots[0] === tileIdx || r.slots[1] === tileIdx) return;

    if (r.slots[0] === null) {
      r.slots[0] = tileIdx;
    } else if (r.slots[1] === null) {
      r.slots[1] = tileIdx;
    } else {
      return;
    }

    renderRakitSlots();
    renderRakitPool();

    if (r.slots[0] !== null && r.slots[1] !== null) {
      evaluateRakitAssembly();
    }
  }

  function handleRakitSlotClick(slotIdx) {
    const r = state.rakit;
    if (r.solved || r.slots[slotIdx] === null) return;
    r.slots[slotIdx] = null;
    renderRakitSlots();
    renderRakitPool();
  }

  function evaluateRakitAssembly() {
    const r = state.rakit;
    const chosenPair = [r.tiles[r.slots[0]].char, r.tiles[r.slots[1]].char].sort();
    const expectedPair = [r.target.parts[0].char, r.target.parts[1].char].sort();

    if (chosenPair[0] === expectedPair[0] && chosenPair[1] === expectedPair[1]) {
      completeRakitSuccess(false);
    } else {
      AudioFX.playSfx('wrong');
      if (!r.hadWrongAttempt) {
        r.hadWrongAttempt = true;
        Store.recordAnswer(r.target.id, false, false, 0);
        updateHeaderMetrics();
        renderDeckPills();
      }
      $('rakitSlot0').classList.add('is-wrong');
      $('rakitSlot1').classList.add('is-wrong');

      setTimeout(function () {
        r.slots = [null, null];
        renderRakitSlots();
        renderRakitPool();
      }, 520);
    }
  }

  function completeRakitSuccess(revealedByHelp) {
    const r = state.rakit;
    r.solved = true;

    const resultBox = $('rakitResultBox');
    resultBox.classList.add('is-solved');
    resultBox.innerHTML = '<span class="hanzi-glyph">' + escapeHtml(r.target.hanzi) + '</span>';

    renderRakitSlots();
    renderRakitPool();

    if (!revealedByHelp) {
      Store.recordAnswer(r.target.id, true, r.hintShown, 1);
      AudioFX.playSfx('merge');
    }
    if (!AudioFX.isMuted()) {
      speakChar(r.target.hanzi, false);
    }

    const fb = $('rakitFeedback');
    const origin = getOriginInfo(r.target);
    fb.classList.remove('is-hidden', 'is-miss');
    fb.classList.add('is-right');
    fb.innerHTML =
      '<div class="reveal-details">' +
      '<div><strong>Terbentuk:</strong> <span class="reveal-hanzi-inline">' +
      escapeHtml(r.target.hanzi) +
      '</span> (' +
      escapeHtml(r.target.radicals) +
      ')</div>' +
      '<div><strong>Filosofi bentuk:</strong> ' +
      escapeHtml(origin.philosophy) +
      '</div>' +
      '<div><strong>Cerita ingat:</strong> ' +
      escapeHtml(r.target.mnemonic) +
      '</div>' +
      '<div><strong>Contoh:</strong> ' +
      escapeHtml(r.target.example.hanzi) +
      ' (' +
      escapeHtml(r.target.example.pinyin) +
      ') — ' +
      escapeHtml(r.target.example.meaning) +
      '</div>' +
      '<div><button type="button" class="link-btn" id="rakitOriginLink">Baca sejarah lengkapnya</button></div>' +
      '</div>';

    $('rakitOriginLink').addEventListener('click', function () {
      openDetailModal(r.target.id);
    });

    $('rakitNextBtn').classList.remove('is-hidden');
    $('rakitHintBtn').disabled = true;
    $('rakitRevealAnswerBtn').disabled = true;

    updateHeaderMetrics();
    renderDeckPills();
  }

  function showRakitHint() {
    const r = state.rakit;
    if (r.solved || !r.target) return;
    r.hintShown = true;
    const fb = $('rakitFeedback');
    fb.classList.remove('is-hidden', 'is-right', 'is-miss');
    fb.innerHTML =
      '<div><strong>Petunjuk cerita:</strong> ' + escapeHtml(r.target.mnemonic) + '</div>';
  }

  function revealRakitAnswer() {
    const r = state.rakit;
    if (r.solved || !r.target) return;
    const p0 = r.target.parts[0].char;
    const p1 = r.target.parts[1].char;

    const idx0 = r.tiles.findIndex(function (t) {
      return t.char === p0;
    });
    const idx1 = r.tiles.findIndex(function (t, i) {
      return t.char === p1 && i !== idx0;
    });

    if (idx0 !== -1 && idx1 !== -1) {
      r.slots = [idx0, idx1];
    }
    completeRakitSuccess(true);
  }

  // ==================== MODE 4: KARTU & TULIS (FLASHCARD + TRACE) ====================
  let traceCtx = null;
  let isDrawing = false;
  let lastPoint = null;
  let traceStrokes = [];
  let currentStroke = [];

  function initKartuDeck(doShuffle) {
    const k = state.kartu;
    let pool = getFilteredPool();
    if (pool.length === 0) pool = Store.getAllCharacters();

    k.deck = doShuffle ? shuffle(pool) : pool.slice();
    if (k.index >= k.deck.length || doShuffle) {
      k.index = 0;
    }
    k.flipped = false;
    clearTraceCanvas();
    renderFlashcard();
  }

  function renderFlashcard() {
    const k = state.kartu;
    const item = k.deck[k.index];
    if (!item) return;

    const prog = Store.getCardProgress(item.id);
    $('fcCounterText').textContent = 'Kartu ' + (k.index + 1) + ' / ' + k.deck.length;
    const tag = $('fcMasteryBadge');
    tag.textContent = Store.getMasteryLabel(prog.level);
    tag.setAttribute('data-level', String(prog.level));

    $('flashcardContainer').classList.toggle('is-flipped', k.flipped);
    $('fcFrontHanzi').textContent = item.hanzi;

    const frontPy = $('fcFrontPinyin');
    frontPy.textContent = item.pinyin;
    frontPy.className = 'pinyin-badge tone-' + item.tone;
    frontPy.classList.toggle('is-hidden', !k.showPinyin);

    $('fcBackMeaning').textContent = item.meaning;
    const origin = getOriginInfo(item);
    const fmt = getFormationMeta(origin.formation);
    const fcForm = $('fcBackFormation');
    fcForm.textContent = fmt.hanzi + ' · ' + fmt.name;
    fcForm.className = 'tag-chip formation-chip formation-' + origin.formation;

    const backPy = $('fcBackPinyin');
    backPy.textContent = item.pinyin;
    backPy.className = 'pinyin-badge tone-' + item.tone;

    $('fcBackRadicals').textContent = item.radicals;
    $('fcBackPhilosophy').textContent = origin.philosophy;
    $('fcBackMnemonic').textContent = item.mnemonic;
    $('fcBackExample').textContent =
      'Contoh: ' + item.example.hanzi + ' (' + item.example.pinyin + ') — ' + item.example.meaning;

    redrawTraceCanvas();
  }

  function flipFlashcard() {
    state.kartu.flipped = !state.kartu.flipped;
    $('flashcardContainer').classList.toggle('is-flipped', state.kartu.flipped);
    AudioFX.playSfx('flip');
  }

  function stepFlashcard(delta) {
    const k = state.kartu;
    if (!k.deck.length) return;
    k.index = (k.index + delta + k.deck.length) % k.deck.length;
    k.flipped = false;
    clearTraceCanvas();
    renderFlashcard();
  }

  function rateFlashcard(rating) {
    const k = state.kartu;
    const item = k.deck[k.index];
    if (!item) return;
    Store.setSelfRating(item.id, rating);
    AudioFX.playSfx(rating === 'forgot' ? 'wrong' : 'correct');
    updateHeaderMetrics();
    renderDeckPills();
    stepFlashcard(1);
  }

  function resizeTraceCanvas() {
    const canvas = $('traceCanvas');
    if (!canvas || !canvas.parentElement) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    traceCtx = canvas.getContext('2d');
    if (traceCtx) {
      traceCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    redrawTraceCanvas();
  }

  function clearTraceCanvas() {
    traceStrokes = [];
    currentStroke = [];
    redrawTraceCanvas();
  }

  function undoTraceStroke() {
    if (traceStrokes.length === 0) return;
    traceStrokes.pop();
    redrawTraceCanvas();
  }

  function practiceCharInKartu(charId) {
    closeDetailModal();
    let pool = getFilteredPool();
    let idx = pool.findIndex(function (c) {
      return c.id === charId;
    });
    if (idx === -1) {
      state.deckFilter = 'all';
      renderDeckPills();
      pool = Store.getAllCharacters();
      idx = pool.findIndex(function (c) {
        return c.id === charId;
      });
    }
    if (idx === -1) return;

    state.kartu.deck = pool.slice();
    state.kartu.index = idx;
    state.kartu.flipped = false;
    clearTraceCanvas();
    switchMode('kartu');
  }

  function redrawTraceCanvas() {
    const canvas = $('traceCanvas');
    if (!canvas) return;
    if (!traceCtx) {
      resizeTraceCanvas();
      if (!traceCtx) return;
    }

    const rect = canvas.getBoundingClientRect();
    const w = rect.width || 300;
    const h = rect.height || 300;
    traceCtx.clearRect(0, 0, w, h);

    // Draw ghost character
    const item = state.kartu.deck[state.kartu.index];
    if (state.kartu.showGhost && item) {
      traceCtx.save();
      traceCtx.fillStyle = 'rgba(19, 34, 50, 0.13)';
      traceCtx.font = '700 ' + Math.round(w * 0.68) + 'px "Noto Serif SC", "STKaiti", serif';
      traceCtx.textAlign = 'center';
      traceCtx.textBaseline = 'middle';
      traceCtx.fillText(item.hanzi, w / 2, h / 2 + w * 0.03);
      traceCtx.restore();
    }

    // Draw user strokes
    traceCtx.save();
    traceCtx.strokeStyle = '#132232';
    traceCtx.lineWidth = Math.max(8, w * 0.038);
    traceCtx.lineCap = 'round';
    traceCtx.lineJoin = 'round';

    const allStrokes = currentStroke.length ? traceStrokes.concat([currentStroke]) : traceStrokes;
    allStrokes.forEach(function (stroke) {
      if (stroke.length === 0) return;
      traceCtx.beginPath();
      traceCtx.moveTo(stroke[0].x, stroke[0].y);
      if (stroke.length === 1) {
        traceCtx.lineTo(stroke[0].x + 0.1, stroke[0].y + 0.1);
      } else {
        for (let i = 1; i < stroke.length; i++) {
          traceCtx.lineTo(stroke[i].x, stroke[i].y);
        }
      }
      traceCtx.stroke();
    });
    traceCtx.restore();
  }

  function initTraceCanvasEvents() {
    const canvas = $('traceCanvas');
    if (!canvas) return;

    function getPoint(e) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    }

    canvas.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      if (!traceCtx) resizeTraceCanvas();
      canvas.setPointerCapture(e.pointerId);
      isDrawing = true;
      lastPoint = getPoint(e);
      currentStroke = [lastPoint];
      redrawTraceCanvas();
    });

    canvas.addEventListener('pointermove', function (e) {
      if (!isDrawing) return;
      const pt = getPoint(e);
      currentStroke.push(pt);
      lastPoint = pt;
      redrawTraceCanvas();
    });

    function finishStroke() {
      if (!isDrawing) return;
      isDrawing = false;
      if (currentStroke.length > 0) {
        traceStrokes.push(currentStroke);
        currentStroke = [];
      }
      lastPoint = null;
    }

    canvas.addEventListener('pointerup', finishStroke);
    canvas.addEventListener('pointercancel', finishStroke);
  }

  // ==================== MODE 5: PERCAKAPAN HARIAN ====================
  function getCharLookupMap() {
    const map = new Map();
    Store.getAllCharacters().forEach(function (item) {
      if (item.hanzi && !map.has(item.hanzi)) {
        map.set(item.hanzi, item);
      }
    });
    return map;
  }

  function renderInteractiveHanzi(text) {
    const charMap = getCharLookupMap();
    return Array.from(String(text || ''))
      .map(function (ch) {
        const match = charMap.get(ch);
        if (match) {
          return (
            '<button type="button" class="inline-hanzi-btn" data-char-id="' +
            escapeHtml(match.id) +
            '" title="' +
            escapeHtml(match.pinyin + ' — ' + match.meaning + ' (klik untuk detail)') +
            '">' +
            escapeHtml(ch) +
            '</button>'
          );
        }
        return escapeHtml(ch);
      })
      .join('');
  }

  function stripPunctuation(str) {
    return String(str || '').replace(/[，。？！、：；,.?!:\s]/g, '');
  }

  function getActiveScenario() {
    return CONVERSATIONS.find(function (s) {
      return s.id === state.conv.activeScenarioId;
    }) || null;
  }

  function clearConvPendingAdvance() {
    if (state.conv.advanceTimerId) {
      clearTimeout(state.conv.advanceTimerId);
      state.conv.advanceTimerId = null;
    }
  }

  function renderConvPicker() {
    clearConvPendingAdvance();
    state.conv.activeScenarioId = null;
    $('convScenarioPicker').classList.remove('is-hidden');
    $('convChatRoom').classList.add('is-hidden');

    const completedIds = Store.getCompletedDialogs();
    $('convCompletedSummary').textContent =
      completedIds.length + ' / ' + CONVERSATIONS.length + ' skenario selesai';

    $('convScenarioGrid').innerHTML = CONVERSATIONS.map(function (sc) {
      const done = completedIds.indexOf(sc.id) !== -1;
      return (
        '<button type="button" class="scenario-card" data-scenario-id="' +
        escapeHtml(sc.id) +
        '">' +
        '<div class="scenario-card-top">' +
        '<div class="scenario-partner">' +
        '<span class="partner-seal" aria-hidden="true">' +
        escapeHtml(sc.partnerSeal) +
        '</span>' +
        '<div>' +
        '<h3 class="scenario-title">' +
        escapeHtml(sc.title) +
        '</h3>' +
        '<span class="scenario-hanzi-sub">' +
        escapeHtml(sc.titleHanzi + ' · ' + sc.partnerName) +
        '</span>' +
        '</div>' +
        '</div>' +
        '<div class="scenario-badges">' +
        '<span class="tag-chip">' +
        escapeHtml(sc.level) +
        '</span>' +
        (done ? '<span class="completed-badge">Selesai ✓</span>' : '') +
        '</div>' +
        '</div>' +
        '<p class="scenario-desc">' +
        escapeHtml(sc.setting) +
        '</p>' +
        '<div class="scenario-meta">' +
        '<span>Lawan bicara: ' +
        escapeHtml(sc.partnerRole) +
        '</span>' +
        '<span>' +
        sc.turns.length +
        ' giliran dialog</span>' +
        '</div>' +
        '</button>'
      );
    }).join('');

    renderGrammarGrid();
  }

  function renderGrammarGrid() {
    const grid = $('convGrammarGrid');
    if (!grid) return;
    grid.innerHTML = GRAMMAR.map(function (g) {
      return (
        '<article class="grammar-card">' +
        '<div class="grammar-card-top">' +
        '<span class="grammar-pattern-badge">' +
        escapeHtml(g.pattern) +
        '</span>' +
        '<span class="tag-chip">' +
        escapeHtml(g.level) +
        '</span>' +
        '</div>' +
        '<h4 class="grammar-title">' +
        escapeHtml(g.title) +
        '</h4>' +
        '<p class="grammar-desc">' +
        escapeHtml(g.explanation) +
        '</p>' +
        '<div class="grammar-example-box">' +
        '<div>' +
        '<div class="grammar-example-hanzi">' +
        renderInteractiveHanzi(g.example.hanzi) +
        '</div>' +
        '<div class="grammar-example-sub">' +
        escapeHtml(g.example.pinyin + ' · ' + g.example.meaning) +
        '</div>' +
        '</div>' +
        '<button type="button" class="mini-audio-btn grammar-speak-btn" data-hanzi="' +
        escapeHtml(g.example.hanzi) +
        '" aria-label="Dengar contoh kalimat">🔊</button>' +
        '</div>' +
        '</article>'
      );
    }).join('');
  }

  function prepareConvTurnState(turn) {
    const c = state.conv;
    c.currentOptions = shuffle(turn.options);
    const tokens = (turn.builderTokens || []).concat(turn.builderDistractors || []);
    c.builderBank = shuffle(tokens).map(function (tok) {
      return { text: tok, used: false };
    });
    c.builderSelected = [];
  }

  function setConvFeedback(message, kind) {
    const el = $('convFeedbackBanner');
    if (!message) {
      el.classList.add('is-hidden');
      el.textContent = '';
      return;
    }
    el.className = 'conv-feedback ' + (kind || 'is-info');
    el.textContent = message;
  }

  function startConversation(scenarioId, opts) {
    const sc = CONVERSATIONS.find(function (s) {
      return s.id === scenarioId;
    });
    if (!sc) return;

    clearConvPendingAdvance();
    const c = state.conv;
    c.activeScenarioId = sc.id;
    c.turnIndex = 0;
    c.finished = false;
    c.mistakes = 0;
    c.recognizing = false;

    if (opts && typeof opts.showPinyin === 'boolean') {
      c.showPinyin = opts.showPinyin;
      $('convPinyinToggle').checked = c.showPinyin;
    }

    const firstTurn = sc.turns[0];
    c.messages = [
      {
        sender: 'npc',
        hanzi: firstTurn.npc.hanzi,
        pinyin: firstTurn.npc.pinyin,
        meaning: firstTurn.npc.meaning
      }
    ];
    prepareConvTurnState(firstTurn);

    $('convScenarioPicker').classList.add('is-hidden');
    $('convChatRoom').classList.remove('is-hidden');
    setConvFeedback('', '');

    renderConvRoom();

    if (c.autoSpeak && !AudioFX.isMuted()) {
      speakChar(firstTurn.npc.hanzi, false);
    }
  }

  function renderConvRoom() {
    const sc = getActiveScenario();
    if (!sc) {
      renderConvPicker();
      return;
    }

    const c = state.conv;
    $('convActiveTitle').textContent = sc.title + ' (' + sc.titleHanzi + ')';
    $('convSettingBanner').textContent = sc.setting;

    const totalTurns = sc.turns.length;
    const shownTurn = c.finished ? totalTurns : Math.min(totalTurns, c.turnIndex + 1);
    $('convTurnProgress').textContent = 'Giliran ' + shownTurn + ' / ' + totalTurns;
    $('convTurnFill').style.width = Math.round((shownTurn / totalTurns) * 100) + '%';

    document.querySelectorAll('#convReplyModeToggle .seg-btn').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.dataset.replyMode === c.replyMode);
    });

    const thread = $('convMessages');
    thread.innerHTML = c.messages
      .map(function (msg, idx) {
        const isNpc = msg.sender === 'npc';
        const rowClass = isNpc ? 'chat-row is-npc' : 'chat-row is-user';
        const avatarHtml = isNpc
          ? '<span class="partner-seal partner-seal-sm" aria-hidden="true">' +
            escapeHtml(sc.partnerSeal) +
            '</span>'
          : '';
        const speaker = isNpc ? sc.partnerName : 'Kamu';

        const pinyinHtml = c.showPinyin
          ? '<div class="chat-pinyin-line">' + escapeHtml(msg.pinyin) + '</div>'
          : '';
        const meaningHtml = c.showMeaning
          ? '<div class="chat-meaning-line">' + escapeHtml(msg.meaning) + '</div>'
          : '';
        const micHtml =
          !isNpc && SpeechRec
            ? '<button type="button" class="mini-audio-btn conv-mic-btn" data-msg-index="' +
              idx +
              '">🎙️ Ucapkan</button>'
            : '';

        return (
          '<div class="' +
          rowClass +
          '">' +
          avatarHtml +
          '<div class="chat-bubble">' +
          '<span class="chat-speaker-label">' +
          escapeHtml(speaker) +
          '</span>' +
          '<div class="chat-hanzi-line">' +
          renderInteractiveHanzi(msg.hanzi) +
          '</div>' +
          pinyinHtml +
          meaningHtml +
          '<div class="chat-bubble-actions">' +
          '<button type="button" class="mini-audio-btn conv-speak-btn" data-msg-index="' +
          idx +
          '" data-rate="0.85">🔊 Dengar</button>' +
          '<button type="button" class="mini-audio-btn conv-speak-btn" data-msg-index="' +
          idx +
          '" data-rate="0.65" title="Putar pelan untuk dengar nada">🐢 Pelan</button>' +
          micHtml +
          '</div>' +
          '</div>' +
          '</div>'
        );
      })
      .join('');

    thread.scrollTop = thread.scrollHeight;

    if (c.finished) {
      $('convComposer').classList.add('is-hidden');
      $('convCompleteCard').classList.remove('is-hidden');
      return;
    }

    $('convComposer').classList.remove('is-hidden');
    $('convCompleteCard').classList.add('is-hidden');

    const turn = sc.turns[c.turnIndex];
    $('convGoalText').textContent = turn.goal;

    if (c.replyMode === 'choice') {
      $('convOptionsContainer').classList.remove('is-hidden');
      $('convBuilderContainer').classList.add('is-hidden');
      renderConvOptions();
    } else {
      $('convOptionsContainer').classList.add('is-hidden');
      $('convBuilderContainer').classList.remove('is-hidden');
      renderConvBuilder();
    }
  }

  function renderConvOptions() {
    const c = state.conv;
    $('convOptionsContainer').innerHTML = c.currentOptions
      .map(function (opt, idx) {
        const subParts = [];
        if (c.showPinyin) subParts.push(opt.pinyin);
        if (c.showMeaning) subParts.push(opt.meaning);
        const subHtml = subParts.length
          ? '<span class="conv-option-sub">' + escapeHtml(subParts.join(' · ')) + '</span>'
          : '';

        return (
          '<button type="button" class="conv-option-btn" data-conv-opt="' +
          idx +
          '">' +
          '<span class="option-key">' +
          (idx + 1) +
          '</span>' +
          '<div class="conv-option-body">' +
          '<span class="conv-option-hanzi">' +
          escapeHtml(opt.hanzi) +
          '</span>' +
          subHtml +
          '</div>' +
          '</button>'
        );
      })
      .join('');
  }

  function renderConvBuilder() {
    const c = state.conv;
    const slotsEl = $('convBuilderSlots');

    if (c.builderSelected.length === 0) {
      slotsEl.innerHTML =
        '<span class="builder-placeholder">Klik keping kata di bawah sesuai urutan kalimat Mandarin...</span>';
    } else {
      slotsEl.innerHTML = c.builderSelected
        .map(function (bankIdx, slotPos) {
          return (
            '<button type="button" class="builder-chip is-selected" data-builder-slot="' +
            slotPos +
            '">' +
            escapeHtml(c.builderBank[bankIdx].text) +
            '</button>'
          );
        })
        .join('');
    }

    $('convBuilderBank').innerHTML = c.builderBank
      .map(function (tok, bankIdx) {
        return (
          '<button type="button" class="builder-chip' +
          (tok.used ? ' is-used' : '') +
          '" data-builder-bank="' +
          bankIdx +
          '"' +
          (tok.used ? ' disabled' : '') +
          '>' +
          escapeHtml(tok.text) +
          '</button>'
        );
      })
      .join('');
  }

  function acceptConvReply(replyOption) {
    const sc = getActiveScenario();
    const c = state.conv;
    if (!sc || c.finished) return;

    setConvFeedback('', '');
    c.messages.push({
      sender: 'user',
      hanzi: replyOption.hanzi,
      pinyin: replyOption.pinyin,
      meaning: replyOption.meaning
    });

    AudioFX.playSfx('correct');
    if (c.autoSpeak && !AudioFX.isMuted()) {
      speakChar(replyOption.hanzi, false);
    }

    if (c.turnIndex < sc.turns.length - 1) {
      c.turnIndex += 1;
      const nextTurn = sc.turns[c.turnIndex];
      prepareConvTurnState(nextTurn);
      renderConvRoom();

      c.advanceTimerId = setTimeout(function () {
        c.advanceTimerId = null;
        if (state.conv.activeScenarioId !== sc.id) return;
        c.messages.push({
          sender: 'npc',
          hanzi: nextTurn.npc.hanzi,
          pinyin: nextTurn.npc.pinyin,
          meaning: nextTurn.npc.meaning
        });
        renderConvRoom();
        if (c.autoSpeak && !AudioFX.isMuted()) {
          speakChar(nextTurn.npc.hanzi, false);
        }
      }, 480);
    } else {
      c.finished = true;
      renderConvRoom();

      c.advanceTimerId = setTimeout(function () {
        c.advanceTimerId = null;
        if (state.conv.activeScenarioId !== sc.id) return;
        c.messages.push({
          sender: 'npc',
          hanzi: sc.closing.hanzi,
          pinyin: sc.closing.pinyin,
          meaning: sc.closing.meaning
        });
        finishConversation(sc);
      }, 480);
    }
  }

  function handleConvOptionSelect(optIdx) {
    const c = state.conv;
    if (c.finished || c.advanceTimerId) return;
    const opt = c.currentOptions[optIdx];
    if (!opt) return;

    if (opt.correct) {
      acceptConvReply(opt);
    } else {
      c.mistakes += 1;
      AudioFX.playSfx('wrong');
      setConvFeedback(opt.feedback, 'is-error');
      const btn = $('convOptionsContainer').querySelector('[data-conv-opt="' + optIdx + '"]');
      if (btn) {
        btn.classList.add('is-wrong');
        btn.disabled = true;
      }
    }
  }

  function handleBuilderBankClick(bankIdx) {
    const c = state.conv;
    if (c.finished || c.advanceTimerId) return;
    const item = c.builderBank[bankIdx];
    if (!item || item.used) return;
    item.used = true;
    c.builderSelected.push(bankIdx);
    setConvFeedback('', '');
    renderConvBuilder();
  }

  function handleBuilderSlotClick(slotPos) {
    const c = state.conv;
    if (c.finished || c.advanceTimerId) return;
    const bankIdx = c.builderSelected[slotPos];
    if (typeof bankIdx !== 'number') return;
    if (c.builderBank[bankIdx]) {
      c.builderBank[bankIdx].used = false;
    }
    c.builderSelected.splice(slotPos, 1);
    setConvFeedback('', '');
    renderConvBuilder();
  }

  function clearConvBuilder() {
    const c = state.conv;
    c.builderSelected = [];
    c.builderBank.forEach(function (tok) {
      tok.used = false;
    });
    setConvFeedback('', '');
    renderConvBuilder();
  }

  function giveConvBuilderHint() {
    const sc = getActiveScenario();
    const c = state.conv;
    if (!sc || c.finished) return;
    const turn = sc.turns[c.turnIndex];
    const expected = turn.builderTokens || [];

    // Keep prefix that matches expected tokens, clear mismatch onward
    let validPrefix = 0;
    while (
      validPrefix < c.builderSelected.length &&
      validPrefix < expected.length &&
      c.builderBank[c.builderSelected[validPrefix]].text === expected[validPrefix]
    ) {
      validPrefix += 1;
    }

    while (c.builderSelected.length > validPrefix) {
      const removedIdx = c.builderSelected.pop();
      if (c.builderBank[removedIdx]) c.builderBank[removedIdx].used = false;
    }

    if (validPrefix < expected.length) {
      const nextWord = expected[validPrefix];
      const nextIdx = c.builderBank.findIndex(function (tok) {
        return !tok.used && tok.text === nextWord;
      });
      if (nextIdx !== -1) {
        c.builderBank[nextIdx].used = true;
        c.builderSelected.push(nextIdx);
      }
      setConvFeedback('Petunjuk: kata berikutnya adalah "' + nextWord + '".', 'is-info');
    }

    renderConvBuilder();
  }

  function checkConvBuilder() {
    const sc = getActiveScenario();
    const c = state.conv;
    if (!sc || c.finished || c.advanceTimerId) return;

    const turn = sc.turns[c.turnIndex];
    const correctOpt = turn.options.find(function (o) {
      return o.correct;
    });
    if (!correctOpt) return;

    const built = c.builderSelected
      .map(function (idx) {
        return c.builderBank[idx].text;
      })
      .join('');
    const target = stripPunctuation(correctOpt.hanzi);

    if (built === target) {
      acceptConvReply(correctOpt);
    } else {
      c.mistakes += 1;
      AudioFX.playSfx('wrong');
      const expected = turn.builderTokens || [];
      let matchedPrefix = 0;
      while (
        matchedPrefix < c.builderSelected.length &&
        matchedPrefix < expected.length &&
        c.builderBank[c.builderSelected[matchedPrefix]].text === expected[matchedPrefix]
      ) {
        matchedPrefix += 1;
      }
      if (c.builderSelected.length === 0) {
        setConvFeedback('Susun kata-katanya dulu sebelum mengirim balasan.', 'is-info');
      } else {
        setConvFeedback(
          'Urutannya belum tepat (' +
            matchedPrefix +
            ' bagian awal sudah benar). Coba susun ulang atau klik "Petunjuk kata".',
          'is-error'
        );
      }
    }
  }

  function startSpeechShadowing(targetHanzi, btnEl) {
    if (!SpeechRec || state.conv.recognizing) return;
    state.conv.recognizing = true;
    btnEl.classList.add('is-listening');
    btnEl.textContent = '🎙️ Mendengar...';

    const rec = new SpeechRec();
    rec.lang = 'zh-CN';
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    function resetBtn() {
      state.conv.recognizing = false;
      btnEl.classList.remove('is-listening');
      btnEl.textContent = '🎙️ Ucapkan';
    }

    rec.onresult = function (event) {
      const transcript =
        event.results && event.results[0] && event.results[0][0]
          ? event.results[0][0].transcript
          : '';
      const cleanSaid = stripPunctuation(transcript);
      const cleanTarget = stripPunctuation(targetHanzi);

      const targetChars = Array.from(cleanTarget);
      const saidChars = Array.from(cleanSaid);
      let hits = 0;
      targetChars.forEach(function (ch) {
        if (saidChars.indexOf(ch) !== -1) hits += 1;
      });
      const pct = targetChars.length > 0 ? Math.round((hits / targetChars.length) * 100) : 0;

      if (pct >= 70) {
        AudioFX.playSfx('correct');
        showToast('Terdeteksi "' + cleanSaid + '" — Cocok ' + pct + '%!');
      } else {
        showToast('Terdeteksi "' + (cleanSaid || '...') + '" (' + pct + '%). Coba ucapkan lebih jelas.');
      }
      resetBtn();
    };

    rec.onerror = function () {
      showToast('Mikrofon tidak tersedia atau izin ditolak.');
      resetBtn();
    };

    rec.onend = function () {
      if (state.conv.recognizing) resetBtn();
    };

    try {
      rec.start();
    } catch (e) {
      resetBtn();
    }
  }

  function finishConversation(sc) {
    const res = Store.markDialogCompleted(sc.id, 25);
    AudioFX.playSfx('win');
    updateHeaderMetrics();
    renderConvRoom();

    if (state.conv.autoSpeak && !AudioFX.isMuted()) {
      speakChar(sc.closing.hanzi, false);
    }

    $('convCompleteXp').textContent = '+' + res.gainedXp + ' XP';
    $('convCompleteLead').textContent =
      (res.firstTime ? 'Skenario pertama kali tuntas! ' : 'Latihan ulang selesai! ') +
      'Klik aksara di bawah jika ingin meninjau ulang radikal & sejarahnya.';

    const charMap = getCharLookupMap();
    const seenIds = new Set();
    const vocabItems = [];
    state.conv.messages.forEach(function (msg) {
      Array.from(msg.hanzi).forEach(function (ch) {
        const item = charMap.get(ch);
        if (item && !seenIds.has(item.id)) {
          seenIds.add(item.id);
          vocabItems.push(item);
        }
      });
    });

    $('convVocabChips').innerHTML = vocabItems
      .map(function (item) {
        return (
          '<button type="button" class="vocab-chip-btn" data-detail-id="' +
          escapeHtml(item.id) +
          '">' +
          '<span class="vocab-chip-hanzi">' +
          escapeHtml(item.hanzi) +
          '</span>' +
          '<span class="tone-' +
          item.tone +
          '">' +
          escapeHtml(item.pinyin) +
          '</span>' +
          '</button>'
        );
      })
      .join('');
  }

  // ==================== MODE 6: ASAL-USUL & FILOSOFI ====================
  function renderSejarahView() {
    const all = Store.getAllCharacters();
    const formationKeys = ['pictograph', 'ideograph', 'compound', 'phonosemantic', 'loan'];
    const counts = { pictograph: 0, ideograph: 0, compound: 0, phonosemantic: 0, loan: 0 };

    all.forEach(function (c) {
      const origin = getOriginInfo(c);
      if (Object.prototype.hasOwnProperty.call(counts, origin.formation)) {
        counts[origin.formation] += 1;
      }
    });

    $('sejarahFormationCards').innerHTML = formationKeys
      .map(function (key) {
        const fmt = getFormationMeta(key);
        const active = state.sejarah.formation === key;
        return (
          '<button type="button" class="formation-card' +
          (active ? ' is-active' : '') +
          '" data-formation-card="' +
          key +
          '">' +
          '<div class="formation-card-top">' +
          '<span class="formation-seal">' +
          escapeHtml(fmt.hanzi) +
          '</span>' +
          '<span class="formation-count">' +
          counts[key] +
          ' huruf</span>' +
          '</div>' +
          '<span class="formation-name">' +
          escapeHtml(fmt.name) +
          '</span>' +
          '<p class="formation-desc">' +
          escapeHtml(fmt.desc) +
          '</p>' +
          '</button>'
        );
      })
      .join('');

    document.querySelectorAll('#sejarahFilterPills .pill-btn').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.dataset.formation === state.sejarah.formation);
    });

    const query = state.sejarah.query.trim().toLowerCase();
    const formationFilter = state.sejarah.formation;

    const filtered = all.filter(function (c) {
      const origin = getOriginInfo(c);
      if (formationFilter !== 'all' && origin.formation !== formationFilter) return false;
      if (!query) return true;

      return (
        c.hanzi.includes(query) ||
        (origin.trad && origin.trad.includes(query)) ||
        c.pinyin.toLowerCase().includes(query) ||
        c.pinyinPlain.toLowerCase().includes(query) ||
        c.meaning.toLowerCase().includes(query) ||
        origin.history.toLowerCase().includes(query) ||
        origin.philosophy.toLowerCase().includes(query) ||
        origin.era.toLowerCase().includes(query)
      );
    });

    $('sejarahCountLabel').textContent = 'Menampilkan ' + filtered.length + ' asal-usul aksara';

    if (filtered.length === 0) {
      $('sejarahGrid').innerHTML =
        '<div class="empty-card" style="grid-column: 1 / -1;">' +
        '<h3>Tidak ada asal-usul yang cocok</h3>' +
        '<p>Coba ubah kata kunci pencarian atau pilih prinsip pembentukan lainnya.</p>' +
        '</div>';
      return;
    }

    $('sejarahGrid').innerHTML = filtered
      .map(function (c) {
        const origin = getOriginInfo(c);
        const fmt = getFormationMeta(origin.formation);
        const tradHtml = origin.trad
          ? '<span class="trad-pill">Klasik ' +
            escapeHtml(origin.trad) +
            ' → Modern ' +
            escapeHtml(c.hanzi) +
            '</span>'
          : '';

        return (
          '<article class="sejarah-card">' +
          '<div class="sejarah-card-head">' +
          '<div class="sejarah-card-title-wrap">' +
          '<div class="tianzi-ge tianzi-xs"><span class="hanzi-glyph">' +
          escapeHtml(c.hanzi) +
          '</span></div>' +
          '<div class="sejarah-card-title-meta">' +
          '<h3>' +
          escapeHtml(c.meaning) +
          '</h3>' +
          '<div class="sejarah-badges-row">' +
          '<span class="pinyin-badge tone-' +
          c.tone +
          '">' +
          escapeHtml(c.pinyin) +
          '</span>' +
          '<span class="tag-chip formation-chip formation-' +
          escapeHtml(origin.formation) +
          '">' +
          escapeHtml(fmt.hanzi + ' ' + fmt.name) +
          '</span>' +
          '</div>' +
          '</div>' +
          '</div>' +
          '<button type="button" class="audio-pill-btn sejarah-speak-btn" data-hanzi="' +
          escapeHtml(c.hanzi) +
          '" aria-label="Dengar pelafalan ' +
          escapeHtml(c.pinyin) +
          '">🔊</button>' +
          '</div>' +
          '<div class="origin-meta-row">' +
          '<span class="origin-era">' +
          escapeHtml(origin.era) +
          '</span>' +
          tradHtml +
          '</div>' +
          '<p class="sejarah-history-text">' +
          escapeHtml(origin.history) +
          '</p>' +
          '<div class="philosophy-callout">' +
          escapeHtml(origin.philosophy) +
          '</div>' +
          '<div class="sejarah-card-footer">' +
          '<span class="detail-label">' +
          escapeHtml(c.radicals) +
          '</span>' +
          '<button type="button" class="link-btn sejarah-detail-btn" data-detail-id="' +
          escapeHtml(c.id) +
          '">Lihat detail</button>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  // ==================== MODE 6: KAMUS & PROGRES ====================
  function renderKamusView() {
    const counts = Store.getMasteryCounts();
    const stats = Store.getStats();
    const total = counts.total || 1;

    $('statsBarHafal').style.width = ((counts[3] / total) * 100).toFixed(1) + '%';
    $('statsBarFamiliar').style.width = ((counts[2] / total) * 100).toFixed(1) + '%';
    $('statsBarBelajar').style.width = ((counts[1] / total) * 100).toFixed(1) + '%';
    $('statsBarBaru').style.width = ((counts[0] / total) * 100).toFixed(1) + '%';

    const acc = stats.totalAnswered > 0 ? Math.round((stats.totalCorrect / stats.totalAnswered) * 100) : 0;
    $('statsMasteredTotal').textContent = counts[3] + ' / ' + counts.total;
    $('statsAccuracy').textContent = acc + '%';
    $('statsStreak').textContent = (stats.dailyStreak || 0) + ' hari';
    $('statsXp').textContent = (stats.xp || 0) + ' XP';

    const query = state.kamus.query.trim().toLowerCase();
    const statusFilter = state.kamus.statusFilter;

    const filtered = Store.getAllCharacters().filter(function (c) {
      const p = Store.getCardProgress(c.id);
      if (statusFilter === 'weak' && !Store.isWeak(c.id)) return false;
      if (['0', '1', '2', '3'].includes(statusFilter) && String(p.level) !== statusFilter) {
        return false;
      }

      if (!query) return true;
      return (
        c.hanzi.includes(query) ||
        c.pinyin.toLowerCase().includes(query) ||
        c.pinyinPlain.toLowerCase().includes(query) ||
        c.meaning.toLowerCase().includes(query)
      );
    });

    $('kamusCountLabel').textContent = 'Menampilkan ' + filtered.length + ' aksara';

    if (filtered.length === 0) {
      $('kamusGrid').innerHTML =
        '<div class="empty-card" style="grid-column: 1 / -1;">' +
        '<h3>Tidak ada aksara yang cocok</h3>' +
        '<p>Coba ubah kata kunci pencarian atau pilih filter status lainnya.</p>' +
        '</div>';
      return;
    }

    $('kamusGrid').innerHTML = filtered
      .map(function (c) {
        const p = Store.getCardProgress(c.id);
        return (
          '<button type="button" class="kamus-card" data-detail-id="' +
          escapeHtml(c.id) +
          '">' +
          '<div class="kamus-card-top">' +
          '<span class="kamus-hanzi">' +
          escapeHtml(c.hanzi) +
          '</span>' +
          '<span class="kamus-dot" data-level="' +
          p.level +
          '" title="' +
          escapeHtml(Store.getMasteryLabel(p.level)) +
          '"></span>' +
          '</div>' +
          '<span class="kamus-pinyin tone-' +
          c.tone +
          '">' +
          escapeHtml(c.pinyin) +
          '</span>' +
          '<span class="kamus-meaning">' +
          escapeHtml(c.meaning) +
          '</span>' +
          '</button>'
        );
      })
      .join('');
  }

  // ==================== MODALS ====================
  function openDetailModal(id) {
    const item = Store.getAllCharacters().find(function (c) {
      return c.id === id;
    });
    if (!item) return;

    state.kamus.activeDetailId = id;
    const p = Store.getCardProgress(id);
    const origin = getOriginInfo(item);
    const fmt = getFormationMeta(origin.formation);

    $('detailHanzi').textContent = item.hanzi;
    $('detailCategory').textContent = getCategoryName(item.category);
    $('detailHsk').textContent = item.hsk ? 'HSK ' + item.hsk : 'Pribadi';

    const detailForm = $('detailFormation');
    detailForm.textContent = fmt.hanzi + ' · ' + fmt.name;
    detailForm.className = 'tag-chip formation-chip formation-' + origin.formation;

    $('detailMeaning').textContent = item.meaning;

    const py = $('detailPinyin');
    py.textContent = item.pinyin;
    py.className = 'pinyin-badge tone-' + item.tone;

    $('detailEra').textContent = origin.era;
    const tradEl = $('detailTradRow');
    if (origin.trad) {
      tradEl.textContent = 'Klasik ' + origin.trad + ' → Modern ' + item.hanzi;
      tradEl.classList.remove('is-hidden');
    } else {
      tradEl.classList.add('is-hidden');
      tradEl.textContent = '';
    }
    $('detailHistory').textContent = origin.history;
    $('detailPhilosophy').textContent = 'Filosofi: ' + origin.philosophy;

    $('detailRadicals').textContent = item.radicals;
    $('detailMnemonic').textContent = item.mnemonic;
    $('detailExample').textContent =
      item.example.hanzi + ' (' + item.example.pinyin + ') — ' + item.example.meaning;
    $('detailStatsText').textContent = 'Benar ' + p.correct + '× · Salah ' + p.wrong + '×';

    document.querySelectorAll('#detailMasteryButtons .pill-btn').forEach(function (btn) {
      btn.classList.toggle('is-active', Number(btn.dataset.level) === p.level);
    });

    $('detailDeleteCustomBtn').classList.toggle('is-hidden', !item.isCustom);
    $('detailModal').classList.remove('is-hidden');
  }

  function closeDetailModal() {
    $('detailModal').classList.add('is-hidden');
    state.kamus.activeDetailId = null;
  }

  function openAddHanziModal() {
    $('addHanziForm').reset();
    $('addFormError').classList.add('is-hidden');
    $('addHanziModal').classList.remove('is-hidden');
    $('inputHanzi').focus();
  }

  function closeAddHanziModal() {
    $('addHanziModal').classList.add('is-hidden');
  }

  function isAnyModalOpen() {
    return (
      !$('detailModal').classList.contains('is-hidden') ||
      !$('addHanziModal').classList.contains('is-hidden')
    );
  }

  // ==================== EVENT WIRING ====================
  function bindEvents() {
    // Top mode tabs
    $('navTabs').addEventListener('click', function (e) {
      const btn = e.target.closest('.mode-tab');
      if (!btn) return;
      switchMode(btn.dataset.mode);
    });

    // Sound mute toggle
    $('soundToggleBtn').addEventListener('click', function () {
      AudioFX.toggleMute();
      updateHeaderMetrics();
    });

    // Deck filter pills
    $('deckPills').addEventListener('click', function (e) {
      const btn = e.target.closest('.deck-pill');
      if (!btn) return;
      state.deckFilter = btn.dataset.deck;
      onDeckChanged();
    });

    // Mode 1: Tebak
    $('tebakSubModes').addEventListener('click', function (e) {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      state.tebak.subMode = btn.dataset.submode;
      document.querySelectorAll('#tebakSubModes .seg-btn').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      startTebakRound();
    });

    $('autoSpeakToggle').addEventListener('change', function (e) {
      state.tebak.autoSpeak = e.target.checked;
    });

    $('tebakHintBtn').addEventListener('click', triggerTebakHint);

    $('tebakOptionsGrid').addEventListener('click', function (e) {
      const btn = e.target.closest('.option-btn');
      if (!btn || btn.disabled) return;
      handleTebakAnswer(Number(btn.dataset.optIndex));
    });

    $('summaryNewRoundBtn').addEventListener('click', function () {
      startTebakRound();
    });

    $('summaryRetryMistakesBtn').addEventListener('click', function () {
      startTebakRound(state.tebak.mistakes.slice());
    });

    // Mode 2: Cocokkan
    $('matchPinyinToggle').addEventListener('change', function (e) {
      state.match.showPinyin = e.target.checked;
      renderMatchBoard();
    });

    $('matchRestartBtn').addEventListener('click', startMatchRound);
    $('matchNextRoundBtn').addEventListener('click', startMatchRound);

    $('matchBoard').addEventListener('click', function (e) {
      const tileBtn = e.target.closest('.match-tile');
      if (!tileBtn || tileBtn.disabled) return;
      handleMatchTileClick(Number(tileBtn.dataset.tileIndex));
    });

    // Mode 3: Rakit
    $('rakitSpeakBtn').addEventListener('click', function () {
      if (state.rakit.target) speakChar(state.rakit.target.hanzi, true);
    });
    $('rakitSlot0').addEventListener('click', function () {
      handleRakitSlotClick(0);
    });
    $('rakitSlot1').addEventListener('click', function () {
      handleRakitSlotClick(1);
    });
    $('rakitTilePool').addEventListener('click', function (e) {
      const btn = e.target.closest('.radical-tile');
      if (!btn || btn.disabled) return;
      handleRakitTileClick(Number(btn.dataset.rakitTile));
    });
    $('rakitHintBtn').addEventListener('click', showRakitHint);
    $('rakitRevealAnswerBtn').addEventListener('click', revealRakitAnswer);
    $('rakitNextBtn').addEventListener('click', function () {
      state.rakit.index += 1;
      loadRakitChallenge();
    });

    // Mode 4: Kartu & Tulis
    $('flashcardContainer').addEventListener('click', function (e) {
      if (e.target.closest('button')) return;
      flipFlashcard();
    });
    $('flashcardContainer').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        flipFlashcard();
      }
    });
    $('fcSpeakBtn').addEventListener('click', function (e) {
      e.stopPropagation();
      const item = state.kartu.deck[state.kartu.index];
      if (item) speakChar(item.hanzi, true);
    });
    $('fcBackSpeakBtn').addEventListener('click', function (e) {
      e.stopPropagation();
      const item = state.kartu.deck[state.kartu.index];
      if (item) speakChar(item.hanzi, true);
    });
    $('fcOpenDetailBtn').addEventListener('click', function (e) {
      e.stopPropagation();
      const item = state.kartu.deck[state.kartu.index];
      if (item) openDetailModal(item.id);
    });
    $('fcShowPinyinToggle').addEventListener('change', function (e) {
      state.kartu.showPinyin = e.target.checked;
      renderFlashcard();
    });
    $('fcShuffleBtn').addEventListener('click', function () {
      initKartuDeck(true);
    });
    $('fcPrevBtn').addEventListener('click', function () {
      stepFlashcard(-1);
    });
    $('fcNextBtn').addEventListener('click', function () {
      stepFlashcard(1);
    });
    $('fcRateForgotBtn').addEventListener('click', function () {
      rateFlashcard('forgot');
    });
    $('fcRateUnsureBtn').addEventListener('click', function () {
      rateFlashcard('unsure');
    });
    $('fcRateKnownBtn').addEventListener('click', function () {
      rateFlashcard('known');
    });
    $('traceGhostToggle').addEventListener('change', function (e) {
      state.kartu.showGhost = e.target.checked;
      redrawTraceCanvas();
    });
    $('traceUndoBtn').addEventListener('click', undoTraceStroke);
    $('traceClearBtn').addEventListener('click', clearTraceCanvas);
    window.addEventListener('resize', function () {
      if (state.mode === 'kartu') resizeTraceCanvas();
    });

    // Mode 5: Percakapan
    $('convScenarioGrid').addEventListener('click', function (e) {
      const card = e.target.closest('.scenario-card');
      if (!card) return;
      startConversation(card.dataset.scenarioId);
    });
    $('convBackBtn').addEventListener('click', renderConvPicker);
    $('convPickAnotherBtn').addEventListener('click', renderConvPicker);
    $('convRestartBtn').addEventListener('click', function () {
      if (state.conv.activeScenarioId) {
        startConversation(state.conv.activeScenarioId);
      }
    });
    $('convReplayBtn').addEventListener('click', function () {
      if (state.conv.activeScenarioId) {
        startConversation(state.conv.activeScenarioId);
      }
    });
    $('convReplayNoPinyinBtn').addEventListener('click', function () {
      if (state.conv.activeScenarioId) {
        startConversation(state.conv.activeScenarioId, { showPinyin: false });
      }
    });
    $('convReplyModeToggle').addEventListener('click', function (e) {
      const btn = e.target.closest('.seg-btn');
      if (!btn) return;
      state.conv.replyMode = btn.dataset.replyMode;
      setConvFeedback('', '');
      renderConvRoom();
    });
    $('convPinyinToggle').addEventListener('change', function (e) {
      state.conv.showPinyin = e.target.checked;
      renderConvRoom();
    });
    $('convMeaningToggle').addEventListener('change', function (e) {
      state.conv.showMeaning = e.target.checked;
      renderConvRoom();
    });
    $('convAutoSpeakToggle').addEventListener('change', function (e) {
      state.conv.autoSpeak = e.target.checked;
    });
    $('convMessages').addEventListener('click', function (e) {
      const charBtn = e.target.closest('.inline-hanzi-btn');
      if (charBtn) {
        openDetailModal(charBtn.dataset.charId);
        return;
      }
      const speakBtn = e.target.closest('.conv-speak-btn');
      if (speakBtn) {
        const msg = state.conv.messages[Number(speakBtn.dataset.msgIndex)];
        if (msg) AudioFX.speak(msg.hanzi, Number(speakBtn.dataset.rate) || 0.85, true);
        return;
      }
      const micBtn = e.target.closest('.conv-mic-btn');
      if (micBtn) {
        const msg = state.conv.messages[Number(micBtn.dataset.msgIndex)];
        if (msg) startSpeechShadowing(msg.hanzi, micBtn);
      }
    });
    $('convOptionsContainer').addEventListener('click', function (e) {
      const btn = e.target.closest('.conv-option-btn');
      if (!btn || btn.disabled) return;
      handleConvOptionSelect(Number(btn.dataset.convOpt));
    });
    $('convBuilderBank').addEventListener('click', function (e) {
      const chip = e.target.closest('.builder-chip');
      if (!chip || chip.disabled) return;
      handleBuilderBankClick(Number(chip.dataset.builderBank));
    });
    $('convBuilderSlots').addEventListener('click', function (e) {
      const chip = e.target.closest('.builder-chip');
      if (!chip) return;
      handleBuilderSlotClick(Number(chip.dataset.builderSlot));
    });
    $('convBuilderClearBtn').addEventListener('click', clearConvBuilder);
    $('convBuilderHintBtn').addEventListener('click', giveConvBuilderHint);
    $('convBuilderCheckBtn').addEventListener('click', checkConvBuilder);
    $('convVocabChips').addEventListener('click', function (e) {
      const chip = e.target.closest('.vocab-chip-btn');
      if (!chip) return;
      openDetailModal(chip.dataset.detailId);
    });
    $('convGrammarToggleBtn').addEventListener('click', function () {
      const grid = $('convGrammarGrid');
      const open = grid.classList.toggle('is-hidden') === false;
      $('convGrammarToggleBtn').setAttribute('aria-expanded', open ? 'true' : 'false');
      $('convGrammarToggleBtn').textContent = open
        ? 'Tutup pola kalimat'
        : 'Buka pola kalimat (' + GRAMMAR.length + ')';
    });
    $('convGrammarGrid').addEventListener('click', function (e) {
      const charBtn = e.target.closest('.inline-hanzi-btn');
      if (charBtn) {
        openDetailModal(charBtn.dataset.charId);
        return;
      }
      const speakBtn = e.target.closest('.grammar-speak-btn');
      if (speakBtn) {
        speakChar(speakBtn.dataset.hanzi, true);
      }
    });

    // Mode 6: Asal-Usul
    $('sejarahFormationCards').addEventListener('click', function (e) {
      const card = e.target.closest('.formation-card');
      if (!card) return;
      const clicked = card.dataset.formationCard;
      state.sejarah.formation = state.sejarah.formation === clicked ? 'all' : clicked;
      renderSejarahView();
    });
    $('sejarahFilterPills').addEventListener('click', function (e) {
      const btn = e.target.closest('.pill-btn');
      if (!btn) return;
      state.sejarah.formation = btn.dataset.formation;
      renderSejarahView();
    });
    $('sejarahSearchInput').addEventListener('input', function (e) {
      state.sejarah.query = e.target.value;
      renderSejarahView();
    });
    $('sejarahGrid').addEventListener('click', function (e) {
      const speakBtn = e.target.closest('.sejarah-speak-btn');
      if (speakBtn) {
        speakChar(speakBtn.dataset.hanzi, true);
        return;
      }
      const detailBtn = e.target.closest('.sejarah-detail-btn');
      if (detailBtn) {
        openDetailModal(detailBtn.dataset.detailId);
      }
    });

    // Mode 6: Kamus
    $('kamusSearchInput').addEventListener('input', function (e) {
      state.kamus.query = e.target.value;
      renderKamusView();
    });
    $('kamusStatusFilters').addEventListener('click', function (e) {
      const btn = e.target.closest('.pill-btn');
      if (!btn) return;
      state.kamus.statusFilter = btn.dataset.status;
      document.querySelectorAll('#kamusStatusFilters .pill-btn').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      renderKamusView();
    });
    $('kamusGrid').addEventListener('click', function (e) {
      const card = e.target.closest('.kamus-card');
      if (!card) return;
      openDetailModal(card.dataset.detailId);
    });
    $('openAddHanziBtn').addEventListener('click', openAddHanziModal);
    $('exportProgressBtn').addEventListener('click', function () {
      const jsonStr = Store.exportBackup();
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const d = new Date();
      const dateTag =
        d.getFullYear() +
        '-' +
        String(d.getMonth() + 1).padStart(2, '0') +
        '-' +
        String(d.getDate()).padStart(2, '0');
      a.href = url;
      a.download = 'hanziku-backup-' + dateTag + '.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('File backup progres berhasil diunduh.');
    });
    $('importProgressBtn').addEventListener('click', function () {
      $('importFileInput').value = '';
      $('importFileInput').click();
    });
    $('importFileInput').addEventListener('change', function (e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function () {
        try {
          const info = Store.importBackup(String(reader.result || ''));
          updateHeaderMetrics();
          renderDeckPills();
          renderKamusView();
          showToast(
            'Backup dipulihkan: ' +
              info.cardsCount +
              ' kartu, ' +
              info.dialogsCount +
              ' dialog.'
          );
        } catch (err) {
          showToast(err.message || 'Gagal membaca file backup.');
        }
      };
      reader.readAsText(file);
    });
    $('resetProgressBtn').addEventListener('click', function () {
      if (window.confirm('Yakin ingin menghapus seluruh progres hafalan dan skor XP?')) {
        Store.resetProgress();
        updateHeaderMetrics();
        renderDeckPills();
        renderKamusView();
        showToast('Progres belajar telah direset.');
      }
    });

    // Detail Modal
    $('detailCloseBtn').addEventListener('click', closeDetailModal);
    $('detailModal').addEventListener('click', function (e) {
      if (e.target === $('detailModal')) closeDetailModal();
    });
    $('detailSpeakBtn').addEventListener('click', function () {
      const item = Store.getAllCharacters().find(function (c) {
        return c.id === state.kamus.activeDetailId;
      });
      if (item) speakChar(item.hanzi, true);
    });
    $('detailMasteryButtons').addEventListener('click', function (e) {
      const btn = e.target.closest('.pill-btn');
      if (!btn || !state.kamus.activeDetailId) return;
      const lvl = Number(btn.dataset.level);
      Store.setManualLevel(state.kamus.activeDetailId, lvl);
      document.querySelectorAll('#detailMasteryButtons .pill-btn').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      updateHeaderMetrics();
      renderDeckPills();
      if (state.mode === 'kamus') renderKamusView();
    });
    $('detailDeleteCustomBtn').addEventListener('click', function () {
      const id = state.kamus.activeDetailId;
      if (!id) return;
      if (Store.deleteCustomHanzi(id)) {
        closeDetailModal();
        updateHeaderMetrics();
        renderDeckPills();
        renderKamusView();
        showToast('Kartu pribadi dihapus.');
      }
    });
    $('detailPracticeWriteBtn').addEventListener('click', function () {
      if (state.kamus.activeDetailId) {
        practiceCharInKartu(state.kamus.activeDetailId);
      }
    });

    // Add Hanzi Modal
    $('addHanziCloseBtn').addEventListener('click', closeAddHanziModal);
    $('cancelAddHanziBtn').addEventListener('click', closeAddHanziModal);
    $('addHanziModal').addEventListener('click', function (e) {
      if (e.target === $('addHanziModal')) closeAddHanziModal();
    });
    $('addHanziForm').addEventListener('submit', function (e) {
      e.preventDefault();
      const errEl = $('addFormError');
      errEl.classList.add('is-hidden');
      try {
        const created = Store.addCustomHanzi({
          hanzi: $('inputHanzi').value,
          pinyin: $('inputPinyin').value,
          tone: $('inputTone').value,
          meaning: $('inputMeaning').value,
          radicals: $('inputRadicals').value,
          mnemonic: $('inputMnemonic').value,
          exampleHanzi: $('inputExampleHanzi').value,
          examplePinyin: $('inputExamplePinyin').value,
          exampleMeaning: $('inputExampleMeaning').value
        });
        closeAddHanziModal();
        updateHeaderMetrics();
        renderDeckPills();
        renderKamusView();
        showToast('Hanzi "' + created.hanzi + '" ditambahkan ke kamus.');
      } catch (err) {
        errEl.textContent = err.message || 'Gagal menyimpan Hanzi.';
        errEl.classList.remove('is-hidden');
      }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && isAnyModalOpen()) {
        closeDetailModal();
        closeAddHanziModal();
        return;
      }
      if (isAnyModalOpen()) return;

      const activeTag = document.activeElement ? document.activeElement.tagName : '';
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(activeTag)) return;

      if (state.mode === 'tebak' && !$('tebakActiveCard').classList.contains('is-hidden')) {
        if (['1', '2', '3', '4'].includes(e.key) && !state.tebak.answered) {
          e.preventDefault();
          handleTebakAnswer(Number(e.key) - 1);
        } else if ((e.key === 'h' || e.key === 'H') && !state.tebak.answered) {
          e.preventDefault();
          triggerTebakHint();
        } else if (e.key === 'a' || e.key === 'A') {
          if (state.tebak.subMode === 'hanzi-to-pinyin' && !state.tebak.answered) return;
          e.preventDefault();
          const item = state.tebak.batch[state.tebak.index];
          if (item) speakChar(item.hanzi, true);
        } else if ((e.key === 'Enter' || e.key === ' ') && state.tebak.answered) {
          e.preventDefault();
          advanceTebak();
        }
      } else if (state.mode === 'kartu') {
        if (e.key === ' ') {
          e.preventDefault();
          flipFlashcard();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          stepFlashcard(-1);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          stepFlashcard(1);
        } else if (e.key === 'a' || e.key === 'A') {
          e.preventDefault();
          const item = state.kartu.deck[state.kartu.index];
          if (item) speakChar(item.hanzi, true);
        }
      } else if (
        state.mode === 'percakapan' &&
        state.conv.activeScenarioId &&
        !state.conv.finished
      ) {
        if (['1', '2', '3'].includes(e.key) && state.conv.replyMode === 'choice') {
          e.preventDefault();
          handleConvOptionSelect(Number(e.key) - 1);
        } else if (e.key === 'a' || e.key === 'A') {
          e.preventDefault();
          const lastNpc = state.conv.messages
            .slice()
            .reverse()
            .find(function (m) {
              return m.sender === 'npc';
            });
          if (lastNpc) speakChar(lastNpc.hanzi, true);
        }
      }
    });
  }

  // ==================== BOOTSTRAP ====================
  function init() {
    initTraceCanvasEvents();
    bindEvents();
    updateHeaderMetrics();
    renderDeckPills();
    startTebakRound();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
