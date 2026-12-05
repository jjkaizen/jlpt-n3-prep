import './styles.css';

const LEVEL_STORAGE_KEY = 'jlpt_selected_level';
const STATE_KEYS = {
  N3: 'jlpt_n3_daily_state_v1',
  N4: 'jlpt_n4_daily_state_v1'
};

// Detect initial level from ?level=n4 / ?level=n3 URL parameter or saved preference
function detectInitialLevel() {
  try {
    const params = new URLSearchParams(window.location.search);
    const qLvl = (params.get('level') || '').toUpperCase();
    if (qLvl === 'N3' || qLvl === 'N4') {
      localStorage.setItem(LEVEL_STORAGE_KEY, qLvl);
      return qLvl;
    }
    const saved = (localStorage.getItem(LEVEL_STORAGE_KEY) || '').toUpperCase();
    if (saved === 'N3' || saved === 'N4') return saved;
  } catch {}
  return 'N3';
}

// Register Service Worker for offline PWA support on GrapheneOS & auto-refresh when a new build activates
const DATA_BUILD_VER = 'v31';
if ('serviceWorker' in navigator) {
  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!refreshing) {
      refreshing = true;
      window.location.reload();
    }
  });
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js')
      .then(reg => reg.update().catch(() => {}))
      .catch(() => {});
  });
}

// Load or initialize persistent state for a given level
function loadStateForLevel(level) {
  try {
    const key = STATE_KEYS[level] || STATE_KEYS.N3;
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && parsed.days) {
        // One-time fresh exam reset for N3 upgrade to 11 Full-Length Papers (preserves 100% of Word Deck ratings in parsed.deck!)
        if (level === 'N3' && !parsed.n3FullLengthDec1) {
          parsed.days = {};
          parsed.n3FullLengthDec1 = true;
          localStorage.setItem(key, JSON.stringify(parsed));
        }
        return parsed;
      }
    }
  } catch (e) {
    console.warn('Failed to parse saved state:', e);
  }
  return level === 'N3' ? { days: {}, n3FullLengthDec1: true } : { days: {} };
}

const initialLevel = detectInitialLevel();

const appState = {
  level: initialLevel, // 'N3' | 'N4'
  examsByLevel: {}, // { N3: [...], N4: [...] }
  decksByLevel: {}, // { N3: [...], N4: [...] }
  loadingExams: true,
  loadingDeck: false,
  store: loadStateForLevel(initialLevel),
  activeTab: 'daily', // 'daily' | 'deck' | 'progress' | 'exam'
  currentExamDay: null, // 1..11 (N3 Full) or 1..34 (N4 30m)
  activeBooklet: 1, // 1 | 2 | 3 (for Full-Length 3-Booklet N3)
  timerPaused: false,
  timerInterval: null,
  showJumpDrawer: false,
  openTranscripts: {}, // { [qNum]: boolean }
  playingQuestion: null, // qNum
  activeWordPopup: null,
  showBackupModal: false,
  // Unlimited Anki Deck Session State
  deckFilter: 'all', // 'all' | 'weak' | 'yellow' | 'kana' | 'kanji' | 'adverb_grammar'
  deckHideMastered: false,
  deckHideKatakana: true,
  deckViewMode: 'card', // 'card' | 'table'
  tableMaskReading: false,
  tableMaskMeaning: false,
  deckQueue: [], // array of card objects
  deckCursor: 0,
  deckFlipped: false,
  deckSessionReviewed: 0,
  // Unlimited Exam Question Deck (🎯 Q-Deck) State
  qDeckFilter: 'all', // 'all' | 'reading' | 'grammar' | 'vocab' | 'listening' | 'missed'
  qDeckQueue: [],
  qDeckCursor: 0,
  qDeckSelected: null,
  qDeckRevealed: false,
  qDeckTimedOut: false,
  qDeckRemaining: 45,
  qDeckTotalSec: 45,
  qDeckTimerInterval: null,
  qDeckStarSlots: [null, null, null, null],
  qDeckShowScript: false,
  qDeckShowPivot: false,
  qDeckEliminated: {},
  activeStepHighlight: null,
  qDeckSessionRight: 0,
  qDeckSessionTotal: 0
};

function getCurrentExams() {
  return appState.examsByLevel[appState.level] || [];
}

function getCurrentDeck() {
  return appState.decksByLevel[appState.level] || [];
}

function getPassMark() {
  return appState.level === 'N4' ? 90 : 95;
}

async function ensureExamsLoaded(level) {
  if (appState.examsByLevel[level]) {
    appState.loadingExams = false;
    return;
  }
  appState.loadingExams = true;
  renderApp();
  try {
    const file =
      level === 'N4'
        ? `./data/exams-n4.json?v=${DATA_BUILD_VER}`
        : `./data/exams-n3.json?v=${DATA_BUILD_VER}`;
    const res = await fetch(file, { cache: 'no-cache' });
    const data = await res.json();
    appState.examsByLevel[level] = data;
  } catch (e) {
    console.error('Failed to load exams for', level, e);
    appState.examsByLevel[level] = [];
  }
  appState.loadingExams = false;
  if (appState.activeTab === 'qdeck') {
    rebuildQDeckQueue(true);
  }
  renderApp();
}

async function ensureDeckLoaded(level) {
  if (appState.decksByLevel[level]) {
    if (!appState.deckQueue.length) rebuildDeckQueue(false);
    return;
  }
  appState.loadingDeck = true;
  renderApp();
  try {
    const file =
      level === 'N4'
        ? `./data/deck-n4.json?v=${DATA_BUILD_VER}`
        : `./data/deck-n3.json?v=${DATA_BUILD_VER}`;
    const res = await fetch(file, { cache: 'no-cache' });
    const data = await res.json();
    appState.decksByLevel[level] = data;
  } catch (e) {
    console.error('Failed to load deck for', level, e);
    appState.decksByLevel[level] = [];
  }
  appState.loadingDeck = false;
  rebuildDeckQueue(false);
  renderApp();
}

function getCardStatus(cardOrWord) {
  if (!appState.store.deck) appState.store.deck = {};
  if (cardOrWord && typeof cardOrWord === 'object') {
    const wKey = String(cardOrWord.w || '').trim();
    return (
      appState.store.deck[wKey]?.status ||
      appState.store.deck[cardOrWord.id]?.status ||
      'new'
    );
  }
  return appState.store.deck[cardOrWord]?.status || 'new';
}

function setCardStatus(cardOrWord, status) {
  if (!appState.store.deck) appState.store.deck = {};
  const wKey =
    cardOrWord && typeof cardOrWord === 'object'
      ? String(cardOrWord.w || '').trim()
      : String(cardOrWord || '').trim();
  const prev = appState.store.deck[wKey] || { reps: 0 };
  appState.store.deck[wKey] = {
    status,
    reps: (prev.reps || 0) + 1
  };
  if (cardOrWord && typeof cardOrWord === 'object' && cardOrWord.id) {
    appState.store.deck[cardOrWord.id] = appState.store.deck[wKey];
  }
  saveStore();
}

function isCardMissedInExams(card) {
  if (!card.day || !card.qNum) return false;
  const daySt = appState.store.days?.[card.day];
  if (!daySt || daySt.status !== 'completed') return false;
  const examsData = getCurrentExams();
  const exam = examsData.find(e => e.day === card.day);
  const qObj = exam?.questions.find(q => q.qNum === card.qNum);
  if (!qObj) return false;
  return daySt.answers?.[card.qNum] !== qObj.answer;
}

function hasKatakana(word) {
  return /[\u30a0-\u30ff]/.test(String(word || ''));
}

function rebuildDeckQueue(shuffle = false) {
  const fullDeck = getCurrentDeck();
  if (!fullDeck.length) {
    appState.deckQueue = [];
    appState.deckCursor = 0;
    appState.deckFlipped = false;
    return;
  }

  const seenInQueue = new Set();
  let filtered = fullDeck.filter(c => {
    const cleanW = String(c.w || '').replace(/^[〜～\s]+/, '').trim();
    if (!cleanW) return false;
    if (appState.deckHideKatakana && hasKatakana(cleanW)) return false;
    if (seenInQueue.has(cleanW)) return false;
    seenInQueue.add(cleanW);

    const st = getCardStatus(c);
    const hasKanji = /[\u4e00-\u9faf]/.test(cleanW);

    if (
      appState.deckHideMastered &&
      st === 'mastered' &&
      appState.deckFilter !== 'weak' &&
      appState.deckFilter !== 'yellow' &&
      appState.deckViewMode !== 'table'
    ) {
      return false;
    }
    if (appState.deckFilter === 'weak') {
      return st === 'struggling' || isCardMissedInExams(c);
    }
    if (appState.deckFilter === 'yellow') {
      return st === 'reviewing';
    }
    if (appState.deckFilter === 'kanji') {
      return hasKanji;
    }
    if (appState.deckFilter === 'kana') {
      return !hasKanji && !hasKatakana(cleanW);
    }
    if (appState.deckFilter === 'adverb_grammar') {
      return c.cat === 'adverb_grammar';
    }
    return true;
  });

  // Sort Kana-only words first (あ→ん), followed by Kanji words sorted on their Kanji characters
  if (!shuffle) {
    filtered = [...filtered].sort((a, b) => {
      const wa = String(a.w || '').replace(/^[〜～\s]+/, '');
      const wb = String(b.w || '').replace(/^[〜～\s]+/, '');
      const aHasK = /[\u4e00-\u9faf]/.test(wa);
      const bHasK = /[\u4e00-\u9faf]/.test(wb);
      if (aHasK !== bHasK) return aHasK ? 1 : -1; // Kana words at top so they are immediately visible, then Kanji words
      if (aHasK) {
        const ka = wa.replace(/^[^\u4e00-\u9faf]+/, '');
        const kb = wb.replace(/^[^\u4e00-\u9faf]+/, '');
        const cmp = ka.localeCompare(kb, 'ja');
        if (cmp !== 0) return cmp;
      }
      return wa.localeCompare(wb, 'ja');
    });
  } else {
    filtered = [...filtered];
    for (let i = filtered.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [filtered[i], filtered[j]] = [filtered[j], filtered[i]];
    }
  }

  appState.deckQueue = filtered;
  appState.deckCursor = 0;
  appState.deckFlipped = false;
}

function saveStore() {
  try {
    const key = STATE_KEYS[appState.level] || STATE_KEYS.N3;
    localStorage.setItem(key, JSON.stringify(appState.store));
  } catch (e) {
    console.warn('Failed to save state:', e);
  }
}

function getExamByDay(dayNum) {
  const examsData = getCurrentExams();
  return examsData.find(e => e.day === dayNum) || null;
}

function getDayState(dayNum) {
  const exam = getExamByDay(dayNum);
  const isFull = exam?.format === 'full';
  const maxDur = exam?.durationSeconds || (appState.level === 'N3' ? 8400 : 1800);
  const maxQ = exam?.totalQuestions || (appState.level === 'N3' ? 101 : 20);

  if (!appState.store.days[dayNum]) {
    appState.store.days[dayNum] = {
      status: 'not_started',
      answers: {},
      starSlots: {},
      remainingSeconds: maxDur,
      bookletTimers: isFull ? { 1: 1800, 2: 4200, 3: 2400 } : null,
      lastBooklet: 1,
      lastQuestion: 1,
      score: null,
      completedAt: null
    };
  } else {
    const st = appState.store.days[dayNum];
    if (isFull && !st.bookletTimers) {
      st.bookletTimers = { 1: 1800, 2: 4200, 3: 2400 };
    }
    if (st.remainingSeconds > maxDur) st.remainingSeconds = maxDur;
    if (st.lastQuestion > maxQ) st.lastQuestion = 1;
    if (st.answers) {
      for (const k of Object.keys(st.answers)) {
        if (Number(k) > maxQ) delete st.answers[k];
      }
    }
  }
  return appState.store.days[dayNum];
}

// Calculate official-style JLPT N3 / N4 scaled score (/180) + per-Mondai diagnostic breakdown
function computeExamScore(exam, answers) {
  const isFull = exam?.format === 'full';
  let langRaw = 0;
  let langTotal = 0;
  let readWeighted = 0;
  let readRaw = 0;
  let readTotal = 0;
  let listenRaw = 0;
  let listenTotal = 0;
  const mondaiStats = {}; // mondaiId -> { right, total }

  for (const q of exam.questions) {
    const picked = answers[q.qNum];
    const isCorrect = picked === q.answer;

    if (!mondaiStats[q.mondaiId]) mondaiStats[q.mondaiId] = { right: 0, total: 0 };
    mondaiStats[q.mondaiId].total++;
    if (isCorrect) mondaiStats[q.mondaiId].right++;

    if (q.section === 'vocab' || q.section === 'grammar') {
      langTotal++;
      if (isCorrect) langRaw++;
    } else if (q.section === 'reading') {
      readTotal++;
      // Full-Length N3: 16 Qs -> M4(4×3=12) + M5(6×4=24) + M6(4×4=16) + M7(2×4=8) = 60 pts
      // 30-Min N4: 4 Qs -> M4(12) + Essay(16×2) + Info(16) = 60 pts
      const weight = isFull
        ? q.mondaiId === 'r-m4'
          ? 3
          : 4
        : q.mondaiId === 'r-m4'
        ? 12
        : 16;
      if (isCorrect) {
        readRaw++;
        readWeighted += weight;
      }
    } else if (q.section === 'listening') {
      listenTotal++;
      if (isCorrect) listenRaw++;
    }
  }

  const langScore = Math.round((langRaw / Math.max(1, langTotal)) * 60);
  const readScore = Math.min(60, Math.round(readWeighted));
  const listenScore = Math.round((listenRaw / Math.max(1, listenTotal)) * 60);
  const totalScore = langScore + readScore + listenScore;

  // N4 official pass rule: Total >= 90/180, Combined (Language + Reading) >= 38/120, Listening >= 19/60
  // N3 official pass rule: Total >= 95/180, and each of the 3 sections >= 19/60
  const passed =
    appState.level === 'N4'
      ? totalScore >= 90 && langScore + readScore >= 38 && listenScore >= 19
      : totalScore >= 95 && langScore >= 19 && readScore >= 19 && listenScore >= 19;

  return {
    langScore,
    readScore,
    listenScore,
    totalScore,
    passed,
    langRaw,
    langTotal,
    readRaw,
    readTotal,
    listenRaw,
    listenTotal,
    mondaiStats
  };
}

// Format seconds as MM:SS
function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

// Escape HTML
function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Japanese Word Segmentation -> Direct 1-Tap jpdb.io Link
const segmenter =
  typeof Intl !== 'undefined' && Intl.Segmenter
    ? new Intl.Segmenter('ja', { granularity: 'word' })
    : null;

function jpdbUrl(word) {
  return `https://jpdb.io/search?q=${encodeURIComponent(word)}&lang=english#a`;
}

function tokenizePlainSegment(text) {
  if (!text) return '';
  if (!segmenter) {
    return `<a class="jp-word" href="${jpdbUrl(text)}" target="_blank" rel="noopener noreferrer">${esc(
      text
    )}</a>`;
  }
  const rawSegs = [...segmenter.segment(text)];
  let html = '';

  for (const s of rawSegs) {
    const segText = s.segment;
    const isJapaneseWord =
      s.isWordLike && /[\u3040-\u30ff\u4e00-\u9faf]/.test(segText);

    if (!isJapaneseWord) {
      html += esc(segText);
      continue;
    }

    html += `<a class="jp-word" href="${jpdbUrl(
      segText
    )}" target="_blank" rel="noopener noreferrer">${esc(segText)}</a>`;
  }
  return html;
}

// Tokenize text that may contain <u>...</u> underline tags or newlines
function renderClickableJapanese(text) {
  if (!text) return '';
  const parts = String(text).split(/(<u>[\s\S]*?<\/u>)/g);
  return parts
    .map(part => {
      if (part.startsWith('<u>') && part.endsWith('</u>')) {
        const inner = part.slice(3, -4);
        return `<u>${tokenizePlainSegment(inner)}</u>`;
      }
      return part
        .split('\n')
        .map(line => tokenizePlainSegment(line))
        .join('<br/>');
    })
    .join('');
}

// Determine which day is the "Recommended / Current Day"
function getRecommendedDayNum() {
  const examsData = getCurrentExams();
  if (!examsData.length) return 1;
  // 1. Any day currently in_progress
  for (const exam of examsData) {
    const st = getDayState(exam.day);
    if (st.status === 'in_progress') return exam.day;
  }
  // 2. First uncompleted day
  for (const exam of examsData) {
    const st = getDayState(exam.day);
    if (st.status !== 'completed') return exam.day;
  }
  return examsData.length;
}

// Timer Management (100% Automatic: pauses when leaving tab/app or closing browser, resumes on return)
let currentAudioEl = null;

function isTabActivelyFocused() {
  return !document.hidden && document.hasFocus();
}

// Compute booklet-specific or 30-min weighted question progress % & time target
function getPacingConfig(exam, st) {
  if (exam?.format === 'full') {
    const bId = appState.activeBooklet || 1;
    const bMeta = exam.booklets?.find(b => b.id === bId) || { id: 1, durationSeconds: 1800, startQ: 1, endQ: 35 };
    const totalSec = bMeta.durationSeconds;
    const remSec = st.bookletTimers ? st.bookletTimers[bId] ?? totalSec : totalSec;
    const elapsed = Math.max(0, totalSec - remSec);
    const ans = st.answers || {};

    let bAnswered = 0;
    const bTotal = bMeta.endQ - bMeta.startQ + 1;
    let qPct = 0;

    for (let q = bMeta.startQ; q <= bMeta.endQ; q++) {
      if (ans[q] !== undefined) {
        bAnswered++;
        if (bId === 1) {
          // 30m Vocab: M1-M2 (Q1-14, 10m=33.3%), M3 (Q15-25, 10m=33.3%), M4-M5 (Q26-35, 10m=33.3%)
          if (q <= 14) qPct += 33.33 / 14;
          else if (q <= 25) qPct += 33.33 / 11;
          else qPct += 33.34 / 10;
        } else if (bId === 2) {
          // 70m Grammar+Reading (2-Timestamp Plan):
          // Grammar Q36-57 (17m = 24.3%), M7 Flyer Q72-73 (6m = 8.6%), M4-M5 Q58-67 (30m = 42.8%), M6 Long Q68-71 (17m = 24.3%)
          if (q <= 57) qPct += 24.29 / 22;
          else if (q >= 72) qPct += 8.57 / 2;
          else if (q <= 67) qPct += 42.86 / 10;
          else qPct += 24.28 / 4;
        } else {
          // 40m Listening: M1 (Q74-79, 10m=25%), M2-M3 (Q80-88, 14m=35%), M4-M5 3-opt (Q89-101, 16m=40%)
          if (q <= 79) qPct += 25 / 6;
          else if (q <= 88) qPct += 35 / 9;
          else qPct += 40 / 13;
        }
      }
    }

    let targetText = '';
    let ticks = [];
    let zones = [];
    if (bId === 1) {
      if (elapsed < 600) targetText = 'Booklet 1 Target: M1–M2 Kanji (by 20:00 left / 10m)';
      else if (elapsed < 1200) targetText = 'Booklet 1 Target: M3 Context (by 10:00 left / 20m)';
      else targetText = 'Booklet 1 Target: M4–M5 Synonyms/Usage (finish by 00:00)';
      ticks = [33.33, 66.67];
      zones = [
        { w: 33.33, text: 'M1–M2 漢字 · <b>by 10m</b>' },
        { w: 33.33, text: 'M3 文脈 · <b>by 20m</b>' },
        { w: 33.34, text: 'M4–M5 類義/用法 · <b>by 30m</b>' }
      ];
    } else if (bId === 2) {
      if (elapsed < 1020) targetText = '⏱ TIMESTAMP 1: Grammar Q36–57 (HARD STOP at 53:00 left / 17m!)';
      else if (elapsed < 1380) targetText = '⚡ TIMESTAMP 2: Jump to M7 Flyer Q72–73 FIRST (by 47:00 left / 23m)';
      else if (elapsed < 3180) targetText = 'Target: Reading M4 Short → M5 Medium Q58–67 (by 17:00 left)';
      else targetText = 'Target: Reading M6 Long Q68–71 + Review (finish by 00:00)';
      ticks = [24.29, 32.86, 75.71];
      zones = [
        { w: 24.29, text: '文法 Q36–57 · <b>17m STOP</b>' },
        { w: 8.57, text: '<b>M7</b> 23m' },
        { w: 42.85, text: '短文/中文 Q58–67 · <b>by 53m</b>' },
        { w: 24.29, text: '長文 Q68–71 · <b>by 70m</b>' }
      ];
    } else {
      if (elapsed < 600) targetText = 'Listening M1 Task (85% 1st-proposal trap · prefer 2/3 on ties)';
      else if (elapsed < 1440) targetText = 'Listening M2–M3 Point/Gist (listen for 実は/でも · prefer 2/3)';
      else targetText = 'Listening M4–M5 (3 OPTIONS ONLY — NEVER 4! Drop echo word)';
      ticks = [25, 60];
      zones = [
        { w: 25, text: 'M1 課題 (4択) · <b>10m</b>' },
        { w: 35, text: 'M2–M3 (4択) · <b>24m</b>' },
        { w: 40, text: 'M4–M5 (<b>3択のみ!</b>) · <b>40m</b>' }
      ];
    }

    return {
      totalSec,
      remSec,
      elapsed,
      totalMins: Math.round(totalSec / 60),
      qPct: Math.min(100, Math.round(qPct * 10) / 10),
      timePct: Math.min(100, (elapsed / totalSec) * 100),
      answeredLabel: `${bAnswered} / ${bTotal}`,
      targetText,
      ticks,
      zones
    };
  }

  // Standard 30-Minute Paper (N4)
  const totalSec = 1800;
  const remSec = st.remainingSeconds ?? 1800;
  const elapsed = Math.max(0, totalSec - remSec);
  let qPct = 0;
  let answeredCount = 0;
  for (const k of Object.keys(st.answers || {})) {
    const q = Number(k);
    answeredCount++;
    if (q >= 1 && q <= 7) qPct += 23.3333 / 7;
    else if (q >= 8 && q <= 12) qPct += 16.6667 / 5;
    else if (q >= 13 && q <= 16) qPct += 33.3333 / 4;
    else if (q >= 17 && q <= 20) qPct += 26.6667 / 4;
  }
  let targetText = 'Target: 聴解 Q17–20 (Finish by 00:00 / 30m)';
  if (elapsed < 420) targetText = 'Target: 語彙 Q1–7 (Finish by 23:00 left / 7m)';
  else if (elapsed < 720) targetText = 'Target: 文法 Q8–12 (Finish by 18:00 left / 12m)';
  else if (elapsed < 1320) targetText = 'Target: 読解 Q13–16 (Finish by 08:00 left / 22m)';

  return {
    totalSec,
    remSec,
    elapsed,
    totalMins: 30,
    qPct: Math.min(100, Math.round(qPct * 10) / 10),
    timePct: Math.min(100, (elapsed / totalSec) * 100),
    answeredLabel: `${answeredCount} / ${exam?.totalQuestions || 20}`,
    targetText,
    ticks: [23.33, 40.0, 73.33],
    zones: [
      { w: 23.33, text: '語彙 Q1–7 · <b>by 7m</b>' },
      { w: 16.67, text: '文法 Q8–12 · <b>by 12m</b>' },
      { w: 33.33, text: '読解 Q13–16 · <b>by 22m</b>' },
      { w: 26.67, text: '聴解 Q17–20 · <b>by 30m</b>' }
    ]
  };
}

function updateTimerBadgeDom() {
  if (!appState.currentExamDay) return;
  const exam = getExamByDay(appState.currentExamDay);
  if (!exam) return;
  const cur = getDayState(appState.currentExamDay);
  const pc = getPacingConfig(exam, cur);

  const timerEl = document.getElementById('live-timer-val');
  const boxEl = document.getElementById('live-timer-box');
  if (timerEl) {
    timerEl.textContent = formatTime(pc.remSec);
  }
  if (boxEl) {
    boxEl.classList.toggle('paused', appState.timerPaused);
    boxEl.classList.toggle('urgent', pc.remSec < 300);
  }

  const timeFillEl = document.getElementById('live-time-bar-fill');
  if (timeFillEl) {
    timeFillEl.style.width = `${pc.timePct.toFixed(1)}%`;
    timeFillEl.classList.toggle('behind', pc.timePct > pc.qPct + 6);
  }

  const timeLabelEl = document.getElementById('live-time-bar-label');
  if (timeLabelEl) {
    timeLabelEl.textContent = `⏱ ${Math.floor(pc.elapsed / 60)}m / ${pc.totalMins}m`;
  }

  const targetEl = document.getElementById('live-pace-target-text');
  if (targetEl) {
    targetEl.textContent = pc.targetText;
  }
}

function startExamTimer(dayNum) {
  stopExamTimer();
  const exam = getExamByDay(dayNum);
  const st = getDayState(dayNum);
  if (st.status === 'completed') return;
  if (st.status === 'not_started') {
    st.status = 'in_progress';
    saveStore();
  }
  appState.timerPaused = !isTabActivelyFocused();
  appState.timerInterval = setInterval(() => {
    if (appState.activeTab !== 'exam' || !appState.currentExamDay) return;
    const activeNow = isTabActivelyFocused();
    if (!activeNow) {
      if (!appState.timerPaused) {
        appState.timerPaused = true;
        saveStore();
        updateTimerBadgeDom();
      }
      return;
    }
    if (appState.timerPaused) {
      appState.timerPaused = false;
      updateTimerBadgeDom();
    }
    const cur = getDayState(appState.currentExamDay);
    if (cur.status === 'completed') {
      stopExamTimer();
      return;
    }
    if (exam?.format === 'full' && cur.bookletTimers) {
      const bId = appState.activeBooklet || 1;
      if (cur.bookletTimers[bId] > 0) {
        cur.bookletTimers[bId]--;
        cur.remainingSeconds =
          (cur.bookletTimers[1] || 0) + (cur.bookletTimers[2] || 0) + (cur.bookletTimers[3] || 0);
        updateTimerBadgeDom();
        if (cur.bookletTimers[bId] % 5 === 0) saveStore();
      }
    } else if (cur.remainingSeconds > 0) {
      cur.remainingSeconds--;
      updateTimerBadgeDom();
      if (cur.remainingSeconds % 5 === 0) {
        saveStore();
      }
    }
  }, 1000);
}

function stopExamTimer() {
  if (appState.timerInterval) {
    clearInterval(appState.timerInterval);
    appState.timerInterval = null;
  }
  saveStore();
}

function stopAllAudio() {
  if (currentAudioEl) {
    currentAudioEl.pause();
    currentAudioEl.currentTime = 0;
    currentAudioEl = null;
  }
  appState.playingQuestion = null;
}

// Automatically pause & save timer immediately when switching tabs (e.g. jpdb.io), locking phone, or closing browser
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    appState.timerPaused = true;
    saveStore();
    updateTimerBadgeDom();
  } else if (appState.activeTab === 'exam' && appState.currentExamDay) {
    appState.timerPaused = false;
    updateTimerBadgeDom();
  }
});

window.addEventListener('blur', () => {
  appState.timerPaused = true;
  saveStore();
  updateTimerBadgeDom();
});

window.addEventListener('focus', () => {
  if (!document.hidden && appState.activeTab === 'exam' && appState.currentExamDay) {
    appState.timerPaused = false;
    updateTimerBadgeDom();
  }
});

window.addEventListener('pagehide', () => {
  appState.timerPaused = true;
  saveStore();
});

window.addEventListener('beforeunload', () => {
  saveStore();
});

// Web Audio Chime + Pre-generated MP3 Dialogue Player
function playExamChime() {
  return new Promise(resolve => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return resolve();
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      const playTone = (freq, start, dur) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.15, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + dur);
      };
      playTone(659.25, now, 0.35); // E5
      playTone(523.25, now + 0.35, 0.55); // C5
      setTimeout(() => {
        ctx.close().catch(() => {});
        resolve();
      }, 950);
    } catch {
      resolve();
    }
  });
}

async function togglePlayListeningQuestion(q) {
  if (appState.playingQuestion === q.qNum) {
    stopAllAudio();
    renderApp();
    return;
  }

  stopAllAudio();
  appState.playingQuestion = q.qNum;
  renderApp();

  await playExamChime();
  if (appState.playingQuestion !== q.qNum) return;

  const audioSrc = q.audioFile || `./audio/d${appState.currentExamDay}-q${q.qNum}.mp3`;
  const audio = new Audio(audioSrc);
  currentAudioEl = audio;

  audio.onended = () => {
    if (appState.playingQuestion === q.qNum) {
      appState.playingQuestion = null;
      currentAudioEl = null;
      renderApp();
    }
  };

  audio.onerror = () => {
    appState.playingQuestion = null;
    currentAudioEl = null;
    appState.openTranscripts[q.qNum] = true;
    renderApp();
  };

  try {
    await audio.play();
  } catch {
    appState.playingQuestion = null;
    currentAudioEl = null;
    appState.openTranscripts[q.qNum] = true;
    renderApp();
  }
}

// Render Screen 1: Daily Exam List (Nov 2 -> Dec 6)
function renderDailyListScreen() {
  const examsData = getCurrentExams();
  if (appState.loadingExams || !examsData.length) {
    return `<div class="hero-banner"><b>Loading JLPT ${appState.level} Daily Exam Papers...</b></div>`;
  }
  const passMark = getPassMark();
  const recDayNum = getRecommendedDayNum();
  const recExam = examsData.find(e => e.day === recDayNum) || examsData[0];
  const recState = getDayState(recExam.day);
  const recAnsweredCount = Object.keys(recState.answers).length;

  let completedCount = 0;
  let totalScoreSum = 0;
  let passCount = 0;

  for (const ex of examsData) {
    const st = getDayState(ex.day);
    if (st.status === 'completed' && st.score) {
      completedCount++;
      totalScoreSum += st.score.totalScore;
      if (st.score.passed) passCount++;
    }
  }
  const avgScore = completedCount > 0 ? Math.round(totalScoreSum / completedCount) : null;

  const isFullSuite = examsData[0]?.format === 'full';
  const totalPapersCount = examsData.length;

  let heroActionBtn = '';
  if (recState.status === 'in_progress') {
    heroActionBtn = `<button class="btn-primary btn-resume" data-action="open-exam" data-day="${recExam.day}">
      ▶ Resume ${appState.level} Paper #${recExam.day} (Q${recState.lastQuestion || 1} · ${recAnsweredCount}/${recExam.totalQuestions} · ${formatTime(recState.remainingSeconds)} left)
    </button>`;
  } else {
    heroActionBtn = `<button class="btn-primary" data-action="open-exam" data-day="${recExam.day}">
      ▶ Start ${appState.level} Paper #${recExam.day} (${isFullSuite ? 'Full 140m · 101 Qs' : '30 min · 20 Qs'})
    </button>`;
  }

  const daysCardsHtml = examsData
    .map(exam => {
      const st = getDayState(exam.day);
      const answeredCount = Object.keys(st.answers).length;
      const pct = Math.round((answeredCount / exam.totalQuestions) * 100);
      const isCurrent = exam.day === recDayNum;
      const isFull = exam.format === 'full';

      let badgeHtml = isFull
        ? `<span class="badge badge-not-started">Full Exam · 140 min (30m + 70m + 40m)</span>`
        : `<span class="badge badge-not-started">Not Started · 30:00</span>`;
      let scoreSummaryHtml = isFull
        ? `<span>101 Qs (Booklet 1: Vocab 35 · Booklet 2: Grammar 22 + Reading 16 · Booklet 3: Listening 28)</span>`
        : `<span>20 Questions (Vocab 7 · Grammar 5 · Reading 4 · Listening 4)</span>`;
      let actionButtonsHtml = `<button class="btn-primary" data-action="open-exam" data-day="${exam.day}">${
        isFull ? 'Start Full Paper' : 'Start 30m Paper'
      }</button>`;

      if (st.status === 'in_progress') {
        badgeHtml = `<span class="badge badge-progress">In Progress · ${answeredCount}/${exam.totalQuestions} Answered · ${formatTime(
          st.remainingSeconds
        )} left</span>`;
        scoreSummaryHtml = `<span>Paused at Question ${st.lastQuestion || 1}${
          isFull ? ` (Booklet ${st.lastBooklet || 1})` : ''
        } — Ready to resume anytime</span>`;
        actionButtonsHtml = `<button class="btn-primary btn-resume" data-action="open-exam" data-day="${exam.day}">Resume (Q${
          st.lastQuestion || 1
        }) →</button>`;
      } else if (st.status === 'completed' && st.score) {
        const sc = st.score;
        badgeHtml = sc.passed
          ? `<span class="badge badge-pass">PASS 合格 · ${sc.totalScore} / 180</span>`
          : `<span class="badge badge-fail">SCORE · ${sc.totalScore} / 180 (Need ${passMark})</span>`;
        scoreSummaryHtml = `<span>言語知識 <b>${sc.langScore}/60</b> (${sc.langRaw}/${sc.langTotal}) · 読解 <b>${sc.readScore}/60</b> (${sc.readRaw}/${sc.readTotal}) · 聴解 <b>${sc.listenScore}/60</b> (${sc.listenRaw}/${sc.listenTotal})</span>`;
        actionButtonsHtml = `
          <button class="btn-secondary" data-action="open-exam" data-day="${exam.day}">🎯 Review & Tips</button>
          <button class="btn-secondary" data-action="reset-day" data-day="${exam.day}" title="Reset and retake this paper">Retake</button>
        `;
      }

      return `
        <div class="day-card ${isCurrent ? 'is-current' : ''} ${
          st.status === 'completed' ? 'is-completed' : ''
        }">
          <div class="day-left">
            <div class="day-num-box">
              <span class="d-small">${appState.level} #</span>
              <span class="d-big">${exam.day}</span>
            </div>
            <div class="day-info">
              <div class="day-date-row">
                <span class="day-date-title">${esc(exam.labelEn)}</span>
                <span class="day-date-ja">${esc(exam.labelJa)}</span>
                ${badgeHtml}
              </div>
              <div class="day-meta-row">
                ${scoreSummaryHtml}
              </div>
              <div class="day-progress-bar">
                <div class="day-progress-fill ${
                  st.status === 'completed' ? 'done' : ''
                }" style="width: ${st.status === 'completed' ? 100 : pct}%"></div>
              </div>
            </div>
          </div>
          <div class="day-actions">
            ${actionButtonsHtml}
          </div>
        </div>
      `;
    })
    .join('');

  return `
    <div class="hero-banner">
      <div class="hero-top">
        <div>
          <span class="hero-eyebrow">${
            isFullSuite
              ? `FINAL WEEK SPRINT · 11 FULL-LENGTH JLPT ${appState.level} PAPERS (140 MIN · 101 QS)`
              : `NEXT UP · 30-MINUTE SCALED JLPT ${appState.level} EXAM`
          }</span>
          <h1 class="hero-title">${esc(recExam.labelEn)}（${esc(recExam.labelJa)}）</h1>
          <p class="hero-desc">
            ${
              isFullSuite
                ? `Authentic 3-booklet JLPT N3 exam simulation (<b>30m Vocab + 70m Grammar/Reading + 40m Listening</b>). Do 1 booklet at a time or all 3 together—timer auto-pauses when you leave the tab, and grading unlocks full <b>Exam Strategy Tips & Elimination Reviews</b>.`
                : `20 exam-style questions in 30 minutes. Start and stop whenever you want—timer auto-pauses when you leave the tab. Tap any Japanese word to open it in <b>jpdb.io</b>.`
            }
          </p>
        </div>
        <div style="display:flex; flex-direction:column; gap:0.45rem; align-items:flex-end;">
          ${heroActionBtn}
          <button class="btn-secondary" style="font-size:0.75rem; padding:0.3rem 0.65rem;" data-action="share-level-link">
            🔗 Copy Direct ${appState.level === 'N3' ? 'N4 (Friend)' : 'N3'} Link
          </button>
        </div>
      </div>
      <div class="hero-stats">
        <div class="stat-pill">
          <div class="stat-label">${appState.level} PAPERS COMPLETED</div>
          <div class="stat-val">${completedCount} / ${totalPapersCount} Papers</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">AVERAGE SCORE</div>
          <div class="stat-val">${avgScore !== null ? `${avgScore} / 180` : '— / 180'}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">PASS RATE (≥${passMark}/180)</div>
          <div class="stat-val">${completedCount > 0 ? `${passCount} / ${completedCount} Passed` : '—'}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">EXAM DAY</div>
          <div class="stat-val">Sun, 6 Dec 2026</div>
        </div>
      </div>
    </div>

    <div class="days-grid">
      ${daysCardsHtml}
    </div>

    <div class="exam-day-milestone">
      <div>
        <div style="font-size:0.75rem; font-weight:800; color:#fcd34d; letter-spacing:0.06em;">TARGET EXAM DAY · SUNDAY DEC 6</div>
        <div style="font-size:1.2rem; font-weight:900; font-family:var(--font-serif);">Sunday, 6 December 2026（12月6日・日曜日）</div>
        <div style="font-size:0.84rem; color:#d4d4d8; margin-top:0.15rem;">
          Official JLPT ${appState.level} Test Day · Pass Mark: ${passMark} / 180 Total (Safe Raw Targets: 35/57 LK · 10/16 Reading · 19/28 Listening)
        </div>
      </div>
      <button class="btn-secondary" data-action="switch-tab" data-tab="progress">
        📈 View ${appState.level} Score Trend
      </button>
    </div>
  `;
}

// Render Screen 2: Authentic JLPT Exam Paper View (Supports 3-Booklet Full N3 & 30m N4)
function renderExamPaperScreen() {
  const examsData = getCurrentExams();
  if (!examsData.length) return '';
  const exam = examsData.find(e => e.day === appState.currentExamDay) || examsData[0];
  const st = getDayState(exam.day);
  const isCompleted = st.status === 'completed';
  const isFull = exam.format === 'full';
  const activeBooklet = isFull ? appState.activeBooklet || st.lastBooklet || 1 : null;
  const answeredCount = Object.keys(st.answers).length;
  const passMark = getPassMark();

  // Group questions by Section & Mondai (filter to active booklet in Full-Length mode)
  let lastSection = null;
  let lastMondaiId = null;

  const sectionHeaders = isFull
    ? {
        vocab: {
          title: '第1冊：言語知識（文字・語彙）',
          meta: '試験時間：30分（全35問 · Q1〜Q35）'
        },
        grammar: {
          title: '第2冊：言語知識（文法）・読解 【文法】',
          meta: '目標時間：17分以内！（全22問 · Q36〜Q57）'
        },
        reading: {
          title: '第2冊：言語知識（文法）・読解 【読解】',
          meta: '目標時間：53分（全16問 · Q58〜Q73 · ※まずQ72–73 情報検索から！）'
        },
        listening: {
          title: '第3冊：聴解（リスニング）',
          meta: '試験時間：40分（全28問 · Q74〜Q101 · M4/M5は3択のみ！）'
        }
      }
    : {
        vocab: {
          title: '第1部：言語知識（文字・語彙）',
          meta: '目安時間：7分（全7問 · Q1〜Q7）'
        },
        grammar: {
          title: '第2部：言語知識（文法）・読解 【文法】',
          meta: '目安時間：5分（全5問 · Q8〜Q12）'
        },
        reading: {
          title: '第2部：言語知識（文法）・読解 【読解】',
          meta: '目安時間：10分（全4問 · Q13〜Q16）'
        },
        listening: {
          title: '第3部：聴解（リスニング）',
          meta: '目安時間：8分（全4問 · Q17〜Q20）'
        }
      };

  const visibleQuestions = isFull
    ? exam.questions.filter(q => q.booklet === activeBooklet)
    : exam.questions;

  let questionsHtml = '';

  for (const q of visibleQuestions) {
    if (q.section !== lastSection) {
      lastSection = q.section;
      const sh = sectionHeaders[q.section];
      questionsHtml += `
        <div class="section-divider-banner" id="sec-${q.section}">
          <span>${esc(sh.title)}</span>
          <span style="font-size:0.78rem; font-weight:600; color:#d4d4d8;">${esc(sh.meta)}</span>
        </div>
      `;
    }

    if (q.mondaiId !== lastMondaiId) {
      lastMondaiId = q.mondaiId;
      questionsHtml += `
        <div class="mondai-header">
          ${renderClickableJapanese(q.mondaiTitle)}
        </div>
      `;
    }

    // Render shared or individual reading/cloze passage if present
    if (q.passageText || q.passageTable) {
      const grpId = q.passageGroupId || `q${q.qNum}`;
      const hl = appState.activeStepHighlight;
      let paperSpotStep = null;
      let paperSpotKind = 'A';
      let paperSpotQuotes = [];
      let paperSpotReturnId = '';
      if (hl && hl.targetKey.startsWith('paper-q')) {
        const hlQNum = Number(hl.targetKey.slice('paper-q'.length));
        const hlQ = exam.questions.find(x => x.qNum === hlQNum);
        const hlWt = getQuestionWalkthrough(hlQ);
        if (hlQ && hlWt && (hlQ.qNum === q.qNum || (q.passageGroupId && hlQ.passageGroupId === q.passageGroupId))) {
          paperSpotStep = hl.step;
          paperSpotKind = hlWt.kind;
          paperSpotQuotes = extractStepQuotes(hlWt, hl.step);
          paperSpotReturnId = hl.returnId;
        }
      }
      const spotOnStep2 = paperSpotStep === 2;
      const spotOnStep3 = paperSpotStep === 3;
      const spotPassageText = (paperSpotKind === 'A' && spotOnStep2) || (paperSpotKind !== 'A' && (spotOnStep2 || spotOnStep3));
      const spotNotesText = (paperSpotKind === 'A' && spotOnStep3) || (paperSpotKind !== 'A' && (spotOnStep2 || spotOnStep3));

      const titleBar = q.passageTitle
        ? `<div class="passage-title-bar">${renderClickableJapanese(q.passageTitle)}</div>`
        : '';
      const labelPrefix = q.passageLabel ? `<b>${esc(q.passageLabel)}</b> ` : '';
      const paragraphs = (q.passageText || '')
        .split(/\n\n+/)
        .filter(Boolean)
        .map(
          (p, idx) =>
            `<p class="passage-paragraph">${idx === 0 ? labelPrefix : ''}${
              spotPassageText
                ? renderTextWithSpotHighlights(p, paperSpotQuotes)
                : renderClickableJapanese(p)
            }</p>`
        )
        .join('');

      let tableHtml = '';
      if (q.passageTable) {
        const ths = q.passageTable.headers
          .map(h => {
            const hit = paperSpotKind === 'A' && spotOnStep2 && hasAnyQuoteMatch(h, paperSpotQuotes);
            return `<th class="${hit ? 'step-spot-cell' : ''}">${
              paperSpotKind === 'A' && spotOnStep2 ? renderTextWithSpotHighlights(h, paperSpotQuotes) : renderClickableJapanese(h)
            }</th>`;
          })
          .join('');
        const trs = q.passageTable.rows
          .map(
            row =>
              `<tr>${row
                .map(cell => {
                  const hit = paperSpotKind === 'A' && spotOnStep2 && hasAnyQuoteMatch(cell, paperSpotQuotes);
                  return `<td class="${hit ? 'step-spot-cell' : ''}">${
                    paperSpotKind === 'A' && spotOnStep2 ? renderTextWithSpotHighlights(cell, paperSpotQuotes) : renderClickableJapanese(cell)
                  }</td>`;
                })
                .join('')}</tr>`
          )
          .join('');
        tableHtml = `
          ${paperSpotKind === 'A' && spotOnStep2 ? renderSpotBanner(2, paperSpotReturnId, 'A') : ''}
          <div id="paper-table-${esc(grpId)}" class="info-table-wrap ${paperSpotKind === 'A' && spotOnStep2 ? 'step-spot-focus' : ''}">
            <table class="info-table">
              <thead><tr>${ths}</tr></thead>
              <tbody>${trs}</tbody>
            </table>
          </div>
        `;
      }

      const notesHtml = q.passageNotes
        ? `${paperSpotKind === 'A' && spotOnStep3 ? renderSpotBanner(3, paperSpotReturnId, 'A') : ''}<div id="paper-notes-${esc(
            grpId
          )}" class="passage-notes ${paperSpotKind === 'A' && spotOnStep3 ? 'step-spot-focus' : ''}">${
            spotNotesText
              ? renderTextWithSpotHighlights(q.passageNotes, paperSpotQuotes)
              : renderClickableJapanese(q.passageNotes)
          }</div>`
        : '';

      questionsHtml += `
        ${paperSpotKind !== 'A' && (spotOnStep2 || spotOnStep3) ? renderSpotBanner(paperSpotStep, paperSpotReturnId, paperSpotKind) : ''}
        <div id="paper-passage-${esc(grpId)}" class="reading-passage-box style-${q.passageStyle || 'essay'} ${
          paperSpotKind !== 'A' && (spotOnStep2 || spotOnStep3) ? 'step-spot-focus' : ''
        }">
          ${titleBar}
          ${paragraphs}
          ${tableHtml}
          ${notesHtml}
        </div>
      `;
    }

    // Listening Audio Box (Real Pre-Generated Japanese Neural MP3 Audio)
    let listeningBoxHtml = '';
    if (q.section === 'listening') {
      const isPlaying = appState.playingQuestion === q.qNum;
      const showScript = isCompleted || !!appState.openTranscripts[q.qNum];
      const audioSrc = q.audioFile || `./audio/d${exam.day}-q${q.qNum}.mp3`;
      const dialogueRows = (q.dialogue || [])
        .map(
          line => `
          <div class="dialogue-line">
            <span class="speaker-tag">${line.speaker === 'M' ? '男 (Male)' : '女 (Female)'}</span>
            ${renderClickableJapanese(line.text)}
          </div>
        `
        )
        .join('');

      listeningBoxHtml = `
        <div class="listening-box">
          <div style="font-size:0.84rem; color:var(--ink-muted); margin-bottom:0.45rem;">
            🎧 <b>状況：</b>${renderClickableJapanese(q.listeningIntro)}
          </div>
          <div class="listening-controls">
            <button class="btn-audio ${isPlaying ? 'playing' : ''}" data-action="play-audio" data-qnum="${
              q.qNum
            }">
              ${isPlaying ? '⏹ 音声を停止 (Stop Audio)' : '▶ 会話音声を再生 (Play Dialogue MP3)'}
            </button>
            <audio controls preload="none" src="${esc(audioSrc)}" style="height:32px; max-width:240px;"></audio>
            <button class="btn-secondary" data-action="toggle-script" data-qnum="${q.qNum}">
              ${showScript ? 'スクリプトを隠す (Hide Text)' : '📖 スクリプトを見る (Show Dialogue Text)'}
            </button>
          </div>
          ${
            showScript
              ? `<div class="dialogue-transcript">
                  ${dialogueRows}
                </div>`
              : ''
          }
        </div>
      `;
    }

    // Star (★) Interactive Sentence Scramble Slot Helper
    let starBuilderHtml = '';
    if (q.type === 'star') {
      const currentSlots = st.starSlots[q.qNum] || [null, null, null, null];
      const slotBoxes = [0, 1, 2, 3]
        .map(slotIdx => {
          const isStar = slotIdx + 1 === q.starPosition;
          const optIdx = currentSlots[slotIdx];
          const label =
            optIdx !== null && optIdx !== undefined
              ? `${optIdx + 1}. ${q.options[optIdx]}`
              : isStar
              ? '★'
              : `Slot ${slotIdx + 1}`;
          return `<span class="star-slot ${isStar ? 'is-star' : ''}" data-action="clear-star-slot" data-qnum="${
            q.qNum
          }" data-slot="${slotIdx}" title="Tap to clear slot">${esc(label)}</span>`;
        })
        .join('');

      const fragButtons = q.options
        .map(
          (opt, idx) =>
            `<button class="btn-secondary" style="padding:0.22rem 0.55rem; font-size:0.78rem;" data-action="add-star-frag" data-qnum="${
              q.qNum
            }" data-optidx="${idx}">+${idx + 1}: ${esc(opt)}</button>`
        )
        .join(' ');

      starBuilderHtml = `
        <div class="star-builder-box">
          <div style="font-size:0.75rem; font-weight:700; color:var(--ink-muted); margin-bottom:0.3rem;">
            ★ Sentence Scramble Helper (Tap fragments below to test order; slot ${q.starPosition} is ★):
          </div>
          <div class="star-slots-row">
            <span>${renderClickableJapanese(q.prefix)}</span>
            ${slotBoxes}
            <span>${renderClickableJapanese(q.suffix)}</span>
          </div>
          <div style="display:flex; gap:0.35rem; flex-wrap:wrap; align-items:center;">
            ${fragButtons}
            <button class="btn-secondary" style="padding:0.22rem 0.5rem; font-size:0.72rem;" data-action="reset-star" data-qnum="${
              q.qNum
            }">Clear</button>
          </div>
        </div>
      `;
    }

    const picked = st.answers[q.qNum];
    const compactGrid = q.options.every(o => o.length <= 16) ? 'compact-grid' : '';
    const hideReadingTarget = !isCompleted && q.hideTargetReading ? q.targetWord : null;

    const optionsHtml = q.options
      .map((optText, idx) => {
        const isSelected = picked === idx;
        const isElim = !isCompleted && !!st.eliminated?.[q.qNum]?.[idx];
        let rowClass = isSelected ? 'selected' : isElim ? 'eliminated' : '';
        if (isCompleted) {
          if (idx === q.answer) rowClass = 'graded-correct';
          else if (isSelected && idx !== q.answer) rowClass = 'graded-wrong';
        }

        // For 問題1 (Kanji Reading), options are hiragana readings of the target kanji; keep them clean
        const optionContentHtml =
          q.mondaiId === 'v-m1'
            ? esc(optText)
            : renderClickableJapanese(optText, { qNum: q.qNum, optionIdx: idx });

        return `
          <div class="option-row ${rowClass}">
            <button
              type="button"
              class="option-bubble"
              data-action="select-option"
              data-qnum="${q.qNum}"
              data-optidx="${idx}"
              aria-label="Select choice ${idx + 1}"
            >
              ${idx + 1}
            </button>
            <div class="option-text">
              ${optionContentHtml}
            </div>
            ${
              !isCompleted
                ? `<div class="option-actions">
                    <button
                      type="button"
                      class="option-elim-btn ${isElim ? 'active' : ''}"
                      data-action="toggle-elim-option"
                      data-qnum="${q.qNum}"
                      data-optidx="${idx}"
                      title="${isElim ? 'Restore choice' : 'Cross out / eliminate choice'}"
                      aria-label="${isElim ? 'Restore choice' : 'Eliminate choice'} ${idx + 1}"
                    >${isElim ? '↺' : '✕'}</button>
                    <button type="button" class="option-select-Action" data-action="select-option" data-qnum="${q.qNum}" data-optidx="${idx}">
                      ${isSelected ? '✓ Chosen' : 'Select'}
                    </button>
                  </div>`
                : idx === q.answer
                ? `<span class="badge badge-pass">✓ 正解</span>`
                : isSelected
                ? `<span class="badge badge-fail">✗ 選択</span>`
                : ''
            }
          </div>
        `;
      })
      .join('');

    let explanationHtml = '';
    if (isCompleted) {
      const isRight = picked === q.answer;
      const reasons = q.optionReasons || [];
      const eliminationRows = q.options
        .map((optText, idx) => {
          const isAns = idx === q.answer;
          const isUserWrong = picked === idx && !isAns;
          const itemClass = isAns ? 'elim-correct' : isUserWrong ? 'elim-user-wrong' : '';
          const userTag = isUserWrong
            ? ` <span class="badge badge-fail" style="margin-left:0.35rem;">✗ Your Pick</span>`
            : isAns && picked === idx
            ? ` <span class="badge badge-pass" style="margin-left:0.35rem;">✓ Your Pick</span>`
            : '';
          const reasonText = reasons[idx] || (isAns ? '✓ Correct choice.' : '✗ Distractor.');
          return `
            <div class="elimination-item ${itemClass}">
              <div>
                <b>Choice ${idx + 1}: 「${esc(optText.replace(/<\/?u>/g, ''))}」</b>${userTag}
              </div>
              <div style="margin-top:0.15rem; color:#27272a;">
                ${esc(reasonText)}
              </div>
            </div>
          `;
        })
        .join('');

      explanationHtml = `
        <div class="explanation-box ${isRight ? 'is-correct' : 'is-wrong'}">
          <div style="font-size:0.92rem; margin-bottom:0.35rem;">
            <b>${
              isRight
                ? `✓ Correct (正解：選択肢 ${q.answer + 1})`
                : picked !== undefined
                ? `✗ Incorrect (You picked ${picked + 1} · Correct Answer: Choice ${q.answer + 1})`
                : `✗ Unanswered (Correct Answer: Choice ${q.answer + 1})`
            }</b>
          </div>
          <div>${esc(q.explanation)}</div>
          ${renderStepByStepProcessHtml(q, {
            targetKey: `paper-q${q.qNum}`,
            returnId: `paper-wt-${q.qNum}`,
            promptId: `paper-prompt-${q.qNum}`,
            passageId: `paper-passage-${q.passageGroupId || `q${q.qNum}`}`,
            tableId: `paper-table-${q.passageGroupId || `q${q.qNum}`}`,
            notesId: `paper-notes-${q.passageGroupId || `q${q.qNum}`}`
          })}
          <div class="elimination-list">
            <div class="elimination-title">🔍 Why Choices 1–${q.options.length} Are Right or Wrong:</div>
            ${eliminationRows}
          </div>
        </div>
      `;
    }

    const paperHl = appState.activeStepHighlight;
    const paperWt = getQuestionWalkthrough(q);
    const isPaperPromptSpot = !!(
      paperHl &&
      paperHl.targetKey === `paper-q${q.qNum}` &&
      paperHl.step === 1 &&
      paperWt
    );
    const paperPromptQuotes = isPaperPromptSpot ? extractStepQuotes(paperWt, 1) : [];

    questionsHtml += `
      <div class="question-block" id="q-block-${q.qNum}">
        ${listeningBoxHtml}
        ${isPaperPromptSpot ? renderSpotBanner(1, paperHl.returnId, paperWt.kind) : ''}
        <div id="paper-prompt-${q.qNum}" class="question-prompt-row ${isPaperPromptSpot ? 'step-spot-focus' : ''}">
          <span class="q-number-box">${q.qNum}</span>
          <div class="q-prompt-text">
            ${
              isPaperPromptSpot
                ? renderTextWithSpotHighlights(q.prompt, paperPromptQuotes)
                : renderClickableJapanese(q.prompt, { hideReadingFor: hideReadingTarget })
            }
          </div>
        </div>
        ${starBuilderHtml}
        <div class="options-list ${compactGrid}">
          ${optionsHtml}
        </div>
        ${explanationHtml}
      </div>
    `;
  }

  // Question Jump Drawer HTML
  let jumpDrawerHtml = '';
  if (appState.showJumpDrawer) {
    const renderJumpRange = (label, startQ, endQ) => {
      let pills = '';
      for (let n = startQ; n <= endQ; n++) {
        const qObj = exam.questions[n - 1];
        if (!qObj) continue;
        const picked = st.answers[n];
        let cls = picked !== undefined ? 'answered' : '';
        if (isCompleted) {
          cls = picked === qObj.answer ? 'correct' : 'wrong';
        }
        pills += `<button class="q-jump-pill ${cls}" data-action="jump-to-q" data-qnum="${n}">${n}</button>`;
      }
      return `
        <div class="q-jump-section-label">${esc(label)}</div>
        <div class="q-jump-grid">${pills}</div>
      `;
    };

    const rangesHtml = isFull
      ? `
        ${renderJumpRange('第1冊：文字・語彙 (Booklet 1 · Vocab · Q1–Q35 · 30m)', 1, 35)}
        ${renderJumpRange('第2冊：文法 (Booklet 2 · Grammar · Q36–Q57 · ≤17m)', 36, 57)}
        ${renderJumpRange('第2冊：読解 (Booklet 2 · Reading · Q58–Q73 · 53m — Do Q72–73 FIRST!)', 58, 73)}
        ${renderJumpRange('第3冊：聴解 (Booklet 3 · Listening · Q74–Q101 · 40m)', 74, 101)}
      `
      : `
        ${renderJumpRange('第1部：文字・語彙 (Vocabulary · Q1–Q7 · ~7m)', 1, 7)}
        ${renderJumpRange('第2部：文法 (Grammar · Q8–Q12 · ~5m)', 8, 12)}
        ${renderJumpRange('第2部：読解 (Reading · Q13–Q16 · ~10m)', 13, 16)}
        ${renderJumpRange('第3部：聴解 (Listening · Q17–Q20 · ~8m)', 17, 20)}
      `;

    jumpDrawerHtml = `
      <div class="q-jump-drawer">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.35rem;">
          <b style="font-size:0.86rem;">Question Navigator (Tap to Jump · Progress Saved Automatically)</b>
          <button class="btn-secondary" style="padding:0.2rem 0.55rem;" data-action="toggle-jump-drawer">Close ✕</button>
        </div>
        ${rangesHtml}
      </div>
    `;
  }

  // Score Report Banner + Personalized Exam Strategy Coaching if Completed
  let scoreReportHtml = '';
  if (isCompleted && st.score) {
    const sc = st.score;
    const ms = sc.mondaiStats || {};
    const coachingBullets = [];

    if (isFull) {
      if (sc.readRaw < 10) {
        coachingBullets.push(
          `<b>Reading Bottleneck (${sc.readRaw}/16 raw — Safe Pass Target: ≥10/16):</b> Reading is the #1 N3 fail point (~3.5–4 scaled pts per question!). Enforce the <b>Minute-17 Hard Stop on Grammar</b> so you always keep 53 minutes for Reading.`
        );
      }
      if (ms['r-m7'] && ms['r-m7'].right < ms['r-m7'].total) {
        coachingBullets.push(
          `<b>Missed Flyer Points (M7 情報検索: ${ms['r-m7'].right}/${ms['r-m7'].total}):</b> Jump to M7 <b>FIRST at Minute 17</b> while fresh (~8 easy scaled pts!). Extract the 3–4 constraints first, then always read the <b>※ / ただし</b> footnotes.`
        );
      }
      if (ms['v-m1'] && ms['v-m1'].right < ms['v-m1'].total - 1) {
        coachingBullets.push(
          `<b>Kanji Reading 2×2 Grids (M1: ${ms['v-m1'].right}/${ms['v-m1'].total}):</b> 5/8 questions are exact <b>2×2 grids</b> (Left Kanji × Right Kanji). Solve the ONE kanji you know from speaking to kill 2 options instantly, and watch long vs. short vowels (う/い).`
        );
      }
      if (ms['g-m2'] && ms['g-m2'].right < ms['g-m2'].total - 1) {
        coachingBullets.push(
          `<b>★ Sentence Scramble (M2: ${ms['g-m2'].right}/${ms['g-m2'].total}):</b> Lock Slot 4 (Right Boundary) & Slot 1 (Left Boundary) first, then fuse any 2-tile fixed frame. Remember ★ sits in Slot 3 ~92% of the time on real N3.`
        );
      }
      if (ms['l-問題1'] && ms['l-問題1'].right < ms['l-問題1'].total - 1) {
        coachingBullets.push(
          `<b>Listening M1 Reversals (${ms['l-問題1'].right}/${ms['l-問題1'].total}):</b> The 1st action chronologically proposed in the dialogue is <b>wrong 85% of the time</b>. Lock onto <b>まず / 〜てから / その前に</b> — don't blindly pick the last thing mentioned at the end!`
        );
      }
      if (ms['l-問題5'] && ms['l-問題5'].right < ms['l-問題5'].total - 2) {
        coachingBullets.push(
          `<b>Listening M5 Quick Response (${ms['l-問題5'].right}/${ms['l-問題5'].total}):</b> Immediately cross out any reply awkwardly repeating a content word from the prompt (<b>86% wrong</b>), rest your finger over Column 4 (3 options only!), and trust your spoken ear.`
        );
      }
      if (coachingBullets.length === 0) {
        coachingBullets.push(
          `<b>Strong Paper!</b> You cleared the core accuracy targets across sections. Review any red-flagged questions below using each question's <b>🎯 Strategy Tip</b> and <b>Process of Elimination</b>.`
        );
      }
    }

    const coachingBoxHtml = isFull
      ? `
        <div class="coaching-summary-box">
          <h3>🎯 Post-Exam Strategy & Gaming Review (Based on Your Mistakes)</h3>
          <ul>
            ${coachingBullets.map(b => `<li>${b}</li>`).join('')}
          </ul>
          <details class="cheatsheet-details">
            <summary>⚡ Open Sunday Exam-Day Quick-Cheat Sheet (Data-Backed Tie-Breakers & Timing)</summary>
            <ul style="margin-top:0.45rem;">
              <li><b>Universal Tie-Breaker (ONLY on 50/50 or blind guesses — NEVER override a Japanese hunch!):</b> (1) Inside the <b>same 問題</b>, avoid repeating your previous confident answer (13.3% repeat rate; 0 four-in-a-row runs across 2,446 real Qs). (2) Written default: <b>3</b> (or <b>2</b> if previous was 3). (3) Listening M1–M3 (4-opt): prefer <b>2 or 3</b> (58.8% invariant). (4) Listening M4–M5 (3-opt ONLY): <b>NEVER mark 4</b>; default to <b>2</b>.</li>
              <li><b>Booklet 2 Two-Timestamp Plan (70 min):</b> Hard stop Grammar at <b>Minute 17</b> (bubble placeholder 3s on any unfinished Grammar Qs) → Jump straight to back page <b>M7 情報検索</b> (point at exact row numbers on the bubble sheet!) → Work <b>M4 → M5 → M6</b> with 47 mins left.</li>
              <li><b>Reading Myths to IGNORE:</b> Do <i>NOT</i> blindly delete <code>だけ/しか</code> (29% correct in N3!). Do <i>NOT</i> assume the longest option is right (only 17% correct!). Follow <b>Question First → 確かに A (Trap) → しかし / でも / つまり B (Answer)</b>.</li>
              <li><b>Safe Raw Pass Benchmarks (for 95+/180):</b> Language Knowledge <b>≥35/57</b> · Reading <b>≥10/16</b> (floor ≥8/16) · Listening <b>≥19/28</b> (floor ≥15/28).</li>
            </ul>
          </details>
        </div>
      `
      : '';

    scoreReportHtml = `
      <div class="score-report-card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
          <div>
            <span class="badge ${sc.passed ? 'badge-pass' : 'badge-fail'}" style="font-size:0.82rem; padding:0.22rem 0.65rem;">
              ${
                sc.passed
                  ? `合格圏 (PASSED · ≥${passMark}/180)`
                  : `不合格圏 (BELOW ${passMark}/180 PASS THRESHOLD)`
              }
            </span>
            <h2 style="margin:0.35rem 0 0; font-family:var(--font-serif); font-size:1.5rem;">
              JLPT ${appState.level} 総合得点：${sc.totalScore} / 180 点
            </h2>
          </div>
          <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
            <button class="btn-secondary" data-action="switch-tab" data-tab="progress">📈 View Score Graph</button>
            <button class="btn-secondary" data-action="reset-day" data-day="${exam.day}">Retake Paper</button>
          </div>
        </div>
        <div class="score-sections-grid">
          <div class="score-sec-box">
            <div style="font-size:0.74rem; color:var(--ink-muted); font-weight:700;">言語知識（文字・語彙・文法）</div>
            <div style="font-size:1.25rem; font-weight:900;">${sc.langScore} / 60 点</div>
            <div style="font-size:0.76rem; color:${sc.langScore >= 19 ? 'var(--pass)' : 'var(--fail)'};">
              Raw: ${sc.langRaw}/${sc.langTotal}${isFull ? ' (Safe ≥35)' : ''} · ${sc.langScore >= 19 ? '✓ ≥19' : '✗ <19'}
            </div>
          </div>
          <div class="score-sec-box">
            <div style="font-size:0.74rem; color:var(--ink-muted); font-weight:700;">読解（Reading Comprehension）</div>
            <div style="font-size:1.25rem; font-weight:900;">${sc.readScore} / 60 点</div>
            <div style="font-size:0.76rem; color:${sc.readScore >= 19 ? 'var(--pass)' : 'var(--fail)'};">
              Raw: ${sc.readRaw}/${sc.readTotal}${isFull ? ' (Safe ≥10)' : ''} · ${sc.readScore >= 19 ? '✓ ≥19' : '✗ <19'}
            </div>
          </div>
          <div class="score-sec-box">
            <div style="font-size:0.74rem; color:var(--ink-muted); font-weight:700;">聴解（Listening）</div>
            <div style="font-size:1.25rem; font-weight:900;">${sc.listenScore} / 60 点</div>
            <div style="font-size:0.76rem; color:${sc.listenScore >= 19 ? 'var(--pass)' : 'var(--fail)'};">
              Raw: ${sc.listenRaw}/${sc.listenTotal}${isFull ? ' (Safe ≥19)' : ''} · ${sc.listenScore >= 19 ? '✓ ≥19' : '✗ <19'}
            </div>
          </div>
        </div>
        ${coachingBoxHtml}
      </div>
    `;
  }

  const pc = getPacingConfig(exam, st);
  const isBehindPace = pc.timePct > pc.qPct + 6;
  const ticksHtml = pc.ticks.map(t => `<div class="pacing-tick" style="left:${t}%;"></div>`).join('');
  const zonesHtml = pc.zones
    .map(z => `<div class="pacing-zone-item" style="width:${z.w}%;">${z.text}</div>`)
    .join('');

  // 3-Booklet Switcher HTML for Full-Length N3 papers
  let bookletSwitcherHtml = '';
  if (isFull && exam.booklets) {
    const bBtns = exam.booklets
      .map(b => {
        let bDone = 0;
        const bCount = b.endQ - b.startQ + 1;
        for (let qn = b.startQ; qn <= b.endQ; qn++) {
          if (st.answers[qn] !== undefined) bDone++;
        }
        const shortName = b.id === 1 ? '1. Vocab 30m' : b.id === 2 ? '2. Gram+Read 70m' : '3. Listen 40m';
        return `<button type="button" class="booklet-tab-btn ${
          activeBooklet === b.id ? 'active' : ''
        }" data-action="switch-booklet" data-booklet="${b.id}">${shortName} (${bDone}/${bCount})</button>`;
      })
      .join('');
    const m7JumpBtn =
      activeBooklet === 2
        ? `<button type="button" class="booklet-tab-btn m7-jump-btn" data-action="jump-to-q" data-qnum="72">⚡ Jump to M7 Flyer (Q72–73)</button>`
        : '';
    bookletSwitcherHtml = `<div class="booklet-switcher-row">${bBtns}${m7JumpBtn}</div>`;
  }

  return `
    <div class="exam-sticky-bar">
      <div class="exam-sticky-top-row">
        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          <button class="btn-secondary" data-action="pause-and-exit" title="Save progress and return to Daily List">
            ← Save & Exit
          </button>
          <span style="font-weight:800; font-size:0.88rem;">${appState.level} #${exam.day} (${esc(exam.labelJa)})</span>
          ${
            !isCompleted
              ? `<span id="live-pace-target-text" style="font-size:0.72rem; font-weight:700; color:var(--accent); background:var(--accent-bg); padding:0.12rem 0.45rem; border-radius:4px;">${esc(
                  pc.targetText
                )}</span>`
              : ''
          }
        </div>

        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
          ${
            !isCompleted
              ? `
            <div id="live-timer-box" class="timer-box ${appState.timerPaused ? 'paused' : ''} ${
                  pc.remSec < 300 ? 'urgent' : ''
                }" title="Timer automatically pauses when you switch tabs or close the browser">
              <span>⏱</span>
              <span id="live-timer-val">${formatTime(pc.remSec)}</span>
            </div>
          `
              : `<span class="badge badge-pass">Graded · Review & Tips</span>`
          }
          <button class="btn-secondary" data-action="toggle-jump-drawer">
            📋 ${answeredCount}/${exam.totalQuestions} Qs
          </button>
          ${
            !isCompleted
              ? `<button class="btn-primary" style="padding:0.45rem 0.85rem; font-size:0.82rem;" data-action="grade-exam">
                  ✓ Finish & Grade
                </button>`
              : ''
          }
        </div>
      </div>

      ${bookletSwitcherHtml}

      ${
        !isCompleted
          ? `
        <div class="dual-pacing-wrap">
          <div class="pacing-row">
            <div class="pacing-label">✓ Questions<br/><b>${pc.answeredLabel} Done</b></div>
            <div class="pacing-track" title="Your Question Progress aligned with section time weights">
              ${ticksHtml}
              <div class="pacing-fill-questions" style="width:${pc.qPct}%;"></div>
            </div>
          </div>

          <div class="pacing-row">
            <div class="pacing-label">⏱ Time Pace<br/><b id="live-time-bar-label">⏱ ${Math.floor(
              pc.elapsed / 60
            )}m / ${pc.totalMins}m</b></div>
            <div class="pacing-track" title="Time Pacing with Section Deadlines">
              ${ticksHtml}
              <div id="live-time-bar-fill" class="pacing-fill-time ${
                isBehindPace ? 'behind' : ''
              }" style="width:${pc.timePct.toFixed(1)}%;"></div>
            </div>
          </div>

          <div class="pacing-zones-legend">
            ${zonesHtml}
          </div>
        </div>
      `
          : ''
      }
    </div>

    ${jumpDrawerHtml}
    ${scoreReportHtml}

    <div class="exam-booklet">
      <div class="booklet-cover-banner">
        <div class="b-series">${
          isFull
            ? `2026年12月6日対策 · 本試験フル実戦模試（第${exam.day}回 / 全${examsData.length}回 · 140分・全101問）`
            : `2026年12月6日対策 · 30分短縮実戦模試（第${exam.day}回 / 全${examsData.length}回 · 全20問）`
        }</div>
        <div class="b-level">日本語能力試験 ${appState.level}（${esc(exam.labelJa)}）</div>
        <div class="b-meta">
          💡 <b>Tap any Japanese word</b> to open it in <b>jpdb.io</b>. Tap the numbered circle <b>(1–4)</b> to choose your answer. ${
            isFull && activeBooklet === 2
              ? '<b>⚡ Booklet 2 Plan:</b> Stop Grammar at 17m → Jump to M7 Flyer (Q72–73) first!'
              : ''
          }
        </div>
      </div>

      ${questionsHtml}

      ${
        isFull && activeBooklet < 3
          ? `
        <div style="margin-top:1.5rem; padding-top:1rem; border-top:2px dashed #27272a; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.65rem;">
          <b>Finished Booklet ${activeBooklet}?</b>
          <button class="btn-primary" data-action="switch-booklet" data-booklet="${activeBooklet + 1}">
            Next: Open Booklet ${activeBooklet + 1} →
          </button>
        </div>
      `
          : ''
      }

      ${
        !isCompleted
          ? `
        <div style="margin-top:1.5rem; padding-top:1.25rem; border-top:2px solid #18181b; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem;">
          <div>
            <b>Total Answered: ${answeredCount} / ${exam.totalQuestions} questions</b>
            <div style="font-size:0.8rem; color:var(--ink-muted);">
              Not finished yet? Tap "Save & Pause for Later" to stop now and resume your remaining booklets later today.
            </div>
          </div>
          <div style="display:flex; gap:0.6rem; flex-wrap:wrap;">
            <button class="btn-secondary" data-action="pause-and-exit">⏸ Save & Pause for Later</button>
            <button class="btn-primary" data-action="grade-exam">✓ Complete & Grade Paper #${exam.day}</button>
          </div>
        </div>
      `
          : ''
      }
    </div>
  `;
}

// Render Screen 3: Score Progress Tracker (Nov 2 -> Dec 6)
function renderScoreProgressScreen() {
  const examsData = getCurrentExams();
  if (appState.loadingExams || !examsData.length) {
    return `<div class="hero-banner"><b>Loading ${appState.level} Score Progress...</b></div>`;
  }
  const passMark = getPassMark();
  const completedExams = examsData
    .map(ex => ({ exam: ex, state: getDayState(ex.day) }))
    .filter(x => x.state.status === 'completed' && x.state.score);

  const count = completedExams.length;
  const latest = count > 0 ? completedExams[count - 1].state.score.totalScore : null;
  const best =
    count > 0 ? Math.max(...completedExams.map(x => x.state.score.totalScore)) : null;
  const avg =
    count > 0
      ? Math.round(
          completedExams.reduce((acc, x) => acc + x.state.score.totalScore, 0) / count
        )
      : null;

  // Build SVG Total Score Chart (0..180 dynamically across N papers: 11 for N3 Full, 34 for N4)
  const totalPapers = Math.max(2, examsData.length);
  const W = 760;
  const H = 260;
  const padL = 44;
  const padR = 24;
  const padT = 22;
  const padB = 38;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const xForDay = day => padL + ((day - 1) / (totalPapers - 1)) * plotW;
  const yForScore = (score, maxVal = 180) => padT + plotH - (score / maxVal) * plotH;

  // Grid lines for Total Score (0, 60, PassMark, 120, 180)
  const yTicks = [0, 60, passMark, 120, 180];
  const gridLinesHtml = yTicks
    .map(val => {
      const y = yForScore(val, 180);
      const isPassLine = val === passMark;
      return `
        <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}"
          stroke="${isPassLine ? '#15803d' : '#d6d3c9'}"
          stroke-width="${isPassLine ? '2' : '1'}"
          stroke-dasharray="${isPassLine ? '6,4' : 'none'}" />
        <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" font-weight="${
        isPassLine ? '800' : '600'
      }" fill="${isPassLine ? '#15803d' : '#52525b'}">${val}</text>
      `;
    })
    .join('');

  // X-axis day ticks (every paper if <=12 papers, else milestones)
  const xTickDays =
    examsData.length <= 12
      ? examsData.map(e => e.day)
      : [1, 5, 10, 15, 20, 25, 30, examsData.length];
  const xTicksHtml = xTickDays
    .map(d => {
      const x = xForDay(d);
      const ex = examsData[d - 1];
      if (!ex) return '';
      const shortTick =
        examsData.length <= 12
          ? `#${d} (${ex.tag || ''})`
          : `D${d} (${ex.labelJa.replace(/（.*）/, '')})`;
      return `
        <line x1="${x}" y1="${padT}" x2="${x}" y2="${padT + plotH}" stroke="#ece9df" stroke-width="1" />
        <text x="${x}" y="${H - 12}" text-anchor="middle" font-size="10" font-weight="700" fill="#52525b">${esc(
        shortTick
      )}</text>
      `;
    })
    .join('');

  // Polyline & circles for completed days
  const pointsStr = completedExams
    .map(x => `${xForDay(x.exam.day)},${yForScore(x.state.score.totalScore, 180)}`)
    .join(' ');

  const circlesHtml = completedExams
    .map(x => {
      const cx = xForDay(x.exam.day);
      const cy = yForScore(x.state.score.totalScore, 180);
      const passed = x.state.score.passed;
      return `
        <circle cx="${cx}" cy="${cy}" r="5.5" fill="${
        passed ? '#15803d' : '#b45309'
      }" stroke="#ffffff" stroke-width="2" />
        <text x="${cx}" y="${cy - 9}" text-anchor="middle" font-size="10.5" font-weight="800" fill="#18181b">${
        x.state.score.totalScore
      }</text>
      `;
    })
    .join('');

  // Build SVG Sectional Chart (0..60 across 34 days)
  const ySecTicks = [0, 19, 30, 45, 60];
  const secGridHtml = ySecTicks
    .map(val => {
      const y = yForScore(val, 60);
      const isFloor = val === 19;
      return `
        <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}"
          stroke="${isFloor ? '#b91c1c' : '#d6d3c9'}"
          stroke-width="${isFloor ? '1.8' : '1'}"
          stroke-dasharray="${isFloor ? '5,4' : 'none'}" />
        <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" font-weight="${
        isFloor ? '800' : '600'
      }" fill="${isFloor ? '#b91c1c' : '#52525b'}">${val}</text>
      `;
    })
    .join('');

  const langPoints = completedExams
    .map(x => `${xForDay(x.exam.day)},${yForScore(x.state.score.langScore, 60)}`)
    .join(' ');
  const readPoints = completedExams
    .map(x => `${xForDay(x.exam.day)},${yForScore(x.state.score.readScore, 60)}`)
    .join(' ');
  const listenPoints = completedExams
    .map(x => `${xForDay(x.exam.day)},${yForScore(x.state.score.listenScore, 60)}`)
    .join(' ');

  const secDotsHtml = completedExams
    .map(x => {
      const cx = xForDay(x.exam.day);
      return `
        <circle cx="${cx}" cy="${yForScore(x.state.score.langScore, 60)}" r="4" fill="#1d4ed8" />
        <circle cx="${cx}" cy="${yForScore(x.state.score.readScore, 60)}" r="4" fill="#b45309" />
        <circle cx="${cx}" cy="${yForScore(x.state.score.listenScore, 60)}" r="4" fill="#15803d" />
      `;
    })
    .join('');

  const historyRowsHtml =
    completedExams.length === 0
      ? `<tr><td colspan="7" style="text-align:center; padding:1.25rem; color:var(--ink-muted);">No completed ${appState.level} daily exams yet. Complete Day 1 to see your score plotted here!</td></tr>`
      : completedExams
          .slice()
          .reverse()
          .map(({ exam, state }) => {
            const sc = state.score;
            const maxDur = exam.durationSeconds || 1800;
            const timeSpent = formatTime(maxDur - Math.min(maxDur, state.remainingSeconds || 0));
            return `
              <tr>
                <td><b>${appState.level} #${exam.day}</b> (${esc(exam.labelJa)})</td>
                <td><b>${sc.totalScore} / 180</b></td>
                <td>${sc.langScore} / 60</td>
                <td>${sc.readScore} / 60</td>
                <td>${sc.listenScore} / 60</td>
                <td>${timeSpent}</td>
                <td>
                  <span class="badge ${sc.passed ? 'badge-pass' : 'badge-fail'}">${
              sc.passed ? 'PASS' : 'FAIL'
            }</span>
                  <button class="btn-secondary" style="padding:0.2rem 0.5rem; margin-left:0.35rem; font-size:0.74rem;" data-action="open-exam" data-day="${
                    exam.day
                  }">Review</button>
                </td>
              </tr>
            `;
          })
          .join('');

  return `
    <div class="hero-banner">
      <div class="hero-top">
        <div>
          <span class="hero-eyebrow">${appState.level} SCORE TRAJECTORY · FINAL WEEK TO DEC 6</span>
          <h1 class="hero-title">JLPT ${appState.level} Score Progress（成績推移）</h1>
          <p class="hero-desc">
            Track your ${appState.level} scaled score out of 180 across all ${examsData.length} papers leading up to the exam on Sunday, 6 December.
          </p>
        </div>
        <div style="display:flex; gap:0.5rem;">
          <button class="btn-secondary" data-action="toggle-backup-modal">💾 Backup / Restore ${appState.level}</button>
        </div>
      </div>
      <div class="hero-stats">
        <div class="stat-pill">
          <div class="stat-label">${appState.level} COMPLETED</div>
          <div class="stat-val">${count} / ${examsData.length}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">LATEST SCORE</div>
          <div class="stat-val">${latest !== null ? `${latest} / 180` : '—'}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">BEST SCORE</div>
          <div class="stat-val">${best !== null ? `${best} / 180` : '—'}</div>
        </div>
        <div class="stat-pill">
          <div class="stat-label">AVERAGE SCORE</div>
          <div class="stat-val">${avg !== null ? `${avg} / 180` : '—'}</div>
        </div>
      </div>
    </div>

    <div class="chart-card">
      <h2 class="chart-title">JLPT ${appState.level} Total Scaled Score Over Time (0 – 180 Points)</h2>
      <p class="chart-sub">Green dashed line = <b>${passMark} / 180 Official JLPT ${appState.level} Overall Pass Threshold (合格ライン)</b></p>
      <div class="svg-chart-wrap">
        <svg viewBox="0 0 ${W} ${H}" width="100%" style="min-width:520px; display:block;">
          ${gridLinesHtml}
          ${xTicksHtml}
          ${
            completedExams.length >= 2
              ? `<polyline fill="none" stroke="#18181b" stroke-width="3" points="${pointsStr}" />`
              : ''
          }
          ${circlesHtml}
        </svg>
      </div>
    </div>

    <div class="chart-card">
      <h2 class="chart-title">Sectional Scores Over Time (0 – 60 Points per Section)</h2>
      <p class="chart-sub">
        <span style="color:#1d4ed8; font-weight:800;">● 言語知識 (Vocab/Grammar)</span> &nbsp;·&nbsp;
        <span style="color:#b45309; font-weight:800;">● 読解 (Reading)</span> &nbsp;·&nbsp;
        <span style="color:#15803d; font-weight:800;">● 聴解 (Listening)</span> &nbsp;·&nbsp;
        <span style="color:#b91c1c; font-weight:700;">--- 19 pt Minimum Sectional Floor</span>
      </p>
      <div class="svg-chart-wrap">
        <svg viewBox="0 0 ${W} ${H}" width="100%" style="min-width:520px; display:block;">
          ${secGridHtml}
          ${xTicksHtml}
          ${
            completedExams.length >= 2
              ? `
            <polyline fill="none" stroke="#1d4ed8" stroke-width="2.2" points="${langPoints}" />
            <polyline fill="none" stroke="#b45309" stroke-width="2.2" points="${readPoints}" />
            <polyline fill="none" stroke="#15803d" stroke-width="2.2" points="${listenPoints}" />
          `
              : ''
          }
          ${secDotsHtml}
        </svg>
      </div>
    </div>

    <div class="chart-card">
      <h2 class="chart-title">Completed ${appState.level} Daily Papers Log</h2>
      <div style="overflow-x:auto; margin-top:0.65rem;">
        <table class="history-table">
          <thead>
            <tr>
              <th>Day & Date</th>
              <th>Total (/180)</th>
              <th>言語知識 (/60)</th>
              <th>読解 (/60)</th>
              <th>聴解 (/60)</th>
              <th>Time Spent</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            ${historyRowsHtml}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// Render Screen 4: Unlimited Anki-Style Exam Word Deck
function renderWordDeckScreen() {
  const fullDeck = getCurrentDeck();
  if (appState.loadingDeck || !fullDeck.length) {
    return `<div class="hero-banner"><b>Loading JLPT ${appState.level} Unlimited Exam Word Deck...</b></div>`;
  }

  let masteredCount = 0;
  let strugglingCount = 0;
  let reviewingCount = 0;
  let kanaOnlyCount = 0;
  for (const c of fullDeck) {
    if (appState.deckHideKatakana && hasKatakana(c.w)) continue;
    if (!/[\u4e00-\u9faf]/.test(c.w) && !hasKatakana(c.w)) kanaOnlyCount++;
    const st = getCardStatus(c);
    if (st === 'mastered') masteredCount++;
    else if (st === 'struggling' || isCardMissedInExams(c)) strugglingCount++;
    else if (st === 'reviewing') reviewingCount++;
  }

  const queue = appState.deckQueue;
  const curCard = queue.length > 0 ? queue[appState.deckCursor % queue.length] : null;

  let cardStageHtml = '';
  if (!curCard) {
    cardStageHtml = `
      <div class="hero-banner" style="text-align:center; padding:1.5rem 1rem;">
        <h2 style="margin:0 0 0.5rem;">🎉 No cards match this filter right now!</h2>
        <p style="color:var(--ink-muted); font-size:0.86rem; margin:0 0 1rem;">
          ${
            appState.deckFilter === 'weak'
              ? 'You have no cards marked 🔴 Weak / Again or missed in completed papers yet.'
              : appState.deckFilter === 'yellow'
              ? 'You have no cards marked 🟡 Yellow / Good yet. Mark words 🟡 in Card or Table view to review them here!'
              : 'All cards in this view are filtered out. Try toggling "Hide Mastered" or switching filters.'
          }
        </p>
        <div style="display:flex; gap:0.5rem; justify-content:center; flex-wrap:wrap;">
          <button class="btn-primary" data-action="set-deck-filter" data-filter="all">Show All Exam Words</button>
          <button class="btn-secondary" data-action="toggle-hide-mastered">Toggle Hide Mastered</button>
        </div>
      </div>
    `;
  } else if (appState.deckViewMode === 'table') {
    const rowsHtml = queue
      .map(c => {
        const st = getCardStatus(c);
        const isWeak = st === 'struggling' || isCardMissedInExams(c);
        const hasKanjiInWord = /[\u4e00-\u9faf]/.test(c.w);
        const rowCls =
          st === 'mastered'
            ? 'row-mastered'
            : isWeak
            ? 'row-struggling'
            : st === 'reviewing'
            ? 'row-reviewing'
            : '';
        return `
          <tr class="${rowCls}" id="tbl-row-${c.id}">
            <td class="cell-word">
              <div class="td-word-stack">
                <span class="td-word-kanji">
                  <a class="jp-word" href="${jpdbUrl(c.w)}" target="_blank" rel="noopener noreferrer">${esc(c.w)}</a>
                </span>
                ${
                  hasKanjiInWord && c.r && c.r !== c.w
                    ? `<span class="td-word-faint-hira" data-action="reveal-masked-cell" title="Tap to darken reading">${esc(
                        c.r
                      )}</span>`
                    : ''
                }
              </div>
            </td>
            <td class="cell-rate">
              <div class="mini-rate-group">
                <button type="button" class="mini-rate-btn ${isWeak ? 'active' : ''}" data-action="rate-table-row" data-cid="${c.id}" data-word="${esc(c.w)}" data-status="struggling" title="Red · Weak">🔴</button>
                <button type="button" class="mini-rate-btn ${st === 'reviewing' ? 'active' : ''}" data-action="rate-table-row" data-cid="${c.id}" data-word="${esc(c.w)}" data-status="reviewing" title="Amber · Good">🟡</button>
                <button type="button" class="mini-rate-btn ${st === 'mastered' ? 'active' : ''}" data-action="rate-table-row" data-cid="${c.id}" data-word="${esc(c.w)}" data-status="mastered" title="Green · Mastered">🟢</button>
              </div>
            </td>
            <td class="cell-kparts td-kparts-cell">${esc(c.km || 'かな語 (Kana)')}</td>
            <td class="cell-meaning td-meaning-cell">${esc(c.m)}</td>
          </tr>
        `;
      })
      .join('');

    cardStageHtml = `
      <div class="deck-table-container">
        <table class="deck-compact-table">
          <thead>
            <tr>
              <th class="col-word">漢字 (${queue.length}) · <span style="opacity:0.65; font-weight:600;">Swipe ➔ for Meaning</span></th>
              <th class="col-rate">🔴 🟡 🟢</th>
              <th class="col-kparts">漢字のパーツ (Kanji Parts)</th>
              <th class="col-meaning">英語の意味 (Definition)</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
      </div>
    `;
  } else {
    const cardStatus = getCardStatus(curCard);
    const missedInPaper = isCardMissedInExams(curCard);
    const sourceLabel = curCard.day
      ? `${appState.level} · Day ${curCard.day} Paper (Q${curCard.qNum})`
      : `JLPT ${appState.level} Core Exam Bank`;

    let statusBadge = `<span class="badge badge-not-started">New Card</span>`;
    if (cardStatus === 'mastered') {
      statusBadge = `<span class="badge badge-pass">🟢 Mastered</span>`;
    } else if (cardStatus === 'struggling' || missedInPaper) {
      statusBadge = `<span class="badge badge-fail">🔴 ${
        missedInPaper ? 'Missed in Paper' : 'Struggling / Again'
      }</span>`;
    } else if (cardStatus === 'reviewing') {
      statusBadge = `<span class="badge badge-progress">🟡 Reviewing</span>`;
    }

    const jpdbHref = jpdbUrl(curCard.w);

    cardStageHtml = `
      <div class="anki-card" data-action="flip-anki-card" title="Tap anywhere on card to flip">
        <div>
          <div class="anki-card-top">
            <span style="font-size:0.72rem; font-weight:800; color:var(--ink-muted);">
              ${(appState.deckCursor % queue.length) + 1}/${queue.length} · ${esc(sourceLabel)} · 🟢${masteredCount} 🔥${strugglingCount}
            </span>
            <div style="display:flex; gap:0.35rem; align-items:center;">
              ${statusBadge}
            </div>
          </div>

          <div class="anki-word-front">${esc(curCard.w)}</div>

          ${
            curCard.ja
              ? `<div class="anki-sentence-front">
                  ${renderClickableJapanese(curCard.ja)}
                </div>`
              : ''
          }
        </div>

        ${
          !appState.deckFlipped
            ? `
          <div style="text-align:center; padding-top:0.55rem; border-top:1px dashed var(--border-soft); color:var(--accent); font-weight:800; font-size:0.84rem;">
            👆 Tap Card to Reveal Reading & English
          </div>
        `
            : `
          <div class="anki-back-reveal">
            <div class="anki-reading-back">【 ${esc(curCard.r)} 】</div>
            <div class="anki-meaning-back">${esc(curCard.m)}</div>
            ${
              curCard.km
                ? `<div class="anki-kanji-parts-back">漢字: ${esc(curCard.km)}</div>`
                : ''
            }
            ${
              curCard.en
                ? `<div class="anki-note-back"><b>Context:</b> ${esc(curCard.en)}</div>`
                : ''
            }
            ${
              curCard.note
                ? `<div class="anki-note-back"><b>💡 Note:</b> ${esc(curCard.note)}</div>`
                : ''
            }
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; flex-wrap:wrap; margin-top:0.15rem;">
              <a class="btn-jpdb" style="padding:0.32rem 0.7rem; font-size:0.78rem;" href="${jpdbHref}" target="_blank" rel="noopener noreferrer">
                🔎 jpdb.io ↗
              </a>
              <span style="font-size:0.78rem; font-weight:800; color:var(--accent);">👆 Tap Card for Next ➡</span>
            </div>
          </div>
        `
        }
      </div>

      <div class="anki-controls-dock">
        <div class="anki-rating-grid">
          <button type="button" class="btn-anki-rate btn-anki-again" data-action="rate-anki-card" data-rating="again">
            <span>🔴 Again</span>
            <small>Repeat soon</small>
          </button>
          <button type="button" class="btn-anki-rate btn-anki-good" data-action="rate-anki-card" data-rating="good">
            <span>🟡 Good</span>
            <small>Keep in deck</small>
          </button>
          <button type="button" class="btn-anki-rate btn-anki-easy" data-action="rate-anki-card" data-rating="easy">
            <span>🟢 Easy</span>
            <small>Mastered</small>
          </button>
        </div>

        <div class="anki-nav-grid">
          <button type="button" class="btn-anki-rate btn-anki-nav" data-action="prev-anki-card">
            <span>⬅ Back (前へ)</span>
            <small>Previous card</small>
          </button>
          <button type="button" class="btn-anki-rate btn-anki-nav" data-action="next-anki-card">
            <span>Skip (次へ) ➡</span>
            <small>Next card</small>
          </button>
        </div>
      </div>
    `;
  }

  return `
    <div class="deck-viewport">
      <div class="deck-filter-bar">
        <button type="button" class="deck-filter-pill ${
          appState.deckViewMode === 'table' ? 'active' : ''
        }" data-action="toggle-deck-view-mode">
          ${appState.deckViewMode === 'table' ? '🃏 Switch to Card View' : '📋 Compact Table View'}
        </button>
        <button type="button" class="deck-filter-pill ${
          appState.deckFilter === 'all' ? 'active' : ''
        }" data-action="set-deck-filter" data-filter="all">
          📚 All (${queue.length})
        </button>
        <button type="button" class="deck-filter-pill ${
          appState.deckFilter === 'weak' ? 'active' : ''
        }" data-action="set-deck-filter" data-filter="weak">
          🔴 Weak (${strugglingCount})
        </button>
        <button type="button" class="deck-filter-pill ${
          appState.deckFilter === 'yellow' ? 'active' : ''
        }" data-action="set-deck-filter" data-filter="yellow">
          🟡 Yellow / Good (${reviewingCount})
        </button>
        <button type="button" class="deck-filter-pill ${
          appState.deckFilter === 'kana' ? 'active' : ''
        }" data-action="set-deck-filter" data-filter="kana">
          あ Kana / Adverbs (${kanaOnlyCount})
        </button>
        <button type="button" class="deck-filter-pill ${
          appState.deckFilter === 'kanji' ? 'active' : ''
        }" data-action="set-deck-filter" data-filter="kanji">
          漢字 Kanji
        </button>
        <button type="button" class="deck-filter-pill ${
          appState.deckFilter === 'adverb_grammar' ? 'active' : ''
        }" data-action="set-deck-filter" data-filter="adverb_grammar">
          ✨ Grammar/Adv
        </button>
        <button type="button" class="deck-filter-pill ${
          appState.deckHideKatakana ? 'active' : ''
        }" data-action="toggle-hide-katakana">
          ${appState.deckHideKatakana ? 'ア No Katakana: ON' : 'ア Katakana: Shown'}
        </button>
        <button type="button" class="deck-filter-pill ${
          appState.deckHideMastered ? 'active' : ''
        }" data-action="toggle-hide-mastered">
          ${appState.deckHideMastered ? '👁 Hide Mastered' : '👁 Show All'}
        </button>
        <button type="button" class="deck-filter-pill" data-action="shuffle-deck">
          🔀 Shuffle
        </button>
      </div>

      ${cardStageHtml}
    </div>
  `;
}

// =========================================================================
// UNLIMITED TIMED EXAM QUESTION DECK (🎯 Q-Deck)
// =========================================================================
function getQuestionPaceSeconds(q) {
  if (!q) return 45;
  const m = q.mondaiId || '';
  if (m === 'v-m1' || m === 'v-m2') return 30;
  if (m === 'v-m3' || m === 'v-m4' || m === 'v-m5') return 50;
  if (m === 'g-m1') return 40;
  if (m === 'g-m2') return 60;
  if (m === 'g-m3') return 75;
  if (m === 'r-m4') return 150;
  if (m === 'r-m5' || m === 'r-m7') return 180;
  if (m === 'r-m6') return 210;
  if (m === 'l-問題1' || m === 'l-問題2' || m === 'l-問題3') return 90;
  if (m === 'l-問題4' || m === 'l-問題5') return 45;
  return 60;
}

function getQuestionWalkthrough(q) {
  if (!q) return null;
  if (q.flyerWalkthrough) return { kind: 'A', data: q.flyerWalkthrough };
  if (q.readingWalkthrough) return { kind: q.readingWalkthrough.type || 'D', data: q.readingWalkthrough };
  return null;
}

function extractStepQuotes(wtObj, stepNum) {
  if (!wtObj) return [];
  const fw = wtObj.data || wtObj;
  const raw =
    stepNum === 1
      ? (fw.step1 || []).join(' ')
      : stepNum === 2
      ? fw.step2 || ''
      : stepNum === 3
      ? fw.step3 || ''
      : '';
  const seen = new Set();
  const list = [];
  for (const m of String(raw).matchAll(/「([^」]+)」/g)) {
    const s = m[1].trim();
    if (s && !seen.has(s)) {
      seen.add(s);
      list.push(s);
    }
  }
  return list.sort((a, b) => b.length - a.length);
}

function hasAnyQuoteMatch(text, quotes) {
  if (!text || !quotes || !quotes.length) return false;
  const str = String(text).replace(/<\/?u>/g, '');
  return quotes.some(q => q && str.includes(q));
}

function highlightSegmentQuotes(part, activeQuotes, baseRenderer) {
  const hits = [];
  for (const q of activeQuotes) {
    let pos = 0;
    while ((pos = part.indexOf(q, pos)) !== -1) {
      const end = pos + q.length;
      if (!hits.some(h => pos < h.end && end > h.start)) {
        hits.push({ start: pos, end });
      }
      pos = end;
    }
  }
  if (!hits.length) return baseRenderer(part);
  hits.sort((a, b) => a.start - b.start);
  let out = '';
  let cursor = 0;
  for (const h of hits) {
    if (h.start > cursor) out += baseRenderer(part.slice(cursor, h.start));
    out += `<mark class="step-spot-mark">${renderClickableJapanese(part.slice(h.start, h.end))}</mark>`;
    cursor = h.end;
  }
  if (cursor < part.length) out += baseRenderer(part.slice(cursor));
  return out;
}

function renderTextWithSpotHighlights(text, quotes, baseRenderer = renderClickableJapanese) {
  if (!text) return '';
  if (!quotes || !quotes.length) return baseRenderer(text);
  const str = String(text);
  const plain = str.replace(/<\/?u>/g, '');
  const active = quotes.filter(q => q && plain.includes(q));
  if (!active.length) return baseRenderer(text);

  // Preserve <u>...</u> tags AND highlight matches inside them (crucial for Type C!)
  const uParts = str.split(/(<u>[\s\S]*?<\/u>)/g);
  return uParts
    .map(part => {
      if (part.startsWith('<u>') && part.endsWith('</u>')) {
        const inner = part.slice(3, -4);
        return `<u>${highlightSegmentQuotes(inner, active, renderClickableJapanese)}</u>`;
      }
      return highlightSegmentQuotes(part, active, baseRenderer);
    })
    .join('');
}

function renderSpotBanner(stepNum, returnId, kind = 'A') {
  const labelsByKind = {
    A: { 1: 'Step 1 · Facts in Question', 2: 'Step 2 · Where to Look in Table', 3: 'Step 3 · Bottom ※ Notes' },
    B: { 1: 'Step 1 · What the Question Asks', 2: 'Step 2 · Setup / Old Rule to Skip', 3: 'Step 3 · Key Rule / Action / Deadline' },
    C: { 1: 'Step 1 · What the Question Asks', 2: 'Step 2 · Exact Underlined Line', 3: 'Step 3 · Clue Right Before / After' },
    D: { 1: 'Step 1 · What the Question Asks', 2: 'Step 2 · Setup / Background to Watch', 3: 'Step 3 · Pivot & Real Answer Line' }
  };
  const stepLabel = labelsByKind[kind]?.[stepNum] || `Step ${stepNum} Highlight`;
  return `
    <div class="step-spot-banner">
      <span>👁 Showing ${stepLabel}</span>
      <span class="step-spot-banner-btns">
        <button type="button" class="btn-spot-mini" data-action="scroll-to-el" data-target="${esc(returnId)}">⬇ Back to Steps</button>
        <button type="button" class="btn-spot-mini" data-action="clear-step-highlight">✕ Clear</button>
      </span>
    </div>
  `;
}

function renderStepByStepProcessHtml(q, ctx = null) {
  const m = q?.mondaiId || '';
  const wt = getQuestionWalkthrough(q);

  // Detailed question-specific 4-step walkthrough for ALL 176 N3 Reading questions (Types A, B, C, D)
  if (wt) {
    const kind = wt.kind;
    const fw = wt.data;
    const factsList = (fw.step1 || []).map(item => `<li>${esc(item)}</li>`).join('');

    const cfg = {
      A: {
        themeCls: 'theme-a',
        header: '🟢 TYPE A · Poster / Flyer — How to Solve THIS Question Step-by-Step',
        normalBanner: '✓ Follows the normal Poster/Flyer pattern: Facts → Eliminate table rows → Apply bottom ※ notes → Final answer.',
        s1Head: 'Step 1 — Read the Question First & Pull Out the Facts',
        s1Gen: 'General rule: Don’t read the flyer top-to-bottom. Pull out who, when, which plan, and what the question asks.',
        s2Head: 'Step 2 — Use the Table (Eliminate Rows OR Lock Base Price)',
        s2Gen: 'General rule: Cross out rows that break the person’s facts—or if the plan is named, lock straight onto that row’s base price.',
        s3Head: 'Step 3 — Read the Bottom ※ / ただし / （…） Notes All the Way to the End',
        s3Gen: 'General rule: Always check every ※ note—especially discounts, extra fees, and exceptions hidden inside parentheses （…）!',
        s4Head: 'Step 4 — Final Math / Remaining Choices → Winner',
        s2Scroll: ctx?.tableId || ctx?.passageId,
        s3Scroll: ctx?.notesId || ctx?.passageId
      },
      B: {
        themeCls: 'theme-b',
        header: '🔵 TYPE B · Email / Office Notice — How to Solve THIS Question Step-by-Step',
        normalBanner: '✓ Follows the normal Email/Notice pattern: Question first → Skip greeting/old rule → Jump to key action/change.',
        s1Head: 'Step 1 — Read the 1-Line Question First',
        s1Gen: 'General rule: Spot whether it asks “What must you do?”, “When is the new deadline?”, or “What changed?”.',
        s2Head: 'Step 2 — Skip the Polite Greeting & Old-Rule Setup (通常)',
        s2Gen: 'General rule: Don’t pick the usual/old rule at the top as your answer—that is the #1 email trap.',
        s3Head: 'Step 3 — Jump Straight to the Key Rule / Action / Deadline',
        s3Gen: 'General rule: Lock onto しかし / ただし / つきましては / なお / 必ず / 締め切り / 〜てください.',
        s4Head: 'Step 4 — Match the Surviving Choice → Winner',
        s2Scroll: ctx?.passageId,
        s3Scroll: ctx?.passageId
      },
      C: {
        themeCls: 'theme-c',
        header: '🟣 TYPE C · Underlined Line (＿＿線) — How to Solve THIS Question Step-by-Step',
        normalBanner: '✓ Follows the normal Underlined-Line pattern: Question first → Jump to underline → Check 1–2 lines before/after → Rephrase.',
        s1Head: 'Step 1 — Read the Question First',
        s1Gen: 'General rule: Check if it asks for a reference (これ/それ), reason (なぜか), or meaning (どういうことか).',
        s2Head: 'Step 2 — Jump Straight to the Underlined Line',
        s2Gen: 'General rule: Don’t read the whole essay top-to-bottom first—go directly to the exact underlined sentence.',
        s3Head: 'Step 3 — Check 1–2 Lines Right Before / After the Underline',
        s3Gen: 'General rule: For これ/それ look right BEFORE; for なぜか (“why?”) look right BEFORE & AFTER (spot から / ので / ため).',
        s4Head: 'Step 4 — Match the Same Idea in Different Words → Winner',
        s2Scroll: ctx?.passageId,
        s3Scroll: ctx?.passageId
      },
      D: {
        themeCls: 'theme-d',
        header: '🟠 TYPE D · No Underline / Main Idea — How to Solve THIS Question Step-by-Step',
        normalBanner: '✓ Follows the normal Main-Idea pattern: Question first → Ignore Setup trap → Read after しかし/つまり or last paragraph → Rephrase.',
        s1Head: 'Step 1 — Read the Question First',
        s1Gen: 'General rule: Know what you are hunting for (writer’s main point, reason, or advice) before reading.',
        s2Head: 'Step 2 — Spot the Setup / Background (Trap to Ignore)',
        s2Gen: 'General rule: Watch out for opening setups (確かに / もちろん / common view)—choices repeating these are usually traps!',
        s3Head: 'Step 3 — Lock Onto the Pivot / Real Answer Sentence',
        s3Gen: 'General rule: Read right after しかし / でも / ところが / つまり and check the final paragraph (〜と思う / 〜大切だ).',
        s4Head: 'Step 4 — Match the Paraphrase & Kill Unmentioned Advice → Winner',
        s2Scroll: ctx?.passageId,
        s3Scroll: ctx?.passageId
      }
    }[kind];

    const bannerHtml = fw.patternBanner
      ? `<div class="flyer-pattern-alert">${esc(fw.patternBanner)}</div>`
      : `<div class="flyer-pattern-normal">${cfg.normalBanner}</div>`;

    const hl = appState.activeStepHighlight;
    const isStepOn = n => !!(ctx && hl && hl.targetKey === ctx.targetKey && hl.step === n);
    const showBtn = (stepNum, scrollId) => {
      if (!ctx || !scrollId) return '';
      const active = isStepOn(stepNum);
      return `<button type="button" class="btn-step-show ${
        active ? 'active' : ''
      }" data-action="show-flyer-step" data-targetkey="${esc(ctx.targetKey)}" data-step="${stepNum}" data-scrollid="${esc(
        scrollId
      )}" data-returnid="${esc(ctx.returnId)}">${active ? '✓ Showing' : '👁 Show'}</button>`;
    };

    return `
      <div class="flyer-walkthrough-box ${cfg.themeCls}" ${ctx?.returnId ? `id="${esc(ctx.returnId)}"` : ''}>
        <div class="flyer-wt-header">${cfg.header}</div>
        ${bannerHtml}

        <div class="flyer-wt-step">
          <div class="flyer-wt-step-head-row">
            <div class="flyer-wt-step-head" style="margin:0;">${cfg.s1Head}</div>
            ${showBtn(1, ctx?.promptId)}
          </div>
          <div class="flyer-wt-general">${cfg.s1Gen}</div>
          <div class="flyer-wt-specific">
            <div class="flyer-wt-spec-tag">👉 For this question:</div>
            <ul class="flyer-wt-facts">${factsList}</ul>
          </div>
        </div>

        <div class="flyer-wt-step">
          <div class="flyer-wt-step-head-row">
            <div class="flyer-wt-step-head" style="margin:0;">${cfg.s2Head}</div>
            ${showBtn(2, cfg.s2Scroll)}
          </div>
          <div class="flyer-wt-general">${cfg.s2Gen}</div>
          <div class="flyer-wt-specific">
            <div class="flyer-wt-spec-tag">👉 For this question:</div>
            <div>${esc(fw.step2)}</div>
          </div>
        </div>

        <div class="flyer-wt-step">
          <div class="flyer-wt-step-head-row">
            <div class="flyer-wt-step-head" style="margin:0;">${cfg.s3Head}</div>
            ${showBtn(3, cfg.s3Scroll)}
          </div>
          <div class="flyer-wt-general">${cfg.s3Gen}</div>
          <div class="flyer-wt-specific">
            <div class="flyer-wt-spec-tag">👉 For this question:</div>
            <div>${esc(fw.step3)}</div>
          </div>
        </div>

        <div class="flyer-wt-step flyer-wt-final">
          <div class="flyer-wt-step-head">${cfg.s4Head}</div>
          <div class="flyer-wt-specific" style="border-left-color:#15803d; background:#dcfce7;">
            <div><b>${esc(fw.step4)}</b></div>
          </div>
        </div>
      </div>
    `;
  }

  let title = '🎯 Step-by-Step Process';
  let steps = [];

  if (q?.section === 'reading') {
    const rType = classifyReadingType(q);
    if (rType === 'A') {
      title = '🟢 TYPE A · Poster / Flyer Process';
      steps = [
        '<b>Read the question first</b> and underline the person’s 3–4 facts (age, day, resident?, first time?).',
        '<b>IF choices are plans/courses:</b> cross out table rows that break those facts. <b>IF choices are prices/times:</b> lock onto the 1 matching row for the base price.',
        '<b>ALWAYS read the tiny ※ / ただし notes all the way to the end</b> — especially anything inside parentheses <b>（…）</b> where exceptions hide!'
      ];
    } else if (rType === 'B') {
      title = '🔵 TYPE B · Email / Office Notice Process';
      steps = [
        '<b>Read the 1-line question first</b> (usually “What must you do?” or “When is the new deadline?”).',
        '<b>Skip the polite greeting</b> and ignore <b>通常</b> (“normally”) — that’s the old rule / trap.',
        '<b>Jump straight to</b> <b>しかし / ただし / つきましては / なお / 必ず / 締め切り / 〜てください</b> — the real rule is right there.'
      ];
    } else if (rType === 'C') {
      title = '🟣 TYPE C · Underlined Line (＿＿線) Process';
      steps = [
        '<b>Jump straight to the underlined line</b> — don’t read the whole essay first!',
        '<b>IF</b> the underline is <b>これ / それ / その〜</b> → read 1–2 sentences <b>right before</b> it. <b>IF</b> “Why?” (<b>なぜか</b>) → read 2 sentences <b>before &amp; after</b> (spot <b>から / ので / ため</b>).',
        'Match the choice saying that <b>same idea in different words</b>, and cross out real-life advice the writer never mentioned.'
      ];
    } else {
      title = '🟠 TYPE D · No Underline / Main Idea Process';
      steps = [
        '<b>Read the VERY LAST PARAGRAPH first</b> (especially the last 1–2 lines: <b>〜と思う / 〜大切だ / 〜ではないだろうか</b>).',
        '<b>Scan for turning words</b> (<b>しかし / でも / ところが / つまり</b>) — ignore <b>確かに / もちろん</b> setup lines (usually traps!).',
        'Match the choice that <b>rephrases</b> the post-pivot line, cross out unmentioned real-life advice, and be suspicious of the longest outlier.'
      ];
    }
  } else if (m === 'v-m1') {
    title = '🎯 Vocab Section 1 · Reading Kanji Process';
    steps = [
      '<b>Solve 2-kanji words 1 kanji at a time:</b> pick the 1st kanji using an everyday word you know → cross out 2 wrong choices.',
      '<b>Then pick the 2nd kanji</b> to lock the winner (knowing even 1 kanji turns it into a 1-in-2 choice!).',
      '<b>Cross out standalone verb readings</b> (like <b>つく</b> from 着く or <b>でる</b> from 出る) stuck inside a 2-kanji word.'
    ];
  } else if (m === 'v-m2') {
    title = '🎯 Vocab Section 2 · Choosing Kanji Process';
    steps = [
      '<b>For 2-kanji words, check the 1st kanji by meaning</b> → cross out 2 wrong choices immediately.',
      '<b>Check the 2nd kanji by meaning</b> → lock the final answer.',
      '<b>If all 4 kanji look similar:</b> check the <b>left side</b> for a meaning hint (<b>車</b> = transport, <b>言</b> = speech, <b>氵</b> = water).'
    ];
  } else if (m === 'v-m3') {
    title = '🎯 Vocab Section 3 · Fill-in-the-Blank Process';
    steps = [
      'Don’t translate each word alone — plug each choice into the phrase and <b>say it quietly in your head</b>.',
      'Check what sounds natural with the particle and verb right beside the blank.',
      'Use clue words in the first half of the sentence (cause, mood, or contrast).'
    ];
  } else if (m === 'v-m4') {
    title = '🎯 Vocab Section 4 · Closest Meaning Process';
    steps = [
      'Read the underlined word in context and think of a <b>simpler everyday Japanese phrase</b> with the same meaning.',
      '<b>Watch shared kanji carefully:</b> don’t auto-pick or auto-cross-out — always check real meaning (trap: 当然→自然; right: 変更→変える).',
      'Plug your pick back into the original sentence to make sure it still means the same thing.'
    ];
  } else if (m === 'v-m5') {
    title = '🎯 Vocab Section 5 · Correct Usage Process';
    steps = [
      '<b>NEVER pick a sentence just because it translates okay into English!</b>',
      'Ask: <i>“Would a Japanese speaker normally use a different, similar cousin word here?”</i>',
      'Cross out the 3 cousin-word traps and pick the 1 sentence where the word sounds 100% natural.'
    ];
  } else if (m === 'g-m1') {
    title = '🎯 Grammar Section 1 · Fill-in-the-Blank Process';
    steps = [
      '<b>Look strictly at the words right before &amp; after the blank FIRST</b> — grammar form rules cut 2 choices immediately half the time.',
      'Spot matching pairs: <b>もし〜たら</b>, <b>いくら〜ても</b>, <b>決して〜ない</b>, <b>せっかく〜のに</b>, <b>まるで〜ようだ</b>.',
      'Read the full sentence to choose between the remaining 2 options by meaning.'
    ];
  } else if (m === 'g-m2') {
    title = '🎯 Grammar Section 2 · Star ★ Put in Order Process';
    steps = [
      '<b>Never try all 24 orders!</b> Lock <b>Slot 4 (last blank)</b> first using the words right after it.',
      'Lock <b>Slot 1 (first blank)</b> next using the words right before it.',
      'Snap the middle 2 pieces together and bubble whichever piece sits on <b>★</b>.'
    ];
  } else if (m === 'g-m3') {
    title = '🎯 Grammar Section 3 · Short Text Blanks Process';
    steps = [
      'Read <b>1 sentence before and 1 sentence after</b> the blank — don’t re-read the whole essay.',
      'Check if it tests <b>この/その</b> (last sentence), a linking word (<b>しかし</b> vs <b>つまり</b>), or the writer’s viewpoint (<b>〜てきた</b> vs hearsay <b>そうです</b>).'
    ];
  } else if (m === 'l-問題1') {
    title = '🎯 Listening Section 1 · What To Do First Process';
    steps = [
      '<b>Expect the 1st suggested action to be WRONG (85%)</b> — it’s usually already done or moved to later.',
      'Lock onto time-order words: <b>まず</b>, <b>先に</b>, <b>AてからB</b> (answer = A), <b>Bの前にA</b> (answer = A).',
      'Don’t blindly pick the last thing spoken — they often discuss later tasks at the end.'
    ];
  } else if (m === 'l-問題2') {
    title = '🎯 Listening Section 2 · Main Reason Process';
    steps = [
      'Skim the 4 printed choices during the pause to see how they differ.',
      'Ignore early bait words that match a choice word-for-word.',
      'Wait for the reversal (<b>いえ / 実は / でも / 一番は</b>) and match the <b>rephrased</b> reason.'
    ];
  } else if (m === 'l-問題3') {
    title = '🎯 Listening Section 3 · Main Idea (Blank Page) Process';
    steps = [
      'Don’t try to write down middle details.',
      'Jot 2–3 quick words for the <b>Opening Topic</b> (1st sentence) and the <b>Closing Conclusion</b> (<b>つまり / 〜と思います</b>).'
    ];
  } else if (m === 'l-問題4') {
    title = '🎯 Listening Section 4 · Picture (ONLY 3 Choices!)';
    steps = [
      'Find the <b>arrow (→)</b> in the picture (that person is speaking).',
      'Ask: <b>Who physically does the action?</b> Speaker → <b>〜ましょうか / 〜てもいいですか</b>. Listener → <b>〜てくれませんか / 〜てもらえますか</b>.',
      '<b>ONLY 3 choices (1, 2, 3) — NO choice 4!</b>'
    ];
  } else if (m === 'l-問題5') {
    title = '🎯 Listening Section 5 · Quick Reply (ONLY 3 Choices!)';
    steps = [
      '<b>ONLY 3 choices (1, 2, 3) — NO choice 4!</b> Audio jumps right to the next question after choice 3.',
      '<b>Kill repeated-word traps (86% wrong!):</b> cross out any reply that awkwardly repeats a key word from the prompt.',
      'Trust your spoken ear — polite trailing refusals (<b>〜んですが… / 〜けど…</b>) and natural replies win.'
    ];
  } else {
    steps = [
      'Use the <b>✕</b> button to cross out wrong choices first.',
      'If completely stuck inside the same section, avoid repeating your previous answer.'
    ];
  }

  return `
    <div class="strategy-tip-banner">
      <div class="strategy-tip-title">${title}</div>
      <ol class="strategy-step-list">
        ${steps.map(s => `<li>${s}</li>`).join('')}
      </ol>
    </div>
  `;
}

function getAllFlattenedQDeckCards() {
  const examsData = getCurrentExams();
  const cards = [];
  for (const exam of examsData) {
    // Capture parent passage/table/notes for each passageGroupId so multi-question passages are self-contained on every card!
    const groupMeta = {};
    for (const q of exam.questions) {
      if (q.passageGroupId && (q.passageText || q.passageTable)) {
        groupMeta[q.passageGroupId] = {
          passageTitle: q.passageTitle || null,
          passageStyle: q.passageStyle || 'essay',
          passageText: q.passageText || null,
          passageTable: q.passageTable || null,
          passageNotes: q.passageNotes || null
        };
      }
    }
    for (const q of exam.questions) {
      const parent = q.passageGroupId ? groupMeta[q.passageGroupId] : null;
      cards.push({
        ...q,
        uid: `${appState.level}-p${exam.day}-q${q.qNum}`,
        paperDay: exam.day,
        paperLabel: exam.labelEn,
        passageTitle: q.passageTitle || parent?.passageTitle || null,
        passageStyle: q.passageStyle || parent?.passageStyle || 'essay',
        passageText: q.passageText || parent?.passageText || null,
        passageTable: q.passageTable || parent?.passageTable || null,
        passageNotes: q.passageNotes || parent?.passageNotes || null
      });
    }
  }
  return cards;
}

function getQDeckCardRecord(uid) {
  if (!appState.store.qDeck) appState.store.qDeck = {};
  return appState.store.qDeck[uid] || null;
}

function saveQDeckCardResult(uid, isRight) {
  if (!appState.store.qDeck) appState.store.qDeck = {};
  const prev = appState.store.qDeck[uid] || { reps: 0 };
  appState.store.qDeck[uid] = {
    result: isRight ? 'right' : 'wrong',
    reps: (prev.reps || 0) + 1
  };
  saveStore();
}

function stopQDeckTimer() {
  if (appState.qDeckTimerInterval) {
    clearInterval(appState.qDeckTimerInterval);
    appState.qDeckTimerInterval = null;
  }
}

function updateQDeckTimerDom() {
  const valEl = document.getElementById('qdeck-timer-val');
  const boxEl = document.getElementById('qdeck-timer-box');
  const fillEl = document.getElementById('qdeck-timer-fill');
  const rem = appState.qDeckRemaining;
  const tot = Math.max(1, appState.qDeckTotalSec);
  const pct = Math.max(0, Math.min(100, (rem / tot) * 100));

  if (valEl) valEl.textContent = formatTime(rem);
  if (boxEl) {
    boxEl.classList.toggle('urgent', rem <= 10);
    boxEl.classList.toggle('paused', !isTabActivelyFocused());
  }
  if (fillEl) {
    fillEl.style.width = `${pct.toFixed(1)}%`;
    fillEl.classList.toggle('warn', pct <= 40 && pct > 18);
    fillEl.classList.toggle('danger', pct <= 18);
  }
}

function revealCurrentQDeckCard(timedOut = false) {
  stopQDeckTimer();
  const q = appState.qDeckQueue;
  if (!q.length) return;
  const card = q[appState.qDeckCursor % q.length];
  if (appState.qDeckRevealed) return;

  appState.qDeckRevealed = true;
  appState.qDeckTimedOut = timedOut;
  const isRight = appState.qDeckSelected === card.answer;
  appState.qDeckSessionTotal++;
  if (isRight) appState.qDeckSessionRight++;
  saveQDeckCardResult(card.uid, isRight);
  renderApp();
}

function loadCurrentQDeckCard() {
  stopQDeckTimer();
  stopAllAudio();
  const q = appState.qDeckQueue;
  appState.qDeckSelected = null;
  appState.qDeckRevealed = false;
  appState.qDeckTimedOut = false;
  appState.qDeckStarSlots = [null, null, null, null];
  appState.qDeckShowScript = false;
  appState.qDeckShowPivot = false;
  appState.qDeckEliminated = {};
  appState.activeStepHighlight = null;

  if (!q.length) {
    appState.qDeckTotalSec = 45;
    appState.qDeckRemaining = 45;
    return;
  }
  const card = q[appState.qDeckCursor % q.length];
  const pace = getQuestionPaceSeconds(card);
  appState.qDeckTotalSec = pace;
  appState.qDeckRemaining = pace;

  appState.qDeckTimerInterval = setInterval(() => {
    if (appState.activeTab !== 'qdeck' || appState.qDeckRevealed) {
      stopQDeckTimer();
      return;
    }
    if (!isTabActivelyFocused()) {
      updateQDeckTimerDom();
      return;
    }
    if (appState.qDeckRemaining > 0) {
      appState.qDeckRemaining--;
      updateQDeckTimerDom();
      if (appState.qDeckRemaining <= 0) {
        revealCurrentQDeckCard(true);
      }
    }
  }, 1000);
}

const READING_TYPE_META = {
  A: { label: 'TYPE A · Poster / Flyer', short: 'TYPE A · Poster/Flyer', cls: 'type-a' },
  B: { label: 'TYPE B · Email / Notice', short: 'TYPE B · Email/Notice', cls: 'type-b' },
  C: { label: 'TYPE C · Underlined Line', short: 'TYPE C · Underlined', cls: 'type-c' },
  D: { label: 'TYPE D · No Underline', short: 'TYPE D · No Underline', cls: 'type-d' }
};

function classifyReadingType(c) {
  if (!c || c.section !== 'reading') return null;
  const style = c.passageStyle || 'essay';
  const hasTable = !!c.passageTable;
  const pText = c.passageText || '';
  const prompt = c.prompt || '';
  const isEmailNotice =
    style === 'email' ||
    style === 'notice' ||
    style === 'memo' ||
    /各位|お知らせ|締め切り|拝啓|お疲れ様/.test(pText.slice(0, 60));

  if (c.mondaiId === 'r-m7' || hasTable) return 'A';
  if (isEmailNotice && !/＿＿線|下線/.test(prompt)) return 'B';
  if (/＿＿線|下線|<u>/.test(prompt)) return 'C';
  // Also catch questions whose prompt quotes an underlined <u>...</u> phrase from the passage without saying ＿＿線
  for (const m of pText.matchAll(/<u>([^<]+)<\/u>/g)) {
    if (m[1] && prompt.includes(m[1])) return 'C';
  }
  return 'D';
}

function rebuildQDeckQueue(shuffle = true) {
  const all = getAllFlattenedQDeckCards();
  let filtered = all.filter(c => {
    if (appState.qDeckFilter === 'reading') return c.section === 'reading';
    if (appState.qDeckFilter === 'reading-a') return classifyReadingType(c) === 'A';
    if (appState.qDeckFilter === 'reading-b') return classifyReadingType(c) === 'B';
    if (appState.qDeckFilter === 'reading-c') return classifyReadingType(c) === 'C';
    if (appState.qDeckFilter === 'reading-d') return classifyReadingType(c) === 'D';
    if (appState.qDeckFilter === 'grammar') return c.section === 'grammar';
    if (appState.qDeckFilter === 'vocab') return c.section === 'vocab';
    if (appState.qDeckFilter === 'listening') return c.section === 'listening';
    if (appState.qDeckFilter === 'missed') {
      const rec = getQDeckCardRecord(c.uid);
      return rec && rec.result === 'wrong';
    }
    return true;
  });

  if (shuffle) {
    filtered = [...filtered];
    for (let i = filtered.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [filtered[i], filtered[j]] = [filtered[j], filtered[i]];
    }
  }

  appState.qDeckQueue = filtered;
  appState.qDeckCursor = 0;
  if (appState.activeTab === 'qdeck') {
    loadCurrentQDeckCard();
  }
}

function renderQuestionDeckScreen() {
  const examsData = getCurrentExams();
  if (appState.loadingExams || !examsData.length) {
    return `<div class="hero-banner"><b>Loading JLPT ${appState.level} Timed Question Deck...</b></div>`;
  }

  const allCards = getAllFlattenedQDeckCards();
  let missedCount = 0;
  let readCount = 0;
  const rTypeCounts = { A: 0, B: 0, C: 0, D: 0 };
  let gramCount = 0;
  let vocCount = 0;
  let lisCount = 0;
  for (const c of allCards) {
    if (c.section === 'reading') {
      readCount++;
      const rt = classifyReadingType(c);
      if (rt) rTypeCounts[rt]++;
    } else if (c.section === 'grammar') gramCount++;
    else if (c.section === 'vocab') vocCount++;
    else if (c.section === 'listening') lisCount++;
    const rec = getQDeckCardRecord(c.uid);
    if (rec && rec.result === 'wrong') missedCount++;
  }

  const isReadingFilterActive = appState.qDeckFilter === 'reading' || appState.qDeckFilter.startsWith('reading-');

  const queue = appState.qDeckQueue;
  const curCard = queue.length > 0 ? queue[appState.qDeckCursor % queue.length] : null;
  const sessionAccPct =
    appState.qDeckSessionTotal > 0
      ? Math.round((appState.qDeckSessionRight / appState.qDeckSessionTotal) * 100)
      : null;

  const readingSubBarHtml = isReadingFilterActive
    ? `
      <div class="reading-subfilter-bar">
        <button type="button" class="rtype-pill ${
          appState.qDeckFilter === 'reading' ? 'active' : ''
        }" data-action="set-qdeck-filter" data-filter="reading">
          All Reading (${readCount})
        </button>
        <button type="button" class="rtype-pill type-a ${
          appState.qDeckFilter === 'reading-a' ? 'active' : ''
        }" data-action="set-qdeck-filter" data-filter="reading-a">
          TYPE A · Poster/Flyer (${rTypeCounts.A})
        </button>
        <button type="button" class="rtype-pill type-b ${
          appState.qDeckFilter === 'reading-b' ? 'active' : ''
        }" data-action="set-qdeck-filter" data-filter="reading-b">
          TYPE B · Email/Notice (${rTypeCounts.B})
        </button>
        <button type="button" class="rtype-pill type-c ${
          appState.qDeckFilter === 'reading-c' ? 'active' : ''
        }" data-action="set-qdeck-filter" data-filter="reading-c">
          TYPE C · Underlined (${rTypeCounts.C})
        </button>
        <button type="button" class="rtype-pill type-d ${
          appState.qDeckFilter === 'reading-d' ? 'active' : ''
        }" data-action="set-qdeck-filter" data-filter="reading-d">
          TYPE D · No Underline (${rTypeCounts.D})
        </button>
      </div>
    `
    : '';

  const filterBarHtml = `
    <div class="deck-filter-bar">
      <button type="button" class="deck-filter-pill ${
        appState.qDeckFilter === 'all' ? 'active' : ''
      }" data-action="set-qdeck-filter" data-filter="all">
        🎲 Mix All (${allCards.length})
      </button>
      <button type="button" class="deck-filter-pill ${
        isReadingFilterActive ? 'active' : ''
      }" data-action="set-qdeck-filter" data-filter="reading">
        📖 Reading (${readCount})
      </button>
      <button type="button" class="deck-filter-pill ${
        appState.qDeckFilter === 'grammar' ? 'active' : ''
      }" data-action="set-qdeck-filter" data-filter="grammar">
        📝 Grammar (${gramCount})
      </button>
      <button type="button" class="deck-filter-pill ${
        appState.qDeckFilter === 'vocab' ? 'active' : ''
      }" data-action="set-qdeck-filter" data-filter="vocab">
        漢字 Vocab (${vocCount})
      </button>
      <button type="button" class="deck-filter-pill ${
        appState.qDeckFilter === 'listening' ? 'active' : ''
      }" data-action="set-qdeck-filter" data-filter="listening">
        🎧 Listening (${lisCount})
      </button>
      <button type="button" class="deck-filter-pill ${
        appState.qDeckFilter === 'missed' ? 'active' : ''
      }" data-action="set-qdeck-filter" data-filter="missed">
        🔴 Missed (${missedCount})
      </button>
      <button type="button" class="deck-filter-pill" data-action="shuffle-qdeck">
        🔀 Shuffle
      </button>
    </div>
    ${readingSubBarHtml}
  `;

  if (!curCard) {
    return `
      <div class="qdeck-wrap">
        ${filterBarHtml}
        <div class="hero-banner" style="text-align:center; padding:1.75rem 1.2rem;">
          <h2 style="margin:0 0 0.5rem;">🎉 No missed questions in this filter yet!</h2>
          <p style="font-size:0.88rem; color:var(--ink-muted); margin:0 0 1rem;">
            Pick <b>Mix All</b> or any section filter above to start timed question-by-question practice.
          </p>
          <button class="btn-primary" data-action="set-qdeck-filter" data-filter="all">Start Mix All (${allCards.length} Qs)</button>
        </div>
      </div>
    `;
  }

  const isRev = appState.qDeckRevealed;
  const picked = appState.qDeckSelected;
  const pctLeft = Math.max(0, Math.min(100, (appState.qDeckRemaining / Math.max(1, appState.qDeckTotalSec)) * 100));
  const fillStateCls = pctLeft <= 18 ? 'danger' : pctLeft <= 40 ? 'warn' : '';

// Reading Pivot Hint Highlighter (preserves <u> tags and clickable jpdb.io words)
const PIVOT_TRAP_RE = /(確かに|たしかに|もちろん|通常)/g;
const PIVOT_TURN_RE =
  /(しかし|ところが|けれども|けれど|ただし|ただ、|でも、|一方で|一方、|むしろ|実は|それでも|それなのに|にもかかわらず|つきましては|なお、|※)/g;
const PIVOT_ANS_RE =
  /(つまり|結局|要するに|そのため|だから|大切なのは|大切だ|重要だ|ではないだろうか|と思います|と思う|必要があります|必要だ|必ず|一切できません|禁止|不可|のみ|無料|割引|前倒し|締め切り|ご注意|てください|お願いします)/g;
const PIVOT_ALL_TOKENS_RE =
  /(確かに|たしかに|もちろん|通常|しかし|ところが|けれども|けれど|ただし|ただ、|でも、|一方で|一方、|むしろ|実は|それでも|それなのに|にもかかわらず|つきましては|なお、|※|つまり|結局|要するに|そのため|だから|大切なのは|大切だ|重要だ|ではないだろうか|と思います|と思う|必要があります|必要だ|必ず|一切できません|禁止|不可|のみ|無料|割引|前倒し|締め切り|ご注意|てください|お願いします)/g;

function highlightPivotTokensInSegment(seg) {
  if (!seg) return '';
  // Protect <u>...</u> segments so tags are never split
  const uParts = String(seg).split(/(<u>[\s\S]*?<\/u>)/g);
  return uParts
    .map(part => {
      if (part.startsWith('<u>') && part.endsWith('</u>')) {
        return renderClickableJapanese(part);
      }
      return part
        .split(PIVOT_ALL_TOKENS_RE)
        .filter(Boolean)
        .map(tok => {
          if (/^(確かに|たしかに|もちろん|通常)$/.test(tok)) {
            return `<mark class="pivot-trap">${renderClickableJapanese(tok)}</mark>`;
          }
          if (
            /^(しかし|ところが|けれども|けれど|ただし|ただ、|でも、|一方で|一方、|むしろ|実は|それでも|それなのに|にもかかわらず|つきましては|なお、|※)$/.test(
              tok
            )
          ) {
            return `<mark class="pivot-turn">${renderClickableJapanese(tok)}</mark>`;
          }
          if (
            /^(つまり|結局|要するに|そのため|だから|大切なのは|大切だ|重要だ|ではないだろうか|と思います|と思う|必要があります|必要だ|必ず|一切できません|禁止|不可|のみ|無料|割引|前倒し|締め切り|ご注意|てください|お願いします)$/.test(
              tok
            )
          ) {
            return `<mark class="pivot-ans-word">${renderClickableJapanese(tok)}</mark>`;
          }
          return renderClickableJapanese(tok);
        })
        .join('');
    })
    .join('');
}

function passageHasExplicitPivots(text) {
  if (!text) return false;
  PIVOT_TURN_RE.lastIndex = 0;
  PIVOT_ANS_RE.lastIndex = 0;
  return PIVOT_TURN_RE.test(text) || PIVOT_ANS_RE.test(text);
}

function renderPassageWithPivots(text, showPivots, fallbackHighlightLastSentence = false) {
  if (!text) return '';
  if (!showPivots) return renderClickableJapanese(text);

  // Split into sentence-like chunks preserving punctuation and newlines
  const sentences = String(text).match(/[^。！？\n]+[。！？]?|\n+/g) || [String(text)];
  const lastNonEmptyIdx = (() => {
    for (let i = sentences.length - 1; i >= 0; i--) {
      if (sentences[i].trim()) return i;
    }
    return -1;
  })();

  return sentences
    .map((sent, idx) => {
      if (!sent.trim()) return sent.replace(/\n/g, '<br/>');

      PIVOT_TURN_RE.lastIndex = 0;
      const turnMatch = PIVOT_TURN_RE.exec(sent);
      if (turnMatch) {
        const before = sent.slice(0, turnMatch.index);
        const turnWord = turnMatch[0];
        const after = sent.slice(turnMatch.index + turnWord.length);
        // Only split cleanly if we wouldn't bisect an open <u>...</u> tag
        const openBefore = (before.match(/<u>/g) || []).length;
        const closeBefore = (before.match(/<\/u>/g) || []).length;
        if (openBefore === closeBefore) {
          return `${highlightPivotTokensInSegment(before)}<mark class="pivot-turn">${renderClickableJapanese(
            turnWord
          )}</mark><span class="pivot-answer-zone">${highlightPivotTokensInSegment(after)}</span>`;
        }
        return `<span class="pivot-answer-zone">${highlightPivotTokensInSegment(sent)}</span>`;
      }

      PIVOT_ANS_RE.lastIndex = 0;
      if (PIVOT_ANS_RE.test(sent)) {
        return `<span class="pivot-answer-zone">${highlightPivotTokensInSegment(sent)}</span>`;
      }

      if (fallbackHighlightLastSentence && idx === lastNonEmptyIdx) {
        return `<span class="pivot-answer-zone">${highlightPivotTokensInSegment(sent)}</span>`;
      }

      return highlightPivotTokensInSegment(sent);
    })
    .join('');
}

  // Active Step "👁 Show" Highlighting for ALL Reading Types (A, B, C, D) in Q-Deck
  const qdHl = appState.activeStepHighlight;
  const qdWt = getQuestionWalkthrough(curCard);
  const qdSpotStep = qdHl && qdHl.targetKey === curCard.uid && qdWt ? qdHl.step : null;
  const qdSpotKind = qdWt ? qdWt.kind : 'A';
  const qdSpotQuotes = qdSpotStep ? extractStepQuotes(qdWt, qdSpotStep) : [];
  const qdSpot1 = qdSpotStep === 1;
  const qdSpot2 = qdSpotStep === 2;
  const qdSpot3 = qdSpotStep === 3;
  const qdSpotPassage = (qdSpotKind === 'A' && qdSpot2) || (qdSpotKind !== 'A' && (qdSpot2 || qdSpot3));
  const qdSpotNotes = (qdSpotKind === 'A' && qdSpot3) || (qdSpotKind !== 'A' && (qdSpot2 || qdSpot3));

  // Optional Passage / Table Frame
  let passageHtml = '';
  if (curCard.passageText || curCard.passageTable) {
    const showPivot = curCard.section === 'reading' && appState.qDeckShowPivot;
    const combinedText = `${curCard.passageText || ''}\n${curCard.passageNotes || ''}`;
    const needsFallback = showPivot && !passageHasExplicitPivots(combinedText);

    const rTypeKey = curCard.section === 'reading' ? classifyReadingType(curCard) : null;
    const rTypeMeta = rTypeKey ? READING_TYPE_META[rTypeKey] : null;
    const pivotToolbarHtml =
      curCard.section === 'reading'
        ? `
      <div class="pivot-toolbar">
        <div style="display:flex; align-items:center; gap:0.4rem; flex-wrap:wrap;">
          ${rTypeMeta ? `<span class="rtype-card-badge ${rTypeMeta.cls}">${rTypeMeta.label}</span>` : ''}
          <button type="button" class="btn-pivot-hint ${showPivot ? 'active' : ''}" data-action="qdeck-toggle-pivot">
            🔍 ${showPivot ? 'Hide Pivot Hint' : 'Pivot Hint'}
          </button>
        </div>
        ${
          showPivot
            ? `<span class="pivot-legend">
                <span class="pl-chip pl-trap">Setup</span>
                <span class="pl-chip pl-turn">Pivot / ※</span>
                <span class="pl-chip pl-ans">Answer Zone</span>
              </span>`
            : ''
        }
      </div>
    `
        : '';

    const titleBar = curCard.passageTitle
      ? `<div class="passage-title-bar">${renderClickableJapanese(curCard.passageTitle)}</div>`
      : '';
    // On standalone Type D (No Underline) cards in Q-Deck, hide unrelated <u>...</u> tags belonging to other questions sharing the same passage
    const displayPassageText =
      rTypeKey === 'D' ? (curCard.passageText || '').replace(/<\/?u>/g, '') : curCard.passageText || '';
    const paraList = displayPassageText.split(/\n\n+/).filter(Boolean);
    const paragraphs = paraList
      .map((p, idx) => {
        const isLastPara = idx === paraList.length - 1 && !curCard.passageNotes;
        const innerHtml = qdSpotPassage
          ? renderTextWithSpotHighlights(p, qdSpotQuotes, s =>
              renderPassageWithPivots(s, showPivot, needsFallback && isLastPara)
            )
          : renderPassageWithPivots(p, showPivot, needsFallback && isLastPara);
        return `<p class="passage-paragraph">${innerHtml}</p>`;
      })
      .join('');
    let tableHtml = '';
    if (curCard.passageTable) {
      const ths = curCard.passageTable.headers
        .map(h => {
          const hit = qdSpotKind === 'A' && qdSpot2 && hasAnyQuoteMatch(h, qdSpotQuotes);
          return `<th class="${hit ? 'step-spot-cell' : ''}">${
            qdSpotKind === 'A' && qdSpot2 ? renderTextWithSpotHighlights(h, qdSpotQuotes) : renderClickableJapanese(h)
          }</th>`;
        })
        .join('');
      const trs = curCard.passageTable.rows
        .map(
          row =>
            `<tr>${row
              .map(cell => {
                const hit = qdSpotKind === 'A' && qdSpot2 && hasAnyQuoteMatch(cell, qdSpotQuotes);
                return `<td class="${hit ? 'step-spot-cell' : ''}">${
                  qdSpotKind === 'A' && qdSpot2 ? renderTextWithSpotHighlights(cell, qdSpotQuotes) : renderClickableJapanese(cell)
                }</td>`;
              })
              .join('')}</tr>`
        )
        .join('');
      tableHtml = `
        ${qdSpotKind === 'A' && qdSpot2 ? renderSpotBanner(2, 'qdeck-flyer-wt', 'A') : ''}
        <div id="qdeck-table-wrap" class="info-table-wrap ${qdSpotKind === 'A' && qdSpot2 ? 'step-spot-focus' : ''}">
          <table class="info-table"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>
        </div>
      `;
    }
    const notesHtml = curCard.passageNotes
      ? `${qdSpotKind === 'A' && qdSpot3 ? renderSpotBanner(3, 'qdeck-flyer-wt', 'A') : ''}<div id="qdeck-notes-box" class="passage-notes ${
          qdSpotKind === 'A' && qdSpot3 ? 'step-spot-focus' : ''
        }">${
          qdSpotNotes
            ? renderTextWithSpotHighlights(curCard.passageNotes, qdSpotQuotes, s =>
                renderPassageWithPivots(s, showPivot, needsFallback)
              )
            : renderPassageWithPivots(curCard.passageNotes, showPivot, needsFallback)
        }</div>`
      : '';
    passageHtml = `
      ${pivotToolbarHtml}
      ${qdSpotKind !== 'A' && (qdSpot2 || qdSpot3) ? renderSpotBanner(qdSpotStep, 'qdeck-flyer-wt', qdSpotKind) : ''}
      <div id="qdeck-passage-box" class="reading-passage-box style-${curCard.passageStyle || 'essay'} ${
        qdSpotKind !== 'A' && (qdSpot2 || qdSpot3) ? 'step-spot-focus' : ''
      }" style="margin-top:0.35rem;">
        ${titleBar}
        ${paragraphs}
        ${tableHtml}
        ${notesHtml}
      </div>
    `;
  }

  // Optional Listening MP3 Box
  let listeningHtml = '';
  if (curCard.section === 'listening') {
    const isPlaying = appState.playingQuestion === curCard.uid;
    const showScript = isRev || appState.qDeckShowScript;
    const audioSrc = curCard.audioFile || `./audio/d${curCard.paperDay}-q${curCard.qNum}.mp3`;
    const dialogueRows = (curCard.dialogue || [])
      .map(
        line => `
        <div class="dialogue-line">
          <span class="speaker-tag">${line.speaker === 'M' ? '男 (Male)' : '女 (Female)'}</span>
          ${renderClickableJapanese(line.text)}
        </div>
      `
      )
      .join('');
    listeningHtml = `
      <div class="listening-box" style="margin-top:0.35rem;">
        <div style="font-size:0.84rem; color:var(--ink-muted); margin-bottom:0.45rem;">
          🎧 <b>状況：</b>${renderClickableJapanese(curCard.listeningIntro)}
        </div>
        <div class="listening-controls">
          <button class="btn-audio ${isPlaying ? 'playing' : ''}" data-action="qdeck-play-audio">
            ${isPlaying ? '⏹ 音声を停止 (Stop)' : '▶ 音声を再生 (Play MP3)'}
          </button>
          <audio controls preload="none" src="${esc(audioSrc)}" style="height:32px; max-width:230px;"></audio>
          <button class="btn-secondary" data-action="qdeck-toggle-script">
            ${showScript ? '隠す (Hide Text)' : '📖 スクリプト (Script)'}
          </button>
        </div>
        ${showScript ? `<div class="dialogue-transcript">${dialogueRows}</div>` : ''}
      </div>
    `;
  }

  // Optional ★ Sentence Scramble Slot Builder
  let starHtml = '';
  if (curCard.type === 'star') {
    const slots = appState.qDeckStarSlots || [null, null, null, null];
    const slotBoxes = [0, 1, 2, 3]
      .map(sIdx => {
        const isStar = sIdx + 1 === curCard.starPosition;
        const optIdx = slots[sIdx];
        const label =
          optIdx !== null && optIdx !== undefined
            ? `${optIdx + 1}. ${curCard.options[optIdx]}`
            : isStar
            ? '★'
            : `Slot ${sIdx + 1}`;
        return `<span class="star-slot ${isStar ? 'is-star' : ''}" data-action="qdeck-clear-star" data-slot="${sIdx}">${esc(
          label
        )}</span>`;
      })
      .join('');
    const fragBtns = curCard.options
      .map(
        (opt, idx) =>
          `<button class="btn-secondary" style="padding:0.2rem 0.5rem; font-size:0.78rem;" data-action="qdeck-add-star" data-optidx="${idx}">+${
            idx + 1
          }: ${esc(opt)}</button>`
      )
      .join(' ');
    starHtml = `
      <div class="star-builder-box">
        <div style="font-size:0.74rem; font-weight:700; color:var(--ink-muted); margin-bottom:0.28rem;">
          ★ Scramble Helper (Lock Right/Left boundary first; Slot ${curCard.starPosition} is ★):
        </div>
        <div class="star-slots-row">
          <span>${renderClickableJapanese(curCard.prefix)}</span>
          ${slotBoxes}
          <span>${renderClickableJapanese(curCard.suffix)}</span>
        </div>
        <div style="display:flex; gap:0.35rem; flex-wrap:wrap; align-items:center;">
          ${fragBtns}
          <button class="btn-secondary" style="padding:0.2rem 0.5rem; font-size:0.72rem;" data-action="qdeck-reset-star">Clear</button>
        </div>
      </div>
    `;
  }

  // Options List
  const compactGrid = curCard.options.every(o => o.length <= 16) ? 'compact-grid' : '';
  const optionsHtml = curCard.options
    .map((optText, idx) => {
      const isSelected = picked === idx;
      const isElim = !isRev && !!appState.qDeckEliminated?.[idx];
      let rowClass = isSelected ? 'selected' : isElim ? 'eliminated' : '';
      if (isRev) {
        if (idx === curCard.answer) rowClass = 'graded-correct';
        else if (isSelected && idx !== curCard.answer) rowClass = 'graded-wrong';
      }
      const optContent = curCard.mondaiId === 'v-m1' ? esc(optText) : renderClickableJapanese(optText);
      return `
        <div class="option-row ${rowClass}">
          <button type="button" class="option-bubble" data-action="qdeck-select-option" data-optidx="${idx}">
            ${idx + 1}
          </button>
          <div class="option-text">${optContent}</div>
          ${
            !isRev
              ? `<div class="option-actions">
                  <button
                    type="button"
                    class="option-elim-btn ${isElim ? 'active' : ''}"
                    data-action="qdeck-toggle-elim"
                    data-optidx="${idx}"
                    title="${isElim ? 'Restore choice' : 'Cross out / eliminate choice'}"
                    aria-label="${isElim ? 'Restore choice' : 'Eliminate choice'} ${idx + 1}"
                  >${isElim ? '↺' : '✕'}</button>
                  <button type="button" class="option-select-Action" data-action="qdeck-select-option" data-optidx="${idx}">
                    ${isSelected ? '✓ Picked' : 'Pick'}
                  </button>
                </div>`
              : idx === curCard.answer
              ? `<span class="badge badge-pass">✓ 正解</span>`
              : isSelected
              ? `<span class="badge badge-fail">✗ 選択</span>`
              : ''
          }
        </div>
      `;
    })
    .join('');

  // Revealed Answer + Strategy Tip + 4-Choice Elimination
  let revealHtml = '';
  if (isRev) {
    const isRight = picked === curCard.answer;
    const reasons = curCard.optionReasons || [];
    const elimRows = curCard.options
      .map((optText, idx) => {
        const isAns = idx === curCard.answer;
        const isUserWrong = picked === idx && !isAns;
        const itemCls = isAns ? 'elim-correct' : isUserWrong ? 'elim-user-wrong' : '';
        const tag = isUserWrong
          ? ` <span class="badge badge-fail" style="margin-left:0.3rem;">✗ Your Pick</span>`
          : isAns && picked === idx
          ? ` <span class="badge badge-pass" style="margin-left:0.3rem;">✓ Your Pick</span>`
          : '';
        return `
          <div class="elimination-item ${itemCls}">
            <div><b>Choice ${idx + 1}: 「${esc(optText.replace(/<\/?u>/g, ''))}」</b>${tag}</div>
            <div style="margin-top:0.15rem; color:#27272a;">${esc(
              reasons[idx] || (isAns ? '✓ Correct answer.' : '✗ Distractor.')
            )}</div>
          </div>
        `;
      })
      .join('');

    const verdictHeader = appState.qDeckTimedOut
      ? isRight
        ? `⏱ Time's Up — ✓ Your pick (${picked + 1}) was CORRECT!`
        : `⏱ Time's Up! Correct Answer: Choice ${curCard.answer + 1}`
      : isRight
      ? `✓ Correct! (正解：選択肢 ${curCard.answer + 1})`
      : picked !== null && picked !== undefined
      ? `✗ Incorrect (You picked ${picked + 1} · Correct Answer: Choice ${curCard.answer + 1})`
      : `👁 Answer Revealed — Correct Answer: Choice ${curCard.answer + 1}`;

    revealHtml = `
      <div class="explanation-box ${isRight ? 'is-correct' : 'is-wrong'}" style="margin-top:0.85rem;">
        <div style="font-size:0.94rem; margin-bottom:0.35rem;"><b>${verdictHeader}</b></div>
        <div>${esc(curCard.explanation)}</div>
        ${renderStepByStepProcessHtml(curCard, {
          targetKey: curCard.uid,
          returnId: 'qdeck-flyer-wt',
          promptId: 'qdeck-prompt-row',
          passageId: 'qdeck-passage-box',
          tableId: 'qdeck-table-wrap',
          notesId: 'qdeck-notes-box'
        })}
        <div class="elimination-list">
          <div class="elimination-title">🔍 Why Choices 1–${curCard.options.length} Are Right or Wrong:</div>
          ${elimRows}
        </div>
        <details class="cheatsheet-details">
          <summary>⚡ Simple Rules ONLY When You Truly Have to Guess (Tap to View)</summary>
          <ol style="margin:0.4rem 0 0; padding-left:1.25rem; font-size:0.79rem; line-height:1.45;">
            <li><b>Always trust your Japanese instinct first!</b> Never override a real hunch with guessing numbers.</li>
            <li><b>Don’t repeat inside the same section:</b> The same answer number rarely appears twice in a row (only ~13%). If torn between two choices, pick the one different from your previous answer.</li>
            <li><b>Quick Defaults:</b> Written (Vocab/Grammar/Reading) → <b>3</b> (or <b>2</b> if previous was 3). Listening Sections 1–3 (4 choices) → <b>2 or 3</b>. Listening Sections 4–5 (<b>ONLY 3 choices, NO 4!</b>) → <b>2</b> (or <b>1</b> if previous was 2).</li>
          </ol>
        </details>
      </div>
    `;
  }

  return `
    <div class="qdeck-wrap">
      ${filterBarHtml}

      <div class="qdeck-topbar">
        <div class="qdeck-top-meta">
          <div style="display:flex; align-items:center; gap:0.45rem; flex-wrap:wrap;">
            <span class="badge badge-not-started">#${(appState.qDeckCursor % queue.length) + 1} / ${queue.length}</span>
            <span style="font-size:0.78rem; font-weight:800; color:var(--ink);">
              ${appState.level} Paper #${curCard.paperDay} · Q${curCard.qNum} (${esc(curCard.mondaiId.toUpperCase())})
            </span>
            ${
              sessionAccPct !== null
                ? `<span class="badge ${sessionAccPct >= 63 ? 'badge-pass' : 'badge-progress'}">Session: ${
                    appState.qDeckSessionRight
                  }/${appState.qDeckSessionTotal} (${sessionAccPct}%)</span>`
                : ''
            }
          </div>
          <div id="qdeck-timer-box" class="timer-box ${appState.qDeckRemaining <= 10 ? 'urgent' : ''}" title="Target exam pace for this question (auto-pauses if you open jpdb.io)">
            <span>⏱</span>
            <span id="qdeck-timer-val">${formatTime(appState.qDeckRemaining)}</span>
            <span style="font-size:0.72rem; opacity:0.75; font-weight:600;">/ ${formatTime(appState.qDeckTotalSec)}</span>
          </div>
        </div>
        <div class="qdeck-timer-track">
          <div id="qdeck-timer-fill" class="qdeck-timer-fill ${fillStateCls}" style="width:${pctLeft.toFixed(
            1
          )}%;"></div>
        </div>
      </div>

      <div class="qdeck-card">
        <div class="mondai-header" style="margin:0 0 0.7rem; font-size:0.84rem; padding:0.45rem 0.65rem;">
          ${renderClickableJapanese(curCard.mondaiTitle)}
        </div>

        ${passageHtml}
        ${listeningHtml}

        ${qdSpot1 ? renderSpotBanner(1, 'qdeck-flyer-wt', qdSpotKind) : ''}
        <div id="qdeck-prompt-row" class="question-prompt-row ${qdSpot1 ? 'step-spot-focus' : ''}" style="margin-top:0.5rem;">
          <span class="q-number-box">Q</span>
          <div class="q-prompt-text">${
            qdSpot1 ? renderTextWithSpotHighlights(curCard.prompt, qdSpotQuotes) : renderClickableJapanese(curCard.prompt)
          }</div>
        </div>

        ${starHtml}

        <div class="options-list ${compactGrid}">
          ${optionsHtml}
        </div>

        ${revealHtml}
      </div>

      ${
        !isRev
          ? `
        <div class="qdeck-dock">
          <button type="button" class="btn-qdeck-big btn-qdeck-secondary" data-action="qdeck-next">
            Skip ➡
          </button>
          <button type="button" class="btn-qdeck-big btn-qdeck-finish" data-action="qdeck-finish">
            ${picked !== null && picked !== undefined ? `✓ Finish & Check (Choice ${picked + 1})` : '👁 Finish & Reveal Answer'}
          </button>
        </div>
      `
          : `
        <div class="qdeck-dock revealed-mode">
          <button type="button" class="btn-qdeck-big btn-qdeck-secondary" data-action="qdeck-prev">
            ⬅ Back
          </button>
          <button type="button" class="btn-qdeck-big btn-qdeck-next" data-action="qdeck-next">
            Next Question ➡
          </button>
        </div>
      `
      }
    </div>
  `;
}

// Render Backup / Restore Modal
function renderBackupModal() {
  if (!appState.showBackupModal) return '';
  const code = btoa(unescape(encodeURIComponent(JSON.stringify(appState.store))));
  return `
    <div class="word-popup-backdrop" data-action="toggle-backup-modal"></div>
    <div class="word-popup-sheet" style="border-top-color:#15803d;">
      <div class="word-popup-inner">
        <div class="word-popup-top">
          <b>💾 Backup or Restore Your ${appState.level} Progress</b>
          <button class="word-close-btn" data-action="toggle-backup-modal">Close ✕</button>
        </div>
        <div style="font-size:0.82rem; color:#d4d4d8;">
          Your ${appState.level} answers and scores are saved automatically in this browser. Copy the backup code below if you want to move your progress to another phone/browser.
        </div>
        <textarea id="backup-code-box" rows="3" style="width:100%; font-family:monospace; font-size:0.76rem; padding:0.45rem; border-radius:4px;">${esc(
          code
        )}</textarea>
        <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
          <button class="btn-jpdb" data-action="copy-backup">📋 Copy Backup Code</button>
          <button class="btn-jpdb secondary" data-action="restore-backup">📥 Restore from Code in Box</button>
        </div>
      </div>
    </div>
  `;
}

// Main Render Function
function renderApp() {
  const root = document.getElementById('app');
  if (!root) return;

  let mainContent = '';
  if (appState.activeTab === 'exam' && appState.currentExamDay) {
    mainContent = renderExamPaperScreen();
  } else if (appState.activeTab === 'qdeck') {
    mainContent = renderQuestionDeckScreen();
  } else if (appState.activeTab === 'deck') {
    mainContent = renderWordDeckScreen();
  } else if (appState.activeTab === 'progress') {
    mainContent = renderScoreProgressScreen();
  } else {
    mainContent = renderDailyListScreen();
  }

  root.innerHTML = `
    <header class="app-header">
      <div class="header-inner">
        <div class="brand-group">
          <div class="level-switcher" role="group" aria-label="Select JLPT Level">
            <button type="button" class="level-btn ${
              appState.level === 'N3' ? 'active' : ''
            }" data-action="switch-level" data-level="N3">N3</button>
            <button type="button" class="level-btn ${
              appState.level === 'N4' ? 'active' : ''
            }" data-action="switch-level" data-level="N4">N4</button>
          </div>
          <div style="cursor:pointer;" data-action="switch-tab" data-tab="qdeck">
            <div class="brand-title">JLPT ${appState.level} · ${appState.level === 'N3' ? 'Exam & Q-Deck' : '30-Min Daily Exam'}</div>
            <div class="brand-sub">Target: Sun 6 Dec 2026 · Tap any word for jpdb.io</div>
          </div>
        </div>
        <nav class="nav-tabs">
          <button class="nav-tab ${
            appState.activeTab === 'qdeck' ? 'active' : ''
          }" data-action="switch-tab" data-tab="qdeck">
            🎯 Q-Deck
          </button>
          <button class="nav-tab ${
            appState.activeTab === 'daily' || appState.activeTab === 'exam' ? 'active' : ''
          }" data-action="switch-tab" data-tab="daily">
            📅 Papers
          </button>
          <button class="nav-tab ${
            appState.activeTab === 'deck' ? 'active' : ''
          }" data-action="switch-tab" data-tab="deck">
            🃏 Words
          </button>
          <button class="nav-tab ${
            appState.activeTab === 'progress' ? 'active' : ''
          }" data-action="switch-tab" data-tab="progress">
            📈 Scores
          </button>
        </nav>
      </div>
    </header>

    <main class="main-container ${appState.activeTab === 'deck' ? 'is-deck-tab' : ''}">
      ${mainContent}
    </main>

    ${renderBackupModal()}
  `;
}

// Global Event Delegation
document.addEventListener('click', event => {
  // 1. If a Japanese word link (.jp-word) or jpdb button (a.btn-jpdb) was clicked, let the native link open directly!
  const wordEl = event.target.closest('.jp-word, a.btn-jpdb');
  if (wordEl) {
    event.stopPropagation();
    return;
  }

  // 2. Check data-action buttons
  const actionEl = event.target.closest('[data-action]');
  if (!actionEl) return;

  const action = actionEl.getAttribute('data-action');

  if (action === 'switch-level') {
    const newLevel = (actionEl.getAttribute('data-level') || 'N3').toUpperCase();
    if (newLevel === appState.level) return;
    stopExamTimer();
    stopQDeckTimer();
    stopAllAudio();
    appState.level = newLevel;
    try {
      localStorage.setItem(LEVEL_STORAGE_KEY, newLevel);
      const url = new URL(window.location.href);
      url.searchParams.set('level', newLevel.toLowerCase());
      window.history.replaceState({}, '', url.toString());
    } catch {}
    appState.store = loadStateForLevel(newLevel);
    appState.currentExamDay = null;
    appState.deckQueue = [];
    appState.qDeckQueue = [];
    if (appState.activeTab === 'exam') appState.activeTab = 'daily';
    ensureExamsLoaded(newLevel);
    if (appState.activeTab === 'deck') ensureDeckLoaded(newLevel);
    if (appState.activeTab === 'qdeck' && appState.examsByLevel[newLevel]) {
      rebuildQDeckQueue(true);
      renderApp();
    }
    return;
  }

  if (action === 'share-level-link') {
    const targetLvl = appState.level === 'N3' ? 'n4' : 'n3';
    const shareUrl = `${window.location.origin}${window.location.pathname}?level=${targetLvl}`;
    navigator.clipboard?.writeText(shareUrl);
    alert(
      `Copied direct ${targetLvl.toUpperCase()} link to clipboard:\n${shareUrl}\n\nSend this to your friend—it will open directly on the ${targetLvl.toUpperCase()} exam papers with his own independent progress!`
    );
    return;
  }

  if (action === 'switch-tab') {
    const tab = actionEl.getAttribute('data-tab');
    stopExamTimer();
    stopQDeckTimer();
    stopAllAudio();
    appState.activeWordPopup = null;
    appState.activeTab = tab;
    if (tab === 'deck') {
      ensureDeckLoaded(appState.level);
    } else if (tab === 'qdeck') {
      if (!appState.qDeckQueue.length) {
        rebuildQDeckQueue(true);
      } else if (!appState.qDeckRevealed) {
        loadCurrentQDeckCard();
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderApp();
    return;
  }

  // --- Q-DECK ACTIONS ---
  if (action === 'set-qdeck-filter') {
    appState.qDeckFilter = actionEl.getAttribute('data-filter') || 'all';
    rebuildQDeckQueue(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderApp();
    return;
  }

  if (action === 'shuffle-qdeck') {
    rebuildQDeckQueue(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderApp();
    return;
  }

  if (action === 'qdeck-select-option') {
    if (appState.qDeckRevealed) return;
    const optIdx = Number(actionEl.getAttribute('data-optidx'));
    if (appState.qDeckSelected === optIdx) {
      appState.qDeckSelected = null;
    } else {
      appState.qDeckSelected = optIdx;
      if (appState.qDeckEliminated?.[optIdx]) {
        delete appState.qDeckEliminated[optIdx];
      }
    }
    renderApp();
    return;
  }

  if (action === 'qdeck-toggle-elim') {
    if (appState.qDeckRevealed) return;
    const optIdx = Number(actionEl.getAttribute('data-optidx'));
    if (!appState.qDeckEliminated) appState.qDeckEliminated = {};
    if (appState.qDeckEliminated[optIdx]) {
      delete appState.qDeckEliminated[optIdx];
    } else {
      appState.qDeckEliminated[optIdx] = true;
      if (appState.qDeckSelected === optIdx) {
        appState.qDeckSelected = null;
      }
    }
    renderApp();
    return;
  }

  if (action === 'qdeck-finish') {
    revealCurrentQDeckCard(false);
    return;
  }

  if (action === 'qdeck-next') {
    const q = appState.qDeckQueue;
    if (!q.length) return;
    appState.qDeckCursor = (appState.qDeckCursor + 1) % q.length;
    loadCurrentQDeckCard();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderApp();
    return;
  }

  if (action === 'qdeck-prev') {
    const q = appState.qDeckQueue;
    if (!q.length) return;
    appState.qDeckCursor = (appState.qDeckCursor - 1 + q.length) % q.length;
    loadCurrentQDeckCard();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderApp();
    return;
  }

  if (action === 'qdeck-add-star') {
    if (appState.qDeckRevealed) return;
    const optIdx = Number(actionEl.getAttribute('data-optidx'));
    const slots = [...(appState.qDeckStarSlots || [null, null, null, null])];
    const emptyIdx = slots.findIndex(x => x === null || x === undefined);
    if (emptyIdx !== -1 && !slots.includes(optIdx)) {
      slots[emptyIdx] = optIdx;
      appState.qDeckStarSlots = slots;
      const curCard = appState.qDeckQueue[appState.qDeckCursor % Math.max(1, appState.qDeckQueue.length)];
      if (curCard && slots[curCard.starPosition - 1] !== null) {
        appState.qDeckSelected = slots[curCard.starPosition - 1];
      }
      renderApp();
    }
    return;
  }

  if (action === 'qdeck-clear-star') {
    if (appState.qDeckRevealed) return;
    const slotIdx = Number(actionEl.getAttribute('data-slot'));
    if (appState.qDeckStarSlots) appState.qDeckStarSlots[slotIdx] = null;
    renderApp();
    return;
  }

  if (action === 'qdeck-reset-star') {
    if (appState.qDeckRevealed) return;
    appState.qDeckStarSlots = [null, null, null, null];
    renderApp();
    return;
  }

  if (action === 'qdeck-toggle-script') {
    appState.qDeckShowScript = !appState.qDeckShowScript;
    renderApp();
    return;
  }

  if (action === 'qdeck-toggle-pivot') {
    appState.qDeckShowPivot = !appState.qDeckShowPivot;
    renderApp();
    return;
  }

  if (action === 'show-flyer-step') {
    const targetKey = actionEl.getAttribute('data-targetkey');
    const step = Number(actionEl.getAttribute('data-step'));
    const scrollId = actionEl.getAttribute('data-scrollid');
    const returnId = actionEl.getAttribute('data-returnid');
    const cur = appState.activeStepHighlight;
    if (cur && cur.targetKey === targetKey && cur.step === step) {
      appState.activeStepHighlight = null;
      renderApp();
      return;
    }
    appState.activeStepHighlight = { targetKey, step, returnId };
    renderApp();
    if (scrollId) {
      setTimeout(() => {
        const container = document.getElementById(scrollId);
        if (!container) return;
        const firstMark = container.querySelector('.step-spot-mark');
        (firstMark || container).scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 30);
    }
    return;
  }

  if (action === 'clear-step-highlight') {
    appState.activeStepHighlight = null;
    renderApp();
    return;
  }

  if (action === 'scroll-to-el') {
    const targetId = actionEl.getAttribute('data-target');
    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    return;
  }

  if (action === 'qdeck-play-audio') {
    const q = appState.qDeckQueue;
    const curCard = q.length ? q[appState.qDeckCursor % q.length] : null;
    if (!curCard) return;
    if (appState.playingQuestion === curCard.uid) {
      stopAllAudio();
      renderApp();
      return;
    }
    stopAllAudio();
    appState.playingQuestion = curCard.uid;
    renderApp();
    playExamChime().then(() => {
      if (appState.playingQuestion !== curCard.uid) return;
      const audioSrc = curCard.audioFile || `./audio/d${curCard.paperDay}-q${curCard.qNum}.mp3`;
      const audio = new Audio(audioSrc);
      currentAudioEl = audio;
      audio.onended = () => {
        if (appState.playingQuestion === curCard.uid) {
          appState.playingQuestion = null;
          currentAudioEl = null;
          renderApp();
        }
      };
      audio.onerror = () => {
        appState.playingQuestion = null;
        currentAudioEl = null;
        appState.qDeckShowScript = true;
        renderApp();
      };
      audio.play().catch(() => {
        appState.playingQuestion = null;
        currentAudioEl = null;
        appState.qDeckShowScript = true;
        renderApp();
      });
    });
    return;
  }

  if (action === 'toggle-deck-view-mode') {
    const prevCursorWord = appState.deckQueue[appState.deckCursor % Math.max(1, appState.deckQueue.length)]?.w;
    appState.deckViewMode = appState.deckViewMode === 'card' ? 'table' : 'card';
    rebuildDeckQueue(false);
    if (prevCursorWord && appState.deckQueue.length) {
      const foundIdx = appState.deckQueue.findIndex(c => c.w === prevCursorWord);
      if (foundIdx !== -1) appState.deckCursor = foundIdx;
    }
    renderApp();
    return;
  }

  if (action === 'toggle-hide-katakana') {
    appState.deckHideKatakana = !appState.deckHideKatakana;
    rebuildDeckQueue(false);
    renderApp();
    return;
  }

  if (action === 'toggle-mask-reading') {
    appState.tableMaskReading = !appState.tableMaskReading;
    renderApp();
    return;
  }

  if (action === 'toggle-mask-meaning') {
    appState.tableMaskMeaning = !appState.tableMaskMeaning;
    renderApp();
    return;
  }

  if (action === 'reveal-masked-cell') {
    actionEl.classList.toggle('revealed');
    return;
  }

  if (action === 'rate-table-row') {
    const cid = actionEl.getAttribute('data-cid');
    const word = actionEl.getAttribute('data-word');
    const st = actionEl.getAttribute('data-status');
    if (cid && st) {
      const cardObj = { id: cid, w: word || cid };
      const currentSt = getCardStatus(cardObj);
      const nextSt = currentSt === st ? 'new' : st;
      setCardStatus(cardObj, nextSt);
      const tr = document.getElementById(`tbl-row-${cid}`);
      if (tr) {
        tr.classList.remove('row-struggling', 'row-reviewing', 'row-mastered');
        if (nextSt === 'struggling') tr.classList.add('row-struggling');
        else if (nextSt === 'reviewing') tr.classList.add('row-reviewing');
        else if (nextSt === 'mastered') tr.classList.add('row-mastered');
        tr.querySelectorAll('.mini-rate-btn').forEach(b => {
          b.classList.toggle('active', b.getAttribute('data-status') === nextSt);
        });
      }
    }
    return;
  }

  if (action === 'flip-anki-card') {
    if (!appState.deckFlipped) {
      appState.deckFlipped = true;
    } else {
      const q = appState.deckQueue;
      if (q.length > 0) {
        appState.deckCursor = (appState.deckCursor + 1) % q.length;
        appState.deckSessionReviewed++;
      }
      appState.deckFlipped = false;
    }
    renderApp();
    return;
  }

  if (action === 'rate-anki-card') {
    const rating = actionEl.getAttribute('data-rating'); // 'again' | 'good' | 'easy'
    const q = appState.deckQueue;
    if (!q.length) return;
    const idx = appState.deckCursor % q.length;
    const curCard = q[idx];

    appState.deckSessionReviewed++;

    if (rating === 'again') {
      setCardStatus(curCard, 'struggling');
      q.splice(idx, 1);
      const reinsertPos = Math.min(q.length, idx + 5);
      q.splice(reinsertPos, 0, curCard);
      if (q.length > 0) appState.deckCursor = idx % q.length;
    } else if (rating === 'good') {
      setCardStatus(curCard, 'reviewing');
      appState.deckCursor = (idx + 1) % q.length;
    } else if (rating === 'easy') {
      setCardStatus(curCard, 'mastered');
      if (appState.deckHideMastered && appState.deckFilter !== 'weak') {
        q.splice(idx, 1);
        if (q.length > 0) {
          appState.deckCursor = idx % q.length;
        }
      } else {
        appState.deckCursor = (idx + 1) % q.length;
      }
    }

    appState.deckFlipped = false;
    renderApp();
    return;
  }

  if (action === 'set-deck-filter') {
    appState.deckFilter = actionEl.getAttribute('data-filter') || 'all';
    rebuildDeckQueue(false);
    renderApp();
    return;
  }

  if (action === 'toggle-hide-mastered') {
    appState.deckHideMastered = !appState.deckHideMastered;
    rebuildDeckQueue(false);
    renderApp();
    return;
  }

  if (action === 'shuffle-deck') {
    rebuildDeckQueue(true);
    renderApp();
    return;
  }

  if (action === 'prev-anki-card') {
    const q = appState.deckQueue;
    if (!q.length) return;
    appState.deckCursor = (appState.deckCursor - 1 + q.length) % q.length;
    appState.deckFlipped = false;
    renderApp();
    return;
  }

  if (action === 'next-anki-card') {
    const q = appState.deckQueue;
    if (!q.length) return;
    appState.deckCursor = (appState.deckCursor + 1) % q.length;
    appState.deckFlipped = false;
    renderApp();
    return;
  }

  if (action === 'open-exam') {
    const dayNum = Number(actionEl.getAttribute('data-day'));
    appState.currentExamDay = dayNum;
    appState.activeTab = 'exam';
    appState.showJumpDrawer = false;
    appState.activeWordPopup = null;
    const st = getDayState(dayNum);
    appState.activeBooklet = st.lastBooklet || 1;
    startExamTimer(dayNum);
    renderApp();

    if (st.status === 'in_progress' && st.lastQuestion > 1) {
      setTimeout(() => {
        const qEl = document.getElementById(`q-block-${st.lastQuestion}`);
        if (qEl) qEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    return;
  }

  if (action === 'switch-booklet') {
    const bId = Number(actionEl.getAttribute('data-booklet')) || 1;
    stopAllAudio();
    appState.activeBooklet = bId;
    if (appState.currentExamDay) {
      const st = getDayState(appState.currentExamDay);
      st.lastBooklet = bId;
      saveStore();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderApp();
    return;
  }

  if (action === 'pause-and-exit') {
    stopExamTimer();
    stopAllAudio();
    appState.activeWordPopup = null;
    appState.activeTab = 'daily';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderApp();
    return;
  }

  if (action === 'toggle-jump-drawer') {
    appState.showJumpDrawer = !appState.showJumpDrawer;
    renderApp();
    return;
  }

  if (action === 'jump-to-q') {
    const qNum = Number(actionEl.getAttribute('data-qnum'));
    appState.showJumpDrawer = false;
    if (appState.currentExamDay) {
      const exam = getExamByDay(appState.currentExamDay);
      const qObj = exam?.questions.find(q => q.qNum === qNum);
      if (exam?.format === 'full' && qObj?.booklet) {
        appState.activeBooklet = qObj.booklet;
        const st = getDayState(appState.currentExamDay);
        st.lastBooklet = qObj.booklet;
        saveStore();
      }
    }
    renderApp();
    setTimeout(() => {
      const el = document.getElementById(`q-block-${qNum}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 30);
    return;
  }

  if (action === 'select-option') {
    const qNum = Number(actionEl.getAttribute('data-qnum'));
    const optIdx = Number(actionEl.getAttribute('data-optidx'));
    if (!appState.currentExamDay) return;
    const st = getDayState(appState.currentExamDay);
    if (st.status === 'completed') return;

    if (st.answers[qNum] === optIdx) {
      delete st.answers[qNum];
    } else {
      st.answers[qNum] = optIdx;
      if (st.eliminated?.[qNum]?.[optIdx]) {
        delete st.eliminated[qNum][optIdx];
      }
    }
    st.lastQuestion = qNum;
    st.status = 'in_progress';
    appState.activeWordPopup = null;
    saveStore();
    renderApp();
    return;
  }

  if (action === 'toggle-elim-option') {
    const qNum = Number(actionEl.getAttribute('data-qnum'));
    const optIdx = Number(actionEl.getAttribute('data-optidx'));
    if (!appState.currentExamDay) return;
    const st = getDayState(appState.currentExamDay);
    if (st.status === 'completed') return;

    if (!st.eliminated) st.eliminated = {};
    if (!st.eliminated[qNum]) st.eliminated[qNum] = {};
    if (st.eliminated[qNum][optIdx]) {
      delete st.eliminated[qNum][optIdx];
    } else {
      st.eliminated[qNum][optIdx] = true;
      if (st.answers[qNum] === optIdx) {
        delete st.answers[qNum];
      }
    }
    st.status = 'in_progress';
    saveStore();
    renderApp();
    return;
  }

  if (action === 'add-star-frag') {
    const qNum = Number(actionEl.getAttribute('data-qnum'));
    const optIdx = Number(actionEl.getAttribute('data-optidx'));
    const st = getDayState(appState.currentExamDay);
    if (st.status === 'completed') return;
    const slots = st.starSlots[qNum] ? [...st.starSlots[qNum]] : [null, null, null, null];
    const emptyIdx = slots.findIndex(x => x === null || x === undefined);
    if (emptyIdx !== -1 && !slots.includes(optIdx)) {
      slots[emptyIdx] = optIdx;
      st.starSlots[qNum] = slots;
      const examsData = getCurrentExams();
      const exam = examsData.find(e => e.day === appState.currentExamDay);
      const qObj = exam?.questions.find(q => q.qNum === qNum);
      if (qObj && slots[qObj.starPosition - 1] !== null) {
        st.answers[qNum] = slots[qObj.starPosition - 1];
      }
      st.lastQuestion = qNum;
      saveStore();
      renderApp();
    }
    return;
  }

  if (action === 'clear-star-slot') {
    const qNum = Number(actionEl.getAttribute('data-qnum'));
    const slotIdx = Number(actionEl.getAttribute('data-slot'));
    const st = getDayState(appState.currentExamDay);
    if (st.status === 'completed' || !st.starSlots[qNum]) return;
    st.starSlots[qNum][slotIdx] = null;
    saveStore();
    renderApp();
    return;
  }

  if (action === 'reset-star') {
    const qNum = Number(actionEl.getAttribute('data-qnum'));
    const st = getDayState(appState.currentExamDay);
    if (st.status === 'completed') return;
    delete st.starSlots[qNum];
    saveStore();
    renderApp();
    return;
  }

  if (action === 'play-audio') {
    const qNum = Number(actionEl.getAttribute('data-qnum'));
    const examsData = getCurrentExams();
    const exam = examsData.find(e => e.day === appState.currentExamDay);
    const q = exam?.questions.find(x => x.qNum === qNum);
    if (q) togglePlayListeningQuestion(q);
    return;
  }

  if (action === 'toggle-script') {
    const qNum = Number(actionEl.getAttribute('data-qnum'));
    appState.openTranscripts[qNum] = !appState.openTranscripts[qNum];
    renderApp();
    return;
  }

  if (action === 'grade-exam') {
    if (!appState.currentExamDay) return;
    const examsData = getCurrentExams();
    const exam = examsData.find(e => e.day === appState.currentExamDay);
    const st = getDayState(exam.day);
    const answeredCount = Object.keys(st.answers).length;
    if (answeredCount < exam.totalQuestions) {
      const ok = window.confirm(
        `You have answered ${answeredCount} of ${exam.totalQuestions} questions.\n\nIf you just want to take a break and continue later today, tap Cancel and use "Save & Exit".\n\nGrade ${appState.level} Day ${exam.day} paper now?`
      );
      if (!ok) return;
    }
    stopExamTimer();
    stopAllAudio();
    st.status = 'completed';
    st.score = computeExamScore(exam, st.answers);
    st.completedAt = new Date().toISOString();
    saveStore();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderApp();
    return;
  }

  if (action === 'reset-day') {
    const dayNum = Number(actionEl.getAttribute('data-day'));
    const ok = window.confirm(`Reset all answers and timer for ${appState.level} Day ${dayNum}?`);
    if (!ok) return;
    delete appState.store.days[dayNum];
    saveStore();
    if (appState.activeTab === 'exam' && appState.currentExamDay === dayNum) {
      startExamTimer(dayNum);
    }
    renderApp();
    return;
  }

  if (action === 'toggle-backup-modal') {
    appState.showBackupModal = !appState.showBackupModal;
    renderApp();
    return;
  }

  if (action === 'copy-backup') {
    const box = document.getElementById('backup-code-box');
    if (box) {
      box.select();
      navigator.clipboard?.writeText(box.value);
      alert('Backup code copied to clipboard!');
    }
    return;
  }

  if (action === 'restore-backup') {
    const box = document.getElementById('backup-code-box');
    if (!box || !box.value.trim()) return;
    try {
      const decoded = JSON.parse(decodeURIComponent(escape(atob(box.value.trim()))));
      if (decoded && decoded.days) {
        appState.store = decoded;
        saveStore();
        appState.showBackupModal = false;
        renderApp();
        alert('Progress restored successfully!');
      }
    } catch {
      alert('Invalid backup code.');
    }
  }
});

// Keyboard shortcuts for Anki Word Deck (Space = Flip, 1 = Again, 2 = Good, 3 = Easy, Left/Right = Prev/Next)
document.addEventListener('keydown', event => {
  if (appState.activeTab !== 'deck' || appState.showBackupModal) return;
  if (event.target && (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA')) return;

  if (event.code === 'Space') {
    event.preventDefault();
    document.querySelector('[data-action="flip-anki-card"]')?.click();
  } else if (event.key === '1') {
    document.querySelector('[data-rating="again"]')?.click();
  } else if (event.key === '2') {
    document.querySelector('[data-rating="good"]')?.click();
  } else if (event.key === '3') {
    document.querySelector('[data-rating="easy"]')?.click();
  } else if (event.key === 'ArrowRight') {
    document.querySelector('[data-action="next-anki-card"]')?.click();
  } else if (event.key === 'ArrowLeft') {
    document.querySelector('[data-action="prev-anki-card"]')?.click();
  }
});

// Initial Load & Render
ensureExamsLoaded(appState.level);
