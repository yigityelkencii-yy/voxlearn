/* VoxLearn — Hata kasası ve düzensiz fiil blitz. */
// ==================== 18. MISTAKE VAULT (HATA KASASI) ENGINE ====================


let vaultPracticeIndex = 0;
let vaultPracticeActive = false;

function loadMistakeVault() {
  try {
    mistakeVault = JSON.parse(localStorage.getItem(STORAGE_VAULT_KEY) || '[]');
  } catch(e) {
    mistakeVault = [];
  }
  updateVaultBadgeUI();
}

function saveMistakeVault() {
  try {
    localStorage.setItem(STORAGE_VAULT_KEY, JSON.stringify(mistakeVault));
  } catch(e) {}
  updateVaultBadgeUI();
}

function updateVaultBadgeUI() {
  const count = mistakeVault.length;
  const navCountEl = document.getElementById('navVaultCount');
  const modalCountEl = document.getElementById('vaultBadgeCount');
  if (navCountEl) navCountEl.innerText = count;
  if (modalCountEl) modalCountEl.innerText = `${count} Hata`;
}

function addMistakeToVault(item) {
  if (!item) return;
  const exists = mistakeVault.some(m => {
    if (item.type && item.type !== 'word') {
      if (item.prompt && m.prompt && item.prompt.trim() === m.prompt.trim()) return true;
      return false;
    }
    if (item.word && m.word && item.word.toLowerCase().trim() === m.word.toLowerCase().trim()) return true;
    if (item.prompt && m.prompt && item.prompt.trim() === m.prompt.trim()) return true;
    return false;
  });
  if (exists) return;

  const newItem = {
    id: 'mv_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
    type: item.type || 'word',
    word: item.word || '',
    prompt: item.prompt || item.word || '',
    options: item.options || [],
    answer: item.answer || '',
    explanation: item.explanation || '',
    addedAt: Date.now()
  };
  mistakeVault.unshift(newItem);
  if (mistakeVault.length > 150) mistakeVault.pop();
  saveMistakeVault();
}

function removeMistakeFromVault(id) {
  mistakeVault = mistakeVault.filter(m => m.id !== id);
  saveMistakeVault();
  renderVaultList();
}

function removeMistakeFromVaultByWord(wordStr) {
  if (!wordStr) return;
  const lower = wordStr.toLowerCase().trim();
  const initLen = mistakeVault.length;
  mistakeVault = mistakeVault.filter(m => !m.word || m.word.toLowerCase().trim() !== lower);
  if (mistakeVault.length !== initLen) {
    saveMistakeVault();
    renderVaultList();
  }
}

function clearMistakeVault() {
  if (mistakeVault.length === 0) return;
  if (!confirm('Hata kasasındaki tüm kayıtları temizlemek istediğinize emin misiniz?')) return;
  mistakeVault = [];
  saveMistakeVault();
  renderVaultList();
}

function toggleMistakeVaultModal() {
  const modal = document.getElementById('mistakeVaultModal');
  if (!modal) return;
  modal.classList.toggle('hidden');
  if (!modal.classList.contains('hidden')) {
    const box = modal.querySelector('div');
    if (box) {
      box.classList.remove('modal-spring-box');
      void box.offsetWidth;
      box.classList.add('modal-spring-box');
    }
    vaultPracticeActive = false;
    const pArea = document.getElementById('vaultPracticeArea');
    const lArea = document.getElementById('vaultListArea');
    if (pArea) pArea.classList.add('hidden');
    if (lArea) lArea.classList.remove('hidden');
    renderVaultList();
  }
}

function renderVaultList() {
  const container = document.getElementById('vaultListArea');
  const btn = document.getElementById('btnStartVaultPractice');
  if (!container) return;

  if (mistakeVault.length === 0) {
    container.innerHTML = `
      <div class="p-8 text-center text-xs text-[#687885] space-y-2">
        <div class="text-3xl"></div>
        <div class="text-[#142330] font-medium">Hata Kasası Tertemiz!</div>
        <p>Quiz, Boşluk Doldurma ve Sınavlarda hata yaptıkça sorular burada listelenecek.</p>
      </div>
    `;
    if (btn) btn.disabled = true;
    return;
  }

  if (btn) btn.disabled = false;

  container.innerHTML = mistakeVault.map(m => {
    let typeBadge = '<span class="text-[9px] px-2 py-0.5 rounded bg-blue-500/20 text-[#2C4A7A] border border-[#BBD6DC] font-mono">Kelime</span>';
    if (m.type === 'quiz') typeBadge = '<span class="text-[9px] px-2 py-0.5 rounded bg-[#EEF0FA] text-[#4B3F72] border border-[#D1D5EB] font-mono">Test</span>';
    else if (m.type === 'cloze') typeBadge = '<span class="text-[9px] px-2 py-0.5 rounded bg-[#FDF4E7] text-[#945610] border border-[#EDD0A5] font-mono">Boşluk</span>';
    else if (m.type === 'exam') typeBadge = '<span class="text-[9px] px-2 py-0.5 rounded bg-[#E5F0F2] text-[#9E3F2E] border border-[#BBD6DC] font-mono">Sınav</span>';
    else if (m.type === 'reading') typeBadge = '<span class="text-[9px] px-2 py-0.5 rounded bg-[#FAEEEC] text-[#9E3F2E] border border-[#E8C2B9] font-mono">Okuma</span>';
    else if (m.type === 'colloc') typeBadge = '<span class="text-[9px] px-2 py-0.5 rounded bg-[#EAF5F0] text-[#1B6B4A] border border-[#B5DEC9] font-mono">Kalıp</span>';
    else if (m.type === 'idiom') typeBadge = '<span class="text-[9px] px-2 py-0.5 rounded bg-[#FDF4E7] text-[#945610] border border-[#EDD0A5] font-mono">Deyim</span>';
    else if (m.type === 'verbforms' || m.type === 'grammar') typeBadge = '<span class="text-[9px] px-2 py-0.5 rounded bg-[#E5F0F2] text-[#165B68] border border-[#BBD6DC] font-mono">Fiil Çekimi</span>';

    return `
      <div class="p-3 rounded-xl bg-[#F7F6F2] border border-[#DFDBD2] flex items-center justify-between gap-3 text-xs hover:border-[#DFDBD2] transition">
        <div class="space-y-1 flex-1 min-w-0">
          <div class="flex items-center gap-2">
            ${typeBadge}
            <strong class="text-[#142330] truncate font-medium">${escapeHtmlAttr(m.word || m.prompt.slice(0, 35))}</strong>
          </div>
          <div class="text-[#687885] truncate text-[11px]">${escapeHtmlAttr(m.prompt)}</div>
          <div class="text-[#1B6B4A] text-[11px] font-mono">Doğru: ${escapeHtmlAttr(m.answer)}</div>
        </div>
        <button onclick="removeMistakeFromVault('${m.id}')" title="Bu hatayı sil" class="p-2 rounded-lg text-[#687885] hover:text-[#B03535] hover:bg-[#ECE9E1] transition text-sm shrink-0" aria-label="Bu hatayı sil">
          <span class="vx-ic vx-ic-close" aria-hidden="true"></span>
        </button>
      </div>
    `;
  }).join('');
}

function startVaultPractice() {
  if (mistakeVault.length === 0) {
    showFloatingToast('Hata kasanız şu anda boş!');
    return;
  }
  vaultPracticeActive = true;
  vaultPracticeIndex = 0;
  const pArea = document.getElementById('vaultPracticeArea');
  const lArea = document.getElementById('vaultListArea');
  if (lArea) lArea.classList.add('hidden');
  if (pArea) pArea.classList.remove('hidden');
  renderVaultPracticeItem();
}

function studyVaultMistakesAsDeck() {
  if (!mistakeVault || mistakeVault.length === 0) {
    showFloatingToast('Hata kasanız şu anda boş!');
    return;
  }
  toggleMistakeVaultModal();
  switchTab('flashcards');
  setFcSource('vault', true);
  const lvlLabel = document.getElementById('fcActiveLevelLabel');
  if (lvlLabel) lvlLabel.innerText = `Hata Kasası (${currentBatchWords.length})`;
  showFloatingToast(`Hata Kasası Çalışması Başladı (${currentBatchWords.length} Kelime)`);
}

function renderVaultPracticeItem() {
  const pArea = document.getElementById('vaultPracticeArea');
  if (!pArea) return;

  if (vaultPracticeIndex >= mistakeVault.length) {
    pArea.innerHTML = `
      <div class="text-center p-6 space-y-3">
        <div class="text-4xl"></div>
        <h4 class="font-serif-hero text-xl font-bold text-[#142330]">Tebrikler! Telafi Turu Tamamlandı</h4>
        <p class="text-xs text-[#687885]">Kasadaki hatalarla yüzleştin ve zayıf noktalarını pekiştirdin.</p>
        <button onclick="toggleMistakeVaultModal()" class="px-5 py-2.5 rounded-xl btn-primary-glow text-xs font-medium">
          Kasaya Dön
        </button>
      </div>
    `;
    return;
  }

  const m = mistakeVault[vaultPracticeIndex];
  const pIndex = document.getElementById('vaultPracticeIndex');
  const pPrompt = document.getElementById('vaultPracticePrompt');
  const pFb = document.getElementById('vaultPracticeFeedback');
  const pNext = document.getElementById('vaultPracticeNextBtn');
  const optionsContainer = document.getElementById('vaultPracticeOptions');

  if (pIndex) pIndex.innerText = `Hata ${vaultPracticeIndex + 1} / ${mistakeVault.length}`;
  if (pPrompt) pPrompt.innerHTML = m.prompt;
  if (pFb) pFb.classList.add('hidden');
  if (pNext) pNext.classList.add('hidden');

  if (optionsContainer) {
    if (m.options && m.options.length > 0) {
      optionsContainer.innerHTML = m.options.map(opt => `
        <button onclick="answerVaultPractice(this.dataset.opt)" data-opt="${escapeHtmlAttr(opt)}" class="vault-opt-btn w-full p-3 rounded-xl border border-[#DFDBD2] bg-[#F7F6F2] hover:bg-[#ECE9E1] text-left text-xs font-medium text-[#142330] transition">
          ${escapeHtmlAttr(opt)}
        </button>
      `).join('');
    } else {
      optionsContainer.innerHTML = `
        <div class="p-4 rounded-xl bg-[#F7F6F2] border border-[#DFDBD2] text-center space-y-3">
          <div class="text-xs text-[#687885]">Cevabı hatırla ve kontrol et:</div>
          <div id="vaultHiddenAnswer" class="hidden text-base font-bold text-[#1B6B4A] py-1 font-mono">${escapeHtmlAttr(m.answer)}</div>
          <button id="vaultRevealBtn" onclick="revealVaultWordAnswer()" class="px-4 py-2 rounded-xl btn-glass-subtle text-xs text-[#465866] hover:text-[#142330]">
            <span class="vx-ic vx-ic-eye" aria-hidden="true"></span> Doğru Cevabı Göster
          </button>
          <div id="vaultResolveBtns" class="hidden flex items-center justify-center gap-2 pt-1">
            <button onclick="answerVaultPractice(this.dataset.opt)" data-opt="${escapeHtmlAttr(m.answer)}" class="px-4 py-2 rounded-xl btn-emerald-tactile text-xs font-medium">
              Hatırladım (Kasadan Sil)
            </button>
            <button onclick="skipVaultWordAnswer()" class="px-4 py-2 rounded-xl btn-rose-tactile text-xs font-medium">
              Hâlâ Zor (Kasada Tut)
            </button>
          </div>
        </div>
      `;
    }
  }
}

function revealVaultWordAnswer() {
  const ans = document.getElementById('vaultHiddenAnswer');
  const rev = document.getElementById('vaultRevealBtn');
  const res = document.getElementById('vaultResolveBtns');
  if (ans) ans.classList.remove('hidden');
  if (rev) rev.classList.add('hidden');
  if (res) res.classList.remove('hidden');
}

function skipVaultWordAnswer() {
  vaultPracticeIndex++;
  renderVaultPracticeItem();
}

function normalizeVaultAnswer(str) {
  if (!str) return '';
  return String(str).trim().toLowerCase();
}

function checkVaultMatch(chosen, answer) {
  const c = normalizeVaultAnswer(chosen);
  const a = normalizeVaultAnswer(answer);
  if (!c || !a) return false;
  if (c === a) return true;

  // Extract option keys (e.g. "a) apple" -> key "a", text "apple")
  const cKeyMatch = c.match(/^([a-d])[\)\.\:\-\s]\s*(.*)$/);
  const aKeyMatch = a.match(/^([a-d])[\)\.\:\-\s]\s*(.*)$/);

  const cKey = cKeyMatch ? cKeyMatch[1] : (['a', 'b', 'c', 'd'].includes(c) ? c : '');
  const cText = cKeyMatch ? cKeyMatch[2].trim() : (['a', 'b', 'c', 'd'].includes(c) ? '' : c);

  const aKey = aKeyMatch ? aKeyMatch[1] : (['a', 'b', 'c', 'd'].includes(a) ? a : '');
  const aText = aKeyMatch ? aKeyMatch[2].trim() : (['a', 'b', 'c', 'd'].includes(a) ? '' : a);

  if (aKey && cKey && aKey === cKey) return true;
  if (aText && cText && (aText === cText || cText.includes(aText) || aText.includes(cText))) return true;

  return false;
}

function getVaultDisplayAnswer(m) {
  if (!m) return '';
  if (m.options && m.options.length > 0) {
    const match = m.options.find(opt => checkVaultMatch(opt, m.answer));
    if (match) return match;
  }
  return m.answer || '';
}

function answerVaultPractice(chosen) {
  const m = mistakeVault[vaultPracticeIndex];
  if (!m) return;
  const isCorrect = checkVaultMatch(chosen, m.answer);
  const feedback = document.getElementById('vaultPracticeFeedback');

  if (isCorrect) {
    if (feedback) {
      feedback.className = 'text-xs p-3 rounded-lg bg-[#EAF5F0] border border-[#B5DEC9] text-[#1B6B4A]';
      feedback.innerHTML = `<strong>Muhteşem!</strong> Bu hata kasadan silindi. ${escapeHtmlAttr(m.explanation || '')}`;
      feedback.classList.remove('hidden');
    }
    mistakeVault.splice(vaultPracticeIndex, 1);
    saveMistakeVault();
  } else {
    const displayAns = getVaultDisplayAnswer(m);
    if (feedback) {
      feedback.className = 'text-xs p-3 rounded-lg bg-[#E5F0F2] border border-[#BBD6DC] text-[#9E3F2E]';
      feedback.innerHTML = `<strong>Yanlış Cevap.</strong> Doğrusu: <strong>${escapeHtmlAttr(displayAns)}</strong>. ${escapeHtmlAttr(m.explanation || '')}`;
      feedback.classList.remove('hidden');
    }
    vaultPracticeIndex++;
  }

  document.querySelectorAll('.vault-opt-btn').forEach(b => b.disabled = true);
  const nextBtn = document.getElementById('vaultPracticeNextBtn');
  if (nextBtn) nextBtn.classList.remove('hidden');
}

function nextVaultPracticeItem() {
  renderVaultPracticeItem();
}

// ==================== 19. IRREGULAR VERBS 60-SEC BLITZ ENGINE ====================
let blitzTimer = 60;
let blitzInterval = null;
let blitzCorrect = 0;
let blitzWrong = 0;
let blitzCurrentIndex = 0;
let blitzShuffledPool = [];

function startIrregularBlitz() {
  clearInterval(blitzInterval);
  blitzTimer = 60;
  blitzCorrect = 0;
  blitzWrong = 0;
  blitzCurrentIndex = 0;

  blitzShuffledPool = [...irregularVerbsData].sort(() => Math.random() - 0.5);

  const pArea = document.getElementById('blitzActivePlayArea');
  const scArea = document.getElementById('blitzScorecardArea');
  const modal = document.getElementById('irregularBlitzModal');
  if (pArea) pArea.classList.remove('hidden');
  if (scArea) scArea.classList.add('hidden');
  if (modal) modal.classList.remove('hidden');

  updateBlitzTimerDisplay();
  renderBlitzQuestion();

  blitzInterval = setInterval(() => {
    blitzTimer--;
    updateBlitzTimerDisplay();
    if (blitzTimer <= 0) {
      finishIrregularBlitz();
    }
  }, 1000);
}

function updateBlitzTimerDisplay() {
  const t = document.getElementById('blitzTimerDisplay');
  const c = document.getElementById('blitzCorrectCount');
  const w = document.getElementById('blitzWrongCount');
  if (t) t.innerText = blitzTimer + 's';
  if (c) c.innerText = blitzCorrect;
  if (w) w.innerText = blitzWrong;
}

function closeIrregularBlitz() {
  clearInterval(blitzInterval);
  const modal = document.getElementById('irregularBlitzModal');
  if (modal) modal.classList.add('hidden');
}

let blitzAnswerLocked = false;

function renderBlitzQuestion() {
  if (blitzCurrentIndex >= blitzShuffledPool.length) {
    blitzCurrentIndex = 0;
    blitzShuffledPool.sort(() => Math.random() - 0.5);
  }
  const v = blitzShuffledPool[blitzCurrentIndex];
  if (!v) return;

  const v1El = document.getElementById('blitzV1Word');
  const v1Tr = document.getElementById('blitzV1Tr');
  if (v1El) v1El.innerText = v.v1;
  if (v1Tr) v1Tr.innerText = `(${v.tr})`;

  const correctForm = `${v.v2} - ${v.v3}`.trim();
  const optionSet = new Set([correctForm]);

  // Benzersiz 4 şık üretimi: Diğer fiillerin v2-v3 eşleşmelerini benzersiz havuza al
  const candidateForms = Array.from(new Set(
    irregularVerbsData
      .map(item => `${item.v2} - ${item.v3}`.trim())
      .filter(form => form && form !== correctForm)
  )).sort(() => Math.random() - 0.5);

  for (const form of candidateForms) {
    optionSet.add(form);
    if (optionSet.size >= 4) break;
  }

  const options = Array.from(optionSet).sort(() => Math.random() - 0.5);
  const grid = document.getElementById('blitzOptionsGrid');
  if (grid) {
    grid.innerHTML = options.map(opt => `
      <button onclick="handleBlitzAnswer('${escapeHtmlAttr(opt)}', '${escapeHtmlAttr(correctForm)}', this)" 
              class="blitz-opt-btn w-full p-3.5 rounded-xl border border-[#DFDBD2] bg-[#F7F6F2] hover:bg-[#ECE9E1] text-[#142330] font-mono font-semibold text-sm transition active:scale-98 shadow-sm">
        ${escapeHtmlAttr(opt)}
      </button>
    `).join('');
  }
}

function handleBlitzAnswer(chosen, correct, btnEl) {
  if (blitzAnswerLocked) return;
  blitzAnswerLocked = true;

  const isCorrect = chosen === correct;
  if (isCorrect) {
    blitzCorrect++;
    playAudioTone('success');
    triggerHaptic('success');
    if (btnEl) {
      btnEl.className = 'blitz-opt-btn w-full p-3.5 rounded-xl border border-[#1B6B4A] bg-[#EAF5F0] text-[#1B6B4A] font-mono font-semibold text-sm transition shadow-sm';
    }
  } else {
    blitzWrong++;
    playAudioTone('error');
    triggerHaptic('error');
    if (btnEl) {
      btnEl.className = 'blitz-opt-btn w-full p-3.5 rounded-xl border border-[#165B68] bg-[#E5F0F2] text-[#9E3F2E] font-mono font-semibold text-sm transition shadow-sm';
    }
  }

  updateBlitzTimerDisplay();

  setTimeout(() => {
    blitzCurrentIndex++;
    blitzAnswerLocked = false;
    renderBlitzQuestion();
  }, 180);
}

function finishIrregularBlitz() {
  clearInterval(blitzInterval);
  const pArea = document.getElementById('blitzActivePlayArea');
  const scArea = document.getElementById('blitzScorecardArea');
  if (pArea) pArea.classList.add('hidden');
  if (scArea) scArea.classList.remove('hidden');

  const c = document.getElementById('blitzFinalCorrect');
  const w = document.getElementById('blitzFinalWrong');
  const s = document.getElementById('blitzSummaryText');

  if (c) c.innerText = blitzCorrect;
  if (w) w.innerText = blitzWrong;

  const total = blitzCorrect + blitzWrong;
  const pct = total > 0 ? Math.round((blitzCorrect / total) * 100) : 0;
  if (s) s.innerText = `60 saniyede ${total} soru yanıtladın (%${pct} Doğruluk).`;

  if (blitzCorrect >= 10) triggerConfetti();
  logHeatmapActivity(Math.max(1, Math.round(blitzCorrect / 2)));
}
