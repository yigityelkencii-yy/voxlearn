/* VoxLearn — Kelime çalışma: kartlar, SRS, boşluk doldurma, eşleştirme, sözlük, klavye kısayolları, kelime defteri, yedekleme, konuşma tanıma, Leitner, düzensiz fiil eşlemesi. */
// ==================== 1. FLASHCARDS MODULE ====================
const BATCH_SIZE = 20;
let batchIndex = 0;
let fcSourceMode = 'batch';
let currentBatchWords = [];
let fcIndex = 0;
let fcSavedIndices = { batch: 0, learn: 0, due: 0 };
let isFlipped = false;
let isSwiping = false;

const STORAGE_BATCH_SESSION_KEY = 'voxlearn_batch_session_v1';
const STORAGE_SHUFFLED_POOL_KEY = 'voxlearn_shuffled_pool_v1';

function saveBatchIndex() {
  try {
    localStorage.setItem(STORAGE_BATCH_INDEX_KEY + '_' + activeLevelFilter, String(batchIndex));
  } catch(e) {}
}

function loadSavedBatchIndex() {
  try {
    const saved = localStorage.getItem(STORAGE_BATCH_INDEX_KEY + '_' + activeLevelFilter);
    batchIndex = saved !== null ? (parseInt(saved, 10) || 0) : 0;
  } catch(e) {
    batchIndex = 0;
  }
  return batchIndex;
}

function saveBatchSession() {
  if (fcSourceMode !== 'batch') return;
  try {
    const payload = {
      lvl: activeLevelFilter,
      batchIndex: batchIndex,
      fcIndex: fcIndex,
      isShuffleMode: isShuffleMode,
      words: (currentBatchWords || []).map(w => w.w)
    };
    localStorage.setItem(STORAGE_BATCH_SESSION_KEY + '_' + activeLevelFilter, JSON.stringify(payload));
  } catch(e) {}
}

function loadBatchSession() {
  try {
    const raw = localStorage.getItem(STORAGE_BATCH_SESSION_KEY + '_' + activeLevelFilter);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || data.lvl !== activeLevelFilter || data.batchIndex !== batchIndex || data.isShuffleMode !== isShuffleMode || !Array.isArray(data.words) || data.words.length === 0) {
      return null;
    }
    const pool = getFilteredWords();
    const wordMap = new Map();
    pool.forEach(item => wordMap.set(item.w, item));
    allWords.forEach(item => { if (!wordMap.has(item.w)) wordMap.set(item.w, item); });
    const resolved = uniqueByWord(data.words.map(wStr => wordMap.get(wStr)).filter(Boolean)).slice(0, BATCH_SIZE);
    if (resolved.length === 0) return null;
    const savedIdx = typeof data.fcIndex === 'number' ? data.fcIndex : 0;
    if (savedIdx >= resolved.length) return null;
    return { words: resolved, fcIndex: Math.max(0, savedIdx) };
  } catch(e) {
    return null;
  }
}

function clearBatchSession(lvl = activeLevelFilter) {
  try {
    localStorage.removeItem(STORAGE_BATCH_SESSION_KEY + '_' + lvl);
  } catch(e) {}
}

let lastCompletedBatchSet = new Set();

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = a[i];
    a[i] = a[j];
    a[j] = temp;
  }
  return a;
}

// Rastgele havuzdan ağırlıklı olasılıkla tam BATCH_SIZE (20) benzersiz kelime seçer.
// Bilinen kelimeler havuzda kalır ama ağırlıkları (0.50 -> 0.25 -> 0.10 -> 0.03) düştüğü için
// tekrar çıkma ihtimalleri azalır; aynı turda veya hemen bir sonraki turda tekrar çıkmaz.
function pickWeightedRandomBatch(pool, count, excludeSet) {
  if (!pool || pool.length === 0) return [];
  const uniquePool = uniqueByWord(pool);
  if (uniquePool.length <= count) {
    return shuffleArray(uniquePool);
  }

  let candidates = uniquePool.filter(w => !excludeSet || !excludeSet.has(w.w));
  if (candidates.length < count) {
    candidates = [...uniquePool];
  }

  const items = candidates.map(w => ({
    word: w,
    weight: knownSet.has(w.w) ? Math.max(0.02, getEffectiveDecayWeight(w.w)) : 1.0
  }));

  const selected = [];
  while (selected.length < count && items.length > 0) {
    let totalWeight = 0;
    for (let i = 0; i < items.length; i++) {
      totalWeight += items[i].weight;
    }
    let r = Math.random() * totalWeight;
    let chosenIdx = items.length - 1;
    for (let i = 0; i < items.length; i++) {
      r -= items[i].weight;
      if (r <= 0) {
        chosenIdx = i;
        break;
      }
    }
    selected.push(items[chosenIdx].word);
    items.splice(chosenIdx, 1);
  }

  return shuffleArray(selected);
}

function getFcPool() {
  const pool = getFilteredWords();
  if (!isShuffleMode) {
    return pool; // Sıralı (alfabetik) liste
  }
  if (!fcShuffledPool || fcShuffledPool.length !== pool.length || fcCurrentLevelCached !== activeLevelFilter) {
    let restored = null;
    try {
      const savedOrder = JSON.parse(localStorage.getItem(STORAGE_SHUFFLED_POOL_KEY + '_' + activeLevelFilter) || 'null');
      if (Array.isArray(savedOrder) && savedOrder.length === pool.length) {
        const map = new Map(pool.map(w => [w.w, w]));
        const arr = savedOrder.map(k => map.get(k)).filter(Boolean);
        if (arr.length === pool.length) restored = arr;
      }
    } catch(e) {}
    fcShuffledPool = restored || shuffleArray(pool);
    fcCurrentLevelCached = activeLevelFilter;
    if (!restored) {
      try {
        localStorage.setItem(STORAGE_SHUFFLED_POOL_KEY + '_' + activeLevelFilter, JSON.stringify(fcShuffledPool.map(w => w.w)));
      } catch(e) {}
    }
  }
  return fcShuffledPool;
}

function reshuffleDeck() {
  if (!currentBatchWords || currentBatchWords.length <= 1) return;
  document.getElementById('fcBatchCompleteBox').classList.add('hidden');
  document.getElementById('fcPlayArea').classList.remove('hidden');
  if (fcIndex < currentBatchWords.length - 1) {
    // Mevcut desteyi ve tamamlanan kartları koru; yalnızca kalan kartları kendi içinde karıştır
    const donePart = currentBatchWords.slice(0, fcIndex);
    const currentWord = currentBatchWords[fcIndex] ? currentBatchWords[fcIndex].w : null;
    const remainingPart = shuffleArray(currentBatchWords.slice(fcIndex));
    if (remainingPart.length > 1 && remainingPart[0].w === currentWord) {
      const swapIdx = 1 + Math.floor(Math.random() * (remainingPart.length - 1));
      const tmp = remainingPart[0];
      remainingPart[0] = remainingPart[swapIdx];
      remainingPart[swapIdx] = tmp;
    }
    currentBatchWords = [...donePart, ...remainingPart];
  } else {
    // Son karttaysa mevcut desteyi (deste numarasını sıfırlamadan) yeniden karıştır
    currentBatchWords = shuffleArray(currentBatchWords);
    fcIndex = 0;
    fcSavedIndices[fcSourceMode] = 0;
  }
  saveBatchSession();
  renderFlashcard();
}

function toggleShuffleMode() {
  isShuffleMode = !isShuffleMode;
  saveMemory();
  updateShuffleModeUI();

  const pool = getFilteredWords();
  if (isShuffleMode) {
    fcShuffledPool = shuffleArray(pool);
    fcCurrentLevelCached = activeLevelFilter;
    try {
      localStorage.setItem(STORAGE_SHUFFLED_POOL_KEY + '_' + activeLevelFilter, JSON.stringify(fcShuffledPool.map(w => w.w)));
    } catch(e) {}
  }
  batchIndex = loadSavedBatchIndex();
  clearBatchSession();
  setFcSource(fcSourceMode || 'batch', true);
}

function updateShuffleModeUI() {
  const btn = document.getElementById('btnShuffleMode');
  const label = document.getElementById('shuffleModeLabel');
  const icon = document.getElementById('shuffleModeIcon');
  if (!btn || !label) return;

  if (isShuffleMode) {
    btn.className = 'py-1.5 px-3 rounded-lg font-mono text-[11px] transition bg-[#165B68] text-white border border-[#165B68] flex items-center justify-center gap-1.5 shrink-0 shadow-sm';
    btn.title = 'Sıralama: Karışık / Rastgele (A-Z sıralı yapmak için tıkla)';
    
    label.innerText = 'Karışık';
  } else {
    btn.className = 'py-1.5 px-3 rounded-lg font-mono text-[11px] transition bg-[#F7F6F2] hover:bg-[#ECE9E1] text-[#465866] border border-[#DFDBD2] flex items-center justify-center gap-1.5 shrink-0';
    btn.title = 'Sıralama: Sıralı A-Z (Rastgele / Karışık yapmak için tıkla)';
    
    label.innerText = 'Sıralı';
  }
}

function setFcSource(mode, forceReset = false) {
  // Yalnızca farklı bir moda geçerken ve mevcut mod tamamlanmamışken indeksi kaydet
  if (!forceReset && fcSourceMode && fcSourceMode !== mode && typeof fcIndex === 'number' && fcIndex < currentBatchWords.length) {
    fcSavedIndices[fcSourceMode] = fcIndex;
  }
  if (!mode.startsWith('box_') && activeSpecificLeitnerBox) {
    activeSpecificLeitnerBox = null;
    updateLeitnerMatrixUI();
  }
  fcSourceMode = mode;
  document.getElementById('fcSource-batch').className = mode === 'batch' ? 'py-1.5 px-2.5 rounded-lg font-medium border text-center bg-[#165B68] text-white border-[#165B68]' : 'py-1.5 px-2.5 rounded-lg font-medium border text-center bg-[#F7F6F2] text-[#142330] border-[#DFDBD2] hover:bg-[#ECE9E1]';
  document.getElementById('fcSource-learn').className = mode === 'learn' ? 'py-1.5 px-2.5 rounded-lg font-medium border text-center bg-[#165B68] text-white border-[#165B68]' : 'py-1.5 px-2.5 rounded-lg font-medium border text-center bg-[#F7F6F2] text-[#142330] border-[#DFDBD2] hover:bg-[#ECE9E1]';
  const dueBtn = document.getElementById('fcSource-due');
  if (dueBtn) {
    dueBtn.className = mode === 'due' ? 'flex-1 py-1.5 px-3 rounded-lg font-medium transition bg-[#165B68] text-white border border-[#165B68] shadow-sm flex items-center justify-center gap-1.5' : 'flex-1 py-1.5 px-3 rounded-lg font-medium transition text-[#945610] hover:bg-[#F7F6F2] flex items-center justify-center gap-1.5';
  }

  if (mode === 'vault') {
    const mistakeWords = (mistakeVault || []).map(m => m.word).filter(Boolean);
    const matched = [];
    const seen = new Set();
    mistakeWords.forEach(w => {
      const l = w.toLowerCase().trim();
      if (!seen.has(l)) {
        seen.add(l);
        const found = allWords.find(item => item.w.toLowerCase() === l);
        if (found) matched.push(found);
        else {
          const item = mistakeVault.find(m => (m.word || '').toLowerCase().trim() === l);
          matched.push({ w: w, pos: 'word', lvl: 'B2', isAwl: false, tr: item ? item.answer : 'Hata Sözcüğü', ex: item ? item.explanation : '', ipa: '' });
        }
      }
    });
    if (matched.length === 0) {
      showFloatingToast('Hata kasanızda kelime bulunmuyor.');
      setFcSource('batch', true);
      return;
    }
    currentBatchWords = isShuffleMode ? shuffleArray(matched) : [...matched];
  } else if (mode === 'learn') {
    const pool = getFilteredWords();
    const missed = pool.filter(w => learnSet.has(w.w));
    if (missed.length === 0) {
      currentBatchWords = [];
      fcIndex = 0;
      fcSavedIndices['learn'] = 0;
      document.getElementById('fcPlayArea').classList.add('hidden');
      document.getElementById('fcBatchCompleteBox').classList.add('hidden');
      const emptyBox = document.getElementById('fcEmptyLearnBox');
      if (emptyBox) emptyBox.classList.remove('hidden');
      renderEmptyLearnState();
      return;
    }
    currentBatchWords = isShuffleMode ? shuffleArray(missed) : [...missed];
  } else if (mode === 'due') {
    const dueList = getDueWords();
    if (dueList.length === 0) {
      showFloatingToast('Şu anda tekrar vakti gelmiş kelime bulunmuyor. Normal desteden devam ediliyor.');
      setFcSource('batch', true);
      return;
    }
    currentBatchWords = isShuffleMode ? shuffleArray(dueList) : [...dueList];
  } else {
    const lvlLabel = document.getElementById('fcActiveLevelLabel');
    const labelMap = { ALL: 'Tümü', AWL: 'AWL', PV: 'Phrasal', CONF: 'İkizler' };
    if (lvlLabel) lvlLabel.innerText = labelMap[activeLevelFilter] || activeLevelFilter;

    const restored = !forceReset ? loadBatchSession() : null;
    if (restored) {
      currentBatchWords = restored.words;
      fcIndex = restored.fcIndex;
      fcSavedIndices['batch'] = fcIndex;
    } else {
      if (isShuffleMode) {
        const rawPool = getFilteredWords();
        currentBatchWords = pickWeightedRandomBatch(rawPool, BATCH_SIZE, lastCompletedBatchSet);
      } else {
        const pool = getFilteredWords();
        const start = batchIndex * BATCH_SIZE;
        let baseSlice = pool.slice(start, start + BATCH_SIZE);
        if (baseSlice.length === 0 && pool.length > 0) {
          batchIndex = 0;
          saveBatchIndex();
          baseSlice = pool.slice(0, BATCH_SIZE);
        }
        currentBatchWords = [...baseSlice];
      }
      fcIndex = 0;
      fcSavedIndices['batch'] = 0;
      saveBatchSession();
    }
  }

  // Batch dışındaki modlarda indeks yönetimi
  if (mode !== 'batch') {
    if (forceReset) {
      fcIndex = 0;
      fcSavedIndices[mode] = 0;
    } else {
      fcIndex = fcSavedIndices[mode] || 0;
      if (fcIndex >= currentBatchWords.length) {
        fcIndex = 0;
      }
      fcSavedIndices[mode] = fcIndex;
    }
  }

  document.getElementById('fcCurrentBatch').innerText = batchIndex + 1;
  document.getElementById('fcPlayArea').classList.remove('hidden');
  document.getElementById('fcBatchCompleteBox').classList.add('hidden');
  const emptyBox = document.getElementById('fcEmptyLearnBox');
  if (emptyBox) emptyBox.classList.add('hidden');
  renderFlashcard();
}

function startNext20Batch() {
  const pool = getFcPool();
  if ((batchIndex + 1) * BATCH_SIZE < pool.length) {
    batchIndex++;
  } else {
    batchIndex = 0;
    if (isShuffleMode) {
      const basePool = getFilteredWords();
      fcShuffledPool = shuffleArray(basePool);
      try {
        localStorage.setItem(STORAGE_SHUFFLED_POOL_KEY + '_' + activeLevelFilter, JSON.stringify(fcShuffledPool.map(w => w.w)));
      } catch(e) {}
    }
  }
  fcIndex = 0;
  fcSavedIndices['batch'] = 0;
  saveBatchIndex();
  clearBatchSession();
  setFcSource('batch', true);
}

function nextBatch() {
  startNext20Batch();
}

function restartBatch() {
  fcIndex = 0;
  fcSavedIndices[fcSourceMode] = 0;
  saveBatchSession();
  document.getElementById('fcPlayArea').classList.remove('hidden');
  document.getElementById('fcBatchCompleteBox').classList.add('hidden');
  const emptyBox = document.getElementById('fcEmptyLearnBox');
  if (emptyBox) emptyBox.classList.add('hidden');
  renderFlashcard();
}

function renderEmptyLearnState() {
  const emptyBox = document.getElementById('fcEmptyLearnBox');
  if (emptyBox) emptyBox.classList.remove('hidden');
  const progressEl = document.getElementById('fcProgressCount');
  if (progressEl) progressEl.innerText = '0 / 0';
}

// ==================== ACTIVE SPELLING / SCAFFOLD & COLLOCATION HELPERS ====================
let isFcSpellMode = false;
let fcSpellRevealedCount = 1;

function toggleFcSpellMode() {
  isFcSpellMode = !isFcSpellMode;
  const btn = document.getElementById('btnSpellMode');
  const lbl = document.getElementById('spellModeLabel');
  if (btn) {
    if (isFcSpellMode) {
      btn.className = 'py-1.5 px-3 rounded-lg font-mono text-[11px] transition bg-[#FDF4E7] border border-[#EDD0A5] text-[#945610] flex items-center justify-center gap-1.5 shrink-0 shadow-sm';
      if (lbl) lbl.innerText = 'Yazım: Açık';
    } else {
      btn.className = 'py-1.5 px-3 rounded-lg font-mono text-[11px] transition bg-[#F7F6F2] hover:bg-[#ECE9E1] text-[#465866] border border-[#DFDBD2] flex items-center justify-center gap-1.5 shrink-0';
      if (lbl) lbl.innerText = 'Yazım Modu';
    }
  }
  renderFlashcard();
}

function buildWordScaffold(word, revealCount) {
  const clean = (word || '').trim();
  if (!clean) return '';
  const chars = clean.split('');
  return chars.map((ch, idx) => {
    if (ch === ' ' || ch === '-' || ch === '.') return ch;
    if (idx < revealCount || (chars.length >= 6 && idx === chars.length - 1)) return ch.toUpperCase();
    return '_';
  }).join(' ');
}

function updateFcSpellScaffoldUI() {
  const card = currentBatchWords[fcIndex];
  if (!card) return;
  const scafEl = document.getElementById('fcSpellScaffold');
  if (scafEl) {
    scafEl.innerText = buildWordScaffold(card.w, fcSpellRevealedCount);
  }
}

function giveFcSpellHint() {
  const card = currentBatchWords[fcIndex];
  if (!card) return;
  if (fcSpellRevealedCount < card.w.length) {
    fcSpellRevealedCount++;
    updateFcSpellScaffoldUI();
  }
  const inp = document.getElementById('fcSpellInput');
  if (inp) inp.focus();
}

function checkFcSpellInput() {
  const card = currentBatchWords[fcIndex];
  if (!card) return;
  const inp = document.getElementById('fcSpellInput');
  const fb = document.getElementById('fcSpellFeedback');
  if (!inp || !fb) return;

  const val = inp.value.trim().toLowerCase();
  const target = (card.w || '').trim().toLowerCase();
  if (!val) return;

  if (val === target) {
    triggerHaptic('success');
    inp.className = 'flex-1 min-w-0 bg-[#EAF5F0] border border-[#1B6B4A] rounded-xl px-3 py-2 text-xs sm:text-sm text-[#1B6B4A] font-mono outline-none transition';
    fb.className = 'text-[11px] font-mono text-[#1B6B4A] font-semibold';
    fb.innerText = `✓ Doğru! "${card.w}" (${card.tr})`;
    fcSpellRevealedCount = card.w.length;
    updateFcSpellScaffoldUI();
    speakText(card.w);
  } else {
    triggerHaptic('error');
    inp.className = 'flex-1 min-w-0 bg-[#E5F0F2] border border-[#165B68] rounded-xl px-3 py-2 text-xs sm:text-sm text-[#9E3F2E] font-mono outline-none transition';
    fb.className = 'text-[11px] font-mono text-[#B03535]';
    fb.innerText = '✗ Tekrar dene (+1 ipucu harf açıldı)';
    if (fcSpellRevealedCount < card.w.length - 1) {
      fcSpellRevealedCount++;
      updateFcSpellScaffoldUI();
    }
  }
}

const COLLOC_PREPS = new Set(['to', 'in', 'on', 'at', 'for', 'with', 'from', 'of', 'by', 'into', 'over', 'between', 'against', 'under', 'through', 'upon', 'about', 'among', 'toward', 'towards', 'within', 'up', 'out', 'off', 'down']);

function formatCollocationPillsHtml(collocStr) {
  if (!collocStr) return '';
  return collocStr.split(',').map(raw => {
    const phrase = raw.trim();
    if (!phrase) return '';
    const safeSpeak = phrase.replace(/'/g, "\\'").replace(/"/g, '&quot;');
    const highlighted = phrase.split(/\s+/).map(tok => {
      const cleanTok = tok.toLowerCase().replace(/[^a-z]/g, '');
      if (COLLOC_PREPS.has(cleanTok)) {
        return `<span class="text-[#945610] font-semibold underline decoration-amber-500/50 underline-offset-2">${tok}</span>`;
      }
      return tok;
    }).join(' ');
    return `<button type="button" onclick="event.stopPropagation(); speakText('${safeSpeak}');" title="Kalıbı Dinle" class="px-2.5 py-1 rounded-lg bg-[#F7F6F2] hover:bg-[#0F4550]/15 text-[#142330] hover:text-[#142330] border border-[#DFDBD2] hover:border-[#BBD6DC] text-xs font-serif-hero italic transition flex items-center gap-1.5"><span>${highlighted}</span><span class="text-[10px] opacity-60 not-italic"><span class="vx-ic vx-ic-speaker" aria-hidden="true"></span></span></button>`;
  }).join('');
}

function formatWordFamilyPillsHtml(famObj, currentWord) {
  if (!famObj) return '';
  const roles = [
    { key: 'v', label: 'Fiil', color: 'bg-[#E5F0F2] text-[#165B68] border-sky-500/25 hover:bg-[#E5F0F2]' },
    { key: 'n', label: 'İsim', color: 'bg-[#EAF5F0] text-[#1B6B4A] border-[#B5DEC9] hover:bg-[#145339]/20' },
    { key: 'adj', label: 'Sıfat', color: 'bg-[#FDF4E7] text-[#945610] border-[#EDD0A5] hover:bg-[#0F4550]/20' },
    { key: 'adv', label: 'Zarf', color: 'bg-[#EEF0FA] text-[#4B3F72] border-purple-500/25 hover:bg-[#EEF0FA]' }
  ];
  const cur = (currentWord || '').trim().toLowerCase();
  return roles.map(r => {
    const w = famObj[r.key];
    if (!w) return '';
    const isCurrent = w.toLowerCase() === cur;
    const safeSpeak = w.replace(/'/g, "\\'").replace(/"/g, '&quot;');
    const ringClass = isCurrent ? 'ring-1 ring-white/40 font-bold' : '';
    return `<button type="button" onclick="event.stopPropagation(); speakText('${safeSpeak}');" title="${r.label} formunu dinle" class="px-2 py-0.5 rounded-lg border font-mono text-[11px] transition flex items-center gap-1 ${r.color} ${ringClass}"><span class="opacity-70 text-[10px]">${r.label}:</span> <span>${w}</span></button>`;
  }).filter(Boolean).join('');
}

// ==================== 1. EBBINGHAUS NEURAL DECAY (HAFIZA CAN BARI) ====================
function calculateMemoryHealth(wordStr) {
  if (!wordStr) return 100;
  const clean = wordStr.toLowerCase().trim();
  const info = (typeof leitnerBoxes !== 'undefined' && leitnerBoxes[clean]) ? leitnerBoxes[clean] : (typeof leitnerBoxes !== 'undefined' ? leitnerBoxes[wordStr] : null);
  if (!info) return 100;
  const box = Math.max(1, Math.min(5, info.box || 1));
  const lastTime = info.lastReviewed || Date.now();
  const hoursElapsed = Math.max(0, (Date.now() - lastTime) / (1000 * 60 * 60));
  // Yarı ömür saatleri: Kutu 1 = 18h, Kutu 2 = 48h, Kutu 3 = 120h, Kutu 4 = 280h, Kutu 5 = 720h
  const halfLife = [18, 48, 120, 280, 720][box - 1];
  const health = Math.max(10, Math.min(100, Math.round(Math.exp(-hoursElapsed / halfLife) * 100)));
  return health;
}

function updateMemoryHealthUI(wordStr) {
  const box = document.getElementById('fcMemoryHealthBox');
  const dot = document.getElementById('fcMemoryHealthDot');
  const text = document.getElementById('fcMemoryHealthText');
  if (!box || !dot || !text) return;

  const health = calculateMemoryHealth(wordStr);
  text.innerText = `Can: %${health}`;

  if (health >= 75) {
    dot.className = 'w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]';
    text.className = 'font-bold text-[#1B6B4A]';
  } else if (health >= 40) {
    dot.className = 'w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]';
    text.className = 'font-bold text-[#945610]';
  } else {
    dot.className = 'w-1.5 h-1.5 rounded-full bg-[#C45742] animate-pulse shadow-[0_0_8px_rgba(244,63,94,0.9)]';
    text.className = 'font-bold text-[#9E3F2E]';
  }
}

// ==================== 2. BLITZ REFLEX ENGINE (2.5s ÇAĞRIŞIM ÇARKI) ====================
let isBlitzMode = false;
let fcBlitzReflexTimer = null;
let blitzStartTime = 0;
const BLITZ_LIMIT_MS = 2500;

function toggleBlitzMode() {
  isBlitzMode = !isBlitzMode;
  triggerHaptic('tap');
  const btn = document.getElementById('btnToggleBlitz');
  const container = document.getElementById('fcBlitzBarContainer');
  if (btn) {
    if (isBlitzMode) {
      btn.className = 'px-2 py-1 rounded-lg text-[10px] font-mono border border-amber-400/60 bg-[#FDF4E7] text-[#945610] font-bold transition flex items-center gap-1 shadow-sm';
      showFloatingToast('Blitz Hızlı Refleks Modu Açık! 2.5 saniyede bil, 2x Combo kazan!');
    } else {
      btn.className = 'px-2 py-1 rounded-lg text-[10px] font-mono border border-[#DFDBD2] text-[#465866] hover:text-[#945610] transition flex items-center gap-1';
    }
  }
  if (container) {
    container.classList.toggle('hidden', !isBlitzMode);
  }
  if (isBlitzMode) {
    startBlitzTimer();
  } else {
    stopBlitzTimer();
  }
}

function startBlitzTimer() {
  if (!isBlitzMode) return;
  stopBlitzTimer();
  const bar = document.getElementById('fcBlitzBar');
  const container = document.getElementById('fcBlitzBarContainer');
  if (container) container.classList.remove('hidden');
  if (bar) {
    bar.style.transition = 'none';
    bar.style.width = '100%';
    bar.className = 'h-full bg-gradient-to-r from-amber-400 via-rose-500 to-cyan-400 w-full';
    void bar.offsetWidth;
    bar.style.transition = `width ${BLITZ_LIMIT_MS}ms linear`;
    bar.style.width = '0%';
  }
  blitzStartTime = performance.now();
  fcBlitzReflexTimer = setTimeout(() => {
    if (bar) bar.className = 'h-full bg-[#E5F0F2] w-full transition-none';
  }, BLITZ_LIMIT_MS);
}

function stopBlitzTimer() {
  if (fcBlitzReflexTimer) {
    clearTimeout(fcBlitzReflexTimer);
    fcBlitzReflexTimer = null;
  }
}

function checkBlitzBonus() {
  if (!isBlitzMode) return;
  const elapsed = performance.now() - blitzStartTime;
  stopBlitzTimer();
  if (elapsed <= BLITZ_LIMIT_MS) {
    const sec = (elapsed / 1000).toFixed(1);
    const badge = document.getElementById('fcBlitzBadge');
    if (badge) {
      badge.innerText = `${sec}s REFLEKS! (+2 COMBO)`;
      badge.classList.remove('hidden');
      setTimeout(() => badge.classList.add('hidden'), 1400);
    }
    heatCombo += 1;
    renderHeatStreak();
    triggerHaptic('success');
  }
}

// ==================== 3. WORD DNA DATABASE & MORPHOLOGY ENGINE ====================
const WORD_DNA_DATA = [
  {
    root: 'SPECT / SPIC',
    meaning: 'Bakmak, Görmek, İncelemek (Latince)',
    matches: ['spect', 'spic'],
    levels: {
      a1_a2: 'respect (saygı duymak), inspect (denetlemek)',
      b1_b2: 'spectator (seyirci), prospect (olasılık), suspect (şüphelenmek)',
      c1: 'circumspect (ihtiyatlı), perspicacious (ferasetli), retrospective (geçmişe dönük)'
    }
  },
  {
    root: 'TRACT',
    meaning: 'Çekmek, Sürüklemek (Latince)',
    matches: ['tract'],
    levels: {
      a1_a2: 'attract (çekmek/cezbetmek), tractor (traktör)',
      b1_b2: 'contract (sözleşme/büzülmek), distract (dikkat dağıtmak), extract (özünü çıkarmak)',
      c1: 'protracted (uzayıp giden), intractable (inatçı/yola gelmez), retract (geri çekmek)'
    }
  },
  {
    root: 'SCRIB / SCRIPT',
    meaning: 'Yazmak, Çizmek, Kaydetmek (Latince)',
    matches: ['scrib', 'script'],
    levels: {
      a1_a2: 'describe (tarif etmek), description (tanım)',
      b1_b2: 'subscribe (abone olmak), prescribe (reçete yazmak), manuscript (el yazması)',
      c1: 'inscribe (kazımak/yazmak), circumscribe (sınırlandırmak), proscribe (yasaklamak)'
    }
  },
  {
    root: 'VERT / VERS',
    meaning: 'Dönmek, Yönelmek, Değişmek (Latince)',
    matches: ['vert', 'vers'],
    levels: {
      a1_a2: 'convert (dönüştürmek), universe (evren)',
      b1_b2: 'reverse (tersine çevirmek), divert (saptırmak), adverse (olumsuz)',
      c1: 'subvert (düzeni yıkmak), inadvertent (istemeyerek yapılan), animadversion (eleştiri)'
    }
  },
  {
    root: 'MIT / MISS',
    meaning: 'Göndermek, Salmak, İzin Vermek (Latince)',
    matches: ['mit', 'miss'],
    levels: {
      a1_a2: 'admit (kabul etmek), permit (izin vermek)',
      b1_b2: 'transmit (iletmek), submit (teslim etmek), dismiss (reddetmek)',
      c1: 'intermittent (kesintili), remiss (ihmalkar), emissary (temsilci/elçi)'
    }
  },
  {
    root: 'DIC / DICT',
    meaning: 'Söylemek, Bildirmek, İlan Etmek (Latince)',
    matches: ['dict', 'dic'],
    levels: {
      a1_a2: 'dictionary (sözlük)',
      b1_b2: 'predict (tahmin etmek), indicate (belirtmek), contradict (çelişmek)',
      c1: 'vindicate (aklamak/haklı çıkarmak), malediction (lanet), indict (suçlamak)'
    }
  },
  {
    root: 'FER',
    meaning: 'Taşımak, Getirmek, Üretmek (Latince)',
    matches: ['fer'],
    levels: {
      a1_a2: 'different (farklı), prefer (tercih etmek)',
      b1_b2: 'transfer (aktarmak), suffer (katlanmak), infer (çıkarım yapmak)',
      c1: 'deferential (saygılı), proliferous (çoğalan), vociferous (gürültücü)'
    }
  },
  {
    root: 'CAP / CEPT',
    meaning: 'Yakalamak, Tutmak, Almak (Latince)',
    matches: ['cap', 'cept', 'ceiv'],
    levels: {
      a1_a2: 'accept (kabul etmek), capture (yakalamak)',
      b1_b2: 'perceive (algılamak), concept (kavram), deceive (kandırmak)',
      c1: 'susceptible (savunmasız), incipient (başlangıçtaki), captious (kusur arayan)'
    }
  },
  {
    root: 'GEN',
    meaning: 'Doğuş, Soy, Üretmek (Yunanca/Latince)',
    matches: ['gen'],
    levels: {
      a1_a2: 'generation (nesil), general (genel)',
      b1_b2: 'generate (üretmek), genuine (hakiki), gender (cinsiyet)',
      c1: 'engender (doğurmak/yol açmak), congenital (doğuştan), heterogeneous (çeşitli)'
    }
  },
  {
    root: 'PLIC / PLY',
    meaning: 'Katlamak, Örmek, Bağlamak (Latince)',
    matches: ['plic', 'ply'],
    levels: {
      a1_a2: 'apply (başvurmak/uygulamak), simple (basit)',
      b1_b2: 'imply (ima etmek), complicate (zorlaştırmak), replicate (çoğaltmak)',
      c1: 'explicate (derinlemesine açıklamak), supplicate (yalvarmak), implicit (üstü kapalı)'
    }
  },
  {
    root: 'SED / SID / SESS',
    meaning: 'Oturmak, Yerleşmek, Yatışmak (Latince)',
    matches: ['sed', 'sid', 'sess'],
    levels: {
      a1_a2: 'session (oturum)',
      b1_b2: 'reside (ikamet etmek), president (başkan), subside (yatışmak/azalmak)',
      c1: 'sedentary (hareketsiz/oturan), assiduous (özenli), supersede (yerini almak)'
    }
  },
  {
    root: 'LUC / LUM',
    meaning: 'Işık, Berraklık, Aydınlık (Latince)',
    matches: ['luc', 'lum'],
    levels: {
      a1_a2: 'light (ışık)',
      b1_b2: 'illuminate (aydınlatmak), lucid (berrak/anlaşılır)',
      c1: 'pellucid (kristal berraklığında), elucidate (izah etmek/aydınlatmak)'
    }
  }
];

function renderWordDna(wordStr) {
  const box = document.getElementById('fcDnaBox');
  const rootEl = document.getElementById('fcDnaRoot');
  const meanEl = document.getElementById('fcDnaMeaning');
  const levelsEl = document.getElementById('fcDnaLevels');
  if (!box || !rootEl || !meanEl || !levelsEl) return;

  const clean = (wordStr || '').toLowerCase().trim();
  const match = WORD_DNA_DATA.find(item => item.matches.some(m => clean.includes(m)));

  if (match) {
    box.classList.remove('hidden');
    rootEl.innerText = match.root;
    meanEl.innerText = match.meaning;
    levelsEl.innerHTML = `
      <div class="p-1.5 rounded-lg bg-[#F7F6F2] border border-[#DFDBD2] space-y-0.5">
        <span class="text-[#1B6B4A] font-bold block text-[9px] uppercase">A1–A2:</span>
        <span class="text-[#465866] block text-[10px] leading-snug">${match.levels.a1_a2}</span>
      </div>
      <div class="p-1.5 rounded-lg bg-[#F7F6F2] border border-[#DFDBD2] space-y-0.5">
        <span class="text-[#2C4A7A] font-bold block text-[9px] uppercase">B1–B2:</span>
        <span class="text-[#465866] block text-[10px] leading-snug">${match.levels.b1_b2}</span>
      </div>
      <div class="p-1.5 rounded-lg bg-[#F7F6F2] border border-[#DFDBD2] space-y-0.5">
        <span class="text-[#B03535] font-bold block text-[9px] uppercase">C1 İleri:</span>
        <span class="text-[#465866] block text-[10px] leading-snug">${match.levels.c1}</span>
      </div>
    `;
  } else {
    box.classList.add('hidden');
  }
}

// ==================== 4. C1 SENTENCE MIRROR (SEVİYE AYNASI) ====================
const SENTENCE_MIRRORS = {
  'exacerbate': {
    basic: 'The bad economy made the problem get worse.',
    academic: 'The economic downturn exacerbated the existing structural vulnerabilities.',
    note: 'get worse (A2) → exacerbate (C1) • Essay ve akademik analiz kalıbı'
  },
  'compelling': {
    basic: 'Her argument was very strong and convincing.',
    academic: 'She put forth a compelling argument that silenced all methodological objections.',
    note: 'very strong (A2) → compelling (C1) • Akademik delil & tez savunması'
  },
  'mitigate': {
    basic: 'We must reduce the danger of climate change.',
    academic: 'Coordinated policies are vital to mitigate the catastrophic perils of climate change.',
    note: 'reduce danger (A2) → mitigate perils (C1)'
  },
  'scrutinize': {
    basic: 'The manager looked at the report very carefully.',
    academic: 'The independent ethics board scrutinized every clause in the draft proposal.',
    note: 'look carefully (A1) → scrutinize (C1)'
  },
  'inevitable': {
    basic: 'The conflict could not be avoided.',
    academic: 'Diplomatic rupture became inevitable following the breakdown of bilateral accords.',
    note: 'cannot be avoided (A2) → inevitable (C1)'
  },
  'inadvertent': {
    basic: 'I made a mistake by accident without meaning to.',
    academic: 'The algorithm led to an inadvertent disclosure of proprietary user metadata.',
    note: 'by accident (A2) → inadvertent breach/disclosure (C1)'
  },
  'elucidate': {
    basic: 'The teacher explained the difficult topic clearly.',
    academic: 'The seminal study serves to elucidate the paradoxical dynamics of neural networks.',
    note: 'explain clearly (A2) → elucidate (C1)'
  },
  'profound': {
    basic: 'The book had a very big effect on my thoughts.',
    academic: 'The treatise exerted a profound impact on 20th-century political jurisprudence.',
    note: 'big effect (A1) → profound impact (C1)'
  },
  'ambiguous': {
    basic: 'His answer was not clear and had two meanings.',
    academic: 'The spokesperson issued a deliberately ambiguous statement to preserve diplomatic leeway.',
    note: 'not clear (A1) → deliberately ambiguous (C1)'
  },
  'deteriorate': {
    basic: 'The patient became much more sick during the night.',
    academic: 'The clinical prognosis deteriorated precipitously in the early morning hours.',
    note: 'get sick/worse (A2) → deteriorate precipitously (C1)'
  }
};

function renderSentenceMirror(card) {
  const box = document.getElementById('fcMirrorBox');
  const bText = document.getElementById('fcMirrorBasic');
  const aText = document.getElementById('fcMirrorAcademic');
  const nText = document.getElementById('fcMirrorNote');
  if (!box || !bText || !aText || !nText) return;

  const clean = (card.w || '').toLowerCase().trim();
  const mirror = SENTENCE_MIRRORS[clean];

  if (mirror) {
    box.classList.remove('hidden');
    bText.innerText = mirror.basic;
    aText.innerText = mirror.academic;
    nText.innerText = `Dönüşüm: ${mirror.note}`;
  } else if (card.lvl === 'C1' || card.isAwl) {
    box.classList.remove('hidden');
    bText.innerText = `Günlük konuşmada '${clean}' yerine daha basit fiil ve sıfatlar kullanılır.`;
    aText.innerText = card.ex || `${clean} yapısı akademik makale ve essay'lerde yüksek puan kazandırır.`;
    nText.innerText = `${clean.toUpperCase()}: C1 Seviyesi Akademik Eşleşme`;
  } else {
    box.classList.add('hidden');
  }
}

// ==================== 5. REAL-WORLD ECHO (KÜLTÜREL & TARİHİ ALINTILAR) ====================
const REAL_WORLD_ECHOES = {
  'inevitable': { quote: 'Change is inevitable, personal growth is a choice.', author: 'Marcus Aurelius (Roma İmparatoru)' },
  'ambiguous': { quote: 'If language is not correct, then what is said is not what is meant.', author: 'Konfüçyüs' },
  'compelling': { quote: 'There is no compelling reason to assume that civilization is permanent.', author: 'Arnold Toynbee' },
  'scrutinize': { quote: 'The unexamined life is not worth living.', author: 'Sokrates' },
  'mitigate': { quote: 'Wisdom can mitigate the harshness of fate.', author: 'Albert Einstein' },
  'profound': { quote: 'The most profound technologies are those that disappear into everyday life.', author: 'Mark Weiser (Xerox PARC)' },
  'resilient': { quote: 'It is not the strongest that survives, but the one most resilient to change.', author: 'Charles Darwin' },
  'exacerbate': { quote: 'Anger exacerbates every conflict; patience is the sole enduring antidote.', author: 'Seneca' },
  'inadvertent': { quote: 'Our greatest blunders are rarely planned; they are inadvertent ripples of hubris.', author: 'Robert Greene' },
  'perceive': { quote: 'We do not see things as they are; we see them as we are.', author: 'Anaïs Nin' },
  'elucidate': { quote: 'Art does not reproduce the visible; rather, it elucidates the unseen.', author: 'Paul Klee' },
  'arbitrary': { quote: 'Where law ends, tyranny begins; for tyranny is arbitrary rule.', author: 'John Locke' },
  'concur': { quote: 'To concur with the majority is easy; to stand solitary requires supreme conviction.', author: 'Ralph Waldo Emerson' },
  'subsequent': { quote: 'Every event is the seed of subsequent revolutions in thought.', author: 'Bertrand Russell' },
  'coherent': { quote: 'A coherent philosophy gives meaning to an otherwise chaotic universe.', author: 'Platon' }
};

function renderRealWorldEcho(wordStr) {
  const box = document.getElementById('fcEchoBox');
  const quoteEl = document.getElementById('fcEchoQuote');
  const authorEl = document.getElementById('fcEchoAuthor');
  if (!box || !quoteEl || !authorEl) return;

  const clean = (wordStr || '').toLowerCase().trim();
  const echo = REAL_WORLD_ECHOES[clean];

  if (echo) {
    box.classList.remove('hidden');
    quoteEl.innerText = `"${echo.quote}"`;
    authorEl.innerText = `— ${echo.author}`;
  } else {
    box.classList.add('hidden');
  }
}


// ==================== ANKI 4-BUTTON SRS & PROGRESSIVE DISCLOSURE ====================
let activeCardDetailTab = null;

// Anlam anlam ayrılmış açıklama listesi (kart arkası ve sözlükte ortak)
function renderSensesHtml(card) {
  const senses = Array.isArray(card.senses) ? card.senses : [];
  if (!senses.length) return '';
  return `
    <div class="text-[10px] font-mono tracking-widest text-[#165B68] uppercase mb-2 font-bold">"<span lang="en">${escapeHtmlAttr(card.w)}</span>" kelimesinin anlamları:</div>
    <ol class="space-y-2.5">${senses.map((s, i) => `
      <li lang="tr" class="p-2.5 rounded-lg bg-[#F7F6F2] border border-[#DFDBD2]">
        <div class="flex items-baseline gap-2 flex-wrap">
          <span class="text-[#165B68] font-mono text-[11px] font-bold">${i + 1}.</span>
          <span class="text-[#142330] font-semibold text-sm">${escapeHtmlAttr(s.tr)}</span>
          <span lang="en" class="text-[10px] font-mono text-[#687885] italic">${escapeHtmlAttr(s.p || '')}</span>
        </div>
        ${s.d ? `<div class="mt-1 text-[#465866] text-xs leading-relaxed">${escapeHtmlAttr(s.d)}</div>` : ''}
        ${s.ex ? `<div class="mt-1.5 flex items-start gap-1.5">
          <button type="button" data-say="${escapeHtmlAttr(s.ex)}" onclick="event.stopPropagation(); speakText(this.dataset.say)" title="Cümleyi dinle" aria-label="Cümleyi dinle" class="shrink-0 text-[#9E3F2E] hover:text-[#9E3F2E] text-xs mt-0.5"><span class="vx-ic vx-ic-speaker" aria-hidden="true"></span></button>
          <div>
            <div lang="en" class="text-[#142330] text-xs sm:text-sm">${escapeHtmlAttr(s.ex)}</div>
            ${s.exTr ? `<div class="text-[#687885] text-[11px] sm:text-xs italic">${escapeHtmlAttr(s.exTr)}</div>` : ''}
          </div>
        </div>` : ''}
      </li>`).join('')}
    </ol>
  `;
}

function toggleCardDetailTab(tab) {
  const box = document.getElementById('fcDynamicDetailBox');
  const content = document.getElementById('fcDynamicDetailContent');
  if (!box || !content) return;

  if (activeCardDetailTab === tab) {
    activeCardDetailTab = null;
    box.classList.add('hidden');
    content.innerHTML = '';
    return;
  }

  activeCardDetailTab = tab;
  box.classList.remove('hidden');

  const card = currentBatchWords[fcIndex];
  if (!card) return;

  if (tab === 'senses') {
    content.innerHTML = renderSensesHtml(card);
  } else if (tab === 'note') {
    content.innerHTML = `
      <div class="text-[10px] font-mono tracking-widest text-[#945610] uppercase mb-1 font-bold">Kullanım Notu:</div>
      <div class="p-2.5 rounded-lg bg-[#FDF4E7] border border-[#EDD0A5] text-[#142330] leading-relaxed text-xs sm:text-sm">${escapeHtmlAttr(card.note || '')}</div>
    `;
  } else if (tab === 'syn') {
    content.innerHTML = `
      <div class="text-[10px] font-mono tracking-widest text-[#2C4A7A] uppercase mb-1.5 font-bold">Eş Anlamlılar:</div>
      <div class="flex flex-wrap gap-1.5">${(card.syn || '').split(',').map(s => {
        const cs = s.trim();
        const safeSpeak = cs.replace(/'/g, "\\'");
        return `<button type="button" onclick="event.stopPropagation(); speakText('${safeSpeak}');" class="px-2.5 py-1 rounded-lg bg-[#EEF2F6] hover:bg-[#E3DFD5] border border-[#BBD6DC] text-[#2C4A7A] font-mono text-xs transition">${cs}</button>`;
      }).join('')}</div>
    `;
  } else if (tab === 'conf') {
    content.innerHTML = `
      <div class="text-[10px] font-mono tracking-widest text-[#945610] uppercase mb-1 font-bold">Sık Karıştırılan İkizler & Nüans:</div>
      <div class="p-2 rounded-lg bg-[#FDF4E7] border border-[#EDD0A5] text-[#945610] font-mono leading-relaxed text-xs">${card.conf || ''}</div>
    `;
  } else if (tab === 'colloc') {
    content.innerHTML = `
      <div class="text-[10px] font-mono tracking-widest text-[#1B6B4A] uppercase mb-1.5 font-bold">Akademik Kalıplar & Edatlar:</div>
      <div class="flex flex-wrap gap-1.5">${formatCollocationPillsHtml(card.colloc || '')}</div>
    `;
  } else if (tab === 'fam') {
    content.innerHTML = `
      <div class="text-[10px] font-mono tracking-widest text-[#4B3F72] uppercase mb-1.5 font-bold">Kelime Ailesi (Türevler):</div>
      <div class="flex flex-wrap gap-1.5">${formatWordFamilyPillsHtml(card.fam || {}, card.w)}</div>
    `;
  } else if (tab === 'dna') {
    const dna = WORD_DNA_DATA.find(d => d.root === card.dna || (d.words && d.words.some(w => w.w === card.w)));
    if (dna) {
      content.innerHTML = `
        <div class="text-[10px] font-mono tracking-widest text-[#9E3F2E] uppercase mb-1 font-bold">Word DNA: Latin/Grek Kökü</div>
        <div class="p-2 rounded-lg bg-[#E5F0F2] border border-[#BBD6DC] text-[#9E3F2E] font-mono leading-snug text-xs">
          <strong>${dna.root}</strong>: ${dna.meaning}
        </div>
      `;
    } else {
      content.innerHTML = `<div class="text-xs text-[#687885]">Bu kelime için özel kök kaydı bulunmuyor.</div>`;
    }
  } else if (tab === 'mirror') {
    const cleanW = (card.w || '').toLowerCase().trim();
    const mirror = (typeof SENTENCE_MIRRORS !== 'undefined' && SENTENCE_MIRRORS[cleanW]) || (card.mirrorBasic ? { basic: card.mirrorBasic, academic: card.mirrorAcademic, note: card.mirrorNote || '' } : null);
    if (mirror) {
      content.innerHTML = `
        <div class="text-[10px] font-mono tracking-widest text-[#945610] uppercase mb-1 font-bold">Seviye Aynası (A2 → C1):</div>
        <div class="space-y-1 text-[#142330] font-mono text-xs">
          <div><span class="text-[#1B6B4A] font-bold">Temel:</span> ${mirror.basic}</div>
          <div><span class="text-[#945610] font-bold">Akademik:</span> ${mirror.academic}</div>
          ${mirror.note ? `<div class="text-[10px] text-[#945610] pt-0.5">${mirror.note}</div>` : ''}
        </div>
      `;
    } else {
      content.innerHTML = `
        <div class="text-[10px] font-mono tracking-widest text-[#945610] uppercase mb-1 font-bold">Seviye Aynası:</div>
        <div class="space-y-1 text-[#142330] font-mono text-xs">
          <div><span class="text-[#1B6B4A] font-bold">Temel:</span> ${card.ex}</div>
          <div><span class="text-[#945610] font-bold">Akademik:</span> ${card.w}</div>
        </div>
      `;
    }
  } else if (tab === 'echo') {
    const cleanW = (card.w || '').toLowerCase().trim();
    const echo = (typeof REAL_WORLD_ECHOES !== 'undefined' && REAL_WORLD_ECHOES[cleanW]) || (card.echoQuote ? { quote: card.echoQuote, author: card.echoAuthor } : null);
    if (echo) {
      content.innerHTML = `
        <div class="text-[10px] font-mono tracking-widest text-[#165B68] uppercase mb-1 font-bold">Kültürel & Tarihi Yankı:</div>
        <p class="text-[#165B68] italic text-xs">"${echo.quote}"</p>
        <div class="text-[10px] font-mono text-[#165B68] text-right mt-1">— ${echo.author}</div>
      `;
    } else {
      content.innerHTML = `<div class="text-xs text-[#687885]">Bu kelime için kültürel alıntı bulunmuyor.</div>`;
    }
  }
}

function playCardResponse(isKnown) {
  const flipper = document.getElementById('cardFlipper');
  if (!flipper) return;
  flipper.classList.remove('vx-card-known', 'vx-card-known-strong', 'vx-card-again');
  void flipper.offsetWidth;
  if (isKnown) {
    flipper.classList.add(heatCombo >= 3 ? 'vx-card-known-strong' : 'vx-card-known');
  } else {
    flipper.classList.add('vx-card-again');
  }
}

function advanceCard(direction = 'neutral') {
  if (isSwiping || fcIndex >= currentBatchWords.length) return;
  isSwiping = true;

  const wrapper = document.getElementById('cardSwipeWrapper');
  if (wrapper) {
    wrapper.style.transition = '';
    wrapper.style.transform = '';
    wrapper.style.opacity = '';
    wrapper.classList.remove('anim-enter');
    if (direction === 'right') {
      wrapper.classList.add('anim-swipe-right');
    } else {
      wrapper.classList.add('anim-swipe-left');
    }
  }

  setTimeout(() => {
    fcIndex++;
    if (fcSourceMode === 'learn') {
      fcIndex = Math.min(fcIndex, currentBatchWords.length);
    }
    fcSavedIndices[fcSourceMode] = fcIndex;
    saveBatchSession();
    renderFlashcard();
  }, direction === 'right' ? 360 : 280);
}

function handleCardAction(isKnown, fromAutoPlay = false) {
  if (isSwiping || fcIndex >= currentBatchWords.length) return;
  const card = currentBatchWords[fcIndex];
  if (!card) return;

  incrementActivityCount();
  logHeatmapActivity(1);

  const entry = updateWordDecayStatus(card.w, isKnown);
  // Kart cevabı aralıklı tekrar takvimine de yazılır: "Biliyorum" kelimeyi bir üst kutuya taşır
  // (karttaki "… gün sonra" süresi), "Bilmiyorum" ilk kutuya döndürür. Böylece tekrar zamanı gelen
  // kelimeler yalnız testlerden değil, kartlardan da dolar. Oto Akış'ın kendiliğinden geçişi bir cevap
  // değildir; takvimi değiştirmez.
  if (!fromAutoPlay) updateWordLeitner(card.w, isKnown);

  if (!isKnown) {
    learnSet.add(card.w);
    knownSet.delete(card.w);
    updateHeatStreak(false);
    triggerHaptic('error');

    addMistakeToVault({
      type: 'word',
      word: card.w,
      prompt: `"${card.w}" kelimesinin Türkçe anlamı nedir?`,
      answer: card.tr,
      explanation: card.ex ? `Örnek: "${card.ex}"` : ''
    });

    saveMemory();
    playCardResponse(false);
    advanceCard('left');
  } else {
    knownSet.add(card.w);
    learnSet.delete(card.w);
    updateHeatStreak(true);
    triggerHaptic('success');
    removeMistakeFromVaultByWord(card.w);

    saveMemory();
    playCardResponse(true);
    advanceCard('right');
  }
}

// Geriye dönük uyumluluk takma adları
function rateCardAnki(rating) {
  handleCardAction(rating >= 2);
}
function setCardLeitnerBox(targetBox) {
  handleCardAction(targetBox >= 2);
}

function updateCardControlsUI() {
  const lbl = document.getElementById('fcCenterFlipLabel');
  if (lbl) {
    lbl.innerText = isFlipped ? 'Ön Yüze Dön' : 'Cevabı Gör';
  }
}

function renderFlashcard() {
  if (fcIndex >= currentBatchWords.length) {
    if (isAutoPlayActive) stopAutoPlay();
    showBatchComplete();
    return;
  }

  isFlipped = false;
  isSwiping = false;
  updateCardControlsUI();

  const card = currentBatchWords[fcIndex];
  const flipper = document.getElementById('cardFlipper');
  const wrapper = document.getElementById('cardSwipeWrapper');
  const answerLayer = document.getElementById('fcAnswerLayer');
  const revealPrompt = document.getElementById('fcRevealPromptBox');
  if (answerLayer) answerLayer.classList.add('hidden');
  if (revealPrompt) revealPrompt.classList.remove('hidden');
  if (flipper) {
    flipper.classList.remove('is-flipped', 'vx-card-known', 'vx-card-known-strong', 'vx-card-again');
    flipper.style.transform = 'none';
  }

  if (wrapper) {
    wrapper.style.transform = '';
    wrapper.style.opacity = '';
    wrapper.style.transition = '';
    wrapper.classList.remove('anim-swipe-right', 'anim-swipe-left', 'anim-enter');
    void wrapper.offsetWidth;
    wrapper.classList.add('anim-enter');
  }

  document.getElementById('fcIndex').innerText = fcIndex + 1;
  document.getElementById('fcTotal').innerText = currentBatchWords.length;
  document.getElementById('fcProgressBar').style.width = `${((fcIndex + 1) / currentBatchWords.length) * 100}%`;
  const ctxHdr = document.getElementById('fcContextHeader');
  if (ctxHdr) {
    const lblMap = { ALL: 'Tüm Kelimeler', AWL: 'AWL Akademik', PV: 'Phrasal Verbs', CONF: 'Karışan İkizler' };
    const srcPrefix = fcSourceMode === 'learn' ? 'Tekrar Kuyruğu' : (fcSourceMode === 'due' ? 'Tekrar Zamanı' : (fcSourceMode === 'vault' ? 'Hata Havuzu' : (lblMap[activeLevelFilter] || activeLevelFilter)));
    const padIdx = String(fcIndex + 1).padStart(2, '0');
    const padTot = String(currentBatchWords.length).padStart(2, '0');
    ctxHdr.innerText = `${srcPrefix} · ${padIdx} / ${padTot}`;
  }
  const intervalEl = document.getElementById('fcIntervalGood');
  if (intervalEl && card) {
    const curBox = (leitnerBoxes[card.w] && leitnerBoxes[card.w].box) ? leitnerBoxes[card.w].box : 0;
    const nextBox = Math.min(5, (curBox || 1) + 1);
    const days = (typeof LEITNER_INTERVALS_DAYS !== 'undefined' && LEITNER_INTERVALS_DAYS[nextBox]) ? LEITNER_INTERVALS_DAYS[nextBox] : 2;
    intervalEl.innerText = `${days} gün sonra · [→]`;
  }

  const spellBox = document.getElementById('fcSpellBox');
  if (isFcSpellMode) {
    // Active Spelling / Letter Scaffold Mode on Front Face
    fcSpellRevealedCount = 1;
    document.getElementById('fcWord').innerText = card.tr;
    document.getElementById('fcWord').className = 'fc-word-heading text-3xl font-bold text-[#142330] tracking-tight select-text';
    document.getElementById('fcIpa').innerText = 'Harf iskeletinden İngilizcesini yaz';
    document.getElementById('fcIpa').className = 'text-[#945610] text-xs font-medium tracking-wide';
    document.getElementById('fcPos').innerText = card.pos || '';
    document.getElementById('fcBottomHint').innerText = 'Cevabı ve örnek cümleyi göster';
    if (spellBox) {
      spellBox.classList.remove('hidden');
      updateFcSpellScaffoldUI();
      const inp = document.getElementById('fcSpellInput');
      const fb = document.getElementById('fcSpellFeedback');
      if (inp) {
        inp.value = '';
        inp.className = 'flex-1 min-w-0 bg-[#F7F6F2] border border-[#C5BFB3] focus:border-[#165B68] rounded-xl px-3 py-2 text-xs sm:text-sm text-[#142330] font-mono outline-none transition';
      }
      if (fb) fb.innerText = '';
    }
    document.getElementById('fcBackSubTitle').innerText = 'İNGİLİZCE KARŞILIĞI & DETAY';
    document.getElementById('fcTr').innerHTML = `<span class="text-[#142330] fc-word-heading font-bold text-3xl sm:text-4xl">${card.w}</span> ${card.ipa ? `<span class="vx-ipa block text-[#465866] text-sm mt-1">${card.ipa}</span>` : ''}`;
    document.getElementById('fcEx').innerText = card.ex;
  } else if (isReverseMode) {
    if (spellBox) spellBox.classList.add('hidden');
    // FRONT: Turkish
    document.getElementById('fcWord').innerText = card.tr;
    document.getElementById('fcWord').className = 'fc-word-heading text-3xl sm:text-4xl font-bold text-[#142330] tracking-tight select-text';
    document.getElementById('fcIpa').innerText = 'İngilizcesini hatırla';
    document.getElementById('fcIpa').className = 'text-[#687885] text-sm font-normal';
    document.getElementById('fcPos').innerText = card.pos || '';
    document.getElementById('fcBottomHint').innerText = 'İngilizce karşılığını göster';

    // BACK: English
    document.getElementById('fcBackSubTitle').innerText = 'İNGİLİZCE KARŞILIĞI & DETAY';
    document.getElementById('fcTr').innerHTML = `<span class="text-[#142330] fc-word-heading font-bold text-3xl sm:text-4xl">${card.w}</span> ${card.ipa ? `<span class="vx-ipa block text-[#465866] text-sm mt-1">${card.ipa}</span>` : ''}`;
    document.getElementById('fcEx').innerText = card.ex;
  } else {
    if (spellBox) spellBox.classList.add('hidden');
    // FRONT: English
    document.getElementById('fcWord').innerText = card.w;
    document.getElementById('fcWord').className = 'fc-word-heading text-3xl sm:text-4xl font-bold text-[#142330] tracking-tight select-text';
    document.getElementById('fcIpa').innerText = card.ipa || '';
    document.getElementById('fcIpa').className = 'text-[#687885] text-sm sm:text-base font-normal';
    document.getElementById('fcPos').innerText = card.pos || '';
    document.getElementById('fcBottomHint').innerText = 'Anlamı ve örnek cümleyi göster';

    // BACK: Turkish
    document.getElementById('fcBackSubTitle').innerText = 'TÜRKÇE ANLAMI & BAĞLAM';
    document.getElementById('fcTr').innerText = card.tr;
    document.getElementById('fcEx').innerText = card.ex;
  }

  // Cümle modu + kalıp satırı (öğrenme eklentileri)
  try { applyFcLearningExtras(card); } catch (e) {}

  // Örnek cümlenin Türkçe çevirisi (zenginleştirilmiş kelimelerde)
  const exTrEl = document.getElementById('fcExTr');
  if (exTrEl) {
    const showExTr = Boolean(card.exTr && !card.contextEx);
    exTrEl.textContent = showExTr ? card.exTr : '';
    exTrEl.classList.toggle('hidden', !showExTr);
  }

  // Bağlamsal Cümle Rozeti (Reading Lab Alıntısı)
  const contextBadge = document.getElementById('fcContextBadge');
  if (contextBadge) {
    contextBadge.classList.toggle('hidden', !card.contextEx);
  }
  if (card.contextEx) {
    const escaped = (card.w || '').replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
    const exEl = document.getElementById('fcEx');
    if (exEl) {
      exEl.innerHTML = card.contextEx.replace(new RegExp('\\b(' + escaped + ')\\b', 'gi'), '<mark class="bg-[#FDF4E7] text-[#945610] px-1 py-0.5 rounded font-bold border border-amber-400/30">$1</mark>');
    }
  }

  // Kademeli Gösterim (Progressive Disclosure) Hapları
  activeCardDetailTab = null;
  const dBox = document.getElementById('fcDynamicDetailBox');
  if (dBox) {
    dBox.classList.add('hidden');
    dBox.innerHTML = '<div id="fcDynamicDetailContent"></div>';
  }

  const pSyn = document.getElementById('pill-syn');
  const pConf = document.getElementById('pill-conf');
  const pColloc = document.getElementById('pill-colloc');
  const pFam = document.getElementById('pill-fam');
  const pDna = document.getElementById('pill-dna');
  const pMirror = document.getElementById('pill-mirror');
  const pEcho = document.getElementById('pill-echo');

  const pSenses = document.getElementById('pill-senses');
  const pNote = document.getElementById('pill-note');
  if (pSenses) {
    const n = Array.isArray(card.senses) ? card.senses.length : 0;
    pSenses.classList.toggle('hidden', n < 1);
    pSenses.textContent = `Tüm Anlamlar (${n})`;
  }
  if (pNote) pNote.classList.toggle('hidden', !card.note);
  if (pSyn) pSyn.classList.toggle('hidden', !card.syn);
  if (pConf) pConf.classList.toggle('hidden', !card.conf);
  if (pColloc) pColloc.classList.toggle('hidden', !card.colloc);
  if (pFam) pFam.classList.toggle('hidden', !(card.fam && Object.keys(card.fam).length >= 2));
  if (pDna) {
    const hasDna = (typeof WORD_DNA_DATA !== 'undefined') && WORD_DNA_DATA.some(d => d.root === card.dna || (d.words && d.words.some(w => w.w === card.w)));
    pDna.classList.toggle('hidden', !hasDna);
  }
  const cleanW = (card.w || '').toLowerCase().trim();
  const hasMirror = Boolean((typeof SENTENCE_MIRRORS !== 'undefined' && SENTENCE_MIRRORS[cleanW]) || card.mirrorBasic || card.mirrorAcademic);
  const hasEcho = Boolean((typeof REAL_WORLD_ECHOES !== 'undefined' && REAL_WORLD_ECHOES[cleanW]) || card.echoQuote);
  if (pMirror) pMirror.classList.toggle('hidden', !hasMirror);
  if (pEcho) pEcho.classList.toggle('hidden', !hasEcho);

  // Kart arkası görsel temizleme (Kutu rozetleri arka planda sessiz çalışır)
  const bEl = document.getElementById('fcLeitnerBadge');
  if (bEl) bEl.innerText = '';
  const bBackEl = document.getElementById('fcBackLeitnerBadge');
  if (bBackEl) bBackEl.innerText = '';

  // Word-to-Grammar linking pill
  const grammarLinkBox = document.getElementById('fcGrammarLinkBox');
  if (grammarLinkBox) {
    const cleanW = (card.w || '').toLowerCase().trim();
    const gLink = wordGrammarMap[cleanW];
    if (gLink) {
      grammarLinkBox.classList.remove('hidden');
      grammarLinkBox.innerHTML = `
        <button type="button" onclick="event.stopPropagation(); jumpToGrammarTopic('${gLink.topicId}', '${gLink.lvl}')"
                class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#E5F0F2] hover:bg-[#E5F0F2] border border-[#BBD6DC] text-[#9E3F2E] transition text-xs font-mono shadow-sm">
          <span>Gramer İpucu: <strong>${gLink.topicTitle}</strong> <span class="vx-ic vx-ic-arrow" aria-hidden="true"></span></span>
        </button>
      `;
    } else {
      grammarLinkBox.classList.add('hidden');
      grammarLinkBox.innerHTML = '';
    }
  }

  // Not: Eş Anlam, Nüans, Edatlar ve Kökler artık kart arkasındaki Kademeli Gösterim (Progressive Disclosure) hapları üzerinden gösterilir.

  // Dignified level badge
  const lvlBadge = document.getElementById('fcLvlBadge');
  lvlBadge.innerText = card.lvl || 'B1';
  lvlBadge.className = 'px-2 py-0.5 rounded bg-[#ECE9E1] text-[#142330] font-mono text-[11px] border border-[#DFDBD2]';

  const awlBadge = document.getElementById('fcAwlBadge');
  if (card.isAwl) {
    awlBadge.classList.remove('hidden');
    awlBadge.innerText = `AWL • S${card.awlSub || 1}`;
  } else {
    awlBadge.classList.add('hidden');
  }

  const leechBadge = document.getElementById('fcLeechBadge');
  if (leechBadge) {
    const decayEntry = memoryDecayMap[card.w];
    const isLeech = decayEntry ? (decayEntry.lapses >= 3 && decayEntry.streak === 0) : false;
    leechBadge.classList.toggle('hidden', !isLeech);
  }

  const badge = document.getElementById('fcWordStatusBadge');
  if (badge) {
    const decayEntry = memoryDecayMap[card.w];
    if (decayEntry && decayEntry.streak >= 3) {
      badge.className = 'text-[11px] text-[#165B68] font-semibold tracking-wide flex items-center gap-1';
      badge.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.7)]"></span> Kalıcı Hafıza';
    } else if (knownSet.has(card.w)) {
      badge.className = 'text-[11px] text-[#1B6B4A] font-medium tracking-wide flex items-center gap-1';
      badge.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Öğrenildi';
    } else if (learnSet.has(card.w)) {
      badge.className = 'text-[11px] text-[#9E3F2E] font-medium tracking-wide flex items-center gap-1';
      badge.innerHTML = '<span class="w-1.5 h-1.5 rounded-full bg-[#C45742]"></span> Tekrar Listesi';
    } else {
      badge.className = 'text-[11px] text-[#687885] font-sans tracking-wide';
      badge.innerText = 'Yeni Kelime';
    }
  }

  // Clean flashcard render: Word DNA, Mirror, Echo kept available on demand, Blitz/Can disabled

  if (isAutoPlayActive) {
    scheduleAutoPlayStep();
  }
}

// ==================== AUTO-PLAY FLOW ENGINE (HANDS-FREE ZEN ÇALIŞMA) ====================
let isAutoPlayActive = false;
let autoPlayTimer = null;

function toggleAutoPlay() {
  isAutoPlayActive = !isAutoPlayActive;
  const btn = document.getElementById('btnAutoPlay');
  const label = document.getElementById('autoPlayLabel');

  if (isAutoPlayActive) {
    if (btn) btn.className = 'py-1.5 px-3 rounded-lg font-medium transition bg-[#165B68] text-white border border-[#165B68] flex items-center justify-center gap-1.5 shrink-0 text-xs shadow-sm ring-1 ring-rose-400/30';
    if (label) label.innerText = 'Durdur [P]';
    scheduleAutoPlayStep();
  } else {
    stopAutoPlay();
  }
}

function stopAutoPlay() {
  isAutoPlayActive = false;
  if (autoPlayTimer) clearTimeout(autoPlayTimer);
  const btn = document.getElementById('btnAutoPlay');
  const label = document.getElementById('autoPlayLabel');
  if (btn) btn.className = 'py-1.5 px-3 rounded-lg font-medium transition bg-[#F7F6F2] hover:bg-[#ECE9E1] text-[#465866] border border-[#DFDBD2] flex items-center justify-center gap-1.5 shrink-0 text-xs';
  if (label) label.innerText = 'Akış Modu [P]';
}

function scheduleAutoPlayStep() {
  if (!isAutoPlayActive) return;
  if (autoPlayTimer) clearTimeout(autoPlayTimer);

  const card = currentBatchWords[fcIndex];
  if (!card) return;

  // Step 1: Speak English word immediately
  speakText(card.w);

  // Step 2: Wait 2.2s for user to recall, then Flip card
  autoPlayTimer = setTimeout(() => {
    if (!isAutoPlayActive) return;
    if (!isFlipped) flipCard();

    // Step 3: Wait 2.2s on the back, then advance
    autoPlayTimer = setTimeout(() => {
      if (!isAutoPlayActive) return;
      if (fcIndex < currentBatchWords.length - 1) {
        handleSwipe('right', true);
      } else {
        stopAutoPlay();
      }
    }, 2200);

  }, 2200);
}

function flipCard() {
  if (isSwiping) return;
  if (Date.now() - lastDragEndTime < 250) return;
  isFlipped = !isFlipped;
  const answerLayer = document.getElementById('fcAnswerLayer');
  const revealPrompt = document.getElementById('fcRevealPromptBox');
  if (answerLayer) {
    answerLayer.classList.toggle('hidden', !isFlipped);
    if (isFlipped) {
      answerLayer.classList.remove('vx-reveal-in');
      void answerLayer.offsetWidth;
      answerLayer.classList.add('vx-reveal-in');
    }
  }
  if (revealPrompt) revealPrompt.classList.toggle('hidden', isFlipped);
  updateCardControlsUI();

  if (isReverseMode && isFlipped && currentBatchWords[fcIndex]) {
    speakText(currentBatchWords[fcIndex].w);
  }
}

function handleSwipe(direction, fromAutoPlay = false) {
  if (isSwiping || fcIndex >= currentBatchWords.length) return;
  handleCardAction(direction === 'right', fromAutoPlay);
}

function showBatchComplete() {
  document.getElementById('fcPlayArea').classList.add('hidden');
  document.getElementById('fcBatchCompleteBox').classList.remove('hidden');

  // Tur tamamlandığı için bu turdaki kelimeleri kaydet (hemen sonraki turda tekrar çıkmasın)
  const batchWords = uniqueByWord(currentBatchWords || []);
  if (fcSourceMode === 'batch' && batchWords.length > 0) {
    lastCompletedBatchSet = new Set(batchWords.map(w => w.w));
    clearBatchSession();
  }
  const batchMissedWords = batchWords.filter(w => learnSet.has(w.w));
  const batchKnownWords = batchWords.filter(w => !learnSet.has(w.w));

  const titleEl = document.getElementById('fcSummaryTitle');
  if (titleEl) titleEl.innerText = `${batchWords.length} Kelime İncelendi`;

  const knownEl = document.getElementById('fcSummaryKnown');
  const learnEl = document.getElementById('fcSummaryLearn');
  if (knownEl) knownEl.innerText = batchKnownWords.length;
  if (learnEl) learnEl.innerText = batchMissedWords.length;

  // Hataları hemen pekiştirme butonu
  const actionsContainer = document.getElementById('fcBatchCompleteActions');
  if (actionsContainer) {
    if (batchMissedWords.length > 0) {
      actionsContainer.innerHTML = `
        <button onclick="studyCurrentBatchMistakes()" class="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#E5F0F2] hover:bg-[#E5F0F2] border border-[#BBD6DC] text-[#9E3F2E] font-medium text-xs sm:text-sm transition flex items-center justify-center gap-1.5 active:scale-95 shadow-md">
          <span class="vx-ic vx-ic-refresh" aria-hidden="true"></span> <span>${batchMissedWords.length} Hatalı Kelimeyi Hemen Pekiştir</span>
        </button>
        <button onclick="startNext20Batch()" class="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-[#165B68] hover:bg-[#0F4550] hover:to-rose-700 text-white font-bold text-xs sm:text-sm transition border border-[#165B68] active:scale-95 shadow-xs shadow-rose-950/50">
          <span>Sıradaki 20 Kelimeye Geç</span> <span class="vx-ic vx-ic-arrow" aria-hidden="true"></span>
        </button>
      `;
    } else {
      actionsContainer.innerHTML = `
        <button onclick="startNext20Batch()" class="w-full sm:w-auto px-7 py-3 rounded-xl bg-[#165B68] hover:bg-[#165B68] hover:to-emerald-700 text-white font-bold text-xs sm:text-sm transition border border-emerald-400/40 active:scale-95 shadow-xs shadow-emerald-950/50 flex items-center justify-center gap-2">
          <span>Kusursuz Tur! Sıradaki 20 Kelimeye Geç</span> <span class="vx-ic vx-ic-arrow" aria-hidden="true"></span>
        </button>
      `;
    }
  }

  triggerConfetti();
}

// Tekrar kuyruğuna eklenen kartlar destede birden fazla kez bulunabilir; özet için tekilleştir
function uniqueByWord(list) {
  const seen = new Set();
  return list.filter(w => {
    if (!w || seen.has(w.w)) return false;
    seen.add(w.w);
    return true;
  });
}

function studyCurrentBatchMistakes() {
  const batchWords = uniqueByWord(currentBatchWords || []);
  const missed = batchWords.filter(w => learnSet.has(w.w));
  if (missed.length === 0) {
    startNext20Batch();
    return;
  }
  currentBatchWords = [...missed];
  fcIndex = 0;
  document.getElementById('fcBatchCompleteBox').classList.add('hidden');
  document.getElementById('fcPlayArea').classList.remove('hidden');
  renderFlashcard();
}

        
// ==================== BACKGROUND COMPREHENSIVE TRANSLATION DICTIONARY (OFFLINE LEXICON) ====================
// 1.300+ Ekstra Akademik, Bilimsel, Tıbbi, Doğa ve Günlük Yaşam Kelimesi (Sözlük Arama & Okuma/Sınav Sözlüğü)

// ==================== FAST WORD LOOKUP ENGINE FOR EXAM ====================
let wordLookupMap = null;
let curWordForAudio = '';

function initWordLookup() {
  if (wordLookupMap) return;
  wordLookupMap = new Map();
  allWords.forEach(item => {
    if (item && item.w) {
      wordLookupMap.set(item.w.toLowerCase().trim(), item);
    }
  });
  if (typeof COMPREHENSIVE_DICT !== 'undefined') {
    for (const [w, raw] of Object.entries(COMPREHENSIVE_DICT)) {
      const key = w.toLowerCase().trim();
      if (!wordLookupMap.has(key)) {
        const parts = raw.split('|');
        wordLookupMap.set(key, {
          w: w,
          pos: parts[0] || 'sözlük',
          lvl: 'Sözlük',
          isAwl: false,
          isComprehensive: true,
          tr: parts[1] || raw,
          ipa: '',
          ex: `Örnek: "${w}" çeviri ve okuma kütüphanesinde mevcuttur.`
        });
      }
    }
  }
}

function lookupWord(rawWord) {
  if (!rawWord) return null;
  initWordLookup();

  // Kelimedeki gereksiz işaretleri temizle ama kelime aralarındaki boşlukları koru!
  const clean = rawWord.toLowerCase().replace(/[^a-z'\s-]/g, '').replace(/\s+/g, ' ').trim();
  if (!clean) return null;

  // 1. Doğrudan eşleşme (Örn: 'a couple', 'account for', 'add up', 'absorb')
  if (wordLookupMap.has(clean)) return wordLookupMap.get(clean);

  // 'a ' ile başlayan kalıp kontrolü (Örn: 'couple' arandığında 'a couple' bulabilme)
  if (!clean.includes(' ') && wordLookupMap.has('a ' + clean)) {
    return wordLookupMap.get('a ' + clean);
  }
  if (clean.startsWith('a ') && wordLookupMap.has(clean.slice(2).trim())) {
    return wordLookupMap.get(clean.slice(2).trim());
  }

  // Çok kelimeli ifadelerde fiilin çekimli hâllerini kök kelimeye indirgeme (Örn: 'accounted for' -> 'account for')
  if (clean.includes(' ')) {
    const parts = clean.split(' ');
    const first = parts[0];
    const rest = parts.slice(1).join(' ');

    const candidateFirsts = [];
    if (first.endsWith('s')) candidateFirsts.push(first.slice(0, -1), first.slice(0, -2));
    if (first.endsWith('ed')) {
      candidateFirsts.push(first.slice(0, -1), first.slice(0, -2));
      if (first.length > 3 && first[first.length - 2] === first[first.length - 3]) candidateFirsts.push(first.slice(0, -2));
    }
    if (first.endsWith('ing')) {
      candidateFirsts.push(first.slice(0, -3), first.slice(0, -3) + 'e');
      if (first.length > 4 && first[first.length - 4] === first[first.length - 5]) candidateFirsts.push(first.slice(0, -4));
    }

    for (const cf of candidateFirsts) {
      const testMulti = cf + ' ' + rest;
      if (wordLookupMap.has(testMulti)) return wordLookupMap.get(testMulti);
    }
  }

  // 2. Common stems for single words
  if (clean.endsWith('s')) {
    const s1 = clean.slice(0, -1);
    if (wordLookupMap.has(s1)) return wordLookupMap.get(s1);
    if (clean.endsWith('es')) {
      const s2 = clean.slice(0, -2);
      if (wordLookupMap.has(s2)) return wordLookupMap.get(s2);
    }
    if (clean.endsWith('ies')) {
      const s3 = clean.slice(0, -3) + 'y';
      if (wordLookupMap.has(s3)) return wordLookupMap.get(s3);
    }
  }

  if (clean.endsWith('ed')) {
    const e1 = clean.slice(0, -2);
    if (wordLookupMap.has(e1)) return wordLookupMap.get(e1);
    const e2 = clean.slice(0, -1);
    if (wordLookupMap.has(e2)) return wordLookupMap.get(e2);
    if (clean.endsWith('ied')) {
      const e3 = clean.slice(0, -3) + 'y';
      if (wordLookupMap.has(e3)) return wordLookupMap.get(e3);
    }
    if (e1.length > 2 && e1[e1.length - 1] === e1[e1.length - 2]) {
      const e4 = e1.slice(0, -1);
      if (wordLookupMap.has(e4)) return wordLookupMap.get(e4);
    }
  }

  if (clean.endsWith('ing')) {
    const i1 = clean.slice(0, -3);
    if (wordLookupMap.has(i1)) return wordLookupMap.get(i1);
    const i2 = i1 + 'e';
    if (wordLookupMap.has(i2)) return wordLookupMap.get(i2);
    if (i1.length > 2 && i1[i1.length - 1] === i1[i1.length - 2]) {
      const i3 = i1.slice(0, -1);
      if (wordLookupMap.has(i3)) return wordLookupMap.get(i3);
    }
  }

  if (clean.endsWith('ly')) {
    const l1 = clean.slice(0, -2);
    if (wordLookupMap.has(l1)) return wordLookupMap.get(l1);
  }

  // Basic function words
  const basicWords = {
    'the': 'belirteç (o / bilinen)', 'is': 'olmak (şu an)', 'are': 'olmak (çoğul)', 'was': 'olmak (geçmiş)',
    'were': 'olmak (geçmiş çoğul)', 'be': 'olmak', 'been': 'olmuş', 'being': 'oluş / olma',
    'have': 'sahip olmak', 'has': 'sahip olmak', 'had': 'sahip oldu', 'do': 'yapmak', 'does': 'yapar', 'did': 'yaptı',
    'in': 'içinde', 'on': 'üzerinde', 'at': '-de / -da', 'to': '-e / -a doğru', 'for': 'için', 'from': '-den / -dan',
    'by': 'tarafından / ile', 'with': 'ile / birlikte', 'about': 'hakkında', 'as': 'olarak / gibi',
    'into': 'içine', 'like': 'gibi', 'through': 'aracılığıyla / içinden', 'after': 'sonra', 'over': 'üzerinde',
    'between': 'arasında', 'out': 'dışarı', 'against': 'karşı', 'during': 'boyunca / esnasında',
    'without': 'olmadan', 'before': 'önce', 'under': 'altında', 'around': 'etrafında', 'among': 'arasında',
    'she': 'o (kadın)', 'he': 'o (erkek)', 'it': 'o (nesne)', 'they': 'onlar', 'we': 'biz', 'you': 'sen / siz', 'i': 'ben',
    'her': 'onun / ona', 'his': 'onun', 'their': 'onların', 'our': 'bizim', 'your': 'senin / sizin', 'my': 'benim',
    'this': 'bu', 'that': 'şu / o', 'these': 'bunlar', 'those': 'şunlar',
    'and': 've', 'or': 'veya', 'but': 'ama / fakat', 'so': 'bu yüzden', 'if': 'eğer', 'because': 'çünkü'
  };

  if (basicWords[clean]) {
    return { w: clean, tr: basicWords[clean], pos: 'dilbilgisi', lvl: 'A1', ipa: '' };
  }

  return null;
}

function speakInspectorWord() {
  if (curWordForAudio) speakText(curWordForAudio);
}

function closeWordInspector() {
  const el = document.getElementById('clozeWordInspector');
  if (el) el.classList.add('hidden');
}

function handleSentenceWordClick(e, word) {
  if (e) e.stopPropagation();
  curWordForAudio = word;
  const data = lookupWord(word);
  const inspector = document.getElementById('clozeWordInspector');
  if (!inspector) return;

  document.getElementById('inspectorWord').innerText = word;
  document.getElementById('inspectorIpa').innerText = data && data.ipa ? data.ipa : '';
  document.getElementById('inspectorPos').innerText = data && data.pos ? data.pos : 'kelime';
  document.getElementById('inspectorMeaning').innerText = data ? (data.tr + (data.syn ? ' • [Eş: ' + data.syn + ']' : '')) : 'Kelime anlamı bulunamadı';
  inspector.classList.remove('hidden');
  speakText(word);
}

function handleBlankClick(e) {
  if (e) e.stopPropagation();
  // Kullanıcı bir şık seçmeden önce boşluğa tıklanınca cevap gösterilmez ve seslendirilmez
  if (!clozeAnswered) return;

  const q = clozeQuestions[clozeIndex];
  if (!q) return;
  const word = q.correctForm || q.cloze_word || q.targetWord;
  curWordForAudio = q.targetWord;
  const inspector = document.getElementById('clozeWordInspector');
  if (!inspector) return;

  document.getElementById('inspectorWord').innerText = word;
  document.getElementById('inspectorIpa').innerText = q.item && q.item.ipa ? q.item.ipa : '';
  document.getElementById('inspectorPos').innerText = q.pos || 'hedef kelime';
  document.getElementById('inspectorMeaning').innerText = q.tr + (q.item && q.item.syn ? ' • [Eş: ' + q.item.syn + ']' : '');
  inspector.classList.remove('hidden');
  speakText(word);
}

// ==================== 5. CLOZE TEST (SINAV TIPI BOSLUK DOLDURMA) ====================
    let clozeQuestions = [];
let clozeIndex = 0;
let clozeCorrect = 0;
let clozeWrong = 0;
let clozeAnswered = false;

function updateClozeCounters() {
  const c = document.getElementById('clozeCorrectCount');
  const w = document.getElementById('clozeWrongCount');
  if (c) c.innerText = clozeCorrect;
  if (w) w.innerText = clozeWrong;
}

function startClozeTest() {
  document.getElementById('clozeResultsCard').classList.add('hidden');
  document.getElementById('clozeQuestionBox').classList.remove('hidden');
  document.getElementById('clozeNextBtn').classList.add('hidden');
  document.getElementById('clozeHintBox').classList.add('hidden');
  closeWordInspector();

  clozeCorrect = 0;
  clozeWrong = 0;
  clozeIndex = 0;
  updateClozeCounters();

  const pool = getFilteredWords();
  const validPool = pool.filter(w => w.cloze_sent && w.cloze_sent.includes('___'));
  const finalPool = validPool.length >= 10 ? validPool : allWords.filter(w => w.cloze_sent && w.cloze_sent.includes('___'));
  const shuffled = [...finalPool].sort(() => Math.random() - 0.5);
  const qCount = Math.min(10, shuffled.length);
  document.getElementById('clozeTotalQ').innerText = qCount;

  clozeQuestions = shuffled.slice(0, qCount).map(correctItem => {
    const targetWord = correctItem.w; // Temel sözcük (örn: 'absorb', 'a couple')
    const correctForm = (correctItem.cloze_word || correctItem.w).trim(); // Cümlede gereken form (örn: 'absorbs', 'couple')

    const targetPrimaryPos = (correctItem.pos || '').split(',')[0].trim().toLowerCase();
    let candidates = pool.filter(x => {
      const w = x.w.toLowerCase();
      const cw = (x.cloze_word || x.w).toLowerCase();
      return w !== targetWord.toLowerCase() && cw !== correctForm.toLowerCase();
    });
    if (candidates.length < 3) {
      candidates = allWords.filter(x => {
        const w = x.w.toLowerCase();
        const cw = (x.cloze_word || x.w).toLowerCase();
        return w !== targetWord.toLowerCase() && cw !== correctForm.toLowerCase();
      });
    }

    // Akıllı Çeldirici (Confusable Twin + Same-POS Priority):
    const confTwins = [];
    if (correctItem.conf) {
      const twinMatches = correctItem.conf.split('≠').map(part => {
        const m = part.trim().match(/^([a-zA-Z\s/-]+?)\s*\(/);
        return m ? m[1].split('/')[0].trim().toLowerCase() : '';
      }).filter(tw => tw && tw !== targetWord.toLowerCase() && tw !== correctForm.toLowerCase());
      twinMatches.forEach(tw => {
        const foundTwin = allWords.find(x => x.w.toLowerCase() === tw);
        if (foundTwin) confTwins.push(foundTwin);
      });
    }

    const samePosCandidates = targetPrimaryPos
      ? shuffleArray(candidates.filter(x => (x.pos || '').toLowerCase().includes(targetPrimaryPos)))
      : [];
    const otherCandidates = shuffleArray(candidates.filter(x => !targetPrimaryPos || !(x.pos || '').toLowerCase().includes(targetPrimaryPos)));

    const optionSet = new Set([correctForm]);
    const shuffledCandidates = [...confTwins, ...samePosCandidates, ...otherCandidates];
    for (const cand of shuffledCandidates) {
      if (optionSet.size >= 4) break;
      const distractor = (cand.w.startsWith('a ') && cand.cloze_word ? cand.cloze_word : cand.w).trim();
      if (!optionSet.has(distractor) && distractor.toLowerCase() !== correctForm.toLowerCase()) {
        optionSet.add(distractor);
      }
    }
    const options = shuffleArray(Array.from(optionSet));

    return {
      item: correctItem,
      targetWord: targetWord, // Hafıza kaydı için temel kelime
      correctForm: correctForm, // Cümlede gereken ve seçeneklerdeki doğru form
      cloze_word: correctForm,
      sentence: correctItem.cloze_sent,
      tr: correctItem.tr,
      pos: correctItem.pos,
      lvl: correctItem.lvl,
      options: options
    };
  });

  renderClozeQuestion();
}

let clozeMode = 'mc'; // 'mc' | 'typein'
let clozeLetterHintIndex = 0;

function setClozeMode(mode) {
  clozeMode = mode;
  const btnMc = document.getElementById('clozeModeBtn-mc');
  const btnType = document.getElementById('clozeModeBtn-typein');
  const optionsGrid = document.getElementById('clozeOptionsGrid');
  const typeInBox = document.getElementById('clozeTypeInBox');

  if (btnMc && btnType) {
    if (mode === 'mc') {
      btnMc.className = 'px-2.5 py-1 rounded-md btn-primary-glow font-medium text-[11px] whitespace-nowrap shadow-sm';
      btnType.className = 'px-2.5 py-1 rounded-md text-[#687885] hover:text-[#142330] transition font-medium text-[11px] whitespace-nowrap';
      if (optionsGrid) optionsGrid.classList.remove('hidden');
      if (typeInBox) typeInBox.classList.add('hidden');
    } else {
      btnMc.className = 'px-2.5 py-1 rounded-md text-[#687885] hover:text-[#142330] transition font-medium text-[11px] whitespace-nowrap';
      btnType.className = 'px-2.5 py-1 rounded-md btn-primary-glow font-medium text-[11px] whitespace-nowrap shadow-sm';
      if (optionsGrid) optionsGrid.classList.add('hidden');
      if (typeInBox) typeInBox.classList.remove('hidden');
      const input = document.getElementById('clozeTypeInput');
      if (input) { input.value = ''; setTimeout(() => input.focus(), 50); }
    }
  }
}

function checkClozeTypeAnswer() {
  if (clozeAnswered) return;
  const input = document.getElementById('clozeTypeInput');
  if (!input) return;
  const userText = input.value.trim().toLowerCase();
  if (!userText) return;

  const q = clozeQuestions[clozeIndex];
  const expectedForm = (q.correctForm || q.cloze_word || q.targetWord).trim().toLowerCase();
  const isCorrect = userText === expectedForm;

  clozeAnswered = true;
  input.disabled = true;
  const fb = document.getElementById('clozeTypeFeedback');
  if (fb) fb.classList.remove('hidden');

  const blank = document.getElementById('clozeBlankSpan');

  if (isCorrect) {
    clozeCorrect++;
    triggerHaptic('success');
    if (fb) {
      fb.className = 'text-xs font-semibold text-[#1B6B4A]';
      fb.innerText = `Kusursuz! Doğru yazdınız: "${q.correctForm || q.cloze_word}"`;
    }
    if (blank) {
      blank.className = 'px-3 py-1 rounded-xl vx-ans-ok font-bold inline-block cursor-pointer';
      blank.innerText = q.correctForm || q.cloze_word;
    }
    recordWordStatus(q.targetWord, true);
    updateHeatStreak(true);
  } else {
    clozeWrong++;
    triggerHaptic('error');
    if (fb) {
      fb.className = 'text-xs font-semibold text-[#B03535]';
      fb.innerText = `Doğru cevap: "${q.correctForm || q.cloze_word}" (${q.tr})`;
    }
    if (blank) {
      blank.className = 'px-3 py-1 rounded-xl vx-ans-bad font-bold inline-block cursor-pointer';
      blank.innerText = q.correctForm || q.cloze_word;
    }
    recordWordStatus(q.targetWord, false);
    updateHeatStreak(false);

    // Auto add to Mistake Vault
    addMistakeToVault({
      type: 'cloze',
      word: q.targetWord,
      prompt: q.sentence,
      answer: q.correctForm || q.cloze_word,
      explanation: `Cümledeki boşluğa "${q.correctForm || q.cloze_word}" gelmelidir. (${q.tr})`
    });
  }

  updateClozeCounters();
  const nextBtn = document.getElementById('clozeNextBtn');
  if (nextBtn) nextBtn.classList.remove('hidden');
}

function giveClozeLetterHint() {
  const q = clozeQuestions[clozeIndex];
  if (!q) return;
  const expected = (q.correctForm || q.cloze_word || q.targetWord).trim();
  clozeLetterHintIndex++;
  const revealed = expected.slice(0, clozeLetterHintIndex);
  const remaining = expected.length - revealed.length;
  const hintStr = revealed + (remaining > 0 ? ' _'.repeat(remaining) : '');
  const lbl = document.getElementById('clozeTypeHintLabel');
  if (lbl) lbl.innerText = `İpucu: ${hintStr}`;
}

function renderClozeQuestion() {
  clozeAnswered = false;
  document.getElementById('clozeNextBtn').classList.add('hidden');
  document.getElementById('clozeHintBox').classList.add('hidden');
  document.getElementById('clozeHintBtn').classList.remove('hidden');
  closeWordInspector();

  // Reset Type-In box
  clozeLetterHintIndex = 0;
  const typeInput = document.getElementById('clozeTypeInput');
  const typeFb = document.getElementById('clozeTypeFeedback');
  const typeHint = document.getElementById('clozeTypeHintLabel');
  if (typeInput) {
    typeInput.value = '';
    typeInput.disabled = false;
    if (clozeMode === 'typein') setTimeout(() => typeInput.focus(), 60);
  }
  if (typeFb) typeFb.classList.add('hidden');
  if (typeHint) typeHint.innerText = '';

  const q = clozeQuestions[clozeIndex];
  if (!q) return;

  document.getElementById('clozeCurrentQ').innerText = clozeIndex + 1;
  document.getElementById('clozeLvlBadge').innerText = q.lvl || 'B2';
  document.getElementById('clozePosBadge').innerText = q.pos || 'vocabulary';
  document.getElementById('clozeHintMeaning').innerText = q.tr;

  // Make words in the sentence interactive
  const parts = q.sentence.split('___');
  const makeInteractive = (txt) => {
    return txt.replace(/([a-zA-Z0-9'-]+)/g, (match) => {
      const safeData = match.replace(/"/g, '&quot;');
      return `<span class="cursor-pointer hover:text-[#165B68] hover:bg-[#E5F0F2] px-1 py-0.5 rounded transition inline-block decoration-dashed underline-offset-4 hover:underline" onclick="handleSentenceWordClick(event, this.dataset.word)" data-word="${safeData}">${match}</span>`;
    });
  };

  const blankSpan = `<span id="clozeBlankSpan" class="px-3 py-1 rounded-xl bg-[#E5F0F2] border-2 border-dashed border-[#165B68] font-mono text-[#165B68] font-bold tracking-wider inline-block cursor-default select-none transition-all duration-300" onclick="handleBlankClick(event)" title="Cevaplamak için bir seçenek işaretleyin">_______</span>`;
  const maskedSent = makeInteractive(parts[0]) + blankSpan + makeInteractive(parts[1] || '');
  document.getElementById('clozeSentenceText').innerHTML = maskedSent;

  const letters = ['A', 'B', 'C', 'D'];
  const grid = document.getElementById('clozeOptionsGrid');
  grid.innerHTML = q.options.map((opt, idx) => `
    <button onclick="handleClozeAnswer(${idx})" 
            id="cloze-opt-${idx}"
            style="--opt-idx: ${idx};"
            class="cloze-opt-btn anim-opt-enter p-3.5 sm:p-4 rounded-2xl bg-white border border-[#DFDBD2] hover:border-[#BBD6DC] hover:bg-[#ECE9E1] text-[#142330] font-medium text-sm transition text-left flex items-start gap-3 active:scale-[0.98]">
      <span class="w-6 h-6 rounded-lg bg-[#ECE9E1] text-[#687885] flex items-center justify-center font-bold text-xs shrink-0 font-mono mt-0.5">${letters[idx]}</span>
      <div class="flex-1 min-w-0">
        <span class="text-sm font-bold text-[#142330] tracking-wide block">${opt}</span>
        <span id="cloze-opt-tr-${idx}" class="text-xs text-[#945610] font-medium hidden mt-0.5"></span>
      </div>
    </button>
  `).join('');
}

function toggleClozeHint() {
  const hintBox = document.getElementById('clozeHintBox');
  if (hintBox) hintBox.classList.toggle('hidden');
}

function handleClozeAnswer(optIdx) {
  if (clozeAnswered) {
    // If already answered, clicking an option acts as a word lookup & audio trigger
    const q = clozeQuestions[clozeIndex];
    if (q && q.options[optIdx]) {
      handleSentenceWordClick(null, q.options[optIdx]);
    }
    return;
  }

  clozeAnswered = true;
  const q = clozeQuestions[clozeIndex];
  const chosenWord = q.options[optIdx];
  const expectedForm = (q.correctForm || q.cloze_word || q.targetWord).trim();
  const isCorrect = chosenWord.trim().toLowerCase() === expectedForm.toLowerCase();

  const buttons = document.querySelectorAll('.cloze-opt-btn');
  buttons.forEach((b, idx) => {
    b.disabled = false; // keep clickable for looking up meaning!
    if (q.options[idx].trim().toLowerCase() === expectedForm.toLowerCase()) {
      b.className = 'cloze-opt-btn p-3.5 sm:p-4 rounded-xl border-2 font-medium text-sm text-left flex items-start gap-3 vx-ans-ok';
    }
  });

  // Reveal Turkish translations for all options
  q.options.forEach((optStr, idx) => {
    const trSpan = document.getElementById('cloze-opt-tr-' + idx);
    let optData = lookupWord(optStr);
    if (!optData && (optStr.trim().toLowerCase() === expectedForm.toLowerCase())) {
      optData = lookupWord(q.targetWord) || q.item;
    }
    if (trSpan) {
      trSpan.innerText = optData ? optData.tr : (optStr.trim().toLowerCase() === expectedForm.toLowerCase() ? q.tr : '');
      trSpan.classList.remove('hidden');
    }
  });

  const blank = document.getElementById('clozeBlankSpan');
  const displayAnswer = expectedForm;

  if (isCorrect) {
    clozeCorrect++;
    triggerHaptic('success');
    if (blank) {
      blank.className = 'px-3 py-1 rounded-xl vx-ans-ok font-bold inline-block cursor-pointer';
      blank.innerText = displayAnswer;
    }
    recordWordStatus(q.targetWord, true); // Temel sözcüğü kaydet ('absorb', 'a couple')
    updateHeatStreak(true);
  } else {
    clozeWrong++;
    triggerHaptic('error');
    const selectedBtn = document.getElementById('cloze-opt-' + optIdx);
    if (selectedBtn) {
      selectedBtn.className = 'cloze-opt-btn p-3.5 sm:p-4 rounded-xl border-2 font-medium text-sm text-left flex items-start gap-3 vx-ans-bad';
    }
    if (blank) {
      blank.className = 'px-3 py-1 rounded-xl vx-ans-ok font-bold inline-block cursor-pointer';
      blank.innerText = displayAnswer;
    }
    document.getElementById('clozeHintBox').classList.remove('hidden');
    recordWordStatus(q.targetWord, false); // Temel sözcüğü kaydet
    updateHeatStreak(false);
  }
  updateClozeCounters();

  const nextBtn = document.getElementById('clozeNextBtn');
  if (nextBtn) {
    nextBtn.classList.remove('hidden');
  }
}

function nextClozeQuestion() {
  closeWordInspector();
  if (clozeIndex < clozeQuestions.length - 1) {
    clozeIndex++;
    renderClozeQuestion();
  } else {
    document.getElementById('clozeQuestionBox').classList.add('hidden');
    document.getElementById('clozeNextBtn').classList.add('hidden');
    document.getElementById('clozeResultsCard').classList.remove('hidden');
    document.getElementById('clozeFinalCorrect').innerText = clozeCorrect;
    document.getElementById('clozeFinalWrong').innerText = clozeWrong;
    if (clozeCorrect >= 7) triggerConfetti();
  }
}

    // ==================== 2. QUIZ MODULE ====================
let quizSource = 'all';
let quizQuestions = [];
let quizIndex = 0;
let quizCorrect = 0;
let quizWrong = 0;
let quizAnswered = false;

function updateQuizCounters() {
  const c = document.getElementById('quizCorrectCount');
  const w = document.getElementById('quizWrongCount');
  if (c) c.innerText = quizCorrect;
  if (w) w.innerText = quizWrong;
}

function setQuizSource(src) {
  quizSource = src;
  const allBtn = document.getElementById('quizSrc-all');
  const learnBtn = document.getElementById('quizSrc-learn');
  if (allBtn) allBtn.className = src === 'all' ? 'flex-1 py-1.5 px-3 rounded-lg font-medium bg-[#165B68] text-white border border-[#165B68] transition' : 'flex-1 py-1.5 px-3 rounded-lg font-medium text-[#687885] hover:bg-[#F7F6F2] transition';
  if (learnBtn) learnBtn.className = src === 'learn' ? 'flex-1 py-1.5 px-3 rounded-lg font-medium bg-[#165B68] text-white border border-[#165B68] transition' : 'flex-1 py-1.5 px-3 rounded-lg font-medium text-[#9E3F2E] hover:bg-[#F7F6F2] transition';
  startQuiz();
}

function startQuiz() {
  document.getElementById('quizResultsCard').classList.add('hidden');
  document.getElementById('quizQuestionBox').classList.remove('hidden');
  document.getElementById('quizOptionsGrid').classList.remove('hidden');
  document.getElementById('quizNextBtn').classList.add('hidden');

  quizCorrect = 0;
  quizWrong = 0;
  quizIndex = 0;
  updateQuizCounters();

  const levelPool = getFilteredWords();
  let pool = levelPool;
  if (quizSource === 'learn') {
    pool = levelPool.filter(w => learnSet.has(w.w));
    if (pool.length < 4) {
      showFloatingToast('ℹ Tekrar listenizde en az 4 kelime olmalı. Genel test başlatıldı.');
      setQuizSource('all');
      return;
    }
  }

  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  const questionCount = Math.min(10, shuffled.length);
  document.getElementById('quizTotalQ').innerText = questionCount;

  quizQuestions = shuffled.slice(0, questionCount).map(correctItem => {
    const targetPrimaryPos = (correctItem.pos || '').split(',')[0].trim().toLowerCase();
    const correctTr = correctItem.tr.trim();
    const correctTrClean = correctTr.toLowerCase().replace(/[.,;()]/g, ' ');
    const correctTrTokens = new Set(correctTrClean.split(/\s+/).filter(t => t.length > 2));

    let wrongItems = levelPool.filter(x => x.w.toLowerCase() !== correctItem.w.toLowerCase());
    if (wrongItems.length < 3) {
      wrongItems = allWords.filter(x => x.w.toLowerCase() !== correctItem.w.toLowerCase());
    }

    // Akıllı Çeldirici (Confusable Twin): Sık karıştırılan nüans ikizi varsa şıklara al
    const confTwins = [];
    if (correctItem.conf) {
      const twinMatches = correctItem.conf.split('≠').map(part => {
        const m = part.trim().match(/^([a-zA-Z\s/-]+?)\s*\(/);
        return m ? m[1].split('/')[0].trim().toLowerCase() : '';
      }).filter(tw => tw && tw !== correctItem.w.toLowerCase());
      twinMatches.forEach(tw => {
        const foundTwin = allWords.find(x => x.w.toLowerCase() === tw);
        if (foundTwin) confTwins.push(foundTwin);
      });
    }

    // 2 Cevap / Eşanlamlılık Engelleyici Filtre:
    // Çeldiricinin Türkçe anlamı doğru cevabın temel kelimeleriyle birebir aynı veya eşanlamlı olmamalıdır!
    const isNotAmbiguousDistractor = (cand) => {
      const candTr = cand.tr.trim();
      if (candTr.toLowerCase() === correctTr.toLowerCase()) return false;
      const candTrClean = candTr.toLowerCase().replace(/[.,;()]/g, ' ');
      const candTokens = candTrClean.split(/\s+/).filter(t => t.length > 2);
      // Eğer 2'den fazla ortak kök kelime içeriyorsa çeldirici 2 cevaplı şüphe yaratabilir, ele
      let shared = 0;
      for (const token of candTokens) {
        if (correctTrTokens.has(token)) shared++;
      }
      if (shared >= 2 && candTokens.length <= 3) return false;
      return true;
    };

    const filteredWrong = wrongItems.filter(isNotAmbiguousDistractor);
    const samePosWrong = targetPrimaryPos
      ? shuffleArray(filteredWrong.filter(x => (x.pos || '').toLowerCase().includes(targetPrimaryPos)))
      : [];
    const otherWrong = shuffleArray(filteredWrong.filter(x => !targetPrimaryPos || !(x.pos || '').toLowerCase().includes(targetPrimaryPos)));

    const optionSet = new Set([correctTr]);
    const wrongCandidates = [...confTwins.filter(isNotAmbiguousDistractor), ...samePosWrong, ...otherWrong];
    for (const cand of wrongCandidates) {
      if (optionSet.size >= 4) break;
      const trText = cand.tr.trim();
      if (!optionSet.has(trText)) {
        optionSet.add(trText);
      }
    }
    if (optionSet.size < 4) {
      const allBackup = shuffleArray(allWords.filter(x => x.w.toLowerCase() !== correctItem.w.toLowerCase() && isNotAmbiguousDistractor(x)));
      for (const cand of allBackup) {
        if (optionSet.size >= 4) break;
        const trText = cand.tr.trim();
        if (!optionSet.has(trText)) {
          optionSet.add(trText);
        }
      }
    }
    const options = shuffleArray(Array.from(optionSet));
    return {
      word: correctItem.w,
      ipa: correctItem.ipa,
      lvl: correctItem.lvl,
      answer: correctItem.tr,
      options: options
    };
  });

  renderQuizQuestion();
}

function renderQuizQuestion() {
  quizAnswered = false;
  document.getElementById('quizNextBtn').classList.add('hidden');
  const q = quizQuestions[quizIndex];
  if (!q) return;

  document.getElementById('quizCurrentQ').innerText = quizIndex + 1;
  document.getElementById('quizWord').innerText = q.word;
  document.getElementById('quizIpa').innerText = q.ipa || '';
  document.getElementById('quizLvlBadge').innerText = q.lvl || 'B1';

  const letters = ['A', 'B', 'C', 'D'];
  const grid = document.getElementById('quizOptionsGrid');
  grid.innerHTML = q.options.map((opt, idx) => `
    <button onclick="handleQuizAnswer(${idx})" 
            id="quiz-opt-${idx}"
            style="--opt-idx: ${idx};"
            class="quiz-opt-btn anim-opt-enter p-3.5 sm:p-4 rounded-2xl bg-white border border-[#DFDBD2] hover:border-[#BBD6DC] hover:bg-[#ECE9E1] text-[#142330] font-medium text-sm transition text-left flex items-center gap-3 active:scale-[0.98]">
      <span class="w-6 h-6 rounded-lg bg-[#ECE9E1] text-[#687885] flex items-center justify-center font-bold text-xs shrink-0 font-mono">${letters[idx]}</span>
      <span class="text-sm font-bold text-[#142330] tracking-wide">${opt}</span>
    </button>
  `).join('');
}

function speakQuizWord() {
  if (quizQuestions && quizQuestions[quizIndex] && quizQuestions[quizIndex].word) {
    speakText(quizQuestions[quizIndex].word);
  }
}

function speakClozeSentence() {
  const q = clozeQuestions && clozeQuestions[clozeIndex];
  if (!q) return;
  const textToSpeak = (clozeAnswered && (q.correctForm || q.cloze_word))
    ? (q.sentence ? q.sentence.replace('___', q.correctForm || q.cloze_word) : q.targetWord)
    : (q.sentence ? q.sentence.replace('___', 'blank') : q.targetWord);
  speakText(textToSpeak, 0.88);
}

function handleQuizAnswer(optIdx) {
  if (quizAnswered) return;
  quizAnswered = true;
  const q = quizQuestions[quizIndex];
  const chosen = q.options[optIdx];
  const isCorrect = chosen === q.answer;

  const buttons = document.querySelectorAll('.quiz-opt-btn');
  buttons.forEach((b, idx) => {
    b.disabled = true;
    if (q.options[idx].trim() === q.answer.trim()) {
      b.className = 'quiz-opt-btn p-3.5 sm:p-4 rounded-2xl border-2 font-bold text-sm text-left flex items-center gap-3 vx-ans-ok';
    }
  });

  if (isCorrect) {
    quizCorrect++;
    recordWordStatus(q.word, true);
    updateHeatStreak(true);
    triggerHaptic('success');
  } else {
    quizWrong++;
    const btn = document.getElementById('quiz-opt-' + optIdx);
    if (btn) {
      btn.className = 'quiz-opt-btn p-3.5 sm:p-4 rounded-2xl border-2 font-bold text-sm text-left flex items-center gap-3 vx-ans-bad';
    }
    triggerHaptic('error');
    recordWordStatus(q.word, false);
    updateHeatStreak(false);
    addMistakeToVault({
      type: 'quiz',
      word: q.word,
      prompt: `"${q.word}" kelimesinin Türkçe karşılığı nedir?`,
      options: q.options,
      answer: q.answer,
      explanation: `Doğru cevap: "${q.answer}"`
    });
  }
  updateQuizCounters();

  document.getElementById('quizNextBtn').classList.remove('hidden');
}

function nextQuizQuestion() {
  if (quizIndex < quizQuestions.length - 1) {
    quizIndex++;
    renderQuizQuestion();
  } else {
    document.getElementById('quizQuestionBox').classList.add('hidden');
    document.getElementById('quizOptionsGrid').classList.add('hidden');
    document.getElementById('quizNextBtn').classList.add('hidden');
    document.getElementById('quizResultsCard').classList.remove('hidden');
    document.getElementById('quizFinalCorrect').innerText = quizCorrect;
    document.getElementById('quizFinalWrong').innerText = quizWrong;
    if (quizCorrect >= 7) triggerConfetti();
  }
}

// ==================== 3. MATCH GAME (CLASSIC & SYNONYM MODE) ====================
let matchCards = [];
let matchSelected = null;
let matchRemaining = 6;
let matchStartTime = null;
let matchInterval = null;
let matchGameMode = 'classic'; // 'classic' | 'synonym'
let isMatchLocked = false;

function setMatchMode(mode) {
  matchGameMode = mode;
  const btnC = document.getElementById('matchModeBtn-classic');
  const btnS = document.getElementById('matchModeBtn-synonym');
  if (btnC && btnS) {
    if (mode === 'classic') {
      btnC.className = 'px-3 py-1.5 rounded-xl btn-primary-glow font-medium text-xs whitespace-nowrap shadow-sm';
      btnS.className = 'px-3 py-1.5 rounded-xl text-[#687885] hover:text-[#142330] transition font-medium text-xs whitespace-nowrap';
    } else {
      btnC.className = 'px-3 py-1.5 rounded-xl text-[#687885] hover:text-[#142330] transition font-medium text-xs whitespace-nowrap';
      btnS.className = 'px-3 py-1.5 rounded-xl btn-primary-glow font-medium text-xs whitespace-nowrap shadow-sm';
    }
  }
  startMatchGame();
}

function startMatchGame() {
  clearInterval(matchInterval);
  document.getElementById('matchVictory').classList.add('hidden');
  document.getElementById('matchGrid').classList.remove('hidden');

  matchRemaining = 6;
  document.getElementById('matchRemaining').innerText = matchRemaining;
  document.getElementById('matchTimer').innerText = '0.0s';
  matchSelected = null;
  isMatchLocked = false;

  const pool = getFilteredWords();
  matchCards = [];

  if (matchGameMode === 'synonym') {
    // Synonym Match Mode (EN <-> EN Synonym)
    const synPool = pool.filter(w => w.syn && w.syn.trim().length > 2);
    const sourcePool = synPool.length >= 6 ? synPool : allWords.filter(w => w.syn && w.syn.trim().length > 2);
    const selected = [...sourcePool].sort(() => Math.random() - 0.5).slice(0, 6);

    selected.forEach((item, idx) => {
      const firstSyn = item.syn.split(/[,;]/)[0].trim();
      matchCards.push({ id: idx, text: item.w, type: 'en', pairId: idx, rawWord: item.w });
      matchCards.push({ id: idx, text: firstSyn, type: 'syn', pairId: idx, rawWord: item.w });
    });
  } else {
    // Classic Match Mode (EN <-> TR)
    let sourcePool = [...pool];
    if (learnSet.size >= 6) {
      const missed = pool.filter(w => learnSet.has(w.w));
      if (missed.length >= 6) sourcePool = missed;
    }
    const selected = sourcePool.sort(() => Math.random() - 0.5).slice(0, 6);
    selected.forEach((item, idx) => {
      matchCards.push({ id: idx, text: item.w, type: 'en', pairId: idx, rawWord: item.w });
      matchCards.push({ id: idx, text: item.tr, type: 'tr', pairId: idx, rawWord: item.w });
    });
  }

  matchCards.sort(() => Math.random() - 0.5);

  const grid = document.getElementById('matchGrid');
  grid.innerHTML = matchCards.map((card, idx) => `
    <button id="mc-${idx}" onclick="handleMatchClick(${idx})" 
            class="match-card h-24 sm:h-26 rounded-2xl bg-white border border-[#DFDBD2] hover:border-[#BBD6DC] text-[#142330] font-medium text-xs sm:text-sm p-3 flex items-center justify-center text-center transition shadow-sm select-none active:scale-95">
      ${escapeHtmlAttr(card.text)}
    </button>
  `).join('');

  matchStartTime = Date.now();
  matchInterval = setInterval(() => {
    const elapsed = ((Date.now() - matchStartTime) / 1000).toFixed(1);
    document.getElementById('matchTimer').innerText = elapsed + 's';
  }, 100);
}

function handleMatchClick(idx) {
  if (isMatchLocked) return;
  const card = matchCards[idx];
  const btn = document.getElementById('mc-' + idx);
  if (!btn || btn.classList.contains('opacity-0') || btn.disabled) return;

  if (!matchSelected) {
    matchSelected = { idx, card };
    btn.classList.add('border-[#165B68]', 'bg-[#EEF2F6]');
    if (card.type === 'en') speakText(card.text);
  } else {
    if (matchSelected.idx === idx) return;

    const prev = matchSelected;
    const prevBtn = document.getElementById('mc-' + prev.idx);
    matchSelected = null;

    if (prev.card.pairId === card.pairId && prev.card.type !== card.type) {
      btn.className = 'match-card h-24 sm:h-26 rounded-2xl bg-[#EAF5F0] border-2 border-[#1B6B4A] text-[#142330] font-bold text-xs sm:text-sm p-3 flex items-center justify-center text-center shadow-sm anim-correct-pop';
      prevBtn.className = 'match-card h-24 sm:h-26 rounded-2xl bg-[#EAF5F0] border-2 border-[#1B6B4A] text-[#142330] font-bold text-xs sm:text-sm p-3 flex items-center justify-center text-center shadow-sm anim-correct-pop';

      recordWordStatus(card.rawWord, true);
      updateHeatStreak(true);
      triggerHaptic('success'); // Heat up on match success!

      setTimeout(() => {
        btn.classList.add('anim-match-vanish');
        prevBtn.classList.add('anim-match-vanish');
        setTimeout(() => {
          btn.classList.add('opacity-0', 'pointer-events-none');
          prevBtn.classList.add('opacity-0', 'pointer-events-none');
        }, 300);
        matchRemaining--;
        document.getElementById('matchRemaining').innerText = matchRemaining;

        if (matchRemaining === 0) {
          clearInterval(matchInterval);
          document.getElementById('matchGrid').classList.add('hidden');
          document.getElementById('matchVictory').classList.remove('hidden');
          document.getElementById('matchVictory').classList.add('modal-spring-box');
          triggerConfetti();
        }
      }, 320);

    } else {
      isMatchLocked = true;
      btn.className = 'match-card h-24 sm:h-26 rounded-2xl bg-[#E5F0F2] border-2 border-[#165B68] text-[#142330] font-bold text-xs sm:text-sm p-3 flex items-center justify-center text-center shadow-sm anim-shake';
      prevBtn.className = 'match-card h-24 sm:h-26 rounded-2xl bg-[#E5F0F2] border-2 border-[#165B68] text-[#142330] font-bold text-xs sm:text-sm p-3 flex items-center justify-center text-center shadow-sm anim-shake';
      updateHeatStreak(false); // Cool down on mismatch
      triggerHaptic('error');

      setTimeout(() => {
        btn.className = 'match-card h-24 sm:h-26 rounded-2xl bg-white border border-[#DFDBD2] hover:border-[#BBD6DC] text-[#142330] font-medium text-xs sm:text-sm p-3 flex items-center justify-center text-center transition shadow-sm';
        prevBtn.className = 'match-card h-24 sm:h-26 rounded-2xl bg-white border border-[#DFDBD2] hover:border-[#BBD6DC] text-[#142330] font-medium text-xs sm:text-sm p-3 flex items-center justify-center text-center transition shadow-sm';
        isMatchLocked = false;
      }, 450);
    }
  }
}

// ==================== 4. DICTIONARY MODULE ====================
let dictSearch = '';
let dictLimit = 120;
let dictMemoryFilter = 'all';

function setDictFilter(type) {
  dictMemoryFilter = type;
  ['all', 'learn', 'known'].forEach(t => {
    const el = document.getElementById('dictFilter-' + t);
    if (!el) return;
    el.className = t === type 
      ? 'flex-1 sm:flex-initial px-3 py-1.5 rounded-xl font-bold bg-[#165B68] text-white border border-[#165B68] shadow-sm transition' 
      : 'flex-1 sm:flex-initial px-3 py-1.5 rounded-xl font-medium text-[#687885] hover:text-[#142330] hover:bg-[#F7F6F2] transition';
  });
  renderDict();
}

function highlightSearchTerm(text, q) {
  if (!q || !text) return escapeHtmlAttr(text || '');
  const escapedQ = q.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
  const escapedText = escapeHtmlAttr(text);
  return escapedText.replace(new RegExp('(' + escapedQ + ')', 'gi'), '<mark class="bg-[#FDF4E7] text-[#945610] px-0.5 rounded font-bold border border-amber-400/30">$1</mark>');
}

function addComprehensiveWordToDeck(word, pos, tr) {
  if (!word) return;
  const cleanWord = word.trim();
  let customList = [];
  try {
    customList = JSON.parse(localStorage.getItem(STORAGE_CUSTOM_WORDS_KEY) || '[]');
  } catch(e) { customList = []; }

  const existingIdx = customList.findIndex(item => item.w.toLowerCase() === cleanWord.toLowerCase());
  const newObj = {
    w: cleanWord,
    pos: pos || 'sözlük',
    lvl: 'B1',
    isAwl: false,
    awlSub: 0,
    tr: tr || '',
    ex: `Example sentence for ${cleanWord}.`,
    isCustom: true
  };
  if (existingIdx >= 0) {
    customList[existingIdx] = newObj;
  } else {
    customList.unshift(newObj);
  }
  try {
    localStorage.setItem(STORAGE_CUSTOM_WORDS_KEY, JSON.stringify(customList));
  } catch(err) {
    console.error("Storage error:", err);
  }
  loadCustomWords();
  learnSet.add(cleanWord);
  saveMemory();
  renderDict();
  showFloatingToast(`"${cleanWord}" başarıyla kişisel çalışma kartlarınıza eklendi!`);
}

function renderDict() {
  const grid = document.getElementById('dictGrid');
  const q = dictSearch.toLowerCase().trim();
  const qAlt = q ? (q.includes('ze') ? q.replace(/ze/g, 'se') : (q.includes('se') ? q.replace(/se/g, 'ze') : (q.includes('or') ? q.replace(/or/g, 'our') : q))) : '';
  const qMatches = (val) => {
    if (!val) return false;
    const v = val.toLowerCase();
    return v.includes(q) || (qAlt && qAlt !== q && v.includes(qAlt));
  };
  // Arama terimi girildiğinde seviye kısıtı olmaksızın tüm kelimeler ve arka plan çeviri kütüphanesinde aranır!
  const basePool = q ? allWords : getFilteredWords();
  
  let filtered = basePool.filter(item => {
    const matchesSearch = !q || qMatches(item.w) || qMatches(item.tr) || qMatches(item.ipa) || qMatches(item.syn) || qMatches(item.conf);
    let matchesMem = true;
    if (dictMemoryFilter === 'learn') matchesMem = learnSet.has(item.w);
    if (dictMemoryFilter === 'known') matchesMem = knownSet.has(item.w);
    return matchesSearch && matchesMem;
  });

  // Arka Plan Kapsamlı Çeviri Kütüphanesini de Arama Sonuçlarına Dahil Et
  if (q && typeof COMPREHENSIVE_DICT !== 'undefined') {
    const compMatches = [];
    const seenWords = new Set(filtered.map(x => x.w.toLowerCase()));
    for (const [w, rawVal] of Object.entries(COMPREHENSIVE_DICT)) {
      if (seenWords.has(w.toLowerCase())) continue;
      const parts = rawVal.split('|');
      const pos = parts[0] || 'sözlük';
      const tr = parts[1] || rawVal;
      if (qMatches(w) || qMatches(tr)) {
        compMatches.push({
          w: w,
          pos: pos,
          lvl: 'SÖZLÜK',
          tr: tr,
          ex: `"${w}" kelimesi geniş çeviri kütüphanemizde mevcuttur.`,
          ipa: '',
          isComprehensive: true
        });
        if (compMatches.length >= 100) break;
      }
    }
    // Akıllı Sıralama: Tam eşleşenler en başa, sonra kelime başlangıçları
    filtered = filtered.concat(compMatches).sort((a, b) => {
      const aExact = a.w.toLowerCase() === q || (qAlt && a.w.toLowerCase() === qAlt);
      const bExact = b.w.toLowerCase() === q || (qAlt && b.w.toLowerCase() === qAlt);
      if (aExact && !bExact) return -1;
      if (!aExact && bExact) return 1;

      const aStarts = a.w.toLowerCase().startsWith(q);
      const bStarts = b.w.toLowerCase().startsWith(q);
      if (aStarts && !bStarts) return -1;
      if (!aStarts && bStarts) return 1;

      // Ana müfredat kelimeleri önce gelsin
      if (!a.isComprehensive && b.isComprehensive) return -1;
      if (a.isComprehensive && !b.isComprehensive) return 1;

      return a.w.localeCompare(b.w);
    });
  }

  const countMsg = q 
    ? `Toplam <strong>${filtered.length.toLocaleString('tr-TR')}</strong> sonuç bulundu (Oxford & Çeviri Kütüphanesi)`
    : `Toplam <strong>${filtered.length.toLocaleString('tr-TR')}</strong> kelime listeleniyor`;
  document.getElementById('dictResultCount').innerHTML = countMsg;

  const visible = filtered.slice(0, dictLimit);
  const loadBtn = document.getElementById('dictLoadMoreBtn');
  if (filtered.length > dictLimit) {
    loadBtn.classList.remove('hidden');
  } else {
    loadBtn.classList.add('hidden');
  }

  if (visible.length === 0) {
    grid.innerHTML = `<div class="col-span-full vx-empty bg-[#F7F6F2] rounded-2xl"><span class="vx-ic vx-ic-search" aria-hidden="true"></span><p class="vx-empty__title">Bu filtrede kelime yok</p><p class="vx-empty__text">Seviye seçimini ya da aradığın kelimeyi değiştirmeyi dene.</p>${dictSearch ? '<button type="button" onclick="clearDictSearch()" class="vx-btn vx-btn-secondary">Aramayı temizle</button>' : ''}</div>`;
    return;
  }

  grid.innerHTML = visible.map(item => {
    const isK = knownSet.has(item.w);
    const isL = learnSet.has(item.w);
    let statusBadge = '';
    if (isK) statusBadge = '<span class="text-[10px] px-2 py-0.5 rounded-full bg-[#EAF5F0] text-[#1B6B4A] border border-[#B5DEC9] font-medium">Öğrenildi</span>';
    if (isL) statusBadge = '<span class="text-[10px] px-2 py-0.5 rounded-full bg-[#FAEEEC] text-[#B03535] border border-[#E8C2B9] font-medium">Tekrar</span>';

    let lvlColor = 'bg-[#ECE9E1] text-[#465866]';
    if (item.lvl === 'A1') lvlColor = 'bg-[#EAF5F0] text-[#1B6B4A] border border-[#B5DEC9]';
    if (item.lvl === 'A2') lvlColor = 'bg-[#E5F0F2] text-[#165B68] border border-[#BBD6DC]';
    if (item.lvl === 'B1') lvlColor = 'bg-[#EEF0FA] text-[#4B3F72] border border-[#D1D5EB]';
    if (item.lvl === 'B2') lvlColor = 'bg-[#FDF4E7] text-[#945610] border border-[#EDD0A5]';
    if (item.lvl === 'C1') lvlColor = 'bg-[#FAEEEC] text-[#9E3F2E] border border-[#E8C2B9]';

    const awlBadge = item.isAwl ? `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#FAEEEC] text-[#9E3F2E] border border-[#E8C2B9] font-mono">AWL</span>` : '';
    const customBadge = item.isCustom ? `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#FDF4E7] text-[#945610] border border-[#EDD0A5] font-mono"><span class="vx-ic vx-ic-star" aria-hidden="true"></span> Özel</span>` : '';
    const compBadge = item.isComprehensive ? `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#E5F0F2] text-[#165B68] border border-[#BBD6DC] font-mono">Çeviri</span>` : '';
    const deleteBtn = item.isCustom ? `
      <button onclick="deleteCustomWord(this.dataset.word)" data-word="${item.w.replace(/"/g, '&quot;')}" title="Özel Kelimeyi Sil" class="text-[#B03535] hover:text-[#9E3F2E] transition p-1 rounded hover:bg-[#0F4550]/10">
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
      </button>
    ` : '';
    const isAlreadySaved = item.isComprehensive && allWords.some(x => x.isCustom && x.w.toLowerCase() === item.w.toLowerCase());
    const compAddBtn = item.isComprehensive ? `
      <button onclick="addComprehensiveWordToDeck(this.dataset.word, this.dataset.pos, this.dataset.tr)" 
              data-word="${item.w.replace(/"/g, '&quot;')}" data-pos="${item.pos.replace(/"/g, '&quot;')}" data-tr="${item.tr.replace(/"/g, '&quot;')}"
              title="${isAlreadySaved ? 'Kelimelerinizde kayıtlı' : 'Bu kelimeyi kişisel çalışma kartlarınıza ekleyin'}"
              class="text-[11px] px-2 py-0.5 rounded-lg ${isAlreadySaved ? 'bg-[#EAF5F0] text-[#1B6B4A] border border-[#B5DEC9]' : 'bg-[#E5F0F2] text-[#165B68] hover:bg-[#d6e8eb] border border-[#BBD6DC]'} transition flex items-center gap-1 font-medium shadow-sm ml-auto">
        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="${isAlreadySaved ? 'M5 13l4 4L19 7' : 'M12 4v16m8-8H4'}"></path></svg>
        <span>${isAlreadySaved ? 'Kartlarımda' : 'Kelimelerime Ekle'}</span>
      </button>
    ` : '';

    return `
      <div class="word-card bg-white border border-[#DFDBD2] rounded-2xl p-4 hover:border-[#C5BFB3] transition shadow-sm">
        <div class="flex items-start justify-between gap-2">
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="word-title text-base font-bold text-[#142330] tracking-wide">${highlightSearchTerm(item.w, q)}</span>
            <span class="text-[10px] font-bold px-2 py-0.5 rounded-lg font-mono border ${lvlColor}">${item.lvl || 'B1'}</span>
            ${awlBadge}
            ${customBadge}
            ${compBadge}
            ${item.ipa ? `<span class="ipa-badge text-xs font-mono px-2 py-0.5 rounded bg-[#ECE9E1] text-[#165B68] border border-[#BBD6DC] font-medium">${item.ipa}</span>` : ''}
            ${statusBadge}
            <button onclick="speakText(this.dataset.word)" data-word="${item.w.replace(/"/g, '&quot;')}" class="text-[#687885] hover:text-[#B03535] transition p-1 rounded no-print">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"></path></svg>
            </button>
            ${deleteBtn}
            ${compAddBtn}
          </div>
          <span class="text-[11px] text-[#687885] font-mono italic shrink-0">${item.pos}</span>
        </div>
        <div class="word-tr mt-1.5 text-sm font-semibold text-[#1B6B4A]">${highlightSearchTerm(item.tr, q)}</div>
        ${item.ex ? `<div class="word-ex mt-2 pt-2 border-t border-[#ECE9E1] text-xs text-[#465866] font-light"><span class="text-[#687885] font-medium">Örnek:</span> "${highlightSearchTerm(item.ex, q)}"</div>` : ''}
        ${item.exTr ? `<div class="mt-0.5 text-[11px] text-[#687885] italic">${escapeHtmlAttr(item.exTr)}</div>` : ''}
        ${Array.isArray(item.senses) && item.senses.length ? `<details class="mt-2 rounded-lg bg-sky-500/[0.06] border border-[#BBD6DC] px-2.5 py-1.5"><summary class="cursor-pointer text-[11px] font-mono font-semibold text-[#165B68] select-none">Tüm anlamlar (${item.senses.length})</summary><div class="pt-2">${renderSensesHtml(item)}</div></details>` : ''}
        ${item.note ? `<div class="mt-2 p-2 rounded-lg bg-[#FDF4E7] border border-[#EDD0A5] text-[11px] text-[#142330] leading-snug"><span class="text-[#945610] font-bold">Not:</span> ${escapeHtmlAttr(item.note)}</div>` : ''}
        ${item.syn ? `<div class="mt-1.5 text-[11px] font-mono text-[#465866]"><span class="text-[#687885]">Eş Anlam:</span> ${highlightSearchTerm(item.syn, q)}</div>` : ''}
        ${item.colloc ? `<div class="mt-2 pt-1.5 border-t border-[#ECE9E1] flex flex-wrap items-center gap-1"><span class="text-[10px] font-mono text-[#687885] mr-0.5">Kalıp:</span>${formatCollocationPillsHtml(item.colloc)}</div>` : ''}
        ${item.fam && Object.keys(item.fam).length >= 2 ? `<div class="mt-1.5 flex flex-wrap items-center gap-1"><span class="text-[10px] font-mono text-[#687885] mr-0.5">Aile:</span>${formatWordFamilyPillsHtml(item.fam, item.w)}</div>` : ''}
        ${item.conf ? `<div class="mt-2 p-2 rounded-lg bg-[#FDF4E7] border border-[#EDD0A5] text-[11px] font-mono text-[#945610] leading-snug"><span class="text-[#945610] font-bold">Karıştırma:</span> ${escapeHtmlAttr(item.conf)}</div>` : ''}
      </div>
    `;
  }).join('');
}

function loadMoreDict() {
  dictLimit += 120;
  renderDict();
}

function clearDictSearch() {
  const inp = document.getElementById('searchInput');
  if (inp) {
    inp.value = '';
    dictSearch = '';
    dictLimit = 120;
    const btn = document.getElementById('searchClearBtn');
    if (btn) btn.classList.add('hidden');
    renderDict();
    inp.focus();
  }
}

let dictSearchTimer = null;
document.getElementById('searchInput').addEventListener('input', (e) => {
  dictSearch = e.target.value;
  dictLimit = 120;
  const btn = document.getElementById('searchClearBtn');
  if (btn) btn.classList.toggle('hidden', !dictSearch.trim());
  if (dictSearchTimer) clearTimeout(dictSearchTimer);
  dictSearchTimer = setTimeout(() => {
    renderDict();
  }, 90);
});

document.getElementById('searchInput').addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    e.target.blur();
  }
});

// ==================== MASTER UNIFIED KEYBOARD NAVIGATION ====================
window.addEventListener('keydown', (e) => {
  // Input, Textarea veya içerik düzenleme alanlarındayken kısayolları çalıştırma
  const activeEl = document.activeElement;
  const tag = activeEl ? activeEl.tagName : '';
  if (['INPUT', 'SELECT', 'TEXTAREA'].includes(tag) || (activeEl && activeEl.isContentEditable)) {
    return;
  }

  // Açık bir pencere (modal) varken arka plandaki kartlara/sorulara tuş gitmesin; Esc pencereyi kapatsın
  const openModal = Array.from(document.querySelectorAll('[id$="Modal"]'))
    .find(m => !m.classList.contains('hidden'));
  if (openModal) {
    if (e.key === 'Escape') {
      const closers = {
        modeSelectModal: () => toggleModeSelectModal(),
        mistakeVaultModal: () => toggleMistakeVaultModal(),
        themeModal: () => toggleThemeModal(),
        examScorecardModal: () => closeExamScorecardModal(),
        welcomeGuideModal: () => closeWelcomeGuideModal(),
        grammarPeekModal: () => closeGrammarPeek()
      };
      try {
        if (closers[openModal.id]) closers[openModal.id]();
        else { openModal.classList.add('hidden'); document.body.style.overflow = ''; }
      } catch (err) { openModal.classList.add('hidden'); document.body.style.overflow = ''; }
    }
    return;
  }

  // Tuşa basılı tutunca kartlar art arda işaretlenmesin
  if (e.repeat) return;

  // 0. GLOBAL HIZLI SÖZLÜK ARAMASI: '/' veya 'Cmd+K' / 'Ctrl+K'
  if (e.key === '/' || ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K'))) {
    e.preventDefault();
    openQuickDictSearch();
    return;
  }

  const isFcActive = !document.getElementById('view-flashcards').classList.contains('hidden');
  const isQuizActive = !document.getElementById('view-quiz').classList.contains('hidden');
  const isClozeActive = !document.getElementById('view-cloze').classList.contains('hidden');
  const isExamActive = !document.getElementById('view-exam').classList.contains('hidden');

  // 1. KELİME KARTLARI (FLASHCARDS) KISAYOLLARI
  if (isFcActive) {
    const isFcComplete = !document.getElementById('fcBatchCompleteBox').classList.contains('hidden');
    if (isFcComplete) {
      if (e.code === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        startNext20Batch();
      }
      return;
    }
    const isPlayVisible = !document.getElementById('fcPlayArea').classList.contains('hidden');
    if (!isPlayVisible) return;

    if (['1', 'Digit1', 'Numpad1', 'ArrowLeft', 'KeyA'].includes(e.code) || e.key === '1' || e.key === 'ArrowLeft') {
      handleCardAction(false); return;
    } else if (['2', 'Digit2', 'Numpad2', 'ArrowRight', 'KeyD'].includes(e.code) || e.key === '2' || e.key === 'ArrowRight') {
      handleCardAction(true); return;
    } else if (e.code === 'Space') {
      e.preventDefault();
      flipCard(); return;
    } else if (['KeyV', 'KeyS'].includes(e.code) || ['v', 'V', 's', 'S'].includes(e.key)) {
      speakCurrentCard(); return;
    } else if (e.code === 'KeyE' || e.key === 'e' || e.key === 'E') {
      speakCardExample(); return;
    } else if (e.code === 'KeyR' || e.key === 'r' || e.key === 'R') {
      reshuffleDeck(); return;
    } else if (e.key === 'p' || e.key === 'P') {
      toggleAutoPlay(); return;
    }
  }

  // 2. KELİME TESTİ (QUIZ) KISAYOLLARI
  if (isQuizActive) {
    if (['1', 'Digit1', 'Numpad1', 'KeyA'].includes(e.code) || ['1', 'a', 'A'].includes(e.key)) {
      handleQuizAnswer(0); return;
    } else if (['2', 'Digit2', 'Numpad2', 'KeyB'].includes(e.code) || ['2', 'b', 'B'].includes(e.key)) {
      handleQuizAnswer(1); return;
    } else if (['3', 'Digit3', 'Numpad3', 'KeyC'].includes(e.code) || ['3', 'c', 'C'].includes(e.key)) {
      handleQuizAnswer(2); return;
    } else if (['4', 'Digit4', 'Numpad4', 'KeyD'].includes(e.code) || ['4', 'd', 'D'].includes(e.key)) {
      handleQuizAnswer(3); return;
    } else if (['KeyV', 'KeyS'].includes(e.code) || ['v', 'V', 's', 'S'].includes(e.key)) {
      speakQuizWord(); return;
    } else if ((e.code === 'Space' || e.code === 'Enter') && typeof quizAnswered !== 'undefined' && quizAnswered && document.getElementById('quizResultsCard').classList.contains('hidden')) {
      e.preventDefault();
      nextQuizQuestion(); return;
    }
  }

  // 3. BOŞLUK DOLDURMA (CLOZE) KISAYOLLARI
  if (isClozeActive) {
    if (['1', 'Digit1', 'Numpad1', 'KeyA'].includes(e.code) || ['1', 'a', 'A'].includes(e.key)) {
      handleClozeAnswer(0); return;
    } else if (['2', 'Digit2', 'Numpad2', 'KeyB'].includes(e.code) || ['2', 'b', 'B'].includes(e.key)) {
      handleClozeAnswer(1); return;
    } else if (['3', 'Digit3', 'Numpad3', 'KeyC'].includes(e.code) || ['3', 'c', 'C'].includes(e.key)) {
      handleClozeAnswer(2); return;
    } else if (['4', 'Digit4', 'Numpad4', 'KeyD'].includes(e.code) || ['4', 'd', 'D'].includes(e.key)) {
      handleClozeAnswer(3); return;
    } else if (['KeyV', 'KeyE'].includes(e.code) || ['v', 'V', 'e', 'E'].includes(e.key)) {
      speakClozeSentence(); return;
    } else if ((e.code === 'Space' || e.code === 'Enter') && typeof clozeAnswered !== 'undefined' && clozeAnswered && document.getElementById('clozeResultsCard').classList.contains('hidden')) {
      e.preventDefault();
      nextClozeQuestion(); return;
    }
  }

  // 4. DENEME SINAVI (EXAM) KISAYOLLARI
  if (isExamActive) {
    const activeScreen = document.getElementById('examActiveScreen');
    if (activeScreen && !activeScreen.classList.contains('hidden')) {
      if (['1', 'Digit1', 'Numpad1', 'KeyA'].includes(e.code) || ['1', 'a', 'A'].includes(e.key)) {
        selectExamOption('A'); return;
      } else if (['2', 'Digit2', 'Numpad2', 'KeyB'].includes(e.code) || ['2', 'b', 'B'].includes(e.key)) {
        selectExamOption('B'); return;
      } else if (['3', 'Digit3', 'Numpad3', 'KeyC'].includes(e.code) || ['3', 'c', 'C'].includes(e.key)) {
        selectExamOption('C'); return;
      } else if (['4', 'Digit4', 'Numpad4', 'KeyD'].includes(e.code) || ['4', 'd', 'D'].includes(e.key)) {
        selectExamOption('D'); return;
      } else if (e.code === 'ArrowRight') {
        nextExamQuestion(); return;
      } else if (e.code === 'ArrowLeft') {
        prevExamQuestion(); return;
      }
    }
  }

  // 4B. PHRASAL & EDAT ARENASI KISAYOLLARI
  const isPhrasalActive = !document.getElementById('view-phrasal').classList.contains('hidden');
  if (isPhrasalActive) {
    const btns = document.querySelectorAll('#collocOptionsGrid .colloc-opt-btn');
    if (!collocAnswered && btns.length >= 4) {
      if (['1', 'Digit1', 'Numpad1', 'KeyA'].includes(e.code) || ['1', 'a', 'A'].includes(e.key)) { btns[0].click(); return; }
      if (['2', 'Digit2', 'Numpad2', 'KeyB'].includes(e.code) || ['2', 'b', 'B'].includes(e.key)) { btns[1].click(); return; }
      if (['3', 'Digit3', 'Numpad3', 'KeyC'].includes(e.code) || ['3', 'c', 'C'].includes(e.key)) { btns[2].click(); return; }
      if (['4', 'Digit4', 'Numpad4', 'KeyD'].includes(e.code) || ['4', 'd', 'D'].includes(e.key)) { btns[3].click(); return; }
    }
    if (['KeyV', 'KeyS'].includes(e.code) || ['v', 'V', 's', 'S'].includes(e.key)) {
      speakCollocPrompt(); return;
    }
    if ((e.code === 'Space' || e.code === 'Enter') && collocAnswered) {
      e.preventDefault();
      nextCollocQuestion(); return;
    }
  }

  // 4C. 100+ DEYİMLER ARENASI KISAYOLLARI
  const isIdiomsActive = !document.getElementById('view-idioms').classList.contains('hidden');
  if (isIdiomsActive) {
    if (idiomMode === 'library') {
      if (e.key === '/' || ((e.metaKey || e.ctrlKey) && (e.key === 'f' || e.key === 'F'))) {
        e.preventDefault();
        const inp = document.getElementById('idiomSearchInput');
        if (inp) { inp.focus(); inp.select(); }
        return;
      }
    } else if (idiomMode === 'quiz') {
      const qBtns = document.querySelectorAll('#idiomQuizOptionsGrid button');
      if (!idiomQuizAnswered && qBtns.length >= 4) {
        if (['1', 'Digit1', 'Numpad1', 'KeyA'].includes(e.code) || ['1', 'a', 'A'].includes(e.key)) { qBtns[0].click(); return; }
        if (['2', 'Digit2', 'Numpad2', 'KeyB'].includes(e.code) || ['2', 'b', 'B'].includes(e.key)) { qBtns[1].click(); return; }
        if (['3', 'Digit3', 'Numpad3', 'KeyC'].includes(e.code) || ['3', 'c', 'C'].includes(e.key)) { qBtns[2].click(); return; }
        if (['4', 'Digit4', 'Numpad4', 'KeyD'].includes(e.code) || ['4', 'd', 'D'].includes(e.key)) { qBtns[3].click(); return; }
      }
      if ((e.code === 'Space' || e.code === 'Enter') && idiomQuizAnswered) {
        e.preventDefault();
        loadNextIdiomQuizQuestion(); return;
      }
    }
  }

  // 5. GRAMER: FİİL ÇEKİMİ TESTİ (VERB FORMS ARENA) KISAYOLLARI
  const isGrammarActive = !document.getElementById('view-grammar').classList.contains('hidden');
  if (isGrammarActive && typeof grammarActiveSubTab !== 'undefined' && grammarActiveSubTab === 'verbforms') {
    const compBox = document.getElementById('vfCompleteBox');
    const isComp = compBox && !compBox.classList.contains('hidden');
    if (isComp) {
      if (e.code === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        restartVerbFormsTest(); return;
      }
    } else {
      if (['1', 'Digit1', 'Numpad1', 'KeyA'].includes(e.code) || ['1', 'a', 'A'].includes(e.key)) {
        handleVerbFormAnswer(0); return;
      } else if (['2', 'Digit2', 'Numpad2', 'KeyB'].includes(e.code) || ['2', 'b', 'B'].includes(e.key)) {
        handleVerbFormAnswer(1); return;
      } else if (['3', 'Digit3', 'Numpad3', 'KeyC'].includes(e.code) || ['3', 'c', 'C'].includes(e.key)) {
        handleVerbFormAnswer(2); return;
      } else if (['4', 'Digit4', 'Numpad4', 'KeyD'].includes(e.code) || ['4', 'd', 'D'].includes(e.key)) {
        handleVerbFormAnswer(3); return;
      } else if (['KeyV', 'KeyS'].includes(e.code) || ['v', 'V', 's', 'S'].includes(e.key)) {
        speakVerbFormSentence(); return;
      } else if ((e.code === 'Space' || e.code === 'Enter') && typeof vfAnswered !== 'undefined' && vfAnswered) {
        e.preventDefault();
        nextVerbFormQuestion(); return;
      }
    }
  }

  // Odak modu kaldırıldı; eski kayıttan kalmışsa Esc ile çıkılabilsin
  if (e.key === 'Escape' && isFocusMode) {
    toggleFocusMode(false); return;
  }
});


// ==================== 7. CUSTOM WORD BOOK (ÖZEL KELİME DEFTERİ) ====================
function openCustomWordModal() {
  const form = document.getElementById('customWordForm');
  if (form) form.reset();
  const modal = document.getElementById('customWordModal');
  if (modal) {
    modal.classList.remove('hidden');
    setTimeout(() => {
      const inp = document.getElementById('customWordInput');
      if (inp) inp.focus();
    }, 50);
  }
}

function closeCustomWordModal() {
  const modal = document.getElementById('customWordModal');
  if (modal) modal.classList.add('hidden');
}

function loadCustomWords() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_CUSTOM_WORDS_KEY) || '[]');
    // Clean previous custom words in allWords to avoid duplicates
    for (let i = allWords.length - 1; i >= 0; i--) {
      if (allWords[i].isCustom) {
        allWords.splice(i, 1);
      }
    }
    // Insert custom items at the beginning so user sees them readily
    stored.forEach(item => {
      item.isCustom = true;
      allWords.unshift(item);
    });
  } catch(e) {
    console.error("Custom words load error:", e);
  }
}

function handleSaveCustomWord(e) {
  if (e && e.preventDefault) e.preventDefault();
  const wordInput = document.getElementById('customWordInput');
  const trInput = document.getElementById('customTrInput');
  const lvlSelect = document.getElementById('customLvlSelect');
  const posInput = document.getElementById('customPosInput');
  const exInput = document.getElementById('customExInput');

  const word = wordInput ? wordInput.value.trim() : '';
  const tr = trInput ? trInput.value.trim() : '';
  const lvl = lvlSelect ? lvlSelect.value : 'B1';
  const pos = posInput && posInput.value.trim() ? posInput.value.trim() : 'word';
  const ex = exInput ? exInput.value.trim() : '';

  if (!word || !tr) {
    showFloatingToast('Lütfen kelimeyi ve Türkçe karşılığını giriniz.');
    return;
  }

  let customList = [];
  try {
    customList = JSON.parse(localStorage.getItem(STORAGE_CUSTOM_WORDS_KEY) || '[]');
  } catch(err) { customList = []; }

  const existingIdx = customList.findIndex(item => item.w.toLowerCase() === word.toLowerCase());
  
  const escapedWord = word.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
  const clozeSent = ex ? ex.replace(new RegExp(escapedWord, 'gi'), '___') : `___ (${tr})`;

  const newWordObj = {
    w: word,
    pos: pos,
    lvl: lvl,
    isAwl: false,
    awlSub: 0,
    tr: tr,
    ex: ex,
    ipa: "",
    cloze_sent: clozeSent,
    cloze_word: word,
    isCustom: true
  };

  if (existingIdx >= 0) {
    customList[existingIdx] = newWordObj;
  } else {
    customList.unshift(newWordObj);
  }

  try {
    localStorage.setItem(STORAGE_CUSTOM_WORDS_KEY, JSON.stringify(customList));
  } catch(err) {
    console.error("Could not save custom word:", err);
  }

  loadCustomWords();
  renderDict();
  closeCustomWordModal();
  showFloatingToast(`"${word}" özel kelime defterine eklendi.`);
}

function deleteCustomWord(wordText) {
  if (!wordText) return;
  if (!confirm(`"${wordText}" kelimesini özel sözlüğünüzden silmek istediğinize emin misiniz?`)) return;
  try {
    let customList = JSON.parse(localStorage.getItem(STORAGE_CUSTOM_WORDS_KEY) || '[]');
    customList = customList.filter(item => item.w.toLowerCase() !== wordText.toLowerCase());
    localStorage.setItem(STORAGE_CUSTOM_WORDS_KEY, JSON.stringify(customList));

    // Clean up from memory sets and storage
    const targetLower = wordText.toLowerCase().trim();
    let wasInLearn = false;
    let wasInKnown = false;
    learnSet.forEach(w => {
      if (w.toLowerCase().trim() === targetLower) {
        learnSet.delete(w);
        wasInLearn = true;
      }
    });
    knownSet.forEach(w => {
      if (w.toLowerCase().trim() === targetLower) {
        knownSet.delete(w);
        wasInKnown = true;
      }
    });
    if (wasInLearn || wasInKnown) {
      saveMemory();
      updateGlobalStatsUI();
    }

    // Clean up from Leitner & Decay
    try {
      const lData = JSON.parse(localStorage.getItem(STORAGE_LEITNER_KEY) || '{}');
      delete lData[wordText];
      delete lData[targetLower];
      localStorage.setItem(STORAGE_LEITNER_KEY, JSON.stringify(lData));
    } catch(e) {}

    try {
      const dData = JSON.parse(localStorage.getItem(STORAGE_MEMORY_DECAY_KEY) || '{}');
      delete dData[wordText];
      delete dData[targetLower];
      localStorage.setItem(STORAGE_MEMORY_DECAY_KEY, JSON.stringify(dData));
    } catch(e) {}

    // Remove from Mistake Vault
    if (typeof removeMistakeFromVaultByWord === 'function') {
      removeMistakeFromVaultByWord(wordText);
    }

    loadCustomWords();
    renderDict();
    showFloatingToast(`<span class="vx-ic vx-ic-trash" aria-hidden="true"></span> "${wordText}" özel kelime defterinden silindi.`);
  } catch(e) {
    console.error("Delete custom word error:", e);
  }
}

// ==================== 8. PROGRESS BACKUP & RESTORE (EXPORT / IMPORT JSON) ====================
const STORAGE_LAST_BACKUP_KEY = 'voxlearn_last_backup_v1';
const STORAGE_BACKUP_NAG_KEY = 'voxlearn_backup_nag_v1';

function isVoxStorageKey(k) {
  return typeof k === 'string' && (k.startsWith('voxlearn_') || k.startsWith('vox_'));
}

function collectVoxStorage() {
  const out = {};
  Object.keys(localStorage).filter(isVoxStorageKey).forEach(k => { out[k] = localStorage.getItem(k); });
  return out;
}

// Tarayıcının bu sitenin verisini kendiliğinden silmemesini iste + 7 günde bir yedek hatırlat
function initDataSafety() {
  try {
    if (navigator.storage && navigator.storage.persist) {
      navigator.storage.persisted().then(p => { if (!p) navigator.storage.persist(); }).catch(() => {});
    }
  } catch(e) {}
  try {
    const progress = (typeof knownSet !== 'undefined' ? knownSet.size : 0) + (typeof learnSet !== 'undefined' ? learnSet.size : 0);
    if (progress < 20) return;
    const today = getTodayString();
    if (localStorage.getItem(STORAGE_BACKUP_NAG_KEY) === today) return;
    const last = localStorage.getItem(STORAGE_LAST_BACKUP_KEY);
    const days = last ? Math.floor((new Date(today) - new Date(last)) / 86400000) : Infinity;
    if (days < 7) return;
    localStorage.setItem(STORAGE_BACKUP_NAG_KEY, today);
    setTimeout(() => showFloatingToast(last
      ? `<span class="vx-ic vx-ic-save" aria-hidden="true"></span> Son yedeğin ${days} gün önce. Seri penceresinden "İlerlememi Yedekle" ile yeni yedek al.`
      : '<span class="vx-ic vx-ic-save" aria-hidden="true"></span> İlerlemen yalnızca bu tarayıcıda duruyor. Seri penceresinden "İlerlememi Yedekle" ile yedek al.'), 2500);
  } catch(e) {}
}

function exportProgressJSON() {
  try {
    let customWords = [];
    try {
      customWords = JSON.parse(localStorage.getItem(STORAGE_CUSTOM_WORDS_KEY) || '[]');
    } catch(e) { customWords = []; }

    let heatmapData = {};
    try { heatmapData = JSON.parse(localStorage.getItem(STORAGE_HEATMAP_KEY) || '{}'); } catch(e) {}

    const backupData = {
      app: 'VoxLearn',
      version: 3,
      exportDate: new Date().toISOString(),
      knownWords: Array.from(knownSet),
      learnWords: Array.from(learnSet),
      leitnerBoxes: leitnerBoxes,
      heatmapData: heatmapData,
      bestExamScore: parseInt(localStorage.getItem(STORAGE_EXAM_BEST_KEY) || '0', 10),
      dictionCount: parseInt(localStorage.getItem(STORAGE_DICTION_COUNT_KEY) || '0', 10),
      upgradesCount: parseInt(localStorage.getItem(STORAGE_UPGRADES_COUNT_KEY) || '0', 10),
      streakCount: streakCount,
      dailyGoal: dailyGoal,
      todayPracticed: todayPracticed,
      lastActiveDate: localStorage.getItem(STORAGE_LAST_ACTIVE_KEY) || getTodayString(),
      todayDate: localStorage.getItem(STORAGE_TODAY_DATE_KEY) || getTodayString(),
      activeLevelFilter: activeLevelFilter,
      customWords: customWords,
      memoryDecay: memoryDecayMap,
      voiceAccent: currentVoiceAccent,
      // v4: tüm VoxLearn kayıtlarının birebir kopyası (hata kasası, tema, rozetler, seviye yolu dahil)
      storage: collectVoxStorage()
    };
    backupData.version = 4;

    const jsonStr = URL.createObjectURL(new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' }));
    const downloadAnchor = document.createElement('a');
    const d = new Date();
    const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    downloadAnchor.setAttribute("href", jsonStr);
    downloadAnchor.setAttribute("download", `voxlearn_backup_${dateStr}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    setTimeout(() => URL.revokeObjectURL(jsonStr), 4000);
    try { localStorage.setItem(STORAGE_LAST_BACKUP_KEY, getTodayString()); } catch(e) {}
    showFloatingToast('<span class="vx-ic vx-ic-save" aria-hidden="true"></span> Yedek indirildi. Dosyayı güvenli bir yerde sakla.');
  } catch(err) {
    console.error("Export backup error:", err);
    showFloatingToast("Yedek dosyası oluşturulurken hata: " + err.message);
  }
}

function importProgressJSON(event) {
  const file = event && event.target && event.target.files && event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const data = JSON.parse(e.target.result);
      if (!data || typeof data !== 'object') {
        throw new Error("Geçersiz veya bozuk yedek dosyası.");
      }

      // v4 yedek: tüm kayıtları birebir geri yükle ve sayfayı yenile
      if (data.storage && typeof data.storage === 'object') {
        const keys = Object.keys(data.storage).filter(isVoxStorageKey);
        if (!keys.length) throw new Error("Yedekte VoxLearn verisi bulunamadı.");
        Object.keys(localStorage).filter(isVoxStorageKey).forEach(k => localStorage.removeItem(k));
        keys.forEach(k => localStorage.setItem(k, String(data.storage[k])));
        showFloatingToast('Yedek yüklendi, sayfa yenileniyor…');
        setTimeout(() => location.reload(), 700);
        return;
      }

      if (Array.isArray(data.knownWords)) {
        localStorage.setItem(STORAGE_KNOWN_KEY, JSON.stringify(data.knownWords));
      }
      if (Array.isArray(data.learnWords)) {
        localStorage.setItem(STORAGE_LEARN_KEY, JSON.stringify(data.learnWords));
      }
      const todayStr = getTodayString();
      if (typeof data.streakCount === 'number') {
        streakCount = data.streakCount;
        localStorage.setItem(STORAGE_STREAK_KEY, String(data.streakCount));
        localStorage.setItem(STORAGE_LAST_ACTIVE_KEY, data.lastActiveDate || todayStr);
      }
      if (typeof data.dailyGoal === 'number') {
        dailyGoal = data.dailyGoal;
        localStorage.setItem(STORAGE_GOAL_KEY, String(data.dailyGoal));
      }
      if (typeof data.todayPracticed === 'number') {
        todayPracticed = data.todayPracticed;
        localStorage.setItem(STORAGE_TODAY_COUNT_KEY, String(data.todayPracticed));
        localStorage.setItem(STORAGE_TODAY_DATE_KEY, data.todayDate || todayStr);
      }
      if (data.activeLevelFilter && ['ALL', 'A1', 'A2', 'B1', 'B2', 'C1', 'AWL', 'PV', 'CONF'].includes(data.activeLevelFilter)) {
        localStorage.setItem(STORAGE_LVL_KEY, data.activeLevelFilter);
      }
      if (Array.isArray(data.customWords)) {
        localStorage.setItem(STORAGE_CUSTOM_WORDS_KEY, JSON.stringify(data.customWords));
      }
      if (data.memoryDecay && typeof data.memoryDecay === 'object') {
        localStorage.setItem(STORAGE_MEMORY_DECAY_KEY, JSON.stringify(data.memoryDecay));
      }
      if (data.voiceAccent === 'us' || data.voiceAccent === 'uk') {
        localStorage.setItem(STORAGE_VOICE_ACCENT_KEY, data.voiceAccent);
        currentVoiceAccent = data.voiceAccent;
        updateVoiceAccentUI();
      }
      if (data.leitnerBoxes && typeof data.leitnerBoxes === 'object') {
        localStorage.setItem(STORAGE_LEITNER_KEY, JSON.stringify(data.leitnerBoxes));
        leitnerBoxes = data.leitnerBoxes;
      }
      if (data.heatmapData && typeof data.heatmapData === 'object') {
        localStorage.setItem(STORAGE_HEATMAP_KEY, JSON.stringify(data.heatmapData));
      }
      if (typeof data.bestExamScore === 'number') {
        localStorage.setItem(STORAGE_EXAM_BEST_KEY, String(data.bestExamScore));
      }
      if (typeof data.dictionCount === 'number') {
        localStorage.setItem(STORAGE_DICTION_COUNT_KEY, String(data.dictionCount));
      }
      if (typeof data.upgradesCount === 'number') {
        localStorage.setItem(STORAGE_UPGRADES_COUNT_KEY, String(data.upgradesCount));
      }

      loadCustomWords();
      loadMemory();
      setLevelFilter(activeLevelFilter);
switchTab('today', true);
      renderDict();

      showFloatingToast('Yedek başarıyla yüklendi!');

      const modal = document.getElementById('streakModal');
      if (modal && !modal.classList.contains('hidden')) {
        toggleStreakModal();
      }
    } catch(err) {
      console.error("Import backup error:", err);
      showFloatingToast('Yedek yüklenirken hata oluştu: ' + err.message);
    } finally {
      if (event && event.target) event.target.value = '';
    }
  };
  reader.readAsText(file);
}

// ==================== 9. SPEECH RECOGNITION & LEVENSHTEIN SIMILARITY AI ====================


function normalizeSpeechText(str) {
  return (str || '')
    .toLowerCase()
    .replace(/[.,/#!$%^&*;:{}=\-_`~()?'"’]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function calculateSimilarity(str1, str2) {
  const s1 = normalizeSpeechText(str1);
  const s2 = normalizeSpeechText(str2);
  if (s1 === s2) return 100;
  if (!s1 || !s2) return 0;

  const m = s1.length;
  const n = s2.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (s1[i - 1] === s2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1];
      } else {
        dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
  }

  const dist = dp[m][n];
  const maxLen = Math.max(m, n);
  const ratio = Math.max(0, (maxLen - dist) / maxLen);
  return Math.round(ratio * 100);
}

function triggerPronunciationConfetti() { /* Calm workspace */ }




// ==================== 11. LEITNER 5-BOX SPACED REPETITION ENGINE ====================
const STORAGE_LEITNER_KEY = 'voxlearn_leitner_boxes_v1';
let leitnerBoxes = {};

const LEITNER_INTERVALS_DAYS = {
  1: 1,
  2: 2,
  3: 4,
  4: 7,
  5: 15
};

function loadLeitnerBoxes() {
  try {
    leitnerBoxes = JSON.parse(localStorage.getItem(STORAGE_LEITNER_KEY) || '{}');
  } catch(e) { leitnerBoxes = {}; }
}

function saveLeitnerBoxes() {
  try {
    localStorage.setItem(STORAGE_LEITNER_KEY, JSON.stringify(leitnerBoxes));
  } catch(e) {}
  updateDueCountUI(); updateLeitnerMatrixUI();
}


// ==================== LEITNER MATRIX SHELF & FOCUS STUDY ====================
let activeSpecificLeitnerBox = null;

function updateLeitnerMatrixUI() {
  const counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  allWords.forEach(w => {
    const entry = leitnerBoxes[w.w];
    if (entry && entry.box >= 1 && entry.box <= 5) {
      counts[entry.box]++;
    } else if (learnSet.has(w.w)) {
      counts[1]++;
    }
  });

  for (let b = 1; b <= 5; b++) {
    const el = document.getElementById('leitnerBoxCount-' + b);
    if (el) el.innerText = counts[b].toLocaleString('tr-TR');
    const card = document.getElementById('leitnerBoxCard-' + b);
    if (card) {
      card.classList.toggle('ring-2', activeSpecificLeitnerBox === b);
      card.classList.toggle('ring-white/60', activeSpecificLeitnerBox === b);
    }
  }
}

function studySpecificLeitnerBox(boxNum) {
  triggerHaptic('tap');
  if (activeSpecificLeitnerBox === boxNum) {
    activeSpecificLeitnerBox = null;
    updateLeitnerMatrixUI();
    setFcSource('batch', true);
    showFloatingToast('Normal çalışma moduna dönüldü.');
    return;
  }
  const boxWords = allWords.filter(w => {
    const entry = leitnerBoxes[w.w];
    if (entry && entry.box === boxNum) return true;
    if (boxNum === 1 && learnSet.has(w.w) && (!entry || entry.box === 1)) return true;
    return false;
  });

  if (boxWords.length === 0) {
    showFloatingToast(`Kutu ${boxNum} içinde şu an kelime bulunmuyor.`);
    return;
  }

  activeSpecificLeitnerBox = boxNum;
  fcSourceMode = 'box_' + boxNum;
  currentBatchWords = isShuffleMode ? shuffleArray(boxWords) : [...boxWords];
  fcIndex = 0;
  fcSavedIndices['box_' + boxNum] = 0;

  const lvlLabel = document.getElementById('fcActiveLevelLabel');
  if (lvlLabel) lvlLabel.innerText = `Kutu ${boxNum} (${boxWords.length})`;

  updateLeitnerMatrixUI();
  showFloatingToast(`Kutu ${boxNum} Çalışması Başladı (${boxWords.length} kelime)`);
  renderFlashcard();
}

function updateWordLeitner(wordStr, isSuccess) {
  if (!wordStr) return;
  const now = Date.now();
  const current = leitnerBoxes[wordStr] || { box: 1, lastReviewed: now, nextReview: now, lapseCount: 0, isLeech: false };
  let newBox = 1;
  let lapseCount = current.lapseCount || 0;
  let isLeech = current.isLeech || false;

  if (isSuccess) {
    newBox = Math.min(5, (current.box || 1) + 1);
    if (newBox >= 3) {
      isLeech = false;
    }
  } else {
    newBox = 1;
    lapseCount++;
    if (lapseCount >= 3) {
      isLeech = true;
    }
  }

  const intervalDays = LEITNER_INTERVALS_DAYS[newBox] || 1;
  leitnerBoxes[wordStr] = {
    box: newBox,
    lastReviewed: now,
    nextReview: now + (intervalDays * 86400000),
    lapseCount: lapseCount,
    isLeech: isLeech
  };
  saveLeitnerBoxes();
  updateLeitnerMatrixUI();
}

function getDueWords() {
  const now = Date.now();
  const pool = getFilteredWords();
  return pool.filter(item => {
    const entry = leitnerBoxes[item.w];
    return entry && typeof entry.nextReview === 'number' && entry.nextReview <= now;
  });
}

function updateDueCountUI() {
  const dueWords = getDueWords();
  const countEl = document.getElementById('fcBtnDueCount');
  if (countEl) countEl.innerText = dueWords.length;
}

// ==================== 12. READING LAB 2.0 & COMPREHENSION WORKSTATION ====================
const readingPresets = (typeof READING_PRESETS !== 'undefined' ? READING_PRESETS : []);

let currentReadingTextIndex = 0;

// ==================== 250+ IRREGULAR VERBS & MORPHOLOGY LEMMA MAP ====================
const IRREGULAR_LEMMA_MAP = {
  "driven": "drive", "drove": "drive", "writing": "write", "written": "write", "wrote": "write",
  "spoken": "speak", "spoke": "speak", "chosen": "choose", "chose": "choose",
  "broken": "break", "broke": "break", "taken": "take", "took": "take",
  "given": "give", "gave": "give", "seen": "see", "saw": "see",
  "been": "be", "were": "be", "was": "be", "are": "be", "is": "be", "am": "be",
  "has": "have", "had": "have", "having": "have",
  "done": "do", "did": "do", "doing": "do", "gone": "go", "went": "go",
  "shown": "show", "showed": "show", "known": "know", "knew": "know",
  "drawn": "draw", "drew": "draw", "grown": "grow", "grew": "grow",
  "thrown": "throw", "threw": "throw", "blown": "blow", "blew": "blow",
  "flown": "fly", "flew": "fly", "arisen": "arise", "arose": "arise",
  "become": "become", "became": "become", "begun": "begin", "began": "begin",
  "bitten": "bite", "bit": "bite", "bound": "bind", "brought": "bring",
  "built": "build", "bought": "buy", "caught": "catch", "dealt": "deal",
  "dug": "dig", "drunk": "drink", "drank": "drink", "eaten": "eat", "ate": "eat",
  "fallen": "fall", "fell": "fall", "fed": "feed", "felt": "feel",
  "fought": "fight", "found": "find", "forgotten": "forget", "forgot": "forget",
  "forgiven": "forgive", "forgave": "forgive", "frozen": "freeze", "froze": "freeze",
  "got": "get", "gotten": "get", "hung": "hang", "heard": "hear",
  "held": "hold", "kept": "keep", "laid": "lay", "led": "lead",
  "left": "leave", "lent": "lend", "lost": "lose", "made": "make",
  "meant": "mean", "met": "meet", "overcome": "overcome", "overcame": "overcome",
  "paid": "pay", "read": "read", "ridden": "ride", "rode": "ride",
  "risen": "rise", "rose": "rise", "run": "run", "ran": "run",
  "said": "say", "sought": "seek", "sold": "sell", "sent": "send",
  "shaken": "shake", "shook": "shake", "shone": "shine", "shot": "shoot",
  "shut": "shut", "sung": "sing", "sang": "sing", "sunk": "sink", "sank": "sink",
  "sat": "sit", "slept": "sleep", "slid": "slide", "spent": "spend",
  "stood": "stand", "stolen": "steal", "stole": "steal", "stuck": "stick",
  "struck": "strike", "sworn": "swear", "swore": "swear", "swept": "sweep",
  "swung": "swing", "taught": "teach", "torn": "tear", "tore": "tear",
  "told": "tell", "thought": "think", "understood": "understand",
  "undertaken": "undertake", "undertook": "undertake", "undergone": "undergo",
  "woken": "wake", "woke": "wake", "worn": "wear", "wore": "wear",
  "won": "win", "wound": "wind",
  "criteria": "criterion", "phenomena": "phenomenon", "crises": "crisis",
  "hypotheses": "hypothesis", "theses": "thesis", "analyses": "analysis",
  "indices": "index", "matrices": "matrix", "children": "child",
  "men": "man", "women": "woman", "people": "person"
};
