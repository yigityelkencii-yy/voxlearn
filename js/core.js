/* VoxLearn — Ortak çekirdek: kelime verisi bağlama, hafıza/localStorage, seri ve günlük hedef, ses, telaffuz, konfeti, kart eğme, toast, odak modu, seviye testi. */
var STORAGE_VAULT_KEY = 'voxlearn_mistake_vault_v1';
var mistakeVault = [];
// ==================== MASTER VOCABULARY DATA ====================

const wordGrammarMap = {
  "will": {
"topicId": "a2-future",
"topicTitle": "Future: will ve be going to",
"lvl": "A2"
  },
  "can": {
"topicId": "a1-can-cant",
"topicTitle": "Can / can't",
"lvl": "A1"
  },
  "could": {
"topicId": "b1-modals-deduction",
"topicTitle": "Modals of Deduction",
"lvl": "B1"
  },
  "must": {
"topicId": "a2-should-must-have-to",
"topicTitle": "Should / must / have to",
"lvl": "A2"
  },
  "should": {
"topicId": "a2-should-must-have-to",
"topicTitle": "Should / must / have to",
"lvl": "A2"
  },
  "since": {
"topicId": "b1-ppc",
"topicTitle": "Present Perfect Continuous",
"lvl": "B1"
  },
  "for": {
"topicId": "a2-present-perfect-intro",
"topicTitle": "Present Perfect'e giriş",
"lvl": "A2"
  },
  "already": {
"topicId": "a2-present-perfect-intro",
"topicTitle": "Present Perfect'e giriş",
"lvl": "A2"
  },
  "yet": {
"topicId": "a2-present-perfect-intro",
"topicTitle": "Present Perfect'e giriş",
"lvl": "A2"
  },
  "ever": {
"topicId": "a2-present-perfect-intro",
"topicTitle": "Present Perfect'e giriş",
"lvl": "A2"
  },
  "never": {
"topicId": "a2-present-perfect-intro",
"topicTitle": "Present Perfect'e giriş",
"lvl": "A2"
  },
  "yesterday": {
"topicId": "a2-past-simple",
"topicTitle": "Past Simple",
"lvl": "A2"
  },
  "ago": {
"topicId": "a2-past-simple",
"topicTitle": "Past Simple",
"lvl": "A2"
  },
  "used to": {
"topicId": "b1-used-to-would",
"topicTitle": "Used to / Would",
"lvl": "B1"
  },
  "would": {
"topicId": "b1-used-to-would",
"topicTitle": "Used to / Would",
"lvl": "B1"
  },
  "if": {
"topicId": "b1-conditionals-0-1",
"topicTitle": "Conditionals (Koşul)",
"lvl": "B1"
  },
  "unless": {
"topicId": "b1-conditionals-0-1",
"topicTitle": "Conditionals (Koşul)",
"lvl": "B1"
  },
  "who": {
"topicId": "b1-relative-clauses",
"topicTitle": "Relative Clauses",
"lvl": "B1"
  },
  "which": {
"topicId": "b1-relative-clauses",
"topicTitle": "Relative Clauses",
"lvl": "B1"
  },
  "there": {
"topicId": "a1-there-is-are",
"topicTitle": "There is / There are",
"lvl": "A1"
  },
  "some": {
"topicId": "a2-some-any-much-many",
"topicTitle": "Some / any / much / many",
"lvl": "A2"
  },
  "any": {
"topicId": "a2-some-any-much-many",
"topicTitle": "Some / any / much / many",
"lvl": "A2"
  },
  "many": {
"topicId": "a2-some-any-much-many",
"topicTitle": "Some / any / much / many",
"lvl": "A2"
  },
  "much": {
"topicId": "a2-some-any-much-many",
"topicTitle": "Some / any / much / many",
"lvl": "A2"
  }
};

// ==================== MEMORY & LOCALSTORAGE ====================
const STORAGE_KNOWN_KEY = 'voxlearn_known_v1';
const STORAGE_LEARN_KEY = 'voxlearn_learn_v1';
const STORAGE_LVL_KEY = 'voxlearn_active_lvl_v1';
const STORAGE_REV_KEY = 'voxlearn_reverse_mode_v1';
const STORAGE_SHUFFLE_KEY = 'voxlearn_shuffle_mode_v1';
const STORAGE_BATCH_INDEX_KEY = 'voxlearn_batch_index_v1';
const STORAGE_STREAK_KEY = 'voxlearn_streak_v1';
const STORAGE_LAST_ACTIVE_KEY = 'voxlearn_last_active_date_v1';
const STORAGE_TODAY_DATE_KEY = 'voxlearn_today_date_v1';
const STORAGE_TODAY_COUNT_KEY = 'voxlearn_today_count_v1';
const STORAGE_GOAL_KEY = 'voxlearn_daily_goal_v1';
const STORAGE_CUSTOM_WORDS_KEY = 'voxlearn_custom_words_v1';
// STORAGE_VAULT_KEY & mistakeVault declared at top

let knownSet = new Set();
let learnSet = new Set();
let activeLevelFilter = 'ALL';
let isReverseMode = false;
let isShuffleMode = true; // Varsayılan olarak rastgele/karışık sıra ile açılır
let fcShuffledPool = null;
let fcCurrentLevelCached = null;

let streakCount = 1;
let todayPracticed = 0;
let dailyGoal = 20;

// Heat Streak Engine Variable
let heatCombo = 0;

function getTodayString() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getYesterdayString() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// ==================== ARKA PLAN ADAPTİF HAFIZA VE AZALAN OLASILIK MOTORU ====================
const STORAGE_MEMORY_DECAY_KEY = 'voxlearn_memory_decay_v1';
let memoryDecayMap = {};

function loadMemoryDecay() {
  try {
    memoryDecayMap = JSON.parse(localStorage.getItem(STORAGE_MEMORY_DECAY_KEY) || '{}');
  } catch(e) { memoryDecayMap = {}; }
}

function saveMemoryDecay() {
  try {
    localStorage.setItem(STORAGE_MEMORY_DECAY_KEY, JSON.stringify(memoryDecayMap));
  } catch(e) {}
}

function updateWordDecayStatus(wordStr, isSuccess) {
  if (!wordStr) return null;
  const now = Date.now();
  const entry = memoryDecayMap[wordStr] || {
    streak: 0,
    weight: 1.0,
    lastSeen: now,
    reviewCount: 0,
    lapses: 0
  };
  entry.reviewCount = (entry.reviewCount || 0) + 1;
  entry.lastSeen = now;

  if (!isSuccess) {
    entry.streak = 0;
    entry.weight = 1.0;
    entry.lapses = (entry.lapses || 0) + 1;
  } else {
    entry.streak = (entry.streak || 0) + 1;
    if (entry.streak === 1) {
      entry.weight = 0.50; // %50 çıkma olasılığı
    } else if (entry.streak === 2) {
      entry.weight = 0.25; // %25 çıkma olasılığı
    } else if (entry.streak === 3) {
      entry.weight = 0.10; // %10 çıkma olasılığı
    } else {
      entry.weight = 0.03; // %3 çıkma olasılığı (kalıcı hafıza)
    }
  }

  memoryDecayMap[wordStr] = entry;
  saveMemoryDecay();
  return entry;
}

// Unutma eğrisi: bilinen kelimenin çıkma ihtimali zamanla yavaşça geri yükselir
// (seri ne kadar uzunsa geri dönüş o kadar yavaş). Kullanıcıya gösterilmez.
function getEffectiveDecayWeight(wordStr) {
  const entry = memoryDecayMap[wordStr];
  if (!entry) return 0.35;
  const days = Math.max(0, (Date.now() - (entry.lastSeen || Date.now())) / 86400000);
  const halfLifeDays = [1, 2, 4, 10, 30][Math.min(entry.streak || 0, 4)];
  return Math.min(1, (entry.weight || 0.35) * Math.pow(2, days / halfLifeDays));
}

function loadMemory() {
  loadMemoryDecay();
  try {
    const k = JSON.parse(localStorage.getItem(STORAGE_KNOWN_KEY) || '[]');
    knownSet = new Set(k);
  } catch(e) { knownSet = new Set(); }

  try {
    const l = JSON.parse(localStorage.getItem(STORAGE_LEARN_KEY) || '[]');
    learnSet = new Set(l);
  } catch(e) { learnSet = new Set(); }

  try {
    const allCountEl = document.getElementById('lvlAllCount');
    if (allCountEl) allCountEl.textContent = allWords.length.toLocaleString('tr-TR');
  } catch(e) {}

  try {
    const savedLvl = localStorage.getItem(STORAGE_LVL_KEY);
    if (savedLvl && ['ALL', 'A1', 'A2', 'B1', 'B2', 'C1', 'AWL', 'PV', 'CONF'].includes(savedLvl)) {
      activeLevelFilter = savedLvl;
    }
  } catch(e) {}

  try {
    isReverseMode = localStorage.getItem(STORAGE_REV_KEY) === '1';
  } catch(e) {}

  try {
    const savedShuffle = localStorage.getItem(STORAGE_SHUFFLE_KEY);
    isShuffleMode = savedShuffle === null ? true : (savedShuffle === '1');
  } catch(e) { isShuffleMode = true; }

  loadSavedBatchIndex();
  loadStreakAndGoal();
  loadLeitnerBoxes();
  loadMistakeVault();
  updateGlobalStatsUI();
  updateReverseModeUI();
  updateShuffleModeUI();
  updateDueCountUI(); updateLeitnerMatrixUI();
  loadSavedTheme();
  loadSavedFocusMode();
  loadSavedLearnerTrack();
}

function saveMemory() {
  try {
    localStorage.setItem(STORAGE_KNOWN_KEY, JSON.stringify([...knownSet]));
    localStorage.setItem(STORAGE_LEARN_KEY, JSON.stringify([...learnSet]));
    localStorage.setItem(STORAGE_LVL_KEY, activeLevelFilter);
    localStorage.setItem(STORAGE_REV_KEY, isReverseMode ? '1' : '0');
    localStorage.setItem(STORAGE_SHUFFLE_KEY, isShuffleMode ? '1' : '0');
  } catch(e) {}
  updateGlobalStatsUI();
}

function recordWordStatus(wordStr, isKnown) {
  if (!wordStr) return;
  if (isKnown) {
    knownSet.add(wordStr);
    learnSet.delete(wordStr);
  } else {
    learnSet.add(wordStr);
    knownSet.delete(wordStr);
  }
  updateWordDecayStatus(wordStr, isKnown);
  updateWordLeitner(wordStr, isKnown);
  saveMemory();
  incrementActivityCount();
  logHeatmapActivity(1);
}

function updateGlobalStatsUI() {
  const navKnown = document.getElementById('navKnownCount');
  const navLearn = document.getElementById('navLearnCount');
  if (navKnown) navKnown.innerText = knownSet.size;
  if (navLearn) navLearn.innerText = learnSet.size;
  const reviewBadge = document.getElementById('sideReviewBadge');
  if (reviewBadge) { reviewBadge.innerText = learnSet.size; reviewBadge.classList.toggle('hidden', learnSet.size === 0); }
  if (typeof updateVxReviewCount === 'function') updateVxReviewCount();
  if (typeof currentActiveTabId !== 'undefined') {
    if (currentActiveTabId === 'today' && typeof renderTodayView === 'function') renderTodayView();
    if (currentActiveTabId === 'progress' && typeof renderProgressView === 'function') renderProgressView();
  }

  const pool = typeof getFilteredWords === 'function' ? getFilteredWords() : [];
  let currentLvlMissed = 0;
  if (activeLevelFilter === 'ALL') {
    currentLvlMissed = learnSet.size;
  } else {
    currentLvlMissed = pool.filter(w => learnSet.has(w.w)).length;
  }

  const fcBtn = document.getElementById('fcBtnLearnCount');
  const quizBtn = document.getElementById('quizLearnCount');
  if (fcBtn) fcBtn.innerText = currentLvlMissed;
  if (quizBtn) quizBtn.innerText = currentLvlMissed;
}

// ==================== DYNAMIC HEAT & FLAME EVOLUTION ENGINE ====================
// Doğru bildikçe sitenin rengi ısınır: kor (1-2) -> ateş (3-5) -> mavi alev (6+). Yanlışta sakinleşir.
function updateHeatStreak(isCorrect) {
  if (isCorrect) {
    heatCombo++;
  } else {
    heatCombo = 0;
  }
  renderHeatStreak();
}
function renderHeatStreak() {
  const level = heatCombo >= 6 ? 3 : heatCombo >= 3 ? 2 : heatCombo >= 1 ? 1 : 0;
  document.documentElement.dataset.vxHeat = String(level);
}

// ==================== STREAK & DAILY GOAL LOGIC ====================
function loadStreakAndGoal() {
  const today = getTodayString();
  const yesterday = getYesterdayString();
  const savedLastDate = localStorage.getItem(STORAGE_LAST_ACTIVE_KEY);
  const savedStreak = parseInt(localStorage.getItem(STORAGE_STREAK_KEY) || '0', 10);
  dailyGoal = parseInt(localStorage.getItem(STORAGE_GOAL_KEY) || '20', 10);

  const savedTodayDate = localStorage.getItem(STORAGE_TODAY_DATE_KEY);
  if (savedTodayDate === today) {
    todayPracticed = parseInt(localStorage.getItem(STORAGE_TODAY_COUNT_KEY) || '0', 10);
  } else {
    todayPracticed = 0;
    localStorage.setItem(STORAGE_TODAY_DATE_KEY, today);
    localStorage.setItem(STORAGE_TODAY_COUNT_KEY, '0');
  }

  if (!savedLastDate) {
    streakCount = todayPracticed > 0 ? 1 : 0;
  } else if (savedLastDate === today) {
    streakCount = Math.max(1, savedStreak);
  } else if (savedLastDate === yesterday) {
    streakCount = Math.max(1, savedStreak);
  } else {
    streakCount = todayPracticed > 0 ? 1 : 0;
  }

  updateStreakUI();
}

function incrementActivityCount() {
  const today = getTodayString();
  todayPracticed++;
  localStorage.setItem(STORAGE_TODAY_DATE_KEY, today);
  localStorage.setItem(STORAGE_TODAY_COUNT_KEY, String(todayPracticed));

  const savedLastDate = localStorage.getItem(STORAGE_LAST_ACTIVE_KEY);
  if (savedLastDate !== today) {
    const yesterday = getYesterdayString();
    if (savedLastDate === yesterday) {
      streakCount++;
    } else if (!savedLastDate || savedLastDate < yesterday) {
      streakCount = 1;
    }
    localStorage.setItem(STORAGE_STREAK_KEY, String(streakCount));
    localStorage.setItem(STORAGE_LAST_ACTIVE_KEY, today);
  }

  if (todayPracticed === dailyGoal) {
    triggerConfetti();
    showGoalToast();
  }

  updateStreakUI();
}

function showGoalToast() {
  const toast = document.getElementById('goalToast');
  if (!toast) return;
  toast.classList.remove('hidden');
  setTimeout(() => {
    toast.classList.add('hidden');
  }, 5000);
}

function updateStreakUI() {
  const navStreak = document.getElementById('navStreakCount');
  if (navStreak) navStreak.innerText = streakCount;

  const navGoal = document.getElementById('navGoalProgress');
  if (navGoal) navGoal.innerText = `${todayPracticed}/${dailyGoal}`;

  const mStreak = document.getElementById('modalStreakCount');
  if (mStreak) mStreak.innerText = streakCount;

  const mToday = document.getElementById('modalTodayCount');
  if (mToday) mToday.innerText = todayPracticed;

  const mGoal = document.getElementById('modalGoalCount');
  if (mGoal) mGoal.innerText = dailyGoal;

  const pct = Math.min(100, Math.round((todayPracticed / dailyGoal) * 100));
  const mBar = document.getElementById('modalProgressBar');
  if (mBar) mBar.style.width = pct + '%';

  const mStatus = document.getElementById('modalGoalStatusText');
  if (mStatus) {
    if (todayPracticed >= dailyGoal) {
      mStatus.innerHTML = '<span class="text-[#1B6B4A] font-bold">Harika! Bugünkü hedefini tamamladın!</span>';
    } else {
      mStatus.innerHTML = `Hedefi tamamlamak için son <strong class="text-[#945610]">${dailyGoal - todayPracticed}</strong> kelime!`;
    }
  }

  [10, 20, 40].forEach(g => {
    const b = document.getElementById('goalBtn-' + g);
    if (!b) return;
    if (g === dailyGoal) {
      b.className = 'py-2 px-2 rounded-xl text-xs font-bold border transition bg-[#165B68] text-white border-[#165B68] shadow-sm';
    } else {
      b.className = 'py-2 px-2 rounded-xl text-xs font-bold border transition bg-[#ECE9E1] text-[#465866] border-[#DFDBD2] hover:border-[#165B68]';
    }
  });
}

function toggleStreakModal() {
  const modal = document.getElementById('streakModal');
  modal.classList.toggle('hidden');
  updateStreakUI();
  if (!modal.classList.contains('hidden')) {
    renderActivityHeatmap();
    checkAndRenderBadges();
  }
}

function setDailyGoal(newGoal) {
  dailyGoal = newGoal;
  localStorage.setItem(STORAGE_GOAL_KEY, String(dailyGoal));
  updateStreakUI();
}

// ==================== REVERSE MODE LOGIC ====================
function setStudyDirection(rev) {
  isReverseMode = !!rev;
  saveMemory();
  updateReverseModeUI();
  renderFlashcard();
}

function toggleReverseMode() {
  setStudyDirection(!isReverseMode);
}

function updateReverseModeUI() {
  const enBtn = document.getElementById('btnDirEnTr');
  const trBtn = document.getElementById('btnDirTrEn');
  if (enBtn && trBtn) {
    if (isReverseMode) {
      enBtn.className = 'px-2.5 py-1 rounded-md text-xs font-medium text-[#465866] hover:text-[#142330] transition';
      trBtn.className = 'px-2.5 py-1 rounded-md text-xs font-semibold bg-white text-[#142330] shadow-sm transition';
    } else {
      enBtn.className = 'px-2.5 py-1 rounded-md text-xs font-semibold bg-white text-[#142330] shadow-sm transition';
      trBtn.className = 'px-2.5 py-1 rounded-md text-xs font-medium text-[#465866] hover:text-[#142330] transition';
    }
  }
  const lbl = document.getElementById('reverseModeLabel');
  if (lbl) lbl.innerText = isReverseMode ? 'TR → EN' : 'EN → TR';
}

function toggleFcSettingsPopover(force) {
  const pop = document.getElementById('fcSettingsPopover');
  if (!pop) return;
  if (typeof force === 'boolean') {
    pop.classList.toggle('hidden', !force);
  } else {
    pop.classList.toggle('hidden');
  }
}

function getFilteredWords() {
  if (activeLevelFilter === 'ALL') return allWords;
  if (activeLevelFilter === 'AWL') return allWords.filter(w => w.isAwl);
  if (activeLevelFilter === 'PV') return allWords.filter(w => (w.pos || '').toLowerCase().includes('phrasal verb'));
  if (activeLevelFilter === 'CONF') return allWords.filter(w => Boolean(w.conf));
  if (activeLevelFilter === 'C1') return allWords.filter(w => w.lvl === 'C1');
  return allWords.filter(w => w.lvl === activeLevelFilter);
}

function setLevelFilter(lvl) {
  activeLevelFilter = lvl;
  saveMemory();

  ['ALL', 'A1', 'A2', 'B1', 'B2', 'C1', 'AWL', 'PV', 'CONF'].forEach(k => {
    const btn = document.getElementById('lvlBtn-' + k);
    if (!btn) return;
    const isActive = (k === lvl);
    btn.classList.toggle('active', isActive);
    if (isActive) {
      btn.className = 'lvl-btn active px-2.5 py-1 rounded-lg bg-[#E5F0F2] text-[#165B68] border border-[#BBD6DC] font-semibold transition whitespace-nowrap shrink-0';
    } else {
      btn.className = 'lvl-btn px-2.5 py-1 rounded-lg text-[#465866] hover:text-[#142330] hover:bg-[#ECE9E1] transition font-medium whitespace-nowrap shrink-0';
    }
  });

  const labelMap = { ALL: 'Tümü', AWL: 'AWL', PV: 'Phrasal', CONF: 'İkizler' };
  const displayLvl = labelMap[lvl] || lvl;
  const sideLvl = document.getElementById('sideActiveLevelLabel');
  const mobLvl = document.getElementById('mobileActiveLevelLabel');
  if (sideLvl) sideLvl.innerText = displayLvl;
  if (mobLvl) mobLvl.innerText = displayLvl;

  const pool = getFilteredWords();
  const poolEl = document.getElementById('currentPoolCount');
  if (poolEl) poolEl.innerText = pool.length.toLocaleString('tr-TR');

  const lvlLabel = document.getElementById('fcActiveLevelLabel');
  if (lvlLabel) lvlLabel.innerText = displayLvl;

  fcShuffledPool = null;
  fcCurrentLevelCached = null;
  batchIndex = loadSavedBatchIndex();
  fcIndex = 0;
  fcSavedIndices = { batch: 0, learn: 0, due: 0 };
  quizQuestions = null;
  clozeQuestions = null;
  matchCards = null;

  setFcSource(fcSourceMode === 'learn' ? 'learn' : 'batch', false);

  const isClozeActive = !document.getElementById('view-cloze').classList.contains('hidden');
  const isQuizActive = !document.getElementById('view-quiz').classList.contains('hidden');
  const isMatchActive = !document.getElementById('view-match').classList.contains('hidden');
  const isDictActive = !document.getElementById('view-dict').classList.contains('hidden');
  const isTodayActive = document.getElementById('view-today') && !document.getElementById('view-today').classList.contains('hidden');

  if (isClozeActive) startClozeTest();
  if (isQuizActive) startQuiz();
  if (isMatchActive) startMatchGame();
  if (isDictActive) renderDict();
  if (isTodayActive && typeof renderTodayView === 'function') renderTodayView();
  updateGlobalStatsUI();
}

// ==================== SPEECH SYNTHESIS (NATURAL & ROBUST) ====================
function getBestSystemVoice(mode = 'us') {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (voices.length === 0) return null;

  const langPrefix = mode === 'uk' ? 'en-GB' : 'en-US';
  const langVoices = voices.filter(v => v.lang && v.lang.replace('_', '-').startsWith(langPrefix));
  const candidates = langVoices.length > 0 ? langVoices : voices.filter(v => v.lang && v.lang.startsWith('en'));

  // 1. En kaliteli Neural, Enhanced, Premium, Siri, Natural sesleri bul
  const premiumVoice = candidates.find(v => {
    const name = (v.name || '').toLowerCase();
    return name.includes('enhanced') || name.includes('premium') || name.includes('natural') || name.includes('neural') || name.includes('siri') || name.includes('online');
  });
  if (premiumVoice) return premiumVoice;

  // 2. Google / Microsoft / Apple kaliteli sesleri
  const vendorVoice = candidates.find(v => {
    const name = (v.name || '').toLowerCase();
    return name.includes('google') || name.includes('microsoft') || name.includes('ava') || name.includes('samantha') || name.includes('daniel') || name.includes('oliver');
  });
  if (vendorVoice) return vendorVoice;

  return candidates[0] || null;
}

// ==================== OXFORD / US TELAFUZ AKSAN MOTORU ====================
const STORAGE_VOICE_ACCENT_KEY = 'voxlearn_voice_accent';
let currentVoiceAccent = 'us';

function loadVoiceAccent() {
  try {
    currentVoiceAccent = localStorage.getItem(STORAGE_VOICE_ACCENT_KEY) || 'us';
  } catch(e) {
    currentVoiceAccent = 'us';
  }
  updateVoiceAccentUI();
}

function toggleVoiceAccent() {
  currentVoiceAccent = currentVoiceAccent === 'us' ? 'uk' : 'us';
  try {
    localStorage.setItem(STORAGE_VOICE_ACCENT_KEY, currentVoiceAccent);
  } catch(e) {}
  updateVoiceAccentUI();
  triggerHaptic('tap');
  const sample = currentVoiceAccent === 'uk' ? 'Oxford British English' : 'American English';
  speakText(sample, 0.92);
}

function updateVoiceAccentUI() {
  const lbl = document.getElementById('voiceAccentLabel');
  const icon = document.getElementById('voiceAccentIcon');
  if (lbl) lbl.innerText = currentVoiceAccent.toUpperCase();
  if (icon) icon.innerText = currentVoiceAccent === 'uk' ? 'UK' : 'US';
}

function speakText(text, rate = 0.92) {
  if (!text) return;
  if (!('speechSynthesis' in window)) return;

  try {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
  } catch(e) {}

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const chosenVoice = getBestSystemVoice(currentVoiceAccent);
  if (chosenVoice) {
    utterance.voice = chosenVoice;
    utterance.lang = chosenVoice.lang;
  } else {
    utterance.lang = currentVoiceAccent === 'uk' ? 'en-GB' : 'en-US';
  }

  utterance.rate = rate || 0.92;
  utterance.pitch = 1.0;

  // Retain reference on window to prevent garbage collection cut-off on Safari/Chrome
  window._activeUtterance = utterance;
  utterance.onend = () => {
    if (window._activeUtterance === utterance) {
      window._activeUtterance = null;
    }
  };
  utterance.onerror = () => {
    if (window._activeUtterance === utterance) {
      window._activeUtterance = null;
    }
  };

  window.speechSynthesis.speak(utterance);
}

function speakCurrentCard(rate = 0.92) {
  if (fcIndex < currentBatchWords.length && currentBatchWords[fcIndex]) {
    speakText(currentBatchWords[fcIndex].w, rate);
  }
}

function speakCardExample(e) {
  if (e) e.stopPropagation();
  if (fcIndex < currentBatchWords.length && currentBatchWords[fcIndex]) {
    const card = currentBatchWords[fcIndex];
    if (card && card.ex) {
      speakText(card.ex, 0.88);
    }
  }
}

// ==================== CANVAS CONFETTI ====================
window.fireConfetti = function() { triggerConfetti(); };
function triggerConfetti() { /* Calm workspace: zero confetti effects */ }

// ==================== 3D PARALLAX TILT & INTERACTIVE SWIPE ENGINE ====================
let isDraggingCard = false;
let isPointerDown = false;
let pointerStartX = 0;
let pointerStartY = 0;
let pointerCurrentX = 0;
let pointerCurrentY = 0;
let dragRafId = null;
let lastDragEndTime = 0;

function initParallaxTilt() { /* Disabled in Academic Focus Workspace */ }

function initCardInteractiveSwipe() {
  const wrapper = document.getElementById('cardSwipeWrapper');
  const stampRight = document.getElementById('fcDragStampRight');
  const stampLeft = document.getElementById('fcDragStampLeft');
  if (!wrapper) return;

  function onPointerDown(e) {
    if (isSwiping) return;
    if (e.target.closest('button') || e.target.closest('input') || e.target.closest('a') || e.target.closest('select')) {
      return;
    }
    isPointerDown = true;
    isDraggingCard = false;
    pointerStartX = e.clientX;
    pointerStartY = e.clientY;
    pointerCurrentX = 0;
    pointerCurrentY = 0;
    wrapper.style.transition = 'none';
  }

  function onPointerMove(e) {
    if (!isPointerDown || isSwiping) return;
    const dx = e.clientX - pointerStartX;
    const dy = e.clientY - pointerStartY;

    if (!isDraggingCard) {
      if (Math.abs(dx) > 7 || Math.abs(dy) > 7) {
        if (Math.abs(dx) >= Math.abs(dy)) {
          isDraggingCard = true;
          try { wrapper.setPointerCapture(e.pointerId); } catch(err) {}
        } else {
          isPointerDown = false;
          return;
        }
      } else {
        return;
      }
    }

    pointerCurrentX = dx;
    pointerCurrentY = dy;

    if (!dragRafId) {
      dragRafId = requestAnimationFrame(() => {
        dragRafId = null;
        if (!isDraggingCard) return;
        const rot = pointerCurrentX * 0.055;
        wrapper.style.transform = `translate3d(${pointerCurrentX}px, ${pointerCurrentY * 0.25}px, 0) rotate(${rot}deg)`;

        const stampRatio = Math.min(1, Math.max(0, Math.abs(pointerCurrentX) / 80));
        if (stampRight && stampLeft) {
          if (pointerCurrentX > 0) {
            stampRight.style.opacity = String(stampRatio);
            stampLeft.style.opacity = '0';
          } else {
            stampLeft.style.opacity = String(stampRatio);
            stampRight.style.opacity = '0';
          }
        }
      });
    }
  }

  function onPointerUp(e) {
    if (!isPointerDown) return;
    isPointerDown = false;

    if (dragRafId) {
      cancelAnimationFrame(dragRafId);
      dragRafId = null;
    }

    try { wrapper.releasePointerCapture(e.pointerId); } catch(err) {}

    if (stampRight) stampRight.style.opacity = '0';
    if (stampLeft) stampLeft.style.opacity = '0';

    if (!isDraggingCard) return;

    isDraggingCard = false;
    lastDragEndTime = Date.now();
    const threshold = 75;
    if (pointerCurrentX > threshold) {
      wrapper.style.transition = 'transform 0.25s cubic-bezier(0.2, 0.9, 0.3, 1), opacity 0.25s ease';
      wrapper.style.transform = `translate3d(125%, ${pointerCurrentY * 0.25 + 15}px, 0) rotate(16deg)`;
      wrapper.style.opacity = '0';
      handleSwipe('right');
    } else if (pointerCurrentX < -threshold) {
      wrapper.style.transition = 'transform 0.25s cubic-bezier(0.2, 0.9, 0.3, 1), opacity 0.25s ease';
      wrapper.style.transform = `translate3d(-125%, ${pointerCurrentY * 0.25 + 15}px, 0) rotate(-16deg)`;
      wrapper.style.opacity = '0';
      handleSwipe('left');
    } else {
      wrapper.style.transition = 'transform 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
      wrapper.style.transform = 'translate3d(0, 0, 0) rotate(0deg)';
      triggerHaptic('tap');
    }
  }

  wrapper.addEventListener('pointerdown', onPointerDown);
  wrapper.addEventListener('pointermove', onPointerMove);
  wrapper.addEventListener('pointerup', onPointerUp);
  wrapper.addEventListener('pointercancel', onPointerUp);
}

// ==================== GLOBAL FLOATING TOAST SYSTEM ====================
let globalToastTimeout = null;
function showFloatingToast(message, type = 'info') {
  let toast = document.getElementById('globalFloatingToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'globalFloatingToast';
    toast.className = 'fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999] px-4 py-2.5 rounded-2xl bg-white border border-[#C5BFB3] text-[#142330] font-medium text-xs sm:text-sm shadow-sm  flex items-center gap-2.5 transition-all duration-300 pointer-events-none opacity-0 translate-y-4';
    document.body.appendChild(toast);
  }
  toast.innerHTML = message;
  toast.classList.remove('opacity-0', 'translate-y-4');
  toast.classList.add('opacity-100', 'translate-y-0');
  
  if (globalToastTimeout) clearTimeout(globalToastTimeout);
  globalToastTimeout = setTimeout(() => {
    toast.classList.remove('opacity-100', 'translate-y-0');
    toast.classList.add('opacity-0', 'translate-y-4');
  }, 3200);
}

// ==================== 3-LAYER ULTRA-FOCUS MODE (ADHD-FRIENDLY & EYE-STRAIN FREE) ====================
let isFocusMode = false;
let isZenMode = false;
const STORAGE_FOCUS_MODE_KEY = 'voxlearn_focus_mode_v1';

function updateFocusModeUI() {
  const btn = document.getElementById('btnFocusToggle');
  if (!btn) return;
  btn.className = 'vx-nav-item text-xs py-1.5' + (isFocusMode ? ' active' : '');
  btn.innerHTML = `
    <span class="flex items-center gap-2">
      <svg class="w-3.5 h-3.5 text-[#687885]" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"/></svg>
      <span id="focusBtnLabel">${isFocusMode ? 'Odak Açık' : 'Odak Modu'}</span>
    </span>
    <kbd>F</kbd>
  `;
}

let focusPopSkip = false;
function toggleFocusMode(force, fromPop) {
  const wasFocus = isFocusMode;
  if (typeof force === 'boolean') {
    isFocusMode = force;
  } else {
    isFocusMode = !isFocusMode;
  }
  // Telefonun geri tuşu / geri kaydırma hareketi odak modundan çıkarsın
  if (!fromPop && wasFocus !== isFocusMode) {
    try {
      if (isFocusMode && !(history.state && history.state.voxFocus)) {
        history.pushState({ voxFocus: 1 }, '');
      } else if (!isFocusMode && history.state && history.state.voxFocus) {
        focusPopSkip = true;
        history.back();
      }
    } catch (e) {}
  }
  isZenMode = isFocusMode;
  document.body.classList.toggle('focus-mode-active', isFocusMode);
  document.body.classList.toggle('zen-active', isFocusMode);
  updateFocusModeUI();
  try {
    localStorage.setItem(STORAGE_FOCUS_MODE_KEY, isFocusMode ? '1' : '0');
  } catch (e) {}
  triggerHaptic('tap');
}

function loadSavedFocusMode() {
  try {
    // Odak modu kaldırıldı: eski kayıt kalmışsa temizle
    localStorage.removeItem(STORAGE_FOCUS_MODE_KEY);
  } catch (e) {}
}

window.addEventListener('popstate', () => {
  if (focusPopSkip) { focusPopSkip = false; return; }
  if (isFocusMode) toggleFocusMode(false, true);
});

function toggleZenMode() {
  toggleFocusMode();
}

// ==================== LEARNER TRACK & PLACEMENT TEST ENGINE ====================
const STORAGE_TRACK_KEY = 'voxlearn_learner_track_v1';
let currentLearnerTrack = 'all'; // 'beginner', 'intermediate', 'advanced', or 'all'

// 30 Calibrated CEFR Placement Questions (5 A1, 5 A2, 6 B1, 6 B2, 4 C1, 4 AWL)
const PLACEMENT_TEST_POOL = [
  // === A1 Level ===
  {
    id: 1, level: "A1", type: "Gramer (Present Simple)",
    question: "She _______ to the gym every Monday morning.",
    correctAnswer: "goes",
    distractors: ["go", "going", "is go"],
    explanation: "3. tekil şahıs (she) için geniş zamanda fiil '-s / -es' takısı alır: 'goes'."
  },
  {
    id: 2, level: "A1", type: "Kelime (Temel Zıt Anlam)",
    question: "What is the exact opposite of the word 'expensive'?",
    correctAnswer: "cheap",
    distractors: ["empty", "heavy", "dangerous"],
    explanation: "'Expensive' pahalı demektir; zıttı 'cheap' (ucuz) kelimesidir."
  },
  {
    id: 3, level: "A1", type: "Gramer (Pronouns & To Be)",
    question: "My brother and I _______ students at this university.",
    correctAnswer: "are",
    distractors: ["am", "is", "be"],
    explanation: "'My brother and I' çoğul özne (biz / we) olduğu için 'are' kullanılır."
  },
  {
    id: 4, level: "A1", type: "Gramer (Possessives)",
    question: "Is this _______ coat, or does it belong to Sarah?",
    correctAnswer: "your",
    distractors: ["you", "yours", "you're"],
    explanation: "İsimden (coat) önce iyelik sıfatı (possessive adjective) olarak 'your' gelmelidir."
  },
  {
    id: 5, level: "A1", type: "Kelime (Günlük Eylemler)",
    question: "I always _______ my teeth before going to sleep.",
    correctAnswer: "brush",
    distractors: ["wash", "cleanse", "comb"],
    explanation: "Diş fırçalamak için standart İngilizce kalıp 'brush teeth' kullanılır."
  },

  // === A2 Level ===
  {
    id: 6, level: "A2", type: "Gramer (Past Continuous)",
    question: "We _______ dinner when the phone suddenly rang.",
    correctAnswer: "were having",
    distractors: ["are having", "had had", "have had"],
    explanation: "Geçmişte devam eden bir eylem aniden kesildiğinde 'Past Continuous' (were having) kullanılır."
  },
  {
    id: 7, level: "A2", type: "Gramer (Conditionals Type 1)",
    question: "If it rains this afternoon, we _______ stay at home.",
    correctAnswer: "will",
    distractors: ["would", "did", "had"],
    explanation: "1. Tip koşul cümlelerinde (Real Conditionals) 'If + Present Simple, will + V1' kalıbı kullanılır."
  },
  {
    id: 8, level: "A2", type: "Gramer (Comparatives)",
    question: "Travelling by train is usually _______ than taking a bus.",
    correctAnswer: "more comfortable",
    distractors: ["comfortabler", "much comfortable", "as comfortable"],
    explanation: "Çok heceli sıfatların karşılaştırma biçimi (comparative) 'more + sıfat' ile yapılır."
  },
  {
    id: 9, level: "A2", type: "Gramer (Present Perfect vs Past Simple)",
    question: "I _______ to London three times in my life, but I never went to Manchester.",
    correctAnswer: "have been",
    distractors: ["was", "had been", "am"],
    explanation: "Hayat tecrübelerinden ve geçmişten bugüne gerçekleşen ziyaretlerden bahsederken 'have been' kullanılır."
  },
  {
    id: 10, level: "A2", type: "Kelime (Hava & Günlük Yaşam)",
    question: "It was so _______ that we could barely see the road ahead.",
    correctAnswer: "foggy",
    distractors: ["sunny", "windy", "humid"],
    explanation: "Yolu göremeyecek kadar puslu/sisli hava durumunu 'foggy' kelimesi ifade eder."
  },

  // === B1 Level ===
  {
    id: 11, level: "B1", type: "Bağlaç (Contrast Clauses)",
    question: "He managed to pass the driving test _______ not having practiced much.",
    correctAnswer: "despite",
    distractors: ["although", "in spite", "whereas"],
    explanation: "'Despite' ardından isim veya V-ing alır ('despite not having...'). 'Although' arkasından tam cümle ister."
  },
  {
    id: 12, level: "B1", type: "Phrasal Verb (İş & Günlük Dil)",
    question: "Due to inflation, the company decided to _______ down on operational costs.",
    correctAnswer: "cut",
    distractors: ["break", "turn", "bring"],
    explanation: "'Cut down on' bir şeyi kısmak, masrafları azaltmak anlamına gelen hayati bir phrasal verb'dür."
  },
  {
    id: 13, level: "B1", type: "Gramer (Modals of Deduction - Past)",
    question: "The streets are soaking wet. It _______ heavily last night.",
    correctAnswer: "must have rained",
    distractors: ["should rain", "can rain", "would rain"],
    explanation: "Geçmişe yönelik güçlü mantıksal çıkarım yaparken 'must have + V3' (yağmış olmalı) kullanılır."
  },
  {
    id: 14, level: "B1", type: "Kelime (Akademik & İş)",
    question: "The director asked for a _______ summary of the annual financial report.",
    correctAnswer: "concise",
    distractors: ["lengthy", "clumsy", "vague"],
    explanation: "'Concise' kısa, öz ve net anlamına gelen temel B1 iş ve akademik İngilizce kelimesidir."
  },
  {
    id: 15, level: "B1", type: "Phrasal Verb (İlişkiler & Sosyal)",
    question: "She really _______ after her grandmother; they share the exact same smile.",
    correctAnswer: "takes",
    distractors: ["looks", "runs", "gets"],
    explanation: "'Take after' bir aile büyüğüne huy veya fiziksel olarak çekmek, benzemek demektir."
  },
  {
    id: 16, level: "B1", type: "Gramer (Passive Voice)",
    question: "The bridge _______ by the end of next month, according to engineers.",
    correctAnswer: "will be completed",
    distractors: ["is complete", "completed", "has completed"],
    explanation: "Gelecekte tamamlanacak edilgen (passive) bir eylem için 'will be + V3' kalıbı kullanılır."
  },

  // === B2 Level ===
  {
    id: 17, level: "B2", type: "İleri Gramer (Inversion / Devrik Cümle)",
    question: "Seldom _______ such an inspiring and passionate speech in my academic life.",
    correctAnswer: "have I heard",
    distractors: ["I have heard", "I heard", "had I hear"],
    explanation: "Seldom, rarely, hardly gibi olumsuz zarflar cümlenin başına geldiğinde devrik yapı kurulur: 'have I heard'."
  },
  {
    id: 18, level: "B2", type: "Akademik Eşdizim (Collocation)",
    question: "The research team presented _______ evidence that convinced the committee immediately.",
    correctAnswer: "compelling",
    distractors: ["trivial", "superficial", "dubious"],
    explanation: "'Compelling evidence' inandırıcı, güçlü ve karşı konulamaz kanıt anlamına gelen yüksek frekanslı bir B2 akademik kalıptır."
  },
  {
    id: 19, level: "B2", type: "Gramer (Mixed Conditionals)",
    question: "If she had taken the scholarship last year, she _______ at Oxford right now.",
    correctAnswer: "would be studying",
    distractors: ["would study", "will study", "had studied"],
    explanation: "Geçmişteki bir eylemin (If + had V3) şu anki sonucunu belirtirken Mixed Conditional (would be V-ing) kullanılır."
  },
  {
    id: 20, level: "B2", type: "Kelime (Soyut & Akademik)",
    question: "Technological innovation has played a _______ role in modern healthcare advancements.",
    correctAnswer: "pivotal",
    distractors: ["marginal", "negligible", "tentative"],
    explanation: "'Pivotal' kilit öneme sahip, merkezi ve hayati derecede belirleyici demektir."
  },
  {
    id: 21, level: "B2", type: "Gramer (Causatives)",
    question: "The professor had his research assistant _______ the experimental datasets.",
    correctAnswer: "compile",
    distractors: ["to compile", "compiled", "compiling"],
    explanation: "'Have someone DO something' causative kalıbında fiil yalın (bare infinitive: compile) gelir."
  },
  {
    id: 22, level: "B2", type: "Kelime (Sosyal Bilimler)",
    question: "Rapid industrialization caused _______ shifts in the demographic structure of the country.",
    correctAnswer: "profound",
    distractors: ["shallow", "hasty", "stale"],
    explanation: "'Profound' derin, köklü ve son derece etkili anlamına gelir ('profound shifts')."
  },

  // === C1 & AWL Level ===
  {
    id: 23, level: "C1", type: "C1 Gramer (Subjunctive Mood)",
    question: "It is essential that each participant _______ present during the final deliberations.",
    correctAnswer: "be",
    distractors: ["is", "was", "are"],
    explanation: "Önem ve gereklilik bildiren sıfatlardan sonra (essential, crucial, vital that...) Subjunctive yalın fiil ('be') kullanılır."
  },
  {
    id: 24, level: "C1", type: "C1 AWL Akademik Kelime",
    question: "The severe drought has severely _______ the country's existing economic vulnerabilities.",
    correctAnswer: "exacerbated",
    distractors: ["ameliorated", "mitigated", "alleviated"],
    explanation: "'Exacerbate' bir sorunu daha da kötüleştirmek, körüklemek demektir. 'Ameliorate' ve 'mitigate' ise hafifletmektir."
  },
  {
    id: 25, level: "C1", type: "C1 Gramer (Negative Inversion)",
    question: "No sooner _______ the podium than the audience erupted into thunderous applause.",
    correctAnswer: "had he stepped onto",
    distractors: ["he stepped onto", "did he stepped onto", "was he stepped onto"],
    explanation: "'No sooner... than' yapısı cümle başında Past Perfect devrik biçim ister: 'had he stepped onto'."
  },
  {
    id: 26, level: "C1", type: "C1 AWL Akademik Kelime",
    question: "The government took proactive measures to _______ public fears regarding the new tax policy.",
    correctAnswer: "allay",
    distractors: ["provoke", "escalate", "incite"],
    explanation: "'Allay fears' endişeleri ve korkuları dindirmek, yatıştırmak anlamına gelen üst düzey bir C1 eşdizimidir."
  },
  {
    id: 27, level: "C1", type: "C1 İleri Bağlaç & Edat",
    question: "_______ the unforeseen budget constraints, the symposium will proceed as scheduled.",
    correctAnswer: "Notwithstanding",
    distractors: ["Given that", "Inasmuch as", "Whereas"],
    explanation: "'Notwithstanding' -e rağmen (despite, in spite of) anlamına gelen yüksek düzey akademik bir edattır."
  },
  {
    id: 28, level: "AWL", type: "AWL Akademik İfade",
    question: "The researchers gathered empirical data to _______ their working hypothesis.",
    correctAnswer: "substantiate",
    distractors: ["undermine", "contradict", "dismiss"],
    explanation: "'Substantiate' somut kanıtlarla doğrulamak, desteklemek demektir ('substantiate a hypothesis')."
  },
  {
    id: 29, level: "AWL", type: "AWL Akademik Nüans",
    question: "Renewable technologies are becoming economically viable without the need for state _______.",
    correctAnswer: "subsidies",
    distractors: ["penalties", "tariffs", "embargoes"],
    explanation: "'Subsidy' devlet teşviki / sübvansiyon anlamına gelen kritik bir AWL terimidir."
  },
  {
    id: 30, level: "C1", type: "C1 Kelime & Nüans",
    question: "The judge noted that the witness gave a completely _______ account of the incident.",
    correctAnswer: "credible",
    distractors: ["plausible", "deceptive", "fallacious"],
    explanation: "'Credible' güvenilir ve inanılır demektir; tanık ifadeleri için en kusursuz hukuki/akademik nitelemedir."
  }
];

let placementCurrentIdx = 0;
let placementScore = 0;
let placementAnswered = false;
let detectedPlacementResult = null;
let activePlacementQuestions = []; // Dynamically selected & shuffled 10 questions

function openLearnerTrackModal() {
  closeModeSelectModal();
  triggerHaptic('tap');
  const modal = document.getElementById('learnerTrackModal');
  if (!modal) return;
  const s1 = document.getElementById('trackScreenSelect');
  const s2 = document.getElementById('trackScreenQuiz');
  const s3 = document.getElementById('trackScreenResult');
  if (s1) s1.classList.remove('hidden');
  if (s2) s2.classList.add('hidden');
  if (s3) s3.classList.add('hidden');
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeLearnerTrackModal() {
  triggerHaptic('tap');
  const modal = document.getElementById('learnerTrackModal');
  if (modal) modal.classList.add('hidden');
  document.body.style.overflow = '';
}

function selectLearnerTrack(trackId) {
  currentLearnerTrack = trackId;
  try {
    localStorage.setItem(STORAGE_TRACK_KEY, trackId);
  } catch (e) {}

  closeLearnerTrackModal();
  triggerHaptic('success');

  if (trackId === 'beginner') {
    setLevelFilter('A1');
    selectMode('flashcards');
    showFloatingToast('A1–A2 Temel Rota Seçildi! Temel kelimeler ve gramer yüklendi.');
  } else if (trackId === 'intermediate') {
    setLevelFilter('B1');
    selectMode('quiz');
    showFloatingToast('B1–B2 Orta Düzey Rota Seçildi! Oxford 3000 & Phrasal Verbs hazır.');
  } else if (trackId === 'advanced') {
    setLevelFilter('AWL');
    selectMode('exam');
    showFloatingToast('C1 & AWL İleri Düzey Rota Seçildi! Muafiyet Deneme Sınavı açıldı.');
  }
}

function startPlacementTest() {
  placementCurrentIdx = 0;
  placementScore = 0;
  placementAnswered = false;
  detectedPlacementResult = null;

  // 10 Soruyu her CEFR seviyesinden dengeli ve RASTGELE seç:
  // 2 A1, 2 A2, 2 B1, 2 B2, 2 C1/AWL
  const a1Pool = shuffleArray(PLACEMENT_TEST_POOL.filter(q => q.level === 'A1')).slice(0, 2);
  const a2Pool = shuffleArray(PLACEMENT_TEST_POOL.filter(q => q.level === 'A2')).slice(0, 2);
  const b1Pool = shuffleArray(PLACEMENT_TEST_POOL.filter(q => q.level === 'B1')).slice(0, 2);
  const b2Pool = shuffleArray(PLACEMENT_TEST_POOL.filter(q => q.level === 'B2')).slice(0, 2);
  const c1Pool = shuffleArray(PLACEMENT_TEST_POOL.filter(q => q.level === 'C1' || q.level === 'AWL')).slice(0, 2);

  const rawQuestions = [...a1Pool, ...a2Pool, ...b1Pool, ...b2Pool, ...c1Pool];

  // Her sorunun şıklarını Fisher-Yates ile RASTGELE karıştır ve doğru şıkkın indexini dinamik hesapla
  activePlacementQuestions = rawQuestions.map(rawQ => {
    const correctText = rawQ.correctAnswer || (rawQ.options ? rawQ.options[rawQ.correct] : '');
    const dists = rawQ.distractors || (rawQ.options ? rawQ.options.filter((_, idx) => idx !== rawQ.correct) : []);
    // Şıkları karıştır:
    const combined = shuffleArray([correctText, ...dists]);
    const correctIdx = combined.indexOf(correctText);
    return {
      id: rawQ.id,
      level: rawQ.level,
      type: rawQ.type,
      question: rawQ.question,
      options: combined,
      correct: correctIdx,
      correctAnswer: correctText,
      explanation: rawQ.explanation
    };
  });

  const s1 = document.getElementById('trackScreenSelect');
  const s2 = document.getElementById('trackScreenQuiz');
  const s3 = document.getElementById('trackScreenResult');
  if (s1) s1.classList.add('hidden');
  if (s3) s3.classList.add('hidden');
  if (s2) s2.classList.remove('hidden');

  renderPlacementTestQuestion();
}

function cancelPlacementTest() {
  const s1 = document.getElementById('trackScreenSelect');
  const s2 = document.getElementById('trackScreenQuiz');
  if (s2) s2.classList.add('hidden');
  if (s1) s1.classList.remove('hidden');
}

function renderPlacementTestQuestion() {
  placementAnswered = false;
  const q = activePlacementQuestions[placementCurrentIdx];
  if (!q) {
    finishPlacementTest();
    return;
  }

  const badge = document.getElementById('placementQuizBadge');
  const levelTarget = document.getElementById('placementQuizLevelTarget');
  const qType = document.getElementById('placementQuestionType');
  const qText = document.getElementById('placementQuestionText');
  const optContainer = document.getElementById('placementOptionsContainer');
  const fbBox = document.getElementById('placementFeedbackBox');

  if (badge) badge.innerText = `Soru ${placementCurrentIdx + 1} / ${activePlacementQuestions.length}`;
  if (levelTarget) levelTarget.innerText = `Ölçülen Seviye: ${q.level}`;
  if (qType) qType.innerText = `${q.level} • ${q.type}`;
  if (qText) qText.innerText = q.question;
  if (fbBox) fbBox.classList.add('hidden');

  if (optContainer) {
    optContainer.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    q.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'placement-opt-btn w-full p-3.5 rounded-xl text-left border border-[#DFDBD2] bg-[#F7F6F2] hover:bg-[#ECE9E1] text-sm text-[#142330] transition flex items-center gap-3 active:scale-[0.99]';
      btn.innerHTML = `<span class="w-6 h-6 rounded-lg bg-[#ECE9E1] text-xs font-mono font-bold flex items-center justify-center text-[#465866] shrink-0">${letters[idx]}</span><span class="flex-1">${opt}</span>`;
      btn.onclick = () => selectPlacementOption(idx);
      optContainer.appendChild(btn);
    });
  }
}

function selectPlacementOption(selectedIdx) {
  if (placementAnswered) return;
  placementAnswered = true;
  const q = activePlacementQuestions[placementCurrentIdx];
  const isCorrect = (selectedIdx === q.correct);

  if (isCorrect) {
    placementScore++;
    triggerHaptic('success');
  } else {
    triggerHaptic('error');
  }

  const optBtns = document.querySelectorAll('.placement-opt-btn');
  optBtns.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.correct) {
      btn.classList.remove('bg-[#F7F6F2]', 'border-[#DFDBD2]');
      btn.classList.add('bg-[#EAF5F0]', 'border-[#1B6B4A]', 'text-[#1B6B4A]');
    } else if (idx === selectedIdx && !isCorrect) {
      btn.classList.remove('bg-[#F7F6F2]', 'border-[#DFDBD2]');
      btn.classList.add('bg-[#E5F0F2]', 'border-[#165B68]', 'text-[#9E3F2E]');
    } else {
      btn.classList.add('opacity-40');
    }
  });

  const fbBox = document.getElementById('placementFeedbackBox');
  const fbText = document.getElementById('placementFeedbackText');
  if (fbBox && fbText) {
    fbBox.classList.remove('hidden', 'bg-[#EAF5F0]', 'border-[#B5DEC9]', 'text-[#1B6B4A]', 'bg-[#E5F0F2]', 'border-[#BBD6DC]', 'text-[#9E3F2E]');
    if (isCorrect) {
      fbBox.classList.add('bg-[#EAF5F0]', 'border-[#B5DEC9]', 'text-[#1B6B4A]');
      fbText.innerHTML = `<strong>✓ Doğru!</strong> ${q.explanation}`;
    } else {
      fbBox.classList.add('bg-[#E5F0F2]', 'border-[#BBD6DC]', 'text-[#9E3F2E]');
      fbText.innerHTML = `<strong>✗ Yanlış!</strong> Doğru cevap: <em>${q.options[q.correct]}</em>. ${q.explanation}`;
    }
  }
}

function nextPlacementQuestion() {
  placementCurrentIdx++;
  if (placementCurrentIdx < activePlacementQuestions.length) {
    renderPlacementTestQuestion();
  } else {
    finishPlacementTest();
  }
}

function finishPlacementTest() {
  const s2 = document.getElementById('trackScreenQuiz');
  const s3 = document.getElementById('trackScreenResult');
  if (s2) s2.classList.add('hidden');
  if (s3) s3.classList.remove('hidden');

  const totalCount = activePlacementQuestions.length || 10;
  const pct = Math.round((placementScore / totalCount) * 100);
  let detectedLevel = 'A1';
  let trackRecommended = 'beginner';
  let title = 'A1–A2 Başlangıç & Temel Düzey';
  let desc = '';

  if (placementScore <= 3) {
    detectedLevel = 'A1-A2';
    trackRecommended = 'beginner';
    title = 'A1–A2 Temel Rota (Sıfırdan Öğrenen)';
    desc = `10 soruluk kalibre testte ${placementScore} doğru yaptın (%${pct}). Temel dilbilgisi kalıplarını ve günlük kelime hazneni sağlamlaştırmak için <strong>A1–A2 Temel Rota</strong> senin için en verimli başlangıçtır. Kartların arkasındaki Türkçe karşılıklar, temel cümle kalıpları ve telaffuz dinleme ile çalışmanı öneririz.`;
  } else if (placementScore <= 7) {
    detectedLevel = 'B1-B2';
    trackRecommended = 'intermediate';
    title = 'B1–B2 Orta Düzey Rota (Gelişim & Akıcılık)';
    desc = `10 soruluk kalibre testte ${placementScore} doğru yaptın (%${pct}). Güçlü bir İngilizce altyapın var! Artık <strong>Oxford 3000</strong>, <strong>250 Phrasal Verb</strong>, karışan gramer kalıpları ve <strong>Okuma Labı</strong> makaleleri ile akıcılığını ve akademik okuma refleksini zirveye taşıma zamanı.`;
  } else {
    detectedLevel = 'C1-AWL';
    trackRecommended = 'advanced';
    title = 'C1 & AWL İleri Düzey Rota (Akademik & Sınav)';
    desc = `10 soruluk kalibre testte ${placementScore} doğru yaptın (%${pct}). Mükemmel bir İngilizce yeterliliğine sahipsin! Subjunctive, Inversion gibi ileri dilbilgisi yapılarına hakimsin. Senin için özel hazırlanan <strong>AWL (Akademik Kelime)</strong>, <strong>227 Karışan Nüans İkizi</strong> ve <strong>Muafiyet Deneme Sınavı</strong> modülü ile C1 profesyonelliğine adım atabilirsin.`;
  }

  detectedPlacementResult = {
    level: detectedLevel,
    track: trackRecommended,
    score: placementScore,
    pct: pct
  };

  const resLevel = document.getElementById('placementResultLevel');
  const resScore = document.getElementById('placementResultScore');
  const resDesc = document.getElementById('placementResultDesc');
  if (resLevel) resLevel.innerText = title;
  if (resScore) resScore.innerText = `10 Sorudan ${placementScore} Doğru (%${pct} Başarı) • Seviye: ${detectedLevel}`;
  if (resDesc) resDesc.innerHTML = desc;
}

function applyPlacementResult() {
  if (detectedPlacementResult) {
    selectLearnerTrack(detectedPlacementResult.track);
  } else {
    closeLearnerTrackModal();
  }
}

function loadSavedLearnerTrack() {
  try {
    const saved = localStorage.getItem(STORAGE_TRACK_KEY);
    if (saved) {
      currentLearnerTrack = saved;
    }
  } catch (e) {}
}
