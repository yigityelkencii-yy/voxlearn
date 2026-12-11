/* VoxLearn — Etkinlik ısı haritası ve rozetler, dikte laboratuvarı, deneme sınavı. */
// ==================== 14. ACTIVITY HEATMAP & ACHIEVEMENT BADGES ====================
const STORAGE_HEATMAP_KEY = 'voxlearn_activity_heatmap_v1';
const STORAGE_DICTION_COUNT_KEY = 'voxlearn_badge_diction_count';
const STORAGE_EXAM_BEST_KEY = 'voxlearn_best_exam_score';
const STORAGE_UPGRADES_COUNT_KEY = 'voxlearn_upgrades_count';

function logHeatmapActivity(count = 1) {
  try {
    const today = getTodayString();
    const data = JSON.parse(localStorage.getItem(STORAGE_HEATMAP_KEY) || '{}');
    data[today] = (data[today] || 0) + count;
    localStorage.setItem(STORAGE_HEATMAP_KEY, JSON.stringify(data));

    // Check if nocturnal bird badge should trigger (activity after 23:00)
    const currentHour = new Date().getHours();
    if (currentHour >= 23 || currentHour < 4) {
      localStorage.setItem('voxlearn_badge_night_owl', '1');
    }
  } catch(e) {
    console.warn("Heatmap log error:", e);
  }
}

function renderActivityHeatmap() {
  const grid = document.getElementById('activityHeatmapGrid');
  if (!grid) return;

  let heatmapData = {};
  try {
    heatmapData = JSON.parse(localStorage.getItem(STORAGE_HEATMAP_KEY) || '{}');
  } catch(e) { heatmapData = {}; }

  // Build past 14 weeks (98 days)
  const daysCount = 98;
  const today = new Date();
  const dayList = [];
  let totalActivities = 0;

  for (let i = daysCount - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const dateKey = `${y}-${m}-${day}`;
    const count = heatmapData[dateKey] || 0;
    totalActivities += count;
    dayList.push({ date: dateKey, count: count });
  }

  const totalTextEl = document.getElementById('heatmapTotalCountText');
  if (totalTextEl) totalTextEl.innerText = `${totalActivities} Toplam Aktivite`;

  // Group into 14 columns of 7 days
  const weeks = [];
  for (let i = 0; i < dayList.length; i += 7) {
    weeks.push(dayList.slice(i, i + 7));
  }

  grid.innerHTML = weeks.map(week => {
    const cells = week.map(cell => {
      let bg = '#ECE9E1';
      let border = 'border-[#DFDBD2]';
      if (cell.count >= 25) {
        bg = '#165B68';
        border = 'border-[#0F4550]';
      } else if (cell.count >= 12) {
        bg = '#488B98';
        border = 'border-[#387582]';
      } else if (cell.count >= 5) {
        bg = '#8EBDC6';
        border = 'border-[#73A7B1]';
      } else if (cell.count >= 1) {
        bg = '#C9E1E6';
        border = 'border-[#B2D1D8]';
      }

      return `<div class="w-3 h-3 rounded-sm border ${border} transition hover:scale-125 cursor-pointer relative group" style="background-color: ${bg};" title="${cell.date}: ${cell.count} aktivite"></div>`;
    }).join('');
    return `<div class="flex flex-col gap-1">${cells}</div>`;
  }).join('');
}

function checkAndRenderBadges() {
  const container = document.getElementById('badgesContainer');
  if (!container) return;

  // 1. Akademisyen: 50 AWL words in Box 5
  let awlInBox5 = 0;
  allWords.forEach(w => {
    if (w.isAwl && leitnerBoxes[w.w] && leitnerBoxes[w.w].box === 5) {
      awlInBox5++;
    }
  });
  const badge1Earned = awlInBox5 >= 50;

  // 2. Süper Seri: 15 days streak
  const badge2Earned = streakCount >= 15;

  // 3. Gece Kuşu: Activity after 23:00
  const badge3Earned = localStorage.getItem('voxlearn_badge_night_owl') === '1';

  // 4. Sınav Fatihi: 80+ in mock exam
  const bestExamScore = parseInt(localStorage.getItem(STORAGE_EXAM_BEST_KEY) || '0', 10);
  const badge4Earned = bestExamScore >= 80;

  // 5. Kelime Mimarı: 15 sentence upgrades
  const upgradesCount = parseInt(localStorage.getItem(STORAGE_UPGRADES_COUNT_KEY) || '0', 10);
  const badge5Earned = upgradesCount >= 15;

  const badges = [
    {
      icon: '<span class="vx-ic vx-ic-book" aria-hidden="true"></span>',
      name: "Akademisyen",
      desc: "50 AWL kelimesini Kutu 5'e taşı",
      progress: `${awlInBox5}/50`,
      earned: badge1Earned
    },
    {
      icon: "",
      name: "Süper Seri",
      desc: "Aralıksız 15 gün çalış",
      progress: `${streakCount}/15 gün`,
      earned: badge2Earned
    },
    {
      icon: '<span class="vx-ic vx-ic-book" aria-hidden="true"></span>',
      name: "Gece Kuşu",
      desc: "Gece 23:00'ten sonra çalışma yap",
      progress: badge3Earned ? "Tamamlandı" : "23:00+",
      earned: badge3Earned
    },
    {
      icon: "",
      name: "Sınav Fatihi",
      desc: "Deneme sınavından 80+ puan al",
      progress: `En iyi: ${bestExamScore}`,
      earned: badge4Earned
    },
    {
      icon: "",
      name: "Kelime Mimarı",
      desc: "15 cümleyi akademik seviyeye yükselt",
      progress: `${upgradesCount}/15`,
      earned: badge5Earned
    }
  ];

  container.innerHTML = badges.map(b => {
    if (b.earned) {
      return `
        <div class="p-2.5 rounded-xl border border-[#EDD0A5] bg-gradient-to-br from-amber-500/10 text-[#945610] shadow-md shadow-amber-500/10 flex flex-col justify-between space-y-1">
          <div class="flex items-center justify-between">
            <span class="text-xl">${b.icon}</span>
            <span class="text-[9px] font-mono px-1.5 py-0.5 rounded-full bg-amber-400 text-black font-bold">KAZANILDI</span>
          </div>
          <div class="text-xs font-bold text-[#142330]">${b.name}</div>
          <div class="text-[10px] text-[#465866] leading-tight">${b.desc}</div>
        </div>
      `;
    } else {
      return `
        <div class="p-2.5 rounded-xl border border-[#DFDBD2] bg-[#F7F6F2] opacity-40 grayscale hover:grayscale-0 hover:opacity-80 transition flex flex-col justify-between space-y-1">
          <div class="flex items-center justify-between">
            <span class="text-xl">${b.icon}</span>
            <span class="text-[9px] font-mono text-[#687885]">${b.progress}</span>
          </div>
          <div class="text-xs font-bold text-[#465866]">${b.name}</div>
          <div class="text-[10px] text-[#687885] leading-tight">${b.desc}</div>
        </div>
      `;
    }
  }).join('');
}

// ==================== 15. SPELING & DICTATION LAB ====================
let isDictationModeActive = false;
let dictationCurrentWord = null;
let dictationScoreCount = 0;
let dictationQuestionIndex = 0;
let dictationRevealedIndices = new Set();

function toggleDictationMode() {
  isDictationModeActive = !isDictationModeActive;
  const labPanel = document.getElementById('dictationLabPanel');
  const dictGrid = document.getElementById('dictGrid');
  const toggleBtn = document.getElementById('dictationToggleBtn');
  const loadBtn = document.getElementById('dictLoadMoreBtn');

  if (isDictationModeActive) {
    if (labPanel) labPanel.classList.remove('hidden');
    if (dictGrid) dictGrid.classList.add('hidden');
    if (loadBtn) loadBtn.classList.add('hidden');
    if (toggleBtn) {
      toggleBtn.className = 'px-3.5 py-2 rounded-2xl bg-[#165B68] text-white font-medium text-xs border border-[#BBD6DC] transition shadow-sm flex items-center gap-1.5 shrink-0';
      toggleBtn.innerHTML = '<span></span> <span>Sözlük Görünümü</span>';
    }
    initDictationLab();
  } else {
    if (labPanel) labPanel.classList.add('hidden');
    if (dictGrid) dictGrid.classList.remove('hidden');
    if (loadBtn) loadBtn.classList.remove('hidden');
    if (toggleBtn) {
      toggleBtn.className = 'px-3.5 py-2 rounded-2xl bg-[#F7F6F2] hover:bg-[#ECE9E1] text-[#465866] hover:text-[#142330] font-medium text-xs border border-[#DFDBD2] transition flex items-center gap-1.5 shrink-0';
      toggleBtn.innerHTML = '<span></span> <span>Dikte Modu</span>';
    }
    renderDict();
  }
  // Sözlük Kütüphane'de, dikte Pratik'te: üst menü, alt menü ve bölüm rengi görünen moda uysun.
  if (typeof updateActiveModeButton === 'function' && typeof currentActiveTabId !== 'undefined') updateActiveModeButton(currentActiveTabId);
}

function initDictationLab() {
  dictationQuestionIndex = 0;
  dictationScoreCount = 0;
  document.getElementById('dictationScore').innerText = dictationScoreCount;
  loadNextDictationWord();

  const input = document.getElementById('dictationInput');
  if (input) {
    input.onkeydown = function(e) {
      if (e.key === 'Enter') {
        checkDictationAnswer();
      }
    };
  }
}

function loadNextDictationWord() {
  const pool = getFilteredWords();
  if (!pool || pool.length === 0) return;

  dictationRevealedIndices = new Set();
  dictationQuestionIndex++;
  document.getElementById('dictationCurrentNum').innerText = dictationQuestionIndex;

  // Pick random word
  const randIdx = Math.floor(Math.random() * pool.length);
  dictationCurrentWord = pool[randIdx];

  document.getElementById('dictationHintTr').innerText = `Türkçe Anlam: ${dictationCurrentWord.tr}`;
  document.getElementById('dictationPos').innerText = dictationCurrentWord.pos || 'word';
  document.getElementById('dictationLength').innerText = `${dictationCurrentWord.w.length} Harf`;

  const input = document.getElementById('dictationInput');
  if (input) {
    input.value = '';
    input.disabled = false;
    setTimeout(() => input.focus(), 80);
  }

  const fb = document.getElementById('dictationFeedback');
  if (fb) {
    fb.classList.add('hidden');
    fb.innerHTML = '';
  }

  const nextBtn = document.getElementById('dictationNextBtn');
  if (nextBtn) nextBtn.classList.add('hidden');

  renderDictationSlots();

  // Play word pronunciation
  setTimeout(() => {
    playDictationWordAudio();
  }, 300);
}

function renderDictationSlots() {
  const container = document.getElementById('dictationSlotsContainer');
  if (!container || !dictationCurrentWord) return;

  const letters = dictationCurrentWord.w.split('');
  container.innerHTML = letters.map((char, idx) => {
    if (char === ' ') {
      return `<span class="w-4"></span>`;
    }
    if (char === '-' || char === "'") {
      return `<span class="w-7 h-9 flex items-center justify-center font-mono font-bold text-[#687885] text-sm">${char}</span>`;
    }
    const isRevealed = dictationRevealedIndices.has(idx);
    return `<span class="w-7 h-9 sm:w-8 sm:h-10 rounded-lg bg-[#F7F6F2] border ${isRevealed ? 'border-[#EDD0A5] text-[#945610] font-bold' : 'border-[#DFDBD2] text-[#687885]'} flex items-center justify-center font-mono text-sm sm:text-base transition">${isRevealed ? char : '_'}</span>`;
  }).join('');
}

function giveDictationHintLetter() {
  if (!dictationCurrentWord) return;
  const word = dictationCurrentWord.w;
  for (let i = 0; i < word.length; i++) {
    if (!dictationRevealedIndices.has(i) && word[i] !== ' ' && word[i] !== '-' && word[i] !== "'") {
      dictationRevealedIndices.add(i);
      break;
    }
  }
  renderDictationSlots();
}

function playDictationWordAudio() {
  if (dictationCurrentWord) {
    speakText(dictationCurrentWord.w);
  }
}

function playDictationSentenceAudio() {
  if (dictationCurrentWord && dictationCurrentWord.ex) {
    speakText(dictationCurrentWord.ex);
  } else if (dictationCurrentWord) {
    speakText(dictationCurrentWord.w);
  }
}

function checkDictationAnswer() {
  if (!dictationCurrentWord) return;
  const input = document.getElementById('dictationInput');
  const val = input ? input.value.trim().toLowerCase() : '';
  const target = dictationCurrentWord.w.trim().toLowerCase();
  const fb = document.getElementById('dictationFeedback');
  const nextBtn = document.getElementById('dictationNextBtn');

  if (!val) return;

  if (val === target) {
    dictationScoreCount++;
    document.getElementById('dictationScore').innerText = dictationScoreCount;
    input.disabled = true;

    if (fb) {
      fb.className = 'text-xs py-2 px-3 rounded-xl font-medium bg-[#EAF5F0] text-[#1B6B4A] border border-[#B5DEC9] inline-flex items-center gap-1.5 shadow-md';
      fb.innerHTML = '<span class="vx-ic vx-ic-check" aria-hidden="true"></span> <span>Kusursuz Yazım! Harika iş çıkardın.</span>';
      fb.classList.remove('hidden');
    }

    // Reveal all slots green
    const container = document.getElementById('dictationSlotsContainer');
    if (container) {
      container.innerHTML = dictationCurrentWord.w.split('').map(char => {
        return `<span class="w-7 h-9 sm:w-8 sm:h-10 rounded-lg bg-[#EAF5F0] border border-emerald-400 text-[#1B6B4A] font-bold flex items-center justify-center font-mono text-sm sm:text-base">${char}</span>`;
      }).join('');
    }

    logHeatmapActivity(1);
    recordWordStatus(dictationCurrentWord.w, true);
    if (nextBtn) nextBtn.classList.remove('hidden');
  } else {
    if (fb) {
      fb.className = 'text-xs py-2 px-3 rounded-xl font-medium bg-[#E5F0F2] text-[#9E3F2E] border border-[#BBD6DC] text-left space-y-1 block';
      fb.innerHTML = `<div><strong>Hatalı Yazım:</strong> Doğrusu: <strong class="text-[#142330] font-mono underline">${escapeHtmlAttr(dictationCurrentWord.w)}</strong></div><div class="text-[11px] text-[#687885]">Kelime tekrar listenize eklendi. Tekrar deneyin veya sonrakine geçin.</div>`;
      fb.classList.remove('hidden');
    }
    recordWordStatus(dictationCurrentWord.w, false);
    if (nextBtn) nextBtn.classList.remove('hidden');
  }
}

function nextDictationWord() {
  loadNextDictationWord();
}

// ==================== 16. PROFICIENCY MOCK EXAM ENGINE ====================
const mockExamPool = [
  {
"id": 1,
"category": "Vocabulary in Context",
"prompt": "The university decided to adopt a more <strong>comprehensive</strong> approach to student mental health, encompassing counseling, academic accommodations, and peer support programs.",
"options": [
  {
    "key": "A",
    "text": "all-inclusive and thorough"
  },
  {
    "key": "B",
    "text": "superficial and temporary"
  },
  {
    "key": "C",
    "text": "sporadic and irregular"
  },
  {
    "key": "D",
    "text": "controversial and hostile"
  }
],
"answer": "A",
"explanation": "'Comprehensive' kelimesi 'kapsamlı, etraflı, her şeyi içeren' (thorough, extensive, all-inclusive) anlamına gelir. Cümledeki danışmanlık, akademik uyarlama ve akran desteğini bir arada sunan yaklaşım bunu doğrular.",
"level": "B1"
  },
  {
"id": 2,
"category": "Vocabulary in Context",
"prompt": "To <strong>mitigate</strong> the detrimental effects of rapid urban growth on biodiversity, city planners established extensive green corridors connecting forested zones.",
"options": [
  {
    "key": "A",
    "text": "intensify and heighten"
  },
  {
    "key": "B",
    "text": "alleviate and reduce"
  },
  {
    "key": "C",
    "text": "overlook and ignore"
  },
  {
    "key": "D",
    "text": "simulate and mimic"
  }
],
"answer": "B",
"explanation": "'Mitigate' fiili olumsuz etkileri 'hafifletmek, azaltmak, yatıştırmak' (alleviate, lessen, reduce) demektir. Şehir plancıları zararlı etkileri azaltmak için yeşil koridorlar kurmuştur.",
"level": "B1"
  },
  {
"id": 3,
"category": "Vocabulary in Context",
"prompt": "Prominent economists <strong>advocate</strong> substantial investments in renewable energy infrastructure as a means to foster sustainable economic expansion.",
"options": [
  {
    "key": "A",
    "text": "discourage and impede"
  },
  {
    "key": "B",
    "text": "hesitantly question"
  },
  {
    "key": "C",
    "text": "publicly support and recommend"
  },
  {
    "key": "D",
    "text": "completely terminate"
  }
],
"answer": "C",
"explanation": "'Advocate' fiili bir fikri veya politikayı 'açıkça desteklemek, savunmak, tavsiye etmek' (support, endorse, champion) anlamına gelir.",
"level": "B2"
  },
  {
"id": 4,
"category": "Vocabulary in Context",
"prompt": "The committee's decision appeared completely <strong>arbitrary</strong>, as it seemed to depend on subjective mood rather than any systematic evaluation criteria.",
"options": [
  {
    "key": "A",
    "text": "rigorously methodical"
  },
  {
    "key": "B",
    "text": "scientifically verified"
  },
  {
    "key": "C",
    "text": "universally acknowledged"
  },
  {
    "key": "D",
    "text": "random and whimsical"
  }
],
"answer": "D",
"explanation": "'Arbitrary' sözcüğü 'keyfi, rastgele, somut bir kurala veya sisteme dayanmayan' (random, unjustified, whimsical) anlamına gelir.",
"level": "B2"
  },
  {
"id": 5,
"category": "Vocabulary in Context",
"prompt": "Despite receiving multiple job offers from international corporations, she was <strong>reluctant</strong> to relocate abroad due to her deep family ties.",
"options": [
  {
    "key": "A",
    "text": "hesitant and unwilling"
  },
  {
    "key": "B",
    "text": "eager and enthusiastic"
  },
  {
    "key": "C",
    "text": "legally obligated"
  },
  {
    "key": "D",
    "text": "intellectually incapable"
  }
],
"answer": "A",
"explanation": "'Reluctant' sıfatı 'isteksiz, tereddüt eden, gönülsüz' (unwilling, hesitant) anlamındadır.",
"level": "C1"
  },
  {
"id": 6,
"category": "Vocabulary in Context",
"prompt": "Developing specialized cybersecurity software has proven to be an extraordinarily <strong>lucrative</strong> endeavor for technological startups.",
"options": [
  {
    "key": "A",
    "text": "financially hazardous"
  },
  {
    "key": "B",
    "text": "highly profitable"
  },
  {
    "key": "C",
    "text": "socially destructive"
  },
  {
    "key": "D",
    "text": "academically irrelevant"
  }
],
"answer": "B",
"explanation": "'Lucrative' sıfatı 'yüksek karlı, çok kazanç getiren' (profitable, remunerative) anlamındadır.",
"level": "C1"
  },
  {
"id": 7,
"category": "Cloze Passage",
"passage": "Metropolitan centers across the globe are confronting unprecedented transportation crises. <strong>[7]</strong> substantial investments have been directed toward public transit, private vehicle congestion continues to surge. Consequently, urban authorities must <strong>[8]</strong> alternative mobility schemes, including micro-mobility and cycling expressways, <strong>[9]</strong> could markedly diminish carbon footprints. The successful <strong>[10]</strong> of such multimodal networks hinges directly on civic cooperation and infrastructure readiness.",
"prompt": "Boşluk [7] için en uygun bağlaç hangisidir?",
"options": [
  {
    "key": "A",
    "text": "Because"
  },
  {
    "key": "B",
    "text": "Therefore"
  },
  {
    "key": "C",
    "text": "Although"
  },
  {
    "key": "D",
    "text": "Unless"
  }
],
"answer": "C",
"explanation": "'Although' (her ne kadar ... ise de / -e rağmen) zıtlık bildirir. Toplu taşımaya ciddi yatırım yapılmasına rağmen özel araç yoğunluğunun sürmesi bir tezatlıktır.",
"level": "B1"
  },
  {
"id": 8,
"category": "Cloze Passage",
"passage": "Metropolitan centers across the globe are confronting unprecedented transportation crises. <strong>[7]</strong> substantial investments have been directed toward public transit, private vehicle congestion continues to surge. Consequently, urban authorities must <strong>[8]</strong> alternative mobility schemes, including micro-mobility and cycling expressways, <strong>[9]</strong> could markedly diminish carbon footprints. The successful <strong>[10]</strong> of such multimodal networks hinges directly on civic cooperation and infrastructure readiness.",
"prompt": "Boşluk [8] için en uygun fiil hangisidir?",
"options": [
  {
    "key": "A",
    "text": "abolish"
  },
  {
    "key": "B",
    "text": "obstruct"
  },
  {
    "key": "C",
    "text": "deteriorate"
  },
  {
    "key": "D",
    "text": "accommodate"
  }
],
"answer": "D",
"explanation": "'Accommodate' burada 'yer açmak, bünyesine katmak, olanak tanımak' (facilitate, make room for) anlamında en uygun fiildir.",
"level": "B1"
  },
  {
"id": 9,
"category": "Cloze Passage",
"passage": "Metropolitan centers across the globe are confronting unprecedented transportation crises. <strong>[7]</strong> substantial investments have been directed toward public transit, private vehicle congestion continues to surge. Consequently, urban authorities must <strong>[8]</strong> alternative mobility schemes, including micro-mobility and cycling expressways, <strong>[9]</strong> could markedly diminish carbon footprints. The successful <strong>[10]</strong> of such multimodal networks hinges directly on civic cooperation and infrastructure readiness.",
"prompt": "Boşluk [9] için en uygun ilgi zamiri (relative pronoun) hangisidir?",
"options": [
  {
    "key": "A",
    "text": "which"
  },
  {
    "key": "B",
    "text": "who"
  },
  {
    "key": "C",
    "text": "where"
  },
  {
    "key": "D",
    "text": "whom"
  }
],
"answer": "A",
"explanation": "Virgülden sonra gelen ve 'alternative mobility schemes' (cansız çoğul kavram) niteleyen non-defining relative clause yapısında 'which' kullanılır.",
"level": "B2"
  },
  {
"id": 10,
"category": "Cloze Passage",
"passage": "Metropolitan centers across the globe are confronting unprecedented transportation crises. <strong>[7]</strong> substantial investments have been directed toward public transit, private vehicle congestion continues to surge. Consequently, urban authorities must <strong>[8]</strong> alternative mobility schemes, including micro-mobility and cycling expressways, <strong>[9]</strong> could markedly diminish carbon footprints. The successful <strong>[10]</strong> of such multimodal networks hinges directly on civic cooperation and infrastructure readiness.",
"prompt": "Boşluk [10] için en uygun isim hangisidir?",
"options": [
  {
    "key": "A",
    "text": "hesitation"
  },
  {
    "key": "B",
    "text": "implementation"
  },
  {
    "key": "C",
    "text": "decline"
  },
  {
    "key": "D",
    "text": "reversal"
  }
],
"answer": "B",
"explanation": "'Implementation' (uygulama, yürürlüğe koyma) sözcüğü bu ağların başarılı bir şekilde hayata geçirilmesini ifade eder.",
"level": "B2"
  },
  {
"id": 11,
"category": "Restatement",
"prompt": "<strong>Verilen cümlenin en yakın anlamlısını bulunuz:</strong><br><br><em>&lsquo;Had the team received the research grant earlier, they could have completed the clinical trials before the global supply shortage occurred.&rsquo;</em>",
"options": [
  {
    "key": "A",
    "text": "The team finished the clinical trials despite the severe supply shortage because the research grant arrived ahead of schedule."
  },
  {
    "key": "B",
    "text": "The global supply shortage made it virtually impossible for the team to apply for the necessary research grant on time."
  },
  {
    "key": "C",
    "text": "Because the funding was delayed, the researchers were unable to conclude their clinical trials prior to the emergence of supply disruptions."
  },
  {
    "key": "D",
    "text": "Even if the grant had been provided without delay, the team would still have suffered from the global supply shortage."
  }
],
"answer": "C",
"explanation": "Orijinal cümle 3. Tip Koşul Cümlesidir (Past Unreal): 'Eğer bursu daha erken alsalardı, klinik deneyleri krizden önce bitirebilirlerdi.' Buradan fonun geciktiği ve bu yüzden deneylerin kriz öncesinde tamamlanamadığı (doğru seçenek) kesin olarak çıkar.",
"level": "C1"
  },
  {
"id": 12,
"category": "Restatement",
"prompt": "<strong>Verilen cümlenin en yakın anlamlısını bulunuz:</strong><br><br><em>&lsquo;Few scientific innovations have transformed human communication as profoundly as the advent of fiber-optic technology.&rsquo;</em>",
"options": [
  {
    "key": "A",
    "text": "Fiber-optic technology is one of the very few innovations that have barely affected human interaction."
  },
  {
    "key": "B",
    "text": "Most scientific innovations in communication were developed immediately following the emergence of fiber optics."
  },
  {
    "key": "C",
    "text": "Human communication was transformed primarily by earlier inventions rather than modern fiber optics."
  },
  {
    "key": "D",
    "text": "Hardly any scientific breakthrough has altered communication among humans to the extent that fiber-optic technology has."
  }
],
"answer": "D",
"explanation": "'Few ... as profoundly as' yapısı 'hemen hemen hiçbir buluş fiber-optik kadar derinden dönüştürmemiştir' anlamına gelir. 'Hardly any ... to the extent that' (doğru seçenek) tam eşdeğeridir.",
"level": "B1"
  },
  {
"id": 13,
"category": "Restatement",
"prompt": "<strong>Verilen cümlenin en yakın anlamlısını bulunuz:</strong><br><br><em>&lsquo;It is mandatory for all graduate researchers to undergo ethics training prior to initiating any field experiments involving human subjects.&rsquo;</em>",
"options": [
  {
    "key": "A",
    "text": "Before starting field studies that include humans, all graduate researchers are obligated to complete training in ethics."
  },
  {
    "key": "B",
    "text": "Graduate students are encouraged, though not strictly required, to attend ethics courses during their field experiments."
  },
  {
    "key": "C",
    "text": "Conducting field research on human participants is prohibited unless researchers have already achieved graduate degree status."
  },
  {
    "key": "D",
    "text": "Researchers who have completed ethics training are solely permitted to conduct experiments on animals rather than humans."
  }
],
"answer": "A",
"explanation": "'It is mandatory ... prior to initiating' = 'are obligated to complete ... before starting'. C seçeneği zorunluluk (mandatory = obligated) ve zaman ilişkisini kusursuz korumuştur.",
"level": "B1"
  },
  {
"id": 14,
"category": "Restatement",
"prompt": "<strong>Verilen cümlenin en yakın anlamlısını bulunuz:</strong><br><br><em>&lsquo;So severe was the drought in the eastern provinces that local authorities had to enforce stringent water rationing measures.&rsquo;</em>",
"options": [
  {
    "key": "A",
    "text": "Local authorities managed to avoid water rationing even though the drought in the east was worse than anticipated."
  },
  {
    "key": "B",
    "text": "Because the drought in the eastern regions was exceptionally acute, strict restrictions on water usage were imposed by local officials."
  },
  {
    "key": "C",
    "text": "Stringent water measures in the eastern provinces failed to prevent the occurrence of severe drought conditions."
  },
  {
    "key": "D",
    "text": "Drought conditions were relatively mild, yet municipal leaders decided to restrict water availability unnecessarily."
  }
],
"answer": "B",
"explanation": "Devrik 'So [adjective] was X that Y' sebep-sonuç yapısıdır: 'Kuraklık o kadar şiddetliydi ki yetkililer su kısıtlaması getirmek zorunda kaldı.' A seçeneğindeki 'Because ... was exceptionally acute ... strict restrictions were imposed' tam karşılığıdır.",
"level": "B2"
  },
  {
"id": 15,
"category": "Restatement",
"prompt": "<strong>Verilen cümlenin en yakın anlamlısını bulunuz:</strong><br><br><em>&lsquo;Contrary to common perception, moderate physical exercise does not deplete cognitive energy; rather, it stimulates neurochemical release that sharpens focus.&rsquo;</em>",
"options": [
  {
    "key": "A",
    "text": "People generally believe that exercise improves concentration, but in reality, it drains critical mental reserves."
  },
  {
    "key": "B",
    "text": "Cognitive energy cannot be sustained during exercise unless the physical activity is kept strictly at an effortless level."
  },
  {
    "key": "C",
    "text": "Though widely thought otherwise, moderate workouts do not exhaust mental energy but instead promote chemicals in the brain that enhance attention."
  },
  {
    "key": "D",
    "text": "Neurochemical release occurs exclusively when individuals engage in intense and exhausting athletic routines."
  }
],
"answer": "C",
"explanation": "'Contrary to common perception' = 'Though widely thought otherwise'; 'does not deplete ... rather stimulates ... that sharpens' = 'do not exhaust ... but instead promote ... that enhance'. B seçeneği birebir örtüşür.",
"level": "C1"
  },
  {
"id": 16,
"category": "Reading Comprehension",
"passage": "For decades, conventional neurological dogma maintained that the adult human brain was a rigid, unalterable organ whose capacity for cellular reorganization ceased shortly after adolescence. However, modern neuroimaging technologies have shattered this static assumption, revealing a phenomenon known as neuroplasticity—the nervous system's remarkable ability to reorganize its structure, functions, and connections in response to experiential learning and environmental demands.<br><br>This adaptive capacity is particularly evident in the realm of second language acquisition among adults. While children internalize phonology and syntax implicitly through immersive socialization, adult learners rely more heavily on explicit cognitive mechanisms, recruiting prefrontal cortical regions responsible for executive control and analytical problem-solving. Neuroscientists have observed that intensive language training induces measurable increases in gray matter density within the left inferior frontal gyrus and enhances the structural integrity of white matter tracts connecting distant cerebral hemispheres. Crucially, these neuroplastic alterations are not merely cosmetic; they directly correlate with cognitive resilience, providing a documented buffering effect against age-related neurodegenerative pathologies such as Alzheimer's disease.",
"prompt": "What is the primary objective of the author in this passage?",
"options": [
  {
    "key": "A",
    "text": "To argue that children and adults learn languages using identical neurological pathways."
  },
  {
    "key": "B",
    "text": "To prove that neuroimaging tools are overly expensive and ineffective for educational analysis."
  },
  {
    "key": "C",
    "text": "To demonstrate that Alzheimer's disease can be completely eradicated through vocabulary memorization."
  },
  {
    "key": "D",
    "text": "To challenge outdated beliefs about the adult brain and elucidate how language learning exemplifies neuroplasticity."
  }
],
"answer": "D",
"explanation": "Yazar ilk paragrafta yetişkin beyninin değişmez olduğu şeklindeki eski dogmayı çürütmekte, ardından ikinci paragrafta yetişkinlerde dil öğreniminin nöroplastisiteyi nasıl kanıtladığını ve bilişsel faydalarını açıklamaktadır (doğru seçenek).",
"level": "B1"
  },
  {
"id": 17,
"category": "Reading Comprehension",
"passage": "For decades, conventional neurological dogma maintained that the adult human brain was a rigid, unalterable organ whose capacity for cellular reorganization ceased shortly after adolescence. However, modern neuroimaging technologies have shattered this static assumption, revealing a phenomenon known as neuroplasticity—the nervous system's remarkable ability to reorganize its structure, functions, and connections in response to experiential learning and environmental demands.<br><br>This adaptive capacity is particularly evident in the realm of second language acquisition among adults. While children internalize phonology and syntax implicitly through immersive socialization, adult learners rely more heavily on explicit cognitive mechanisms, recruiting prefrontal cortical regions responsible for executive control and analytical problem-solving. Neuroscientists have observed that intensive language training induces measurable increases in gray matter density within the left inferior frontal gyrus and enhances the structural integrity of white matter tracts connecting distant cerebral hemispheres. Crucially, these neuroplastic alterations are not merely cosmetic; they directly correlate with cognitive resilience, providing a documented buffering effect against age-related neurodegenerative pathologies such as Alzheimer's disease.",
"prompt": "According to the passage, how does language learning differ between children and adults?",
"options": [
  {
    "key": "A",
    "text": "Children acquire grammar and phonetics implicitly, whereas adult learners depend more on explicit, analytical mechanisms."
  },
  {
    "key": "B",
    "text": "Children rely on executive prefrontal regions, while adults learn predominantly through unconscious imitation."
  },
  {
    "key": "C",
    "text": "Adults are unable to develop white matter integrity compared to adolescent learners."
  },
  {
    "key": "D",
    "text": "Children require intensive medical neuroimaging to internalize second language vocabulary."
  }
],
"answer": "A",
"explanation": "İkinci paragrafın 2. cümlesinde açıkça belirtilmiştir: 'While children internalize phonology and syntax implicitly ... adult learners rely more heavily on explicit cognitive mechanisms ... and analytical problem-solving.'",
"level": "B1"
  },
  {
"id": 18,
"category": "Reading Comprehension",
"passage": "For decades, conventional neurological dogma maintained that the adult human brain was a rigid, unalterable organ whose capacity for cellular reorganization ceased shortly after adolescence. However, modern neuroimaging technologies have shattered this static assumption, revealing a phenomenon known as neuroplasticity—the nervous system's remarkable ability to reorganize its structure, functions, and connections in response to experiential learning and environmental demands.<br><br>This adaptive capacity is particularly evident in the realm of second language acquisition among adults. While children internalize phonology and syntax implicitly through immersive socialization, adult learners rely more heavily on explicit cognitive mechanisms, recruiting prefrontal cortical regions responsible for executive control and analytical problem-solving. Neuroscientists have observed that intensive language training induces measurable increases in gray matter density within the left inferior frontal gyrus and enhances the structural integrity of white matter tracts connecting distant cerebral hemispheres. Crucially, these neuroplastic alterations are not merely cosmetic; they directly correlate with cognitive resilience, providing a documented buffering effect against age-related neurodegenerative pathologies such as Alzheimer's disease.",
"prompt": "The word <strong>&lsquo;shattered&rsquo;</strong> in the first paragraph is closest in meaning to:",
"options": [
  {
    "key": "A",
    "text": "carefully documented"
  },
  {
    "key": "B",
    "text": "demolished and disproved"
  },
  {
    "key": "C",
    "text": "temporarily suspended"
  },
  {
    "key": "D",
    "text": "statistically reinforced"
  }
],
"answer": "B",
"explanation": "'Shattered this static assumption' ifadesinde shatter, eski ve statik varsayımı 'tuzla buz etmek, kökten çürütüp yıkmak' (demolished, dismantled, disproved) anlamında kullanılmıştır.",
"level": "B2"
  },
  {
"id": 19,
"category": "Reading Comprehension",
"passage": "For decades, conventional neurological dogma maintained that the adult human brain was a rigid, unalterable organ whose capacity for cellular reorganization ceased shortly after adolescence. However, modern neuroimaging technologies have shattered this static assumption, revealing a phenomenon known as neuroplasticity—the nervous system's remarkable ability to reorganize its structure, functions, and connections in response to experiential learning and environmental demands.<br><br>This adaptive capacity is particularly evident in the realm of second language acquisition among adults. While children internalize phonology and syntax implicitly through immersive socialization, adult learners rely more heavily on explicit cognitive mechanisms, recruiting prefrontal cortical regions responsible for executive control and analytical problem-solving. Neuroscientists have observed that intensive language training induces measurable increases in gray matter density within the left inferior frontal gyrus and enhances the structural integrity of white matter tracts connecting distant cerebral hemispheres. Crucially, these neuroplastic alterations are not merely cosmetic; they directly correlate with cognitive resilience, providing a documented buffering effect against age-related neurodegenerative pathologies such as Alzheimer's disease.",
"prompt": "It can be inferred from the second paragraph that acquiring a new language in adulthood:",
"options": [
  {
    "key": "A",
    "text": "Is unlikely to produce any noticeable neuroanatomical benefits unless started before age twenty."
  },
  {
    "key": "B",
    "text": "Weakens white matter connections by overburdening prefrontal cortical networks."
  },
  {
    "key": "C",
    "text": "Provides tangible structural enhancements to the brain that can help delay or mitigate cognitive decline."
  },
  {
    "key": "D",
    "text": "Causes severe mental exhaustion that hastens the onset of memory disorders."
  }
],
"answer": "C",
"explanation": "Metnin son iki cümlesinden, yetişkinlikte dil öğreniminin beyinde gri madde yoğunluğunu ve ak madde bağlantılarını artırdığı ve bunun Alzheimer gibi yaşa bağlı dejenerasyonlara karşı koruyucu/tampon (buffering effect) sağladığı açıkça çıkarılır.",
"level": "B2"
  },
  {
"id": 20,
"category": "Reading Comprehension",
"passage": "For decades, conventional neurological dogma maintained that the adult human brain was a rigid, unalterable organ whose capacity for cellular reorganization ceased shortly after adolescence. However, modern neuroimaging technologies have shattered this static assumption, revealing a phenomenon known as neuroplasticity—the nervous system's remarkable ability to reorganize its structure, functions, and connections in response to experiential learning and environmental demands.<br><br>This adaptive capacity is particularly evident in the realm of second language acquisition among adults. While children internalize phonology and syntax implicitly through immersive socialization, adult learners rely more heavily on explicit cognitive mechanisms, recruiting prefrontal cortical regions responsible for executive control and analytical problem-solving. Neuroscientists have observed that intensive language training induces measurable increases in gray matter density within the left inferior frontal gyrus and enhances the structural integrity of white matter tracts connecting distant cerebral hemispheres. Crucially, these neuroplastic alterations are not merely cosmetic; they directly correlate with cognitive resilience, providing a documented buffering effect against age-related neurodegenerative pathologies such as Alzheimer's disease.",
"prompt": "The author's tone toward modern neuroplasticity research can best be described as:",
"options": [
  {
    "key": "A",
    "text": "cynical and dismissive"
  },
  {
    "key": "B",
    "text": "pessimistic and skeptical"
  },
  {
    "key": "C",
    "text": "neutral and completely unconcerned"
  },
  {
    "key": "D",
    "text": "appreciative and scientifically enthusiastic"
  }
],
"answer": "D",
"explanation": "Yazar 'remarkable ability', 'shattered static assumptions', 'crucially ... not merely cosmetic' gibi güçlü ifadelerle modern nöroplastisite araştırmalarına karşı bilimsel bir takdir ve heyecan (appreciative & scientifically enthusiastic) taşımaktadır.",
"level": "C1"
  },
  {
"category": "Vocabulary in Context",
"level": "B1",
"prompt": "Due to a lack of sunlight and soil nutrients, the garden flowers began to <strong>wither</strong> within a few weeks.",
"options": [
  {
    "key": "A",
    "text": "dry up and fade away"
  },
  {
    "key": "B",
    "text": "bloom and spread rapidly"
  },
  {
    "key": "C",
    "text": "absorb excessive moisture"
  },
  {
    "key": "D",
    "text": "multiply uncontrollably"
  }
],
"answer": "A",
"explanation": "'Wither' fiili bitkiler için 'solmak, kurumak, pörsümek' (dry up, fade away) anlamına gelir. Güneş ve besin eksikliği çiçeğin solmasına yol açar.",
"id": 21
  },
  {
"category": "Vocabulary in Context",
"level": "B1",
"prompt": "The teacher praised the student for her <strong>diligent</strong> work on the science fair project.",
"options": [
  {
    "key": "A",
    "text": "careless and hasty"
  },
  {
    "key": "B",
    "text": "hardworking and thorough"
  },
  {
    "key": "C",
    "text": "reluctant and passive"
  },
  {
    "key": "D",
    "text": "aggressive and boastful"
  }
],
"answer": "B",
"explanation": "'Diligent' sıfatı 'çalışkan, gayretli, titiz' (hardworking, conscientious) demektir. Öğretmenin övgüsü çalışkanlığa yöneliktir.",
"id": 22
  },
  {
"category": "Vocabulary in Context",
"level": "B2",
"prompt": "The government launched an emergency economic plan to <strong>alleviate</strong> the hardships caused by the sudden inflation spike.",
"options": [
  {
    "key": "A",
    "text": "intensify and worsen"
  },
  {
    "key": "B",
    "text": "postpone indefinitely"
  },
  {
    "key": "C",
    "text": "ease and reduce the severity of"
  },
  {
    "key": "D",
    "text": "disguise from the public"
  }
],
"answer": "C",
"explanation": "'Alleviate' fiili 'hafifletmek, dindirmek, acısını azaltmak' (ease, relieve, mitigate) anlamına gelir.",
"id": 23
  },
  {
"category": "Vocabulary in Context",
"level": "B2",
"prompt": "The board decided that investing in fossil fuel exploration was financially <strong>unviable</strong> in the long run.",
"options": [
  {
    "key": "A",
    "text": "immensely profitable"
  },
  {
    "key": "B",
    "text": "strictly confidential"
  },
  {
    "key": "C",
    "text": "universally admired"
  },
  {
    "key": "D",
    "text": "not feasible or sustainable"
  }
],
"answer": "D",
"explanation": "'Unviable' kelimesi 'uygulanamaz, sürdürülemez, yaşayamaz' (not feasible, non-sustainable) anlamına gelir.",
"id": 24
  },
  {
"category": "Vocabulary in Context",
"level": "B2",
"prompt": "Recent satellite imagery provided <strong>compelling</strong> evidence of rapid glacial retreat in the Arctic.",
"options": [
  {
    "key": "A",
    "text": "convincing and persuasive"
  },
  {
    "key": "B",
    "text": "dubious and questionable"
  },
  {
    "key": "C",
    "text": "repetitive and tedious"
  },
  {
    "key": "D",
    "text": "fragmentary and obscure"
  }
],
"answer": "A",
"explanation": "'Compelling' sıfatı kanıtlar için 'ikna edici, tartışmasız, zorlayıcı derecede güçlü' (convincing, persuasive) anlamındadır.",
"id": 25
  },
  {
"category": "Vocabulary in Context",
"level": "C1",
"prompt": "The prime minister was accused of trying to <strong>subvert</strong> democratic institutions by ruling exclusively through executive decrees.",
"options": [
  {
    "key": "A",
    "text": "strengthen and solidify"
  },
  {
    "key": "B",
    "text": "undermine and overthrow"
  },
  {
    "key": "C",
    "text": "reimburse financially"
  },
  {
    "key": "D",
    "text": "publicize transparently"
  }
],
"answer": "B",
"explanation": "'Subvert' fiili 'altını oymak, temelini sarsmak, yıkmaya çalışmak' (undermine, overthrow) anlamına gelir.",
"id": 26
  },
  {
"category": "Vocabulary in Context",
"level": "C1",
"prompt": "The author's latest essay offers a <strong>lucid</strong> explanation of quantum computing principles for the general public.",
"options": [
  {
    "key": "A",
    "text": "convoluted and impenetrable"
  },
  {
    "key": "B",
    "text": "shallow and sensational"
  },
  {
    "key": "C",
    "text": "clear and easy to understand"
  },
  {
    "key": "D",
    "text": "provocative and hostile"
  }
],
"answer": "C",
"explanation": "'Lucid' sıfatı 'açık, berrak, anlaşılır, net' (clear, easily intelligible) demektir.",
"id": 27
  },
  {
"category": "Vocabulary in Context",
"level": "C1",
"prompt": "The prosecutor produced telephone recordings that completely <strong>refuted</strong> the defendant's fabricated alibi.",
"options": [
  {
    "key": "A",
    "text": "authenticated and confirmed"
  },
  {
    "key": "B",
    "text": "duplicated by accident"
  },
  {
    "key": "C",
    "text": "mitigated substantially"
  },
  {
    "key": "D",
    "text": "disproved and falsified"
  }
],
"answer": "D",
"explanation": "'Refute' fiili 'çürütmek, yalanlamak, aksini ispatlamak' (disprove, debunk) anlamına gelir.",
"id": 28
  },
  {
"category": "Vocabulary in Context",
"level": "B2",
"prompt": "Urban planners aim to create <strong>resilient</strong> infrastructure that can withstand extreme climate events.",
"options": [
  {
    "key": "A",
    "text": "able to recover quickly from adversity"
  },
  {
    "key": "B",
    "text": "rigid and unyielding to change"
  },
  {
    "key": "C",
    "text": "costly and aesthetically ornate"
  },
  {
    "key": "D",
    "text": "temporary and disposable"
  }
],
"answer": "A",
"explanation": "'Resilient' sıfatı 'dayanıklı, dirençli, kendini çabuk toparlayan' (robust, adaptable, tough) demektir.",
"id": 29
  },
  {
"category": "Vocabulary in Context",
"level": "B1",
"prompt": "The hotel reception was remarkably <strong>hospitable</strong>, offering complimentary drinks to weary travelers.",
"options": [
  {
    "key": "A",
    "text": "distant and unwelcoming"
  },
  {
    "key": "B",
    "text": "welcoming and friendly to guests"
  },
  {
    "key": "C",
    "text": "cautious and investigative"
  },
  {
    "key": "D",
    "text": "reluctant to communicate"
  }
],
"answer": "B",
"explanation": "'Hospitable' sıfatı 'misafirperver, sıcakkanlı' (welcoming, generous to guests) anlamına gelir.",
"id": 30
  },
  {
"category": "Vocabulary in Context",
"level": "C1",
"prompt": "The historical evidence regarding the origin of the bronze artifact remains fundamentally <strong>equivocal</strong>.",
"options": [
  {
    "key": "A",
    "text": "definitive and beyond all doubt"
  },
  {
    "key": "B",
    "text": "fraudulent and deceitful"
  },
  {
    "key": "C",
    "text": "ambiguous and open to interpretation"
  },
  {
    "key": "D",
    "text": "insignificant and trivial"
  }
],
"answer": "C",
"explanation": "'Equivocal' kelimesi 'muğlak, iki anlamlı, şüpheli' (ambiguous, uncertain) anlamına gelir.",
"id": 31
  },
  {
"category": "Vocabulary in Context",
"level": "B2",
"prompt": "Excessive intake of refined sugars can <strong>jeopardize</strong> metabolic health over time.",
"options": [
  {
    "key": "A",
    "text": "enhance and strengthen"
  },
  {
    "key": "B",
    "text": "regulate organically"
  },
  {
    "key": "C",
    "text": "stabilize steadily"
  },
  {
    "key": "D",
    "text": "endanger and put at risk"
  }
],
"answer": "D",
"explanation": "'Jeopardize' fiili 'tehlikeye atmak, riske sokmak' (endanger, imperil) anlamına gelir.",
"id": 32
  },
  {
"category": "Vocabulary in Context",
"level": "B1",
"prompt": "The manager asked her team to <strong>streamline</strong> the reporting workflow to eliminate duplicate steps.",
"options": [
  {
    "key": "A",
    "text": "make simpler and more efficient"
  },
  {
    "key": "B",
    "text": "complicate with more oversight"
  },
  {
    "key": "C",
    "text": "delay until next month"
  },
  {
    "key": "D",
    "text": "hand over to third parties"
  }
],
"answer": "A",
"explanation": "'Streamline' fiili 'verimli hale getirmek, sadeleştirmek, akıcı kılmak' (simplify, optimize) demektir.",
"id": 33
  },
  {
"category": "Vocabulary in Context",
"level": "C1",
"prompt": "His <strong>meticulous</strong> attention to archival preservation saved thousands of rare handwritten manuscripts from decay.",
"options": [
  {
    "key": "A",
    "text": "occasional and haphazard"
  },
  {
    "key": "B",
    "text": "extremely careful and precise"
  },
  {
    "key": "C",
    "text": "superficial and rushed"
  },
  {
    "key": "D",
    "text": "skeptical and reluctant"
  }
],
"answer": "B",
"explanation": "'Meticulous' sıfatı 'titiz, kılı kırk yaran, son derece dikkatli' (painstaking, scrupulous, thorough) demektir.",
"id": 34
  },
  {
"category": "Sentence Completion",
"level": "B1",
"prompt": "Although renewable energy generation reached record highs last summer, ____.",
"options": [
  {
    "key": "A",
    "text": "fossil fuel subsidies were completely abolished across the continent"
  },
  {
    "key": "B",
    "text": "solar panel installations immediately doubled in residential districts"
  },
  {
    "key": "C",
    "text": "many cities still faced periodic electricity shortages during peak heatwaves"
  },
  {
    "key": "D",
    "text": "energy consumption dropped to its lowest point in five decades"
  }
],
"answer": "C",
"explanation": "'Although' zıtlık bağlacıdır. Yenilenebilir enerjinin rekor kırmasına rağmen şehirlerin hala elektrik kesintileriyle karşılaşması mantıksal zıtlığı tamamlar.",
"id": 35
  },
  {
"category": "Sentence Completion",
"level": "B1",
"prompt": "Unless public transit infrastructure is modernized promptly, ____.",
"options": [
  {
    "key": "A",
    "text": "commuters will gladly give up their private passenger cars"
  },
  {
    "key": "B",
    "text": "air quality in metropolitan areas will show immediate improvement"
  },
  {
    "key": "C",
    "text": "municipal revenues will exceed budgeted targets effortlessly"
  },
  {
    "key": "D",
    "text": "urban traffic congestion will escalate dramatically in the coming decade"
  }
],
"answer": "D",
"explanation": "'Unless' (-medikçe / -mezse) olumsuz koşul bildirir. Toplu taşıma yenilenmezse trafik sıkışıklığının tırmanması beklenen sonuçtur.",
"id": 36
  },
  {
"category": "Sentence Completion",
"level": "B2",
"prompt": "Not only did the breakthrough algorithm accelerate genetic data analysis, ____.",
"options": [
  {
    "key": "A",
    "text": "but it also reduced experimental laboratory costs by half"
  },
  {
    "key": "B",
    "text": "however researchers questioned its fundamental reliability"
  },
  {
    "key": "C",
    "text": "in spite of the severe budget reductions imposed by the university"
  },
  {
    "key": "D",
    "text": "whereas traditional sequencing techniques remained equally rapid"
  }
],
"answer": "A",
"explanation": "'Not only... but also...' kalıbı 'Sadece ... değil, aynı zamanda ... da' yapısını kurar. İlk cümlede devrik yapı (did ... accelerate) kullanılmıştır.",
"id": 37
  },
  {
"category": "Sentence Completion",
"level": "B2",
"prompt": "____ so that doctors could monitor the patient's vital signs without entering the isolation ward.",
"options": [
  {
    "key": "A",
    "text": "Visitors were permitted to sit beside the hospital bed freely"
  },
  {
    "key": "B",
    "text": "A remote telemetry monitoring network was installed in the hospital room"
  },
  {
    "key": "C",
    "text": "Medical supplies were exhausted during the initial wave of the contagion"
  },
  {
    "key": "D",
    "text": "The patient demanded an immediate discharge against clinical advice"
  }
],
"answer": "B",
"explanation": "'So that' (-sın diye / amacıyla) amaç bildirir. Doktorların tecrit odasına girmeden hastayı takip edebilmesi için uzaktan telemetri sistemi kurulması amaca uygun eylemdir.",
"id": 38
  },
  {
"category": "Sentence Completion",
"level": "C1",
"prompt": "Had the central bank raised baseline interest rates earlier in the fiscal cycle, ____.",
"options": [
  {
    "key": "A",
    "text": "commercial banks will expand their retail lending portfolios rapidly"
  },
  {
    "key": "B",
    "text": "domestic currency would depreciate against international benchmarks"
  },
  {
    "key": "C",
    "text": "the hyperinflationary spiral might have been curbed before prices doubled"
  },
  {
    "key": "D",
    "text": "consumer spending continues to reach unprecedented annual highs"
  }
],
"answer": "C",
"explanation": "'Had the central bank raised...' devrik 3. Tip Koşul (Inverted Third Conditional) yapısıdır. Geçmişte gerçekleşmeyen eylemin sonucu 'might have been curbed' ile tamamlanır.",
"id": 39
  },
  {
"category": "Sentence Completion",
"level": "C1",
"prompt": "No sooner had the pharmaceutical company released its clinical trial findings ____.",
"options": [
  {
    "key": "A",
    "text": "when the stock price declined to historic lows on the exchange"
  },
  {
    "key": "B",
    "text": "so that healthcare regulators approved the pediatric formulation"
  },
  {
    "key": "C",
    "text": "as long as competitor laboratories duplicated the molecular synthesis"
  },
  {
    "key": "D",
    "text": "than independent watchdog groups demanded access to the raw data"
  }
],
"answer": "D",
"explanation": "'No sooner ... than ...' kalıbı 'Yapar yapmaz, tam olmuştu ki hemen ardından' anlamındadır. 'No sooner' devrik başlarsa ikinci kısım 'than' ile bağlanır.",
"id": 40
  },
  {
"category": "Sentence Completion",
"level": "B2",
"prompt": "In contrast to conventional internal combustion engines, ____.",
"options": [
  {
    "key": "A",
    "text": "electric powertrains deliver instantaneous torque with zero direct tailpipe emissions"
  },
  {
    "key": "B",
    "text": "diesel vehicles require frequent oil lubrication and periodic filter replacements"
  },
  {
    "key": "C",
    "text": "petroleum refineries expanded their crude oil distillation capacity"
  },
  {
    "key": "D",
    "text": "commuters are increasingly accustomed to rising gasoline pump prices"
  }
],
"answer": "A",
"explanation": "'In contrast to' (-in aksine) karşılaştırma bildirir. Geleneksel içten yanmalı motorların aksine elektrikli motorların sıfır egzoz emisyonu üretmesi karşıtlıktır.",
"id": 41
  },
  {
"category": "Sentence Completion",
"level": "B1",
"prompt": "Since excessive screen time before bedtime disrupts natural melatonin production, ____.",
"options": [
  {
    "key": "A",
    "text": "teenagers fall asleep much faster when browsing social media"
  },
  {
    "key": "B",
    "text": "sleep specialists advise turning off digital displays at least an hour prior to sleep"
  },
  {
    "key": "C",
    "text": "bright blue light helps reset the circadian rhythm peacefully"
  },
  {
    "key": "D",
    "text": "smartphones are now prescribed as effective insomnia remedies"
  }
],
"answer": "B",
"explanation": "'Since' (-den dolayı / mademki) neden bildirir. Ekran ışığının melatonini bozması sebebiyle uzmanların ekranları kapatmayı önermesi mantıksal nedenselliktir.",
"id": 42
  },
  {
"category": "Sentence Completion",
"level": "C1",
"prompt": "Far from being a mere decorative accessory, ____.",
"options": [
  {
    "key": "A",
    "text": "jewelry design remains a flourishing commercial enterprise in metropolitan centers"
  },
  {
    "key": "B",
    "text": "fashion models frequently display ornamental wristwatches on runways"
  },
  {
    "key": "C",
    "text": "the protective chitinous exoskeleton of insects serves as an indispensable barrier against desiccation"
  },
  {
    "key": "D",
    "text": "interior decorators recommend hanging minimalist tapestries on vacant walls"
  }
],
"answer": "C",
"explanation": "'Far from being...' (Sadece bir süs olmaktan çok uzak olarak / aksine) yapısı, böceklerin dış iskeletinin hayati bir bariyer olduğunu vurgulayan A seçeneğiyle tamamlanır.",
"id": 43
  },
  {
"category": "Sentence Completion",
"level": "B2",
"prompt": "Whereas the western hemisphere experienced an unusually mild winter, ____.",
"options": [
  {
    "key": "A",
    "text": "meteorologists accurately forecast precipitation levels globally"
  },
  {
    "key": "B",
    "text": "heating oil prices plummeted to historic lows internationally"
  },
  {
    "key": "C",
    "text": "migratory birds returned to their breeding grounds ahead of schedule"
  },
  {
    "key": "D",
    "text": "parts of eastern Eurasia suffered record-breaking sub-zero temperatures and blizzards"
  }
],
"answer": "D",
"explanation": "'Whereas' (oysaki / karşın) tezatlık bildirir. Batının ılık kış geçirmesine karşılık Avrasya'nın rekor dondurucu soğuklar yaşaması zıtlığı kurar.",
"id": 44
  },
  {
"category": "Sentence Completion",
"level": "B1",
"prompt": "In order to ensure that all team members remained aligned on quarterly deliverables, ____.",
"options": [
  {
    "key": "A",
    "text": "the project manager organized a brief daily stand-up meeting every morning"
  },
  {
    "key": "B",
    "text": "individual developers worked in complete isolation without updating tickets"
  },
  {
    "key": "C",
    "text": "the software launch date was repeatedly postponed without explanation"
  },
  {
    "key": "D",
    "text": "communication channels were restricted to emergency voice calls"
  }
],
"answer": "A",
"explanation": "'In order to ensure...' (Sağlamak amacıyla) amaç yapısıdır. Ekip uyumunu sağlamak için her sabah kısa toplantı yapılması amaca hizmet eder.",
"id": 45
  },
  {
"category": "Sentence Completion",
"level": "C1",
"prompt": "Compelling though the empirical evidence presented by the defense was, ____.",
"options": [
  {
    "key": "A",
    "text": "the jury delivered an instantaneous and unanimous verdict of acquittal"
  },
  {
    "key": "B",
    "text": "the presiding magistrate remained unconvinced of the corporation's innocence"
  },
  {
    "key": "C",
    "text": "the lead prosecutor immediately conceded defeat and withdrew the indictment"
  },
  {
    "key": "D",
    "text": "public opinion unconditionally shifted in favor of the accused executive"
  }
],
"answer": "B",
"explanation": "'Adjective + though + subject + verb' yapısı (Compelling though the evidence was = Kanıtlar her ne kadar ikna edici olsa da) zıtlık bildirir. Hakimin ikna olmaması doğru zıtlıktır.",
"id": 46
  },
  {
"category": "Sentence Completion",
"level": "B2",
"prompt": "Because the supply chain disruption hindered raw component deliveries, ____.",
"options": [
  {
    "key": "A",
    "text": "dealerships enjoyed an unprecedented surplus of new vehicles"
  },
  {
    "key": "B",
    "text": "production volumes exceeded annual projections by twenty percent"
  },
  {
    "key": "C",
    "text": "automakers were compelled to temporarily halt assembly line operations"
  },
  {
    "key": "D",
    "text": "consumer demand for electric scooters vanished overnight"
  }
],
"answer": "C",
"explanation": "'Because' neden-sonuç bağlar. Parça teslimatının aksaması sebebiyle otomobil üreticilerinin montaj hatlarını durdurmak zorunda kalması mantıksal sonuçtur.",
"id": 47
  },
  {
"category": "Sentence Completion",
"level": "B1",
"prompt": "Whenever she feels overwhelmed by academic deadlines and pressure, ____.",
"options": [
  {
    "key": "A",
    "text": "she registers for three additional graduate-level courses"
  },
  {
    "key": "B",
    "text": "she discards her research notes into the recycling bin"
  },
  {
    "key": "C",
    "text": "she drinks excessive amounts of espresso and stays awake for days"
  },
  {
    "key": "D",
    "text": "she takes a brisk walk in the woods to clear her mind"
  }
],
"answer": "D",
"explanation": "'Whenever...' (Her ne zaman ... olsa) rutin alışkanlık bildirir. Bunalınca zihnini açmak için yürüyüşe çıkması yapıcı ve doğal tamamlayıcıdır.",
"id": 48
  },
  {
"category": "Sentence Completion",
"level": "C1",
"prompt": "Much as historians admire the strategic genius of ancient Roman commanders, ____.",
"options": [
  {
    "key": "A",
    "text": "they cannot overlook the catastrophic civilian casualties of the imperial conquests"
  },
  {
    "key": "B",
    "text": "they universally proclaim the Pax Romana as an era of total egalitarian peace"
  },
  {
    "key": "C",
    "text": "they reject all written accounts preserved by contemporaneous chroniclers"
  },
  {
    "key": "D",
    "text": "they prioritize archaeological excavations over documentary scrutiny"
  }
],
"answer": "A",
"explanation": "'Much as...' (Her ne kadar çok ... olsalar da / -e rağmen) zıtlık yapısıdır. Romalı komutanların dehasına hayran olunmasına rağmen sivil kayıpların göz ardı edilememesi zıtlığı tamamlar.",
"id": 49
  },
  {
"category": "Sentence Completion",
"level": "B2",
"prompt": "Provided that all safety protocols are strictly enforced by the supervisory staff, ____.",
"options": [
  {
    "key": "A",
    "text": "dangerous toxic fumes will inevitably leak into adjacent municipal districts"
  },
  {
    "key": "B",
    "text": "the high-pressure chemical laboratory can operate with minimal incident risk"
  },
  {
    "key": "C",
    "text": "workers will stage an immediate walkout protesting hazardous conditions"
  },
  {
    "key": "D",
    "text": "insurance premiums will increase exponentially year over year"
  }
],
"answer": "B",
"explanation": "'Provided that' (Koşuluyla / Şartıyla = If) olumlu şart bildirir. Güvenlik protokolleri uygulandığı takdirde tesisin minimum riskle çalışabilmesi doğru koşuldur.",
"id": 50
  },
  {
"category": "Sentence Completion",
"level": "C1",
"prompt": "Lest the confidential diplomatic cables be intercepted by hostile surveillance operatives, ____.",
"options": [
  {
    "key": "A",
    "text": "ambassadors shared unencrypted briefings openly on social networking portals"
  },
  {
    "key": "B",
    "text": "press conferences were organized daily to broadcast internal deliberations"
  },
  {
    "key": "C",
    "text": "the ministry transmitted all sensitive correspondence via quantum-encrypted fiber lines"
  },
  {
    "key": "D",
    "text": "foreign intelligence agents were granted unrestricted clearance to embassy archives"
  }
],
"answer": "C",
"explanation": "'Lest' (-mesin / korkusuyla) sakınma bildirir. Gizli diplomatik yazışmalar ele geçirilmesin diye kuantum şifreli hatların kullanılması doğru tedbirdir.",
"id": 51
  },
  {
"category": "Sentence Completion",
"level": "B1",
"prompt": "Even if the weather forecast predicts light rain tomorrow afternoon, ____.",
"options": [
  {
    "key": "A",
    "text": "the entire summer festival is permanently canceled for the season"
  },
  {
    "key": "B",
    "text": "temperatures will immediately plunge below freezing point"
  },
  {
    "key": "C",
    "text": "visitors will require desert survival gear and emergency flares"
  },
  {
    "key": "D",
    "text": "we will continue our planned archaeological excursion wearing waterproof coats"
  }
],
"answer": "D",
"explanation": "'Even if' (Olsa bile) taviz bağlacıdır. Hafif yağmur tahmin edilse bile geziye su geçirmez giysilerle devam edilmesi doğru tamamlamadır.",
"id": 52
  },
  {
"category": "Sentence Completion",
"level": "B2",
"prompt": "____, whereas urban dwellers often face elevated levels of noise pollution and sensory overload.",
"options": [
  {
    "key": "A",
    "text": "Rural populations generally report lower stress levels and closer proximity to nature"
  },
  {
    "key": "B",
    "text": "Metropolitan residents enjoy immediate access to specialized medical clinics"
  },
  {
    "key": "C",
    "text": "High-density apartment complexes dominate the central business district"
  },
  {
    "key": "D",
    "text": "Automobile horns and construction machinery operate twenty-four hours a day"
  }
],
"answer": "A",
"explanation": "'Whereas' şehir ve kır yaşamını karşılaştırır. Şehirdekilerin gürültü ve strese maruz kalmasına karşılık kırsaldakilerin doğaya yakın ve düşük stresli olması doğru eşleşmedir.",
"id": 53
  },
  {
"category": "Sentence Completion",
"level": "C1",
"prompt": "Scarcely had the volcanic eruption ceased ____.",
"options": [
  {
    "key": "A",
    "text": "than international tourist flights resumed their normal landing schedule"
  },
  {
    "key": "B",
    "text": "when emergency relief teams began evacuating stranded island residents"
  },
  {
    "key": "C",
    "text": "while boiling lava rivers continued engulfing coastal orchards"
  },
  {
    "key": "D",
    "text": "as soon as geological sensors lost battery connection permanently"
  }
],
"answer": "B",
"explanation": "'Scarcely ... when ...' kalıbı 'Tam durmuştu ki ... hemen oldu' anlamındadır. 'Scarcely' devrik yapısı 'when' ile tamamlanır.",
"id": 54
  },
  {
"category": "Cloze Test",
"level": "B1",
"prompt": "Honeybees play a pivotal role in terrestrial ecosystems. As they collect nectar, they unintentionally <strong>[1]</strong> pollen from one blossom to another, enabling plants to reproduce. Without this natural pollination service, agricultural output would decline <strong>[2]</strong> across the globe.<br><br><strong>Soru [1]:</strong>",
"options": [
  {
    "key": "A",
    "text": "withhold"
  },
  {
    "key": "B",
    "text": "destroy"
  },
  {
    "key": "C",
    "text": "transfer"
  },
  {
    "key": "D",
    "text": "manufacture"
  }
],
"answer": "C",
"explanation": "Arılar nektar toplarken polenleri bir çiçekten diğerine 'transfer' (taşır, aktarır). Doğru kelime 'transfer'dir.",
"id": 55
  },
  {
"category": "Cloze Test",
"level": "B1",
"prompt": "Honeybees play a pivotal role in terrestrial ecosystems. As they collect nectar, they unintentionally transfer pollen from one blossom to another, enabling plants to reproduce. Without this natural pollination service, agricultural output would decline <strong>[2]</strong> across the globe.<br><br><strong>Soru [2]:</strong>",
"options": [
  {
    "key": "A",
    "text": "barely"
  },
  {
    "key": "B",
    "text": "superficially"
  },
  {
    "key": "C",
    "text": "tentatively"
  },
  {
    "key": "D",
    "text": "drastically"
  }
],
"answer": "D",
"explanation": "Tozlaşma olmazsa tarımsal üretim 'drastically' (dramatik biçimde, son derece sert) düşer.",
"id": 56
  },
  {
"category": "Cloze Test",
"level": "B2",
"prompt": "Over the past century, global antibiotics have saved millions of lives from lethal bacterial infections. However, the persistent overuse of these pharmaceuticals has <strong>[3]</strong> the emergence of resistant superbugs. If clinical stewardship is not enacted, medicine could <strong>[4]</strong> to a pre-antibiotic era.<br><br><strong>Soru [3]:</strong>",
"options": [
  {
    "key": "A",
    "text": "accelerated"
  },
  {
    "key": "B",
    "text": "eradicated"
  },
  {
    "key": "C",
    "text": "prohibited"
  },
  {
    "key": "D",
    "text": "counteracted"
  }
],
"answer": "A",
"explanation": "Antibiyotiklerin aşırı kullanımı dirençli bakterilerin ortaya çıkışını 'accelerated' (hızlandırmıştır).",
"id": 57
  },
  {
"category": "Cloze Test",
"level": "B2",
"prompt": "Over the past century, global antibiotics have saved millions of lives from lethal bacterial infections. However, the persistent overuse of these pharmaceuticals has accelerated the emergence of resistant superbugs. If clinical stewardship is not enacted, medicine could <strong>[4]</strong> to a pre-antibiotic era.<br><br><strong>Soru [4]:</strong>",
"options": [
  {
    "key": "A",
    "text": "advance"
  },
  {
    "key": "B",
    "text": "revert"
  },
  {
    "key": "C",
    "text": "aspire"
  },
  {
    "key": "D",
    "text": "convert"
  }
],
"answer": "B",
"explanation": "'Revert to' eski bir duruma veya aşamaya geri dönmek/gerilemek anlamına gelir.",
"id": 58
  },
  {
"category": "Cloze Test",
"level": "C1",
"prompt": "Deep-sea trenches represent some of the most hostile biomes on Earth. Organisms thriving at these abyssal depths must endure crushing hydrostatic pressure, complete darkness, and near-freezing temperatures. Consequently, their cellular membranes exhibit unique biochemical adaptations that prevent proteins from <strong>[5]</strong> under immense force.<br><br><strong>Soru [5]:</strong>",
"options": [
  {
    "key": "A",
    "text": "proliferating"
  },
  {
    "key": "B",
    "text": "synthesizing"
  },
  {
    "key": "C",
    "text": "denaturing"
  },
  {
    "key": "D",
    "text": "illuminating"
  }
],
"answer": "C",
"explanation": "'Denaturing' biyokimyada proteinlerin yapısının bozulması, işlevini kaybetmesi demektir.",
"id": 59
  },
  {
"category": "Cloze Test",
"level": "B2",
"prompt": "Language acquisition in early childhood relies heavily on environmental immersion. Children do not merely memorize grammatical paradigms; rather, they <strong>[6]</strong> linguistic rules intuitively through conversational interaction with caregivers.<br><br><strong>Soru [6]:</strong>",
"options": [
  {
    "key": "A",
    "text": "repudiate"
  },
  {
    "key": "B",
    "text": "dismantle"
  },
  {
    "key": "C",
    "text": "fabricated"
  },
  {
    "key": "D",
    "text": "internalize"
  }
],
"answer": "D",
"explanation": "Çocuklar dil kurallarını ezberlemez, sezgisel olarak 'internalize' (içselleştirir).",
"id": 60
  },
  {
"category": "Cloze Test",
"level": "C1",
"prompt": "The discovery of gravitational waves in 2015 marked a monumental paradigm shift in astrophysics. By observing subtle ripples in spacetime caused by colliding black holes, scientists gained an entirely novel observational window that <strong>[7]</strong> electromagnetic telescopes.<br><br><strong>Soru [7]:</strong>",
"options": [
  {
    "key": "A",
    "text": "complements"
  },
  {
    "key": "B",
    "text": "contradicts"
  },
  {
    "key": "C",
    "text": "invalidates"
  },
  {
    "key": "D",
    "text": "obliterates"
  }
],
"answer": "A",
"explanation": "Yerçekimsel dalgalar optik teleskopları geçersiz kılmaz, onları 'complements' (tamamlar, bütünler).",
"id": 61
  },
  {
"category": "Cloze Test",
"level": "B1",
"prompt": "Regular cardiovascular physical exercise stimulates blood circulation and releases endorphins. These natural neurochemicals help alleviate symptoms of mild anxiety and <strong>[8]</strong> overall emotional well-being.<br><br><strong>Soru [8]:</strong>",
"options": [
  {
    "key": "A",
    "text": "impair"
  },
  {
    "key": "B",
    "text": "boost"
  },
  {
    "key": "C",
    "text": "deteriorate"
  },
  {
    "key": "D",
    "text": "neglect"
  }
],
"answer": "B",
"explanation": "Endorfin hormonları duygusal sağlığı 'boost' (artırır, yukarı taşır).",
"id": 62
  },
  {
"category": "Cloze Test",
"level": "C1",
"prompt": "During periods of severe macroeconomic instability, central banks often act as lenders of last resort. By injecting liquidity into stressed financial institutions, they prevent bank runs from <strong>[9]</strong> into nationwide systemic insolvency.<br><br><strong>Soru [9]:</strong>",
"options": [
  {
    "key": "A",
    "text": "subsiding"
  },
  {
    "key": "B",
    "text": "stabilizing"
  },
  {
    "key": "C",
    "text": "metastasizing"
  },
  {
    "key": "D",
    "text": "ameliorating"
  }
],
"answer": "C",
"explanation": "'Metastasizing into' mecazi olarak bir krizin veya hastalığın yayılarak tüm sisteme sıçraması anlamına gelir.",
"id": 63
  },
  {
"category": "Cloze Test",
"level": "B2",
"prompt": "Coral reefs occupy less than one percent of the ocean floor, yet they harbor over a quarter of all marine species. Rising ocean temperatures have caused widespread coral bleaching, which threatens to <strong>[10]</strong> entire coastal marine ecosystems.<br><br><strong>Soru [10]:</strong>",
"options": [
  {
    "key": "A",
    "text": "regenerate"
  },
  {
    "key": "B",
    "text": "cultivate"
  },
  {
    "key": "C",
    "text": "fertilize"
  },
  {
    "key": "D",
    "text": "devastate"
  }
],
"answer": "D",
"explanation": "Mercanların beyazlaması deniz ekosistemlerini 'devastate' (harap eder, yerle bir eder).",
"id": 64
  },
  {
"category": "Cloze Test",
"level": "B1",
"prompt": "Electric mobility represents a critical milestone in decarbonization. Modern lithium batteries possess higher energy density, enabling vehicles to travel longer distances on a single charge without <strong>[11]</strong> frequent stops.<br><br><strong>Soru [11]:</strong>",
"options": [
  {
    "key": "A",
    "text": "requiring"
  },
  {
    "key": "B",
    "text": "preventing"
  },
  {
    "key": "C",
    "text": "forbidding"
  },
  {
    "key": "D",
    "text": "canceling"
  }
],
"answer": "A",
"explanation": "Daha yüksek menzil, sık duraklamalar 'requiring' (gerektirmeden) yol almayı sağlar.",
"id": 65
  },
  {
"category": "Cloze Test",
"level": "C1",
"prompt": "In cognitive psychology, the confirmation bias refers to the tendency of individuals to seek out information that corroborates their preexisting beliefs while <strong>[12]</strong> contradictory evidence.<br><br><strong>Soru [12]:</strong>",
"options": [
  {
    "key": "A",
    "text": "revering"
  },
  {
    "key": "B",
    "text": "dismissing"
  },
  {
    "key": "C",
    "text": "substantiating"
  },
  {
    "key": "D",
    "text": "amplifying"
  }
],
"answer": "B",
"explanation": "Doğrulama yanlılığı (confirmation bias) karşıt kanıtları 'dismissing' (görmezden gelme, reddetme) eğilimidir.",
"id": 66
  },
  {
"category": "Cloze Test",
"level": "B2",
"prompt": "Deforestation in tropical basins not only diminishes biological diversity, but also severely impairs the regional water cycle. Trees absorb rainfall and release vapor back into the atmosphere, a process that <strong>[13]</strong> cloud formation.<br><br><strong>Soru [13]:</strong>",
"options": [
  {
    "key": "A",
    "text": "suppresses"
  },
  {
    "key": "B",
    "text": "obstructs"
  },
  {
    "key": "C",
    "text": "stimulates"
  },
  {
    "key": "D",
    "text": "prohibits"
  }
],
"answer": "C",
"explanation": "Ağaçların buhar salması bulut oluşumunu 'stimulates' (tetikler, uyarır, teşvik eder).",
"id": 67
  },
  {
"category": "Cloze Test",
"level": "B1",
"prompt": "Learning a new foreign language stimulates brain regions associated with memory and problem-solving. Studies show that bilingual individuals are better equipped to <strong>[14]</strong> between multiple cognitive tasks.<br><br><strong>Soru [14]:</strong>",
"options": [
  {
    "key": "A",
    "text": "hesitate"
  },
  {
    "key": "B",
    "text": "surrender"
  },
  {
    "key": "C",
    "text": "quarrel"
  },
  {
    "key": "D",
    "text": "switch"
  }
],
"answer": "D",
"explanation": "İki dilli bireyler görevler arasında geçiş yapmada ('switch between tasks') daha yetkindir.",
"id": 68
  },
  {
"category": "Cloze Test",
"level": "C1",
"prompt": "Despite centuries of philosophical inquiry, the fundamental nature of conscious subjective experience remains an elusive enigma. Materialist theories struggle to explain how purely physiological brain states give rise to <strong>[15]</strong> qualia.<br><br><strong>Soru [15]:</strong>",
"options": [
  {
    "key": "A",
    "text": "subjective"
  },
  {
    "key": "B",
    "text": "mechanical"
  },
  {
    "key": "C",
    "text": "inanimate"
  },
  {
    "key": "D",
    "text": "fraudulent"
  }
],
"answer": "A",
"explanation": "Zihin felsefesinde qualia (niteliksel deneyimler) 'subjective' (öznel, kişiye özel duyumlar) olarak nitelendirilir.",
"id": 69
  },
  {
"category": "Restatement",
"level": "B1",
"prompt": "<strong>Orijinal Cümle:</strong> The train was delayed by half an hour due to severe snowfall, so we missed our connecting ferry.",
"options": [
  {
    "key": "A",
    "text": "Even though it snowed heavily, the ferry waited half an hour for our delayed train."
  },
  {
    "key": "B",
    "text": "Because heavy snow postponed our train by thirty minutes, we were unable to catch the ferry."
  },
  {
    "key": "C",
    "text": "We decided to take a ferry instead of the train because the snowstorm was dangerous."
  },
  {
    "key": "D",
    "text": "The snowfall stopped right after our train arrived, allowing us to board the ferry easily."
  }
],
"answer": "B",
"explanation": "Orijinal cümledeki neden (yoğun kar sebebiyle 30 dk rötar) ve sonuç (vapurun kaçırılması) tam olarak A seçeneğinde ifade edilmiştir.",
"id": 70
  },
  {
"category": "Restatement",
"level": "B2",
"prompt": "<strong>Orijinal Cümle:</strong> It was only after conducting three rigorous field tests that engineers identified the flaw in the wing structure.",
"options": [
  {
    "key": "A",
    "text": "The structural flaw was so obvious that engineers resolved it before initiating field trials."
  },
  {
    "key": "B",
    "text": "Three separate engineering teams failed to locate any defects during preliminary wing inspections."
  },
  {
    "key": "C",
    "text": "Engineers discovered the structural defect in the wing only when they had completed three meticulous field trials."
  },
  {
    "key": "D",
    "text": "Conducting field tests on the wing structure proved completely unnecessary for identifying the defect."
  }
],
"answer": "C",
"explanation": "'It was only after... that...' (Ancak ... yapıldıktan sonradır ki) vurgusu doğru şıkta 'only when they had completed three meticulous field trials' ile eşanlamlıdır.",
"id": 71
  },
  {
"category": "Restatement",
"level": "C1",
"prompt": "<strong>Orijinal Cümle:</strong> Far from being mutually exclusive, economic development and ecological stewardship can reinforce each other if governed by visionary policies.",
"options": [
  {
    "key": "A",
    "text": "Economic expansion inevitably comes at the expense of ecological conservation regardless of political vision."
  },
  {
    "key": "B",
    "text": "Visionary leaders generally prioritize immediate industrial growth over long-term environmental sustainability."
  },
  {
    "key": "C",
    "text": "Neither economic prosperity nor environmental protection can be achieved under current policy frameworks."
  },
  {
    "key": "D",
    "text": "When guided by forward-looking governance, financial growth and environmental protection can be mutually supportive rather than conflicting."
  }
],
"answer": "D",
"explanation": "'Far from being mutually exclusive' (birbirini dışlamanın aksine) ve 'reinforce each other' (birbirini desteklemek) ifadeleri A'da 'mutually supportive rather than conflicting' ile tam örtüşür.",
"id": 72
  },
  {
"category": "Restatement",
"level": "B1",
"prompt": "<strong>Orijinal Cümle:</strong> Few students were aware that the library offered complimentary access to international academic journals.",
"options": [
  {
    "key": "A",
    "text": "Hardly any students knew that they could browse global academic journals at the library for free."
  },
  {
    "key": "B",
    "text": "Most students regularly accessed paid international journals using their library cards."
  },
  {
    "key": "C",
    "text": "The library restricted access to foreign academic publications to postgraduate students only."
  },
  {
    "key": "D",
    "text": "Students demanded that the university library provide free subscriptions to research periodicals."
  }
],
"answer": "A",
"explanation": "'Few students were aware' (Pek az öğrenci farkındaydı / Neredeyse hiçbiri bilmiyordu = Hardly any knew) ve 'complimentary access' (ücretsiz erişim = for free) A'da verilmiştir.",
"id": 73
  },
  {
"category": "Restatement",
"level": "B2",
"prompt": "<strong>Orijinal Cümle:</strong> Had the municipal authorities acted promptly to repair the embankment, the floodwaters would not have inundated the residential quarter.",
"options": [
  {
    "key": "A",
    "text": "The residential neighborhood flooded despite the city council's speedy restoration of the river embankment."
  },
  {
    "key": "B",
    "text": "Because city officials failed to fix the levee in a timely manner, residential homes were submerged by floodwaters."
  },
  {
    "key": "C",
    "text": "Prompt repair of the river barrier proved completely futile against the unprecedented deluge."
  },
  {
    "key": "D",
    "text": "Residents evacuated their homes before municipal workers began restoring the protective barrier."
  }
],
"answer": "B",
"explanation": "3. Tip devrik şart cümlesi (Had authorities acted promptly...): Belediye zamanında seti onarmadığı için evler sular altında kalmıştır. Gerçekleşen durum A şıkkıdır.",
"id": 74
  },
  {
"category": "Restatement",
"level": "C1",
"prompt": "<strong>Orijinal Cümle:</strong> The author's thesis that prehistoric societies were predominantly egalitarian has met with fierce resistance from orthodox anthropologists.",
"options": [
  {
    "key": "A",
    "text": "Mainstream anthropological scholars have universally embraced the author's argument on prehistoric equality."
  },
  {
    "key": "B",
    "text": "Prehistoric human societies were notoriously hierarchical according to the author's controversial findings."
  },
  {
    "key": "C",
    "text": "Traditional anthropologists have vehemently contested the writer's claim regarding the egalitarian nature of ancient communities."
  },
  {
    "key": "D",
    "text": "Orthodox anthropologists were the first to demonstrate that ancient hunter-gatherers lived in egalitarian bands."
  }
],
"answer": "C",
"explanation": "'Met with fierce resistance from orthodox anthropologists' (geleneksel antropologların sert direnişiyle karşılaştı) ifadesi A'daki 'have vehemently contested' ile birebir örtüşür.",
"id": 75
  },
  {
"category": "Restatement",
"level": "B2",
"prompt": "<strong>Orijinal Cümle:</strong> Not until the late twentieth century did historians fully acknowledge the indispensable contribution of female codebreakers during World War II.",
"options": [
  {
    "key": "A",
    "text": "Female codebreakers were widely celebrated by contemporaneous wartime historians for their decryption triumphs."
  },
  {
    "key": "B",
    "text": "Historians in the twentieth century doubted that women had played any meaningful role in military intelligence."
  },
  {
    "key": "C",
    "text": "Women were excluded from wartime cryptographic facilities until the final decades of the twentieth century."
  },
  {
    "key": "D",
    "text": "It took until the end of the twentieth century for historians to properly recognize how crucial women cryptanalysts were during the Second World War."
  }
],
"answer": "D",
"explanation": "'Not until... did they acknowledge' (Ancak ...'de kabul ettiler / O zamana kadar fark etmediler) A'daki 'It took until the end... to properly recognize' cümlesiyle tam eşanlamlıdır.",
"id": 76
  },
  {
"category": "Restatement",
"level": "B1",
"prompt": "<strong>Orijinal Cümle:</strong> Cycling is not only environmentally sustainable, but it also improves personal cardiovascular fitness.",
"options": [
  {
    "key": "A",
    "text": "Besides being eco-friendly, riding a bicycle benefits an individual's heart and stamina."
  },
  {
    "key": "B",
    "text": "Cycling protects the environment, but it has minimal impact on human physical health."
  },
  {
    "key": "C",
    "text": "People who cycle regularly do so purely for environmental reasons rather than health."
  },
  {
    "key": "D",
    "text": "Improving cardiovascular fitness requires intense workouts beyond casual bicycle commuting."
  }
],
"answer": "A",
"explanation": "'Not only... but also...' iki faydayı birleştirir: Çevre dostu olması ve kalp sağlığını geliştirmesi. doğru seçenek 'Besides being eco-friendly...' ile bunu tam verir.",
"id": 77
  },
  {
"category": "Restatement",
"level": "C1",
"prompt": "<strong>Orijinal Cümle:</strong> So complex is the human genome that deciphering the function of non-coding DNA sequences will likely occupy geneticists for generations.",
"options": [
  {
    "key": "A",
    "text": "Geneticists have already decrypted the majority of non-coding sequences despite their initial complexity."
  },
  {
    "key": "B",
    "text": "Because the human genome is exceptionally intricate, unraveling the role of its non-coding regions is expected to take many decades of research."
  },
  {
    "key": "C",
    "text": "Non-coding DNA sequences are so simple that future generations of scientists will ignore them entirely."
  },
  {
    "key": "D",
    "text": "Deciphering human genetics will be accomplished within this century provided computer algorithms advance."
  }
],
"answer": "B",
"explanation": "'So complex is X that...' (X o kadar karmaşıktır ki...) devrik sonucu A'daki 'Because the human genome is exceptionally intricate, unraveling... will take decades' ile aynı anlamdadır.",
"id": 78
  },
  {
"category": "Restatement",
"level": "B2",
"prompt": "<strong>Orijinal Cümle:</strong> The company's refusal to accommodate remote work requests triggered a wave of voluntary resignations among its senior engineers.",
"options": [
  {
    "key": "A",
    "text": "Senior engineers were dismissed by management after demanding flexible remote working arrangements."
  },
  {
    "key": "B",
    "text": "The company permitted remote work specifically to prevent senior staff from accepting rival job offers."
  },
  {
    "key": "C",
    "text": "Many senior engineers chose to quit their jobs because the corporation would not allow them to work from home."
  },
  {
    "key": "D",
    "text": "Voluntary resignations decreased substantially once the company introduced hybrid working policies."
  }
],
"answer": "C",
"explanation": "Şirketin uzaktan çalışmayı reddetmesi (refusal to accommodate remote work) kıdemli mühendislerin istifasına (voluntary resignations) yol açmıştır. Doğru cevap A'dır.",
"id": 79
  },
  {
"category": "Restatement",
"level": "C1",
"prompt": "<strong>Orijinal Cümle:</strong> Inadvertently omitting citation of prior scholarship can severely compromise an academic's professional reputation, even if done without deceptive intent.",
"options": [
  {
    "key": "A",
    "text": "Scholars are forgiven for missing citations as long as the omission was proven to be purely accidental."
  },
  {
    "key": "B",
    "text": "Deliberate plagiarism carries severe penalties, whereas careless referencing rarely impacts academic standing."
  },
  {
    "key": "C",
    "text": "Citing every historical paper is impractical, so academic committees overlook minor referencing errors."
  },
  {
    "key": "D",
    "text": "Failing to credit previous research accidentally can still gravely damage a scholar's standing, regardless of whether there was any malice."
  }
],
"answer": "D",
"explanation": "'Inadvertently' (kazara, istemeden) atlamanın bile akademisyenin itibarına zarar verebileceği (compromise reputation) doğru şıkta kusursuz aktarılmıştır.",
"id": 80
  },
  {
"category": "Reading Comprehension",
"level": "B1",
"prompt": "<strong>Paragraf:</strong><br>Urban vertical farming utilizes indoor hydroponic trays stacked in tall towers. By controlling LED wavelengths, humidity, and nutrient delivery, vertical farms use ninety-five percent less water than conventional outdoor agriculture and eliminate the need for synthetic chemical pesticides.<br><br><strong>Soru:</strong> It can be understood from the passage that vertical farming ____.",
"options": [
  {
    "key": "A",
    "text": "achieves massive water conservation compared to traditional open-field farming"
  },
  {
    "key": "B",
    "text": "depends entirely on natural outdoor sunlight to stimulate crop growth"
  },
  {
    "key": "C",
    "text": "requires higher quantities of chemical pesticides to protect indoor plants"
  },
  {
    "key": "D",
    "text": "is restricted to arid desert regions where soil is completely infertile"
  }
],
"answer": "A",
"explanation": "Metinde vertical farming'in geleneksel tarıma kıyasla %95 daha az su kullandığı ('ninety-five percent less water') açıkça belirtilmiştir.",
"id": 81
  },
  {
"category": "Reading Comprehension",
"level": "B2",
"prompt": "<strong>Paragraf:</strong><br>The gut-brain axis represents a bidirectional communication network between the central nervous system and the gastrointestinal tract. Billions of intestinal microbes produce neurotransmitters, such as serotonin, that modulate emotional regulation and stress reactivity. Consequently, nutritional imbalances can directly impact psychiatric well-being.<br><br><strong>Soru:</strong> The author implies that mental health ____.",
"options": [
  {
    "key": "A",
    "text": "can be treated exclusively through psychiatric counseling without dietary oversight"
  },
  {
    "key": "B",
    "text": "is intimately linked to the biological balance of bacteria within the human digestive system"
  },
  {
    "key": "C",
    "text": "originates solely from genetic predispositions located in the cerebral cortex"
  },
  {
    "key": "D",
    "text": "is entirely independent of chemical signaling generated by internal organs"
  }
],
"answer": "B",
"explanation": "Metinde bağırsak bakterilerinin serotonin üretip duyguları etkilediği, dolayısıyla beslenme ve bağırsak dengesinin ruh sağlığıyla doğrudan bağlantılı olduğu açıklanmaktadır.",
"id": 82
  },
  {
"category": "Reading Comprehension",
"level": "C1",
"prompt": "<strong>Paragraf:</strong><br>The tragedy of the commons describes an economic dilemma where individual users, acting independently according to their self-interest, deplete or spoil a shared resource, even when it is clear that doing so is contrary to the common good. From overfished ocean basins to atmospheric greenhouse emissions, uncoordinated exploitation invariably yields collective ruin in the absence of enforceable international governance.<br><br><strong>Soru:</strong> According to the passage, the primary driver behind the exhaustion of shared resources is ____.",
"options": [
  {
    "key": "A",
    "text": "a global surplus of financial capital incentivizing excessive manufacturing"
  },
  {
    "key": "B",
    "text": "excessive regulatory oversight stifling private technological innovations"
  },
  {
    "key": "C",
    "text": "unregulated individual actors prioritizing short-term personal advantage over long-term shared welfare"
  },
  {
    "key": "D",
    "text": "the biological inability of marine species to reproduce in oceanic ecosystems"
  }
],
"answer": "C",
"explanation": "'Tragedy of the commons' bireylerin kendi kısa vadeli çıkarlarını ortak iyiliğin önüne koyarak kaynağı tüketmesidir. Doğru cevap A'dır.",
"id": 83
  },
  {
"category": "Reading Comprehension",
"level": "B1",
"prompt": "<strong>Paragraf:</strong><br>Elephants possess remarkable social memory. Matriarchs can recognize the distinctive scent and vocalizations of hundreds of individual herd members across several decades. During prolonged droughts, older female leaders successfully guide their families to hidden water springs they visited only once in their early youth.<br><br><strong>Soru:</strong> The passage suggests that older matriarchs are vital to herd survival because ____.",
"options": [
  {
    "key": "A",
    "text": "they physically defend calves from apex predators during seasonal migrations"
  },
  {
    "key": "B",
    "text": "they possess greater physical speed and strength than younger adult males"
  },
  {
    "key": "C",
    "text": "they communicate with other wildlife species through specialized infrasound"
  },
  {
    "key": "D",
    "text": "they recall critical environmental survival knowledge accumulated over decades"
  }
],
"answer": "D",
"explanation": "Yaşlı lider filler kuraklık zamanlarında gençliklerinde sadece bir kez gördükleri su kaynaklarını hatırlayarak sürüyü kurtarırlar. Doğru cevap A'dır.",
"id": 84
  },
  {
"category": "Reading Comprehension",
"level": "B2",
"prompt": "<strong>Paragraf:</strong><br>Bioluminescence—the production and emission of light by a living organism—serves diverse evolutionary purposes in the ocean depths. Deep-sea anglerfish use a glowing lure to attract unsuspecting prey, while certain jellyfish flash luminous patterns to startle predators or signal danger to nearby conspecifics.<br><br><strong>Soru:</strong> Which of the following can be inferred from the passage regarding bioluminescence?",
"options": [
  {
    "key": "A",
    "text": "Marine creatures utilize light production both for predatory feeding and defensive survival tactics."
  },
  {
    "key": "B",
    "text": "Bioluminescence is restricted entirely to vertebrate fish inhabiting shallow coral reefs."
  },
  {
    "key": "C",
    "text": "Emitted biological light is consistently utilized to elevate surrounding water temperature."
  },
  {
    "key": "D",
    "text": "Predators avoid hunting bioluminescent organisms because the glow is universally toxic."
  }
],
"answer": "A",
"explanation": "Işık hem avlanmak (predatory feeding) hem de avcılardan korunmak (defensive tactics) amacıyla kullanılır. Doğru cevap A'dır.",
"id": 85
  },
  {
"category": "Reading Comprehension",
"level": "C1",
"prompt": "<strong>Paragraf:</strong><br>In medieval European scholasticism, thinkers sought to harmonize classical Aristotelian logic with Christian theology. Figures such as Thomas Aquinas argued that reason and faith were complementary avenues toward truth, contending that philosophy could illuminate the natural world while divine revelation guided moral salvation.<br><br><strong>Soru:</strong> It can be deduced from the text that scholastic philosophers viewed reason and faith as ____.",
"options": [
  {
    "key": "A",
    "text": "fundamentally incompatible and adversarial modes of thought"
  },
  {
    "key": "B",
    "text": "harmonious and mutually enriching pathways to comprehension"
  },
  {
    "key": "C",
    "text": "outdated pagan concepts that should be expunged from scholarship"
  },
  {
    "key": "D",
    "text": "subservient to empirical scientific laboratory methodology"
  }
],
"answer": "B",
"explanation": "Skolastik düşünürler akıl ve inancı birbirini dışlayan değil, 'complementary avenues' (birbirini tamamlayan/zenginleştiren) yollar olarak görmüşlerdir.",
"id": 86
  },
  {
"category": "Reading Comprehension",
"level": "B1",
"prompt": "<strong>Paragraf:</strong><br>The Library of Alexandria was one of the largest and most significant archives of the ancient world. Scholars from across the Mediterranean gathered there to study astronomy, mathematics, medicine, and literature. Although much of its precious papyrus collection was destroyed over centuries of conflict, its legacy inspired the creation of modern research universities.<br><br><strong>Soru:</strong> What happened to the collection of the Library of Alexandria according to the text?",
"options": [
  {
    "key": "A",
    "text": "It was completely relocated to Rome and preserved intact in underground vaults."
  },
  {
    "key": "B",
    "text": "Its manuscripts were converted into digital formats by modern historians."
  },
  {
    "key": "C",
    "text": "A substantial portion of its written archives was lost to historical warfare and turmoil."
  },
  {
    "key": "D",
    "text": "It was purchased by private collectors and scattered across the Americas."
  }
],
"answer": "C",
"explanation": "Metinde papirüs koleksiyonunun büyük kısmının yüzyıllar süren çatışmalar ('centuries of conflict') sırasında yok olduğu belirtilmiştir.",
"id": 87
  },
  {
"category": "Reading Comprehension",
"level": "B2",
"prompt": "<strong>Paragraf:</strong><br>Sleep architecture consists of alternating cycles between rapid eye movement (REM) and non-REM stages. During deep non-REM slow-wave sleep, the brain consolidates declarative memories and clears metabolic debris through the glymphatic system. Conversely, REM sleep is associated with vivid dreaming and emotional memory processing.<br><br><strong>Soru:</strong> The passage indicates that slow-wave deep sleep is crucial because ____.",
"options": [
  {
    "key": "A",
    "text": "it generates vivid narrative dreams that entertain the conscious mind"
  },
  {
    "key": "B",
    "text": "it allows sensory organs to remain alert to immediate environmental dangers"
  },
  {
    "key": "C",
    "text": "it temporarily paralyses muscle tissues to conserve biological calories"
  },
  {
    "key": "D",
    "text": "it aids memory retention and facilitates the elimination of neural cellular waste"
  }
],
"answer": "D",
"explanation": "Derin non-REM uykusunda beyin anıları pekiştirir ('consolidates memories') ve hücresel atıkları temizler ('clears metabolic debris'). Doğru cevap A'dır.",
"id": 88
  },
  {
"category": "Reading Comprehension",
"level": "C1",
"prompt": "<strong>Paragraf:</strong><br>Algorithmic bias occurs when machine learning models reproduce and amplify human prejudices present in their training datasets. In automated hiring or judicial sentencing algorithms, historical societal disparities can become codified as objective mathematical certainty, creating a deceptive veneer of neutrality over systemic discrimination.<br><br><strong>Soru:</strong> The author's main critique of biased algorithms is that ____.",
"options": [
  {
    "key": "A",
    "text": "they mask historical systemic discrimination under a misleading illusion of mathematical objectivity"
  },
  {
    "key": "B",
    "text": "they calculate data too slowly to be utilized in contemporary courtrooms"
  },
  {
    "key": "C",
    "text": "they require excessive electrical power to process complex judicial cases"
  },
  {
    "key": "D",
    "text": "they refuse to process textual information written in vernacular languages"
  }
],
"answer": "A",
"explanation": "Yazarın temel eleştirisi, algoritmaların geçmişteki eşitsizlikleri 'matematiksel tarafsızlık cilası' (deceptive veneer of neutrality) arkasına gizlemesidir.",
"id": 89
  },
  {
"category": "Reading Comprehension",
"level": "B2",
"prompt": "<strong>Paragraf:</strong><br>The placebo effect demonstrates the powerful influence of psychological expectation on physiological healing. When patients believe they are receiving an authentic pharmaceutical therapy, their brains often release endogenous endorphins and dopamine, leading to measurable symptomatic improvement even from an inert sugar pill.<br><br><strong>Soru:</strong> It can be inferred that the placebo effect proves that ____.",
"options": [
  {
    "key": "A",
    "text": "conventional pharmaceutical drugs are completely unnecessary for treating diseases"
  },
  {
    "key": "B",
    "text": "a patient's cognitive beliefs can trigger genuine biological healing mechanisms"
  },
  {
    "key": "C",
    "text": "all medical recovery is an illusion created entirely by human imagination"
  },
  {
    "key": "D",
    "text": "sugar pills possess active biochemical properties identical to commercial analgesics"
  }
],
"answer": "B",
"explanation": "Plasebo etkisi, hastanın beklentilerinin gerçek biyolojik mekanizmaları (endorfin, dopamin) harekete geçirebileceğini kanıtlar. Doğru cevap A'dır.",
"id": 90
  },
  {
"category": "Translation",
"level": "B1",
"prompt": "<strong>İngilizce Cümle:</strong> The widespread adoption of renewable energy technologies is essential for curbing greenhouse gas emissions.<br><br><strong>En Uygun Türkçe Çeviri:</strong>",
"options": [
  {
    "key": "A",
    "text": "Sera gazı salımlarını azaltmak için yenilenebilir enerji teknolojileri her ülkede zorunlu kılınmıştır."
  },
  {
    "key": "B",
    "text": "Yenilenebilir enerji teknolojileri geliştikçe sera gazı salımları kendiliğinden kontrol altına alınacaktır."
  },
  {
    "key": "C",
    "text": "Yenilenebilir enerji teknolojilerinin yaygın biçimde benimsenmesi, sera gazı salımlarını dizginlemek için elzemdir."
  },
  {
    "key": "D",
    "text": "Sera gazı salımlarını sınırlamak, yenilenebilir enerjiye yatırım yapmanın tek faydası değildir."
  }
],
"answer": "C",
"explanation": "'Widespread adoption' (yaygın benimsenme), 'curbing greenhouse gas emissions' (sera gazı salımlarını dizginlemek) ve 'is essential' (elzemdir / zorunludur) birebir doğru şıkta verilmiştir.",
"id": 91
  },
  {
"category": "Translation",
"level": "B2",
"prompt": "<strong>İngilizce Cümle:</strong> Had international regulators intervened earlier, the catastrophic collapse of the commercial banking system could have been averted.<br><br><strong>En Uygun Türkçe Çeviri:</strong>",
"options": [
  {
    "key": "A",
    "text": "Ticari bankacılık sisteminin çökmesini engellemek için uluslararası kurumlar derhal devreye girmelidir."
  },
  {
    "key": "B",
    "text": "Uluslararası düzenleyiciler erken müdahale etmesine rağmen ticari bankaların çöküşü kaçınılmaz olmuştur."
  },
  {
    "key": "C",
    "text": "Bankacılık sistemindeki yıkıcı çöküşün nedeni uluslararası denetçilerin yetkilerini aşmasıdır."
  },
  {
    "key": "D",
    "text": "Uluslararası denetleyiciler daha erken müdahale etmiş olsaydı, ticari bankacılık sisteminin felaket niteliğindeki çöküşü önlenebilirdi."
  }
],
"answer": "D",
"explanation": "3. Tip devrik şart yapısı 'Had regulators intervened earlier' (...etmiş olsaydı) ve 'could have been averted' (...önlenebilirdi) A seçeneğinde eksiksizdir.",
"id": 92
  },
  {
"category": "Translation",
"level": "C1",
"prompt": "<strong>İngilizce Cümle:</strong> Far from resolving the diplomatic crisis, the unilateral sanctions imposed by the council only exacerbated existing political tensions.<br><br><strong>En Uygun Türkçe Çeviri:</strong>",
"options": [
  {
    "key": "A",
    "text": "Konsey tarafından uygulanan tek taraflı yaptırımlar, diplomatik krizi çözmek bir yana, yalnızca mevcut siyasi gerilimleri tırmandırdı."
  },
  {
    "key": "B",
    "text": "Diplomatik krizi çözmek amacıyla konseyin aldığı tek taraflı kararlar siyasi gerilimleri bir süreliğine dindirdi."
  },
  {
    "key": "C",
    "text": "Mevcut siyasi gerilimlerin tırmanmaması için konsey tek taraflı yaptırımları ertelemeye karar verdi."
  },
  {
    "key": "D",
    "text": "Diplomatik kriz derinleştikçe konseyin tek taraflı yaptırımlardan vazgeçmesi zorunlu hale geldi."
  }
],
"answer": "A",
"explanation": "'Far from resolving...' (...çözmek bir yana / aksine), 'unilateral sanctions' (tek taraflı yaptırımlar), 'exacerbated' (tırmandırdı, kötüleştirdi) doğru şıkta tam karşılığıdır.",
"id": 93
  },
  {
"category": "Translation",
"level": "B1",
"prompt": "<strong>Türkçe Cümle:</strong> Düzenli fiziksel egzersiz sadece stresi azaltmakla kalmaz, aynı zamanda bağışıklık sistemini de güçlendirir.<br><br><strong>En Uygun İngilizce Çeviri:</strong>",
"options": [
  {
    "key": "A",
    "text": "Although physical exercise alleviates stress, it has no proven effect on immunity."
  },
  {
    "key": "B",
    "text": "Regular physical exercise not only reduces stress, but it also strengthens the immune system."
  },
  {
    "key": "C",
    "text": "The immune system cannot function properly unless people engage in daily vigorous exercise."
  },
  {
    "key": "D",
    "text": "Reducing mental stress is more beneficial for health than engaging in regular physical exercise."
  }
],
"answer": "B",
"explanation": "'Sadece ... kalmaz, aynı zamanda ...' yapısı 'not only ... but also ...' ile A seçeneğinde kusursuz kurulmuştur.",
"id": 94
  },
  {
"category": "Translation",
"level": "B2",
"prompt": "<strong>Türkçe Cümle:</strong> Bilim insanları, küresel ısınmanın kutup buzullarını beklenenden çok daha hızlı erittiği konusunda uyarıyor.<br><br><strong>En Uygun İngilizce Çeviri:</strong>",
"options": [
  {
    "key": "A",
    "text": "Global warming might cause polar ice caps to disappear completely within this century."
  },
  {
    "key": "B",
    "text": "Scientists predicted that polar glaciers would withstand rising global atmospheric temperatures."
  },
  {
    "key": "C",
    "text": "Scientists warn that global warming is melting polar glaciers much faster than expected."
  },
  {
    "key": "D",
    "text": "Unless global warming stops immediately, melting polar ice will flood low-lying coastal cities."
  }
],
"answer": "C",
"explanation": "'Bilim insanları ... konusunda uyarıyor' (Scientists warn that...), 'beklenenden çok daha hızlı' (much faster than expected) doğru şıkta eksiksiz verilmiştir.",
"id": 95
  },
  {
"category": "Translation",
"level": "C1",
"prompt": "<strong>Türkçe Cümle:</strong> Yargı bağımsızlığı güvence altına alınmadıkça, bir ülkede hukukun üstünlüğünden ve gerçek bir demokrasiden söz edilemez.<br><br><strong>En Uygun İngilizce Çeviri:</strong>",
"options": [
  {
    "key": "A",
    "text": "The rule of law flourishes naturally in democratic nations where judicial rulings are respected."
  },
  {
    "key": "B",
    "text": "Even if courts operate independently, genuine democracy requires active citizen participation."
  },
  {
    "key": "C",
    "text": "Judicial independence was established to prevent political leaders from abusing constitutional laws."
  },
  {
    "key": "D",
    "text": "Unless judicial independence is guaranteed, one cannot speak of the rule of law or genuine democracy in a country."
  }
],
"answer": "D",
"explanation": "'Unless judicial independence is guaranteed' (Yargı bağımsızlığı güvence altına alınmadıkça), 'rule of law' (hukukun üstünlüğü), 'genuine democracy' (gerçek demokrasi) A'da tamdır.",
"id": 96
  },
  {
"category": "Translation",
"level": "B1",
"prompt": "<strong>İngilizce Cümle:</strong> Many developing countries are investing heavily in solar energy to provide electricity to rural villages.<br><br><strong>En Uygun Türkçe Çeviri:</strong>",
"options": [
  {
    "key": "A",
    "text": "Birçok gelişmekte olan ülke, kırsal köylere elektrik sağlamak için güneş enerjisine yoğun yatırım yapıyor."
  },
  {
    "key": "B",
    "text": "Kırsal köylerde elektrik kesintilerini önlemek amacıyla güneş paneli üretimi devlet tarafından sübvanse ediliyor."
  },
  {
    "key": "C",
    "text": "Gelişmekte olan ülkeler kırsal bölgelerin elektrik ihtiyacını sadece güneş enerjisiyle karşılayamaz."
  },
  {
    "key": "D",
    "text": "Güneş enerjisi yatırımları kırsal kalkınmayı hızlandırmak için en ucuz alternatif haline gelmiştir."
  }
],
"answer": "A",
"explanation": "'Many developing countries' (Birçok gelişmekte olan ülke), 'investing heavily' (yoğun yatırım yapıyor), 'to provide electricity to rural villages' (kırsal köylere elektrik sağlamak için) A şıkkıdır.",
"id": 97
  },
  {
"category": "Translation",
"level": "B2",
"prompt": "<strong>İngilizce Cümle:</strong> Despite facing severe budgetary constraints, the municipal hospital managed to upgrade its intensive care facilities.<br><br><strong>En Uygun Türkçe Çeviri:</strong>",
"options": [
  {
    "key": "A",
    "text": "Belediye hastanesi yoğun bakım olanaklarını genişletmek için hükümetten ek bütçe talep etti."
  },
  {
    "key": "B",
    "text": "Ağır bütçe kısıtlamalarıyla karşılaşmasına rağmen, belediye hastanesi yoğun bakım olanaklarını yenilemeyi başardı."
  },
  {
    "key": "C",
    "text": "Bütçe yetersizlikleri sebebiyle belediye hastanesinin yoğun bakım ünitesi geçici olarak kapatıldı."
  },
  {
    "key": "D",
    "text": "Yoğun bakım olanakları yenilenmesine karşın belediye hastanesi hala personel sıkıntısı çekmektedir."
  }
],
"answer": "B",
"explanation": "'Despite facing severe budgetary constraints' (Ağır bütçe kısıtlamalarına rağmen), 'managed to upgrade' (yenilemeyi başardı) A seçeneğindedir.",
"id": 98
  },
  {
"category": "Translation",
"level": "C1",
"prompt": "<strong>İngilizce Cümle:</strong> The emergence of artificial intelligence has precipitated an unprecedented ethical debate regarding the future of intellectual labor.<br><br><strong>En Uygun Türkçe Çeviri:</strong>",
"options": [
  {
    "key": "A",
    "text": "Zihinsel emeğin geleceği tartışılırken yapay zekanın etik sonuçları göz ardı edilmemelidir."
  },
  {
    "key": "B",
    "text": "Yapay zeka teknolojileri geliştikçe zihinsel emeğe duyulan ihtiyaç zamanla ortadan kalkacaktır."
  },
  {
    "key": "C",
    "text": "Yapay zekanın ortaya çıkışı, zihinsel emeğin geleceğine ilişkin benzeri görülmemiş bir etik tartışmayı tetikledi."
  },
  {
    "key": "D",
    "text": "Etik tartışmalar çözüme kavuşturulmadıkça yapay zekanın iş gücü piyasasına entegrasyonu gecikecektir."
  }
],
"answer": "C",
"explanation": "'Precipitated an unprecedented ethical debate' (benzeri görülmemiş bir etik tartışmayı tetikledi/hızlandırdı), 'intellectual labor' (zihinsel emek) A şıkkındadır.",
"id": 99
  },
  {
"category": "Translation",
"level": "B2",
"prompt": "<strong>Türkçe Cümle:</strong> Dil öğreniminde en büyük engel gramer kuralları değil, hata yapma korkusudur.<br><br><strong>En Uygun İngilizce Çeviri:</strong>",
"options": [
  {
    "key": "A",
    "text": "Making grammatical errors prevents students from mastering a foreign language fluently."
  },
  {
    "key": "B",
    "text": "Language learners should master grammar rules thoroughly before attempting to speak in public."
  },
  {
    "key": "C",
    "text": "Fear of failure is natural, but practicing grammar consistently helps overcome communication anxiety."
  },
  {
    "key": "D",
    "text": "The greatest obstacle in language acquisition is not grammatical rules, but the fear of making mistakes."
  }
],
"answer": "D",
"explanation": "'En büyük engel ... değil, ...' kalıbı 'The greatest obstacle... is not X, but Y' ile doğru şıkta tam çevrilmiştir.",
"id": 100
  }
];

let examCurrentIndex = 0;
let examUserAnswers = {}; // { qIndex: 'A' | 'B' | 'C' | 'D' }
let examFlagged = new Set();
let examTimeRemaining = 1800;
let examTimerInterval = null;
let examIsActive = false;
let selectedExamLevel = 'B2';
let mockExamQuestions = mockExamPool; // Active question set

function selectExamLevel(lvl) {
  selectedExamLevel = lvl;
  ['B1', 'B2', 'C1', 'ALL'].forEach(l => {
    const btn = document.getElementById('examLvlBtn-' + l);
    if (btn) {
      if (l === lvl) {
        btn.className = 'exam-lvl-pill p-3 rounded-xl border transition text-left space-y-1 bg-[#E5F0F2] border-[#165B68] text-[#142330] ring-1 ring-rose-500/50 shadow-md';
      } else {
        btn.className = 'exam-lvl-pill p-3 rounded-xl border transition text-left space-y-1 bg-[#F7F6F2] border-[#DFDBD2] text-[#465866] hover:border-[#C5BFB3] hover:bg-[#ECE9E1]';
      }
    }
  });
  const labelEl = document.getElementById('examSelectedLevelName');
  const startLabelEl = document.getElementById('examStartBtnLabel');
  const names = {
    'B1': 'B1 (Orta Düzey)',
    'B2': 'B2 (Yetkin / Muafiyet)',
    'C1': 'C1 (İleri Akademik)',
    'ALL': 'Tam Deneme (Karma)'
  };
  if (labelEl) labelEl.innerText = names[lvl] || lvl;
  if (startLabelEl) {
    startLabelEl.innerText = lvl === 'B1' ? 'Sınavı Başlat (20:00)' : 'Sınavı Başlat (30:00)';
  }
}

function initExamArena() {
  if (!examIsActive) {
    document.getElementById('examIntroScreen').classList.remove('hidden');
    document.getElementById('examActiveScreen').classList.add('hidden');
    selectExamLevel(selectedExamLevel);
  }
}

function startMockExam() {
  examIsActive = true;
  examCurrentIndex = 0;
  examUserAnswers = {};
  examFlagged = new Set();

  // Configure questions and time by level (100 soru havuzundan 20 dinamik soru seçimi)
  let basePool = [];
  let levelPool = mockExamPool.filter(q => q.level === selectedExamLevel);
  if (levelPool.length < 20) {
    // İlgili seviyeden tüm soruları al, kalanı diğer seviyelerden tamamla
    const others = mockExamPool.filter(q => q.level !== selectedExamLevel).sort(() => Math.random() - 0.5);
    basePool = [...levelPool, ...others.slice(0, 20 - levelPool.length)];
  } else {
    basePool = levelPool.sort(() => Math.random() - 0.5).slice(0, 20);
  }

  // Sınav süresi
  if (selectedExamLevel === 'B1') examTimeRemaining = 1200; // 20 dakika
  else if (selectedExamLevel === 'B2') examTimeRemaining = 1800; // 30 dakika
  else examTimeRemaining = 1800; // 30 dakika

  // Her sınavda şıkları Fisher-Yates ile RASTGELE dağıt; doğru cevap sürekli A veya B olmasın!
  mockExamQuestions = basePool.map(qItem => {
    const correctOpt = qItem.options.find(o => o.key === qItem.answer);
    const correctText = correctOpt ? correctOpt.text : '';
    const shuffledTexts = shuffleArray(qItem.options.map(o => o.text));
    const keys = ['A', 'B', 'C', 'D'];
    const newOptions = shuffledTexts.map((txt, idx) => ({ key: keys[idx], text: txt }));
    const newAnswerKey = newOptions.find(o => o.text === correctText)?.key || 'A';
    return {
      ...qItem,
      options: newOptions,
      answer: newAnswerKey
    };
  });

  document.getElementById('examIntroScreen').classList.add('hidden');
  document.getElementById('examActiveScreen').classList.remove('hidden');

  if (examTimerInterval) clearInterval(examTimerInterval);
  examTimerInterval = setInterval(updateExamTimerTick, 1000);
  updateExamTimerDisplay();

  renderExamQuestion();
  renderExamQuestionGrid();
}

function updateExamTimerTick() {
  if (examTimeRemaining > 0) {
    examTimeRemaining--;
    updateExamTimerDisplay();
  } else {
    clearInterval(examTimerInterval);
    alert('Süreniz doldu! Sınavınız otomatik olarak sonlandırılıyor ve karne hesaplanıyor.');
    finishExam();
  }
}

function updateExamTimerDisplay() {
  const minutes = Math.floor(examTimeRemaining / 60);
  const seconds = examTimeRemaining % 60;
  const displayStr = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  const el = document.getElementById('examTimerDisplay');
  const container = document.getElementById('examTimerContainer');
  if (el) el.innerText = displayStr;

  if (container) {
    // Last 5 minutes warning
    if (examTimeRemaining <= 300) {
      container.className = 'px-4 py-1.5 rounded-xl bg-[#E5F0F2] border border-[#165B68] font-mono text-sm font-bold text-[#9E3F2E] flex items-center gap-2 shadow-inner animate-pulse';
    } else {
      container.className = 'px-4 py-1.5 rounded-xl bg-[#F7F6F2] border border-[#DFDBD2] font-mono text-sm font-bold text-[#945610] flex items-center gap-2 shadow-inner';
    }
  }
}

function renderExamQuestion() {
  const q = mockExamQuestions[examCurrentIndex];
  if (!q) return;

  document.getElementById('examCurrentNum').innerText = examCurrentIndex + 1;
  const totEl = document.getElementById('examTotalNum');
  if (totEl) totEl.innerText = mockExamQuestions.length;
  document.getElementById('examCategoryBadge').innerText = q.category;

  const passageBox = document.getElementById('examPassageBox');
  const passageText = document.getElementById('examPassageText');
  if (q.passage) {
    passageText.innerHTML = q.passage;
    passageBox.classList.remove('hidden');
  } else {
    passageBox.classList.add('hidden');
  }

  document.getElementById('examQuestionPrompt').innerHTML = q.prompt;

  // Flag button status
  const flagBtn = document.getElementById('examFlagBtn');
  const flagIcon = document.getElementById('examFlagIcon');
  const flagLabel = document.getElementById('examFlagLabel');
  const isFlagged = examFlagged.has(examCurrentIndex);
  if (isFlagged) {
    flagBtn.className = 'px-3 py-1.5 rounded-xl text-xs font-medium border border-[#EDD0A5] bg-[#FDF4E7] text-[#945610] transition flex items-center gap-1 shadow-sm';
  } else {
    flagBtn.className = 'px-3 py-1.5 rounded-xl text-xs font-medium border border-[#DFDBD2] bg-[#F7F6F2] text-[#465866] hover:text-[#142330] transition flex items-center gap-1';
  }
  flagBtn.setAttribute('aria-pressed', String(isFlagged));
  if (flagIcon) flagIcon.className = 'vx-ic ' + (isFlagged ? 'vx-ic-flag-fill' : 'vx-ic-flag');
  if (flagLabel) flagLabel.textContent = isFlagged ? 'İşaretlendi' : 'Sonra bak';
  flagBtn.setAttribute('aria-label', isFlagged ? 'Sonra bak, işaretlendi' : 'Sonra bak');

  // Render Options
  const optionsContainer = document.getElementById('examOptionsContainer');
  const currentSelected = examUserAnswers[examCurrentIndex];

  optionsContainer.innerHTML = q.options.map(opt => {
    const isSelected = currentSelected === opt.key;
    return `
      <button onclick="selectExamOption('${opt.key}')" class="w-full p-4 rounded-xl text-left text-xs sm:text-sm transition flex items-start gap-3 border ${isSelected ? 'bg-[#165B68] text-white border-[#C45742] text-white font-semibold shadow-xs shadow-rose-950/40 ring-1 ring-rose-400' : 'bg-[#F7F6F2] hover:bg-[#F7F6F2] border-[#DFDBD2] text-[#465866] hover:text-[#142330]'}">
        <span class="w-6 h-6 rounded-lg flex items-center justify-center font-mono text-xs font-bold shrink-0 ${isSelected ? 'bg-[#C45742] text-white' : 'bg-[#ECE9E1] text-[#687885]'}">${opt.key}</span>
        <span class="pt-0.5 leading-relaxed">${escapeHtmlAttr(opt.text)}</span>
      </button>
    `;
  }).join('');

  // Prev / Next button states
  const prevBtn = document.getElementById('examPrevBtn');
  const nextBtn = document.getElementById('examNextBtn');
  if (prevBtn) prevBtn.disabled = examCurrentIndex === 0;
  if (nextBtn) {
    if (examCurrentIndex === mockExamQuestions.length - 1) {
      nextBtn.innerHTML = '<span>Sınavı Bitir</span> <span class="vx-ic vx-ic-flag" aria-hidden="true"></span>';
      nextBtn.onclick = confirmFinishExam;
    } else {
      nextBtn.innerHTML = '<span>Sonraki Soru</span> <span class="vx-ic vx-ic-arrow" aria-hidden="true"></span>';
      nextBtn.onclick = nextExamQuestion;
    }
  }

  renderExamQuestionGrid();
}

function renderExamQuestionGrid() {
  const grid = document.getElementById('examQuestionGrid');
  if (!grid) return;

  grid.innerHTML = mockExamQuestions.map((_, idx) => {
    const isCurrent = idx === examCurrentIndex;
    const isAnswered = examUserAnswers[idx] !== undefined;
    const isFlagged = examFlagged.has(idx);

    let cellStyle = 'bg-[#F7F6F2] border-[#DFDBD2] text-[#687885]';
    if (isFlagged) {
      cellStyle = 'bg-[#945610] border-amber-400 text-white font-bold';
    } else if (isAnswered) {
      cellStyle = 'bg-[#1B6B4A]/80 border-emerald-400 text-white font-bold';
    }

    const ring = isCurrent ? 'ring-2 ring-white ring-offset-2 ring-offset-white' : '';

    return `
      <button onclick="jumpToExamQuestion(${idx})" class="h-8 rounded-lg border text-xs font-mono font-medium flex items-center justify-center transition hover:scale-105 ${cellStyle} ${ring}">
        ${idx + 1}
      </button>
    `;
  }).join('');
}

function selectExamOption(key) {
  examUserAnswers[examCurrentIndex] = key;
  renderExamQuestion();
}

function toggleExamFlag() {
  if (examFlagged.has(examCurrentIndex)) {
    examFlagged.delete(examCurrentIndex);
  } else {
    examFlagged.add(examCurrentIndex);
  }
  renderExamQuestion();
}

function prevExamQuestion() {
  if (examCurrentIndex > 0) {
    examCurrentIndex--;
    renderExamQuestion();
  }
}

function nextExamQuestion() {
  if (examCurrentIndex < mockExamQuestions.length - 1) {
    examCurrentIndex++;
    renderExamQuestion();
  }
}

function jumpToExamQuestion(idx) {
  if (idx >= 0 && idx < mockExamQuestions.length) {
    examCurrentIndex = idx;
    renderExamQuestion();
  }
}

function confirmFinishExam() {
  const answeredCount = Object.keys(examUserAnswers).length;
  const total = mockExamQuestions.length;
  if (answeredCount < total) {
    if (!confirm(`${total} sorudan henüz sadece ${answeredCount} tanesini cevapladınız. Sınavı şimdi bitirmek istediğinize emin misiniz?`)) {
      return;
    }
  } else {
    if (!confirm('Sınavı sonlandırıp karnenizi görüntülemek istiyor musunuz?')) {
      return;
    }
  }
  finishExam();
}

function finishExam() {
  if (examTimerInterval) clearInterval(examTimerInterval);
  examIsActive = false;

  let correctCount = 0;
  let vocabCorrect = 0, vocabTotal = 0;
  let grammarCorrect = 0, grammarTotal = 0;
  let readingCorrect = 0, readingTotal = 0;

  mockExamQuestions.forEach((q, idx) => {
    const userChoice = examUserAnswers[idx];
    const isRight = userChoice === q.answer;
    if (q.category === 'Vocabulary in Context') vocabTotal++;
    else if (q.category === 'Cloze Passage' || q.category === 'Restatement') grammarTotal++;
    else if (q.category === 'Reading Comprehension') readingTotal++;

    if (isRight) {
      correctCount++;
      if (q.category === 'Vocabulary in Context') vocabCorrect++;
      else if (q.category === 'Cloze Passage' || q.category === 'Restatement') grammarCorrect++;
      else if (q.category === 'Reading Comprehension') readingCorrect++;
    } else {
      const correctOpt = q.options ? q.options.find(o => o.key === q.answer) : null;
      const fullAnswer = correctOpt ? `${correctOpt.key}) ${correctOpt.text}` : (q.answer || '');
      const wordMatch = q.prompt ? q.prompt.match(/<strong>(.*?)<\/strong>/) : null;
      const targetWord = wordMatch ? wordMatch[1].trim() : q.category;

      addMistakeToVault({
        type: 'exam',
        word: targetWord,
        prompt: q.prompt,
        options: q.options ? q.options.map(o => `${o.key}) ${o.text}`) : [],
        answer: fullAnswer,
        explanation: q.explanation || ''
      });
    }
  });

  const netScore = Math.round((correctCount / (mockExamQuestions.length || 1)) * 100);
  const vocabRate = Math.round((vocabCorrect / (vocabTotal || 1)) * 100);
  const grammarRate = Math.round((grammarCorrect / (grammarTotal || 1)) * 100);
  const readingRate = Math.round((readingCorrect / (readingTotal || 1)) * 100);

  // Best score storage
  try {
    const prevBest = parseInt(localStorage.getItem(STORAGE_EXAM_BEST_KEY) || '0', 10);
    if (netScore > prevBest) {
      localStorage.setItem(STORAGE_EXAM_BEST_KEY, String(netScore));
    }
  } catch(e) {}

  // Log heatmap activity
  logHeatmapActivity(correctCount + 2);

  // Populate Scorecard
  document.getElementById('scorecardNetScore').innerText = netScore;

  const cefrBadge = document.getElementById('examCefrBadge');
  const statusText = document.getElementById('scorecardStatusText');

  if (netScore >= 85) {
    cefrBadge.className = 'inline-block px-4 py-1 rounded-full text-xs font-bold font-mono uppercase tracking-wider bg-[#E5F0F2] text-[#9E3F2E] border border-[#BBD6DC]';
    cefrBadge.innerText = 'Düzey Tahmini: C1 İleri (Muafiyet Garantili)';
    statusText.innerText = 'Muhteşem Başarı! Uluslararası akademik muafiyet ve hazırlık atlama barajının üzerindesiniz.';
  } else if (netScore >= 70) {
    cefrBadge.className = 'inline-block px-4 py-1 rounded-full text-xs font-bold font-mono uppercase tracking-wider bg-[#EAF5F0] text-[#1B6B4A] border border-[#B5DEC9]';
    cefrBadge.innerText = 'Düzey Tahmini: B2 Yetkin (Hazırlık Muaf)';
    statusText.innerText = 'Tebrikler! Üniversite Hazırlık Muafiyet barajını (70+) başarıyla geçtiniz.';
  } else {
    cefrBadge.className = 'inline-block px-4 py-1 rounded-full text-xs font-bold font-mono uppercase tracking-wider bg-[#FDF4E7] text-[#945610] border border-[#EDD0A5]';
    cefrBadge.innerText = 'Düzey Tahmini: B1 Orta (Geliştirilmeli)';
    statusText.innerText = 'Muafiyet barajına yaklaştınız (70 altı). Kelime ve okuma pratikleriyle eksiklerinizi kapatabilirsiniz.';
  }

  document.getElementById('scVocabRate').innerText = `%${vocabRate}`;
  document.getElementById('scVocabBar').style.width = `${vocabRate}%`;

  document.getElementById('scGrammarRate').innerText = `%${grammarRate}`;
  document.getElementById('scGrammarBar').style.width = `${grammarRate}%`;

  document.getElementById('scReadingRate').innerText = `%${readingRate}`;
  document.getElementById('scReadingBar').style.width = `${readingRate}%`;

  // Render Review Items
  renderExamReviewItems();

  // Show scorecard modal
  document.getElementById('examScorecardModal').classList.remove('hidden');
}

// Sınav sorusunu (gramer odaklı türlerde) ilgili gramer konusuna bağla: doğru seçeneğin içindeki yapıya bakılır
function examGrammarTopicFor(q) {
  try {
    if (!q || !/Sentence Completion|Cloze|Restatement|Translation/i.test(q.category || '')) return null;
    const opt = (q.options || []).find(o => o.key === q.answer);
    const txt = opt ? String(opt.text) : '';
    const spans = grammarDetectSpans(txt);
    if (!spans.length) return null;
    const pri = ['c1-inversion', 'c1-cleft-sentences', 'c1-subjunctive', 'c1-past-modals', 'b2-mixed-conditionals', 'b2-conditionals-2-3', 'b2-wishes-regrets', 'b1-conditionals-0-1', 'b2-linkers', 'b2-advanced-passives', 'c1-participle-clauses', 'b2-future-cont-perfect', 'b1-past-perfect', 'b1-ppc', 'b2-gerunds-infinitives', 'b1-relative-clauses', 'b2-noun-clauses', 'c1-hedging', 'b1-passive-intro', 'a2-present-perfect-intro'];
    const rank = k => { const i = pri.indexOf(k); return i < 0 ? 99 : i; };
    return spans.slice().sort((a, b) => rank(a.konu) - rank(b.konu))[0].konu;
  } catch (e) { return null; }
}

function renderExamReviewItems() {
  const container = document.getElementById('examReviewContainer');
  if (!container) return;

  container.innerHTML = mockExamQuestions.map((q, idx) => {
    const userChoice = examUserAnswers[idx] || 'Boş';
    const isRight = userChoice === q.answer;

    return `
      <div class="p-4 rounded-xl border text-left text-xs space-y-2 ${isRight ? 'bg-[#EAF5F0] border-[#B5DEC9]' : 'bg-[#F7F6F2] border-[#BBD6DC]'}">
        <div class="flex items-center justify-between font-mono text-[11px]">
          <span class="font-bold text-[#142330]">Soru ${idx + 1} • ${q.category}</span>
          <span class="${isRight ? 'text-[#1B6B4A] font-bold' : 'text-[#B03535] font-bold'}">${isRight ? 'Doğru (+5 Puan)' : 'Yanlış'}</span>
        </div>
        <div class="text-[#142330] font-medium leading-relaxed">${q.prompt}</div>
        <div class="flex items-center gap-4 text-xs font-mono pt-1">
          <span class="${isRight ? 'text-[#1B6B4A]' : 'text-[#9E3F2E]'}">Senin Cevabın: <strong>${userChoice}</strong></span>
          <span class="text-[#1B6B4A]">Doğru Cevap: <strong>${q.answer}</strong></span>
        </div>
        <div class="p-2.5 rounded-lg bg-[#F7F6F2] border border-[#DFDBD2] text-[11px] text-[#465866] leading-relaxed">
          <strong class="text-[#945610] font-mono">Çözüm & Açıklama:</strong> ${escapeHtmlAttr(q.explanation)}
        </div>
        ${!isRight ? (() => { const tp = examGrammarTopicFor(q); return tp ? `<div>${grammarLinkChip(tp)}</div>` : ''; })() : ''}
      </div>
    `;
  }).join('');
}

function toggleExamReviewMode() {
  const container = document.getElementById('examReviewContainer');
  const icon = document.getElementById('examReviewToggleIcon');
  if (container) {
    container.classList.toggle('hidden');
    if (icon) icon.innerText = container.classList.contains('hidden') ? '▼' : '▲';
  }
}

function closeExamScorecardModal() {
  document.getElementById('examScorecardModal').classList.add('hidden');
  initExamArena();
}

function restartMockExam() {
  closeExamScorecardModal();
  startMockExam();
}
