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
    // Kelimeler / Okuma / Gramer are already top-level links in the site header.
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
  maybeAskStartLevel();
}
// İlk kez kart açan birine seviyesini sor: varsayılan "Tümü" yeni başlayana ilk turda C1 kelimeler getirir.
// Yalnız bir kez sorulur; daha önce çalışmış ya da seviye seçmiş birine hiç gösterilmez.
const STORAGE_LEVEL_ASKED_KEY = 'voxlearn_level_asked_v1';
function maybeAskStartLevel() {
  try {
    if (localStorage.getItem(STORAGE_LEVEL_ASKED_KEY)) return;
    localStorage.setItem(STORAGE_LEVEL_ASKED_KEY, '1');
  } catch (e) { return; }
  const isNewLearner = activeLevelFilter === 'ALL' && knownSet.size === 0 && learnSet.size === 0;
  if (!isNewLearner) return;
  // Oto Akış açıksa seviye seçilene kadar durur; yoksa kartlar seçicinin arkasında "biliyorum" sayılır.
  if (typeof isAutoPlayActive !== 'undefined' && isAutoPlayActive && typeof stopAutoPlay === 'function') stopAutoPlay();
  openLevelPickerModal(true);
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

function openLevelPickerModal(firstTime) {
  const m = document.getElementById('levelPickerModal');
  if (!m) return;
  const title = document.getElementById('levelPickerTitle');
  const desc = document.getElementById('levelPickerDesc');
  if (title) title.textContent = firstTime ? 'Hangi seviyeden başlayalım?' : 'Çalışma Kuru Seçimi';
  if (desc) desc.textContent = firstTime
    ? 'Kartlar seçtiğin seviyeden gelir. Emin değilsen aşağıdaki 10 soruluk testi çöz. Seviyeni sonra kartların üstündeki Kur şeridinden değiştirebilirsin.'
    : 'Kelime kartları, testler ve sözlük için hedef havuzu seçin.';
  m.classList.remove('hidden');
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

// ==================== SİTE HARİTASI (Keşfet + mobil menü) ====================
// Sitenin her bölümü burada bir kez tanımlanır; Keşfet sayfası ve mobil menü bu listeden çizilir.
// Yeni bir bölüm eklersen buraya da ekle ki ilk kez gelen biri ona ulaşabilsin.
function openGrammarSub(sub) {
  switchTab('grammar', true);
  setGrammarSubTab(sub);
  updateActiveModeButton('grammar');
}
// Gramer konu listesini açar; açık bir ders ya da karışık tekrar varsa kapatır.
function openGrammarTopicsList() {
  openGrammarGuide();
  if (typeof grammarMixOpen !== 'undefined' && grammarMixOpen) closeGrammarMix();
  if (typeof grammarOpenLessonId !== 'undefined' && grammarOpenLessonId) closeGrammarLesson();
}
function openReadingSub(sub) {
  // Okuma zaten açıksa yeniden başlatma: açık metin ve verilen cevaplar korunur.
  switchTab('reading');
  if (typeof switchReadingSubTab === 'function') switchReadingSubTab(sub);
}
const VX_SITE_MAP = [
  { key: 'words', name: 'Kelimeler', desc: 'Kartlarla kelime çalış, tekrar et, sözlükte ara.', link: 'Kartları aç', go: () => openLearnWords(), items: [
    { label: 'Kelime kartları', go: () => openLearnWords() },
    { label: 'Tekrar', count: true, go: () => openReviewSection() },
    { label: 'Sözlük & defterim', go: () => openPureDictionary() },
    { label: 'Deyimler', go: () => selectMode('idioms') },
    { label: 'Kelime kökleri', go: () => selectMode('morphology') }
  ] },
  { key: 'reading', name: 'Okuma', desc: 'Seviyene göre kısa metinler, sorular ve işaretli kelimeler.', link: 'Bir metin aç', go: () => openReadingSub('highlighter'), items: [
    { label: 'Metinler & sorular', go: () => openReadingSub('highlighter') },
    { label: 'Kelime yükseltici', go: () => openReadingSub('upgrader') }
  ] },
  { key: 'grammar', name: 'Gramer', desc: 'Konu anlatımı, örnekler ve karışan yapılar. Unuttuğunda dönüp bak.', link: 'Konulara bak', go: () => openGrammarTopicsList(), items: [
    { label: 'Konular', go: () => openGrammarTopicsList() },
    { label: 'Karışık tekrar', go: () => { openGrammarGuide(); openGrammarMix(); } },
    { label: 'Karışan yapılar', go: () => openGrammarSub('versus') },
    { label: 'Hata avcısı', go: () => openGrammarSub('spotter') },
    { label: 'Cümle kurma', go: () => openGrammarSub('scramble') },
    { label: 'Zaman çizelgesi', go: () => openGrammarSub('timeline') },
    { label: 'Dinle-ayırt', go: () => openGrammarSub('listen') },
    { label: 'Düzensiz fiiller', go: () => openGrammarSub('irregulars') },
    { label: 'Cümle ameliyatı', go: () => selectMode('autopsy') }
  ] },
  { key: 'practice', name: 'Pratik', desc: 'Kısa testler, eşleştirme, dikte ve deneme sınavı.', link: 'Birini seç', go: () => selectMode('cloze'), items: [
    { label: 'Boşluk doldurma', go: () => selectMode('cloze') },
    { label: 'Kelime testi', go: () => selectMode('quiz') },
    { label: 'Fiil çekimi', go: () => openVerbFormsFromMenu() },
    { label: 'Edat & phrasal', go: () => selectMode('phrasal') },
    { label: 'Eşleştirme', go: () => selectMode('match') },
    { label: 'Dikte & yazım', go: () => openDictationFromMenu() },
    { label: 'Deneme sınavı', go: () => selectMode('exam') }
  ] }
];
const VX_SITE_EXTRAS = [
  { label: 'İlerleme', go: () => selectMode('progress') },
  { label: 'Hata havuzu', go: () => toggleMistakeVaultModal() },
  { label: 'Seviyeni belirle', go: () => openLearnerTrackModal() },
  { label: 'Rehber', go: () => openWelcomeGuideFromMenu() }
];
function vxSiteGo(groupKey, idx) {
  let target = null;
  if (groupKey === 'extra') target = VX_SITE_EXTRAS[idx];
  else {
    const g = VX_SITE_MAP.find(x => x.key === groupKey);
    if (g) target = idx < 0 ? g : g.items[idx];
  }
  if (!target) return;
  toggleVxSiteMenu(false);
  window.scrollTo({ top: 0, behavior: 'instant' });
  target.go();
}
// Bir grubun alt bölüm bağlantıları (Keşfet ve mobil menü ortak kullanır).
function vxSiteSubLinks(g) {
  return `<div class="vx-site-sublinks">${g.items.map((it, i) => `
    <button type="button" onclick="vxSiteGo('${g.key}', ${i})">${it.label}${it.count ? ' <span class="vx-nav-count" data-vx-review-count hidden>0</span>' : ''}</button>`).join('')}
  </div>`;
}
function vxSiteExtrasLinks() {
  return VX_SITE_EXTRAS.map((it, i) => `<button type="button" onclick="vxSiteGo('extra', ${i})">${it.label}</button>`).join('');
}
function renderVxMobileMenu() {
  const menu = document.getElementById('vxMobileMenu');
  if (!menu) return;
  menu.innerHTML = `
    <div class="vx-mobile-menu__links">
      <button type="button" class="vx-mobile-menu__home" data-vx-nav="today" onclick="toggleVxSiteMenu(false); selectMode('today')">Keşfet</button>
      ${VX_SITE_MAP.map(g => `
        <div class="vx-mobile-menu__group" data-vx-sec="${g.key}">
          <button type="button" class="vx-mobile-menu__group-title" data-vx-nav="${g.key}" onclick="vxSiteGo('${g.key}', -1)">${g.name}</button>
          ${vxSiteSubLinks(g)}
        </div>`).join('')}
    </div>
    <div class="vx-mobile-menu__tools">${vxSiteExtrasLinks()}</div>`;
  if (typeof currentActiveTabId !== 'undefined' && currentActiveTabId) updateVxWebsiteNav(currentActiveTabId);
  else updateVxReviewCount();
}

// Sayfanın üstüne yapışan çubukların (site başlığı + bölüm alt menüsü) toplam yüksekliği.
// Yapışkan iç çubuklar ve "bölüme kaydır" hesapları bunun altından başlamalı.
function vxStickyTopOffset() {
  if (document.body.classList.contains('focus-mode-active')) return 0;
  let off = 0;
  const header = document.getElementById('vxSiteHeader');
  if (header && getComputedStyle(header).display !== 'none') off += header.offsetHeight;
  const sub = document.getElementById('sectionSubNav');
  if (sub && !sub.classList.contains('hidden') && getComputedStyle(sub).display !== 'none') off += sub.offsetHeight;
  return off;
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
  if (meta) meta.setAttribute('content', isDark ? '#232427' : '#fbfaf6');
  if (save) { try { localStorage.setItem(VX_THEME_STORAGE_KEY, isDark ? 'dark' : 'light'); } catch (e) {} }
}
function toggleVxTheme() {
  setVxTheme(document.documentElement.dataset.vxTheme === 'dark' ? 'light' : 'dark');
}
// Kullanıcı bir tema seçmediyse telefonun/bilgisayarın açık-koyu ayarı izlenir.
const VX_THEME_MEDIA = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
function vxSavedTheme() {
  try { const t = localStorage.getItem(VX_THEME_STORAGE_KEY); return t === 'dark' || t === 'light' ? t : null; } catch (e) { return null; }
}
function loadVxTheme() {
  const saved = vxSavedTheme();
  setVxTheme(saved || (VX_THEME_MEDIA && VX_THEME_MEDIA.matches ? 'dark' : 'light'), false);
}
if (VX_THEME_MEDIA) {
  const onSystemTheme = e => { if (!vxSavedTheme()) setVxTheme(e.matches ? 'dark' : 'light', false); };
  if (VX_THEME_MEDIA.addEventListener) VX_THEME_MEDIA.addEventListener('change', onSystemTheme);
  else if (VX_THEME_MEDIA.addListener) VX_THEME_MEDIA.addListener(onSystemTheme);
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
  // Bölüm rengi: Kelimeler teal, Okuma hardal, Gramer mor, Pratik mercan (css/site.css).
  // Renk, üst menüde seçili görünen bölümü izler. Üst menüde yeri olmayan sayfalar
  // (sözlük, deyimler, kelime kökleri, cümle ameliyatı) site haritasındaki gruplarının rengini alır.
  const sec = { words: 'words', review: 'words', reading: 'reading', grammar: 'grammar', practice: 'practice' }[key]
    || { dict: 'words', idioms: 'words', morphology: 'words', autopsy: 'grammar' }[tabId];
  if (sec) document.documentElement.dataset.vxSec = sec;
  else delete document.documentElement.dataset.vxSec;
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
