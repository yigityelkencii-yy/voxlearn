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

function renderTodayView() {
  const container = document.getElementById('view-today');
  if (!container) return;
  const due = typeof getDueWords === 'function' ? getDueWords().length : 0;

  // Giriş sayfası sitenin tamamının haritasıdır: her bölüm buradan tek dokunuşla açılır.
  container.innerHTML = `
    <header class="vx-explore-header">
      <h1 class="vx-explore-title">Neye göz atmak istersin?</h1>
      <p class="vx-explore-intro">İstediğin yerden başla. Her bölüm aşağıda, altında da içindekiler var.</p>
      <div class="vx-explore-actions">
        <button type="button" class="vx-ask-search" onclick="openQuickDictSearch()"><span>⌕</span> Kelime ara</button>
        ${due > 0 ? `<button type="button" class="vx-explore-due" onclick="openReviewQueue('due')"><b>${due.toLocaleString('tr-TR')}</b> kelimenin tekrar zamanı geldi</button>` : ''}
      </div>
    </header>

    <section class="vx-explore-list" aria-label="VoxLearn bölümleri">
      ${VX_SITE_MAP.map((g, i) => `
        <div class="vx-explore-group" data-vx-sec="${g.key}">
          <button type="button" class="vx-explore-item" onclick="vxSiteGo('${g.key}', -1)">
            <span class="vx-explore-number">${String(i + 1).padStart(2, '0')}</span>
            <span>
              <span class="vx-explore-name">${g.name}</span>
              <span class="vx-explore-desc">${g.desc}</span>
            </span>
            <span class="vx-explore-link">${g.link}</span>
          </button>
          ${vxSiteSubLinks(g)}
        </div>`).join('')}
    </section>

    <footer class="vx-explore-footer">${vxSiteExtrasLinks()}</footer>
  `;
  updateVxReviewCount();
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
