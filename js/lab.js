/* VoxLearn — Dilbilim laboratuvarı: kelime röntgeni, kök sözlüğü, cümle ameliyatı. */
// =========================================================================
// 4. AKADEMİK ARAŞTIRMA & DİLBİLİM LABORATUVARI JAVASCRIPT MOTORU
// =========================================================================

// Web Audio Synthesizer Tone Helper

// Floating Action Notification Toast Helper
function showActionNotification(msg) {
  let toast = document.getElementById('actionNotificationToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'actionNotificationToast';
    toast.className = 'fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-2xl bg-[#F7F6F2] border border-[#C5BFB3] text-[#142330] text-xs font-mono shadow-sm  transition-all duration-300 pointer-events-none transform translate-y-0 opacity-100 flex items-center gap-2';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<span></span> <span>${msg}</span>`;
  toast.style.opacity = '1';
  toast.style.transform = 'translateY(0)';
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
  }, 2500);
}

function playAudioTone(type) {
  // Soru çözümü (doğru/yanlış) ve buton tıklama ses efektleri tamamen sessize alındı
  return;
}

// -------------------------------------------------------------------------
// 1. KELİME RÖNTGENİ (MORPHOLOGY LAB) DATA & HANDLERS
// -------------------------------------------------------------------------
const morphologyWords = [
  {
    word: "indestructible",
    phonetic: "/ˌɪndɪˈstrʌktəbl/",
    meaning: "Yok edilemez, parçalanamaz, yıkılması imkansız",
    parts: [
      { text: "in-", origin: "Latince", type: "Önek (1)", role: "ÖNEK 1 (PREFIX)", meaning: "Değil / Olumsuzluk eki", color: "blue" },
      { text: "de-", origin: "Latince", type: "Önek (2)", role: "ÖNEK 2 (PREFIX)", meaning: "Aşağı, tersine, yıkma", color: "sky" },
      { text: "struct", origin: "Latince (struere / structura)", type: "Kök", role: "KÖK (ROOT)", meaning: "İnşa etmek, kurmak, yapmak", color: "rose" },
      { text: "-ible", origin: "Latince (-ibilis)", type: "Sonek", role: "SONEK (SUFFIX)", meaning: "Sıfat yapan: -ebilen / yetisi olan", color: "emerald" }
    ],
    prefix: { text: "in- & de-", origin: "Latince", type: "Önekler", meaning: "Değil + Yıkma (Tersine Çevirme)" },
    root: { text: "struct", origin: "Latince (struere)", type: "Kök", meaning: "İnşa etmek, kurmak" },
    suffix: { text: "-ible", origin: "Latince (-ibilis)", type: "Sonek", meaning: "Sıfat yapan: -ebilen / yetisi olan" },
    formula: "[in- (Değil)] + [de- (Yıkma)] + [struct (İnşa)] + [-ible (Yetisi Olan)] = 'Yok Edilemez, Yıkılamaz'",
    sentence: "The research team constructed a protective shelter from an indestructible carbon composite.",
    sentenceTr: "Araştırma ekibi yok edilemez bir karbon kompozitinden koruyucu sığınak inşa etti.",
    family: ["structure", "destruction", "constructive", "instructor"]
  },
  {
    word: "contradictory",
    phonetic: "/ˌkɒntrəˈdɪktəri/",
    meaning: "Çelişkili, birbirini tutmayan, zıt",
    prefix: { text: "contra-", origin: "Latince", type: "Önek", meaning: "Karşı, zıt, aksine" },
    root: { text: "dict", origin: "Latince (dicere)", type: "Kök", meaning: "Söylemek, konuşmak, bildirmek" },
    suffix: { text: "-ory", origin: "Latince (-orius)", type: "Sonek", meaning: "Sıfat yapan: niteliğinde olan" },
    formula: "[contra- (Zıt/Karşı)] + [dict (Söylemek)] + [-ory (İlgili)] = 'Birbiriyle Çelişen / Karşıt'",
    sentence: "Witnesses provided completely contradictory statements regarding the sequence of events.",
    sentenceTr: "Tanıklar olaylar dizisi hakkında tamamen çelişkili ifadeler verdiler.",
    family: ["predict", "dictate", "verdict", "contradiction"]
  },
  {
    word: "malnutrition",
    phonetic: "/ˌmælnjuːˈtrɪʃn/",
    meaning: "Yetersiz ve dengesiz beslenme",
    prefix: { text: "mal-", origin: "Latince (malus)", type: "Önek", meaning: "Kötü, hatalı, yetersiz" },
    root: { text: "nutri", origin: "Latince (nutrire)", type: "Kök", meaning: "Beslemek, doyurmak" },
    suffix: { text: "-tion", origin: "Latince (-tio)", type: "Sonek", meaning: "İsim yapan: durum / eylem" },
    formula: "[mal- (Kötü/Yetersiz)] + [nutri (Beslemek)] + [-tion (Durum)] = 'Yetersiz/Kötü Beslenme Hali'",
    sentence: "Prolonged droughts in the region triggered widespread malnutrition among vulnerable children.",
    sentenceTr: "Bölgedeki uzun süreli kuraklıklar savunmasız çocuklar arasında yaygın yetersiz beslenmeyi tetikledi.",
    family: ["nutrition", "malfunction", "malpractice", "nutrient"]
  },
  {
    word: "interconnected",
    phonetic: "/ˌɪntəkəˈnektɪd/",
    meaning: "Birbiriyle bağlantılı, kenetlenmiş, girift",
    parts: [
      { text: "inter-", origin: "Latince", type: "Önek (1)", role: "ÖNEK 1 (PREFIX)", meaning: "Arasında, karşılıklı", color: "blue" },
      { text: "con-", origin: "Latince (cum)", type: "Önek (2)", role: "ÖNEK 2 (PREFIX)", meaning: "Birlikte, beraber", color: "sky" },
      { text: "nect", origin: "Latince (nectere)", type: "Kök", role: "KÖK (ROOT)", meaning: "Bağlamak, düğümlemek", color: "rose" },
      { text: "-ed", origin: "İngilizce", type: "Sonek", role: "SONEK (SUFFIX)", meaning: "Sıfat / durum eki", color: "emerald" }
    ],
    prefix: { text: "inter- + con-", origin: "Latince", type: "Önekler", meaning: "Karşılıklı + Birlikte" },
    root: { text: "nect", origin: "Latince (nectere)", type: "Kök", meaning: "Bağlamak, düğümlemek" },
    suffix: { text: "-ed", origin: "Eski İngilizce", type: "Sonek", meaning: "Sıfat / geçmiş durum eki" },
    formula: "[inter- (Arasında)] + [con- (Birlikte)] + [nect (Bağlamak)] + [-ed (Sıfat)] = 'Birbirine Sıkıca Bağlanmış'",
    sentence: "Global financial markets are profoundly interconnected, amplifying systemic vulnerabilities.",
    sentenceTr: "Küresel finans piyasaları derinden birbirine bağlıdır ve sistemik kırılganlıkları büyütür.",
    family: ["connection", "disconnect", "intersection", "interstate"]
  },
  {
    word: "benevolent",
    phonetic: "/bəˈnevələnt/",
    meaning: "İyiliksever, hayırhah, yardımsever",
    prefix: { text: "bene-", origin: "Latince", type: "Önek", meaning: "İyi, hayırlı, doğru" },
    root: { text: "vol", origin: "Latince (velle / volo)", type: "Kök", meaning: "İstemek, arzu etmek, irade" },
    suffix: { text: "-ent", origin: "Latince (-ens)", type: "Sonek", meaning: "Sıfat yapan: -eden / yapıda olan" },
    formula: "[bene- (İyi)] + [vol (İstemek/İrade)] + [-ent (Nitelik)] = 'İyilik Dileyen / Yardımsever'",
    sentence: "The university received an anonymous endowment from a benevolent philanthropist.",
    sentenceTr: "Üniversite, hayırsever bir bağışçıdan isimsiz bir fon bağışı aldı.",
    family: ["benefit", "malevolent", "volunteer", "beneficial"]
  },
  {
    word: "unprecedented",
    phonetic: "/ʌnˈpresɪdentɪd/",
    meaning: "Eşi benzeri görülmemiş, tarihte ilk defa olan",
    parts: [
      { text: "un-", origin: "Germen", type: "Önek (1)", role: "ÖNEK 1 (PREFIX)", meaning: "Değil / Olumsuzluk", color: "blue" },
      { text: "pre-", origin: "Latince (prae)", type: "Önek (2)", role: "ÖNEK 2 (PREFIX)", meaning: "Önce, önceden", color: "sky" },
      { text: "ced", origin: "Latince (cedere)", type: "Kök", role: "KÖK (ROOT)", meaning: "Gitmek, ilerlemek, meydana gelmek", color: "rose" },
      { text: "-ent-ed", origin: "Latince / İngilizce", type: "Sonekler", role: "SONEK (SUFFIX)", meaning: "Sıfat yapan ek (-mış olan)", color: "emerald" }
    ],
    prefix: { text: "un- + pre-", origin: "Germen/Latince", type: "Önekler", meaning: "Olumsuz + Önceden" },
    root: { text: "ced", origin: "Latince (cedere)", type: "Kök", meaning: "Gitmek, meydana gelmek" },
    suffix: { text: "-ent-ed", origin: "Latince/İngilizce", type: "Sonek", meaning: "Sıfat durumu" },
    formula: "[un- (Olumsuz)] + [pre- (Önce)] + [ced (Gitmek)] + [-ented (Nitelik)] = 'Önceden Hiç Örneği Olmayan'",
    sentence: "The monetary authority intervened with unprecedented emergency liquidity measures.",
    sentenceTr: "Para otoritesi eşi benzeri görülmemiş acil likidite önlemleriyle müdahale etti.",
    family: ["precedent", "precede", "antecedent", "concede"]
  },
  {
    word: "circumscribe",
    phonetic: "/ˈsɜːkəmskraɪb/",
    meaning: "Sınırlandırmak, çerçevesini çizmek, daraltmak",
    parts: [
      { text: "circum-", origin: "Latince", type: "Önek", role: "ÖNEK (PREFIX)", meaning: "Etrafında, çepeçevre", color: "blue" },
      { text: "scribe", origin: "Latince (scribere)", type: "Kök", role: "KÖK (ROOT)", meaning: "Yazmak, çizgi çekmek", color: "rose" }
    ],
    prefix: { text: "circum-", origin: "Latince", type: "Önek", meaning: "Etrafında, çepeçevre" },
    root: { text: "scribe", origin: "Latince (scribere)", type: "Kök", meaning: "Yazmak, çizmek" },
    suffix: { text: "(kök fiil)", origin: "Latince", type: "Kök Fiil", meaning: "Doğrudan fiil kökü" },
    formula: "[circum- (Etrafında)] + [scribe (Çizmek)] = 'Etrafına Çizgi Çekerek Sınırlandırmak'",
    sentence: "The constitution strictly circumscribes the emergency powers granted to the executive branch.",
    sentenceTr: "Anayasa, yürütme organına tanınan olağanüstü yetkileri kesin biçimde sınırlandırır.",
    family: ["circumstance", "describe", "inscribe", "transcript"]
  },
  {
    word: "anachronistic",
    phonetic: "/əˌnækrəˈnɪstɪk/",
    meaning: "Çağdışı, zamanına uymayan, anakronik",
    prefix: { text: "ana-", origin: "Grekçe", type: "Önek", meaning: "Geriye, zıt, ters" },
    root: { text: "chron", origin: "Grekçe (chronos)", type: "Kök", meaning: "Zaman" },
    suffix: { text: "-istic", origin: "Grekçe/Latince", type: "Sonek", meaning: "Sıfat yapan: niteliğinde" },
    formula: "[ana- (Zıt/Geriye)] + [chron (Zaman)] + [-istic] = 'Kendi Zamanına Uymayan / Çağdışı'",
    sentence: "Maintaining manual ledgers in a digital financial institution is totally anachronistic.",
    sentenceTr: "Dijital bir finans kuruluşunda elle tutulan defterler kullanmak tamamen çağdışıdır.",
    family: ["chronology", "synchronize", "chronic", "anachronism"]
  },
  {
    word: "incredulous",
    phonetic: "/ɪnˈkredjələs/",
    meaning: "İnanmakta zorlanan, şüpheci, kuşkucu",
    prefix: { text: "in-", origin: "Latince", type: "Önek", meaning: "Değil / Olumsuz" },
    root: { text: "cred", origin: "Latince (credere)", type: "Kök", meaning: "İnanmak, güvenmek" },
    suffix: { text: "-ulous", origin: "Latince (-ulosus)", type: "Sonek", meaning: "Sıfat yapan: eğiliminde olan" },
    formula: "[in- (Olumsuz)] + [cred (İnanmak)] + [-ulous (Eğilimli)] = 'İnanmaya Yanaşmayan / Kuşkucu'",
    sentence: "The investigative panel remained incredulous despite the defense counsel's elaborate alibi.",
    sentenceTr: "Soruşturma heyeti, savunma avukatının detaylı mazeretine rağmen şüpheci kalmayı sürdürdü.",
    family: ["credible", "creed", "incredible", "credentials"]
  },
  {
    word: "reproducible",
    phonetic: "/ˌriːprəˈdjuːsəbl/",
    meaning: "Yeniden üretilebilir, tekrarlanabilir (bilimsel deney)",
    parts: [
      { text: "re-", origin: "Latince", type: "Önek (1)", role: "ÖNEK 1 (PREFIX)", meaning: "Tekrar, yeniden", color: "blue" },
      { text: "pro-", origin: "Latince", type: "Önek (2)", role: "ÖNEK 2 (PREFIX)", meaning: "İleriye, ortaya", color: "sky" },
      { text: "duc", origin: "Latince (ducere)", type: "Kök", role: "KÖK (ROOT)", meaning: "Götürmek, yönlendirmek, üretmek", color: "rose" },
      { text: "-ible", origin: "Latince (-ibilis)", type: "Sonek", role: "SONEK (SUFFIX)", meaning: "Sıfat yapan: -ebilen", color: "emerald" }
    ],
    prefix: { text: "re- + pro-", origin: "Latince", type: "Önekler", meaning: "Tekrar + İleriye" },
    root: { text: "duc", origin: "Latince (ducere)", type: "Kök", meaning: "Öne sürmek, üretmek, sevk etmek" },
    suffix: { text: "-ible", origin: "Latince", type: "Sonek", meaning: "Sıfat yapan: -ebilen" },
    formula: "[re- (Tekrar)] + [pro- (Ortaya)] + [duc (Üretmek)] + [-ible (-ebilen)] = 'Aynı Şekilde Tekrarlanabilir'",
    sentence: "For a scientific hypothesis to be validated, the experimental results must be reproducible.",
    sentenceTr: "Bilimsel bir hipotezin doğrulanması için deneysel sonuçların tekrarlanabilir olması gerekir.",
    family: ["produce", "deduce", "conduct", "reduction"]
  },
  {
    word: "extroverted",
    phonetic: "/ˈekstrəvɜːtɪd/",
    meaning: "Dışadönük, sosyal etkileşimi seven",
    prefix: { text: "extro-", origin: "Latince (extra)", type: "Önek", meaning: "Dışarıya doğru" },
    root: { text: "vert", origin: "Latince (vertere)", type: "Kök", meaning: "Dönmek, yönelmek" },
    suffix: { text: "-ed", origin: "İngilizce", type: "Sonek", meaning: "Sıfat eki" },
    formula: "[extro- (Dışarıya)] + [vert (Dönmek)] + [-ed] = 'İlgisi Dış Dünyaya Dönük Olan'",
    sentence: "Extroverted leaders frequently excel at rallying collaborative cross-functional teams.",
    sentenceTr: "Dışadönük liderler sıklıkla işbirlikçi fonksiyonlar arası ekipleri harekete geçirmede başarılı olur.",
    family: ["introvert", "convert", "revert", "divert"]
  },
  {
    word: "dispassionate",
    phonetic: "/dɪsˈpæʃənət/",
    meaning: "Tarafsız, duygularına kapılmayan, serinkanlı",
    prefix: { text: "dis-", origin: "Latince", type: "Önek", meaning: "Uzak, ayrı, yoksun" },
    root: { text: "passion", origin: "Latince (pati / passio)", type: "Kök", meaning: "Duygu, acı, tutku" },
    suffix: { text: "-ate", origin: "Latince", type: "Sonek", meaning: "Sıfat eki: nitelikte" },
    formula: "[dis- (Uzak/Yoksun)] + [passion (Kişisel Duygu)] + [-ate] = 'Duygularından Arınmış / Objektif'",
    sentence: "A judge must offer a dispassionate evaluation of conflicting testimonies.",
    sentenceTr: "Bir yargıç, çelişen tanık beyanlarına serinkanlı ve tarafsız bir değerlendirme sunmalıdır.",
    family: ["compassion", "passive", "impassioned", "compatible"]
  },
  {
    word: "polyvalent",
    phonetic: "/ˌpɒliˈveɪlənt/",
    meaning: "Çok yönlü, birden çok fonksiyona veya değere sahip",
    prefix: { text: "poly-", origin: "Grekçe (polys)", type: "Önek", meaning: "Çok, birden fazla" },
    root: { text: "val", origin: "Latince (valere)", type: "Kök", meaning: "Güç, değer, etki" },
    suffix: { text: "-ent", origin: "Latince", type: "Sonek", meaning: "Sıfat yapan ek" },
    formula: "[poly- (Çok)] + [val (Güç/Değer)] + [-ent] = 'Birden Fazla Değere / Güce Sahip'",
    sentence: "The university seeks polyvalent scholars adept in both machine learning and ethical philosophy.",
    sentenceTr: "Üniversite hem makine öğrenimi hem de etik felsefede yetkin çok yönlü araştırmacılar aramaktadır.",
    family: ["prevalent", "equivalent", "evaluate", "validity"]
  },
  {
    word: "introspective",
    phonetic: "/ˌɪntrəˈspektɪv/",
    meaning: "İç gözlemci, kendi iç dünyasını derinlemesine inceleyen",
    prefix: { text: "intro-", origin: "Latince", type: "Önek", meaning: "İçeriye doğru" },
    root: { text: "spect", origin: "Latince (specere)", type: "Kök", meaning: "Bakmak, görmek" },
    suffix: { text: "-ive", origin: "Latince", type: "Sonek", meaning: "Sıfat yapan: eğilimli" },
    formula: "[intro- (İçeriye)] + [spect (Bakmak)] + [-ive (Eğilimli)] = 'Kendi İçine Bakan / İç Gözlemci'",
    sentence: "The author's introspective memoirs examine the psychological toll of political exile.",
    sentenceTr: "Yazarın iç gözlemci anıları, siyasi sürgünün psikolojik bedelini mercek altına alıyor.",
    family: ["inspect", "retrospect", "spectacle", "circumspect"]
  },
  {
    word: "supersede",
    phonetic: "/ˌsuːpəˈsiːd/",
    meaning: "Yerini almak, geçerliliğini yitirtmek, ilga etmek",
    parts: [
      { text: "super-", origin: "Latince", type: "Önek", role: "ÖNEK (PREFIX)", meaning: "Üstünde, üzerine", color: "blue" },
      { text: "sede", origin: "Latince (sedere)", type: "Kök", role: "KÖK (ROOT)", meaning: "Oturmak, yerleşmek", color: "rose" }
    ],
    prefix: { text: "super-", origin: "Latince", type: "Önek", meaning: "Üstünde, yukarısında" },
    root: { text: "sede", origin: "Latince (sedere)", type: "Kök", meaning: "Oturmak, yerleşmek" },
    suffix: { text: "(kök fiil)", origin: "Latince", type: "Kök Fiil", meaning: "Doğrudan fiil kökü" },
    formula: "[super- (Üstünde)] + [sede (Oturmak)] = 'Üzerine Oturarak Eski Olanı Saf Dışı Bırakmak'",
    sentence: "Next-generation quantum chips will ultimately supersede traditional silicon processors.",
    sentenceTr: "Yeni nesil kuantum çipleri eninde sonunda geleneksel silikon işlemcilerin yerini alacaktır.",
    family: ["sedentary", "preside", "residence", "subside"]
  },
  {
    word: "interminable",
    phonetic: "/ɪnˈtɜːmɪnəbl/",
    meaning: "Bitmek tükenmek bilmeyen, sonsuz gibi gelen",
    prefix: { text: "in-", origin: "Latince", type: "Önek", meaning: "Olumsuzluk / Değil" },
    root: { text: "termin", origin: "Latince (terminus)", type: "Kök", meaning: "Son, sınır, uç" },
    suffix: { text: "-able", origin: "Latince", type: "Sonek", meaning: "Sıfat eki: -ebilen" },
    formula: "[in- (Olumsuz)] + [termin (Sınır/Son)] + [-able (Mümkün)] = 'Sona Ermesi Mümkün Görünmeyen'",
    sentence: "The diplomatic delegations engaged in what seemed like an interminable negotiation session.",
    sentenceTr: "Diplomatik delegasyonlar bitmek tükenmek bilmeyen bir müzakere oturumuna giriştiler.",
    family: ["terminate", "terminal", "determine", "exterminate"]
  },
  {
    word: "incomprehensible",
    phonetic: "/ɪnˌkɒmprɪˈhensəbl/",
    meaning: "Anlaşılmaz, kavranması imkansız, akıl sır ermez",
    parts: [
      { text: "in-", origin: "Latince", type: "Önek (1)", role: "ÖNEK 1 (PREFIX)", meaning: "Değil / Olumsuzluk", color: "blue" },
      { text: "com-", origin: "Latince (cum)", type: "Önek (2)", role: "ÖNEK 2 (PREFIX)", meaning: "Birlikte, tamamen", color: "sky" },
      { text: "prehend", origin: "Latince (prehendere)", type: "Kök", role: "KÖK (ROOT)", meaning: "Yakalayıp tutmak, kavramak", color: "rose" },
      { text: "-ible", origin: "Latince (-ibilis)", type: "Sonek", role: "SONEK (SUFFIX)", meaning: "Sıfat yapan: -ebilen", color: "emerald" }
    ],
    prefix: { text: "in- + com-", origin: "Latince", type: "Önekler", meaning: "Değil + Tamamen" },
    root: { text: "prehend", origin: "Latince (prehendere)", type: "Kök", meaning: "Tutmak, zihnen kavramak" },
    suffix: { text: "-ible", origin: "Latince", type: "Sonek", meaning: "Sıfat yapan: -ebilen" },
    formula: "[in- (Değil)] + [com- (Bütünüyle)] + [prehend (Kavramak)] + [-ible (-ebilen)] = 'Zihnen Kavranamaz'",
    sentence: "Without specialized legal training, the archaic tax statute remained completely incomprehensible.",
    sentenceTr: "Özel hukuk eğitimi olmaksızın eski vergi kanunu tamamen anlaşılmaz kaldı.",
    family: ["comprehend", "comprehensive", "comprehension", "apprehend"]
  },
  {
    word: "disproportionate",
    phonetic: "/ˌdɪsprəˈpɔːʃənət/",
    meaning: "Orantısız, aşırı, dengesiz",
    parts: [
      { text: "dis-", origin: "Latince", type: "Önek (1)", role: "ÖNEK 1 (PREFIX)", meaning: "Bozuk, zıt, ayrı", color: "blue" },
      { text: "pro-", origin: "Latince", type: "Önek (2)", role: "ÖNEK 2 (PREFIX)", meaning: "Göre, karşılık olarak", color: "sky" },
      { text: "port", origin: "Latince (portio)", type: "Kök", role: "KÖK (ROOT)", meaning: "Pay, bölüm, oran", color: "rose" },
      { text: "-ion-ate", origin: "Latince", type: "Sonekler", role: "SONEK (SUFFIX)", meaning: "İsim + Sıfat eki", color: "emerald" }
    ],
    prefix: { text: "dis- + pro-", origin: "Latince", type: "Önekler", meaning: "Zıt + Göre" },
    root: { text: "port", origin: "Latince (portio)", type: "Kök", meaning: "Pay, oran" },
    suffix: { text: "-ionate", origin: "Latince", type: "Sonek", meaning: "Sıfat eki" },
    formula: "[dis- (Bozuk)] + [pro-port-ion (Oran)] + [-ate (Nitelik)] = 'Orantısı Bozulmuş / Orantısız'",
    sentence: "Rising housing costs have placed a disproportionate burden on low-income families.",
    sentenceTr: "Artan konut maliyetleri düşük gelirli ailelerin üzerine orantısız bir yük bindirdi.",
    family: ["proportion", "proportional", "portion", "apportion"]
  },
  {
    word: "irreversible",
    phonetic: "/ˌɪrɪˈvɜːsəbl/",
    meaning: "Geri döndürülemez, telafisi imkansız",
    parts: [
      { text: "ir-", origin: "Latince (in-)", type: "Önek (1)", role: "ÖNEK 1 (PREFIX)", meaning: "Değil / Olumsuzluk", color: "blue" },
      { text: "re-", origin: "Latince", type: "Önek (2)", role: "ÖNEK 2 (PREFIX)", meaning: "Geriye doğru", color: "sky" },
      { text: "vers", origin: "Latince (vertere)", type: "Kök", role: "KÖK (ROOT)", meaning: "Döndürmek, çevirmek", color: "rose" },
      { text: "-ible", origin: "Latince (-ibilis)", type: "Sonek", role: "SONEK (SUFFIX)", meaning: "Sıfat yapan: -ebilen", color: "emerald" }
    ],
    prefix: { text: "ir- + re-", origin: "Latince", type: "Önekler", meaning: "Değil + Geriye" },
    root: { text: "vers", origin: "Latince (vertere)", type: "Kök", meaning: "Döndürmek, çevirmek" },
    suffix: { text: "-ible", origin: "Latince", type: "Sonek", meaning: "Sıfat yapan: -ebilen" },
    formula: "[ir- (Değil)] + [re- (Geriye)] + [vers (Çevirmek)] + [-ible (-ebilen)] = 'Geriye Çevrilemez'",
    sentence: "Melting permafrost could trigger irreversible changes in the global climate system.",
    sentenceTr: "Eriyen donmuş topraklar küresel iklim sisteminde geri döndürülemez değişimleri tetikleyebilir.",
    family: ["reverse", "reversible", "convert", "invert"]
  },
  {
    word: "misinterpretation",
    phonetic: "/ˌmɪsɪnˌtɜːprɪˈteɪʃn/",
    meaning: "Yanlış yorumlama, yanlış anlama",
    parts: [
      { text: "mis-", origin: "Germen", type: "Önek (1)", role: "ÖNEK 1 (PREFIX)", meaning: "Yanlış, hatalı", color: "blue" },
      { text: "inter-", origin: "Latince", type: "Önek (2)", role: "ÖNEK 2 (PREFIX)", meaning: "Arasında (aracılık)", color: "sky" },
      { text: "pret", origin: "Latince (interpres)", type: "Kök", role: "KÖK (ROOT)", meaning: "Açıklamak, anlamlandırmak", color: "rose" },
      { text: "-ation", origin: "Latince (-atio)", type: "Sonek", role: "SONEK (SUFFIX)", meaning: "İsim yapan eylem eki", color: "emerald" }
    ],
    prefix: { text: "mis- + inter-", origin: "Germen/Latince", type: "Önekler", meaning: "Hatalı + Arasında" },
    root: { text: "pret", origin: "Latince (interpretari)", type: "Kök", meaning: "Açıklamak, yorumlamak" },
    suffix: { text: "-ation", origin: "Latince", type: "Sonek", meaning: "İsim yapan ek" },
    formula: "[mis- (Yanlış)] + [interpret (Yorumlamak)] + [-ation (Eylem)] = 'Yanlış Yorumlama İşi'",
    sentence: "Ambiguous clauses in international treaties often lead to diplomatic misinterpretation.",
    sentenceTr: "Uluslararası antlaşmalardaki muğlak maddeler sıklıkla diplomatik yanlış yorumlamalara yol açar.",
    family: ["interpret", "interpretation", "interpreter", "misunderstand"]
  },
  {
    word: "unconditional",
    phonetic: "/ˌʌnkənˈdɪʃənl/",
    meaning: "Koşulsuz, şartsız, mutlak",
    parts: [
      { text: "un-", origin: "Germen", type: "Önek (1)", role: "ÖNEK 1 (PREFIX)", meaning: "Değil / Olumsuzluk", color: "blue" },
      { text: "con-", origin: "Latince (cum)", type: "Önek (2)", role: "ÖNEK 2 (PREFIX)", meaning: "Birlikte", color: "sky" },
      { text: "dit / dic", origin: "Latince (dicere)", type: "Kök", role: "KÖK (ROOT)", meaning: "Söylemek, şart koşmak", color: "rose" },
      { text: "-ion-al", origin: "Latince", type: "Sonekler", role: "SONEK (SUFFIX)", meaning: "İsim + Sıfat eki (-sal)", color: "emerald" }
    ],
    prefix: { text: "un- + con-", origin: "Germen/Latince", type: "Önekler", meaning: "Olumsuz + Birlikte" },
    root: { text: "dit (dic)", origin: "Latince (dicere)", type: "Kök", meaning: "Şart koşmak, söylemek" },
    suffix: { text: "-ional", origin: "Latince", type: "Sonek", meaning: "Sıfat eki" },
    formula: "[un- (Olumsuz)] + [condition (Şart/Koşul)] + [-al (İlgili)] = 'Hiçbir Şarta Bağlı Olmayan'",
    sentence: "Humanitarian organizations demanded unconditional access to civilians in the conflict zone.",
    sentenceTr: "İnsani yardım kuruluşları çatışma bölgesindeki sivillere koşulsuz erişim talep etti.",
    family: ["condition", "conditional", "unconditionally", "precondition"]
  },
  {
    word: "decentralization",
    phonetic: "/ˌdiːˌsentrəlaɪˈzeɪʃn/",
    meaning: "Adem-i merkeziyet, yetkinin merkezden yerele dağıtılması",
    parts: [
      { text: "de-", origin: "Latince", type: "Önek", role: "ÖNEK (PREFIX)", meaning: "Uzaklaştırma, çözme, tersine", color: "blue" },
      { text: "centr", origin: "Grekçe (kentron)", type: "Kök", role: "KÖK (ROOT)", meaning: "Merkez, odak noktası", color: "rose" },
      { text: "-al-iz-", origin: "Latince / Grekçe", type: "Fiil Eki", role: "TÜRETME EKİ", meaning: "Sıfat + Fiilleştirme (-leştir)", color: "sky" },
      { text: "-ation", origin: "Latince", type: "Sonek", role: "SONEK (SUFFIX)", meaning: "İsim yapan süreç eki", color: "emerald" }
    ],
    prefix: { text: "de-", origin: "Latince", type: "Önek", meaning: "Merkezden uzaklaştırma" },
    root: { text: "centr", origin: "Grekçe", type: "Kök", meaning: "Merkez" },
    suffix: { text: "-alization", origin: "Latince", type: "Sonek", meaning: "Süreç ismi" },
    formula: "[de- (Uzaklaştırma)] + [centr (Merkez)] + [-alization (Süreç)] = 'Tek Merkezden Çıkarıp Dağıtma'",
    sentence: "Administrative decentralization allows local municipalities to respond faster to regional needs.",
    sentenceTr: "İdari yerelleşme, yerel belediyelerin bölgesel ihtiyaçlara daha hızlı yanıt vermesini sağlar.",
    family: ["central", "centralize", "concentrate", "eccentric"]
  },
  {
    word: "insurmountable",
    phonetic: "/ˌɪnsəˈmaʊntəbl/",
    meaning: "Aşılamaz, üstesinden gelinemez (engel / zorluk)",
    parts: [
      { text: "in-", origin: "Latince", type: "Önek (1)", role: "ÖNEK 1 (PREFIX)", meaning: "Değil / Olumsuzluk", color: "blue" },
      { text: "sur-", origin: "Latince (super)", type: "Önek (2)", role: "ÖNEK 2 (PREFIX)", meaning: "Üzerine, üstüne", color: "sky" },
      { text: "mount", origin: "Latince (mons / montare)", type: "Kök", role: "KÖK (ROOT)", meaning: "Dağ; yukarı tırmanmak", color: "rose" },
      { text: "-able", origin: "Latince (-abilis)", type: "Sonek", role: "SONEK (SUFFIX)", meaning: "Sıfat yapan: -ebilen", color: "emerald" }
    ],
    prefix: { text: "in- + sur-", origin: "Latince", type: "Önekler", meaning: "Değil + Üzerine" },
    root: { text: "mount", origin: "Latince (mons)", type: "Kök", meaning: "Tırmanmak, aşmak" },
    suffix: { text: "-able", origin: "Latince", type: "Sonek", meaning: "Sıfat yapan: -ebilen" },
    formula: "[in- (Değil)] + [sur- (Üstüne)] + [mount (Tırmanmak)] + [-able (-ebilen)] = 'Üzerinden Aşılamaz Engel'",
    sentence: "Early space pioneers overcame seemingly insurmountable engineering obstacles.",
    sentenceTr: "İlk uzay öncüleri görünüşte aşılamaz duran mühendislik engellerinin üstesinden geldiler.",
    family: ["surmount", "mount", "mountain", "paramount"]
  },
  {
    word: "predisposition",
    phonetic: "/ˌpriːdɪspəˈzɪʃn/",
    meaning: "Yatkınlık, önceden var olan eğilim (genetik / psikolojik)",
    parts: [
      { text: "pre-", origin: "Latince (prae)", type: "Önek (1)", role: "ÖNEK 1 (PREFIX)", meaning: "Önceden, evvelden", color: "blue" },
      { text: "dis-", origin: "Latince", type: "Önek (2)", role: "ÖNEK 2 (PREFIX)", meaning: "Ayrı, belirli düzende", color: "sky" },
      { text: "pos", origin: "Latince (ponere)", type: "Kök", role: "KÖK (ROOT)", meaning: "Koymak, yerleştirmek", color: "rose" },
      { text: "-ition", origin: "Latince (-itio)", type: "Sonek", role: "SONEK (SUFFIX)", meaning: "İsim yapan durum eki", color: "emerald" }
    ],
    prefix: { text: "pre- + dis-", origin: "Latince", type: "Önekler", meaning: "Önceden + Düzenleme" },
    root: { text: "pos", origin: "Latince (ponere)", type: "Kök", meaning: "Yerleştirmek, konumlandırmak" },
    suffix: { text: "-ition", origin: "Latince", type: "Sonek", meaning: "İsim eki" },
    formula: "[pre- (Önceden)] + [dis-pos (Yerleşmiş Hal)] + [-ition (Durum)] = 'Önceden Var Olan Yatkınlık'",
    sentence: "Genetic screening can identify an inherited predisposition to certain metabolic disorders.",
    sentenceTr: "Genetik tarama, belirli metabolik bozukluklara yönelik kalıtsal yatkınlığı tespit edebilir.",
    family: ["disposition", "position", "compose", "impose"]
  },
  {
    word: "counterproductive",
    phonetic: "/ˌkaʊntəprəˈdʌktɪv/",
    meaning: "Ters tepen, amaca zarar veren, verimsiz",
    parts: [
      { text: "counter-", origin: "Latince (contra)", type: "Önek (1)", role: "ÖNEK 1 (PREFIX)", meaning: "Karşı, ters yönde", color: "blue" },
      { text: "pro-", origin: "Latince", type: "Önek (2)", role: "ÖNEK 2 (PREFIX)", meaning: "İleriye, ortaya", color: "sky" },
      { text: "duct", origin: "Latince (ducere)", type: "Kök", role: "KÖK (ROOT)", meaning: "Götürmek, üretmek", color: "rose" },
      { text: "-ive", origin: "Latince (-ivus)", type: "Sonek", role: "SONEK (SUFFIX)", meaning: "Sıfat yapan: niteliğinde", color: "emerald" }
    ],
    prefix: { text: "counter- + pro-", origin: "Latince", type: "Önekler", meaning: "Karşı + İleriye" },
    root: { text: "duct", origin: "Latince (ducere)", type: "Kök", meaning: "Üretmek, sevk etmek" },
    suffix: { text: "-ive", origin: "Latince", type: "Sonek", meaning: "Sıfat eki" },
    formula: "[counter- (Ters)] + [pro-duct (Üretim/Sonuç)] + [-ive (Nitelik)] = 'İstenen Sonucun Tam Tersini Doğuran'",
    sentence: "Excessive punitive measures often prove counterproductive in rehabilitating juvenile offenders.",
    sentenceTr: "Aşırı cezalandırıcı önlemler çocuk suçluların rehabilitasyonunda çoğu zaman ters teper.",
    family: ["productive", "produce", "conduct", "deduce"]
  },
  {
    word: "indispensable",
    phonetic: "/ˌɪndɪˈspensəbl/",
    meaning: "Vazgeçilmez, elzem, onsuz olunamaz",
    parts: [
      { text: "in-", origin: "Latince", type: "Önek (1)", role: "ÖNEK 1 (PREFIX)", meaning: "Değil / Olumsuzluk", color: "blue" },
      { text: "dis-", origin: "Latince", type: "Önek (2)", role: "ÖNEK 2 (PREFIX)", meaning: "Dışarı, ayrı (muaf tutma)", color: "sky" },
      { text: "pens", origin: "Latince (pendere)", type: "Kök", role: "KÖK (ROOT)", meaning: "Tartmak, dağıtmak, harcamak", color: "rose" },
      { text: "-able", origin: "Latince (-abilis)", type: "Sonek", role: "SONEK (SUFFIX)", meaning: "Sıfat yapan: -ebilen", color: "emerald" }
    ],
    prefix: { text: "in- + dis-", origin: "Latince", type: "Önekler", meaning: "Değil + Feragat" },
    root: { text: "pens", origin: "Latince (pendere)", type: "Kök", meaning: "Tartıp dağıtmak" },
    suffix: { text: "-able", origin: "Latince", type: "Sonek", meaning: "Sıfat eki: -ebilen" },
    formula: "[in- (Değil)] + [dispens (Gözden Çıkarmak)] + [-able (-ebilen)] = 'Gözden Çıkarılamaz / Vazgeçilmez'",
    sentence: "Clean freshwater resources are indispensable for agricultural and industrial survival.",
    sentenceTr: "Temiz tatlı su kaynakları tarımsal ve endüstriyel yaşamın devamı için vazgeçilmezdir.",
    family: ["dispense", "compensate", "expenditure", "suspend"]
  }
];

const rootsDirectory = [
  { root: "struct", origin: "Latince (struere / structura)", meaning: "İnşa etmek, kurmak, düzenlemek", examples: [
    { word: "construct", tr: "İnşa etmek, oluşturmak" },
    { word: "destruction", tr: "Yıkım, imha" },
    { word: "infrastructure", tr: "Altyapı" },
    { word: "obstruct", tr: "Engellemek, tıkamak" }
  ]},
  { root: "tract", origin: "Latince (trahere)", meaning: "Çekmek, sürüklemek", examples: [
    { word: "attract", tr: "Kendine çekmek, cezbetmek" },
    { word: "distract", tr: "Dikkati dağıtmak" },
    { word: "extract", tr: "Çıkarmak, özünü almak" },
    { word: "contract", tr: "Sözleşme yapmak / Daralmak" }
  ]},
  { root: "dict", origin: "Latince (dicere)", meaning: "Söylemek, konuşmak, bildirmek", examples: [
    { word: "predict", tr: "Öngörmek, tahmin etmek" },
    { word: "contradict", tr: "Çelişmek, aksini söylemek" },
    { word: "verdict", tr: "Mahkeme kararı, hüküm" },
    { word: "dictate", tr: "Dikte etmek, zorla kabul ettirmek" }
  ]},
  { root: "ject", origin: "Latince (jacere)", meaning: "Fırlatmak, atmak, yöneltmek", examples: [
    { word: "reject", tr: "Geri çevirmek, reddetmek" },
    { word: "inject", tr: "Enjekte etmek, zerk etmek" },
    { word: "trajectory", tr: "Yörünge, mermi yolu" },
    { word: "projectile", tr: "Fırlatılan cisim, füze" }
  ]},
  { root: "port", origin: "Latince (portare)", meaning: "Taşımak, iletmek", examples: [
    { word: "transport", tr: "Ulaştırmak, taşımak" },
    { word: "portable", tr: "Taşınabilir, seyyar" },
    { word: "export", tr: "İhraç etmek, dışa satmak" },
    { word: "deport", tr: "Sınır dışı etmek" }
  ]},
  { root: "scrib / script", origin: "Latince (scribere)", meaning: "Yazmak, çizmek", examples: [
    { word: "prescribe", tr: "Reçete yazmak / Emretmek" },
    { word: "transcribe", tr: "Yazıya dökmek, kaydetmek" },
    { word: "manuscript", tr: "El yazması eser" },
    { word: "inscribe", tr: "Kazıyarak yazmak, ithaf etmek" }
  ]},
  { root: "duc / duct", origin: "Latince (ducere)", meaning: "Götürmek, yönlendirmek, üretmek", examples: [
    { word: "conduct", tr: "Yürütmek, idare etmek" },
    { word: "deduce", tr: "Tümdengelimle çıkarmak" },
    { word: "induce", tr: "Neden olmak, tetiklemek" },
    { word: "productive", tr: "Üretken, verimli" }
  ]},
  { root: "plic / ply", origin: "Latince (plicare)", meaning: "Katlamak, bükmek, sarmak", examples: [
    { word: "imply", tr: "İma etmek, hissettirmek" },
    { word: "explicit", tr: "Açık, net, dolaysız" },
    { word: "complicate", tr: "Karmaşıklaştırmak" },
    { word: "replicate", tr: "Birebir kopyalamak, çoğaltmak" }
  ]},
  { root: "mit / miss", origin: "Latince (mittere)", meaning: "Göndermek, salmak, bırakmak", examples: [
    { word: "transmit", tr: "İletmek, aktarmak" },
    { word: "dismiss", tr: "Göz ardı etmek / İşten kovmak" },
    { word: "emit", tr: "Yaymak, salmak (gaz, ışık)" },
    { word: "submit", tr: "Boyun eğmek / Teslim etmek" }
  ]},
  { root: "vis / spect", origin: "Latince (videre / specere)", meaning: "Görmek, bakmak, incelemek", examples: [
    { word: "supervise", tr: "Denetlemek, gözetmek" },
    { word: "retrospect", tr: "Geçmişe bakış, anımsama" },
    { word: "spectator", tr: "Seyirci, izleyici" },
    { word: "visionary", tr: "İleri görüşlü, vizyoner" }
  ]},
  { root: "cred", origin: "Latince (credere)", meaning: "İnanmak, güvenmek", examples: [
    { word: "credible", tr: "İnanılır, güvenilir" },
    { word: "incredulous", tr: "Kuşkucu, inanmakta zorlanan" },
    { word: "credentials", tr: "Yetki belgeleri, nitelikler" },
    { word: "creed", tr: "İnanç manifestosu, öğreti" }
  ]},
  { root: "chron", origin: "Grekçe (chronos)", meaning: "Zaman", examples: [
    { word: "chronological", tr: "Kronolojik, zaman sırasına göre" },
    { word: "synchronize", tr: "Aynı zamana getirmek" },
    { word: "chronic", tr: "Süregen, müzmin" },
    { word: "anachronism", tr: "Zaman hatası, çağa uyumsuzluk" }
  ]}
];

let currentMorphIdx = 0;
let morphQuizScore = 0;
let currentMorphQuiz = null;

function initMorphologyLab() {
  // 1. Populate dropdown
  const sel = document.getElementById('morphWordSelect');
  if (sel && (!sel.options || sel.options.length === 0)) {
    morphologyWords.forEach((item, idx) => {
      const opt = document.createElement('option');
      opt.value = idx;
      opt.textContent = `${item.word} (${item.meaning.slice(0, 20)}...)`;
      sel.appendChild(opt);
    });
  }
  renderMorphologyCard(currentMorphIdx);
  renderMorphRootsDirectory();
  initMorphQuiz();
}

function setMorphologySubTab(tab) {
  triggerHaptic('tap');
  playAudioTone('click');
  const tabs = ['table', 'quiz', 'roots'];
  tabs.forEach(t => {
    const panel = document.getElementById('panel-morph-' + t);
    const btn = document.getElementById('mSubTab-' + t);
    if (panel) panel.classList.toggle('hidden', t !== tab);
    if (btn) {
      if (t === tab) {
        btn.className = 'px-3.5 py-1.5 rounded-lg bg-[#E5F0F2] border border-[#BBD6DC] text-[#142330] font-medium transition shrink-0 shadow-sm flex items-center gap-1.5';
      } else {
        btn.className = 'px-3.5 py-1.5 rounded-lg text-[#687885] hover:text-[#142330] transition shrink-0 flex items-center gap-1.5';
      }
    }
  });
}

function renderMorphologyCard(idx) {
  if (idx < 0) idx = morphologyWords.length - 1;
  if (idx >= morphologyWords.length) idx = 0;
  currentMorphIdx = idx;

  const item = morphologyWords[idx];
  const counterEl = document.getElementById('morphWordCounter');
  const selEl = document.getElementById('morphWordSelect');
  if (counterEl) counterEl.textContent = `${idx + 1} / ${morphologyWords.length}`;
  if (selEl) selEl.value = idx;

  const wordEl = document.getElementById('morphMainWord');
  const phoneticEl = document.getElementById('morphPhonetic');
  const trMeaningEl = document.getElementById('morphTrMeaning');
  if (wordEl) wordEl.textContent = item.word;
  if (phoneticEl) phoneticEl.textContent = item.phonetic;
  if (trMeaningEl) trMeaningEl.textContent = item.meaning;

  // Dinamik Anatomi Blokları (Önekler, Kök ve Sonekler - Çok parçalı kelimeleri eksiksiz gösterir)
  const partsContainer = document.getElementById('morphPartsContainer');
  if (partsContainer) {
    const parts = item.parts || [
      { text: item.prefix.text, origin: item.prefix.origin, role: "ÖNEK (PREFIX)", meaning: item.prefix.meaning, color: "blue" },
      { text: item.root.text, origin: item.root.origin, role: "KÖK (ROOT)", meaning: item.root.meaning, color: "rose" },
      { text: item.suffix.text, origin: item.suffix.origin || 'Latince', role: "SONEK (SUFFIX)", meaning: item.suffix.meaning, color: "emerald" }
    ];

    const colorMap = {
      blue: { bg: 'bg-[#EEF2F6]', border: 'border-[#BBD6DC]', text: 'text-[#2C4A7A]', title: 'text-[#2C4A7A]', dot: '<span class="vx-dot vx-dot-blue" aria-hidden="true"></span>' },
      sky: { bg: 'bg-[#E5F0F2]', border: 'border-[#BBD6DC]', text: 'text-[#165B68]', title: 'text-[#165B68]', dot: '<span class="vx-dot vx-dot-sky" aria-hidden="true"></span>' },
      rose: { bg: 'bg-[#E5F0F2]', border: 'border-[#BBD6DC]', text: 'text-[#9E3F2E]', title: 'text-[#9E3F2E]', dot: '<span class="vx-dot vx-dot-rose" aria-hidden="true"></span>' },
      emerald: { bg: 'bg-[#EAF5F0]', border: 'border-[#B5DEC9]', text: 'text-[#1B6B4A]', title: 'text-[#1B6B4A]', dot: '<span class="vx-dot vx-dot-emerald" aria-hidden="true"></span>' }
    };

    const gridColsClass = parts.length >= 4 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' : (parts.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-3');
    partsContainer.className = `grid ${gridColsClass} gap-3 sm:gap-4`;

    partsContainer.innerHTML = parts.map(p => {
      const c = colorMap[p.color] || colorMap.blue;
      return `
        <div class="p-3.5 rounded-2xl ${c.bg} border ${c.border} space-y-1 shadow-sm">
          <div class="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider ${c.title} font-bold">
            <span>${c.dot} ${p.role || 'BÖLÜM'}</span>
            <span class="text-[9px] opacity-75">${p.origin || ''}</span>
          </div>
          <div class="text-xl font-bold font-mono ${c.text}">${p.text}</div>
          <div class="text-xs ${c.title}/80 leading-snug">${p.meaning}</div>
        </div>
      `;
    }).join('');
  }

  // Formula
  const formulaEl = document.getElementById('morphFormulaBox');
  if (formulaEl) {
    formulaEl.innerHTML = `<span class="text-[#2C4A7A] font-bold">Morfolojik Formül:</span> ${item.formula}`;
  }

  // Context sentence
  const sentEn = document.getElementById('morphSentenceEn');
  const sentTr = document.getElementById('morphSentenceTr');
  if (sentEn) sentEn.textContent = `"${item.sentence}"`;
  if (sentTr) sentTr.textContent = item.sentenceTr;

  // Family words
  const famContainer = document.getElementById('morphFamilyContainer');
  if (famContainer) {
    famContainer.innerHTML = item.family.map(f => `
      <button type="button" onclick="speakText('${f}')" class="px-2.5 py-1 rounded-xl bg-[#ECE9E1] hover:bg-[#E5F0F2] border border-[#DFDBD2] hover:border-[#165B68] text-xs font-mono text-[#2C4A7A] transition flex items-center gap-1">
        <span>${f}</span>
        <span class="text-[10px] opacity-60"><span class="vx-ic vx-ic-speaker" aria-hidden="true"></span></span>
      </button>
    `).join('');
  }
}

function prevMorphWord() {
  playAudioTone('click');
  triggerHaptic('tap');
  renderMorphologyCard(currentMorphIdx - 1);
}

function nextMorphWord() {
  playAudioTone('click');
  triggerHaptic('tap');
  renderMorphologyCard(currentMorphIdx + 1);
}

function selectMorphWord(idx) {
  playAudioTone('click');
  renderMorphologyCard(idx);
}

function randomMorphWord() {
  playAudioTone('click');
  triggerHaptic('tap');
  const rnd = Math.floor(Math.random() * morphologyWords.length);
  renderMorphologyCard(rnd);
}

function speakMorphCurrentWord() {
  const item = morphologyWords[currentMorphIdx];
  if (item) speakText(item.word);
}

// Mini Quiz
function initMorphQuiz() {
  const target = morphologyWords[Math.floor(Math.random() * morphologyWords.length)];
  // Generate 3 distractors
  const pool = morphologyWords.filter(m => m.word !== target.word);
  const shuffled = [...pool].sort(() => 0.5 - Math.random()).slice(0, 3);
  const choices = [target, ...shuffled].sort(() => 0.5 - Math.random());

  currentMorphQuiz = {
    target: target,
    choices: choices,
    answered: false
  };

  const cluesContainer = document.getElementById('morphQuizClues');
  if (cluesContainer) {
    const parts = target.parts || [
      { text: target.prefix.text, meaning: target.prefix.meaning, color: 'blue' },
      { text: target.root.text, meaning: target.root.meaning, color: 'rose' },
      { text: target.suffix.text, meaning: target.suffix.meaning, color: 'emerald' }
    ];

    cluesContainer.innerHTML = parts.map(p => {
      const bg = p.color === 'blue' ? 'bg-[#EEF2F6] border-[#BBD6DC] text-[#2C4A7A]' :
                 p.color === 'sky' ? 'bg-[#E5F0F2] border-[#BBD6DC] text-[#165B68]' :
                 p.color === 'rose' ? 'bg-[#E5F0F2] border-[#BBD6DC] text-[#9E3F2E]' :
                 'bg-[#EAF5F0] border-[#B5DEC9] text-[#1B6B4A]';
      const icon = `<span class="vx-dot vx-dot-${['blue','sky','rose'].includes(p.color) ? p.color : 'emerald'}" aria-hidden="true"></span>`;
      return `
        <div class="px-3 py-1.5 rounded-xl ${bg} border font-mono text-xs shadow-sm">
          ${icon} ${p.text} <span class="text-[10px] opacity-75">(${p.meaning})</span>
        </div>
      `;
    }).join('<span class="text-[#687885] font-bold">+</span>');
  }

  const choicesContainer = document.getElementById('morphQuizChoices');
  if (choicesContainer) {
    choicesContainer.innerHTML = choices.map((c, i) => `
      <button type="button" onclick="handleMorphQuizAnswer(${i})" id="morphQuizBtn-${i}" class="p-3.5 rounded-2xl bg-[#F7F6F2] hover:bg-[#ECE9E1] border border-[#DFDBD2] hover:border-[#BBD6DC] text-left transition-all group flex items-start gap-3">
        <span class="w-7 h-7 rounded-lg bg-[#ECE9E1] border border-[#DFDBD2] flex items-center justify-center font-mono text-xs text-[#465866] shrink-0 group-hover:border-[#165B68]">${['A', 'B', 'C', 'D'][i]}</span>
        <div>
          <div class="text-sm font-bold text-[#142330] group-hover:text-[#2C4A7A] transition font-mono">${c.word}</div>
          <div class="text-xs text-[#687885] mt-0.5 line-clamp-1">${c.meaning}</div>
        </div>
      </button>
    `).join('');
  }

  const feedback = document.getElementById('morphQuizFeedback');
  if (feedback) feedback.classList.add('hidden');
  const nextBtn = document.getElementById('btnNextMorphQuiz');
  if (nextBtn) nextBtn.classList.add('hidden');
}

function handleMorphQuizAnswer(chosenIdx) {
  if (!currentMorphQuiz || currentMorphQuiz.answered) return;
  currentMorphQuiz.answered = true;

  const chosen = currentMorphQuiz.choices[chosenIdx];
  const isCorrect = chosen.word === currentMorphQuiz.target.word;
  const feedback = document.getElementById('morphQuizFeedback');
  const nextBtn = document.getElementById('btnNextMorphQuiz');

  // Highlight buttons
  currentMorphQuiz.choices.forEach((c, idx) => {
    const btn = document.getElementById('morphQuizBtn-' + idx);
    if (btn) {
      if (c.word === currentMorphQuiz.target.word) {
        btn.classList.remove('bg-[#F7F6F2]', 'hover:bg-[#ECE9E1]', 'border-[#DFDBD2]', 'hover:border-[#BBD6DC]');
        btn.classList.add('vx-ans-ok');
      } else if (idx === chosenIdx) {
        btn.classList.remove('bg-[#F7F6F2]', 'hover:bg-[#ECE9E1]', 'border-[#DFDBD2]', 'hover:border-[#BBD6DC]');
        btn.classList.add('vx-ans-bad');
      }
    }
  });

  if (isCorrect) {
    morphQuizScore += 10;
    playAudioTone('success');
    triggerHaptic('success');
    triggerConfetti();
    const scoreEl = document.getElementById('morphQuizScore');
    if (scoreEl) scoreEl.textContent = morphQuizScore;

    if (feedback) {
      feedback.className = 'p-4 rounded-2xl border border-[#B5DEC9] bg-[#EAF5F0] text-[#1B6B4A] text-xs sm:text-sm font-medium';
      feedback.innerHTML = `
        <div class="flex items-center gap-2 font-bold mb-1">
          <span></span> <span>Tebrikler, Doğru Çözümleme!</span>
        </div>
        <div>${currentMorphQuiz.target.formula}</div>
      `;
      feedback.classList.remove('hidden');
    }
  } else {
    playAudioTone('error');
    triggerHaptic('error');
    if (feedback) {
      feedback.className = 'p-4 rounded-2xl border border-[#BBD6DC] bg-[#E5F0F2] text-[#9E3F2E] text-xs sm:text-sm font-medium';
      feedback.innerHTML = `
        <div class="flex items-center gap-2 font-bold mb-1">
          <span class="vx-ic vx-ic-x-circle" aria-hidden="true"></span> <span>Doğru Cevap: ${currentMorphQuiz.target.word}</span>
        </div>
        <div>${currentMorphQuiz.target.formula}</div>
      `;
      feedback.classList.remove('hidden');
    }
  }

  if (nextBtn) nextBtn.classList.remove('hidden');
}

function nextMorphQuizQuestion() {
  playAudioTone('click');
  initMorphQuiz();
}

function renderMorphRootsDirectory() {
  const grid = document.getElementById('morphRootsGrid');
  if (!grid) return;
  grid.innerHTML = rootsDirectory.map(r => `
    <div class="p-4 rounded-2xl bg-[#F7F6F2] border border-[#DFDBD2] hover:border-[#BBD6DC] transition space-y-2.5">
      <div class="flex items-center justify-between pb-1.5 border-b border-[#DFDBD2]">
        <span class="font-mono text-base font-bold text-[#2C4A7A]">-${r.root}-</span>
        <span class="text-[10px] font-mono text-[#687885]">${r.origin}</span>
      </div>
      <div class="text-xs text-[#142330] font-medium">${r.meaning}</div>
      <div class="space-y-1 pt-1">
        ${r.examples.map(ex => `
          <div class="flex items-center justify-between text-[11px] text-[#465866] font-mono">
            <span class="text-[#2C4A7A] cursor-pointer hover:underline" onclick="speakText('${ex.word}')">${ex.word} <span class="vx-ic vx-ic-speaker" aria-hidden="true"></span></span>
            <span class="text-[#687885] font-sans">${ex.tr}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
}

// -------------------------------------------------------------------------
// 2. CÜMLE AMELİYATI (SENTENCE AUTOPSY) DATA & HANDLERS
// -------------------------------------------------------------------------
const autopsyData = [
  {
    id: 1,
    title: "Çevre Komitesi ve Madencilik Teklifi",
    sentenceRaw: "The newly appointed environmental committee, despite facing severe political resistance from industrial lobbies, has officially rejected the controversial mining proposal.",
    skeletal: "The committee ... has rejected the proposal.",
    skeletalHighlight: "The <span class='text-[#2C4A7A] font-bold'>committee</span> ... <span class='text-[#B03535] font-bold'>has rejected</span> the <span class='text-[#1B6B4A] font-bold'>proposal</span>.",
    tokens: [
      { text: "The newly appointed environmental committee", type: "subject" },
      { text: ", ", type: "plain" },
      { text: "despite facing severe political resistance from industrial lobbies", type: "clause" },
      { text: ", ", type: "plain" },
      { text: "has officially rejected", type: "verb" },
      { text: " ", type: "plain" },
      { text: "the controversial mining proposal", type: "clause" },
      { text: ".", type: "plain" }
    ],
    turkish: "Yeni atanan çevre komitesi, sanayi lobilerinden gelen yoğun siyasi dirence rağmen, tartışmalı madencilik teklifini resmen reddetti.",
    analysis: {
      subject: "The newly appointed environmental committee (Yeni atanan çevre komitesi)",
      mainVerb: "has officially rejected (resmen reddetti)",
      clause: "despite facing severe political resistance from industrial lobbies (zıtlık ara sözü)",
      connectors: "despite (edat/bağlaç)",
      examTip: "Virgüller arasına sıkıştırılmış 'despite...' yapısı dikkat dağıtıcı bir parantezdir. Sınavlarda özneyi gördükten sonra bu ara sözü zihnen atlayıp doğrudan 'has rejected' yüklemine bağlanın."
    }
  },
  {
    id: 2,
    title: "Klinik Deneyler ve Nörobiyoloji Başarısı",
    sentenceRaw: "Although initial clinical trials yielded ambiguous preliminary results, researchers at the neurobiology institute have ultimately confirmed the therapeutic efficacy of the newly developed compound.",
    skeletal: "Researchers ... have confirmed the efficacy.",
    skeletalHighlight: "<span class='text-[#2C4A7A] font-bold'>Researchers</span> ... <span class='text-[#B03535] font-bold'>have confirmed</span> the <span class='text-[#1B6B4A] font-bold'>efficacy</span>.",
    tokens: [
      { text: "Although", type: "conn" },
      { text: " ", type: "plain" },
      { text: "initial clinical trials yielded ambiguous preliminary results", type: "clause" },
      { text: ", ", type: "plain" },
      { text: "researchers at the neurobiology institute", type: "subject" },
      { text: " ", type: "plain" },
      { text: "have ultimately confirmed", type: "verb" },
      { text: " ", type: "plain" },
      { text: "the therapeutic efficacy of the newly developed compound", type: "clause" },
      { text: ".", type: "plain" }
    ],
    turkish: "İlk klinik denemeler muğlak ön sonuçlar vermesine rağmen, nörobiyoloji enstitüsündeki araştırmacılar yeni geliştirilen bileşiğin tedavi edici etkinliğini nihayet kanıtladılar.",
    analysis: {
      subject: "researchers at the neurobiology institute (nörobiyoloji enstitüsündeki araştırmacılar)",
      mainVerb: "have ultimately confirmed (nihayet doğruladı / teyit etti)",
      clause: "initial clinical trials yielded ambiguous results (ön denemelerin muğlak sonuç vermesi)",
      connectors: "Although (-e rağmen bağlacı)",
      examTip: "'Although' ile başlayan cümle ana cümle olamaz. Virgülü takip eden 'researchers' kelimesi cümlenin gerçek patronu olan ana öznedir."
    }
  },
  {
    id: 3,
    title: "Ekonomik Durgunluk ve Satın Alma Gücü",
    sentenceRaw: "The economic recession, which was exacerbated by prolonged international supply chain disruptions, substantially diminished consumer purchasing power across multiple developing nations.",
    skeletal: "The recession ... diminished purchasing power.",
    skeletalHighlight: "The <span class='text-[#2C4A7A] font-bold'>recession</span> ... <span class='text-[#B03535] font-bold'>diminished</span> <span class='text-[#1B6B4A] font-bold'>purchasing power</span>.",
    tokens: [
      { text: "The economic recession", type: "subject" },
      { text: ", ", type: "plain" },
      { text: "which", type: "conn" },
      { text: " was exacerbated by prolonged international supply chain disruptions", type: "clause" },
      { text: ", ", type: "plain" },
      { text: "substantially diminished", type: "verb" },
      { text: " ", type: "plain" },
      { text: "consumer purchasing power across multiple developing nations", type: "clause" },
      { text: ".", type: "plain" }
    ],
    turkish: "Uluslararası tedarik zincirindeki uzun süreli aksamalarla daha da ağırlaşan ekonomik resesyon, gelişmekte olan birçok ülkede tüketicilerin alım gücünü önemli ölçüde zayıflattı.",
    analysis: {
      subject: "The economic recession (Ekonomik durgunluk)",
      mainVerb: "substantially diminished (önemli ölçüde azalttı / zayıflattı)",
      clause: "which was exacerbated by prolonged supply disruptions (sıfat cümleciği)",
      connectors: "which (ilgi zamiri)",
      examTip: "'which was exacerbated' kısmı sıfat cümleciğidir. Hızlı okurken bu kısmı parmağınızla kapatıp 'The recession diminished purchasing power' şeklinde okumalısınız."
    }
  },
  {
    id: 4,
    title: "Tarihçiler ve Kraliyet Kronikleri",
    sentenceRaw: "Skeptical historians, while acknowledging the charismatic leadership of ancient emperors, consistently dispute the veracity of official battle chronicles recorded by royal scribes.",
    skeletal: "Historians ... dispute the veracity.",
    skeletalHighlight: "<span class='text-[#2C4A7A] font-bold'>Historians</span> ... <span class='text-[#B03535] font-bold'>dispute</span> the <span class='text-[#1B6B4A] font-bold'>veracity</span>.",
    tokens: [
      { text: "Skeptical historians", type: "subject" },
      { text: ", ", type: "plain" },
      { text: "while", type: "conn" },
      { text: " acknowledging the charismatic leadership of ancient emperors", type: "clause" },
      { text: ", ", type: "plain" },
      { text: "consistently dispute", type: "verb" },
      { text: " ", type: "plain" },
      { text: "the veracity of official battle chronicles recorded by royal scribes", type: "clause" },
      { text: ".", type: "plain" }
    ],
    turkish: "Şüpheci tarihçiler, antik imparatorların karizmatik liderliğini kabul etmekle birlikte, saray yazıcıları tarafından tutulan resmi savaş kroniklerinin doğruluğunu ısrarla sorgulamaktadır.",
    analysis: {
      subject: "Skeptical historians (Şüpheci tarihçiler)",
      mainVerb: "consistently dispute (ısrarla sorgulamakta / itiraz etmektedir)",
      clause: "while acknowledging charismatic leadership (kısaltılmış kabul cümleciği)",
      connectors: "while (-e rağmen / iken)",
      examTip: "'while acknowledging' bir ikincil kabul cümlesidir. Yazarın asıl ana argümanı virgülden sonraki 'dispute the veracity' (doğruluğunu tartışmaya açmak) eylemidir."
    }
  },
  {
    id: 5,
    title: "Fosil Yakıt Tüketimi ve İklim Bilimciler",
    sentenceRaw: "Because global fossil fuel consumption continues to accelerate at an alarming pace, leading environmental climatologists are urgently advocating for stringent international regulatory frameworks.",
    skeletal: "Climatologists ... are advocating for frameworks.",
    skeletalHighlight: "Leading <span class='text-[#2C4A7A] font-bold'>climatologists</span> ... <span class='text-[#B03535] font-bold'>are advocating</span> for <span class='text-[#1B6B4A] font-bold'>frameworks</span>.",
    tokens: [
      { text: "Because", type: "conn" },
      { text: " ", type: "plain" },
      { text: "global fossil fuel consumption continues to accelerate at an alarming pace", type: "clause" },
      { text: ", ", type: "plain" },
      { text: "leading environmental climatologists", type: "subject" },
      { text: " ", type: "plain" },
      { text: "are urgently advocating", type: "verb" },
      { text: " ", type: "plain" },
      { text: "for stringent international regulatory frameworks", type: "clause" },
      { text: ".", type: "plain" }
    ],
    turkish: "Küresel fosil yakıt tüketimi endişe verici bir hızla artmaya devam ettiği için, önde gelen çevre iklimbilimcileri acilen bağlayıcı uluslararası denetim çerçevelerinin getirilmesini savunmaktadır.",
    analysis: {
      subject: "leading environmental climatologists (önde gelen iklimbilimciler)",
      mainVerb: "are urgently advocating (acilen savunmaktadır)",
      clause: "Because global fossil fuel consumption continues to accelerate (sebep cümleciği)",
      connectors: "Because (-dığı için bağlacı)",
      examTip: "'Because' cümlesi sebebi kurar; virgülden sonra gelen ana cümlecik ise sonucu ve ana aksiyonu ifade eder."
    }
  },
  {
    id: 6,
    title: "Kuantum Hesaplama Mimarisi",
    sentenceRaw: "The breakthrough in quantum computational architecture, even though celebrated prematurely by sensational media outlets, undoubtedly marks a pivotal milestone in theoretical physics.",
    skeletal: "The breakthrough ... marks a milestone.",
    skeletalHighlight: "The <span class='text-[#2C4A7A] font-bold'>breakthrough</span> ... <span class='text-[#B03535] font-bold'>marks</span> a <span class='text-[#1B6B4A] font-bold'>milestone</span>.",
    tokens: [
      { text: "The breakthrough in quantum computational architecture", type: "subject" },
      { text: ", ", type: "plain" },
      { text: "even though", type: "conn" },
      { text: " celebrated prematurely by sensational media outlets", type: "clause" },
      { text: ", ", type: "plain" },
      { text: "undoubtedly marks", type: "verb" },
      { text: " ", type: "plain" },
      { text: "a pivotal milestone in theoretical physics", type: "clause" },
      { text: ".", type: "plain" }
    ],
    turkish: "Kuantum hesaplama mimarisindeki büyük atılım, sansasyonel medya organlarınca vaktinden önce kutlanmış olsa bile, teorik fizikte şüphesiz çok kritik bir dönüm noktasıdır.",
    analysis: {
      subject: "The breakthrough in quantum computational architecture (Kuantum mimarisindeki devrim)",
      mainVerb: "undoubtedly marks (şüphesiz bir dönüm noktası teşkil eder)",
      clause: "even though celebrated prematurely (kısaltılmış yan cümlecik)",
      connectors: "even though (-se bile)",
      examTip: "'even though' ile başlayan pasif kısaltma aradan çıkarıldığında geriye yalın bir 'Breakthrough marks a milestone' kalır."
    }
  },
  {
    id: 7,
    title: "Yapay Zeka ve Etik Muhakeme",
    sentenceRaw: "While artificial intelligence algorithms demonstrate extraordinary proficiency in computational pattern recognition, they still fail fundamentally to replicate human ethical discernment.",
    skeletal: "Algorithms ... fail to replicate discernment.",
    skeletalHighlight: "<span class='text-[#2C4A7A] font-bold'>Algorithms</span> ... <span class='text-[#B03535] font-bold'>fail to replicate</span> ethical <span class='text-[#1B6B4A] font-bold'>discernment</span>.",
    tokens: [
      { text: "While", type: "conn" },
      { text: " ", type: "plain" },
      { text: "artificial intelligence algorithms demonstrate extraordinary proficiency in computational pattern recognition", type: "clause" },
      { text: ", ", type: "plain" },
      { text: "they", type: "subject" },
      { text: " ", type: "plain" },
      { text: "still fail fundamentally", type: "verb" },
      { text: " ", type: "plain" },
      { text: "to replicate human ethical discernment", type: "clause" },
      { text: ".", type: "plain" }
    ],
    turkish: "Yapay zeka algoritmaları hesaplamalı örüntü tanımada olağanüstü bir ustalık sergileseler de, insani etik muhakemeyi taklit etme konusunda temelde yetersiz kalmaktadırlar.",
    analysis: {
      subject: "they (algoritmaları temsil eden özne)",
      mainVerb: "still fail fundamentally (temelde başarısız kalmaktadır)",
      clause: "While AI algorithms demonstrate proficiency (zıtlık bağımlı cümleciği)",
      connectors: "While (-e karşın / iken)",
      examTip: "Akademik makalelerde 'While X is good, it fails at Y' en çok kullanılan kontrast kalıbıdır. Odak daima ikinci cümledeki eksikliktedir."
    }
  },
  {
    id: 8,
    title: "Eğitim Reformu ve Öğrenci Katılımı",
    sentenceRaw: "The progressive education reform, notwithstanding fierce criticism regarding standardized assessment procedures, has demonstrably elevated student engagement across underprivileged municipal districts.",
    skeletal: "The reform ... has elevated engagement.",
    skeletalHighlight: "The <span class='text-[#2C4A7A] font-bold'>reform</span> ... <span class='text-[#B03535] font-bold'>has elevated</span> student <span class='text-[#1B6B4A] font-bold'>engagement</span>.",
    tokens: [
      { text: "The progressive education reform", type: "subject" },
      { text: ", ", type: "plain" },
      { text: "notwithstanding", type: "conn" },
      { text: " fierce criticism regarding standardized assessment procedures", type: "clause" },
      { text: ", ", type: "plain" },
      { text: "has demonstrably elevated", type: "verb" },
      { text: " ", type: "plain" },
      { text: "student engagement across underprivileged municipal districts", type: "clause" },
      { text: ".", type: "plain" }
    ],
    turkish: "Standart sınav prosedürlerine yönelik şiddetli eleştirilere karşın, yenilikçi eğitim reformu imkanları kısıtlı belediye bölgelerinde öğrenci katılımını gözle görülür biçimde artırmıştır.",
    analysis: {
      subject: "The progressive education reform (İlerici eğitim reformu)",
      mainVerb: "has demonstrably elevated (kanıtlanabilir biçimde yükseltmiştir)",
      clause: "notwithstanding fierce criticism regarding tests (eleştirilere rağmen öbeği)",
      connectors: "notwithstanding (-e karşın / rağmen)",
      examTip: "'Notwithstanding' ileri düzey bir C1/C2 edatıdır ve 'despite' ile tam eşanlamlıdır. İki virgül arasında gördüğünüz an cümlenin özünden hemen izole edin."
    }
  }
];

let currentAutopsyIdx = 0;
let isSkeletalViewActive = false;
let activeAutopsyLayers = {
  subject: true,
  verb: true,
  clause: true,
  conn: true
};

function initAutopsyLab() {
  const pillsContainer = document.getElementById('autopsySentencePills');
  if (pillsContainer) {
    pillsContainer.innerHTML = autopsyData.map((s, idx) => `
      <button type="button" onclick="selectAutopsySentence(${idx})" id="autopsyPill-${idx}" class="px-3 py-1.5 rounded-xl text-xs font-mono transition shrink-0 ${idx === currentAutopsyIdx ? 'bg-[#165B68] text-white border border-[#165B68] shadow-sm' : 'text-[#687885] hover:text-[#142330]'}">
        C${idx + 1}
      </button>
    `).join('');
  }
  renderAutopsySentence();
}

function selectAutopsySentence(idx) {
  playAudioTone('click');
  triggerHaptic('tap');
  currentAutopsyIdx = idx;
  renderAutopsySentence();
}

function prevAutopsySentence() {
  playAudioTone('click');
  triggerHaptic('tap');
  currentAutopsyIdx = (currentAutopsyIdx - 1 + autopsyData.length) % autopsyData.length;
  renderAutopsySentence();
}

function nextAutopsySentence() {
  playAudioTone('click');
  triggerHaptic('tap');
  currentAutopsyIdx = (currentAutopsyIdx + 1) % autopsyData.length;
  renderAutopsySentence();
}

function toggleAutopsyLayer(layer) {
  playAudioTone('click');
  triggerHaptic('tap');
  activeAutopsyLayers[layer] = !activeAutopsyLayers[layer];
  
  const btn = document.getElementById('laserBtn-' + layer);
  if (btn) {
    const colors = {
      subject: 'blue',
      verb: 'rose',
      clause: 'emerald',
      conn: 'amber'
    };
    const c = colors[layer];
    if (activeAutopsyLayers[layer]) {
      btn.className = `px-2.5 py-1.5 rounded-xl border border-${c}-500/50 bg-${c}-500/20 text-${c}-300 font-medium transition flex items-center gap-1.5 shadow-sm`;
    } else {
      btn.className = 'px-2.5 py-1.5 rounded-xl border border-[#DFDBD2] bg-[#F7F6F2] text-[#687885] font-medium transition flex items-center gap-1.5 opacity-60';
    }
  }
  renderAutopsySentence();
}

function toggleSkeletalView() {
  playAudioTone('click');
  triggerHaptic('tap');
  isSkeletalViewActive = !isSkeletalViewActive;
  const btn = document.getElementById('btnSkeletalView');
  const skelCard = document.getElementById('autopsySkeletalCard');

  if (btn) {
    if (isSkeletalViewActive) {
      btn.className = 'px-3.5 py-1.5 rounded-xl bg-amber-500 text-black font-bold text-xs transition flex items-center gap-1.5 shadow-xs ring-2 ring-amber-400';
    } else {
      btn.className = 'px-3.5 py-1.5 rounded-xl bg-[#FDF4E7] hover:bg-[#0F4550]/30 border border-[#EDD0A5] text-[#945610] font-medium text-xs transition flex items-center gap-1.5 shadow-md';
    }
  }

  if (skelCard) {
    skelCard.classList.toggle('hidden', !isSkeletalViewActive);
  }
  renderAutopsySentence();
}

function renderAutopsySentence() {
  const data = autopsyData[currentAutopsyIdx];
  if (!data) return;

  // Update pills
  autopsyData.forEach((_, idx) => {
    const pill = document.getElementById('autopsyPill-' + idx);
    if (pill) {
      if (idx === currentAutopsyIdx) {
        pill.className = 'px-3 py-1.5 rounded-xl text-xs font-mono transition shrink-0 bg-[#165B68] text-white border border-[#165B68] shadow-sm';
      } else {
        pill.className = 'px-3 py-1.5 rounded-xl text-xs font-mono transition shrink-0 text-[#687885] hover:text-[#142330]';
      }
    }
  });

  const titleEl = document.getElementById('autopsyTitle');
  const idEl = document.getElementById('autopsySentenceId');
  if (titleEl) titleEl.textContent = data.title;
  if (idEl) idEl.textContent = `Örnek ${currentAutopsyIdx + 1} / ${autopsyData.length}`;

  // Build interactive sentence tokens
  const textContainer = document.getElementById('autopsyInteractiveSentence');
  if (textContainer) {
    textContainer.innerHTML = data.tokens.map(t => {
      if (t.type === 'plain') return t.text;

      const isTypeActive = activeAutopsyLayers[t.type];
      let spanClasses = 'transition-all duration-200 rounded px-1.5 py-0.5 inline-block';

      if (isSkeletalViewActive) {
        if (t.type === 'subject' || t.type === 'verb') {
          spanClasses += ' font-bold ring-1 ' + (t.type === 'subject' ? 'bg-blue-500/30 text-[#2C4A7A] ring-blue-400/60' : 'bg-[#C45742]/30 text-[#9E3F2E] ring-rose-400/60');
        } else {
          spanClasses += ' opacity-20 blur-[0.6px] text-[#687885]';
        }
      } else {
        if (isTypeActive) {
          if (t.type === 'subject') spanClasses += ' bg-blue-500/20 text-[#2C4A7A] border border-[#BBD6DC] ring-1 ring-blue-500/40 font-semibold';
          if (t.type === 'verb') spanClasses += ' bg-[#E5F0F2] text-[#9E3F2E] border border-[#BBD6DC] ring-1 ring-rose-500/40 font-bold';
          if (t.type === 'clause') spanClasses += ' bg-[#EAF5F0] text-[#1B6B4A] border border-[#B5DEC9] ring-1 ring-emerald-500/30';
          if (t.type === 'conn') spanClasses += ' bg-[#FDF4E7] text-[#945610] border border-[#EDD0A5] ring-1 ring-amber-500/40 font-bold';
        }
      }

      return `<span class="${spanClasses}">${t.text}</span>`;
    }).join('');
  }

  // Skeletal reveal card
  const skelText = document.getElementById('autopsySkeletalText');
  if (skelText) {
    skelText.innerHTML = data.skeletalHighlight;
  }

  // Breakdown list
  const breakdownEl = document.getElementById('autopsyBreakdownList');
  if (breakdownEl) {
    breakdownEl.innerHTML = `
      <div class="p-2 rounded-xl bg-[#EEF2F6] border border-[#BBD6DC] flex flex-col gap-0.5">
        <span class="font-mono text-[10px] text-[#2C4A7A] font-bold uppercase">Özne (Subject):</span>
        <span class="text-[#142330]">${data.analysis.subject}</span>
      </div>
      <div class="p-2 rounded-xl bg-[#F7F6F2] border border-[#BBD6DC] flex flex-col gap-0.5">
        <span class="font-mono text-[10px] text-[#9E3F2E] font-bold uppercase">Ana Yüklem (Main Verb):</span>
        <span class="text-[#142330]">${data.analysis.mainVerb}</span>
      </div>
      <div class="p-2 rounded-xl bg-[#EAF5F0] border border-[#B5DEC9] flex flex-col gap-0.5">
        <span class="font-mono text-[10px] text-[#1B6B4A] font-bold uppercase">Yan Cümlecik (Clause):</span>
        <span class="text-[#142330]">${data.analysis.clause}</span>
      </div>
      <div class="p-2 rounded-xl bg-[#FDF4E7] border border-[#EDD0A5] flex flex-col gap-0.5">
        <span class="font-mono text-[10px] text-[#945610] font-bold uppercase">Bağlaç (Connector):</span>
        <span class="text-[#142330]">${data.analysis.connectors}</span>
      </div>
    `;
  }

  const trSent = document.getElementById('autopsyTrSentence');
  const examTip = document.getElementById('autopsyExamTip');
  if (trSent) trSent.textContent = `"${data.turkish}"`;
  if (examTip) examTip.textContent = data.analysis.examTip;
}

function speakAutopsySentence() {
  const data = autopsyData[currentAutopsyIdx];
  if (data) speakText(data.sentenceRaw);
}
