/* VoxLearn — Gezinme: sekme geçişi, bölüm menüleri, sözlük girişi. */
// ==================== TAB SWITCHER ====================
// ==================== HAPTIC FEEDBACK & MOBILE CONTROLS ====================
function triggerHaptic(type) {
  if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    try {
      if (type === 'success') {
        navigator.vibrate(20);
      } else if (type === 'error' || type === 'warning') {
        navigator.vibrate([30, 50, 30]);
      } else if (type === 'tap') {
        navigator.vibrate(10);
      }
    } catch(e) {}
  }
}

function toggleMobilePracticeMenu(force) {
  const menu = document.getElementById('mobilePracticeMenu');
  if (!menu) return;
  triggerHaptic('tap');
  if (typeof force === 'boolean') {
    menu.classList.toggle('hidden', !force);
  } else {
    menu.classList.toggle('hidden');
  }
}

function updateBottomNavUI(tabId) {
  const bottomMap = {
    flashcards: 'flashcards',
    reading: 'reading',
    cloze: 'practice',
    quiz: 'practice',
    match: 'practice',
    dict: 'practice',
    exam: 'exam',
    grammar: 'grammar'
  };

  const activeBottomKey = bottomMap[tabId] || 'flashcards';

  ['flashcards', 'reading', 'practice', 'exam', 'grammar'].forEach(key => {
    const btn = document.getElementById('bottomNav-' + key);
    if (!btn) return;
    const isActive = (key === activeBottomKey);
    btn.classList.toggle('active', isActive);
    btn.classList.toggle('text-white', isActive);
    btn.classList.toggle('text-[#687885]', !isActive);
    const ind = btn.querySelector('.bottom-nav-indicator');
    if (ind) {
      ind.classList.toggle('opacity-0', !isActive);
    }
  });
}

// ==================== ACADEMIC FOCUS WORKSPACE NAVIGATION ====================
let currentActiveTabId = 'today';

const MODE_METADATA = {
  today: { icon: '', name: 'Keşfet', short: 'Keşfet', section: 'today' },
  flashcards: { icon: '', name: 'Kelime Çalışma', short: 'Kelimeler', section: 'learn' },
  grammar: { icon: '', name: 'Gramer Rehberi', short: 'Gramer', section: 'learn' },
  reading: { icon: '', name: 'Akademik Okuma', short: 'Okuma', section: 'learn' },
  cloze: { icon: '', name: 'Boşluk Doldurma', short: 'Boşluk', section: 'practice' },
  quiz: { icon: '', name: 'Kelime Testi', short: 'Test', section: 'practice' },
  phrasal: { icon: '', name: 'Edat & Phrasal', short: 'Edatlar', section: 'practice' },
  match: { icon: '', name: 'Eşleştirme', short: 'Eşleştirme', section: 'practice' },
  exam: { icon: '', name: 'Deneme Sınavı', short: 'Sınav', section: 'practice' },
  dict: { icon: '', name: 'Sözlük & Özel Defter', short: 'Sözlük', section: 'library' },
  idioms: { icon: '', name: 'Deyimler Sözlüğü', short: 'Deyimler', section: 'library' },
  morphology: { icon: '', name: 'Kelime Röntgeni', short: 'Röntgen', section: 'library' },
  autopsy: { icon: '', name: 'Cümle Ameliyatı', short: 'Ameliyat', section: 'library' },
  progress: { icon: '', name: 'İlerleme', short: 'İlerleme', section: 'progress' }
};

function getActivePrimarySection(tabId) {
  if (tabId === 'today') return 'today';
  if (tabId === 'progress') return 'progress';
  if (tabId === 'flashcards' && (fcSourceMode === 'learn' || fcSourceMode === 'due' || fcSourceMode.startsWith('box_') || fcSourceMode === 'vault')) {
    return 'review';
  }
  if (['flashcards', 'reading'].includes(tabId)) return 'learn';
  if (tabId === 'grammar') {
    return (typeof grammarActiveSubTab !== 'undefined' && ['verbforms', 'spotter', 'scramble'].includes(grammarActiveSubTab)) ? 'practice' : 'learn';
  }
  if (['cloze', 'quiz', 'phrasal', 'match', 'exam'].includes(tabId)) return 'practice';
  if (tabId === 'dict') {
    return (typeof isDictationModeActive !== 'undefined' && isDictationModeActive) ? 'practice' : 'library';
  }
  if (['idioms', 'morphology', 'autopsy'].includes(tabId)) return 'library';
  return 'today';
}

function renderSectionSubNav(section, tabId) {
  const bar = document.getElementById('sectionSubNav');
  const inner = document.getElementById('sectionSubNavInner');
  if (!bar || !inner) return;

  let tabs = [];
  if (section === 'review') {
    tabs = [
      { label: 'Tekrar Kuyruğu', active: tabId === 'flashcards' && fcSourceMode === 'learn', fn: "openReviewQueue('learn')" },
      { label: 'Tekrar Vakti Gelenler', active: tabId === 'flashcards' && fcSourceMode === 'due', fn: "openReviewQueue('due')" },
      { label: 'Hata Havuzu', active: false, fn: 'toggleMistakeVaultModal()' },
      { label: 'Tekrar İlerlemesi', active: false, fn: "selectMode('progress')" }
    ];
  } else if (section === 'learn') {
    // Kelimeler / Okuma / Yapılar are already top-level links in the site header.
    tabs = [];
  } else if (section === 'practice') {
    const isVf = tabId === 'grammar' && typeof grammarActiveSubTab !== 'undefined' && grammarActiveSubTab === 'verbforms';
    const isDictMode = tabId === 'dict' && typeof isDictationModeActive !== 'undefined' && isDictationModeActive;
    tabs = [
      { label: 'Boşluk Doldurma', active: tabId === 'cloze', fn: "selectMode('cloze')" },
      { label: 'Kelime Testi', active: tabId === 'quiz', fn: "selectMode('quiz')" },
      { label: 'Fiil Çekimi', active: isVf, fn: 'openVerbFormsFromMenu()' },
      { label: 'Edat & Phrasal', active: tabId === 'phrasal', fn: "selectMode('phrasal')" },
      { label: 'Eşleştirme', active: tabId === 'match', fn: "selectMode('match')" },
      { label: 'Dikte & Yazım', active: isDictMode, fn: 'openDictationFromMenu()' },
      { label: 'Deneme Sınavı', active: tabId === 'exam', fn: "selectMode('exam')" }
    ];
  } else if (section === 'library') {
    const isPureDict = tabId === 'dict' && !(typeof isDictationModeActive !== 'undefined' && isDictationModeActive);
    tabs = [
      { label: 'Sözlük & Defter', active: isPureDict, fn: 'openPureDictionary()' },
      { label: 'Deyimler Sözlüğü', active: tabId === 'idioms', fn: "selectMode('idioms')" },
      { label: 'Kelime Röntgeni', active: tabId === 'morphology', fn: "selectMode('morphology')" },
      { label: 'Cümle Ameliyatı', active: tabId === 'autopsy', fn: "selectMode('autopsy')" }
    ];
  }

  if (tabs.length === 0) {
    bar.classList.add('hidden');
    inner.innerHTML = '';
    return;
  }

  bar.classList.remove('hidden');
  inner.innerHTML = tabs.map(t => `
    <button type="button" onclick="${t.fn}" class="vx-subtab ${t.active ? 'active' : ''}">${t.label}</button>
  `).join('');
}

function openReviewSection() { openReviewQueue('learn'); }
function openReviewQueue(src = 'learn') {
  switchTab('flashcards', true);
  if (src === 'due' && typeof getDueWords === 'function' && getDueWords().length === 0) {
    setFcSource('learn', true);
  } else {
    setFcSource(src, true);
  }
  updateActiveModeButton('flashcards');
}
function openLearnSection() { openLearnWords(); }
function openGrammarGuide() {
  switchTab('grammar', true);
  if (typeof setGrammarSubTab === 'function') setGrammarSubTab('topics');
  updateActiveModeButton('grammar');
}
function openLearnWords() {
  switchTab('flashcards', true);
  setFcSource('batch', false);
  updateActiveModeButton('flashcards');
}
function openPracticeSection() { selectMode('cloze'); }
function openLibrarySection() { openPureDictionary(); }
function openPureDictionary() {
  if (typeof isDictationModeActive !== 'undefined' && isDictationModeActive && typeof toggleDictationMode === 'function') {
    toggleDictationMode();
  }
  if (typeof toggleVxSiteMenu === 'function') toggleVxSiteMenu(false);
  toggleFcSettingsPopover(false);
  window.scrollTo({ top: 0, behavior: 'instant' });
  switchTab('dict', true);
  const grid = document.getElementById('dictGrid');
  if (grid && grid.children.length === 0 && typeof renderDict === 'function') renderDict();
}
function openQuickDictSearch() {
  openPureDictionary();
  const inp = document.getElementById('searchInput');
  if (inp) setTimeout(() => { inp.focus({ preventScroll: true }); inp.select(); }, 60);
}

function openLevelPickerModal() {
  const m = document.getElementById('levelPickerModal');
  if (m) m.classList.remove('hidden');
}
function closeLevelPickerModal() {
  const m = document.getElementById('levelPickerModal');
  if (m) m.classList.add('hidden');
}

function toggleModeSelectModal() { selectMode('today'); }
function closeModeSelectModal(e) { if (e && e.stopPropagation) e.stopPropagation(); }

function toggleVxSiteMenu(force) {
  const menu = document.getElementById('vxMobileMenu');
  const trigger = document.querySelector('.vx-mobile-menu-trigger');
  if (!menu) return;
  const open = typeof force === 'boolean' ? force : !menu.classList.contains('is-open');
  menu.classList.toggle('is-open', open);
  if (trigger) trigger.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
}

const VX_THEME_STORAGE_KEY = 'voxlearn_ui_theme_v1';
function setVxTheme(theme, save = true) {
  const isDark = theme === 'dark';
  document.documentElement.dataset.vxTheme = isDark ? 'dark' : 'light';
  document.querySelectorAll('[data-vx-theme-label]').forEach(el => { el.textContent = isDark ? 'Açık' : 'Koyu'; });
  document.querySelectorAll('.vx-theme-toggle').forEach(btn => {
    const t = isDark ? 'Açık temaya geç' : 'Koyu temaya geç';
    btn.setAttribute('aria-label', t); btn.title = t;
  });
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', isDark ? '#1c2224' : '#F7F6F2');
  if (save) { try { localStorage.setItem(VX_THEME_STORAGE_KEY, isDark ? 'dark' : 'light'); } catch (e) {} }
}
function toggleVxTheme() {
  setVxTheme(document.documentElement.dataset.vxTheme === 'dark' ? 'light' : 'dark');
}
function loadVxTheme() {
  let theme = 'light';
  try { theme = localStorage.getItem(VX_THEME_STORAGE_KEY) || 'light'; } catch (e) {}
  setVxTheme(theme, false);
}

function updateVxWebsiteNav(tabId) {
  const section = getActivePrimarySection(tabId);
  let key = section;
  if (section === 'learn') key = tabId === 'flashcards' ? 'words' : tabId; // reading | grammar
  else if (section === 'practice' && tabId === 'grammar') key = 'practice';
  document.querySelectorAll('[data-vx-nav]').forEach(btn => {
    const on = btn.dataset.vxNav === key;
    btn.classList.toggle('is-active', on);
    if (on) btn.setAttribute('aria-current', 'page'); else btn.removeAttribute('aria-current');
  });
  updateVxReviewCount();
}
function updateVxReviewCount() {
  const n = typeof learnSet !== 'undefined' ? learnSet.size : 0;
  document.querySelectorAll('[data-vx-review-count]').forEach(el => {
    el.textContent = n > 99 ? '99+' : String(n);
    el.hidden = n === 0;
  });
}

const STORAGE_WELCOME_SEEN_KEY = 'voxlearn_welcome_seen_v3';

function openWelcomeGuideFromMenu() {
  const modal = document.getElementById('welcomeGuideModal');
  if (modal) modal.classList.remove('hidden');
}

function closeWelcomeGuideModal() {
  const modal = document.getElementById('welcomeGuideModal');
  if (modal) modal.classList.add('hidden');
  try { localStorage.setItem(STORAGE_WELCOME_SEEN_KEY, '1'); } catch (e) {}
  if (currentActiveTabId === 'today' && typeof renderTodayView === 'function') renderTodayView();
}

function checkAndShowWelcomeGuide() {
  // Calm workspace: never hijack first load with a blocking popup; show gentle banner in Today instead
}

function updateActiveModeButton(tabId) {
  const section = getActivePrimarySection(tabId);
  const sectionTitles = {
    today: 'Keşfet',
    review: 'Tekrar',
    learn: 'Öğren',
    practice: 'Pratik',
    library: 'Kütüphane',
    progress: 'İlerleme'
  };
  const mobLbl = document.getElementById('mobileTopSectionLabel');
  if (mobLbl) mobLbl.innerText = sectionTitles[section] || 'VoxLearn';

  updateVxWebsiteNav(tabId);

  ['today', 'review', 'learn', 'practice', 'library', 'progress'].forEach(s => {
    const sb = document.getElementById('sideNav-' + s);
    const mb = document.getElementById('mobNav-' + s);
    if (sb) sb.classList.toggle('active', s === section);
    if (mb) mb.classList.toggle('active', s === section);
  });

  const reviewBadge = document.getElementById('sideReviewBadge');
  if (reviewBadge && typeof learnSet !== 'undefined') {
    reviewBadge.innerText = learnSet.size;
    reviewBadge.classList.toggle('hidden', learnSet.size === 0);
  }

  renderSectionSubNav(section, tabId);
}

function selectMode(tabId) {
  toggleFcSettingsPopover(false);
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (currentActiveTabId === tabId) {
    updateActiveModeButton(tabId);
    return;
  }
  switchTab(tabId);
}

function openDictationFromMenu() {
  switchTab('dict', true);
  if (!isDictationModeActive) {
    toggleDictationMode();
  }
  const filterBar = document.getElementById('levelFilterBar');
  if (filterBar) filterBar.classList.add('hidden');
  updateActiveModeButton('dict');
}

function openBlitzFromMenu() {
  switchTab('grammar', true);
  startIrregularBlitz();
  updateActiveModeButton('grammar');
}

function openVerbFormsFromMenu() {
  switchTab('grammar', true);
  setGrammarSubTab('verbforms');
  updateActiveModeButton('grammar');
}

function switchTab(tabId, forceInit = false) {
  if (currentActiveTabId === tabId && !forceInit) {
    updateActiveModeButton(tabId);
    return;
  }
  currentActiveTabId = tabId;

  ['today', 'progress', 'flashcards', 'cloze', 'quiz', 'match', 'dict', 'reading', 'exam', 'grammar', 'morphology', 'autopsy', 'phrasal', 'idioms'].forEach(t => {
    const view = document.getElementById('view-' + t);
    if (view) view.classList.add('hidden');
  });

  const activeView = document.getElementById('view-' + tabId);
  if (activeView) {
    activeView.classList.remove('hidden');
    activeView.classList.remove('tab-enter-active');
    void activeView.offsetWidth;
    activeView.classList.add('tab-enter-active');
  }

  updateActiveModeButton(tabId);

  const filterBar = document.getElementById('levelFilterBar');
  if (filterBar) {
    const showLvl = ['flashcards', 'cloze', 'quiz', 'match', 'dict'].includes(tabId) && !(tabId === 'dict' && isDictationModeActive);
    filterBar.classList.toggle('hidden', !showLvl);
  }

  if (tabId === 'today' && typeof renderTodayView === 'function') renderTodayView();
  if (tabId === 'progress' && typeof renderProgressView === 'function') renderProgressView();
  if (tabId === 'flashcards') renderFlashcard();
  if (tabId === 'cloze') {
    if (!clozeQuestions || clozeQuestions.length === 0) startClozeTest();
  }
  if (tabId === 'quiz') {
    if (!quizQuestions || quizQuestions.length === 0) startQuiz();
  }
  if (tabId === 'match') {
    if (!matchCards || matchCards.length === 0) startMatchGame();
  }
  if (tabId === 'dict') {
    if (!dictationCurrentWord) renderDict();
  }
  if (tabId === 'reading') initReadingLab();
  if (tabId === 'exam') initExamArena();
  if (tabId === 'grammar') renderGrammarView();
  if (tabId === 'morphology') initMorphologyLab();
  if (tabId === 'autopsy') initAutopsyLab();
  if (tabId === 'phrasal') initCollocArena();
  if (tabId === 'idioms') initIdiomsArena();
}

function switchHub(hubId) {
  const hubDefaults = { learn: 'flashcards', practice: 'cloze', arena: 'exam' };
  selectMode(hubDefaults[hubId] || 'today');
}

function applyTheme() {}
function selectTheme() {}
function toggleThemeModal() {}
function loadSavedTheme() {}
