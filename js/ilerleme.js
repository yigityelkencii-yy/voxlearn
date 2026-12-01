/* VoxLearn — Service worker kaydı, ses ön ısıtma, Bugün ve İlerleme sayfaları. */
// ==================== 10. SERVICE WORKER REGISTRATION (PWA) ====================
if ('serviceWorker' in navigator && (window.location.protocol === 'http:' || window.location.protocol === 'https:')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js')
      .then(reg => console.log('ServiceWorker registered with scope:', reg.scope))
      .catch(err => console.log('ServiceWorker registration note:', err));
  });
}


// Pre-warm Web Speech API Natural Voices
if ('speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}


// ==================== TODAY & PROGRESS WORKSPACE ENGINES ====================
function getHeatmapMap() {
  try { return JSON.parse(localStorage.getItem(STORAGE_HEATMAP_KEY) || '{}') || {}; } catch (e) { return {}; }
}

function getWeeklyMomentumStats() {
  const hMap = getHeatmapMap();
  let weeklyItems = 0;
  let activeDays = 0;
  const now = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const c = hMap[key] || 0;
    weeklyItems += c;
    if (c > 0) activeDays++;
  }
  return { weeklyItems, activeDays };
}

function dismissWelcomeNotice() {
  try { localStorage.setItem(STORAGE_WELCOME_SEEN_KEY, '1'); } catch (e) {}
  renderTodayView();
}

function startTodayRecommendedAction() {
  const dueCount = typeof getDueWords === 'function' ? getDueWords().length : 0;
  if (dueCount > 0) {
    openReviewQueue('due');
  } else if (learnSet.size > 0) {
    openReviewQueue('learn');
  } else {
    openLearnWords();
  }
}

function renderTodayView() {
  const container = document.getElementById('view-today');
  if (!container) return;

  // The entry point is a small atlas of the site, not a prescribed daily plan.
  container.innerHTML = `
    <header class="vx-explore-header">
      <h1 class="vx-explore-title">Neye göz atmak istersin?</h1>
      <p class="vx-explore-intro">İstediğin yerden başla.</p>
      <button type="button" class="vx-ask-search" onclick="openQuickDictSearch()"><span>⌕</span> Kelime ara</button>
    </header>

    <section class="vx-explore-list" aria-label="VoxLearn bölümleri">
      <button type="button" class="vx-explore-item" onclick="openLearnWords()">
        <span class="vx-explore-number">01</span>
        <span>
          <span class="vx-explore-name">Kelimeler</span>
          <span class="vx-explore-desc">Kelime, kalıp ve yakın anlamlar.</span>
        </span>
        <span class="vx-explore-link">Göz at</span>
      </button>
      <button type="button" class="vx-explore-item" onclick="selectMode('reading')">
        <span class="vx-explore-number">02</span>
        <span>
          <span class="vx-explore-name">Okuma</span>
          <span class="vx-explore-desc">Kısa metinler ve işaretli kelimeler.</span>
        </span>
        <span class="vx-explore-link">Bir metin aç</span>
      </button>
      <button type="button" class="vx-explore-item" onclick="openGrammarGuide()">
        <span class="vx-explore-number">03</span>
        <span>
          <span class="vx-explore-name">Yapılar</span>
          <span class="vx-explore-desc">Örnekler, karşılaştırmalar ve yapılar.</span>
        </span>
        <span class="vx-explore-link">Konulara bak</span>
      </button>
      <button type="button" class="vx-explore-item" onclick="selectMode('cloze')">
        <span class="vx-explore-number">04</span>
        <span>
          <span class="vx-explore-name">Pratik</span>
          <span class="vx-explore-desc">Kısa testler, eşleştirmeler ve denemeler.</span>
        </span>
        <span class="vx-explore-link">Birini seç</span>
      </button>
    </section>

    <footer class="vx-explore-footer">
      <button type="button" onclick="selectMode('idioms')">Deyimlere göz at</button>
      <button type="button" onclick="selectMode('morphology')">Kelime köklerini incele</button>
      <button type="button" onclick="toggleMistakeVaultModal()">Hata havuzu</button>
      <button type="button" onclick="selectMode('progress')">İlerlemeni gör</button>
      <button type="button" onclick="openWelcomeGuideFromMenu()">Rehber</button>
    </footer>
  `;
  return;

  const todayFormatted = new Intl.DateTimeFormat('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
  const dueWords = typeof getDueWords === 'function' ? getDueWords() : [];
  const dueCount = dueWords.length;
  const learnCount = learnSet.size;
  const vaultCount = mistakeVault.length;
  const { weeklyItems, activeDays } = getWeeklyMomentumStats();
  const lvlNames = { ALL: 'Tüm Seviyeler', A1: 'A1 Başlangıç', A2: 'A2 Temel', B1: 'B1 Orta', B2: 'B2 Yetkin', C1: 'C1 İleri', AWL: 'AWL Akademik', PV: 'Phrasal Verbs', CONF: 'Karışan İkizler' };
  const activeLvlName = lvlNames[activeLevelFilter] || activeLevelFilter;

  let heroEyebrow = 'ÖNERİLEN ÇALIŞMA';
  let heroTitle = '';
  let heroDesc = '';
  let heroBtnLabel = '';
  let heroSecondaryLabel = '';
  let heroSecondaryFn = '';

  const reviewTarget = dueCount > 0 ? dueCount : learnCount;
  if (reviewTarget > 0) {
    const mins = Math.max(2, Math.round(reviewTarget * 0.35));
    heroTitle = `${reviewTarget} kelime tekrar bekliyor · yaklaşık ${mins} dakika`;
    heroDesc = dueCount > 0
      ? 'Aralıklı tekrar zamanı gelen kelimeleri pekiştirerek kalıcı hafızaya taşıyın.'
      : 'Daha önce zorlandığınız kelimelerden oluşan kısa bir tekrar oturumuyla başlayın.';
    heroBtnLabel = 'Tekrarı Başlat →';
    heroSecondaryLabel = 'Yeni 20 kelime çalış';
    heroSecondaryFn = 'openLearnWords()';
  } else if (todayPracticed < dailyGoal) {
    const rem = Math.max(5, dailyGoal - todayPracticed);
    const mins = Math.max(3, Math.round(rem * 0.35));
    heroTitle = `${rem} kelimelik odak oturumu · yaklaşık ${mins} dakika`;
    heroDesc = `${activeLvlName} havuzundan sıradaki çalışma desteniz hazır. Anlam, bağlam ve örnek cümleyle ilerleyin.`;
    heroBtnLabel = 'Kelime Çalışmasına Başla →';
    heroSecondaryLabel = 'Okuma parçası aç';
    heroSecondaryFn = "selectMode('reading')";
  } else {
    heroTitle = 'Günlük kelime hedefiniz tamamlandı · Kısa bir okuma ile pekiştirin';
    heroDesc = 'Bugünkü hedefe ulaştınız. Bağlam içinde görmek için bir okuma metni veya boşluk doldurma testi çözebilirsiniz.';
    heroBtnLabel = 'Okuma Laboratuvarını Aç →';
    heroSecondaryLabel = 'Ek kelime çalış';
    heroSecondaryFn = 'openLearnWords()';
  }

  const heroClickFn = (reviewTarget === 0 && todayPracticed >= dailyGoal) ? "selectMode('reading')" : 'startTodayRecommendedAction()';

  let lastGrammarTitle = 'Dilbilgisi Konuları';
  let lastGrammarFn = "switchTab('grammar', true); setGrammarSubTab('topics');";
  try {
    const lastId = localStorage.getItem(STORAGE_GRAMMAR_LAST_KEY);
    if (lastId && typeof findGrammarTopic === 'function') {
      const info = findGrammarTopic(lastId);
      if (info && info.topic) {
        lastGrammarTitle = `${info.lvl} · ${info.topic.title}`;
        lastGrammarFn = `switchTab('grammar', true); openGrammarLesson('${lastId}');`;
      }
    }
  } catch (e) {}

  let welcomeSeen = false;
  try { welcomeSeen = localStorage.getItem(STORAGE_WELCOME_SEEN_KEY) === '1'; } catch (e) {}

  const goalPct = Math.min(100, Math.round((todayPracticed / Math.max(1, dailyGoal)) * 100));

  container.innerHTML = `
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
      <div>
        <div class="text-xs font-medium text-[#687885] capitalize">${todayFormatted}</div>
        <h1 class="text-2xl sm:text-[28px] font-bold text-[#142330] tracking-tight mt-0.5">Bugün</h1>
      </div>
      <div class="flex items-center gap-2">
        <button type="button" onclick="openLevelPickerModal()" class="px-3 py-1.5 rounded-lg bg-white border border-[#DFDBD2] hover:border-[#C5BFB3] text-xs font-medium text-[#142330] transition">
          Kur: <span class="font-semibold text-[#165B68]">${activeLvlName}</span> · Değiştir
        </button>
      </div>
    </div>

    ${!welcomeSeen ? `
    <div class="p-4 rounded-xl bg-[#E5F0F2] border border-[#BBD6DC] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
      <div class="space-y-0.5">
        <div class="font-semibold text-[#142330]">Seviyenize uygun çalışma kurunu belirleyin</div>
        <div class="text-[#465866]">2 dakikalık teşhis testiyle A1–C1 veya AWL hedefinizi otomatik ayarlayabilirsiniz.</div>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <button type="button" onclick="openLearnerTrackModal()" class="px-3 py-1.5 rounded-lg bg-[#165B68] text-white font-semibold hover:bg-[#0F4550] transition">Seviyemi Belirle</button>
        <button type="button" onclick="dismissWelcomeNotice()" class="px-2.5 py-1.5 rounded-lg text-[#465866] hover:text-[#142330]">Gizle</button>
      </div>
    </div>` : ''}

    <!-- Primary Action Sheet ("Bugün ne çalışmalıyım?") -->
    <div class="bg-white border border-[#DFDBD2] rounded-2xl p-6 sm:p-7 shadow-[var(--shadow-sheet)] space-y-5">
      <div class="space-y-1.5">
        <div class="text-[11px] font-semibold uppercase tracking-wider text-[#165B68]">${heroEyebrow}</div>
        <h2 class="text-xl sm:text-2xl font-bold text-[#142330] leading-snug">${heroTitle}</h2>
        <p class="text-sm text-[#465866] leading-relaxed max-w-2xl">${heroDesc}</p>
      </div>

      <div class="flex flex-wrap items-center gap-3 pt-1">
        <button type="button" onclick="${heroClickFn}" class="px-5 py-2.5 rounded-xl vx-btn-primary text-sm">
          ${heroBtnLabel}
        </button>
        <button type="button" onclick="${heroSecondaryFn}" class="px-4 py-2.5 rounded-xl vx-btn-secondary text-sm font-medium">
          ${heroSecondaryLabel}
        </button>
      </div>

      <div class="pt-4 border-t border-[#ECE9E1] flex items-center justify-between gap-4 text-xs">
        <span class="text-[#465866]">Bugünkü odak ilerlemesi</span>
        <div class="flex items-center gap-3 flex-1 max-w-xs">
          <div class="flex-1 bg-[#ECE9E1] h-1.5 rounded-full overflow-hidden">
            <div class="bg-[#165B68] h-full rounded-full transition-all duration-300" style="width: ${goalPct}%;"></div>
          </div>
          <span class="font-semibold text-[#142330] tabular-nums shrink-0">${todayPracticed} / ${dailyGoal}</span>
        </div>
      </div>
    </div>

    <!-- Daily Structured Plan (Clean Hairline List) -->
    <div class="space-y-2.5">
      <div class="text-[11px] font-semibold uppercase tracking-wider text-[#687885] px-1">Günlük Çalışma Planı</div>
      <div class="bg-white border border-[#DFDBD2] rounded-2xl divide-y divide-[#ECE9E1] overflow-hidden">
        <div class="p-4 sm:px-5 flex items-center justify-between gap-4 hover:bg-[#F7F6F2]/60 transition">
          <div class="min-w-0">
            <div class="text-sm font-semibold text-[#142330]">Kelime Tekrarı ve Yeni Deste</div>
            <div class="text-xs text-[#687885] mt-0.5">${learnCount > 0 ? `${learnCount} kelime tekrar kuyruğunda · 20'lik çalışma destesi hazır` : `${activeLvlName} · 20 kelimelik odaklı deste`}</div>
          </div>
          <button type="button" onclick="openLearnWords()" class="px-3.5 py-1.5 rounded-lg vx-btn-secondary text-xs font-semibold shrink-0">Başla</button>
        </div>

        <div class="p-4 sm:px-5 flex items-center justify-between gap-4 hover:bg-[#F7F6F2]/60 transition">
          <div class="min-w-0">
            <div class="text-sm font-semibold text-[#142330]">Akademik Okuma ve Anlama</div>
            <div class="text-xs text-[#687885] mt-0.5">Kademeli metin okuma, kelime analizi ve 4 anlama sorusu · ~5 dk</div>
          </div>
          <button type="button" onclick="selectMode('reading')" class="px-3.5 py-1.5 rounded-lg vx-btn-secondary text-xs font-semibold shrink-0">Metni Aç</button>
        </div>

        <div class="p-4 sm:px-5 flex items-center justify-between gap-4 hover:bg-[#F7F6F2]/60 transition">
          <div class="min-w-0">
            <div class="text-sm font-semibold text-[#142330]">Dilbilgisi ve Yapı Pratiği</div>
            <div class="text-xs text-[#687885] mt-0.5 truncate">${escapeHtmlAttr(lastGrammarTitle)} · Kural, örnek ve cümle kurma</div>
          </div>
          <button type="button" onclick="${lastGrammarFn}" class="px-3.5 py-1.5 rounded-lg vx-btn-secondary text-xs font-semibold shrink-0">Çalış</button>
        </div>

        <div class="p-4 sm:px-5 flex items-center justify-between gap-4 hover:bg-[#F7F6F2]/60 transition">
          <div class="min-w-0">
            <div class="text-sm font-semibold text-[#142330]">${vaultCount > 0 ? 'Hata Havuzu Telafisi' : 'Cümle İçi Boşluk Doldurma'}</div>
            <div class="text-xs text-[#687885] mt-0.5">${vaultCount > 0 ? `${vaultCount} hata kaydı tekrar gözden geçirmeyi bekliyor` : '10 soruluk bağlam içi kelime pratiği · ~4 dk'}</div>
          </div>
          <button type="button" onclick="${vaultCount > 0 ? 'toggleMistakeVaultModal()' : "selectMode('cloze')"}" class="px-3.5 py-1.5 rounded-lg vx-btn-secondary text-xs font-semibold shrink-0">${vaultCount > 0 ? 'Gözden Geçir' : 'Pratik Yap'}</button>
        </div>
      </div>
    </div>

    <!-- Quiet Weekly Summary -->
    <div class="space-y-2.5 pt-1">
      <div class="flex items-center justify-between px-1">
        <span class="text-[11px] font-semibold uppercase tracking-wider text-[#687885]">Haftalık Özet</span>
        <button type="button" onclick="selectMode('progress')" class="text-xs font-medium text-[#165B68] hover:underline">Tüm istatistikler →</button>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div class="p-4 rounded-xl bg-white border border-[#DFDBD2]">
          <div class="text-xs text-[#687885]">Bu Hafta</div>
          <div class="text-xl font-bold text-[#142330] tabular-nums mt-1">${weeklyItems} <span class="text-xs font-normal text-[#687885]">etkileşim</span></div>
          <div class="text-[11px] text-[#687885] mt-0.5">${activeDays} aktif gün</div>
        </div>
        <div class="p-4 rounded-xl bg-white border border-[#DFDBD2]">
          <div class="text-xs text-[#687885]">Öğrenilen Kelime</div>
          <div class="text-xl font-bold text-[#142330] tabular-nums mt-1">${knownSet.size.toLocaleString('tr-TR')}</div>
          <div class="text-[11px] text-[#687885] mt-0.5">Toplam ${allWords.length.toLocaleString('tr-TR')} içinde</div>
        </div>
        <div class="p-4 rounded-xl bg-white border border-[#DFDBD2]">
          <div class="text-xs text-[#687885]">Tekrar Kuyruğu</div>
          <div class="text-xl font-bold text-[#9E3F2E] tabular-nums mt-1">${learnCount.toLocaleString('tr-TR')}</div>
          <div class="text-[11px] text-[#687885] mt-0.5">Pekiştirilecek</div>
        </div>
        <div class="p-4 rounded-xl bg-white border border-[#DFDBD2]">
          <div class="text-xs text-[#687885]">Hata Havuzu</div>
          <div class="text-xl font-bold text-[#142330] tabular-nums mt-1">${vaultCount}</div>
          <div class="text-[11px] text-[#687885] mt-0.5">Kayıtlı soru/kelime</div>
        </div>
      </div>
    </div>
  `;
}

function renderProgressView() {
  const container = document.getElementById('view-progress');
  if (!container) return;

  const { weeklyItems, activeDays } = getWeeklyMomentumStats();
  const totalWords = allWords.length || 1;
  const knownPct = Math.round((knownSet.size / totalWords) * 100);
  const bestExam = parseInt(localStorage.getItem(STORAGE_EXAM_BEST_KEY) || '0', 10);
  const dictionCount = parseInt(localStorage.getItem(STORAGE_DICTION_COUNT_KEY) || '0', 10);
  const upgradesCount = parseInt(localStorage.getItem(STORAGE_UPGRADES_COUNT_KEY) || '0', 10);

  // CEFR Breakdown
  const cefrLevels = ['A1', 'A2', 'B1', 'B2', 'C1', 'AWL'];
  const cefrRows = cefrLevels.map(lvl => {
    const subset = lvl === 'AWL' ? allWords.filter(w => w.isAwl) : allWords.filter(w => w.lvl === lvl);
    const tot = subset.length || 1;
    const kn = subset.filter(w => knownSet.has(w.w)).length;
    const lr = subset.filter(w => learnSet.has(w.w)).length;
    const pct = Math.round((kn / tot) * 100);
    return { lvl, tot, kn, lr, pct };
  });

  // Leitner distribution
  const boxCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  allWords.forEach(w => {
    const entry = leitnerBoxes[w.w];
    if (entry && entry.box >= 1 && entry.box <= 5) boxCounts[entry.box]++;
    else if (learnSet.has(w.w)) boxCounts[1]++;
  });
  const boxLabels = {
    1: '1. Gün · Başlangıç',
    2: '2. Aşama · 2 Gün',
    3: '3. Aşama · 4 Gün',
    4: '4. Aşama · 7 Gün',
    5: 'Kalıcı · 15+ Gün'
  };

  // Weak Areas Breakdown from mistakeVault
  const typeNames = {
    word: 'Kelime Kartları',
    cloze: 'Boşluk Doldurma',
    quiz: 'Kelime Testi',
    verbforms: 'Fiil Çekimi & Gramer',
    grammar: 'Dilbilgisi',
    reading: 'Okuma Anlama',
    exam: 'Deneme Sınavı',
    colloc: 'Edat & Phrasal',
    idiom: 'Deyimler'
  };
  const weakGroups = {};
  (mistakeVault || []).forEach(m => {
    const key = m.type || 'word';
    weakGroups[key] = (weakGroups[key] || 0) + 1;
  });
  const weakList = Object.entries(weakGroups).sort((a, b) => b[1] - a[1]);

  // 28-day calm rhythm grid
  const hMap = getHeatmapMap();
  const now = new Date();
  const days28 = [];
  for (let i = 27; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const dateKey = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const count = hMap[dateKey] || 0;
    let bg = '#ECE9E1';
    if (count >= 25) bg = '#165B68';
    else if (count >= 12) bg = '#488B98';
    else if (count >= 5) bg = '#8EBDC6';
    else if (count >= 1) bg = '#C9E1E6';
    days28.push({ dateKey, count, bg });
  }

  container.innerHTML = `
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
      <div>
        <div class="text-xs font-medium text-[#687885]">Çalışma Analizi & Kayıtlar</div>
        <h1 class="text-2xl sm:text-[28px] font-bold text-[#142330] tracking-tight mt-0.5">İlerleme</h1>
      </div>
      <div class="text-xs text-[#687885]">
        Son 7 günde <strong class="text-[#142330]">${activeDays} gün</strong> çalışıldı.
      </div>
    </div>

    <!-- 4 Core Honest Metrics -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
      <div class="p-4 rounded-xl bg-white border border-[#DFDBD2]">
        <div class="text-xs text-[#687885]">Bu Hafta</div>
        <div class="text-2xl font-bold text-[#142330] tabular-nums mt-1">${weeklyItems}</div>
        <div class="text-[11px] text-[#687885] mt-0.5">${activeDays} / 7 günde çalışma</div>
      </div>
      <div class="p-4 rounded-xl bg-white border border-[#DFDBD2]">
        <div class="text-xs text-[#687885]">Kalıcılaşan Kelime</div>
        <div class="text-2xl font-bold text-[#165B68] tabular-nums mt-1">${knownSet.size.toLocaleString('tr-TR')}</div>
        <div class="text-[11px] text-[#687885] mt-0.5">Müfredatın %${knownPct}'i</div>
      </div>
      <div class="p-4 rounded-xl bg-white border border-[#DFDBD2]">
        <div class="text-xs text-[#687885]">Tekrar Listesi</div>
        <div class="text-2xl font-bold text-[#9E3F2E] tabular-nums mt-1">${learnSet.size.toLocaleString('tr-TR')}</div>
        <div class="text-[11px] text-[#687885] mt-0.5"><button type="button" onclick="openReviewQueue('learn')" class="text-[#165B68] hover:underline">Tekrara geç →</button></div>
      </div>
      <div class="p-4 rounded-xl bg-white border border-[#DFDBD2]">
        <div class="text-xs text-[#687885]">Sınav & Pratik</div>
        <div class="text-2xl font-bold text-[#142330] tabular-nums mt-1">${bestExam > 0 ? bestExam + ' / 100' : '—'}</div>
        <div class="text-[11px] text-[#687885] mt-0.5">Dikte: ${dictionCount} · Yükseltme: ${upgradesCount}</div>
      </div>
    </div>

    <!-- Two Column Breakdown: CEFR Mastery & Weak Areas -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div class="lg:col-span-7 bg-white border border-[#DFDBD2] rounded-2xl p-5 sm:p-6 space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="text-sm font-bold text-[#142330]">Seviyelere Göre Kelime Hakimiyeti</h2>
          <span class="text-xs text-[#687885]">Bilinen / Toplam</span>
        </div>
        <div class="space-y-3">
          ${cefrRows.map(r => `
            <div class="space-y-1">
              <div class="flex items-center justify-between text-xs">
                <span class="font-semibold text-[#142330]">${r.lvl}</span>
                <span class="text-[#687885] tabular-nums">${r.kn} / ${r.tot} (%${r.pct})${r.lr ? ` · ${r.lr} tekrarda` : ''}</span>
              </div>
              <div class="w-full h-2 rounded-full bg-[#ECE9E1] overflow-hidden">
                <div class="h-full bg-[#165B68] rounded-full transition-all" style="width: ${r.pct}%;"></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="lg:col-span-5 bg-white border border-[#DFDBD2] rounded-2xl p-5 sm:p-6 space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="text-sm font-bold text-[#142330]">Odaklanılması Gereken Alanlar</h2>
          <span class="text-xs text-[#687885] tabular-nums">${mistakeVault.length} kayıt</span>
        </div>
        ${weakList.length === 0 ? `
          <p class="text-xs text-[#687885] leading-relaxed py-2">
            Şu anda hata havuzunda birikmiş kayıt bulunmuyor. Test ve kelime çalışmasında hata yaptıkça zayıf alanlar burada özetlenir.
          </p>
        ` : `
          <div class="divide-y divide-[#ECE9E1]">
            ${weakList.map(([k, cnt]) => `
              <div class="py-2 flex items-center justify-between text-xs">
                <span class="font-medium text-[#142330]">${typeNames[k] || k}</span>
                <span class="px-2 py-0.5 rounded bg-[#FAEEEC] text-[#9E3F2E] font-semibold tabular-nums">${cnt}</span>
              </div>
            `).join('')}
          </div>
          <button type="button" onclick="toggleMistakeVaultModal()" class="w-full py-2 rounded-xl vx-btn-secondary text-xs font-semibold">
            Hata Havuzunu İncele & Telafi Et
          </button>
        `}
      </div>
    </div>

    <!-- Leitner Distribution -->
    <div class="bg-white border border-[#DFDBD2] rounded-2xl p-5 sm:p-6 space-y-3">
      <div class="flex items-center justify-between">
        <h2 class="text-sm font-bold text-[#142330]">Aralıklı Tekrar (Leitner) Dağılımı</h2>
        <span class="text-xs text-[#687885]">Tıklayarak ilgili aşamayı çalışın</span>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        ${[1, 2, 3, 4, 5].map(b => `
          <button type="button" onclick="studySpecificLeitnerBox(${b}); switchTab('flashcards', true);" class="p-3 rounded-xl bg-[#F7F6F2] hover:bg-[#ECE9E1] border border-[#DFDBD2] text-left transition">
            <div class="text-lg font-bold text-[#142330] tabular-nums">${boxCounts[b].toLocaleString('tr-TR')}</div>
            <div class="text-[11px] text-[#687885] mt-0.5">${boxLabels[b]}</div>
          </button>
        `).join('')}
      </div>
    </div>

    <!-- 28-Day Rhythm + Daily Goal + Backup -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div class="lg:col-span-7 bg-white border border-[#DFDBD2] rounded-2xl p-5 sm:p-6 space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="text-sm font-bold text-[#142330]">Son 28 Gün Çalışma Ritmi</h2>
          <div class="flex items-center gap-1 text-[10px] text-[#687885]">
            <span>Az</span>
            <span class="w-2.5 h-2.5 rounded-sm bg-[#ECE9E1]"></span>
            <span class="w-2.5 h-2.5 rounded-sm bg-[#C9E1E6]"></span>
            <span class="w-2.5 h-2.5 rounded-sm bg-[#8EBDC6]"></span>
            <span class="w-2.5 h-2.5 rounded-sm bg-[#165B68]"></span>
            <span>Yoğun</span>
          </div>
        </div>
        <div class="grid grid-cols-7 gap-2">
          ${days28.map(d => `
            <div class="h-7 rounded-md border border-[#DFDBD2]/60 flex items-center justify-center text-[10px] tabular-nums ${d.count >= 12 ? 'text-[#142330]' : 'text-[#687885]'}" style="background-color: ${d.bg};" title="${d.dateKey}: ${d.count} etkileşim">
              ${d.count > 0 ? d.count : ''}
            </div>
          `).join('')}
        </div>
      </div>

      <div class="lg:col-span-5 bg-white border border-[#DFDBD2] rounded-2xl p-5 sm:p-6 space-y-4">
        <div class="space-y-2">
          <h2 class="text-sm font-bold text-[#142330]">Günlük Kelime Hedefi</h2>
          <div class="grid grid-cols-3 gap-2 text-xs">
            ${[10, 20, 40].map(g => `
              <button type="button" onclick="setDailyGoal(${g}); renderProgressView();" class="py-2 rounded-lg border font-semibold transition ${dailyGoal === g ? 'bg-[#165B68] text-white border-[#165B68]' : 'bg-[#F7F6F2] text-[#142330] border-[#DFDBD2] hover:bg-[#ECE9E1]'}">
                ${g} Kelime
              </button>
            `).join('')}
          </div>
        </div>

        <div class="space-y-2 pt-3 border-t border-[#ECE9E1]">
          <div class="text-xs font-semibold text-[#142330]">Yedekleme ve Veri Aktarımı</div>
          <p class="text-[11px] text-[#687885]">Tüm ilerlemeniz yalnızca bu tarayıcıda saklanır. Düzenli yedek almanız önerilir.</p>
          <div class="grid grid-cols-2 gap-2 pt-1">
            <button type="button" onclick="exportProgressJSON()" class="py-2 px-3 rounded-lg vx-btn-secondary text-xs font-medium">Yedeği İndir</button>
            <button type="button" onclick="document.getElementById('importBackupInput').click()" class="py-2 px-3 rounded-lg vx-btn-secondary text-xs font-medium">Geri Yükle</button>
          </div>
        </div>
      </div>
    </div>
  `;
}
