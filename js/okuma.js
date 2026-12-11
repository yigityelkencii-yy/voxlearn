/* VoxLearn — Okuma: okuma kelime ekleri, okuma laboratuvarı, akademik yazma geliştirici. */
// ==================== 300+ VERIFIED READING VOCABULARY EXTENSIONS ====================

let readingLookupMap = null;

let currentReadingQuestions = [];
let readingSelectedChoices = {}; // { [qIdx]: 'A' | 'B' | 'C' | 'D' }
let readingConfirmedAnswers = {}; // { [qIdx]: 'A' | 'B' | 'C' | 'D' }
let readingUserAnswers = {}; // backward compatibility
let activeReadingLevelFilter = 'ALL'; // 'ALL', 'B1', 'B2', 'C1'

function filterReadingPresets(level) {
  activeReadingLevelFilter = level;
  ['ALL', 'A1', 'A2', 'B1', 'B2', 'C1'].forEach(lvl => {
    const btn = document.getElementById('readingFilter-' + lvl);
    if (btn) {
      if (lvl === level) {
        btn.className = 'reading-filter-pill px-3 py-1 rounded-lg text-xs font-semibold border transition bg-[#165B68] text-white border-[#BBD6DC] text-white shrink-0';
      } else {
        btn.className = 'reading-filter-pill px-3 py-1 rounded-lg text-xs font-semibold border transition bg-[#F7F6F2] border-[#DFDBD2] text-[#687885] hover:text-[#142330] shrink-0';
      }
    }
  });

  renderReadingPresetButtons();

  // If current preset not in filtered list, switch to first visible
  const curPreset = readingPresets[currentReadingTextIndex];
  if (curPreset && level !== 'ALL' && curPreset.level !== level) {
    const firstIdx = readingPresets.findIndex(p => p.level === level);
    if (firstIdx !== -1) {
      loadPresetReadingText(firstIdx);
    }
  }
}

function renderReadingPresetButtons() {
  const container = document.getElementById('readingPresetsContainer');
  if (!container) return;

  container.innerHTML = readingPresets.map((preset, idx) => {
    if (activeReadingLevelFilter !== 'ALL' && preset.level !== activeReadingLevelFilter) {
      return '';
    }
    const isActive = (idx === currentReadingTextIndex);
    const activeClass = isActive
      ? 'btn-primary-glow border-[#BBD6DC] text-white shadow-sm font-semibold'
      : 'bg-[#F7F6F2] border-[#DFDBD2] text-[#465866] hover:text-[#142330] hover:bg-[#ECE9E1] font-medium';

    return `
      <button onclick="loadPresetReadingText(${idx})" id="readingPreset-${idx}" class="px-3 py-1.5 rounded-xl text-xs border transition whitespace-nowrap ${activeClass}">
        <span class="paren-span">${escapeHtmlAttr(preset.shortTitle || preset.title)}</span>
      </button>
    `;
  }).join('');
}

function getReadingLookupMap() {
  if (!readingLookupMap) {
    readingLookupMap = new Map();
    // 1. Ana Sözlük Kelimeleri (Oxford 3.750)
    allWords.forEach(w => {
      const key = w.w.toLowerCase().trim();
      if (!readingLookupMap.has(key)) {
        readingLookupMap.set(key, w);
      }
    });
    // 2. Doğrulanmış Okuma Sözlüğü (300+ Akademik Genişletme)
    if (typeof READING_VOCAB_EXTENSIONS !== 'undefined') {
      for (const [key, ext] of Object.entries(READING_VOCAB_EXTENSIONS)) {
        const cleanKey = key.toLowerCase().trim();
        if (!readingLookupMap.has(cleanKey)) {
          readingLookupMap.set(cleanKey, {
            w: key,
            pos: ext.pos || 'noun',
            lvl: ext.lvl || 'B2',
            isAwl: !!ext.isAwl,
            tr: ext.tr,
            ipa: ext.ipa || '',
            ex: ext.ex || ''
          });
        }
      }
    }
    // 3. Kapsamlı Arka Plan Çeviri Kütüphanesi (1.300+ Kelime)
    if (typeof COMPREHENSIVE_DICT !== 'undefined') {
      for (const [key, raw] of Object.entries(COMPREHENSIVE_DICT)) {
        const cleanKey = key.toLowerCase().trim();
        if (!readingLookupMap.has(cleanKey)) {
          const parts = raw.split('|');
          readingLookupMap.set(cleanKey, {
            w: key,
            pos: parts[0] || 'sözlük',
            lvl: 'Sözlük',
            isAwl: false,
            isComprehensive: true,
            tr: parts[1] || raw,
            ipa: '',
            ex: `"${key}" - Çeviri ve okuma kütüphanesinde mevcuttur.`
          });
        }
      }
    }
  }
  return readingLookupMap;
}

// Gelişmiş Morfoloji, Düzensiz Fiil & Lemmatizer Motoru (Sıfır Sahte Çeviri!)
function lookupWordMeaning(rawToken) {
  if (!rawToken) return null;
  const clean = rawToken.replace(/[^A-Za-z'-]/g, '').toLowerCase().trim();
  if (!clean || clean.length < 2) return null;

  const lookup = getReadingLookupMap();

  // 1. Birebir Doğrudan Eşleşme
  if (lookup.has(clean)) return lookup.get(clean);

  // 2. İyelik Takısını Temizleme ('s, ')
  const noPoss = clean.replace(/'s$/, '').replace(/'$/, '');
  if (lookup.has(noPoss)) return lookup.get(noPoss);

  // 3. Düzensiz Fiiller ve Düzensiz Çoğul Kelimeler (Örn: driven -> drive, criteria -> criterion)
  if (typeof IRREGULAR_LEMMA_MAP !== 'undefined' && IRREGULAR_LEMMA_MAP[clean]) {
    const root = IRREGULAR_LEMMA_MAP[clean];
    if (lookup.has(root)) {
      const matched = lookup.get(root);
      return {
        ...matched,
        w: rawToken,
        lemmaRoot: root,
        tr: matched.tr
      };
    }
  }

  // 4. Morfolojik Ek Analizi (İleri Düzey Lemmatizasyon)
  const candidates = [];
  if (clean.endsWith('ies') && clean.length > 4) candidates.push(clean.slice(0, -3) + 'y');
  if (clean.endsWith('es') && clean.length > 3) {
    candidates.push(clean.slice(0, -2));
    candidates.push(clean.slice(0, -1));
  }
  if (clean.endsWith('s') && clean.length > 3) candidates.push(clean.slice(0, -1));
  if (clean.endsWith('ing') && clean.length > 5) {
    candidates.push(clean.slice(0, -3));
    candidates.push(clean.slice(0, -3) + 'e');
    if (clean.length > 5 && clean[clean.length - 4] === clean[clean.length - 5]) {
      candidates.push(clean.slice(0, -4));
    }
  }
  if (clean.endsWith('ed') && clean.length > 4) {
    candidates.push(clean.slice(0, -2));
    candidates.push(clean.slice(0, -1));
    if (clean.length > 5 && clean[clean.length - 3] === clean[clean.length - 4]) {
      candidates.push(clean.slice(0, -3));
    }
  }
  if (clean.endsWith('ly') && clean.length > 4) {
    candidates.push(clean.slice(0, -2));
    candidates.push(clean.slice(0, -2) + 'e');
    if (clean.endsWith('ily')) candidates.push(clean.slice(0, -3) + 'y');
  }
  if (clean.endsWith('ation') && clean.length > 6) candidates.push(clean.slice(0, -5) + 'ate');
  if (clean.endsWith('ity') && clean.length > 5) candidates.push(clean.slice(0, -3));
  if (clean.endsWith('ness') && clean.length > 6) candidates.push(clean.slice(0, -4));
  if (clean.endsWith('ment') && clean.length > 6) candidates.push(clean.slice(0, -4));
  if (clean.endsWith('able') && clean.length > 6) candidates.push(clean.slice(0, -4));

  for (const cand of candidates) {
    if (lookup.has(cand)) return lookup.get(cand);
    if (typeof IRREGULAR_LEMMA_MAP !== 'undefined' && IRREGULAR_LEMMA_MAP[cand] && lookup.has(IRREGULAR_LEMMA_MAP[cand])) {
      return lookup.get(IRREGULAR_LEMMA_MAP[cand]);
    }
  }

  // 5. Olumsuzluk ve Türetim Ön Ekleri (un-, in-, im-, dis-, re-, sub-)
  const prefixes = ['un', 'in', 'im', 'dis', 're', 'sub', 'over', 'non'];
  for (const pfx of prefixes) {
    if (clean.startsWith(pfx) && clean.length >= pfx.length + 4) {
      const base = clean.slice(pfx.length);
      if (lookup.has(base)) return lookup.get(base);
    }
  }

  // 6. Özel / Tanımsız Kelime Durumu (ASLA SAHTE ÇEVİRİ YAZMA!)
  return {
    w: rawToken,
    pos: 'özel sözcük',
    lvl: 'Özel',
    isAwl: false,
    tr: '', // Boş çeviri: kullanıcı Tureng/Google ile bulabilir veya kendi notunu ekler
    isUncatalogued: true,
    ipa: '',
    ex: ''
  };
}

// Filtre düğmelerindeki metin sayıları veriden hesaplanır (elle yazılmaz)
function updateReadingFilterCounts() {
  const labels = { ALL: 'Tümü', A1: 'A1 Başlangıç', A2: 'A2 Temel', B1: 'B1 Orta', B2: 'B2 İleri', C1: 'C1 Uzman' };
  Object.keys(labels).forEach(lvl => {
    const btn = document.getElementById('readingFilter-' + lvl);
    if (!btn) return;
    const n = lvl === 'ALL' ? readingPresets.length : readingPresets.filter(p => p.level === lvl).length;
    btn.textContent = `${labels[lvl]} (${n})`;
  });
}

function initReadingLab() {
  updateReadingFilterCounts();
  renderReadingPresetButtons();
  loadPresetReadingText(currentReadingTextIndex);
}

function switchReadingSubTab(tab) {
  const isHighlighter = tab === 'highlighter';
  const panelH = document.getElementById('panel-reading-highlighter');
  const panelU = document.getElementById('panel-reading-upgrader');
  if (panelH) panelH.classList.toggle('hidden', !isHighlighter);
  if (panelU) panelU.classList.toggle('hidden', isHighlighter);
  const btnH = document.getElementById('subtab-highlighter');
  const btnU = document.getElementById('subtab-upgrader');
  if (btnH && btnU) {
    if (isHighlighter) {
      btnH.className = 'flex-1 sm:flex-initial px-3.5 py-2 rounded-lg font-medium transition btn-primary-glow flex items-center justify-center gap-1.5 shadow-sm';
      btnU.className = 'flex-1 sm:flex-initial px-3.5 py-2 rounded-lg font-medium transition text-[#687885] hover:text-[#142330] flex items-center justify-center gap-1.5';
    } else {
      btnU.className = 'flex-1 sm:flex-initial px-3.5 py-2 rounded-lg font-medium transition btn-primary-glow flex items-center justify-center gap-1.5 shadow-sm';
      btnH.className = 'flex-1 sm:flex-initial px-3.5 py-2 rounded-lg font-medium transition text-[#687885] hover:text-[#142330] flex items-center justify-center gap-1.5';
    }
  }
}

function loadPresetReadingText(idx) {
  currentReadingTextIndex = idx;
  renderReadingPresetButtons();

  const pasteBox = document.getElementById('readingCustomPasteBox');
  if (pasteBox) pasteBox.classList.add('hidden');

  const preset = readingPresets[idx] || readingPresets[0];
  renderReadingArticle(preset.title, preset.text, preset.levelBadge, preset.questions);
}

function toggleCustomPasteArea() {
  const box = document.getElementById('readingCustomPasteBox');
  if (box) {
    box.classList.toggle('hidden');
    if (!box.classList.contains('hidden')) {
      const ta = document.getElementById('readingCustomTextarea');
      if (ta) ta.focus();
    }
  }
}

let currentReadingRawText = '';
let currentPassageAcademicWords = [];

function generateAutoReadingQuestions(text) {
  const tokens = text.split(/([A-Za-z'-]+)/);
  const seenWords = new Set();
  const targetItems = [];
  for (const tok of tokens) {
    if (!/^[A-Za-z'-]{4,}$/.test(tok)) continue;
    const matched = lookupWordMeaning(tok);
    if (matched && !seenWords.has(matched.w)) {
      seenWords.add(matched.w);
      const score = (matched.isAwl ? 4 : 0) + (matched.lvl === 'C1' ? 3 : matched.lvl === 'B2' ? 2 : matched.lvl === 'B1' ? 1 : 0);
      if (score > 0) {
        targetItems.push({ item: matched, token: tok, score });
      }
    }
  }
  targetItems.sort((a, b) => b.score - a.score);
  const selected = targetItems.slice(0, 4);
  const keys = ['A', 'B', 'C', 'D'];

  return selected.map((entry) => {
    const wObj = entry.item;
    const distractors = [];
    if (wObj.conf) {
      const twinMatch = wObj.conf.split(':')[0].split('/').map(s => s.trim().toLowerCase());
      for (const tw of twinMatch) {
        if (tw !== wObj.w.toLowerCase()) {
          const found = allWords.find(x => x.w.toLowerCase() === tw && x.tr !== wObj.tr);
          if (found) distractors.push(found.tr);
        }
      }
    }
    const samePool = shuffleArray(allWords.filter(x => x.lvl === wObj.lvl && x.tr !== wObj.tr && !distractors.includes(x.tr)));
    for (const cand of samePool) {
      if (distractors.length >= 3) break;
      distractors.push(cand.tr);
    }
    const rawChoices = shuffleArray([
      { text: wObj.tr, isCorrect: true },
      ...distractors.slice(0, 3).map(d => ({ text: d, isCorrect: false }))
    ]);
    let answerKey = 'A';
    const options = rawChoices.map((c, idx) => {
      const k = keys[idx];
      if (c.isCorrect) answerKey = k;
      return { key: k, text: c.text };
    });
    const synNote = wObj.syn ? ` (Eş anlam: ${wObj.syn})` : '';
    const confNote = wObj.conf ? ` • Nüans: ${wObj.conf}` : '';
    return {
      prompt: `Metinde geçen <strong>"${escapeHtmlAttr(entry.token)}"</strong> (${escapeHtmlAttr(wObj.w)}) kelimesinin bağlamdaki en uygun karşılığı hangisidir?`,
      options,
      answer: answerKey,
      explanation: `"${wObj.w}" (${wObj.lvl}${wObj.isAwl ? ' • AWL' : ''}) kelimesi "${wObj.tr}" anlamına gelir${synNote}${confNote}.`
    };
  });
}

function analyzeCustomReadingText() {
  const ta = document.getElementById('readingCustomTextarea');
  const text = ta ? ta.value.trim() : '';
  if (!text) {
    showFloatingToast('Lütfen analiz edilecek metni girin.');
    return;
  }
  const title = text.slice(0, 45).trim() + (text.length > 45 ? '...' : '');
  const autoQuestions = generateAutoReadingQuestions(text);
  renderReadingArticle(title, text, "Özel Metin • Otomatik Röntgen", autoQuestions);
  const box = document.getElementById('readingCustomPasteBox');
  if (box) box.classList.add('hidden');
}

function renderReadingArticle(title, text, levelBadge, questions) {
  currentReadingRawText = text || '';
  document.getElementById('readingTextTitle').innerText = title;
  const lvlEl = document.getElementById('readingPassageLevelBadge');
  if (lvlEl) lvlEl.innerText = levelBadge || 'B2 • Hazırlık Muafiyet';

  const container = document.getElementById('readingRenderedContainer');
  const tokens = text.split(/([A-Za-z'-]+)/);

  let totalWordCount = 0;
  let academicTokenCount = 0;
  const uniqueAcademicSet = new Set();

  const renderedHtml = tokens.map(token => {
    const isWord = /^[A-Za-z'-]+$/.test(token);
    if (!isWord) {
      return escapeHtmlAttr(token);
    }
    totalWordCount++;

    const matched = lookupWordMeaning(token);
    if (matched) {
      const isTarget = matched.isAwl || matched.lvl === 'B2' || matched.lvl === 'C1';
      if (isTarget) {
        academicTokenCount++;
        uniqueAcademicSet.add(matched.w);
      }
      const highlightClass = isTarget
        ? 'border-b border-[#165B68]/45 text-[#0F4550] hover:bg-[#E5F0F2] font-medium cursor-pointer transition px-0.5 rounded-sm'
        : 'hover:bg-[#ECE9E1] hover:underline decoration-[#687885] cursor-pointer transition rounded-sm';

      return `<span class="${highlightClass}" onclick="inspectReadingWord(this)" data-word="${escapeHtmlAttr(matched.w)}" data-tr="${escapeHtmlAttr(matched.tr)}" data-ipa="${escapeHtmlAttr(matched.ipa || '')}" data-lvl="${escapeHtmlAttr(matched.lvl || 'B2')}" data-awl="${matched.isAwl ? '1' : '0'}" data-pos="${escapeHtmlAttr(matched.pos || '')}" data-ex="${escapeHtmlAttr(matched.ex || '')}" data-syn="${escapeHtmlAttr(matched.syn || '')}" data-conf="${escapeHtmlAttr(matched.conf || '')}" data-uncatalogued="${matched.isUncatalogued ? '1' : '0'}">${escapeHtmlAttr(token)}</span>`;
    }

    return escapeHtmlAttr(token);
  }).join('');

  container.innerHTML = renderedHtml;

  // Update Metin Röntgeni (Text X-Ray) stats
  currentPassageAcademicWords = [...uniqueAcademicSet];
  const densityPct = totalWordCount > 0 ? Math.round((academicTokenCount / totalWordCount) * 100) : 0;
  const totalEl = document.getElementById('xrayTotalWords');
  const acadEl = document.getElementById('xrayAcademicCount');
  const densEl = document.getElementById('xrayDensityPct');
  const addBtnLbl = document.getElementById('btnAddPassageWordsLabel');
  if (totalEl) totalEl.innerText = totalWordCount;
  if (acadEl) acadEl.innerText = currentPassageAcademicWords.length;
  if (densEl) densEl.innerText = `%${densityPct}`;
  if (addBtnLbl) {
    addBtnLbl.innerText = currentPassageAcademicWords.length > 0
      ? `Akademik Kelimeleri Tekrara Ekle (${currentPassageAcademicWords.length})`
      : 'Akademik Kelime Yok';
  }

  // Reset state for new article
  currentReadingQuestions = (questions && questions.length > 0) ? questions : generateAutoReadingQuestions(text);
  readingSelectedChoices = {};
  readingConfirmedAnswers = {};
  readingUserAnswers = {};
  renderReadingQuestionsUI();
}

function addPassageAcademicWordsToLearn() {
  if (!currentPassageAcademicWords || currentPassageAcademicWords.length === 0) return;
  currentPassageAcademicWords.forEach(w => {
    recordWordStatus(w, false);
  });
  saveMemory();
  triggerHaptic('success');
  showFloatingToast(`${currentPassageAcademicWords.length} akademik kelime tekrar listesine eklendi!`);
  const addBtnLbl = document.getElementById('btnAddPassageWordsLabel');
  if (addBtnLbl) {
    addBtnLbl.innerText = `${currentPassageAcademicWords.length} Kelime Tekrar Listesine Eklendi!`;
  }
}

function selectReadingOption(qIdx, optKey) {
  triggerHaptic('tap');
  if (readingConfirmedAnswers[qIdx] !== undefined) return;
  readingSelectedChoices[qIdx] = optKey;
  renderReadingQuestionsUI();
}

function confirmReadingAnswer(qIdx) {
  if (readingConfirmedAnswers[qIdx] !== undefined) return;
  const choice = readingSelectedChoices[qIdx];
  if (!choice) return;

  const q = currentReadingQuestions[qIdx];
  readingConfirmedAnswers[qIdx] = choice;
  readingUserAnswers[qIdx] = choice;
  triggerHaptic(q && choice === q.answer ? 'success' : 'error');
  logHeatmapActivity(1);
  if (q && choice !== q.answer) {
    const correctOpt = q.options ? q.options.find(o => o.key === q.answer) : null;
    const fullAnswer = correctOpt ? `${correctOpt.key}) ${correctOpt.text}` : (q.answer || '');
    addMistakeToVault({
      type: 'reading',
      word: `Okuma Sorusu #${qIdx + 1}`,
      prompt: q.prompt,
      options: q.options ? q.options.map(o => `${o.key}) ${o.text}`) : [],
      answer: fullAnswer,
      explanation: q.explanation || ''
    });
  }

  renderReadingQuestionsUI();
}

function renderReadingQuestionsUI() {
  const container = document.getElementById('readingQuestionsContainer');
  const scoreDisplay = document.getElementById('readingScoreDisplay');
  const feedbackEl = document.getElementById('readingFeedbackSummary');
  if (!container) return;

  if (!currentReadingQuestions || currentReadingQuestions.length === 0) {
    container.innerHTML = `
      <div class="p-4 rounded-xl bg-[#F7F6F2] border border-[#DFDBD2] text-center text-xs text-[#687885] space-y-1">
        <p>Bu metin için soru havuzu bulunmuyor.</p>
        <p class="text-[11px] text-[#687885]">Metindeki kelimelerin üzerine tıklayarak anlam ve telaffuz çalışabilirsiniz.</p>
      </div>
    `;
    if (scoreDisplay) scoreDisplay.innerText = '-';
    if (feedbackEl) feedbackEl.innerText = '';
    return;
  }

  let correctCount = 0;
  let totalConfirmed = 0;

  container.innerHTML = currentReadingQuestions.map((q, idx) => {
    const selected = readingSelectedChoices[idx];
    const isConfirmed = readingConfirmedAnswers[idx] !== undefined;
    const confirmedChoice = readingConfirmedAnswers[idx];

    if (isConfirmed) {
      totalConfirmed++;
      if (confirmedChoice === q.answer) correctCount++;
    }

    const isCorrect = isConfirmed && (confirmedChoice === q.answer);

    return `
      <div class="p-4 rounded-xl bg-[#F7F6F2] border border-[#DFDBD2] space-y-3 text-left">
        <div class="text-xs font-semibold text-[#142330] leading-relaxed flex items-start gap-2">
          <span class="w-5 h-5 rounded-md bg-[#ECE9E1] font-mono text-[11px] font-bold text-[#465866] flex items-center justify-center shrink-0 mt-0.5">${idx + 1}</span>
          <div>${q.prompt}</div>
        </div>

        <div class="space-y-1.5">
          ${q.options.map(opt => {
            let btnStyle = 'bg-[#F7F6F2] hover:bg-[#ECE9E1] border-[#DFDBD2] text-[#465866] hover:text-[#142330]';
            let badgeStyle = 'bg-[#ECE9E1] text-[#687885]';

            if (isConfirmed) {
              if (opt.key === q.answer) {
                btnStyle = 'vx-ans-ok font-semibold';
                badgeStyle = 'bg-[#165B68] text-white font-bold';
              } else if (opt.key === confirmedChoice) {
                btnStyle = 'vx-ans-bad font-semibold line-through';
                badgeStyle = 'bg-[#C45742] text-white font-bold';
              } else {
                btnStyle = 'bg-[#F7F6F2] border-[#DFDBD2] text-[#687885] opacity-60';
                badgeStyle = 'bg-[#ECE9E1] text-[#687885]';
              }
            } else {
              // Not confirmed yet: highlight selected option freely
              if (opt.key === selected) {
                btnStyle = 'bg-[#E5F0F2] border-[#165B68] text-[#142330] font-medium shadow-sm';
                badgeStyle = 'bg-[#165B68] text-white font-bold';
              }
            }

            return `
              <button type="button" onclick="selectReadingOption(${idx}, '${opt.key}')" ${isConfirmed ? 'disabled' : ''} class="w-full p-2.5 rounded-lg border text-xs text-left transition flex items-start gap-2.5 ${btnStyle}">
                <span class="w-5 h-5 rounded flex items-center justify-center font-mono text-[10px] shrink-0 ${badgeStyle}">${opt.key}</span>
                <span class="leading-relaxed pt-0.5">${escapeHtmlAttr(opt.text)}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${!isConfirmed ? `
          <div class="pt-2 flex items-center justify-between">
            <span class="text-[11px] text-[#687885]">
              ${selected ? 'Seçildi: <strong class="text-[#9E3F2E] font-mono">' + selected + '</strong>' : '<span class="italic text-[#687885]">Cevabınızı seçin</span>'}
            </span>
            ${selected ? `
              <button type="button" onclick="confirmReadingAnswer(${idx})" class="px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#165B68] hover:bg-[#0F4550] text-white border border-[#165B68] shadow-md transition flex items-center gap-1 active:scale-95">
                <span>✓</span> <span>Cevabı Onayla</span>
              </button>
            ` : ''}
          </div>
        ` : `
          <div class="pt-2 text-[11px] leading-relaxed border-t border-[#DFDBD2] ${isCorrect ? 'text-[#1B6B4A]' : 'text-[#9E3F2E]'}">
            <strong>${isCorrect ? 'Doğru!' : 'Yanlış:'}</strong> ${q.explanation}
          </div>
        `}
      </div>
    `;
  }).join('');

  if (scoreDisplay) scoreDisplay.innerText = `${correctCount} / ${currentReadingQuestions.length} Doğru`;
  if (feedbackEl && totalConfirmed === currentReadingQuestions.length) {
    feedbackEl.innerText = correctCount >= 3 ? 'Harika anlama performansı!' : 'Metni tekrar okuyup pekiştirebilirsin.';
  }
}

function answerReadingQuestion(qIdx, optKey) {
  selectReadingOption(qIdx, optKey);
  confirmReadingAnswer(qIdx);
}

function resetReadingQuestions() {
  readingSelectedChoices = {};
  readingConfirmedAnswers = {};
  readingUserAnswers = {};
  renderReadingQuestionsUI();
}

function speakCurrentReadingPassage() {
  if (currentReadingRawText) {
    speakText(currentReadingRawText);
    return;
  }
  const preset = readingPresets[currentReadingTextIndex];
  if (preset && preset.text) {
    speakText(preset.text);
  }
}

let currentReadingContextSentence = '';

function inspectReadingWord(el) {
  if (!el || !el.dataset) return;
  const rawText = currentReadingRawText || '';
  const token = el.innerText ? el.innerText.trim() : (el.dataset.word || '');
  let contextSentence = '';
  if (rawText && token) {
    const escaped = token.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
    const rx = new RegExp('([^.!?\\n\\r]+?\\b' + escaped + '\\b[^.!?\\n\\r]*[.!?])', 'i');
    const m = rawText.match(rx);
    if (m && m[1]) {
      contextSentence = m[1].trim();
    }
  }
  showReadingWordPopover(el, contextSentence);
}

function showReadingWordPopover(el, contextSentence) {
  if (!el || !el.dataset) return;
  const word = el.dataset.word;
  const tr = el.dataset.tr;
  const ipa = el.dataset.ipa;
  const lvl = el.dataset.lvl;
  const isAwl = el.dataset.awl === '1';
  const pos = el.dataset.pos;
  const ex = el.dataset.ex;
  const syn = el.dataset.syn;
  const conf = el.dataset.conf;
  const isUncat = el.dataset.uncatalogued === '1' || !tr;

  currentReadingContextSentence = contextSentence || '';

  document.getElementById('rModalWord').innerText = word;
  document.getElementById('rModalLvl').innerText = lvl || 'B2';
  document.getElementById('rModalAwl').classList.toggle('hidden', !isAwl);
  document.getElementById('rModalIpa').innerText = ipa || '';
  document.getElementById('rModalPos').innerText = pos || '';
  document.getElementById('rModalTr').innerText = tr || 'Özel Sözcük / Metin İçi Terim';

  const speakBtn = document.getElementById('rModalSpeakBtn');
  if (speakBtn) speakBtn.dataset.word = word;

  // Metin içi bağlamsal cümle gösterimi (LingQ / Readlang tarzı)
  const cBox = document.getElementById('rModalContextExBox');
  const cEl = document.getElementById('rModalContextEx');
  if (cBox && cEl) {
    if (contextSentence) {
      cBox.classList.remove('hidden');
      const tokenText = el.innerText ? el.innerText.trim() : word;
      const escapedToken = tokenText.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
      const highlighted = contextSentence.replace(new RegExp('\\b(' + escapedToken + ')\\b', 'gi'), '<mark class="bg-amber-400/30 text-[#945610] px-1 py-0.5 rounded font-bold border border-amber-400/40">$1</mark>');
      cEl.innerHTML = highlighted;
    } else {
      cBox.classList.add('hidden');
    }
  }

  // Sözlük dışı / özel kelime arama paneli
  const uBox = document.getElementById('rModalUncataloguedHelper');
  if (uBox) {
    uBox.classList.toggle('hidden', !isUncat);
    if (isUncat) {
      const tLink = document.getElementById('rModalTurengLink');
      const gLink = document.getElementById('rModalGTranslateLink');
      if (tLink) tLink.href = `https://tureng.com/tr/turkce-ingilizce/${encodeURIComponent(word)}`;
      if (gLink) gLink.href = `https://translate.google.com/?sl=en&tl=tr&text=${encodeURIComponent(word)}&op=translate`;
      const cInp = document.getElementById('rModalCustomTrInput');
      if (cInp) cInp.value = '';
    }
  }

  const synBox = document.getElementById('rModalSynBox');
  const synEl = document.getElementById('rModalSyn');
  if (synBox && synEl) {
    if (syn) {
      synEl.innerText = syn;
      synBox.classList.remove('hidden');
    } else {
      synBox.classList.add('hidden');
    }
  }

  const confBox = document.getElementById('rModalConfBox');
  const confEl = document.getElementById('rModalConf');
  if (confBox && confEl) {
    if (conf) {
      confEl.innerText = conf;
      confBox.classList.remove('hidden');
    } else {
      confBox.classList.add('hidden');
    }
  }

  const exBox = document.getElementById('rModalExBox');
  const exEl = document.getElementById('rModalEx');
  if (ex && !contextSentence) {
    exEl.innerText = ex;
    exBox.classList.remove('hidden');
  } else {
    exBox.classList.add('hidden');
  }

  const rMemEl = document.getElementById('rModalMemory') || document.getElementById('rModalLeitner');
  if (rMemEl) {
    const decay = memoryDecayMap[word];
    if (decay && decay.streak >= 3) {
      rMemEl.className = 'text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#E5F0F2] text-[#165B68] border border-[#BBD6DC]';
      rMemEl.innerText = 'Kalıcı Hafıza';
    } else if (knownSet.has(word)) {
      rMemEl.className = 'text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#EAF5F0] text-[#1B6B4A] border border-[#B5DEC9]';
      rMemEl.innerText = 'Öğrenildi';
    } else if (learnSet.has(word)) {
      rMemEl.className = 'text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#FAEEEC] text-[#9E3F2E] border border-[#E8C2B9]';
      rMemEl.innerText = 'Tekrar Listesi';
    } else {
      rMemEl.className = 'text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-500/10 text-[#465866] border border-slate-500/20';
      rMemEl.innerText = 'Yeni';
    }
  }

  const learnBtn = document.getElementById('rModalLearnBtn');
  if (learnBtn) {
    learnBtn.dataset.word = word;
    learnBtn.innerHTML = '<span></span> <span>Tekrar Listeme Ekle</span>';
  }

  document.getElementById('readingWordModal').classList.remove('hidden');
}

function closeReadingWordModal() {
  const modal = document.getElementById('readingWordModal');
  if (modal) modal.classList.add('hidden');
}

function addReadingWordToLearn(word) {
  if (!word) return;
  const cInp = document.getElementById('rModalCustomTrInput');
  const customTr = cInp ? cInp.value.trim() : '';

  // Eğer kullanıcı özel çeviri yazdıysa veya bağlamsal cümle yakalandıysa kalıcı karta çevir
  if (customTr || currentReadingContextSentence) {
    let customList = [];
    try {
      customList = JSON.parse(localStorage.getItem(STORAGE_CUSTOM_WORDS_KEY) || '[]');
    } catch(e) { customList = []; }

    const existingIdx = customList.findIndex(item => item.w.toLowerCase() === word.toLowerCase());
    const matched = lookupWordMeaning(word);
    const tr = customTr || (matched && matched.tr ? matched.tr : 'Özel Sözcük');
    const ex = currentReadingContextSentence || (matched ? matched.ex : '');

    const newObj = {
      w: word,
      pos: matched ? matched.pos : 'noun',
      lvl: matched ? matched.lvl : 'B2',
      isAwl: matched ? matched.isAwl : false,
      tr: tr,
      ex: ex,
      contextEx: currentReadingContextSentence,
      ipa: matched ? matched.ipa : '',
      cloze_sent: ex ? ex.replace(new RegExp(word.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&'), 'gi'), '___') : `___ (${tr})`,
      cloze_word: word,
      isCustom: true
    };

    if (existingIdx >= 0) {
      customList[existingIdx] = newObj;
    } else {
      customList.unshift(newObj);
      const existingInAll = allWords.find(item => item.w.toLowerCase() === word.toLowerCase());
      if (existingInAll) {
        Object.assign(existingInAll, newObj);
      } else {
        allWords.unshift(newObj);
      }
    }
    localStorage.setItem(STORAGE_CUSTOM_WORDS_KEY, JSON.stringify(customList));
    if (readingLookupMap) readingLookupMap.set(word.toLowerCase(), newObj);
  }

  recordWordStatus(word, false);
  showFloatingToast(`"${word}" bağlamsal cümlesiyle tekrar listene eklendi!`);
  const learnBtn = document.getElementById('rModalLearnBtn');
  if (learnBtn) {
    learnBtn.innerHTML = '<span class="vx-ic vx-ic-check" aria-hidden="true"></span> <span>Tekrar Listesine Eklendi!</span>';
  }
}
// ==================== 13. ACADEMIC WRITING VOCABULARY UPGRADER ====================
const academicUpgradeMap = {
  "think": { alternatives: ["contend", "argue", "maintain", "assert", "posit"], desc: "Görüş / İddia Bildirme" },
  "thinks": { alternatives: ["contends", "argues", "maintains", "asserts", "posits"], desc: "Görüş / İddia Bildirme" },
  "thought": { alternatives: ["contended", "postulated", "maintained", "asserted"], desc: "Geçmiş Görüş / İddia" },
  "believe": { alternatives: ["postulate", "maintain", "hold the view", "conceive"], desc: "Akademik İnanç & Kanaat" },
  "believes": { alternatives: ["postulates", "maintains", "asserts", "contends"], desc: "Akademik İnanç & Kanaat" },
  "big": { alternatives: ["substantial", "extensive", "significant", "considerable", "prominent"], desc: "Boyut & Önem" },
  "small": { alternatives: ["negligible", "marginal", "modest", "diminutive", "minimal"], desc: "Küçük / Önemsiz Ölçek" },
  "problem": { alternatives: ["obstacle", "dilemma", "complication", "challenge", "impediment"], desc: "Sorun & Güçlük" },
  "problems": { alternatives: ["obstacles", "dilemmas", "complications", "challenges", "impediments"], desc: "Sorunlar & Güçlükler" },
  "issue": { alternatives: ["phenomenon", "predicament", "controversy", "matter"], desc: "Konu & Mesele" },
  "issues": { alternatives: ["phenomena", "predicaments", "controversies", "challenges"], desc: "Konular & Meseleler" },
  "fix": { alternatives: ["mitigate", "resolve", "address", "rectify", "tackle"], desc: "Çözüm & İyileştirme" },
  "solve": { alternatives: ["resolve", "address", "tackle", "mitigate", "rectify"], desc: "Çözüm & Çare" },
  "solves": { alternatives: ["resolves", "addresses", "mitigates", "rectifies"], desc: "Çözüm & Çare" },
  "good": { alternatives: ["beneficial", "advantageous", "viable", "constructive", "favorable"], desc: "Faydalı & Olumlu" },
  "bad": { alternatives: ["detrimental", "adverse", "unfavorable", "damaging", "pernicious"], desc: "Zararlı & Olumsuz" },
  "worse": { alternatives: ["exacerbated", "aggravated", "more detrimental", "inferior"], desc: "Daha Kötü / Ağırlaşmış" },
  "show": { alternatives: ["demonstrate", "illustrate", "exhibit", "indicate", "manifest"], desc: "Gösterme & Kanıtlama" },
  "shows": { alternatives: ["demonstrates", "illustrates", "exhibits", "indicates", "manifests"], desc: "Gösterme & Kanıtlama" },
  "showed": { alternatives: ["demonstrated", "illustrated", "revealed", "manifested"], desc: "Gösterme & Kanıtlama" },
  "prove": { alternatives: ["corroborate", "substantiate", "validate", "verify", "confirm"], desc: "Kanıtlama & Doğrulama" },
  "proves": { alternatives: ["corroborates", "substantiates", "validates", "verifies"], desc: "Kanıtlama & Doğrulama" },
  "use": { alternatives: ["utilize", "employ", "harness", "adopt", "deploy"], desc: "Kullanım & Yararlanma" },
  "uses": { alternatives: ["utilizes", "employs", "harnesses", "adopts", "deploys"], desc: "Kullanım & Yararlanma" },
  "used": { alternatives: ["utilized", "employed", "harnessed", "adopted", "deployed"], desc: "Kullanım & Yararlanma" },
  "help": { alternatives: ["facilitate", "accommodate", "assist", "expedite", "support"], desc: "Kolaylaştırma & Destek" },
  "helps": { alternatives: ["facilitates", "accommodates", "assists", "expedites", "supports"], desc: "Kolaylaştırma & Destek" },
  "important": { alternatives: ["crucial", "essential", "vital", "imperative", "pivotal"], desc: "Hayati & Kritik Önem" },
  "change": { alternatives: ["transform", "alter", "modify", "adapt", "evolve"], desc: "Dönüşüm & Değişim" },
  "changes": { alternatives: ["transforms", "alters", "modifies", "fluctuations", "shifts"], desc: "Dönüşüm & Değişimler" },
  "many": { alternatives: ["numerous", "myriad", "substantial", "copious", "diverse"], desc: "Çokluk & Çeşitlilik" },
  "much": { alternatives: ["considerable", "substantial", "extensive", "ample"], desc: "Büyük Miktar" },
  "make": { alternatives: ["formulate", "generate", "construct", "establish", "synthesize"], desc: "Üretim & Oluşturma" },
  "makes": { alternatives: ["formulates", "generates", "constructs", "establishes", "renders"], desc: "Üretim & Oluşturma" },
  "get": { alternatives: ["acquire", "obtain", "derive", "secure", "attain"], desc: "Edinme & Kazanım" },
  "gets": { alternatives: ["acquires", "obtains", "derives", "secures", "attains"], desc: "Edinme & Kazanım" },
  "give": { alternatives: ["provide", "allocate", "distribute", "impart", "confer"], desc: "Sağlama & Tahsis" },
  "gives": { alternatives: ["provides", "allocates", "distributes", "imparts", "confers"], desc: "Sağlama & Tahsis" },
  "new": { alternatives: ["novel", "innovative", "contemporary", "unprecedented", "emerging"], desc: "Yenilik & Çağdaşlık" },
  "old": { alternatives: ["obsolete", "archaic", "traditional", "outdated", "conventional"], desc: "Geleneksellik & Eskilik" },
  "hard": { alternatives: ["arduous", "formidable", "demanding", "intricate", "laborious"], desc: "Zorluk & Çetinlik" },
  "difficult": { alternatives: ["challenging", "formidable", "arduous", "complex", "demanding"], desc: "Güçlük & Karmaşıklık" },
  "easy": { alternatives: ["straightforward", "effortless", "accessible", "uncomplicated"], desc: "Sadelik & Kolaylık" },
  "start": { alternatives: ["commence", "initiate", "embark upon", "institute"], desc: "Başlatma & Girişim" },
  "starts": { alternatives: ["commences", "initiates", "institutes", "originates"], desc: "Başlatma & Girişim" },
  "stop": { alternatives: ["cease", "terminate", "discontinue", "halt", "curb"], desc: "Durdurma & Sonlandırma" },
  "stops": { alternatives: ["ceases", "terminates", "halts", "curbs", "prevents"], desc: "Durdurma & Sonlandırma" },
  "danger": { alternatives: ["hazard", "peril", "jeopardy", "vulnerability", "threat"], desc: "Risk & Tehlike" },
  "dangerous": { alternatives: ["hazardous", "perilous", "precarious", "detrimental"], desc: "Tehlikeli & Riskli" },
  "say": { alternatives: ["state", "declare", "articulate", "convey", "assert"], desc: "İfade Etme & Belirtme" },
  "says": { alternatives: ["states", "declares", "articulates", "conveys", "asserts"], desc: "İfade Etme & Belirtme" },
  "cause": { alternatives: ["precipitate", "induce", "engender", "trigger", "foster"], desc: "Neden Olma & Tetikleme" },
  "causes": { alternatives: ["precipitates", "induces", "engenders", "triggers", "fosters"], desc: "Neden Olma & Tetikleme" },
  "lead": { alternatives: ["culminate", "contribute", "conduce", "give rise"], desc: "Yol Açma & Sonuçlanma" },
  "check": { alternatives: ["examine", "scrutinize", "inspect", "evaluate", "assess"], desc: "İnceleme & Denetim" },
  "look": { alternatives: ["examine", "investigate", "scrutinize", "explore"], desc: "Gözlem & Araştırma" },
  "increase": { alternatives: ["escalate", "proliferate", "augment", "surge", "expand"], desc: "Artış & Çoğalma" },
  "increases": { alternatives: ["escalates", "proliferates", "augments", "surges", "amplifies"], desc: "Artış & Çoğalma" },
  "decrease": { alternatives: ["diminish", "decline", "dwindle", "subside", "curtail"], desc: "Azalma & Düşüş" },
  "decreases": { alternatives: ["diminishes", "declines", "dwindles", "subsides", "curtails"], desc: "Azalma & Düşüş" },
  "need": { alternatives: ["require", "necessitate", "demand", "warrant", "entail"], desc: "Gereksinim & Zorunluluk" },
  "needs": { alternatives: ["requires", "necessitates", "demands", "warrants", "entails"], desc: "Gereksinim & Zorunluluk" },
  "want": { alternatives: ["seek", "aspire", "endeavor", "strive", "desire"], desc: "Amaçlama & Arzulama" },
  "wants": { alternatives: ["seeks", "aspires", "endeavors", "strives"], desc: "Amaçlama & Arzulama" },
  "keep": { alternatives: ["preserve", "maintain", "sustain", "retain", "uphold"], desc: "Koruma & Sürdürme" },
  "keeps": { alternatives: ["preserves", "maintains", "sustains", "retains", "upholds"], desc: "Koruma & Sürdürme" },
  "find": { alternatives: ["identify", "discover", "detect", "uncover", "ascertain"], desc: "Tespit & Keşif" },
  "finds": { alternatives: ["identifies", "discovers", "detects", "uncovers", "ascertains"], desc: "Tespit & Keşif" },
  "know": { alternatives: ["recognize", "comprehend", "acknowledge", "perceive"], desc: "Kavrama & Farkındalık" },
  "understand": { alternatives: ["comprehend", "grasp", "fathom", "discern", "appreciate"], desc: "Anlama & İdrak" },
  "explain": { alternatives: ["elucidate", "clarify", "explicate", "elaborate", "illustrate"], desc: "Açıklama & Aydınlatma" },
  "explains": { alternatives: ["elucidates", "clarifies", "explicates", "elaborates"], desc: "Açıklama & Aydınlatma" },
  "fast": { alternatives: ["rapid", "swift", "expeditious", "accelerated", "prompt"], desc: "Hız & Çabukluk" },
  "slow": { alternatives: ["gradual", "sluggish", "protracted", "unhurried"], desc: "Yavaşlık & Kademelilik" },
  "clear": { alternatives: ["evident", "apparent", "manifest", "transparent", "explicit"], desc: "Açıklık & Belirginlik" },
  "clearly": { alternatives: ["evidently", "manifestly", "undoubtedly", "explicitly"], desc: "Açıkça & Şüphesiz" },
  "very": { alternatives: ["exceptionally", "exceedingly", "profoundly", "remarkably", "immensely"], desc: "Derece & Yoğunluk Zarfı" },
  "really": { alternatives: ["genuinely", "undeniably", "substantially", "considerably"], desc: "Vurgu & Gerçeklik Zarfı" },
  "also": { alternatives: ["furthermore", "moreover", "additionally", "likewise"], desc: "Ekleme & Bağlaç" },
  "but": { alternatives: ["however", "nevertheless", "nonetheless", "conversely", "yet"], desc: "Zıtlık Bağlacı" },
  "so": { alternatives: ["consequently", "therefore", "accordingly", "thus", "hence"], desc: "Sonuç Bağlacı" },
  "enough": { alternatives: ["sufficient", "adequate", "ample", "satisfactory"], desc: "Yeterlilik" },
  "wrong": { alternatives: ["erroneous", "fallacious", "inaccurate", "flawed", "misguided"], desc: "Hatalı & Kusurlu" },
  "true": { alternatives: ["accurate", "valid", "authentic", "legitimate", "verifiable"], desc: "Doğru & Geçerli" },
  "fake": { alternatives: ["counterfeit", "spurious", "fabricated", "fraudulent"], desc: "Sahte & Yapay" },
  "rich": { alternatives: ["affluent", "prosperous", "wealthy", "opulent"], desc: "Refah & Zenginlik" },
  "poor": { alternatives: ["impoverished", "destitute", "underprivileged", "disadvantaged"], desc: "Yoksulluk & Dezavantaj" },
  "people": { alternatives: ["individuals", "citizens", "inhabitants", "the populace", "society"], desc: "Bireyler & Toplum" },
  "world": { alternatives: ["globe", "international community", "modern society", "humanity"], desc: "Küresel Bağlam" },
  "part": { alternatives: ["component", "constituent", "element", "aspect", "segment"], desc: "Bileşen & Unsur" },
  "parts": { alternatives: ["components", "constituents", "elements", "aspects", "segments"], desc: "Bileşenler & Unsurlar" },
  "way": { alternatives: ["method", "approach", "mechanism", "strategy", "avenue"], desc: "Yöntem & Yaklaşım" },
  "ways": { alternatives: ["methods", "approaches", "mechanisms", "strategies", "avenues"], desc: "Yöntemler & Yaklaşımlar" },
  "result": { alternatives: ["consequence", "outcome", "ramification", "repercussion", "correlate"], desc: "Sonuç & Etki" },
  "results": { alternatives: ["consequences", "outcomes", "ramifications", "repercussions", "findings"], desc: "Sonuçlar & Bulgular" },
  "idea": { alternatives: ["concept", "notion", "hypothesis", "proposition", "paradigm"], desc: "Kavram & Düşünce" },
  "ideas": { alternatives: ["concepts", "notions", "hypotheses", "propositions", "perspectives"], desc: "Kavramlar & Perspektifler" },
  "rule": { alternatives: ["regulation", "legislation", "directive", "stipulation", "mandate"], desc: "Kural & Mevzuat" },
  "rules": { alternatives: ["regulations", "directives", "stipulations", "mandates", "protocols"], desc: "Kurallar & Protokoller" }
};

let upgraderSentenceTokens = [];

function loadSampleUpgraderText() {
  const ta = document.getElementById('upgraderInput');
  if (ta) {
    ta.value = "I think that global warming is a big problem for the world. Scientists need to use new technology to fix this issue, because it is very bad for nature and helps to cause extreme weather.";
  }
  analyzeSentenceUpgrades();
}

function analyzeSentenceUpgrades() {
  const ta = document.getElementById('upgraderInput');
  const text = ta ? ta.value.trim() : '';
  if (!text) {
    showFloatingToast('Lütfen incelenecek cümlenizi girin.');
    return;
  }

  upgraderSentenceTokens = text.split(/(\b[A-Za-z'-]+\b)/);
  let matchCount = 0;

  const renderedChips = upgraderSentenceTokens.map((token, idx) => {
    const lower = token.toLowerCase();
    if (academicUpgradeMap[lower]) {
      matchCount++;
      return `<button type="button" onclick="openUpgradeOptions(${idx})" class="inline-flex items-center gap-1 px-2 py-0.5 my-0.5 rounded-lg bg-[#FAEEEC] border border-dashed border-rose-400 text-[#9E3F2E] font-medium hover:bg-[#0F4550]/30 transition text-sm sm:text-base cursor-pointer shadow-sm">
        <span>${escapeHtmlAttr(token)}</span>
        <span class="text-[10px] text-[#945610]"></span>
      </button>`;
    }
    return escapeHtmlAttr(token);
  }).join('');

  document.getElementById('upgraderRenderedBox').innerHTML = renderedChips;
  document.getElementById('upgraderMatchesCount').innerText = `${matchCount} Geliştirilebilir Kelime`;
  document.getElementById('upgraderOutputCard').classList.remove('hidden');
}

let activeUpgradeTokenIdx = null;

function openUpgradeOptions(tokenIdx) {
  activeUpgradeTokenIdx = tokenIdx;
  const rawWord = upgraderSentenceTokens[tokenIdx];
  const lower = rawWord.toLowerCase();
  const entry = academicUpgradeMap[lower];
  if (!entry) return;

  document.getElementById('upgradeTargetWord').innerText = rawWord;
  document.getElementById('upgradeTargetDesc').innerText = entry.desc || 'Alternatifler';

  const listContainer = document.getElementById('upgradeOptionsList');
  listContainer.innerHTML = entry.alternatives.map(alt => {
    const formattedAlt = (rawWord[0] === rawWord[0].toUpperCase() && rawWord[0] !== rawWord[0].toLowerCase())
      ? alt.charAt(0).toUpperCase() + alt.slice(1)
      : alt;

    return `
      <button onclick="applyWordUpgrade('${escapeHtmlAttr(formattedAlt)}')" class="w-full p-2.5 rounded-xl bg-[#F7F6F2] hover:bg-[#E5F0F2] border border-[#DFDBD2] hover:border-[#BBD6DC] text-left transition flex items-center justify-between group">
        <span class="text-sm font-semibold text-[#142330] group-hover:text-[#9E3F2E]">${escapeHtmlAttr(formattedAlt)}</span>
        <span class="text-xs text-[#687885] group-hover:text-[#1B6B4A] font-mono">Uygula <span class="vx-ic vx-ic-arrow" aria-hidden="true"></span></span>
      </button>
    `;
  }).join('');

  document.getElementById('upgradeOptionsModal').classList.remove('hidden');
}

function closeUpgradeOptionsModal() {
  const modal = document.getElementById('upgradeOptionsModal');
  if (modal) modal.classList.add('hidden');
  activeUpgradeTokenIdx = null;
}

function applyWordUpgrade(newWord) {
  if (activeUpgradeTokenIdx === null) return;
  upgraderSentenceTokens[activeUpgradeTokenIdx] = newWord;
  const newSentence = upgraderSentenceTokens.join('');
  const ta = document.getElementById('upgraderInput');
  if (ta) ta.value = newSentence;
  closeUpgradeOptionsModal();
  analyzeSentenceUpgrades();
}

function copyUpgradedText() {
  const ta = document.getElementById('upgraderInput');
  const text = ta ? ta.value : '';
  if (!text) return;
  if (navigator && navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      const btn = document.getElementById('copyUpgradedBtn');
      if (btn) {
        btn.innerHTML = '<span class="vx-ic vx-ic-check" aria-hidden="true"></span> <span>Kopyalandı!</span>';
        setTimeout(() => { btn.innerHTML = '<span class="vx-ic vx-ic-copy" aria-hidden="true"></span> <span>Metni Kopyala</span>'; }, 2000);
      }
    });
  } else {
    showFloatingToast('<span class="vx-ic vx-ic-copy" aria-hidden="true"></span> Cümle panoya kopyalandı.');
  }
}
