/* VoxLearn - çok anlamlı kelimelerin anlam listesi (kartın arkasındaki "Anlamlar" sekmesi).
 * enrich.js'ten SONRA yüklenir; kelimede senses / note yoksa buradakileri ekler (enrich önceliklidir).
 * Alanlar:
 *   senses  [{ p: tür, tr: karşılık, d: Türkçe açıklama, ex: örnek, exTr: çeviri }]
 *   note    Türkçe konuşanlar için kısa kullanım notu (isteğe bağlı)
 * Ekledikten sonra: python3 tools/content.py check
 */
const WORD_SENSES = {
  "bank": {
    senses: [
      { p: "noun", tr: "banka", d: "Para yatırılan, kredi alınan kuruluş.", ex: "I need to go to the bank to open an account.", exTr: "Hesap açmak için bankaya gitmem gerekiyor." },
      { p: "noun", tr: "(nehir, göl) kıyı, kenar", d: "Bir nehrin ya da gölün iki yanındaki yüksekçe toprak şerit.", ex: "We had a picnic on the bank of the river.", exTr: "Nehir kıyısında piknik yaptık." },
      { p: "verb", tr: "(bankaya) yatırmak; güvenmek (bank on)", d: "Parayı bankada tutmak; 'bank on' ise bir şeye güvenip bel bağlamak.", ex: "Don't bank on getting a scholarship.", exTr: "Burs alacağına bel bağlama." }
    ]
  },
  "bar": {
    senses: [
      { p: "noun", tr: "bar, meyhane", d: "İçki içilen yer ya da tezgâh.", ex: "They met at a small bar near the station.", exTr: "İstasyonun yakınındaki küçük bir barda buluştular." },
      { p: "noun", tr: "çubuk, parmaklık; kalıp", d: "Uzun ince metal parça; çikolata ya da sabun gibi dikdörtgen kalıp.", ex: "She ate a bar of chocolate.", exTr: "Bir kalıp çikolata yedi." },
      { p: "verb", tr: "engellemek, yasaklamak", d: "Birinin bir yere girmesini ya da bir şey yapmasını resmen yasaklamak.", ex: "He was barred from entering the stadium.", exTr: "Stadyuma girmesi yasaklandı." }
    ]
  },
  "bill": {
    senses: [
      { p: "noun", tr: "fatura, hesap", d: "Ödenmesi gereken tutarı gösteren belge; restoranda 'hesap'.", ex: "Can we have the bill, please?", exTr: "Hesabı alabilir miyiz, lütfen?" },
      { p: "noun", tr: "yasa tasarısı", d: "Mecliste görüşülüp oylanacak kanun teklifi.", ex: "Parliament passed the new education bill.", exTr: "Meclis yeni eğitim yasa tasarısını kabul etti." },
      { p: "noun", tr: "kâğıt para (ABD)", d: "Amerikan İngilizcesinde banknot; İngiliz İngilizcesinde 'note' denir.", ex: "He paid with a twenty-dollar bill.", exTr: "Yirmi dolarlık bir banknotla ödedi." }
    ],
    note: "Restoranda İngiliz İngilizcesinde 'the bill', Amerikan İngilizcesinde çoğunlukla 'the check' istenir."
  },
  "can": {
    senses: [
      { p: "modal verb", tr: "-ebilmek (yetenek, olasılık)", d: "Bir şeyi yapabilme gücünü ya da olanağını anlatır; ardından fiilin yalın hâli gelir.", ex: "She can speak three languages.", exTr: "Üç dil konuşabiliyor." },
      { p: "modal verb", tr: "-ebilir miyim? (izin)", d: "Gündelik dilde izin istemek ya da vermek için kullanılır.", ex: "Can I open the window?", exTr: "Pencereyi açabilir miyim?" },
      { p: "noun", tr: "teneke kutu, konserve", d: "İçecek ya da yiyecek konan kapalı metal kutu.", ex: "He opened a can of tomatoes.", exTr: "Bir kutu domates konservesi açtı." }
    ],
    note: "'Can' sonrasına 'to' gelmez: I can swim (I can to swim değil). Geçmiş zamanı 'could', diğer zamanlarda 'be able to' kullanılır: I will be able to come."
  },
  "class": {
    senses: [
      { p: "noun", tr: "ders", d: "Belirli bir saatte yapılan ders ya da ders grubu.", ex: "I have a maths class at ten.", exTr: "Saat onda matematik dersim var." },
      { p: "noun", tr: "sınıf (öğrenci grubu)", d: "Birlikte ders gören öğrencilerin tamamı.", ex: "The whole class laughed at his joke.", exTr: "Bütün sınıf onun şakasına güldü." },
      { p: "noun", tr: "sınıf, tabaka (toplum)", d: "Toplumdaki ekonomik ya da sosyal katman.", ex: "The middle class is growing in many countries.", exTr: "Birçok ülkede orta sınıf büyüyor." },
      { p: "noun", tr: "sınıf, kategori; mevki", d: "Benzer özellikteki şeylerin grubu; uçak ya da trende bilet sınıfı.", ex: "They travelled first class.", exTr: "Birinci sınıf seyahat ettiler." }
    ],
    note: "Derslik (oda) için çoğunlukla 'classroom' kullanılır; 'class' daha çok ders ya da öğrenci grubudur."
  },
  "course": {
    senses: [
      { p: "noun", tr: "kurs, ders", d: "Belli bir konuda verilen dersler dizisi.", ex: "She is taking a course in web design.", exTr: "Web tasarımı kursuna gidiyor." },
      { p: "noun", tr: "rota, yön", d: "Bir gemi ya da uçağın izlediği yol.", ex: "The plane changed course because of the storm.", exTr: "Uçak fırtına yüzünden rotasını değiştirdi." },
      { p: "noun", tr: "(yemekte) kap, tabak", d: "Bir yemeğin bölümleri: ana yemek, tatlı vb.", ex: "The main course was grilled fish.", exTr: "Ana yemek ızgara balıktı." },
      { p: "phrase", tr: "of course: elbette", d: "'Tabii ki, elbette' anlamında kalıp.", ex: "Of course you can borrow my bike.", exTr: "Elbette bisikletimi ödünç alabilirsin." }
    ]
  },
  "date": {
    senses: [
      { p: "noun", tr: "tarih", d: "Takvimdeki gün, ay ve yıl.", ex: "What's the date today?", exTr: "Bugün ayın kaçı?" },
      { p: "noun", tr: "randevu, buluşma (romantik)", d: "Hoşlandığın biriyle yapılan buluşma.", ex: "They went on their first date last night.", exTr: "Dün akşam ilk kez buluştular." },
      { p: "noun", tr: "hurma", d: "Hurma ağacının tatlı meyvesi.", ex: "Dates are very sweet.", exTr: "Hurmalar çok tatlıdır." },
      { p: "verb", tr: "biriyle çıkmak; tarihi belirlemek", d: "Biriyle romantik ilişki yaşamak; bir şeyin hangi döneme ait olduğunu saptamak.", ex: "Scientists dated the bones to 3000 BC.", exTr: "Bilim insanları kemiklerin MÖ 3000'e ait olduğunu belirledi." }
    ]
  },
  "fall": {
    senses: [
      { p: "verb", tr: "düşmek", d: "Yukarıdan aşağıya inmek ya da yere yıkılmak.", ex: "Be careful, you might fall.", exTr: "Dikkat et, düşebilirsin." },
      { p: "verb", tr: "azalmak, düşmek (fiyat, sıcaklık)", d: "Miktar ya da seviyenin azalması.", ex: "House prices fell by 5% last year.", exTr: "Konut fiyatları geçen yıl %5 düştü." },
      { p: "noun", tr: "sonbahar (ABD)", d: "Amerikan İngilizcesinde 'autumn' yerine kullanılır.", ex: "We moved to Boston in the fall.", exTr: "Sonbaharda Boston'a taşındık." },
      { p: "phrasal", tr: "fall asleep: uykuya dalmak; fall in love: âşık olmak", d: "Bir duruma geçişi anlatan kalıplar.", ex: "I fell asleep during the film.", exTr: "Film sırasında uyuyakaldım." }
    ],
    note: "Düzensiz fiil: fall – fell – fallen. 'Fall' (düşmek) ile 'feel' (hissetmek – felt) karıştırılmamalı."
  },
  "fan": {
    senses: [
      { p: "noun", tr: "hayran, taraftar", d: "Bir sanatçıyı, takımı ya da şeyi çok seven kişi.", ex: "She is a big fan of jazz.", exTr: "Cazın büyük bir hayranı." },
      { p: "noun", tr: "vantilatör; yelpaze", d: "Hava akımı yaratarak serinleten alet.", ex: "It's hot — can you turn on the fan?", exTr: "Hava sıcak, vantilatörü açar mısın?" }
    ]
  },
  "flat": {
    senses: [
      { p: "noun", tr: "daire (apartman dairesi)", d: "İngiliz İngilizcesinde bir binadaki konut; Amerikan İngilizcesinde 'apartment'.", ex: "They live in a small flat in London.", exTr: "Londra'da küçük bir dairede oturuyorlar." },
      { p: "adjective", tr: "düz, yassı", d: "İnişi çıkışı olmayan, pürüzsüz.", ex: "The Netherlands is a very flat country.", exTr: "Hollanda çok düz bir ülkedir." },
      { p: "adjective", tr: "(lastik) inik; (pil) bitmiş; (içecek) gazı kaçmış", d: "Havası, enerjisi ya da gazı kalmamış.", ex: "We had a flat tyre on the motorway.", exTr: "Otoyolda lastiğimiz patladı." }
    ],
    note: "Türkçedeki 'apartman' bütün bina; tek konut ise İngilizcede 'flat' (UK) ya da 'apartment' (US)."
  },
  "fly": {
    senses: [
      { p: "verb", tr: "uçmak; uçakla gitmek", d: "Havada hareket etmek ya da uçakla yolculuk etmek.", ex: "We're flying to Izmir tomorrow.", exTr: "Yarın uçakla İzmir'e gidiyoruz." },
      { p: "verb", tr: "(zaman) su gibi geçmek", d: "Zamanın çok hızlı geçtiğini anlatır.", ex: "Time flies when you're busy.", exTr: "Meşgulken zaman su gibi akıp geçer." },
      { p: "noun", tr: "sinek", d: "Kanatlı küçük böcek.", ex: "There's a fly in my soup!", exTr: "Çorbamda sinek var!" }
    ],
    note: "Düzensiz fiil: fly – flew – flown."
  },
  "letter": {
    senses: [
      { p: "noun", tr: "mektup", d: "Birine yazılıp gönderilen yazılı mesaj.", ex: "I wrote a letter to my grandmother.", exTr: "Büyükanneme bir mektup yazdım." },
      { p: "noun", tr: "harf", d: "Alfabedeki işaretlerden her biri.", ex: "'Book' has four letters.", exTr: "'Book' kelimesi dört harften oluşur." }
    ]
  },
  "mark": {
    senses: [
      { p: "noun", tr: "not, puan", d: "Sınav ya da ödevde alınan puan (İngiliz İngilizcesi; ABD'de 'grade').", ex: "She got full marks in the exam.", exTr: "Sınavdan tam puan aldı." },
      { p: "noun", tr: "leke, iz; işaret", d: "Bir yüzeyde kalan iz ya da konulan işaret.", ex: "There's a coffee mark on the table.", exTr: "Masada bir kahve lekesi var." },
      { p: "verb", tr: "işaretlemek; (ödev) okumak, not vermek", d: "Bir şeyi işaretle belirtmek; öğretmenin sınavları değerlendirmesi.", ex: "The teacher is marking our essays.", exTr: "Öğretmen kompozisyonlarımızı okuyup notluyor." },
      { p: "verb", tr: "(bir olayı) kutlamak, anmak", d: "Önemli bir günü ya da olayı törenle belirtmek.", ex: "The festival marks the start of spring.", exTr: "Festival baharın başlangıcını kutluyor." }
    ]
  },
  "nut": {
    senses: [
      { p: "noun", tr: "kuruyemiş (fındık, ceviz vb.)", d: "Sert kabuklu yenebilir meyve.", ex: "Almonds and walnuts are healthy nuts.", exTr: "Badem ve ceviz sağlıklı kuruyemişlerdir." },
      { p: "noun", tr: "somun (cıvata)", d: "Cıvataya takılan vida dişli metal parça.", ex: "Tighten the nut with a spanner.", exTr: "Somunu bir anahtarla sık." },
      { p: "noun", tr: "(gündelik) meraklı, hasta; kaçık", d: "Bir şeye aşırı düşkün kişi; şakayla 'deli'.", ex: "He's a football nut.", exTr: "O tam bir futbol hastası." }
    ]
  },
  "park": {
    senses: [
      { p: "noun", tr: "park", d: "Şehirde yeşil, halka açık alan.", ex: "Let's have lunch in the park.", exTr: "Öğle yemeğini parkta yiyelim." },
      { p: "verb", tr: "park etmek", d: "Aracı bir yerde durdurup bırakmak.", ex: "You can't park here.", exTr: "Buraya park edemezsin." }
    ]
  },
  "pen": {
    senses: [
      { p: "noun", tr: "tükenmez kalem, dolma kalem", d: "Mürekkeple yazan kalem; kurşun kalem 'pencil'dir.", ex: "Can I borrow your pen?", exTr: "Kalemini ödünç alabilir miyim?" },
      { p: "noun", tr: "ağıl, kümes", d: "Hayvanların kapatıldığı çitle çevrili küçük alan.", ex: "The sheep are in the pen.", exTr: "Koyunlar ağılda." }
    ]
  },
  "period": {
    senses: [
      { p: "noun", tr: "dönem, süre", d: "Belirli bir zaman aralığı.", ex: "The shop will be closed for a short period.", exTr: "Dükkân kısa bir süre kapalı olacak." },
      { p: "noun", tr: "ders saati", d: "Okulda bir dersin süresi.", ex: "We have English in the third period.", exTr: "Üçüncü derste İngilizcemiz var." },
      { p: "noun", tr: "nokta (ABD)", d: "Amerikan İngilizcesinde cümle sonundaki nokta; İngiliz İngilizcesinde 'full stop'.", ex: "Don't forget the period at the end of the sentence.", exTr: "Cümlenin sonundaki noktayı unutma." },
      { p: "noun", tr: "regl dönemi", d: "Kadınlarda aylık kanama dönemi.", ex: "Some women have pain during their period.", exTr: "Bazı kadınlar regl döneminde ağrı çeker." }
    ]
  },
  "plant": {
    senses: [
      { p: "noun", tr: "bitki", d: "Topraktan biten canlı.", ex: "Don't forget to water the plants.", exTr: "Bitkileri sulamayı unutma." },
      { p: "noun", tr: "fabrika, tesis, santral", d: "Büyük üretim ya da enerji tesisi.", ex: "The car plant employs 3,000 people.", exTr: "Otomobil fabrikasında 3.000 kişi çalışıyor." },
      { p: "verb", tr: "dikmek, ekmek", d: "Toprağa tohum ya da fide koymak.", ex: "We planted tomatoes in the garden.", exTr: "Bahçeye domates diktik." }
    ]
  },
  "pool": {
    senses: [
      { p: "noun", tr: "yüzme havuzu", d: "İçinde yüzülen su dolu yapı.", ex: "The hotel has an outdoor pool.", exTr: "Otelin açık havuzu var." },
      { p: "noun", tr: "(küçük) su birikintisi", d: "Yerde biriken su.", ex: "There were pools of water on the road after the rain.", exTr: "Yağmurdan sonra yolda su birikintileri vardı." },
      { p: "noun", tr: "bilardo (pool)", d: "Deliklere top sokulan bilardo oyunu.", ex: "They played pool after dinner.", exTr: "Yemekten sonra bilardo oynadılar." },
      { p: "noun / verb", tr: "ortak havuz; bir araya toplamak", d: "Paylaşılan kaynak; kaynakları birleştirmek.", ex: "We pooled our money to buy a gift.", exTr: "Hediye almak için paramızı birleştirdik." }
    ]
  },
  "post": {
    senses: [
      { p: "noun", tr: "posta", d: "Mektup ve paketler (İngiliz İngilizcesi; ABD'de 'mail').", ex: "Has the post arrived yet?", exTr: "Posta geldi mi?" },
      { p: "noun / verb", tr: "(internette) gönderi; paylaşmak", d: "Sosyal medyada paylaşılan yazı ya da fotoğraf.", ex: "She posted a photo of her cat.", exTr: "Kedisinin bir fotoğrafını paylaştı." },
      { p: "noun", tr: "görev, kadro", d: "Bir kurumdaki iş pozisyonu.", ex: "He applied for the post of manager.", exTr: "Müdürlük kadrosuna başvurdu." },
      { p: "noun", tr: "direk, kazık", d: "Yere dikilmiş tahta ya da metal sütun.", ex: "The ball hit the post.", exTr: "Top direğe çarptı." }
    ]
  },
  "pound": {
    senses: [
      { p: "noun", tr: "sterlin (£)", d: "İngiltere'nin para birimi.", ex: "The ticket costs twenty pounds.", exTr: "Bilet yirmi sterlin." },
      { p: "noun", tr: "libre (yaklaşık 454 gram)", d: "İngiliz ve Amerikan ağırlık birimi; kısaltması 'lb'.", ex: "I bought two pounds of apples.", exTr: "İki libre (yaklaşık bir kilo) elma aldım." },
      { p: "verb", tr: "sertçe vurmak; (kalp) küt küt atmak", d: "Bir şeye tekrar tekrar güçlü vurmak.", ex: "My heart was pounding before the exam.", exTr: "Sınavdan önce kalbim küt küt atıyordu." }
    ]
  },
  "race": {
    senses: [
      { p: "noun", tr: "yarış", d: "Kimin daha hızlı olduğunu belirleyen yarışma.", ex: "She came first in the 100-metre race.", exTr: "100 metre yarışında birinci oldu." },
      { p: "noun", tr: "ırk", d: "Fiziksel özelliklere göre yapılan insan grubu ayrımı.", ex: "Discrimination based on race is illegal.", exTr: "Irka dayalı ayrımcılık yasa dışıdır." },
      { p: "verb", tr: "yarışmak; koşturmak", d: "Biriyle yarışmak ya da çok hızlı gitmek.", ex: "He raced to the station to catch the train.", exTr: "Treni yakalamak için istasyona koşturdu." }
    ]
  },
  "ring": {
    senses: [
      { p: "noun", tr: "yüzük", d: "Parmağa takılan halka biçimli takı.", ex: "He gave her a diamond ring.", exTr: "Ona pırlanta bir yüzük verdi." },
      { p: "noun", tr: "halka, çember", d: "Daire biçimli şey.", ex: "The children sat in a ring.", exTr: "Çocuklar halka şeklinde oturdu." },
      { p: "verb", tr: "(zil, telefon) çalmak; telefonla aramak", d: "Zil sesi çıkarmak; İngiliz İngilizcesinde birini telefonla aramak.", ex: "I'll ring you tomorrow.", exTr: "Seni yarın ararım." }
    ],
    note: "Düzensiz fiil: ring – rang – rung."
  },
  "rock": {
    senses: [
      { p: "noun", tr: "kaya, taş", d: "Doğadaki sert mineral kütle.", ex: "They climbed the rocks by the sea.", exTr: "Deniz kenarındaki kayalara tırmandılar." },
      { p: "noun", tr: "rock müzik", d: "Elektro gitarlı popüler müzik türü.", ex: "He plays in a rock band.", exTr: "Bir rock grubunda çalıyor." },
      { p: "verb", tr: "sallamak, sallanmak", d: "İleri geri hafifçe hareket ettirmek.", ex: "She rocked the baby to sleep.", exTr: "Bebeği sallayarak uyuttu." }
    ]
  },
  "row": {
    senses: [
      { p: "noun", tr: "sıra, dizi", d: "Yan yana dizili şeyler; 'in a row' art arda demektir.", ex: "We won three games in a row.", exTr: "Art arda üç maç kazandık." },
      { p: "verb", tr: "kürek çekmek", d: "Kayığı küreklerle ilerletmek.", ex: "They rowed across the lake.", exTr: "Kürek çekerek gölün karşı tarafına geçtiler." },
      { p: "noun", tr: "kavga, tartışma (/raʊ/)", d: "İngiliz İngilizcesinde yüksek sesli kavga; okunuşu farklıdır.", ex: "My neighbours had a row last night.", exTr: "Komşularım dün gece kavga etti." }
    ],
    note: "'Sıra' ve 'kürek çekmek' anlamında /rəʊ/, 'kavga' anlamında /raʊ/ okunur."
  },
  "season": {
    senses: [
      { p: "noun", tr: "mevsim", d: "Yılın dört bölümünden biri.", ex: "Winter is the coldest season.", exTr: "Kış en soğuk mevsimdir." },
      { p: "noun", tr: "sezon, dönem", d: "Bir etkinliğin yapıldığı dönem; dizinin bir sezonu.", ex: "The football season starts in August.", exTr: "Futbol sezonu ağustosta başlıyor." },
      { p: "verb", tr: "(yemeğe) tuz, baharat katmak", d: "Yemeği tatlandırmak.", ex: "Season the soup with salt and pepper.", exTr: "Çorbayı tuz ve karabiberle tatlandır." }
    ]
  },
  "second": {
    senses: [
      { p: "ordinal", tr: "ikinci", d: "Sıralamada birinciden sonra gelen.", ex: "This is my second visit to Rome.", exTr: "Bu, Roma'ya ikinci gelişim." },
      { p: "noun", tr: "saniye; an", d: "Dakikanın altmışta biri; kısa bir an.", ex: "Wait a second, I'm coming.", exTr: "Bir saniye bekle, geliyorum." },
      { p: "verb", tr: "(öneriyi) desteklemek", d: "Toplantıda bir öneriye resmen destek vermek.", ex: "I'll second that idea.", exTr: "Bu fikri destekliyorum." }
    ]
  },
  "ship": {
    senses: [
      { p: "noun", tr: "gemi", d: "Denizde yolcu ya da yük taşıyan büyük tekne.", ex: "The ship arrived in the port at dawn.", exTr: "Gemi şafakta limana vardı." },
      { p: "verb", tr: "göndermek, kargolamak", d: "Malları (gemiyle olması gerekmez) bir yere yollamak.", ex: "The order will be shipped tomorrow.", exTr: "Sipariş yarın kargoya verilecek." }
    ]
  },
  "sink": {
    senses: [
      { p: "verb", tr: "batmak, batırmak", d: "Suyun altına inmek.", ex: "The boat sank in the storm.", exTr: "Tekne fırtınada battı." },
      { p: "noun", tr: "lavabo, evye", d: "Mutfak ya da banyoda musluğun altındaki tekne.", ex: "Put the dirty dishes in the sink.", exTr: "Kirli bulaşıkları evyeye koy." }
    ],
    note: "Düzensiz fiil: sink – sank – sunk."
  },
  "square": {
    senses: [
      { p: "noun", tr: "kare", d: "Dört kenarı eşit dörtgen.", ex: "Draw a square on the board.", exTr: "Tahtaya bir kare çiz." },
      { p: "noun", tr: "meydan", d: "Şehirde binalarla çevrili açık alan.", ex: "We met in the main square.", exTr: "Ana meydanda buluştuk." },
      { p: "adjective", tr: "kare (ölçü); karesi", d: "Alan ölçüsü: square metre = metrekare.", ex: "The flat is 80 square metres.", exTr: "Daire 80 metrekare." }
    ]
  },
  "stage": {
    senses: [
      { p: "noun", tr: "aşama, evre", d: "Bir sürecin bölümlerinden biri.", ex: "At this stage, we can't say who will win.", exTr: "Bu aşamada kimin kazanacağını söyleyemeyiz." },
      { p: "noun", tr: "sahne", d: "Tiyatro ya da konserde sanatçıların çıktığı yer.", ex: "The band came on stage at nine.", exTr: "Grup saat dokuzda sahneye çıktı." },
      { p: "verb", tr: "sahnelemek; düzenlemek", d: "Oyun ya da etkinlik düzenlemek.", ex: "The students staged a protest.", exTr: "Öğrenciler bir protesto düzenledi." }
    ]
  },
  "star": {
    senses: [
      { p: "noun", tr: "yıldız (gökyüzü)", d: "Gece gökyüzünde parlayan gök cismi.", ex: "You can see thousands of stars in the desert.", exTr: "Çölde binlerce yıldız görebilirsin." },
      { p: "noun", tr: "ünlü, yıldız", d: "Çok tanınan sanatçı ya da sporcu.", ex: "She became a film star at 20.", exTr: "Yirmi yaşında film yıldızı oldu." },
      { p: "verb", tr: "başrol oynamak", d: "Bir filmde ana karakteri canlandırmak.", ex: "The film stars two famous actors.", exTr: "Filmin başrollerinde iki ünlü oyuncu var." }
    ]
  },
  "suit": {
    senses: [
      { p: "noun", tr: "takım elbise", d: "Aynı kumaştan ceket ve pantolon/etek.", ex: "He wore a dark suit to the interview.", exTr: "Mülakata koyu renk bir takım elbise giydi." },
      { p: "verb", tr: "yakışmak; uygun gelmek", d: "Birine yakışmak ya da işine gelmek.", ex: "Does Friday suit you?", exTr: "Cuma senin için uygun mu?" },
      { p: "noun", tr: "dava (lawsuit)", d: "Mahkemede açılan dava.", ex: "They filed a suit against the company.", exTr: "Şirkete dava açtılar." }
    ]
  },
  "tie": {
    senses: [
      { p: "noun", tr: "kravat", d: "Gömlek yakasına bağlanan aksesuar.", ex: "Do I need to wear a tie?", exTr: "Kravat takmam gerekiyor mu?" },
      { p: "verb", tr: "bağlamak", d: "İp, bağcık vb. ile düğüm atmak.", ex: "Tie your shoelaces.", exTr: "Ayakkabı bağcıklarını bağla." },
      { p: "noun / verb", tr: "beraberlik; berabere kalmak", d: "Sporda eşit skor.", ex: "The match ended in a tie.", exTr: "Maç berabere bitti." },
      { p: "noun", tr: "bağ (ilişki)", d: "Kişi ya da ülkeler arasındaki yakın ilişki.", ex: "The two countries have strong trade ties.", exTr: "İki ülkenin güçlü ticari bağları var." }
    ]
  },
  "tip": {
    senses: [
      { p: "noun", tr: "uç", d: "Bir şeyin sivri ya da ince ucu.", ex: "I burned the tip of my tongue.", exTr: "Dilimin ucunu yaktım." },
      { p: "noun", tr: "ipucu, tavsiye", d: "Pratik, faydalı öneri.", ex: "Here are some tips for learning vocabulary.", exTr: "İşte kelime öğrenmek için bazı ipuçları." },
      { p: "noun / verb", tr: "bahşiş; bahşiş vermek", d: "Garsona, taksiciye vb. verilen ek para.", ex: "We left a tip for the waiter.", exTr: "Garsona bahşiş bıraktık." }
    ]
  },
  "track": {
    senses: [
      { p: "noun", tr: "patika, iz", d: "Toprakta oluşmuş yol ya da ayak izi.", ex: "We followed the animal's tracks in the snow.", exTr: "Hayvanın kardaki izlerini takip ettik." },
      { p: "noun", tr: "(koşu) pist; (tren) ray, peron", d: "Yarış pisti ya da demiryolu hattı.", ex: "The train leaves from track 4.", exTr: "Tren 4. perondan kalkıyor." },
      { p: "noun", tr: "(albümde) parça, şarkı", d: "Bir albümdeki şarkılardan her biri.", ex: "This is my favourite track on the album.", exTr: "Albümde en sevdiğim parça bu." },
      { p: "verb", tr: "izlemek, takip etmek", d: "Bir şeyin hareketini ya da gelişimini izlemek; 'keep track of' kayıt tutmak.", ex: "This app tracks how much you walk.", exTr: "Bu uygulama ne kadar yürüdüğünü takip ediyor." }
    ]
  },
  "wave": {
    senses: [
      { p: "noun", tr: "dalga", d: "Deniz yüzeyinde yükselip alçalan su; mecazen ani artış.", ex: "The waves were too big for swimming.", exTr: "Dalgalar yüzmek için çok büyüktü." },
      { p: "verb", tr: "el sallamak", d: "Selam ya da veda için eli sallamak.", ex: "She waved at me from the bus.", exTr: "Otobüsten bana el salladı." },
      { p: "noun", tr: "dalga (sıcak, salgın vb.)", d: "Kısa sürede gelen yoğun olay: heatwave = sıcak hava dalgası.", ex: "A heatwave hit Europe last summer.", exTr: "Geçen yaz Avrupa'yı bir sıcak hava dalgası vurdu." }
    ]
  },
  "wind": {
    senses: [
      { p: "noun", tr: "rüzgâr (/wɪnd/)", d: "Hareket eden hava.", ex: "The wind blew my hat off.", exTr: "Rüzgâr şapkamı uçurdu." },
      { p: "verb", tr: "(yol, nehir) kıvrılmak (/waɪnd/)", d: "Dolambaçlı biçimde ilerlemek.", ex: "The road winds through the mountains.", exTr: "Yol dağların arasından kıvrılarak geçiyor." },
      { p: "verb", tr: "sarmak; (saat) kurmak (/waɪnd/)", d: "Bir şeyi bir şeyin etrafına dolamak.", ex: "She wound the wool into a ball.", exTr: "Yünü sarıp yumak yaptı." }
    ],
    note: "İsim (rüzgâr) /wɪnd/, fiil (sarmak, kıvrılmak) /waɪnd/ okunur. Fiil düzensizdir: wind – wound – wound."
  },
  "party": {
    senses: [
      { p: "noun", tr: "parti, eğlence", d: "Kutlama ya da eğlence için yapılan toplantı.", ex: "We're having a party on Saturday.", exTr: "Cumartesi parti veriyoruz." },
      { p: "noun", tr: "(siyasi) parti", d: "Siyasi örgüt.", ex: "Which party won the election?", exTr: "Seçimi hangi parti kazandı?" },
      { p: "noun", tr: "grup; (hukuk) taraf", d: "Birlikte hareket eden insanlar; anlaşmanın tarafları.", ex: "Both parties signed the contract.", exTr: "Sözleşmeyi her iki taraf da imzaladı." }
    ]
  },
  "break": {
    senses: [
      { p: "verb", tr: "kırmak, kırılmak; bozulmak", d: "Parçalamak ya da çalışmaz hâle gelmek.", ex: "Be careful not to break the glass.", exTr: "Bardağı kırmamaya dikkat et." },
      { p: "noun", tr: "mola, ara; tatil", d: "Çalışmaya ya da derse verilen ara.", ex: "Let's take a ten-minute break.", exTr: "On dakika mola verelim." },
      { p: "verb", tr: "(kural, söz) çiğnemek", d: "Kurala ya da verilen söze uymamak.", ex: "He never breaks his promises.", exTr: "Sözünden asla dönmez." },
      { p: "verb", tr: "(rekor) kırmak; (haber) duyurmak", d: "Rekoru geçmek ya da kötü bir haberi vermek.", ex: "She broke the world record.", exTr: "Dünya rekorunu kırdı." }
    ],
    note: "Düzensiz fiil: break – broke – broken."
  },
  "change": {
    senses: [
      { p: "verb", tr: "değiştirmek, değişmek", d: "Bir şeyi farklı hâle getirmek.", ex: "The city has changed a lot.", exTr: "Şehir çok değişti." },
      { p: "noun", tr: "değişiklik, değişim", d: "Farklılaşma ya da yenilik.", ex: "We need a change.", exTr: "Bir değişikliğe ihtiyacımız var." },
      { p: "noun", tr: "para üstü; bozuk para", d: "Ödemeden sonra geri verilen para ya da madeni para.", ex: "Keep the change.", exTr: "Üstü kalsın." },
      { p: "verb", tr: "(araç) aktarma yapmak; üstünü değiştirmek", d: "Tren/otobüs değiştirmek ya da kıyafet değiştirmek.", ex: "Change at Kadıköy for the metro.", exTr: "Metro için Kadıköy'de aktarma yap." }
    ]
  },
  "interest": {
    senses: [
      { p: "noun", tr: "ilgi, merak", d: "Bir şeye duyulan ilgi.", ex: "He has a strong interest in history.", exTr: "Tarihe büyük ilgi duyuyor." },
      { p: "noun", tr: "faiz", d: "Borç ya da mevduat için ödenen yüzde.", ex: "The bank charges 5% interest on the loan.", exTr: "Banka krediye %5 faiz uyguluyor." },
      { p: "noun", tr: "çıkar, yarar", d: "Bir kişinin ya da grubun lehine olan şey; 'in the interest of' -in yararına.", ex: "It's in your interest to study hard.", exTr: "Çok çalışmak senin yararına." }
    ],
    note: "'Interested in' (bir şeye ilgi duyan) ile 'interesting' (ilginç) karıştırılmamalı: I'm interested in art, art is interesting."
  },
  "mind": {
    senses: [
      { p: "noun", tr: "zihin, akıl", d: "Düşünme ve hissetme yetisi.", ex: "Reading keeps your mind active.", exTr: "Okumak zihnini canlı tutar." },
      { p: "verb", tr: "sakıncası olmak, aldırmak", d: "Soru ve olumsuz cümlelerde 'rahatsız olmak' anlamında.", ex: "Do you mind if I open the window?", exTr: "Pencereyi açmamın sakıncası var mı?" },
      { p: "verb", tr: "dikkat etmek", d: "Bir tehlikeye karşı uyarırken.", ex: "Mind the step!", exTr: "Basamağa dikkat et!" },
      { p: "phrase", tr: "change your mind: fikrini değiştirmek", d: "Kararından vazgeçmek.", ex: "I've changed my mind; I'll stay.", exTr: "Fikrimi değiştirdim, kalacağım." }
    ],
    note: "'Do you mind...?' sorusuna 'izin veriyorum' demek için 'No, not at all' (Hayır, hiç sakıncası yok) denir."
  },
  "rest": {
    senses: [
      { p: "verb / noun", tr: "dinlenmek; dinlenme", d: "Yorgunluğu gidermek için durmak.", ex: "You should rest for a few days.", exTr: "Birkaç gün dinlenmelisin." },
      { p: "noun", tr: "the rest: geri kalanı", d: "Bir şeyin kalan kısmı ya da diğerleri.", ex: "I'll eat the rest of the cake tomorrow.", exTr: "Pastanın geri kalanını yarın yerim." }
    ]
  },
  "save": {
    senses: [
      { p: "verb", tr: "kurtarmak", d: "Birini ya da bir şeyi tehlikeden korumak.", ex: "The doctor saved his life.", exTr: "Doktor onun hayatını kurtardı." },
      { p: "verb", tr: "(para) biriktirmek; tasarruf etmek", d: "Parayı harcamayıp kenara koymak; zaman/para kazanmak.", ex: "I'm saving for a new laptop.", exTr: "Yeni bir dizüstü bilgisayar için para biriktiriyorum." },
      { p: "verb", tr: "(dosya) kaydetmek", d: "Bilgisayarda bir dosyayı saklamak.", ex: "Don't forget to save your work.", exTr: "Çalışmanı kaydetmeyi unutma." },
      { p: "verb", tr: "(sporda) kurtarış yapmak", d: "Kalecinin golü önlemesi.", ex: "The goalkeeper saved the penalty.", exTr: "Kaleci penaltıyı kurtardı." }
    ]
  },
  "sound": {
    senses: [
      { p: "noun", tr: "ses", d: "Kulakla duyulan her şey.", ex: "I heard a strange sound outside.", exTr: "Dışarıda tuhaf bir ses duydum." },
      { p: "verb", tr: "kulağa ... gelmek, ... gibi görünmek", d: "Duyduğun ya da okuduğun şey hakkında izlenim bildirir; ardından sıfat ya da 'like' gelir.", ex: "That sounds like a great idea.", exTr: "Bu harika bir fikir gibi görünüyor." },
      { p: "adjective", tr: "sağlam, mantıklı, güvenilir", d: "Sağlıklı, kusursuz ya da akla yatkın; 'sound advice' yerinde öğüt demektir.", ex: "She gave me some sound advice.", exTr: "Bana çok yerinde öğütler verdi." }
    ],
    note: "'Safe and sound' kalıbı 'sağ salim' demektir: They arrived home safe and sound."
  },
  "file": {
    senses: [
      { p: "noun", tr: "dosya, klasör", d: "Belgelerin tutulduğu kap ya da bilgisayardaki kayıt.", ex: "Save the file before you close it.", exTr: "Kapatmadan önce dosyayı kaydet." },
      { p: "verb", tr: "(resmî olarak) sunmak, açmak", d: "Şikâyet, dava ya da başvuruyu resmî yoldan yapmak.", ex: "She filed a complaint against the company.", exTr: "Şirket hakkında şikâyette bulundu." },
      { p: "noun", tr: "törpü", d: "Tırnak ya da metal düzeltmek için kullanılan pürüzlü alet.", ex: "She used a nail file.", exTr: "Tırnak törpüsü kullandı." },
      { p: "phrase", tr: "in single file: tek sıra hâlinde", d: "Birbiri ardına dizilerek.", ex: "The children walked in single file.", exTr: "Çocuklar tek sıra hâlinde yürüdü." }
    ]
  },
  "iron": {
    senses: [
      { p: "noun", tr: "demir", d: "Sert, gri metal; kanda da bulunan mineral.", ex: "Spinach is rich in iron.", exTr: "Ispanak demir açısından zengindir." },
      { p: "noun", tr: "ütü", d: "Kıyafetleri düzeltmek için kullanılan ısınan alet.", ex: "Be careful, the iron is hot.", exTr: "Dikkat et, ütü sıcak." },
      { p: "verb", tr: "ütülemek", d: "Kıyafetin kırışıklarını ütüyle gidermek.", ex: "I need to iron my shirt.", exTr: "Gömleğimi ütülemem gerekiyor." }
    ],
    note: "Okunuşu /ˈaɪən/; 'r' sesi neredeyse duyulmaz. 'Iron out' mecazen sorunları gidermek demektir."
  },
  "lead": {
    senses: [
      { p: "verb", tr: "yönetmek, liderlik etmek; önden gitmek (/liːd/)", d: "Bir grubu yönlendirmek ya da yol göstermek.", ex: "She led the team for five years.", exTr: "Takımı beş yıl yönetti." },
      { p: "verb", tr: "lead to: yol açmak, neden olmak", d: "Bir sonuca götürmek.", ex: "Stress can lead to health problems.", exTr: "Stres sağlık sorunlarına yol açabilir." },
      { p: "noun", tr: "önde olma, liderlik", d: "Yarışta ya da maçta önde olma durumu.", ex: "Our team took the lead in the second half.", exTr: "Takımımız ikinci yarıda öne geçti." },
      { p: "noun", tr: "kurşun (metal) (/led/)", d: "Ağır, yumuşak, zehirli metal.", ex: "Old water pipes were often made of lead.", exTr: "Eski su boruları çoğunlukla kurşundan yapılırdı." }
    ],
    note: "Fiil düzensizdir: lead – led – led. Metal anlamındaki 'lead' /led/ okunur, 'led' (fiilin geçmişi) ile aynı sesi verir."
  },
  "mine": {
    senses: [
      { p: "pronoun", tr: "benimki", d: "Bana ait olanı gösterir; ardından isim gelmez.", ex: "Is this bag yours or mine?", exTr: "Bu çanta seninki mi benimki mi?" },
      { p: "noun", tr: "maden ocağı", d: "Kömür, altın vb. çıkarılan yer.", ex: "His grandfather worked in a coal mine.", exTr: "Büyükbabası bir kömür madeninde çalışmış." },
      { p: "noun", tr: "mayın", d: "Toprağa gömülen, basınca patlayan bomba.", ex: "The area is still full of mines.", exTr: "Bölge hâlâ mayınlarla dolu." }
    ],
    note: "'A friend of mine' (bir arkadaşım) kalıbında da 'mine' kullanılır: She is a friend of mine."
  },
  "nail": {
    senses: [
      { p: "noun", tr: "çivi", d: "Tahtaya çekiçle çakılan sivri metal.", ex: "He hit the nail with a hammer.", exTr: "Çiviye çekiçle vurdu." },
      { p: "noun", tr: "tırnak", d: "El ve ayak parmaklarının ucundaki sert tabaka.", ex: "Stop biting your nails!", exTr: "Tırnaklarını yemeyi bırak!" },
      { p: "verb", tr: "çivilemek", d: "Bir şeyi çiviyle tutturmak.", ex: "They nailed the sign to the door.", exTr: "Tabelayı kapıya çivilediler." }
    ],
    note: "'Hit the nail on the head' deyimi 'tam üstüne basmak, tam isabet etmek' demektir."
  },
  "court": {
    senses: [
      { p: "noun", tr: "mahkeme", d: "Davaların görüldüğü yer ya da yargı kurumu.", ex: "The case will go to court next month.", exTr: "Dava gelecek ay mahkemeye gidecek." },
      { p: "noun", tr: "kort, saha", d: "Tenis, basketbol gibi sporların oynandığı alan.", ex: "They play tennis on the court every Sunday.", exTr: "Her pazar kortta tenis oynuyorlar." },
      { p: "noun", tr: "saray, saray halkı", d: "Bir kralın ya da kraliçenin yaşadığı yer ve çevresi.", ex: "The poet lived at the royal court.", exTr: "Şair kraliyet sarayında yaşadı." }
    ]
  },
  "tear": {
    senses: [
      { p: "noun", tr: "gözyaşı (/tɪə/)", d: "Ağlarken gözden akan damla; 'in tears' ağlayarak.", ex: "She was in tears after the film.", exTr: "Filmden sonra gözyaşlarına boğulmuştu." },
      { p: "verb", tr: "yırtmak, yırtılmak (/teə/)", d: "Kâğıt ya da kumaşı çekerek parçalamak.", ex: "Be careful not to tear the page.", exTr: "Sayfayı yırtmamaya dikkat et." },
      { p: "noun", tr: "yırtık (/teə/)", d: "Kumaşta ya da kâğıtta oluşan yarık.", ex: "There's a tear in your jacket.", exTr: "Ceketinde bir yırtık var." }
    ],
    note: "Aynı yazılır, farklı okunur: gözyaşı /tɪə/, yırtmak /teə/. Fiil düzensizdir: tear – tore – torn."
  },
  "novel": {
    senses: [
      { p: "noun", tr: "roman", d: "Uzun kurgusal anlatı kitabı.", ex: "She is reading a novel by Orhan Pamuk.", exTr: "Orhan Pamuk'un bir romanını okuyor." },
      { p: "adjective", tr: "yeni, özgün, alışılmamış", d: "Daha önce görülmemiş, yenilikçi.", ex: "The researchers used a novel approach.", exTr: "Araştırmacılar yeni bir yaklaşım kullandı." }
    ],
    note: "Akademik metinlerde 'novel' çoğunlukla 'yeni, özgün' sıfatıdır; 'roman' sanılmamalı."
  },
  "sole": {
    senses: [
      { p: "adjective", tr: "tek, biricik", d: "Yalnızca bir tane olan.", ex: "She was the sole survivor of the crash.", exTr: "Kazadan sağ kurtulan tek kişi oydu." },
      { p: "noun", tr: "taban (ayak, ayakkabı)", d: "Ayağın ya da ayakkabının alt yüzü.", ex: "The soles of my shoes are worn out.", exTr: "Ayakkabılarımın tabanları aşınmış." },
      { p: "noun", tr: "dil balığı", d: "Yassı bir deniz balığı.", ex: "We ordered grilled sole.", exTr: "Izgara dil balığı sipariş ettik." }
    ]
  },
  "grave": {
    senses: [
      { p: "noun", tr: "mezar", d: "Ölünün gömüldüğü yer.", ex: "They put flowers on his grave.", exTr: "Mezarına çiçek koydular." },
      { p: "adjective", tr: "ciddi, vahim", d: "Çok önemli ve endişe verici.", ex: "The patient is in grave danger.", exTr: "Hasta ciddi tehlike altında." }
    ]
  },
  "scale": {
    senses: [
      { p: "noun", tr: "ölçek, boyut", d: "Bir şeyin büyüklüğü; 'on a large scale' büyük çapta.", ex: "The project was carried out on a large scale.", exTr: "Proje büyük çapta yürütüldü." },
      { p: "noun", tr: "tartı, terazi (scales)", d: "Ağırlık ölçme aleti.", ex: "Put the flour on the kitchen scales.", exTr: "Unu mutfak terazisine koy." },
      { p: "noun", tr: "derecelendirme, cetvel", d: "Bir ölçme sistemi: 1'den 10'a kadar gibi.", ex: "On a scale of 1 to 10, how happy are you?", exTr: "1'den 10'a kadar bir ölçekte ne kadar mutlusun?" },
      { p: "noun", tr: "(balık) pul", d: "Balığın derisini kaplayan ince sert parçalar.", ex: "Remove the scales before cooking the fish.", exTr: "Balığı pişirmeden önce pullarını temizle." }
    ]
  },
  "spell": {
    senses: [
      { p: "verb", tr: "hecelemek, harf harf söylemek", d: "Bir kelimenin harflerini sırayla söylemek ya da yazmak.", ex: "How do you spell your surname?", exTr: "Soyadını nasıl heceliyorsun?" },
      { p: "noun", tr: "büyü", d: "Sihirli söz ya da etki.", ex: "The witch cast a spell on the prince.", exTr: "Cadı prense büyü yaptı." },
      { p: "noun", tr: "kısa dönem, süre", d: "Belirli bir hava ya da durumun sürdüğü dönem.", ex: "We had a cold spell in April.", exTr: "Nisanda kısa bir soğuk hava dönemi yaşadık." }
    ]
  },
  "cell": {
    senses: [
      { p: "noun", tr: "hücre (canlı)", d: "Canlıların en küçük yapı birimi.", ex: "The human body has trillions of cells.", exTr: "İnsan vücudunda trilyonlarca hücre vardır." },
      { p: "noun", tr: "(hapishane) hücre, koğuş", d: "Mahkûmun kaldığı küçük oda.", ex: "The prisoner was taken back to his cell.", exTr: "Mahkûm hücresine geri götürüldü." },
      { p: "noun", tr: "cep telefonu (ABD)", d: "Amerikan İngilizcesinde 'cell phone' ya da kısaca 'cell'.", ex: "Call me on my cell.", exTr: "Beni cep telefonumdan ara." },
      { p: "noun", tr: "pil, hücre (enerji)", d: "Elektrik üreten birim: solar cell = güneş pili.", ex: "Solar cells turn sunlight into electricity.", exTr: "Güneş pilleri güneş ışığını elektriğe dönüştürür." }
    ]
  },
  "trip": {
    senses: [
      { p: "noun", tr: "gezi, yolculuk", d: "Kısa seyahat; 'business trip' iş seyahati.", ex: "We went on a school trip to the museum.", exTr: "Müzeye okul gezisine gittik." },
      { p: "verb", tr: "tökezlemek, takılmak (trip over)", d: "Ayağı bir şeye takılıp sendelemek.", ex: "I tripped over the cable and fell.", exTr: "Kabloya takılıp düştüm." }
    ],
    note: "'Trip' kısa bir gezidir; 'travel' genel olarak seyahat etmek, 'journey' ise A noktasından B noktasına yolculuktur."
  },
  "cover": {
    senses: [
      { p: "verb", tr: "örtmek, kaplamak", d: "Bir şeyin üstünü kapatmak.", ex: "Snow covered the whole city.", exTr: "Kar bütün şehri kapladı." },
      { p: "noun", tr: "kapak; örtü", d: "Kitabın kapağı ya da bir şeyi örten şey.", ex: "Don't judge a book by its cover.", exTr: "Bir kitabı kapağına bakarak yargılama." },
      { p: "verb", tr: "kapsamak, ele almak", d: "Bir konuyu ya da alanı içermek.", ex: "The course covers basic grammar.", exTr: "Kurs temel dilbilgisini kapsıyor." },
      { p: "verb", tr: "(masrafı) karşılamak; haberini yapmak", d: "Parayı yetirmek ya da bir olayı haber olarak izlemek.", ex: "Will $100 cover the cost?", exTr: "100 dolar masrafı karşılar mı?" }
    ]
  },
  "check": {
    senses: [
      { p: "verb", tr: "kontrol etmek", d: "Doğru ya da güvenli olup olmadığına bakmak.", ex: "Check your answers before you hand in the test.", exTr: "Sınavı teslim etmeden önce cevaplarını kontrol et." },
      { p: "noun", tr: "hesap (restoran, ABD)", d: "Amerikan İngilizcesinde 'bill'.", ex: "Could we have the check, please?", exTr: "Hesabı alabilir miyiz, lütfen?" },
      { p: "noun", tr: "çek (ABD yazımı)", d: "Banka çeki; İngiliz İngilizcesinde 'cheque' yazılır.", ex: "He paid by check.", exTr: "Çekle ödedi." },
      { p: "phrasal", tr: "check in / check out: giriş / çıkış yapmak", d: "Otel ya da havaalanında kayıt işlemleri.", ex: "We checked in at the hotel at noon.", exTr: "Öğlen otele giriş yaptık." }
    ]
  },
  "face": {
    senses: [
      { p: "noun", tr: "yüz", d: "Başın ön kısmı.", ex: "She has a friendly face.", exTr: "Sevimli bir yüzü var." },
      { p: "verb", tr: "karşı karşıya olmak, yüzleşmek", d: "Bir sorun ya da zorlukla karşılaşmak.", ex: "The company is facing serious problems.", exTr: "Şirket ciddi sorunlarla karşı karşıya." },
      { p: "verb", tr: "-e bakmak (yön)", d: "Bir şeyin belirli bir yöne dönük olması.", ex: "Our hotel room faced the sea.", exTr: "Otel odamız denize bakıyordu." },
      { p: "phrase", tr: "face to face: yüz yüze", d: "Doğrudan, aynı ortamda.", ex: "We need to talk face to face.", exTr: "Yüz yüze konuşmamız gerekiyor." }
    ]
  },
  "hand": {
    senses: [
      { p: "noun", tr: "el", d: "Kolun ucundaki parmaklı kısım.", ex: "Raise your hand if you know the answer.", exTr: "Cevabı biliyorsan elini kaldır." },
      { p: "verb", tr: "vermek, uzatmak", d: "Bir şeyi elden ele vermek.", ex: "Could you hand me the salt?", exTr: "Tuzu bana uzatır mısın?" },
      { p: "noun", tr: "yardım (give a hand)", d: "'Give someone a hand' birine yardım etmek demektir.", ex: "Can you give me a hand with these boxes?", exTr: "Bu kutular için bana yardım eder misin?" },
      { p: "noun", tr: "(saat) akrep, yelkovan", d: "Saatin ibresi.", ex: "The hour hand is on the three.", exTr: "Akrep üçün üzerinde." }
    ],
    note: "'On the other hand' (öte yandan) karşılaştırma yaparken kullanılan bağlaçtır."
  },
  "head": {
    senses: [
      { p: "noun", tr: "baş, kafa", d: "Vücudun en üst kısmı.", ex: "He hit his head on the door.", exTr: "Kafasını kapıya çarptı." },
      { p: "noun", tr: "başkan, yönetici, müdür", d: "Bir kurumun ya da bölümün başındaki kişi.", ex: "She is the head of the science department.", exTr: "Fen bölümünün başkanı o." },
      { p: "verb", tr: "-e doğru gitmek (head for)", d: "Bir yöne yönelmek.", ex: "Let's head home before it gets dark.", exTr: "Hava kararmadan eve doğru yola çıkalım." },
      { p: "verb", tr: "başını çekmek, yönetmek", d: "Bir grubu ya da kurumu yönetmek.", ex: "The project is headed by a young scientist.", exTr: "Projeyi genç bir bilim insanı yönetiyor." }
    ]
  },
  "land": {
    senses: [
      { p: "noun", tr: "kara", d: "Yeryüzünün denizle kaplı olmayan kısmı.", ex: "After ten days at sea, they saw land.", exTr: "Denizde on günün ardından karayı gördüler." },
      { p: "noun", tr: "arazi, toprak", d: "Sahip olunan ya da tarım yapılan yer.", ex: "The family owns a lot of land.", exTr: "Ailenin çok arazisi var." },
      { p: "verb", tr: "(uçak) inmek", d: "Havadan yere inmek.", ex: "Our plane landed in Ankara at 8 p.m.", exTr: "Uçağımız akşam 8'de Ankara'ya indi." }
    ]
  },
  "leave": {
    senses: [
      { p: "verb", tr: "ayrılmak, çıkmak", d: "Bir yerden gitmek.", ex: "The train leaves at six.", exTr: "Tren altıda kalkıyor." },
      { p: "verb", tr: "bırakmak; unutmak", d: "Bir şeyi bir yerde bırakmak ya da yanına almayı unutmak.", ex: "I left my phone at home.", exTr: "Telefonumu evde unuttum." },
      { p: "verb", tr: "terk etmek; bırakmak (iş, okul)", d: "Bir kişiden ya da kurumdan ayrılmak.", ex: "She left her job last year.", exTr: "Geçen yıl işinden ayrıldı." },
      { p: "noun", tr: "izin (iş)", d: "İşe gitmeden geçirilen resmî süre.", ex: "He is on sick leave this week.", exTr: "Bu hafta hastalık izninde." }
    ],
    note: "Düzensiz fiil: leave – left – left. 'Leave alone' birini rahat bırakmak demektir."
  },
  "left": {
    senses: [
      { p: "adjective / noun", tr: "sol", d: "Sağın karşıtı yön.", ex: "Take the second street on the left.", exTr: "Soldaki ikinci sokağa gir." },
      { p: "adjective", tr: "kalan, artan (be left)", d: "Bir şey kullanıldıktan sonra geriye kalan.", ex: "There's no milk left.", exTr: "Hiç süt kalmamış." },
      { p: "verb", tr: "ayrıldı; bıraktı (leave'in geçmişi)", d: "'Leave' fiilinin geçmiş zaman ve üçüncü hâli.", ex: "He left the room without a word.", exTr: "Tek kelime etmeden odadan çıktı." }
    ]
  },
  "note": {
    senses: [
      { p: "noun", tr: "not", d: "Kısa yazılı mesaj ya da hatırlatma.", ex: "I left a note on the fridge.", exTr: "Buzdolabına bir not bıraktım." },
      { p: "noun", tr: "banknot, kâğıt para", d: "İngiliz İngilizcesinde kâğıt para; ABD'de 'bill'.", ex: "He paid with a twenty-pound note.", exTr: "Yirmi sterlinlik bir banknotla ödedi." },
      { p: "noun", tr: "nota", d: "Müzikte bir ses ya da onun işareti.", ex: "She can sing very high notes.", exTr: "Çok yüksek notalara çıkabiliyor." },
      { p: "verb", tr: "dikkat etmek, belirtmek", d: "Bir şeyi fark edip önemine işaret etmek.", ex: "Please note that the office closes at five.", exTr: "Ofisin beşte kapandığını lütfen dikkate alın." }
    ]
  },
  "place": {
    senses: [
      { p: "noun", tr: "yer", d: "Herhangi bir mekân ya da konum.", ex: "This is a great place for a picnic.", exTr: "Burası piknik için harika bir yer." },
      { p: "noun", tr: "ev (gündelik dil)", d: "Birinin oturduğu yer.", ex: "Let's meet at my place.", exTr: "Bende buluşalım." },
      { p: "noun", tr: "sıra, derece", d: "Yarışmadaki sıralama: first place = birincilik.", ex: "She finished in first place.", exTr: "Birinci oldu." },
      { p: "verb", tr: "koymak, yerleştirmek", d: "Bir şeyi dikkatle bir yere koymak.", ex: "Place the cups on the table.", exTr: "Fincanları masaya koy." }
    ],
    note: "'Take place' (gerçekleşmek, düzenlenmek) çok sık kullanılır: The concert will take place on Friday."
  },
  "power": {
    senses: [
      { p: "noun", tr: "güç, kuvvet", d: "Bir şeyi yapabilme gücü ya da etkisi.", ex: "Money gives people power.", exTr: "Para insanlara güç verir." },
      { p: "noun", tr: "elektrik, enerji", d: "Makineleri çalıştıran enerji; 'power cut' elektrik kesintisi.", ex: "There was a power cut last night.", exTr: "Dün gece elektrik kesintisi oldu." },
      { p: "noun", tr: "iktidar, yönetim", d: "Bir ülkeyi yönetme gücü.", ex: "The party came to power in 2002.", exTr: "Parti 2002'de iktidara geldi." }
    ]
  },
  "press": {
    senses: [
      { p: "verb", tr: "basmak, bastırmak", d: "Bir düğmeye ya da yüzeye bastırmak.", ex: "Press the green button to start.", exTr: "Başlamak için yeşil düğmeye bas." },
      { p: "noun", tr: "basın (the press)", d: "Gazeteler, dergiler ve gazeteciler.", ex: "The minister spoke to the press.", exTr: "Bakan basına açıklama yaptı." },
      { p: "verb", tr: "ısrar etmek, baskı yapmak (press for)", d: "Bir şeyi elde etmek için zorlamak.", ex: "The workers are pressing for higher pay.", exTr: "İşçiler daha yüksek ücret için baskı yapıyor." }
    ]
  },
  "sign": {
    senses: [
      { p: "noun", tr: "işaret, belirti", d: "Bir şeyin varlığını gösteren iz.", ex: "A high temperature is a sign of infection.", exTr: "Yüksek ateş enfeksiyon belirtisidir." },
      { p: "noun", tr: "tabela, levha", d: "Üzerinde bilgi yazan pano.", ex: "The sign says 'No parking'.", exTr: "Tabelada 'Park yapılmaz' yazıyor." },
      { p: "verb", tr: "imzalamak", d: "Belgeye adını yazmak.", ex: "Please sign here.", exTr: "Lütfen buraya imza atın." },
      { p: "noun", tr: "işaret (dili, el hareketi)", d: "Anlam taşıyan el hareketi; 'sign language' işaret dili.", ex: "She is learning sign language.", exTr: "İşaret dili öğreniyor." }
    ],
    note: "'İmza' isim olarak 'signature'dır; 'sign' fiildir: Sign the form. / Your signature is missing."
  },
  "stand": {
    senses: [
      { p: "verb", tr: "ayakta durmak; ayağa kalkmak (stand up)", d: "Ayakları üzerinde dik durmak.", ex: "We had to stand on the bus.", exTr: "Otobüste ayakta durmak zorunda kaldık." },
      { p: "verb", tr: "dayanmak, katlanmak (can't stand)", d: "Olumsuz cümlelerde 'hiç sevmemek, tahammül edememek'.", ex: "I can't stand loud music.", exTr: "Yüksek sesli müziğe dayanamıyorum." },
      { p: "noun", tr: "stant, tezgâh", d: "Fuarda ya da pazarda satış yeri.", ex: "We visited every stand at the book fair.", exTr: "Kitap fuarındaki her standı gezdik." },
      { p: "verb", tr: "(bir şeyi) temsil etmek (stand for)", d: "Bir kısaltmanın açılımı olmak.", ex: "UN stands for United Nations.", exTr: "UN, Birleşmiş Milletler'in kısaltmasıdır." }
    ],
    note: "Düzensiz fiil: stand – stood – stood."
  },
  "stick": {
    senses: [
      { p: "noun", tr: "sopa, değnek, baston", d: "İnce uzun tahta parçası.", ex: "The old man walked with a stick.", exTr: "Yaşlı adam bastonla yürüyordu." },
      { p: "verb", tr: "yapıştırmak, yapışmak", d: "Bir şeyi tutkal vb. ile bir yüzeye tutturmak.", ex: "Stick the stamp on the envelope.", exTr: "Pulu zarfa yapıştır." },
      { p: "verb", tr: "takılıp kalmak", d: "Hareket edemez hâle gelmek; 'be stuck' sıkışmak.", ex: "The door is stuck.", exTr: "Kapı sıkışmış." },
      { p: "phrasal", tr: "stick to: -e bağlı kalmak", d: "Bir plandan ya da kuraldan ayrılmamak.", ex: "Let's stick to the plan.", exTr: "Plana bağlı kalalım." }
    ],
    note: "Düzensiz fiil: stick – stuck – stuck."
  },
  "term": {
    senses: [
      { p: "noun", tr: "terim", d: "Belirli bir alanda kullanılan özel kelime.", ex: "'Photosynthesis' is a scientific term.", exTr: "'Fotosentez' bilimsel bir terimdir." },
      { p: "noun", tr: "dönem (okul, görev)", d: "Okul yılının bölümleri ya da görev süresi.", ex: "The summer term starts in April.", exTr: "Yaz dönemi nisanda başlıyor." },
      { p: "noun", tr: "terms: şartlar, koşullar", d: "Bir anlaşmanın maddeleri.", ex: "Read the terms and conditions carefully.", exTr: "Şartları ve koşulları dikkatle okuyun." },
      { p: "phrase", tr: "in terms of: açısından", d: "Bir şeyi belirli bir yönüyle ele alırken.", ex: "In terms of price, this phone is the best.", exTr: "Fiyat açısından en iyi telefon bu." }
    ],
    note: "'Be on good terms with' birisiyle arası iyi olmak demektir."
  },
  "trade": {
    senses: [
      { p: "noun", tr: "ticaret", d: "Mal ve hizmetlerin alım satımı.", ex: "Trade between the two countries has grown.", exTr: "İki ülke arasındaki ticaret büyüdü." },
      { p: "noun", tr: "zanaat, meslek", d: "El becerisi gerektiren iş: marangozluk, elektrikçilik vb.", ex: "He is a plumber by trade.", exTr: "Mesleği tesisatçılık." },
      { p: "verb", tr: "takas etmek, değiş tokuş yapmak", d: "Bir şeyi başka bir şeyle değiştirmek.", ex: "I traded my old bike for a guitar.", exTr: "Eski bisikletimi bir gitarla takas ettim." }
    ]
  },
  "type": {
    senses: [
      { p: "noun", tr: "tür, tip", d: "Belirli özellikleri paylaşan grup.", ex: "What type of music do you like?", exTr: "Ne tür müzik seversin?" },
      { p: "verb", tr: "(klavyede) yazmak", d: "Bilgisayar ya da daktiloda yazı yazmak.", ex: "She can type very fast.", exTr: "Klavyede çok hızlı yazabiliyor." },
      { p: "phrase", tr: "not my type: tarzım değil", d: "Gündelik dilde 'benim zevkime uygun değil'.", ex: "He's nice, but he's not my type.", exTr: "İyi biri ama benim tarzım değil." }
    ]
  },
  "account": {
    senses: [
      { p: "noun", tr: "(banka, kullanıcı) hesap", d: "Bankada ya da bir sitede açılan hesap.", ex: "I opened a bank account.", exTr: "Bir banka hesabı açtım." },
      { p: "noun", tr: "anlatım, açıklama", d: "Bir olayın sözlü ya da yazılı anlatımı.", ex: "He gave a detailed account of the accident.", exTr: "Kazayı ayrıntılı bir şekilde anlattı." },
      { p: "phrase", tr: "take into account: hesaba katmak", d: "Bir şeyi karar verirken göz önünde bulundurmak.", ex: "We must take the weather into account.", exTr: "Havayı hesaba katmalıyız." },
      { p: "phrasal", tr: "account for: oluşturmak; açıklamak", d: "Bir bütünün belirli bir kısmını oluşturmak ya da bir şeyin nedenini açıklamak.", ex: "Women account for 60% of our students.", exTr: "Öğrencilerimizin %60'ını kadınlar oluşturuyor." }
    ],
    note: "'On account of' resmî dilde 'yüzünden, nedeniyle' demektir: The match was cancelled on account of the rain."
  },
  "balance": {
    senses: [
      { p: "noun", tr: "denge", d: "Düşmeden durabilme ya da iki şey arasındaki eşitlik.", ex: "She lost her balance and fell.", exTr: "Dengesini kaybedip düştü." },
      { p: "noun", tr: "bakiye", d: "Hesapta kalan para miktarı.", ex: "Check your balance before you pay.", exTr: "Ödeme yapmadan önce bakiyeni kontrol et." },
      { p: "verb", tr: "dengelemek", d: "İki şeyi uyumlu hâle getirmek.", ex: "It's hard to balance work and family life.", exTr: "İş ve aile hayatını dengelemek zor." }
    ],
    note: "'Work-life balance' iş ile özel hayat arasındaki dengedir."
  },
  "deal": {
    senses: [
      { p: "noun", tr: "anlaşma", d: "İki taraf arasında varılan uzlaşma.", ex: "They made a deal to share the costs.", exTr: "Masrafları paylaşmak için anlaştılar." },
      { p: "phrasal", tr: "deal with: ilgilenmek, ele almak", d: "Bir sorunu ya da kişiyi çözmek, yönetmek.", ex: "I'll deal with this problem tomorrow.", exTr: "Bu sorunla yarın ilgileneceğim." },
      { p: "phrase", tr: "a great deal (of): çok, büyük miktarda", d: "Sayılamayan isimlerle 'çok' anlamında.", ex: "She spends a great deal of time reading.", exTr: "Okumaya çok zaman ayırıyor." },
      { p: "verb", tr: "(kâğıt) dağıtmak", d: "İskambil kartlarını oyunculara vermek.", ex: "It's your turn to deal.", exTr: "Kartları dağıtma sırası sende." }
    ],
    note: "'Big deal!' alaycı bir şekilde 'Ne olmuş yani!' demektir. Düzensiz fiil: deal – dealt – dealt."
  },
  "due": {
    senses: [
      { p: "adjective", tr: "(belirli zamanda) olması beklenen", d: "Gelmesi, olması ya da teslim edilmesi gereken.", ex: "The train is due at 10:30.", exTr: "Trenin 10.30'da gelmesi bekleniyor." },
      { p: "adjective", tr: "(ödemesi, teslimi) gereken", d: "Son tarihi gelmiş ödeme ya da ödev.", ex: "The essay is due on Friday.", exTr: "Kompozisyonun son teslim günü cuma." },
      { p: "phrase", tr: "due to: -den dolayı, yüzünden", d: "Bir şeyin nedenini belirtir.", ex: "The flight was cancelled due to fog.", exTr: "Uçuş sis nedeniyle iptal edildi." }
    ]
  },
  "even": {
    senses: [
      { p: "adverb", tr: "bile, hatta", d: "Beklenmeyen bir durumu vurgular.", ex: "Even my grandmother uses a smartphone.", exTr: "Büyükannem bile akıllı telefon kullanıyor." },
      { p: "adverb", tr: "(karşılaştırmada) daha da", d: "Karşılaştırma sıfatından önce vurgu yapar.", ex: "Today is even colder than yesterday.", exTr: "Bugün dünden de soğuk." },
      { p: "adjective", tr: "çift (sayı)", d: "İkiye tam bölünen sayı; tek sayı 'odd'.", ex: "2, 4 and 6 are even numbers.", exTr: "2, 4 ve 6 çift sayılardır." },
      { p: "adjective", tr: "düz, eşit, dengeli", d: "Pürüzsüz ya da eşit dağılmış.", ex: "The score is now even.", exTr: "Skor artık eşit." }
    ],
    note: "'Even if' (-se bile) varsayım, 'even though' (-diği hâlde) gerçek durum bildirir."
  },
  "firm": {
    senses: [
      { p: "noun", tr: "firma, şirket", d: "Özellikle hukuk ya da danışmanlık şirketi.", ex: "She works for a law firm.", exTr: "Bir hukuk firmasında çalışıyor." },
      { p: "adjective", tr: "sağlam, sert", d: "Kolay bükülmeyen ya da yerinden oynamayan.", ex: "This mattress is too firm for me.", exTr: "Bu yatak bana fazla sert." },
      { p: "adjective", tr: "kararlı, kesin", d: "Görüşünden ya da kararından dönmeyen.", ex: "Parents need to be firm with children.", exTr: "Anne babalar çocuklara karşı kararlı olmalı." }
    ]
  },
  "just": {
    senses: [
      { p: "adverb", tr: "az önce, henüz", d: "Present perfect ile 'çok kısa süre önce'.", ex: "I've just finished my homework.", exTr: "Ödevimi az önce bitirdim." },
      { p: "adverb", tr: "sadece, yalnızca", d: "'Only' anlamında.", ex: "It's just a small problem.", exTr: "Sadece küçük bir sorun." },
      { p: "adverb", tr: "tam, tamamen", d: "Tam olarak, kesinlikle.", ex: "This dress is just right for you.", exTr: "Bu elbise tam sana göre." },
      { p: "adjective", tr: "adil, hakkaniyetli", d: "Resmî dilde 'fair' anlamında.", ex: "They fought for a just cause.", exTr: "Haklı bir dava uğruna savaştılar." }
    ],
    note: "'Just in case' (ne olur ne olmaz) çok sık kullanılır: Take an umbrella, just in case."
  },
  "patient": {
    senses: [
      { p: "noun", tr: "hasta", d: "Doktorun tedavi ettiği kişi.", ex: "The doctor sees thirty patients a day.", exTr: "Doktor günde otuz hasta muayene ediyor." },
      { p: "adjective", tr: "sabırlı", d: "Beklemeye ya da zorluğa sakin katlanan.", ex: "Be patient, the bus will come soon.", exTr: "Sabırlı ol, otobüs birazdan gelir." }
    ],
    note: "Sabır isim olarak 'patience'tır: You need a lot of patience to teach children."
  },
  "odd": {
    senses: [
      { p: "adjective", tr: "tuhaf, garip", d: "Alışılmadık, beklenmedik.", ex: "It's odd that she hasn't called.", exTr: "Aramamış olması tuhaf." },
      { p: "adjective", tr: "tek (sayı)", d: "İkiye tam bölünmeyen sayı.", ex: "1, 3 and 5 are odd numbers.", exTr: "1, 3 ve 5 tek sayılardır." },
      { p: "adjective", tr: "eşi olmayan, teki kayıp", d: "Bir çiftin yalnız kalmış parçası.", ex: "I always lose odd socks in the wash.", exTr: "Yıkamada hep çorapların teki kayboluyor." },
      { p: "phrase", tr: "the odd one out: farklı olan", d: "Bir gruptaki uymayan öğe.", ex: "Find the odd one out: apple, pear, carrot.", exTr: "Farklı olanı bul: elma, armut, havuç." }
    ]
  },
  "plot": {
    senses: [
      { p: "noun", tr: "olay örgüsü", d: "Bir romanın ya da filmin olaylarının akışı.", ex: "The film has a very simple plot.", exTr: "Filmin çok basit bir olay örgüsü var." },
      { p: "noun / verb", tr: "komplo; komplo kurmak", d: "Gizli ve kötü niyetli plan.", ex: "They were plotting against the king.", exTr: "Krala karşı komplo kuruyorlardı." },
      { p: "noun", tr: "arsa, küçük toprak parçası", d: "Ev yapmak ya da ekim için ayrılmış toprak.", ex: "They bought a plot of land near the sea.", exTr: "Denizin yakınında bir arsa aldılar." },
      { p: "verb", tr: "(grafikte) işaretlemek, çizmek", d: "Verileri bir grafikte göstermek.", ex: "Plot the results on a graph.", exTr: "Sonuçları bir grafikte göster." }
    ]
  },
  "range": {
    senses: [
      { p: "noun", tr: "çeşit, yelpaze", d: "Aynı türden pek çok farklı şey.", ex: "The shop sells a wide range of books.", exTr: "Dükkânda çok çeşitli kitaplar satılıyor." },
      { p: "noun", tr: "aralık", d: "En düşük ile en yüksek değer arasındaki alan.", ex: "The price range is $20 to $50.", exTr: "Fiyat aralığı 20 ile 50 dolar arası." },
      { p: "verb", tr: "(arasında) değişmek", d: "'Range from ... to ...' kalıbıyla iki uç arasında değişmek.", ex: "Prices range from $10 to $100.", exTr: "Fiyatlar 10 ile 100 dolar arasında değişiyor." },
      { p: "noun", tr: "sıradağ; menzil", d: "Dağ sırası ya da bir şeyin ulaşabildiği uzaklık.", ex: "The Taurus range is in southern Turkey.", exTr: "Toros Dağları Türkiye'nin güneyindedir." }
    ]
  },
  "treat": {
    senses: [
      { p: "verb", tr: "davranmak", d: "Birine belirli bir şekilde davranmak.", ex: "She treats everyone with respect.", exTr: "Herkese saygıyla davranır." },
      { p: "verb", tr: "tedavi etmek", d: "Bir hastalığı ya da hastayı iyileştirmeye çalışmak.", ex: "The infection was treated with antibiotics.", exTr: "Enfeksiyon antibiyotiklerle tedavi edildi." },
      { p: "verb / noun", tr: "ısmarlamak; ikram, sürpriz", d: "Birinin masrafını üstlenmek ya da onu özel bir şeyle sevindirmek.", ex: "Put your money away — this is my treat.", exTr: "Paranı cebine koy, bu benden." }
    ]
  },
  "act": {
    senses: [
      { p: "verb", tr: "harekete geçmek; davranmak", d: "Bir sorun karşısında bir şey yapmak ya da belirli bir şekilde davranmak.", ex: "We must act quickly to stop the fire.", exTr: "Yangını durdurmak için hızlı davranmalıyız." },
      { p: "verb", tr: "rol yapmak, oynamak", d: "Film ya da oyunda oynamak; mecazen numara yapmak.", ex: "She has acted in several films.", exTr: "Birkaç filmde oynadı." },
      { p: "noun", tr: "eylem, davranış", d: "Yapılan tek bir iş: an act of kindness = bir iyilik.", ex: "It was an act of great courage.", exTr: "Büyük bir cesaret örneğiydi." },
      { p: "noun", tr: "yasa (Act)", d: "Meclisin çıkardığı kanun.", ex: "The Clean Air Act was passed in 1956.", exTr: "Temiz Hava Yasası 1956'da kabul edildi." }
    ]
  },
  "adopt": {
    senses: [
      { p: "verb", tr: "benimsemek, uygulamaya almak", d: "Bir yöntemi, fikri ya da politikayı kabul edip kullanmaya başlamak.", ex: "The school adopted a new teaching method.", exTr: "Okul yeni bir öğretim yöntemi benimsedi." },
      { p: "verb", tr: "evlat edinmek", d: "Başkasının çocuğunu yasal olarak kendi çocuğu yapmak.", ex: "They adopted a baby girl from China.", exTr: "Çin'den bir kız bebek evlat edindiler." }
    ],
    note: "'Adopt' (benimsemek) ile 'adapt' (uyarlamak, uyum sağlamak) sık karıştırılır."
  },
  "advance": {
    senses: [
      { p: "noun", tr: "ilerleme, gelişme", d: "Bilim ya da teknolojide ileri adım.", ex: "Advances in medicine have helped people live longer.", exTr: "Tıptaki ilerlemeler insanların daha uzun yaşamasına yardımcı oldu." },
      { p: "verb", tr: "ilerlemek", d: "İleriye doğru hareket etmek ya da gelişmek.", ex: "The army advanced towards the city.", exTr: "Ordu şehre doğru ilerledi." },
      { p: "phrase", tr: "in advance: önceden, peşin", d: "Bir şeyden önce.", ex: "Please book your tickets in advance.", exTr: "Lütfen biletlerinizi önceden alın." }
    ]
  },
  "appeal": {
    senses: [
      { p: "noun / verb", tr: "çağrı; çağrıda bulunmak", d: "Yardım ya da destek için halka yapılan çağrı.", ex: "The police appealed for witnesses.", exTr: "Polis görgü tanıklarına çağrıda bulundu." },
      { p: "verb", tr: "cazip gelmek (appeal to)", d: "Birinin ilgisini çekmek, hoşuna gitmek.", ex: "The idea of living abroad doesn't appeal to me.", exTr: "Yurt dışında yaşama fikri bana cazip gelmiyor." },
      { p: "verb / noun", tr: "itiraz etmek, temyize gitmek; itiraz", d: "Bir karara karşı daha üst bir makama başvurmak.", ex: "He plans to appeal against the court's decision.", exTr: "Mahkemenin kararına itiraz etmeyi planlıyor." }
    ]
  },
  "appreciate": {
    senses: [
      { p: "verb", tr: "minnettar olmak", d: "Yapılan bir iyilik için teşekkür etmek.", ex: "I really appreciate your help.", exTr: "Yardımın için gerçekten minnettarım." },
      { p: "verb", tr: "değerini bilmek, takdir etmek", d: "Bir şeyin değerini, güzelliğini anlamak.", ex: "You can't appreciate this music on a phone speaker.", exTr: "Bu müziğin hakkını telefon hoparlöründen veremezsin." },
      { p: "verb", tr: "anlamak, farkında olmak", d: "Bir durumun önemini kavramak.", ex: "I appreciate that this is a difficult time for you.", exTr: "Bunun senin için zor bir dönem olduğunun farkındayım." },
      { p: "verb", tr: "değer kazanmak", d: "Mülk ya da paranın değerinin artması.", ex: "Houses in this area have appreciated by 20%.", exTr: "Bu bölgedeki evlerin değeri %20 arttı." }
    ]
  },
  "approach": {
    senses: [
      { p: "noun", tr: "yaklaşım, yöntem", d: "Bir sorunu ele alma biçimi.", ex: "We need a new approach to this problem.", exTr: "Bu soruna yeni bir yaklaşım gerekiyor." },
      { p: "verb", tr: "yaklaşmak", d: "Bir yere, kişiye ya da zamana yaklaşmak.", ex: "Winter is approaching.", exTr: "Kış yaklaşıyor." },
      { p: "verb", tr: "(bir talep için) birine başvurmak", d: "Bir şey istemek için birine gitmek.", ex: "She approached her manager about a pay rise.", exTr: "Zam için müdürüyle konuştu." }
    ],
    note: "Fiil olarak 'approach' edat almaz: approach the city (approach to the city değil). İsim olarak 'an approach to' denir."
  },
  "assume": {
    senses: [
      { p: "verb", tr: "varsaymak, sanmak", d: "Kanıt olmadan bir şeyin doğru olduğunu düşünmek.", ex: "I assume you've already had lunch.", exTr: "Öğle yemeğini zaten yediğini varsayıyorum." },
      { p: "verb", tr: "(görev, sorumluluk) üstlenmek", d: "Resmî olarak bir görevi almak.", ex: "She assumed the role of team leader.", exTr: "Takım liderliği görevini üstlendi." }
    ]
  },
  "beat": {
    senses: [
      { p: "verb", tr: "yenmek; (rekoru) geçmek", d: "Rakibe karşı kazanmak ya da bir sonucu aşmak.", ex: "Turkey beat Spain 2–1.", exTr: "Türkiye İspanya'yı 2-1 yendi." },
      { p: "verb", tr: "(kalp) atmak; vurmak", d: "Düzenli olarak çarpmak ya da tekrar tekrar vurmak.", ex: "My heart was beating fast.", exTr: "Kalbim hızlı hızlı atıyordu." },
      { p: "verb", tr: "(yumurta vb.) çırpmak", d: "Yemek yaparken karıştırmak.", ex: "Beat the eggs and add the sugar.", exTr: "Yumurtaları çırpın ve şekeri ekleyin." },
      { p: "noun", tr: "ritim, vuruş", d: "Müzikteki düzenli tempo.", ex: "I love the beat of this song.", exTr: "Bu şarkının ritmine bayılıyorum." }
    ],
    note: "Düzensiz fiil: beat – beat – beaten. 'Win' maçı ya da ödülü kazanmak, 'beat' rakibi yenmektir: We won the match. / We beat them."
  },
  "bond": {
    senses: [
      { p: "noun", tr: "bağ (duygusal)", d: "İnsanlar arasındaki güçlü ilişki.", ex: "There is a strong bond between the two sisters.", exTr: "İki kız kardeş arasında güçlü bir bağ var." },
      { p: "noun", tr: "(kimya) bağ", d: "Atomları bir arada tutan kuvvet.", ex: "A chemical bond holds the atoms together.", exTr: "Atomları kimyasal bir bağ bir arada tutar." },
      { p: "noun", tr: "tahvil", d: "Devletin ya da şirketin borçlanma senedi.", ex: "The government issued new bonds.", exTr: "Hükümet yeni tahviller ihraç etti." }
    ]
  },
  "brief": {
    senses: [
      { p: "adjective", tr: "kısa, öz", d: "Kısa süren ya da az sözle anlatılan.", ex: "He gave a brief speech.", exTr: "Kısa bir konuşma yaptı." },
      { p: "verb", tr: "bilgilendirmek, brifing vermek", d: "Birine bir konu hakkında önceden bilgi vermek.", ex: "The minister was briefed on the situation.", exTr: "Bakana durum hakkında bilgi verildi." },
      { p: "phrase", tr: "in brief: kısaca", d: "Özetle.", ex: "In brief, the project was a success.", exTr: "Kısacası proje başarılıydı." }
    ]
  },
  "challenge": {
    senses: [
      { p: "noun", tr: "zorluk, sınav", d: "Çaba ve beceri gerektiren zor iş.", ex: "Learning a new language is a real challenge.", exTr: "Yeni bir dil öğrenmek gerçek bir zorluktur." },
      { p: "verb", tr: "sorgulamak, itiraz etmek", d: "Bir fikrin ya da kararın doğruluğundan şüphe edip karşı çıkmak.", ex: "The study challenges traditional ideas about memory.", exTr: "Çalışma hafızayla ilgili geleneksel fikirleri sorguluyor." },
      { p: "verb", tr: "meydan okumak", d: "Birini yarışmaya ya da mücadeleye davet etmek.", ex: "He challenged me to a game of chess.", exTr: "Beni bir satranç maçına davet ederek meydan okudu." }
    ],
    note: "'Challenging' (zorlayıcı ama ilgi çekici) olumlu bir sıfattır: a challenging job."
  },
  "commit": {
    senses: [
      { p: "verb", tr: "(suç, hata) işlemek", d: "Kötü ya da yasa dışı bir şey yapmak.", ex: "He was accused of committing a crime.", exTr: "Suç işlemekle suçlandı." },
      { p: "verb", tr: "kendini adamak, söz vermek (commit to)", d: "Bir işe ya da kişiye bağlanmak.", ex: "The company is committed to reducing waste.", exTr: "Şirket atığı azaltmaya kararlı." },
      { p: "verb", tr: "(kaynak) ayırmak, tahsis etmek", d: "Para ya da zamanı bir amaca ayırmak.", ex: "The government committed $2 million to the project.", exTr: "Hükümet projeye 2 milyon dolar ayırdı." }
    ],
    note: "'Commit to' sonrasında fiil -ing alır: She is committed to helping others."
  },
  "complex": {
    senses: [
      { p: "adjective", tr: "karmaşık", d: "Pek çok parçadan oluşan, anlaşılması zor.", ex: "The human brain is extremely complex.", exTr: "İnsan beyni son derece karmaşıktır." },
      { p: "noun", tr: "tesis, site, kompleks", d: "Bir arada bulunan binalar: sports complex = spor tesisi.", ex: "They live in a large apartment complex.", exTr: "Büyük bir sitede oturuyorlar." },
      { p: "noun", tr: "(psikoloji) kompleks", d: "Takıntılı bir duygu: inferiority complex = aşağılık kompleksi.", ex: "He has a complex about his height.", exTr: "Boyu konusunda kompleksi var." }
    ]
  },
  "concern": {
    senses: [
      { p: "noun", tr: "endişe, kaygı", d: "Bir şey hakkında duyulan tedirginlik.", ex: "There is growing concern about air pollution.", exTr: "Hava kirliliği konusunda giderek artan bir endişe var." },
      { p: "verb", tr: "ilgilendirmek, ilgili olmak", d: "Birini ya da bir konuyu kapsamak.", ex: "This letter concerns your application.", exTr: "Bu mektup başvurunuzla ilgili." },
      { p: "phrase", tr: "as far as I'm concerned: bence", d: "Kişisel görüş bildirirken.", ex: "As far as I'm concerned, the plan is fine.", exTr: "Bana kalırsa plan gayet iyi." }
    ],
    note: "'Concerned about' endişeli, 'concerned with' ilgili demektir."
  },
  "conduct": {
    senses: [
      { p: "verb", tr: "yürütmek, yapmak (araştırma, anket)", d: "Resmî ya da bilimsel bir işi gerçekleştirmek.", ex: "The researchers conducted a survey of 500 students.", exTr: "Araştırmacılar 500 öğrenciyle bir anket yaptı." },
      { p: "verb", tr: "(orkestra) yönetmek", d: "Müzisyenlere şeflik yapmak.", ex: "He conducted the orchestra for twenty years.", exTr: "Orkestrayı yirmi yıl yönetti." },
      { p: "noun", tr: "davranış, tutum (/ˈkɒndʌkt/)", d: "Özellikle resmî ortamda davranış biçimi.", ex: "The school has strict rules of conduct.", exTr: "Okulun sıkı davranış kuralları var." },
      { p: "verb", tr: "(ısı, elektrik) iletmek", d: "Isı ya da elektriğin bir maddeden geçmesine izin vermek.", ex: "Copper conducts electricity well.", exTr: "Bakır elektriği iyi iletir." }
    ],
    note: "Fiil /kənˈdʌkt/, isim /ˈkɒndʌkt/ okunur: vurgu yer değiştirir."
  },
  "contract": {
    senses: [
      { p: "noun", tr: "sözleşme", d: "İki taraf arasında yazılı, bağlayıcı anlaşma.", ex: "Read the contract carefully before you sign it.", exTr: "İmzalamadan önce sözleşmeyi dikkatle oku." },
      { p: "verb", tr: "büzülmek, daralmak", d: "Boyutu küçülmek; genleşmenin tersi.", ex: "Metals contract when they cool.", exTr: "Metaller soğuyunca büzülür." },
      { p: "verb", tr: "(hastalığa) yakalanmak", d: "Resmî dilde bir hastalık kapmak.", ex: "He contracted malaria while travelling.", exTr: "Seyahat ederken sıtmaya yakalandı." }
    ],
    note: "İsim /ˈkɒntrækt/, fiil çoğunlukla /kənˈtrækt/ okunur."
  },
  "critical": {
    senses: [
      { p: "adjective", tr: "eleştirel; eleştiren", d: "Bir şeyin kusurlarını söyleyen ya da dikkatle değerlendiren.", ex: "Students should develop critical thinking skills.", exTr: "Öğrenciler eleştirel düşünme becerileri geliştirmeli." },
      { p: "adjective", tr: "kritik, çok önemli", d: "Sonucu belirleyecek kadar önemli.", ex: "The next few days are critical.", exTr: "Önümüzdeki birkaç gün kritik." },
      { p: "adjective", tr: "(hasta) ağır, kritik durumda", d: "Ölüm tehlikesi olan.", ex: "The driver is in critical condition.", exTr: "Sürücünün durumu kritik." }
    ]
  },
  "decline": {
    senses: [
      { p: "verb / noun", tr: "azalmak, gerilemek; düşüş", d: "Sayı, kalite ya da güç bakımından düşmek.", ex: "The number of bees is declining.", exTr: "Arıların sayısı azalıyor." },
      { p: "verb", tr: "(teklif, davet) kibarca reddetmek", d: "Bir teklifi nazikçe geri çevirmek.", ex: "She declined the invitation to the party.", exTr: "Parti davetini kibarca geri çevirdi." }
    ]
  },
  "draft": {
    senses: [
      { p: "noun / verb", tr: "taslak; taslağını hazırlamak", d: "Bir yazının ilk, düzeltilmemiş hâli.", ex: "This is only the first draft of my essay.", exTr: "Bu, kompozisyonumun sadece ilk taslağı." },
      { p: "noun", tr: "cereyan (ABD yazımı; UK: draught)", d: "Bir odadan geçen soğuk hava akımı.", ex: "Close the window, there's a draft.", exTr: "Pencereyi kapat, cereyan var." },
      { p: "verb / noun", tr: "askere almak; askerlik çağrısı (ABD)", d: "Zorunlu askerliğe çağırmak.", ex: "He was drafted into the army in 1968.", exTr: "1968'de askere alındı." }
    ]
  },
  "engaged": {
    senses: [
      { p: "adjective", tr: "nişanlı", d: "Evlenmek üzere söz vermiş.", ex: "They got engaged last summer.", exTr: "Geçen yaz nişanlandılar." },
      { p: "adjective", tr: "(engaged in) ile meşgul, ... yapmakta", d: "Bir işin içinde olan.", ex: "She is engaged in research on cancer.", exTr: "Kanser üzerine araştırma yapıyor." },
      { p: "adjective", tr: "(telefon, tuvalet) meşgul (UK)", d: "Hattı ya da yeri dolu olan.", ex: "I tried to call, but the line was engaged.", exTr: "Aramayı denedim ama hat meşguldü." }
    ]
  },
  "fault": {
    senses: [
      { p: "noun", tr: "kabahat, suç", d: "Bir sorundan sorumlu olma; 'It's my fault' benim suçum.", ex: "It's not my fault that we're late.", exTr: "Geç kalmamız benim suçum değil." },
      { p: "noun", tr: "kusur, arıza", d: "Bir makinede ya da kişide bulunan eksiklik.", ex: "There's a fault in the engine.", exTr: "Motorda bir arıza var." },
      { p: "noun", tr: "fay (jeoloji)", d: "Yer kabuğundaki kırık hattı.", ex: "Istanbul lies near a major fault line.", exTr: "İstanbul büyük bir fay hattının yakınında yer alır." }
    ]
  },
  "fortune": {
    senses: [
      { p: "noun", tr: "servet, büyük para", d: "Çok büyük miktarda para.", ex: "That car must have cost a fortune.", exTr: "O araba bir servete mal olmuştur." },
      { p: "noun", tr: "şans, talih", d: "Hayatta iyi ya da kötü olayların payı.", ex: "We had the good fortune to meet a kind guide.", exTr: "Nazik bir rehberle tanışma şansına eriştik." },
      { p: "phrase", tr: "tell someone's fortune: fal bakmak", d: "Birinin geleceğini tahmin etmek.", ex: "A woman offered to tell my fortune.", exTr: "Bir kadın falıma bakmayı teklif etti." }
    ]
  },
  "grant": {
    senses: [
      { p: "noun", tr: "hibe, burs", d: "Devletin ya da bir kurumun karşılıksız verdiği para.", ex: "She received a grant to study abroad.", exTr: "Yurt dışında okumak için burs aldı." },
      { p: "verb", tr: "(resmî olarak) vermek, tanımak", d: "İzin, hak ya da isteği kabul etmek.", ex: "The visa was granted after two weeks.", exTr: "Vize iki hafta sonra verildi." },
      { p: "phrase", tr: "take for granted: kanıksamak, olağan saymak", d: "Bir şeyin değerini bilmemek, hep orada olacağını sanmak.", ex: "We often take clean water for granted.", exTr: "Temiz suyu çoğu zaman kanıksarız." }
    ]
  },
  "handle": {
    senses: [
      { p: "noun", tr: "kulp, kol, sap", d: "Kapı, fincan ya da bavulun tutulan kısmı.", ex: "The handle of the cup is broken.", exTr: "Fincanın kulpu kırık." },
      { p: "verb", tr: "ele almak, başa çıkmak", d: "Bir durumu ya da sorunu yönetmek.", ex: "She handled the situation very well.", exTr: "Durumla çok iyi başa çıktı." },
      { p: "verb", tr: "(elle) tutmak, taşımak", d: "Bir şeye dokunmak ya da onu taşımak; 'handle with care' dikkatle taşıyın.", ex: "Please handle the glasses with care.", exTr: "Lütfen bardakları dikkatle tutun." }
    ]
  },
  "host": {
    senses: [
      { p: "noun / verb", tr: "ev sahibi; ev sahipliği yapmak", d: "Misafir ağırlayan kişi ya da etkinliğe ev sahipliği yapan ülke/şehir.", ex: "Paris hosted the Olympics in 2024.", exTr: "Paris, 2024 Olimpiyatları'na ev sahipliği yaptı." },
      { p: "noun", tr: "(program) sunucu", d: "Televizyon ya da radyo programını sunan kişi.", ex: "He is the host of a popular quiz show.", exTr: "Popüler bir bilgi yarışmasının sunucusu." },
      { p: "phrase", tr: "a host of: pek çok", d: "Çok sayıda.", ex: "The app has a host of useful features.", exTr: "Uygulamanın pek çok faydalı özelliği var." }
    ]
  },
  "maintain": {
    senses: [
      { p: "verb", tr: "sürdürmek, korumak", d: "Bir şeyi aynı düzeyde tutmak.", ex: "It's important to maintain a healthy weight.", exTr: "Sağlıklı bir kiloyu korumak önemlidir." },
      { p: "verb", tr: "bakımını yapmak", d: "Bir şeyi iyi durumda tutmak için onarmak.", ex: "The roads are poorly maintained.", exTr: "Yolların bakımı kötü yapılıyor." },
      { p: "verb", tr: "ileri sürmek, iddia etmek", d: "Başkaları inanmasa da bir şeyin doğru olduğunu söylemek.", ex: "He maintains that he is innocent.", exTr: "Masum olduğunu ileri sürüyor." }
    ],
    note: "İsmi 'maintenance'tır (bakım): car maintenance."
  },
  "minor": {
    senses: [
      { p: "adjective", tr: "küçük, önemsiz", d: "Az önemli, ciddi olmayan; 'major'ın karşıtı.", ex: "She had a minor injury.", exTr: "Hafif bir yaralanması vardı." },
      { p: "noun", tr: "reşit olmayan kişi", d: "Hukuken yetişkin sayılmayan kimse.", ex: "Alcohol cannot be sold to minors.", exTr: "Reşit olmayanlara alkol satılamaz." },
      { p: "noun / verb", tr: "(ABD) yan dal; yan dal yapmak", d: "Üniversitede ana dal dışında alınan ikinci alan.", ex: "She majored in biology and minored in Spanish.", exTr: "Ana dalı biyoloji, yan dalı İspanyolcaydı." }
    ]
  },
  "objective": {
    senses: [
      { p: "noun", tr: "hedef, amaç", d: "Ulaşılmak istenen sonuç.", ex: "The main objective of the course is to improve your writing.", exTr: "Dersin asıl amacı yazma becerini geliştirmek." },
      { p: "adjective", tr: "nesnel, tarafsız", d: "Kişisel duygulardan bağımsız; 'subjective' öznel demektir.", ex: "Try to give an objective opinion.", exTr: "Tarafsız bir görüş bildirmeye çalış." }
    ]
  },
  "operate": {
    senses: [
      { p: "verb", tr: "çalışmak, çalıştırmak", d: "Bir makinenin işlemesi ya da onu kullanmak.", ex: "Do you know how to operate this machine?", exTr: "Bu makineyi nasıl çalıştıracağını biliyor musun?" },
      { p: "verb", tr: "ameliyat etmek (operate on)", d: "Cerrahın hastaya ameliyat yapması.", ex: "The surgeon operated on her knee.", exTr: "Cerrah dizini ameliyat etti." },
      { p: "verb", tr: "faaliyet göstermek", d: "Bir şirketin ya da kurumun çalışması.", ex: "The company operates in 30 countries.", exTr: "Şirket 30 ülkede faaliyet gösteriyor." }
    ]
  },
  "pitch": {
    senses: [
      { p: "noun", tr: "ses perdesi; perde", d: "Bir sesin inceliği ya da kalınlığı; 'perfect pitch' mutlak kulak.", ex: "Her voice has a very high pitch.", exTr: "Sesinin perdesi çok yüksek." },
      { p: "noun", tr: "(futbol, kriket) saha (UK)", d: "Oyun oynanan çim alan.", ex: "The players ran onto the pitch.", exTr: "Oyuncular sahaya koştu." },
      { p: "noun / verb", tr: "sunum, satış konuşması; sunmak", d: "Bir fikri ya da ürünü ikna etmek için anlatmak.", ex: "She pitched her idea to investors.", exTr: "Fikrini yatırımcılara sundu." },
      { p: "verb", tr: "(çadır) kurmak", d: "Çadırı yere sabitlemek.", ex: "We pitched our tent near the lake.", exTr: "Çadırımızı gölün yakınına kurduk." }
    ]
  },
  "principal": {
    senses: [
      { p: "adjective", tr: "başlıca, asıl", d: "En önemli.", ex: "The principal aim of the study is to reduce costs.", exTr: "Çalışmanın asıl amacı maliyetleri düşürmek." },
      { p: "noun", tr: "okul müdürü (ABD)", d: "Bir okulun yöneticisi; UK'de 'head teacher'.", ex: "The principal called my parents.", exTr: "Okul müdürü ailemi aradı." },
      { p: "noun", tr: "anapara", d: "Faiz hariç borcun asıl tutarı.", ex: "You pay interest on the principal.", exTr: "Anaparanın üzerinden faiz ödersin." }
    ],
    note: "'Principal' (başlıca, müdür) ile 'principle' (ilke) aynı okunur ama farklı kelimelerdir."
  },
  "reflect": {
    senses: [
      { p: "verb", tr: "yansıtmak", d: "Işığı, sesi ya da görüntüyü geri göndermek.", ex: "The lake reflected the mountains.", exTr: "Göl dağları yansıtıyordu." },
      { p: "verb", tr: "(mecaz) göstermek, yansıtmak", d: "Bir durumu ya da düşünceyi ortaya koymak.", ex: "His choice of words reflects his education.", exTr: "Kelime seçimi aldığı eğitimi yansıtıyor." },
      { p: "verb", tr: "derin düşünmek (reflect on)", d: "Bir şey hakkında dikkatle düşünmek.", ex: "Take some time to reflect on your mistakes.", exTr: "Hataların üzerine düşünmek için biraz zaman ayır." }
    ]
  },
  "relative": {
    senses: [
      { p: "noun", tr: "akraba", d: "Aileden biri.", ex: "We're visiting relatives in Konya this weekend.", exTr: "Bu hafta sonu Konya'daki akrabalarımızı ziyaret ediyoruz." },
      { p: "adjective", tr: "göreceli, nispi", d: "Başka bir şeye göre ölçülen.", ex: "Happiness is relative.", exTr: "Mutluluk görecelidir." }
    ],
    note: "'Relatively' (nispeten) akademik yazıda çok kullanılır: The task was relatively easy."
  },
  "resolve": {
    senses: [
      { p: "verb", tr: "çözmek, halletmek", d: "Bir sorunu ya da anlaşmazlığı gidermek.", ex: "The two sides resolved the conflict peacefully.", exTr: "İki taraf anlaşmazlığı barışçıl yollarla çözdü." },
      { p: "verb", tr: "karar vermek, azmetmek (resolve to)", d: "Bir şeyi yapmaya kesin karar vermek.", ex: "She resolved to study harder next year.", exTr: "Gelecek yıl daha çok çalışmaya karar verdi." },
      { p: "noun", tr: "kararlılık, azim", d: "Bir şeyi yapma konusundaki güçlü irade.", ex: "The crisis strengthened their resolve.", exTr: "Kriz onların kararlılığını güçlendirdi." }
    ]
  },
  "sentence": {
    senses: [
      { p: "noun", tr: "cümle", d: "Büyük harfle başlayıp noktayla biten söz dizisi.", ex: "Write a sentence using the word 'because'.", exTr: "'Because' kelimesini kullanarak bir cümle yaz." },
      { p: "noun", tr: "(hapis) cezası", d: "Mahkemenin verdiği ceza.", ex: "He is serving a five-year sentence.", exTr: "Beş yıllık cezasını çekiyor." },
      { p: "verb", tr: "mahkûm etmek", d: "Mahkemenin birine ceza vermesi.", ex: "She was sentenced to two years in prison.", exTr: "İki yıl hapis cezasına çarptırıldı." }
    ]
  },
  "settle": {
    senses: [
      { p: "verb", tr: "yerleşmek", d: "Bir yerde kalıcı olarak yaşamaya başlamak.", ex: "His family settled in Germany in the 1970s.", exTr: "Ailesi 1970'lerde Almanya'ya yerleşti." },
      { p: "verb", tr: "(anlaşmazlığı) çözmek", d: "Bir tartışmayı ya da davayı sonuçlandırmak.", ex: "They settled the argument with a coin toss.", exTr: "Tartışmayı yazı tura atarak çözdüler." },
      { p: "verb", tr: "(hesap, borç) ödemek", d: "Ödenmesi gereken parayı vermek.", ex: "Please settle your bill before you leave.", exTr: "Lütfen ayrılmadan önce hesabınızı ödeyin." },
      { p: "phrasal", tr: "settle down: düzen kurmak; sakinleşmek", d: "Evlenip bir yerde düzenli yaşamaya başlamak ya da sakinleşmek.", ex: "He wants to settle down and have children.", exTr: "Bir düzen kurup çocuk sahibi olmak istiyor." }
    ]
  },
  "spot": {
    senses: [
      { p: "noun", tr: "leke, benek; sivilce", d: "Bir yüzeydeki küçük iz ya da ciltteki sivilce.", ex: "A leopard has spots.", exTr: "Leoparın benekleri vardır." },
      { p: "noun", tr: "yer, nokta", d: "Belirli bir yer.", ex: "This is a perfect spot for a photo.", exTr: "Burası fotoğraf için mükemmel bir yer." },
      { p: "verb", tr: "fark etmek, görmek", d: "Bir şeyi ya da birini aniden görmek.", ex: "I spotted my friend in the crowd.", exTr: "Kalabalıkta arkadaşımı fark ettim." },
      { p: "phrase", tr: "on the spot: anında, olay yerinde", d: "Hemen, oracıkta.", ex: "He was offered the job on the spot.", exTr: "İş ona oracıkta teklif edildi." }
    ]
  },
  "suspect": {
    senses: [
      { p: "verb", tr: "şüphelenmek; sanmak", d: "Bir şeyin doğru olduğunu düşünmek (çoğunlukla kötü bir şey).", ex: "I suspect he's not telling the truth.", exTr: "Doğruyu söylemediğinden şüpheleniyorum." },
      { p: "noun", tr: "şüpheli, zanlı (/ˈsʌspekt/)", d: "Suç işlediği düşünülen kişi.", ex: "The police arrested two suspects.", exTr: "Polis iki şüpheliyi tutukladı." }
    ],
    note: "Fiil /səˈspekt/, isim /ˈsʌspekt/ okunur. İsim hâli 'suspicion' (şüphe), sıfat hâli 'suspicious'tır (şüpheli, kuşkulu)."
  },
  "tense": {
    senses: [
      { p: "adjective", tr: "gergin", d: "Endişeli ya da sinirli; kasları kasılmış.", ex: "The atmosphere in the room was tense.", exTr: "Odadaki hava gergindi." },
      { p: "noun", tr: "(dilbilgisi) zaman", d: "Fiilin zamanı: present tense = şimdiki/geniş zaman.", ex: "'Went' is the past tense of 'go'.", exTr: "'Went', 'go' fiilinin geçmiş zaman hâlidir." }
    ]
  },
  "volume": {
    senses: [
      { p: "noun", tr: "ses düzeyi", d: "Ses yüksekliği.", ex: "Could you turn the volume down?", exTr: "Sesi kısabilir misin?" },
      { p: "noun", tr: "hacim; miktar", d: "Bir şeyin kapladığı alan ya da toplam miktar.", ex: "The volume of traffic has increased.", exTr: "Trafik yoğunluğu arttı." },
      { p: "noun", tr: "cilt (kitap)", d: "Bir dizideki kitaplardan biri.", ex: "The encyclopedia has twenty volumes.", exTr: "Ansiklopedi yirmi ciltten oluşuyor." }
    ]
  },
  "capital": {
    senses: [
      { p: "noun", tr: "başkent", d: "Bir ülkenin yönetim merkezi olan şehir.", ex: "Ankara is the capital of Turkey.", exTr: "Ankara, Türkiye'nin başkentidir." },
      { p: "noun", tr: "sermaye", d: "İş kurmak ya da yatırım için kullanılan para.", ex: "They need more capital to expand the business.", exTr: "İşi büyütmek için daha fazla sermayeye ihtiyaçları var." },
      { p: "noun / adjective", tr: "büyük harf", d: "'Capital letter' büyük harf demektir.", ex: "Names start with a capital letter.", exTr: "Özel isimler büyük harfle başlar." },
      { p: "adjective", tr: "capital punishment: idam cezası", d: "Ölüm cezası.", ex: "Many countries have abolished capital punishment.", exTr: "Birçok ülke idam cezasını kaldırdı." }
    ]
  },
  "measure": {
    senses: [
      { p: "verb", tr: "ölçmek", d: "Boyut, miktar ya da derece belirlemek.", ex: "The nurse measured my blood pressure.", exTr: "Hemşire tansiyonumu ölçtü." },
      { p: "noun", tr: "önlem, tedbir", d: "Bir sorunu çözmek için alınan karar; 'take measures' önlem almak.", ex: "The government took measures to reduce unemployment.", exTr: "Hükümet işsizliği azaltmak için önlemler aldı." },
      { p: "noun", tr: "ölçü, ölçüt", d: "Bir şeyi değerlendirmede kullanılan ölçü.", ex: "Exam results are not the only measure of success.", exTr: "Sınav sonuçları başarının tek ölçüsü değildir." }
    ]
  },
  "argument": {
    senses: [
      { p: "noun", tr: "tartışma, ağız kavgası", d: "Öfkeli bir şekilde karşılıklı konuşma.", ex: "They had an argument about money.", exTr: "Para yüzünden tartıştılar." },
      { p: "noun", tr: "argüman, gerekçe", d: "Bir görüşü desteklemek için öne sürülen neden.", ex: "There is a strong argument for lowering taxes.", exTr: "Vergilerin düşürülmesi için güçlü bir gerekçe var." }
    ],
    note: "Akademik yazıda 'argument' kavga değil, savunulan görüş ya da gerekçedir: The writer's main argument is..."
  },
  "cause": {
    senses: [
      { p: "verb", tr: "neden olmak, yol açmak", d: "Bir şeyin olmasına sebep olmak.", ex: "Smoking causes many health problems.", exTr: "Sigara pek çok sağlık sorununa yol açar." },
      { p: "noun", tr: "neden, sebep", d: "Bir olayı ortaya çıkaran şey.", ex: "The cause of the fire is still unknown.", exTr: "Yangının nedeni hâlâ bilinmiyor." },
      { p: "noun", tr: "amaç, dava", d: "İnsanların desteklediği toplumsal amaç: a good cause = hayırlı bir amaç.", ex: "All the money goes to a good cause.", exTr: "Paranın tamamı hayırlı bir amaca gidiyor." }
    ]
  },
  "deliver": {
    senses: [
      { p: "verb", tr: "teslim etmek, götürmek", d: "Mektup, paket ya da malı bir yere ulaştırmak.", ex: "The pizza was delivered in 20 minutes.", exTr: "Pizza 20 dakikada teslim edildi." },
      { p: "verb", tr: "(konuşma, ders) yapmak, vermek", d: "Resmî bir konuşma sunmak.", ex: "The president delivered a speech.", exTr: "Cumhurbaşkanı bir konuşma yaptı." },
      { p: "verb", tr: "(söz) yerine getirmek; (sonuç) sağlamak", d: "Beklenen şeyi gerçekleştirmek.", ex: "The new system failed to deliver the promised results.", exTr: "Yeni sistem vaat edilen sonuçları sağlayamadı." },
      { p: "verb", tr: "doğum yaptırmak", d: "Doktorun ya da ebenin bebeği dünyaya getirmesi.", ex: "The midwife delivered the baby at home.", exTr: "Ebe bebeği evde doğurttu." }
    ]
  },
  "rate": {
    senses: [
      { p: "noun", tr: "oran", d: "Bir şeyin belirli bir zamanda ya da gruptaki sıklığı.", ex: "The unemployment rate fell to 8%.", exTr: "İşsizlik oranı %8'e düştü." },
      { p: "noun", tr: "hız", d: "Bir şeyin olma hızı.", ex: "Children learn at different rates.", exTr: "Çocuklar farklı hızlarda öğrenir." },
      { p: "noun", tr: "ücret, tarife", d: "Bir hizmetin fiyatı: hourly rate = saatlik ücret.", ex: "The hotel offers special rates for students.", exTr: "Otel öğrencilere özel fiyat uyguluyor." },
      { p: "verb", tr: "değerlendirmek, puan vermek", d: "Bir şeyin ne kadar iyi olduğuna karar vermek.", ex: "How would you rate the film?", exTr: "Filme kaç puan verirdin?" }
    ],
    note: "'At any rate' (her neyse, her hâlükârda) gündelik dilde sık kullanılır."
  },
  "realize": {
    senses: [
      { p: "verb", tr: "fark etmek, anlamak", d: "Bir şeyin farkına varmak.", ex: "I didn't realize it was so late.", exTr: "Bu kadar geç olduğunu fark etmemiştim." },
      { p: "verb", tr: "gerçekleştirmek", d: "Bir hayali ya da hedefi gerçeğe dönüştürmek.", ex: "She finally realized her dream of becoming a pilot.", exTr: "Sonunda pilot olma hayalini gerçekleştirdi." }
    ],
    note: "İngiliz İngilizcesinde 'realise' de yazılır. 'Fark etmek' anlamında 'notice' görerek, 'realize' anlayarak fark etmektir."
  },
  "hold": {
    senses: [
      { p: "verb", tr: "tutmak", d: "Bir şeyi elde ya da kollarda tutmak.", ex: "Can you hold my bag for a minute?", exTr: "Bir dakika çantamı tutar mısın?" },
      { p: "verb", tr: "(toplantı, etkinlik) düzenlemek", d: "Resmî bir etkinliği gerçekleştirmek.", ex: "The meeting will be held on Monday.", exTr: "Toplantı pazartesi günü yapılacak." },
      { p: "verb", tr: "almak, kapasitesi olmak", d: "Belirli miktarı içine alabilmek.", ex: "The stadium holds 50,000 people.", exTr: "Stadyum 50.000 kişi alıyor." },
      { p: "phrasal", tr: "hold on: beklemek (telefonda)", d: "Birini kısa bir süre beklemesini istemek.", ex: "Hold on, I'll get a pen.", exTr: "Bekle, bir kalem alayım." }
    ],
    note: "Düzensiz fiil: hold – held – held."
  },
  "sharp": {
    senses: [
      { p: "adjective", tr: "keskin, sivri", d: "Kolayca kesebilen ya da batan.", ex: "Be careful, that knife is sharp.", exTr: "Dikkat et, o bıçak keskin." },
      { p: "adjective", tr: "ani, hızlı (artış, düşüş)", d: "Büyük ve ani değişim.", ex: "There has been a sharp rise in prices.", exTr: "Fiyatlarda ani bir artış oldu." },
      { p: "adverb", tr: "(saat) tam", d: "Belirtilen saatte, dakikası dakikasına.", ex: "The class starts at nine o'clock sharp.", exTr: "Ders saat dokuzda tam başlıyor." },
      { p: "adjective", tr: "zeki, keskin zekâlı", d: "Hızlı anlayan ve fark eden.", ex: "She has a sharp mind.", exTr: "Keskin bir zekâsı var." }
    ]
  },
  "company": {
    senses: [
      { p: "noun", tr: "şirket", d: "Ticari kuruluş.", ex: "He started his own company.", exTr: "Kendi şirketini kurdu." },
      { p: "noun", tr: "arkadaşlık, eşlik", d: "Başkasıyla birlikte olma; 'keep someone company' birine eşlik etmek.", ex: "I enjoy your company.", exTr: "Seninle vakit geçirmekten keyif alıyorum." },
      { p: "noun", tr: "misafir(ler)", d: "'Have company' evde misafir olmak.", ex: "We can't talk now; we have company.", exTr: "Şimdi konuşamayız, misafirimiz var." }
    ]
  },
  "express": {
    senses: [
      { p: "verb", tr: "ifade etmek", d: "Duygu ya da düşünceyi söz veya hareketle göstermek.", ex: "It's hard to express my feelings in English.", exTr: "Duygularımı İngilizce ifade etmek zor." },
      { p: "adjective / noun", tr: "ekspres, hızlı", d: "Hızlı ve az duraklı: express train = ekspres tren.", ex: "Send it by express mail.", exTr: "Bunu ekspres postayla gönder." }
    ],
    note: "İsmi 'expression'dır: hem 'ifade, deyim' hem de 'yüz ifadesi' anlamına gelir."
  },
  "major": {
    senses: [
      { p: "adjective", tr: "büyük, önemli, başlıca", d: "Ciddi ya da çok önemli; 'minor'ın karşıtı.", ex: "Traffic is a major problem in big cities.", exTr: "Trafik büyük şehirlerde ciddi bir sorun." },
      { p: "noun / verb", tr: "(ABD) ana dal; ana dal okumak (major in)", d: "Üniversitede okunan esas bölüm.", ex: "She majors in economics.", exTr: "Ana dalı ekonomi." },
      { p: "noun", tr: "binbaşı", d: "Ordudaki bir rütbe.", ex: "He retired as a major.", exTr: "Binbaşı olarak emekli oldu." }
    ],
    note: "İsmi 'majority'dir (çoğunluk): the majority of students."
  },
  "feature": {
    senses: [
      { p: "noun", tr: "özellik", d: "Bir şeyin önemli ya da dikkat çeken yanı.", ex: "The phone has some useful new features.", exTr: "Telefonun bazı kullanışlı yeni özellikleri var." },
      { p: "verb", tr: "yer vermek; (filmde, programda) yer almak", d: "Bir şeyi öne çıkarmak ya da içinde bulunmak.", ex: "The film features a famous Turkish actor.", exTr: "Filmde ünlü bir Türk oyuncu rol alıyor." },
      { p: "noun", tr: "yüz hatları (features)", d: "Göz, burun, ağız gibi yüz bölümleri.", ex: "She has delicate features.", exTr: "İnce yüz hatları var." },
      { p: "noun", tr: "(gazete, dergi) özel haber, makale", d: "Belirli bir konuya ayrılmış uzun yazı.", ex: "The magazine ran a feature on climate change.", exTr: "Dergi iklim değişikliği üzerine bir dosya haber yayımladı." }
    ]
  },
  "character": {
    senses: [
      { p: "noun", tr: "karakter, kişilik", d: "Bir kişinin ahlaki ve zihinsel özellikleri.", ex: "Honesty is an important part of her character.", exTr: "Dürüstlük kişiliğinin önemli bir parçası." },
      { p: "noun", tr: "(roman, film) karakter", d: "Bir hikâyedeki kişi.", ex: "The main character of the book is a young doctor.", exTr: "Kitabın ana karakteri genç bir doktor." },
      { p: "noun", tr: "harf, karakter", d: "Yazı işareti: 'a 280-character limit' 280 karakter sınırı.", ex: "Your password must have at least eight characters.", exTr: "Şifren en az sekiz karakter içermeli." }
    ]
  },
  "suggest": {
    senses: [
      { p: "verb", tr: "önermek", d: "Bir fikir ya da plan sunmak.", ex: "I suggest we take a taxi.", exTr: "Taksiye binmemizi öneriyorum." },
      { p: "verb", tr: "göstermek, işaret etmek", d: "Kanıtın ya da verinin bir şeyin doğru olabileceğini göstermesi.", ex: "Research suggests that sleep improves memory.", exTr: "Araştırmalar uykunun hafızayı güçlendirdiğini gösteriyor." }
    ],
    note: "'Suggest' sonrasında 'to' ile fiil gelmez: I suggest going (ya da I suggest that we go); 'I suggest to go' yanlıştır."
  },
  "spare": {
    senses: [
      { p: "adjective", tr: "yedek", d: "Gerektiğinde kullanılmak üzere fazladan olan.", ex: "Always carry a spare tyre.", exTr: "Yanında her zaman yedek lastik bulundur." },
      { p: "adjective", tr: "boş (zaman, oda)", d: "Kullanılmayan, serbest: spare time = boş zaman.", ex: "What do you do in your spare time?", exTr: "Boş zamanında ne yaparsın?" },
      { p: "verb", tr: "(zaman, para) ayırmak, vermek", d: "Birine zaman ya da bir şey ayırabilmek.", ex: "Can you spare a few minutes?", exTr: "Birkaç dakika ayırabilir misin?" }
    ]
  },
  "back": {
    senses: [
      { p: "noun", tr: "sırt; arka", d: "Vücudun arka kısmı ya da bir şeyin arka tarafı.", ex: "I have a pain in my back.", exTr: "Sırtımda bir ağrı var." },
      { p: "adverb", tr: "geri", d: "Önceki yere ya da duruma dönüşü anlatır.", ex: "I'll be back in ten minutes.", exTr: "On dakika içinde dönerim." },
      { p: "verb", tr: "desteklemek, arka çıkmak", d: "Bir kişiyi ya da fikri desteklemek.", ex: "Most teachers backed the new plan.", exTr: "Öğretmenlerin çoğu yeni planı destekledi." }
    ]
  },
  "call": {
    senses: [
      { p: "verb", tr: "(telefonla) aramak", d: "Birine telefon etmek.", ex: "I'll call you tonight.", exTr: "Seni bu akşam ararım." },
      { p: "verb", tr: "ad vermek, ... diye çağırmak", d: "Birine ya da bir şeye bir isim vermek.", ex: "We called our dog Max.", exTr: "Köpeğimize Max adını verdik." },
      { p: "verb", tr: "seslenmek, çağırmak", d: "Yüksek sesle birini çağırmak.", ex: "Someone called my name.", exTr: "Biri adımı seslendi." },
      { p: "phrasal", tr: "call off: iptal etmek", d: "Planlanan bir şeyi iptal etmek.", ex: "The match was called off because of the rain.", exTr: "Maç yağmur yüzünden iptal edildi." }
    ]
  },
  "credit": {
    senses: [
      { p: "noun", tr: "kredi, veresiye", d: "Daha sonra ödemek üzere alışveriş yapabilme ya da borç alabilme durumu.", ex: "They bought the car on credit.", exTr: "Arabayı krediyle aldılar." },
      { p: "noun", tr: "övgü, takdir (give credit)", d: "Bir başarı için birine hakkını vermek.", ex: "She deserves all the credit for this success.", exTr: "Bu başarıda bütün övgüyü o hak ediyor." },
      { p: "noun", tr: "(üniversite) kredi", d: "Bir dersin derece için sayılan puan değeri.", ex: "This course is worth six credits.", exTr: "Bu ders altı kredi." }
    ]
  },
  "culture": {
    senses: [
      { p: "noun", tr: "kültür (bir toplumun)", d: "Bir toplumun gelenekleri, inançları ve yaşam biçimi.", ex: "She is interested in Japanese culture.", exTr: "Japon kültürüyle ilgileniyor." },
      { p: "noun", tr: "sanat, kültür hayatı", d: "Müzik, edebiyat, sanat gibi etkinliklerin bütünü.", ex: "Istanbul offers a lot of culture: museums, concerts and theatres.", exTr: "İstanbul pek çok kültür etkinliği sunar: müzeler, konserler, tiyatrolar." },
      { p: "noun", tr: "(kurum) kültür", d: "Bir şirket ya da kurumun ortak değerleri ve çalışma biçimi.", ex: "The company has a friendly work culture.", exTr: "Şirketin samimi bir çalışma kültürü var." }
    ]
  },
  "desert": {
    senses: [
      { p: "noun", tr: "çöl (/ˈdezət/)", d: "Çok az yağış alan, kum ya da taşla kaplı geniş alan.", ex: "Very few plants grow in the desert.", exTr: "Çölde çok az bitki yetişir." },
      { p: "verb", tr: "terk etmek, yüzüstü bırakmak (/dɪˈzɜːt/)", d: "Birini ya da bir yeri, özellikle görev yerini bırakıp gitmek.", ex: "The soldier deserted his post.", exTr: "Asker görev yerini terk etti." }
    ],
    note: "'Desert' (çöl) ile 'dessert' (tatlı) karıştırılmamalı. Tatlıda iki 's' var; 'desert' isim olarak ilk hecede vurgulu okunur."
  },
  "drug": {
    senses: [
      { p: "noun", tr: "ilaç", d: "Tedavide kullanılan madde.", ex: "The new drug can reduce pain.", exTr: "Yeni ilaç ağrıyı azaltabiliyor." },
      { p: "noun", tr: "uyuşturucu", d: "Yasa dışı, bağımlılık yapan madde.", ex: "He was arrested for selling drugs.", exTr: "Uyuşturucu satmaktan tutuklandı." }
    ],
    note: "Gündelik dilde 'ilaç' için daha çok 'medicine' denir; 'drug' tek başına çoğu zaman 'uyuşturucu' anlamına gelebilir."
  },
  "fit": {
    senses: [
      { p: "verb", tr: "(beden) olmak, uymak", d: "Giysinin ya da bir şeyin boyutunun doğru olması.", ex: "These jeans don't fit me anymore.", exTr: "Bu kot pantolon artık bana olmuyor." },
      { p: "adjective", tr: "formda, zinde", d: "Sağlıklı ve güçlü, düzenli spor yapan.", ex: "She runs every day to keep fit.", exTr: "Formda kalmak için her gün koşuyor." },
      { p: "verb", tr: "sığmak; uymak", d: "Bir yere sığmak ya da bir duruma uygun olmak.", ex: "All my clothes fit in one suitcase.", exTr: "Bütün kıyafetlerim bir bavula sığıyor." }
    ]
  },
  "hard": {
    senses: [
      { p: "adjective", tr: "sert, katı", d: "Kolayca bükülmeyen ya da kırılmayan.", ex: "The bed was too hard.", exTr: "Yatak çok sertti." },
      { p: "adjective", tr: "zor", d: "Yapması ya da anlaması güç.", ex: "The exam was really hard.", exTr: "Sınav gerçekten zordu." },
      { p: "adverb", tr: "sıkı, çok (çalışmak)", d: "Büyük çaba göstererek.", ex: "She works very hard.", exTr: "Çok sıkı çalışıyor." }
    ],
    note: "'Hardly' 'hard'ın zarfı değildir; 'neredeyse hiç' demektir: I can hardly hear you (Seni neredeyse hiç duyamıyorum)."
  },
  "jam": {
    senses: [
      { p: "noun", tr: "reçel", d: "Meyve ve şekerle yapılan tatlı.", ex: "I love strawberry jam on toast.", exTr: "Kızarmış ekmeğin üstüne çilek reçeline bayılırım." },
      { p: "noun", tr: "(trafik) sıkışıklık", d: "'Traffic jam' trafik sıkışıklığı demektir.", ex: "We were stuck in a traffic jam for an hour.", exTr: "Bir saat trafik sıkışıklığında kaldık." },
      { p: "verb", tr: "sıkışmak, tıkanmak", d: "Bir mekanizmanın takılıp çalışmaması.", ex: "The printer has jammed again.", exTr: "Yazıcıya yine kâğıt sıkıştı." }
    ]
  },
  "medicine": {
    senses: [
      { p: "noun", tr: "ilaç", d: "Hastalığı tedavi etmek için alınan madde.", ex: "Take this medicine twice a day.", exTr: "Bu ilacı günde iki kez al." },
      { p: "noun", tr: "tıp", d: "Hastalıkları inceleyen ve tedavi eden bilim.", ex: "She wants to study medicine.", exTr: "Tıp okumak istiyor." }
    ]
  },
  "pretty": {
    senses: [
      { p: "adjective", tr: "güzel, hoş, sevimli", d: "Özellikle kadınlar, çocuklar ve küçük şeyler için 'güzel'.", ex: "What a pretty village!", exTr: "Ne kadar şirin bir köy!" },
      { p: "adverb", tr: "oldukça, epey", d: "Gündelik dilde 'quite' anlamında.", ex: "The test was pretty easy.", exTr: "Sınav oldukça kolaydı." }
    ]
  },
  "rather": {
    senses: [
      { p: "phrase", tr: "would rather: -i tercih etmek", d: "'Would rather' ardından fiilin yalın hâli gelir.", ex: "I'd rather walk than take the bus.", exTr: "Otobüse binmektense yürümeyi tercih ederim." },
      { p: "adverb", tr: "oldukça, biraz", d: "Özellikle beklenmedik ya da olumsuz bir durumda 'oldukça'.", ex: "It's rather cold today.", exTr: "Bugün hava oldukça soğuk." },
      { p: "phrase", tr: "rather than: -den ziyade, yerine", d: "İki şeyden birini tercih ederken.", ex: "Let's talk face to face rather than by email.", exTr: "E-postayla değil de yüz yüze konuşalım." }
    ]
  },
  "refuse": {
    senses: [
      { p: "verb", tr: "reddetmek (/rɪˈfjuːz/)", d: "Bir şeyi yapmayı ya da kabul etmeyi istememek; ardından 'to V1' gelir.", ex: "He refused to answer my question.", exTr: "Soruma cevap vermeyi reddetti." },
      { p: "noun", tr: "çöp, atık (/ˈrefjuːs/)", d: "Resmî dilde evsel atık.", ex: "Refuse is collected every Monday.", exTr: "Çöpler her pazartesi toplanır." }
    ],
    note: "Fiil /rɪˈfjuːz/, isim /ˈrefjuːs/ okunur."
  },
  "review": {
    senses: [
      { p: "noun", tr: "eleştiri, değerlendirme (film, kitap)", d: "Bir eser hakkında yazılan değerlendirme yazısı.", ex: "The book got excellent reviews.", exTr: "Kitap mükemmel eleştiriler aldı." },
      { p: "verb / noun", tr: "gözden geçirmek; inceleme", d: "Bir şeyi yeniden incelemek, gerekirse değiştirmek.", ex: "The government will review the law next year.", exTr: "Hükümet yasayı gelecek yıl yeniden gözden geçirecek." },
      { p: "verb", tr: "(ders) tekrar etmek (ABD)", d: "Sınav için konuları yeniden çalışmak; UK'de 'revise'.", ex: "Let's review the last unit before the test.", exTr: "Sınavdan önce son üniteyi tekrar edelim." }
    ]
  },
  "single": {
    senses: [
      { p: "adjective", tr: "bekâr", d: "Evli ya da sevgilisi olmayan.", ex: "Is he married or single?", exTr: "Evli mi, bekâr mı?" },
      { p: "adjective", tr: "tek, bir tane", d: "Yalnızca bir; 'not a single' hiç ... yok.", ex: "There wasn't a single cloud in the sky.", exTr: "Gökyüzünde tek bir bulut bile yoktu." },
      { p: "adjective / noun", tr: "tek kişilik; gidiş bileti (UK)", d: "Tek kişilik oda/yatak ya da yalnız gidiş bileti.", ex: "A single to Manchester, please.", exTr: "Manchester'a tek gidiş bir bilet, lütfen." }
    ]
  },
  "while": {
    senses: [
      { p: "conjunction", tr: "-iken, -diği sırada", d: "İki olayın aynı anda olduğunu gösterir.", ex: "I listen to music while I study.", exTr: "Ders çalışırken müzik dinlerim." },
      { p: "conjunction", tr: "-e karşın, oysa", d: "İki durum arasındaki karşıtlığı gösterir (akademik dilde sık).", ex: "While some students prefer online classes, others find them difficult.", exTr: "Bazı öğrenciler çevrim içi dersleri tercih ederken, diğerleri bunları zor buluyor." },
      { p: "noun", tr: "bir süre (a while)", d: "Belirsiz, kısa ya da orta uzunlukta zaman.", ex: "I haven't seen him for a while.", exTr: "Onu bir süredir görmedim." }
    ]
  },
  "view": {
    senses: [
      { p: "noun", tr: "manzara", d: "Bir yerden görülen görüntü.", ex: "Our room had a beautiful view of the sea.", exTr: "Odamızın harika bir deniz manzarası vardı." },
      { p: "noun", tr: "görüş, fikir", d: "Bir konudaki düşünce; 'in my view' bence.", ex: "In my view, the plan is too expensive.", exTr: "Bence plan fazla pahalı." },
      { p: "verb", tr: "görmek, değerlendirmek (view as)", d: "Bir şeyi belirli bir şekilde düşünmek ya da izlemek.", ex: "Many people view education as an investment.", exTr: "Birçok kişi eğitimi bir yatırım olarak görüyor." }
    ]
  },
  "project": {
    senses: [
      { p: "noun", tr: "proje, ödev", d: "Planlı bir çalışma ya da okul ödevi (/ˈprɒdʒekt/).", ex: "We're doing a project on climate change.", exTr: "İklim değişikliği üzerine bir proje yapıyoruz." },
      { p: "verb", tr: "tahmin etmek, öngörmek (/prəˈdʒekt/)", d: "Gelecekteki bir sayıyı ya da durumu hesaplamak.", ex: "Sales are projected to rise by 10%.", exTr: "Satışların %10 artması öngörülüyor." },
      { p: "verb", tr: "(ekrana) yansıtmak", d: "Görüntüyü bir yüzeye yansıtmak.", ex: "The teacher projected the slides onto the wall.", exTr: "Öğretmen slaytları duvara yansıttı." }
    ],
    note: "İsim /ˈprɒdʒekt/, fiil /prəˈdʒekt/ okunur."
  },
  "process": {
    senses: [
      { p: "noun", tr: "süreç", d: "Bir sonuca ulaşmak için izlenen adımlar.", ex: "Learning a language is a long process.", exTr: "Bir dil öğrenmek uzun bir süreçtir." },
      { p: "verb", tr: "işlemek, işleme koymak", d: "Bilgi, belge ya da hammaddeyi işlemek.", ex: "Your application will be processed within two weeks.", exTr: "Başvurunuz iki hafta içinde işleme alınacak." },
      { p: "phrase", tr: "in the process of: ... yapmakta, sürecinde", d: "Bir işin ortasında olmak.", ex: "We are in the process of moving house.", exTr: "Şu an taşınma sürecindeyiz." }
    ]
  },
  "schedule": {
    senses: [
      { p: "noun", tr: "program, takvim", d: "Yapılacak işlerin zaman planı; 'on schedule' zamanında.", ex: "The project is on schedule.", exTr: "Proje planlandığı gibi ilerliyor." },
      { p: "noun", tr: "tarife (ABD)", d: "Otobüs ya da trenlerin kalkış saatleri; UK'de 'timetable'.", ex: "Check the bus schedule online.", exTr: "Otobüs tarifesine internetten bak." },
      { p: "verb", tr: "planlamak, (bir tarihe) koymak", d: "Bir etkinliği belirli bir zamana yerleştirmek.", ex: "The meeting is scheduled for Monday.", exTr: "Toplantı pazartesiye planlandı." }
    ]
  },
  "stress": {
    senses: [
      { p: "noun", tr: "stres, gerginlik", d: "Baskı ve endişeden kaynaklanan zihinsel gerilim.", ex: "Exams cause a lot of stress.", exTr: "Sınavlar büyük stres yaratır." },
      { p: "verb", tr: "vurgulamak", d: "Bir şeyin önemini özellikle belirtmek.", ex: "The teacher stressed the importance of reading.", exTr: "Öğretmen okumanın önemini vurguladı." },
      { p: "noun", tr: "(telaffuz) vurgu", d: "Bir hecenin daha güçlü söylenmesi.", ex: "In 'photograph', the stress is on the first syllable.", exTr: "'Photograph' kelimesinde vurgu ilk hecededir." }
    ]
  },
  "arm": {
    senses: [
      { p: "noun", tr: "kol", d: "Omuzdan ele kadar olan uzuv.", ex: "She broke her arm skiing.", exTr: "Kayak yaparken kolunu kırdı." },
      { p: "noun", tr: "arms: silahlar", d: "Çoğul 'arms' silah anlamına gelir: the arms trade = silah ticareti.", ex: "The country increased its spending on arms.", exTr: "Ülke silah harcamalarını artırdı." },
      { p: "verb", tr: "silahlandırmak; donatmak", d: "Silah vermek ya da gerekli araçla donatmak.", ex: "She went to the interview armed with good ideas.", exTr: "Mülakata iyi fikirlerle donanmış olarak gitti." }
    ]
  },
  "appear": {
    senses: [
      { p: "verb", tr: "görünmek, ... gibi görünmek", d: "Bir izlenim vermek; 'seem' anlamında.", ex: "He appears to be tired.", exTr: "Yorgun görünüyor." },
      { p: "verb", tr: "ortaya çıkmak, belirmek", d: "Aniden görünür hâle gelmek.", ex: "A cat suddenly appeared in the garden.", exTr: "Bahçede aniden bir kedi belirdi." },
      { p: "verb", tr: "(filmde, televizyonda) yer almak", d: "Bir yayında ya da etkinlikte görünmek.", ex: "She has appeared in several TV series.", exTr: "Birkaç televizyon dizisinde rol aldı." }
    ]
  },
  "bit": {
    senses: [
      { p: "phrase", tr: "a bit: biraz", d: "Gündelik dilde 'a little' anlamında.", ex: "I'm a bit tired today.", exTr: "Bugün biraz yorgunum." },
      { p: "noun", tr: "parça, kısım", d: "Bir şeyin küçük parçası.", ex: "There were bits of paper all over the floor.", exTr: "Yerin her yanında kâğıt parçaları vardı." },
      { p: "verb", tr: "ısırdı (bite'ın geçmişi)", d: "'Bite' fiilinin geçmiş zaman hâli.", ex: "The dog bit my hand.", exTr: "Köpek elimi ısırdı." },
      { p: "noun", tr: "bit (bilgisayar)", d: "Bilgisayardaki en küçük bilgi birimi.", ex: "A byte is made up of eight bits.", exTr: "Bir bayt sekiz bitten oluşur." }
    ]
  },
  "chip": {
    senses: [
      { p: "noun", tr: "patates kızartması (UK) / cips (ABD)", d: "UK'de 'chips' patates kızartması, ABD'de cipstir; UK'de cips 'crisps'.", ex: "We had fish and chips for lunch.", exTr: "Öğle yemeğinde balık ve patates kızartması yedik." },
      { p: "noun", tr: "(mikro)çip", d: "Bilgisayarda kullanılan küçük elektronik devre.", ex: "Modern phones contain powerful chips.", exTr: "Modern telefonlarda güçlü çipler bulunur." },
      { p: "noun / verb", tr: "küçük parça, kırık; kenarını kırmak", d: "Bir şeyden kopan küçük parça.", ex: "This cup has a chip on the edge.", exTr: "Bu fincanın kenarında bir kırık var." }
    ]
  },
  "cross": {
    senses: [
      { p: "verb", tr: "karşıya geçmek", d: "Bir yolun ya da nehrin öbür tarafına geçmek.", ex: "Look both ways before you cross the road.", exTr: "Karşıya geçmeden önce iki tarafa da bak." },
      { p: "noun", tr: "çarpı (×); haç", d: "Çarpı işareti ya da haç.", ex: "Put a cross next to the wrong answers.", exTr: "Yanlış cevapların yanına çarpı koy." },
      { p: "adjective", tr: "kızgın, dargın (UK)", d: "Gündelik İngiliz İngilizcesinde 'angry'.", ex: "Mum was cross with me for being late.", exTr: "Annem geç kaldığım için bana kızgındı." },
      { p: "phrasal", tr: "cross out: üstünü çizmek", d: "Yazılı bir şeyi çizgiyle iptal etmek.", ex: "Cross out the words you don't need.", exTr: "Gerekmeyen kelimelerin üstünü çiz." }
    ]
  },
  "officer": {
    senses: [
      { p: "noun", tr: "subay", d: "Orduda rütbeli asker.", ex: "He is an officer in the navy.", exTr: "Donanmada subay." },
      { p: "noun", tr: "polis memuru", d: "'Police officer' polis demektir.", ex: "A police officer asked for my ID.", exTr: "Bir polis memuru kimliğimi istedi." },
      { p: "noun", tr: "görevli, yetkili", d: "Bir kurumda belirli bir görevi olan kişi.", ex: "Speak to the press officer.", exTr: "Basın sözcüsüyle görüşün." }
    ]
  },
  "shower": {
    senses: [
      { p: "noun / verb", tr: "duş; duş almak", d: "Yukarıdan su akan yıkanma düzeneği ya da duş alma.", ex: "I take a shower every morning.", exTr: "Her sabah duş alırım." },
      { p: "noun", tr: "sağanak (kısa yağmur)", d: "Kısa süren yağmur.", ex: "There will be showers in the afternoon.", exTr: "Öğleden sonra sağanak yağış bekleniyor." }
    ]
  },
  "attack": {
    senses: [
      { p: "noun / verb", tr: "saldırı; saldırmak", d: "Birine ya da bir yere zarar vermek için yapılan hamle.", ex: "The village was attacked at night.", exTr: "Köye gece saldırıldı." },
      { p: "noun", tr: "kriz, nöbet", d: "Ani hastalık durumu: heart attack = kalp krizi.", ex: "He had a heart attack last year.", exTr: "Geçen yıl kalp krizi geçirdi." },
      { p: "verb", tr: "eleştirmek, karşı çıkmak", d: "Bir fikri ya da kişiyi sert biçimde eleştirmek.", ex: "The newspaper attacked the government's plan.", exTr: "Gazete hükümetin planını sert bir dille eleştirdi." }
    ]
  },
  "award": {
    senses: [
      { p: "noun", tr: "ödül", d: "Başarı için verilen ödül.", ex: "The film won three awards.", exTr: "Film üç ödül kazandı." },
      { p: "verb", tr: "(ödül, burs, tazminat) vermek", d: "Resmî olarak bir şey vermek.", ex: "She was awarded a scholarship.", exTr: "Ona burs verildi." }
    ],
    note: "'Award' (ödül) ile 'reward' (karşılık, mükâfat) farklıdır: a reward for finding the lost dog."
  },
  "aim": {
    senses: [
      { p: "noun / verb", tr: "amaç; amaçlamak (aim to V1)", d: "Ulaşılmak istenen hedef.", ex: "The aim of this course is to improve your writing.", exTr: "Bu dersin amacı yazma becerini geliştirmek." },
      { p: "verb", tr: "nişan almak", d: "Bir silahı ya da topu bir hedefe yöneltmek.", ex: "He aimed at the target and fired.", exTr: "Hedefe nişan alıp ateş etti." },
      { p: "verb", tr: "(be aimed at) -e yönelik olmak", d: "Belirli bir kitleye hitap etmek.", ex: "The book is aimed at young readers.", exTr: "Kitap genç okurlara yönelik." }
    ]
  },
  "alarm": {
    senses: [
      { p: "noun", tr: "alarm; çalar saat", d: "Tehlikeyi bildiren ses ya da insanı uyandıran saat.", ex: "I set my alarm for six o'clock.", exTr: "Alarmımı saat altıya kurdum." },
      { p: "noun", tr: "endişe, telaş", d: "Ani korku ve kaygı.", ex: "There is no cause for alarm.", exTr: "Telaşlanmaya gerek yok." },
      { p: "verb", tr: "endişelendirmek, telaşlandırmak", d: "Birinde korku ve kaygı uyandırmak.", ex: "The news alarmed many parents.", exTr: "Haber pek çok ebeveyni endişelendirdi." }
    ]
  },
  "ban": {
    senses: [
      { p: "verb", tr: "yasaklamak", d: "Resmî olarak bir şeyi yasaklamak.", ex: "Smoking is banned in restaurants.", exTr: "Restoranlarda sigara içmek yasak." },
      { p: "noun", tr: "yasak", d: "Bir şeyin resmî yasağı.", ex: "There is a ban on plastic bags.", exTr: "Plastik poşetlere yasak getirildi." }
    ]
  },
  "block": {
    senses: [
      { p: "noun", tr: "blok, kütle", d: "Büyük, katı, köşeli parça.", ex: "The wall is made of concrete blocks.", exTr: "Duvar beton bloklardan yapılmış." },
      { p: "noun", tr: "(bina) blok; sokak arası (ABD)", d: "Büyük bina ya da dört sokakla çevrili alan.", ex: "The bank is two blocks from here.", exTr: "Banka buradan iki sokak ötede." },
      { p: "verb", tr: "engellemek, kapatmak", d: "Bir yolu ya da hareketi tıkamak.", ex: "A fallen tree blocked the road.", exTr: "Devrilen bir ağaç yolu kapattı." }
    ]
  },
  "bother": {
    senses: [
      { p: "verb", tr: "rahatsız etmek", d: "Birini tedirgin etmek ya da meşgul etmek.", ex: "Sorry to bother you, but can I ask a question?", exTr: "Rahatsız ettiğim için kusura bakma ama bir soru sorabilir miyim?" },
      { p: "verb", tr: "zahmet etmek (not bother)", d: "Olumsuz cümlelerde bir şeyi yapmaya uğraşmamak.", ex: "Don't bother cooking; we'll order pizza.", exTr: "Yemek yapmaya uğraşma, pizza söyleriz." },
      { p: "verb", tr: "dert etmek, kafaya takmak", d: "Bir şeyin birini üzmesi ya da endişelendirmesi.", ex: "It doesn't bother me if you're late.", exTr: "Geç kalman beni rahatsız etmez." }
    ]
  },
  "cap": {
    senses: [
      { p: "noun", tr: "şapka, kep", d: "Siperli yumuşak şapka.", ex: "He always wears a baseball cap.", exTr: "Her zaman beyzbol şapkası takar." },
      { p: "noun", tr: "kapak", d: "Şişe ya da kalem kapağı.", ex: "Put the cap back on the pen.", exTr: "Kalemin kapağını geri tak." },
      { p: "noun / verb", tr: "üst sınır; sınırlamak", d: "Bir miktarın aşılamayacak sınırı.", ex: "The government capped rent increases at 25%.", exTr: "Hükümet kira artışlarına %25 sınır getirdi." }
    ]
  },
  "chief": {
    senses: [
      { p: "adjective", tr: "başlıca, en önemli", d: "Ana, temel.", ex: "Cost is our chief concern.", exTr: "Başlıca kaygımız maliyet." },
      { p: "noun", tr: "şef, başkan", d: "Bir grubun ya da kurumun başındaki kişi.", ex: "The police chief spoke to reporters.", exTr: "Emniyet müdürü gazetecilere konuştu." },
      { p: "adjective", tr: "baş, üst düzey (unvan)", d: "Unvanlarda en üst rütbe: chief executive.", ex: "She is the chief executive of the company.", exTr: "Şirketin genel müdürü." }
    ]
  },
  "command": {
    senses: [
      { p: "noun", tr: "(dil, konu) hâkimiyet", d: "'A good command of' bir dili ya da konuyu iyi bilmek.", ex: "She has an excellent command of French.", exTr: "Fransızcaya mükemmel derecede hâkim." },
      { p: "noun / verb", tr: "emir; emretmek, komuta etmek", d: "Resmî bir emir ya da birliğin yönetimi.", ex: "The general commanded the troops to advance.", exTr: "General birliklere ilerleme emri verdi." },
      { p: "noun", tr: "(bilgisayar) komut", d: "Bilgisayara verilen talimat.", ex: "Type the command and press Enter.", exTr: "Komutu yaz ve Enter'a bas." }
    ]
  },
  "concrete": {
    senses: [
      { p: "noun", tr: "beton", d: "Çimento, kum, çakıl ve suyla yapılan yapı malzemesi.", ex: "The bridge is made of concrete.", exTr: "Köprü betondan yapılmış." },
      { p: "adjective", tr: "somut, kesin", d: "Gerçek, açık ve belirli; 'abstract' (soyut) karşıtı.", ex: "Can you give me a concrete example?", exTr: "Bana somut bir örnek verebilir misin?" }
    ],
    note: "Akademik yazıda 'concrete' çoğunlukla 'somut' anlamındadır: concrete evidence, concrete steps."
  },
  "conscious": {
    senses: [
      { p: "adjective", tr: "bilinci açık, ayık", d: "Uyanık ve çevresinin farkında.", ex: "The patient is conscious and can talk.", exTr: "Hastanın bilinci açık ve konuşabiliyor." },
      { p: "adjective", tr: "farkında (conscious of)", d: "Bir şeyin bilincinde olmak.", ex: "She was conscious of people looking at her.", exTr: "İnsanların ona baktığının farkındaydı." },
      { p: "adjective", tr: "bilinçli, kasıtlı", d: "Bilerek yapılan.", ex: "I made a conscious decision to eat less sugar.", exTr: "Daha az şeker yemeye bilinçli olarak karar verdim." }
    ],
    note: "'Conscious' (bilinçli) ile 'conscience' (vicdan) karıştırılmamalı."
  },
  "convention": {
    senses: [
      { p: "noun", tr: "(uluslararası) sözleşme", d: "Ülkeler arasında imzalanan resmî anlaşma.", ex: "The Geneva Conventions protect prisoners of war.", exTr: "Cenevre Sözleşmeleri savaş esirlerini korur." },
      { p: "noun", tr: "gelenek, teamül", d: "Toplumda kabul görmüş davranış biçimi.", ex: "By convention, the bride wears white.", exTr: "Geleneğe göre gelin beyaz giyer." },
      { p: "noun", tr: "kongre, büyük toplantı", d: "Bir meslek ya da ilgi grubunun büyük toplantısı.", ex: "Thousands of fans attended the comic convention.", exTr: "Binlerce hayran çizgi roman fuarına katıldı." }
    ]
  },
  "domestic": {
    senses: [
      { p: "adjective", tr: "yurt içi", d: "Bir ülkenin kendi içindeki: domestic flights = iç hat uçuşları.", ex: "Domestic flights leave from Terminal 2.", exTr: "İç hat uçuşları 2. terminalden kalkıyor." },
      { p: "adjective", tr: "ev ile ilgili, ev içi", d: "Ev işleri ya da aile hayatıyla ilgili.", ex: "She does most of the domestic work.", exTr: "Ev işlerinin çoğunu o yapıyor." },
      { p: "adjective", tr: "evcil", d: "Evde beslenen hayvanlar için.", ex: "Cats and dogs are domestic animals.", exTr: "Kediler ve köpekler evcil hayvanlardır." }
    ]
  },
  "dull": {
    senses: [
      { p: "adjective", tr: "sıkıcı", d: "İlgi çekmeyen, tekdüze.", ex: "The film was so dull that I fell asleep.", exTr: "Film o kadar sıkıcıydı ki uyuyakaldım." },
      { p: "adjective", tr: "mat, donuk; kapalı (hava)", d: "Parlak olmayan renk ya da güneşsiz hava.", ex: "It was a dull, grey morning.", exTr: "Kapalı, gri bir sabahtı." },
      { p: "adjective", tr: "(ağrı) künt; (bıçak) kör", d: "Keskin olmayan.", ex: "I have a dull pain in my back.", exTr: "Sırtımda künt bir ağrı var." }
    ]
  },
  "excuse": {
    senses: [
      { p: "noun", tr: "bahane, mazeret (/ɪkˈskjuːs/)", d: "Bir davranışı haklı göstermek için verilen gerekçe.", ex: "He always has an excuse for being late.", exTr: "Geç kalmak için her zaman bir bahanesi vardır." },
      { p: "phrase", tr: "Excuse me: affedersiniz (/ɪkˈskjuːz/)", d: "Dikkat çekmek, yol istemek ya da özür dilemek için.", ex: "Excuse me, where is the library?", exTr: "Affedersiniz, kütüphane nerede?" },
      { p: "verb", tr: "mazur görmek, affetmek", d: "Birinin küçük bir hatasını hoş görmek.", ex: "Please excuse my bad handwriting.", exTr: "Lütfen kötü el yazımı mazur görün." }
    ],
    note: "İsim /ɪkˈskjuːs/, fiil /ɪkˈskjuːz/ okunur."
  },
  "fancy": {
    senses: [
      { p: "verb", tr: "canı çekmek, istemek (UK)", d: "Gündelik İngiliz İngilizcesinde 'want'.", ex: "Do you fancy going to the cinema?", exTr: "Sinemaya gitmek ister misin?" },
      { p: "adjective", tr: "lüks, şık; süslü", d: "Pahalı ya da gösterişli.", ex: "They had dinner in a fancy restaurant.", exTr: "Lüks bir restoranda akşam yemeği yediler." },
      { p: "verb", tr: "(UK) hoşlanmak (birinden)", d: "Birinden romantik olarak hoşlanmak.", ex: "I think he fancies you.", exTr: "Bence senden hoşlanıyor." }
    ],
    note: "'Fancy' sonrasında fiil -ing alır: Do you fancy going out?"
  },
  "fund": {
    senses: [
      { p: "noun", tr: "fon, para kaynağı", d: "Belirli bir amaç için toplanan ya da ayrılan para.", ex: "The school is raising funds for a new library.", exTr: "Okul yeni bir kütüphane için para topluyor." },
      { p: "verb", tr: "finanse etmek, parasını karşılamak", d: "Bir projenin masrafını üstlenmek.", ex: "The research is funded by the government.", exTr: "Araştırma devlet tarafından finanse ediliyor." }
    ]
  },
  "grade": {
    senses: [
      { p: "noun", tr: "not", d: "Sınav ya da ödevde alınan puan (UK'de çoğunlukla 'mark').", ex: "She got good grades in all her subjects.", exTr: "Bütün derslerinden iyi notlar aldı." },
      { p: "noun", tr: "(ABD) sınıf", d: "Okuldaki sınıf düzeyi: fifth grade = beşinci sınıf.", ex: "My brother is in the third grade.", exTr: "Kardeşim üçüncü sınıfta." },
      { p: "noun / verb", tr: "kalite, derece; sınıflandırmak", d: "Kalite düzeyi ya da bir şeyi bu düzeye göre ayırmak.", ex: "The eggs are graded by size.", exTr: "Yumurtalar büyüklüklerine göre sınıflandırılır." }
    ]
  },
  "guard": {
    senses: [
      { p: "noun", tr: "bekçi, nöbetçi, muhafız", d: "Bir yeri ya da kişiyi koruyan kişi.", ex: "A security guard stood at the door.", exTr: "Kapıda bir güvenlik görevlisi duruyordu." },
      { p: "verb", tr: "korumak, beklemek", d: "Bir yeri ya da kişiyi tehlikeye karşı korumak.", ex: "Soldiers guard the palace day and night.", exTr: "Askerler sarayı gece gündüz koruyor." },
      { p: "phrase", tr: "off guard: hazırlıksız, gafil", d: "'Catch someone off guard' birini hazırlıksız yakalamak.", ex: "The question caught me off guard.", exTr: "Soru beni hazırlıksız yakaladı." }
    ]
  },
  "hire": {
    senses: [
      { p: "verb", tr: "işe almak", d: "Birini bir iş için çalıştırmaya başlamak.", ex: "The company is hiring new engineers.", exTr: "Şirket yeni mühendisler alıyor." },
      { p: "verb", tr: "kiralamak (UK, kısa süreli)", d: "Bir şeyi kısa süreliğine kiralamak; ABD'de 'rent'.", ex: "We hired a car for the weekend.", exTr: "Hafta sonu için araba kiraladık." }
    ],
    note: "UK'de araç ya da bisiklet gibi şeyler için 'hire', ev için 'rent' kullanılır; ABD'de ikisi için de 'rent'."
  },
  "judge": {
    senses: [
      { p: "noun", tr: "yargıç, hâkim", d: "Mahkemede karar veren kişi.", ex: "The judge sent him to prison for two years.", exTr: "Hâkim onu iki yıl hapse mahkûm etti." },
      { p: "noun", tr: "jüri üyesi, hakem", d: "Bir yarışmada karar veren kişi.", ex: "The judges chose the winner.", exTr: "Jüri kazananı seçti." },
      { p: "verb", tr: "yargılamak, değerlendirmek", d: "Bir kişi ya da şey hakkında görüş oluşturmak.", ex: "Don't judge people by their clothes.", exTr: "İnsanları kıyafetlerine göre yargılama." }
    ]
  },
  "label": {
    senses: [
      { p: "noun", tr: "etiket", d: "Bir ürünün üzerindeki bilgi kâğıdı.", ex: "Always read the label before you buy food.", exTr: "Yiyecek almadan önce her zaman etiketi oku." },
      { p: "verb", tr: "etiketlemek, (birini) yaftalamak", d: "Bir şeye etiket koymak ya da birini haksız bir sıfatla nitelemek.", ex: "He was labelled a troublemaker at school.", exTr: "Okulda baş belası diye yaftalandı." },
      { p: "noun", tr: "(müzik) plak şirketi", d: "Albüm yayımlayan şirket.", ex: "The band signed with a big record label.", exTr: "Grup büyük bir plak şirketiyle anlaştı." }
    ]
  },
  "lean": {
    senses: [
      { p: "verb", tr: "eğilmek; yaslanmak", d: "Vücudu bir yöne eğmek ya da bir şeye dayanmak.", ex: "Don't lean on the door.", exTr: "Kapıya yaslanma." },
      { p: "adjective", tr: "yağsız (et); zayıf, ince", d: "Az yağlı et ya da fazla kilosu olmayan.", ex: "Chicken is a lean meat.", exTr: "Tavuk yağsız bir ettir." },
      { p: "adjective", tr: "verimli, israfsız (şirket)", d: "Gereksiz masraftan arındırılmış.", ex: "The company became leaner after the changes.", exTr: "Değişikliklerden sonra şirket daha verimli hâle geldi." }
    ]
  },
  "panel": {
    senses: [
      { p: "noun", tr: "kurul, heyet; panel", d: "Bir konuda karar veren ya da tartışan uzmanlar grubu.", ex: "A panel of experts discussed the issue.", exTr: "Bir uzmanlar kurulu konuyu tartıştı." },
      { p: "noun", tr: "pano, levha", d: "Düz, dikdörtgen parça: solar panel = güneş paneli.", ex: "They put solar panels on the roof.", exTr: "Çatıya güneş panelleri taktılar." },
      { p: "noun", tr: "(kontrol) paneli", d: "Düğme ve göstergelerin bulunduğu yüzey.", ex: "The pilot checked the control panel.", exTr: "Pilot kontrol panelini kontrol etti." }
    ]
  },
  "passage": {
    senses: [
      { p: "noun", tr: "(okuma) parçası, pasaj", d: "Bir metinden alınmış bölüm.", ex: "Read the passage and answer the questions.", exTr: "Parçayı oku ve soruları cevapla." },
      { p: "noun", tr: "koridor, geçit", d: "İki yer arasındaki dar yol.", ex: "A narrow passage led to the garden.", exTr: "Dar bir geçit bahçeye çıkıyordu." },
      { p: "noun", tr: "(zamanın) geçişi", d: "Zamanın ilerlemesi.", ex: "The building has changed with the passage of time.", exTr: "Bina zamanla değişti." }
    ],
    note: "Sınavlarda 'passage' okuma parçası demektir: According to the passage, ..."
  },
  "quote": {
    senses: [
      { p: "verb", tr: "alıntı yapmak", d: "Birinin sözlerini aynen aktarmak.", ex: "She quoted Atatürk in her speech.", exTr: "Konuşmasında Atatürk'ten alıntı yaptı." },
      { p: "noun", tr: "alıntı, söz", d: "Aktarılan söz (resmî dilde 'quotation').", ex: "This is my favourite quote from the book.", exTr: "Bu, kitaptan en sevdiğim alıntı." },
      { p: "noun / verb", tr: "fiyat teklifi; fiyat vermek", d: "Bir işin tahmini fiyatı.", ex: "The builder gave us a quote for the repairs.", exTr: "Usta tamirat için bize bir fiyat teklifi verdi." }
    ]
  },
  "register": {
    senses: [
      { p: "verb", tr: "kaydolmak, kaydettirmek", d: "Resmî bir listeye adını yazdırmak.", ex: "You must register for the course by Friday.", exTr: "Kursa cuma gününe kadar kaydolmalısın." },
      { p: "noun", tr: "kayıt defteri, yoklama listesi", d: "Resmî kayıtların tutulduğu liste.", ex: "The teacher took the register.", exTr: "Öğretmen yoklama aldı." },
      { p: "noun", tr: "(dil) üslup düzeyi", d: "Dilin resmî ya da gündelik kullanımı.", ex: "Academic essays require a formal register.", exTr: "Akademik makaleler resmî bir üslup gerektirir." }
    ]
  },
  "remark": {
    senses: [
      { p: "noun", tr: "söz, yorum", d: "Kısa bir yorum ya da gözlem.", ex: "He made a rude remark about my hair.", exTr: "Saçım hakkında kaba bir yorum yaptı." },
      { p: "verb", tr: "belirtmek, söylemek (remark on)", d: "Bir şey hakkında kısa bir yorum yapmak.", ex: "Several people remarked on how tired she looked.", exTr: "Birçok kişi onun ne kadar yorgun göründüğüne dikkat çekti." }
    ],
    note: "Sıfatı 'remarkable' (dikkat çekici, olağanüstü) çok sık kullanılır."
  },
  "root": {
    senses: [
      { p: "noun", tr: "kök (bitki)", d: "Bitkinin topraktaki kısmı.", ex: "The roots of the tree are very deep.", exTr: "Ağacın kökleri çok derin." },
      { p: "noun", tr: "kök, kaynak (sorun)", d: "Bir sorunun asıl nedeni: root cause.", ex: "We need to find the root of the problem.", exTr: "Sorunun kökenini bulmamız gerekiyor." },
      { p: "noun", tr: "kökler, köken (roots)", d: "Bir kişinin ailesinin geldiği yer ve kültür.", ex: "He went back to Bosnia to find his roots.", exTr: "Köklerini bulmak için Bosna'ya döndü." },
      { p: "noun", tr: "(dilbilgisi) kök", d: "Bir kelimenin ekleri çıkarılmış temel hâli.", ex: "The root of 'unhappiness' is 'happy'.", exTr: "'Unhappiness' kelimesinin kökü 'happy'dir." }
    ]
  },
  "shift": {
    senses: [
      { p: "noun / verb", tr: "değişim, kayma; değişmek", d: "Görüş, durum ya da yönde değişiklik.", ex: "There has been a shift in public opinion.", exTr: "Kamuoyunda bir değişim oldu." },
      { p: "noun", tr: "vardiya", d: "Belirli çalışma saatleri: night shift = gece vardiyası.", ex: "Nurses often work night shifts.", exTr: "Hemşireler sık sık gece vardiyasında çalışır." },
      { p: "verb", tr: "taşımak, kaydırmak", d: "Bir şeyi bir yerden başka yere hareket ettirmek.", ex: "Can you help me shift this table?", exTr: "Bu masayı kaydırmama yardım eder misin?" }
    ]
  },
  "witness": {
    senses: [
      { p: "noun", tr: "(görgü) tanık", d: "Bir olayı gören ya da mahkemede ifade veren kişi.", ex: "The police are looking for witnesses to the accident.", exTr: "Polis kazanın görgü tanıklarını arıyor." },
      { p: "verb", tr: "tanık olmak, görmek", d: "Bir olayı kendi gözleriyle görmek.", ex: "She witnessed the robbery from her window.", exTr: "Soyguna penceresinden tanık oldu." },
      { p: "verb", tr: "(bir dönem) sahne olmak", d: "Resmî dilde bir zamanın ya da yerin bir değişime tanık olması.", ex: "The 20th century witnessed huge technological change.", exTr: "20. yüzyıl büyük teknolojik değişimlere sahne oldu." }
    ]
  },
  "band": {
    senses: [
      { p: "noun", tr: "müzik grubu", d: "Birlikte müzik yapan kişiler.", ex: "My favourite band is playing in Istanbul next month.", exTr: "En sevdiğim grup gelecek ay İstanbul'da çalıyor." },
      { p: "noun", tr: "bant, şerit, lastik", d: "Bir şeyi bağlamaya ya da tutmaya yarayan ince şerit.", ex: "She tied her hair back with a band.", exTr: "Saçını bir tokayla arkadan bağladı." },
      { p: "noun", tr: "aralık, dilim, kategori", d: "Bir ölçekte belli bir aralık: IELTS band = IELTS puan düzeyi.", ex: "She scored band 7 in IELTS.", exTr: "IELTS'ten 7 puan aldı." }
    ]
  },
  "care": {
    senses: [
      { p: "noun", tr: "bakım", d: "Birine ya da bir şeye bakma, ilgilenme.", ex: "Babies need a lot of care.", exTr: "Bebekler çok fazla bakıma ihtiyaç duyar." },
      { p: "noun", tr: "özen, dikkat", d: "'Take care' dikkat etmek; 'with care' dikkatle.", ex: "Handle the glasses with care.", exTr: "Bardakları dikkatle taşı." },
      { p: "verb", tr: "önemsemek (care about)", d: "Bir şeyin önemli olduğunu düşünmek.", ex: "I don't care what other people think.", exTr: "Başkalarının ne düşündüğü umurumda değil." },
      { p: "phrasal", tr: "take care of: ilgilenmek, bakmak", d: "Birine bakmak ya da bir işi halletmek.", ex: "Can you take care of my cat this weekend?", exTr: "Bu hafta sonu kedime bakabilir misin?" }
    ],
    note: "'Take care!' vedalaşırken 'Kendine iyi bak!' anlamında kullanılır."
  },
  "couple": {
    senses: [
      { p: "noun", tr: "çift (sevgili, eş)", d: "Evli ya da birlikte olan iki kişi.", ex: "They are a lovely couple.", exTr: "Çok tatlı bir çiftler." },
      { p: "phrase", tr: "a couple of: birkaç, iki üç", d: "Gündelik dilde 'iki ya da birkaç'.", ex: "I'll be back in a couple of minutes.", exTr: "Birkaç dakikaya dönerim." },
      { p: "verb", tr: "birleştirmek, eşleştirmek (coupled with)", d: "İki şeyi bir araya getirmek; 'coupled with' -le birlikte.", ex: "Poor diet, coupled with lack of sleep, can cause health problems.", exTr: "Uykusuzlukla birleşen kötü beslenme sağlık sorunlarına yol açabilir." }
    ]
  },
  "design": {
    senses: [
      { p: "noun", tr: "tasarım", d: "Bir şeyin görünüşü ve yapısı ya da bunu planlama sanatı.", ex: "I love the design of this phone.", exTr: "Bu telefonun tasarımına bayılıyorum." },
      { p: "verb", tr: "tasarlamak", d: "Bir şeyin nasıl olacağını planlayıp çizmek.", ex: "She designed her own house.", exTr: "Kendi evini tasarladı." },
      { p: "verb", tr: "(be designed to/for) amaçlanmak", d: "Bir amaç için hazırlanmış olmak.", ex: "The course is designed for beginners.", exTr: "Kurs yeni başlayanlar için hazırlandı." }
    ]
  },
  "develop": {
    senses: [
      { p: "verb", tr: "geliştirmek; gelişmek", d: "Bir şeyi büyütmek, ilerletmek ya da büyümek.", ex: "Reading helps children develop their language skills.", exTr: "Okumak çocukların dil becerilerini geliştirmesine yardım eder." },
      { p: "verb", tr: "(hastalık, sorun) ortaya çıkmak, yakalanmak", d: "Bir hastalık ya da sorun başlamak.", ex: "He developed a cough after the trip.", exTr: "Geziden sonra öksürüğe yakalandı." },
      { p: "verb", tr: "(arazi) imara açmak, inşa etmek", d: "Bir araziye bina yapmak.", ex: "The area was developed in the 1990s.", exTr: "Bölge 1990'larda yapılaşmaya açıldı." }
    ],
    note: "'Developing countries' gelişmekte olan ülkeler, 'developed countries' gelişmiş ülkeler demektir."
  },
  "document": {
    senses: [
      { p: "noun", tr: "belge, evrak", d: "Resmî bilgi içeren kâğıt ya da dosya.", ex: "Please bring all the necessary documents.", exTr: "Lütfen gerekli tüm belgeleri getirin." },
      { p: "verb", tr: "belgelemek, kayda geçirmek", d: "Bir şeyi yazıyla, fotoğrafla vb. kaydetmek.", ex: "The film documents life in a small village.", exTr: "Film küçük bir köydeki hayatı belgeliyor." }
    ]
  },
  "goal": {
    senses: [
      { p: "noun", tr: "hedef, amaç", d: "Ulaşmak istenen sonuç.", ex: "My goal is to speak English fluently.", exTr: "Hedefim akıcı İngilizce konuşmak." },
      { p: "noun", tr: "gol; kale", d: "Futbolda atılan gol ya da kale.", ex: "He scored two goals in the match.", exTr: "Maçta iki gol attı." }
    ]
  },
  "individual": {
    senses: [
      { p: "noun", tr: "birey", d: "Tek bir kişi.", ex: "Every individual has the right to education.", exTr: "Her bireyin eğitim hakkı vardır." },
      { p: "adjective", tr: "tek tek, ayrı ayrı; bireysel", d: "Bir gruptaki her birine ait.", ex: "The teacher gives individual feedback to each student.", exTr: "Öğretmen her öğrenciye ayrı ayrı geri bildirim veriyor." },
      { p: "adjective", tr: "kendine özgü, farklı", d: "Başkalarından ayrı, özgün.", ex: "She has a very individual style.", exTr: "Kendine çok özgü bir tarzı var." }
    ]
  },
  "lecture": {
    senses: [
      { p: "noun / verb", tr: "(üniversitede) ders, konferans; ders vermek", d: "Büyük bir gruba yapılan anlatımlı ders.", ex: "I have a lecture at nine tomorrow.", exTr: "Yarın saat dokuzda dersim var." },
      { p: "verb / noun", tr: "nutuk çekmek; azar", d: "Birine uzun uzun öğüt vermek ya da kızmak.", ex: "My father lectured me about spending too much money.", exTr: "Babam çok para harcadığım için bana uzun uzun nutuk çekti." }
    ]
  },
  "link": {
    senses: [
      { p: "noun", tr: "bağlantı, ilişki", d: "İki şey arasındaki ilişki.", ex: "Scientists found a link between stress and heart disease.", exTr: "Bilim insanları stres ile kalp hastalığı arasında bir bağlantı buldu." },
      { p: "noun", tr: "(internet) bağlantı, link", d: "Başka bir sayfaya götüren bağlantı.", ex: "I'll send you the link.", exTr: "Sana bağlantıyı göndereceğim." },
      { p: "verb", tr: "bağlamak, ilişkilendirmek", d: "İki şeyi birbirine bağlamak.", ex: "The bridge links the two sides of the city.", exTr: "Köprü şehrin iki yakasını birbirine bağlıyor." }
    ]
  },
  "lock": {
    senses: [
      { p: "verb", tr: "kilitlemek", d: "Bir şeyi anahtarla kapatmak.", ex: "Don't forget to lock the door.", exTr: "Kapıyı kilitlemeyi unutma." },
      { p: "noun", tr: "kilit", d: "Kapıyı ya da kutuyu kapatan düzenek.", ex: "I need a new lock for my bike.", exTr: "Bisikletim için yeni bir kilide ihtiyacım var." },
      { p: "noun", tr: "(kanal) havuz, kilit", d: "Kanallarda gemilerin geçtiği su seviyesi değiştiren bölme.", ex: "Ships pass through a series of locks on the Panama Canal.", exTr: "Gemiler Panama Kanalı'nda bir dizi havuzdan geçer." }
    ]
  },
  "may": {
    senses: [
      { p: "modal verb", tr: "-ebilir (olasılık)", d: "Bir şeyin olabileceğini anlatır.", ex: "It may rain later.", exTr: "Daha sonra yağmur yağabilir." },
      { p: "modal verb", tr: "-ebilir miyim? (kibar izin)", d: "'Can'dan daha kibar izin isteme.", ex: "May I use your phone?", exTr: "Telefonunuzu kullanabilir miyim?" },
      { p: "phrase", tr: "May you...: dilek", d: "Resmî dilde iyi dilek bildirir.", ex: "May all your dreams come true.", exTr: "Bütün hayallerin gerçek olsun." }
    ],
    note: "Ay adı 'May' (mayıs) büyük harfle yazılır. 'May' ile 'maybe' farklıdır: maybe zarf, may yardımcı fiildir."
  },
  "must": {
    senses: [
      { p: "modal verb", tr: "-meli, zorunda (zorunluluk)", d: "Konuşanın gerekli gördüğü bir zorunluluk.", ex: "You must wear a seat belt.", exTr: "Emniyet kemeri takmalısın." },
      { p: "modal verb", tr: "-meli, -olmalı (güçlü tahmin)", d: "Bir şeyin kesine yakın doğru olduğunu düşünmek.", ex: "You must be tired after that long journey.", exTr: "O uzun yolculuktan sonra yorgun olmalısın." },
      { p: "noun", tr: "a must: mutlaka yapılması gereken şey", d: "Kaçırılmaması gereken.", ex: "This museum is a must for visitors to Paris.", exTr: "Bu müze Paris'e gelenlerin mutlaka görmesi gereken bir yer." }
    ],
    note: "'Mustn't' yasak bildirir (yapmamalısın), 'don't have to' ise gerek olmadığını (yapmak zorunda değilsin)."
  },
  "own": {
    senses: [
      { p: "adjective", tr: "kendi", d: "Birine ait olduğunu vurgular: my own room.", ex: "I'd like to have my own room.", exTr: "Kendi odamın olmasını isterdim." },
      { p: "verb", tr: "sahip olmak", d: "Bir şeyin sahibi olmak.", ex: "Who owns this car?", exTr: "Bu araba kimin?" },
      { p: "phrase", tr: "on my own: tek başıma", d: "Yalnız ya da yardımsız.", ex: "She lives on her own.", exTr: "Tek başına yaşıyor." }
    ]
  },
  "paint": {
    senses: [
      { p: "verb", tr: "boyamak", d: "Bir yüzeyi boyayla kaplamak.", ex: "We painted the kitchen white.", exTr: "Mutfağı beyaza boyadık." },
      { p: "verb", tr: "resim yapmak", d: "Boyayla resim yapmak.", ex: "She paints landscapes in her free time.", exTr: "Boş zamanında manzara resmi yapıyor." },
      { p: "noun", tr: "boya", d: "Renkli sıvı ya da macun.", ex: "Be careful, the paint is still wet.", exTr: "Dikkat et, boya hâlâ yaş." }
    ]
  },
  "partner": {
    senses: [
      { p: "noun", tr: "eş, sevgili", d: "Birlikte yaşanan ya da ilişkide olunan kişi.", ex: "She lives with her partner in Ankara.", exTr: "Partneriyle Ankara'da yaşıyor." },
      { p: "noun", tr: "(iş, oyun) ortak", d: "Bir işi ya da oyunu birlikte yapan kişi.", ex: "Work with a partner and compare your answers.", exTr: "Bir eşle çalışın ve cevaplarınızı karşılaştırın." },
      { p: "noun / verb", tr: "ortak (kurum); ortaklık kurmak", d: "Birlikte çalışan şirket ya da ülke.", ex: "The university partnered with a tech company.", exTr: "Üniversite bir teknoloji şirketiyle ortaklık kurdu." }
    ]
  },
  "perform": {
    senses: [
      { p: "verb", tr: "(sahnede) sergilemek, çalmak, oynamak", d: "Seyirci önünde oyun, müzik ya da dans sunmak.", ex: "The band performed their new songs.", exTr: "Grup yeni şarkılarını seslendirdi." },
      { p: "verb", tr: "yapmak, yerine getirmek", d: "Bir işi ya da görevi gerçekleştirmek.", ex: "The surgeon performed the operation.", exTr: "Cerrah ameliyatı gerçekleştirdi." },
      { p: "verb", tr: "(iyi/kötü) performans göstermek", d: "Bir işte ne kadar başarılı olunduğu.", ex: "She performed well in the exam.", exTr: "Sınavda iyi bir performans gösterdi." }
    ]
  },
  "public": {
    senses: [
      { p: "adjective", tr: "kamu, halka açık", d: "Herkese açık ya da herkesle ilgili: public transport = toplu taşıma.", ex: "Public transport in Istanbul is cheap.", exTr: "İstanbul'da toplu taşıma ucuz." },
      { p: "noun", tr: "the public: halk, kamuoyu", d: "Bir ülkedeki insanların tamamı.", ex: "The museum is open to the public.", exTr: "Müze halka açık." },
      { p: "phrase", tr: "in public: herkesin önünde", d: "Başkalarının görebileceği yerde.", ex: "He doesn't like speaking in public.", exTr: "Topluluk önünde konuşmayı sevmez." }
    ],
    note: "İngiltere'de 'public school' paralı özel okul demektir; ABD'de ise devlet okuludur."
  },
  "secret": {
    senses: [
      { p: "noun", tr: "sır", d: "Başkalarının bilmemesi gereken bilgi.", ex: "Can you keep a secret?", exTr: "Sır tutabilir misin?" },
      { p: "adjective", tr: "gizli", d: "Saklı tutulan.", ex: "They had a secret meeting.", exTr: "Gizli bir toplantı yaptılar." },
      { p: "noun", tr: "püf noktası, sır", d: "Bir şeyi başarmanın en önemli yolu.", ex: "What's the secret of your success?", exTr: "Başarının sırrı ne?" }
    ]
  },
  "separate": {
    senses: [
      { p: "adjective", tr: "ayrı (/ˈseprət/)", d: "Birbirinden bağımsız, farklı.", ex: "We sleep in separate rooms.", exTr: "Ayrı odalarda uyuyoruz." },
      { p: "verb", tr: "ayırmak; ayrılmak (/ˈsepəreɪt/)", d: "İki şeyi birbirinden uzaklaştırmak ya da bir çiftin ayrılması.", ex: "Separate the eggs into whites and yolks.", exTr: "Yumurtaların aklarını sarılarından ayırın." }
    ],
    note: "Sıfat /ˈseprət/, fiil /ˈsepəreɪt/ okunur. Yazımda sık hata: 'seperate' değil 'separate'."
  },
  "site": {
    senses: [
      { p: "noun", tr: "yer, alan", d: "Bir şeyin bulunduğu ya da yapılacağı yer: building site = şantiye.", ex: "This is the site of an ancient city.", exTr: "Burası antik bir kentin bulunduğu yer." },
      { p: "noun", tr: "(web) sitesi", d: "İnternetteki site.", ex: "You can book tickets on our site.", exTr: "Biletleri sitemizden alabilirsiniz." }
    ],
    note: "'Site' ile 'sight' (manzara, görme) aynı okunur ama farklıdır."
  },
  "so": {
    senses: [
      { p: "adverb", tr: "o kadar, çok", d: "Sıfatı ya da zarfı güçlendirir; 'so ... that' o kadar ... ki.", ex: "The film was so boring that I left.", exTr: "Film o kadar sıkıcıydı ki çıktım." },
      { p: "conjunction", tr: "bu yüzden, bu nedenle", d: "Bir sonucu bildirir.", ex: "It was raining, so we stayed at home.", exTr: "Yağmur yağıyordu, bu yüzden evde kaldık." },
      { p: "phrase", tr: "so that: -sın diye, için", d: "Bir amacı bildirir.", ex: "Speak louder so that everyone can hear.", exTr: "Herkes duyabilsin diye daha yüksek sesle konuş." },
      { p: "phrase", tr: "I think so / I hope so: Sanırım öyle / Umarım öyle", d: "Önceki cümleyi tekrar etmemek için.", ex: "'Will she come?' 'I think so.'", exTr: "'Gelecek mi?' 'Sanırım evet.'" }
    ]
  },
  "source": {
    senses: [
      { p: "noun", tr: "kaynak", d: "Bir şeyin geldiği yer.", ex: "Fish is a good source of protein.", exTr: "Balık iyi bir protein kaynağıdır." },
      { p: "noun", tr: "(bilgi) kaynak", d: "Bilginin alındığı kitap, kişi ya da belge.", ex: "Always mention your sources in an essay.", exTr: "Kompozisyonda kaynaklarını her zaman belirt." },
      { p: "verb", tr: "temin etmek, tedarik etmek", d: "Malzemeyi belirli bir yerden almak.", ex: "The restaurant sources its vegetables locally.", exTr: "Restoran sebzelerini yerel üreticilerden alıyor." }
    ]
  },
  "structure": {
    senses: [
      { p: "noun", tr: "yapı, düzen", d: "Bir şeyin parçalarının düzenleniş biçimi.", ex: "A good essay has a clear structure.", exTr: "İyi bir kompozisyonun net bir yapısı vardır." },
      { p: "noun", tr: "yapı, bina", d: "İnşa edilmiş büyük şey.", ex: "The bridge is the tallest structure in the city.", exTr: "Köprü şehirdeki en yüksek yapı." },
      { p: "verb", tr: "düzenlemek, yapılandırmak", d: "Bir şeyi planlı bir şekilde düzenlemek.", ex: "Structure your answer in three paragraphs.", exTr: "Cevabını üç paragraf hâlinde düzenle." }
    ]
  },
  "such": {
    senses: [
      { p: "determiner", tr: "öyle, böyle, o kadar", d: "'Such (a) + sıfat + isim' yapısında vurgu yapar.", ex: "It was such a beautiful day!", exTr: "O kadar güzel bir gündü ki!" },
      { p: "phrase", tr: "such as: örneğin, gibi", d: "Örnek verirken kullanılır.", ex: "I like fruits such as apples and oranges.", exTr: "Elma ve portakal gibi meyveleri severim." },
      { p: "determiner", tr: "bu tür, böyle bir", d: "Daha önce söz edilen türde.", ex: "I've never heard such a story.", exTr: "Hiç böyle bir hikâye duymadım." }
    ],
    note: "'So' sıfattan önce, 'such' (a) + sıfat + isimden önce gelir: so beautiful / such a beautiful day."
  },
  "too": {
    senses: [
      { p: "adverb", tr: "fazla, çok (gereğinden fazla)", d: "Olumsuz bir sonucu ima eder: too hot to go out.", ex: "This coffee is too hot to drink.", exTr: "Bu kahve içilemeyecek kadar sıcak." },
      { p: "adverb", tr: "de, da; ayrıca", d: "Cümle sonunda 'also' anlamında.", ex: "I like jazz, and my sister likes it too.", exTr: "Ben caz severim, kız kardeşim de sever." }
    ],
    note: "'Very' yalnızca vurgu yapar, 'too' ise bir sorun olduğunu gösterir: It's very hot (çok sıcak) / It's too hot (fazla sıcak, dayanılmaz)."
  },
  "abstract": {
    senses: [
      { p: "adjective", tr: "soyut", d: "Fiziksel olarak var olmayan; 'concrete' (somut) karşıtı.", ex: "Love and freedom are abstract ideas.", exTr: "Aşk ve özgürlük soyut kavramlardır." },
      { p: "noun", tr: "(makale) özet", d: "Bilimsel bir makalenin başındaki kısa özet.", ex: "Read the abstract before the full article.", exTr: "Makalenin tamamından önce özetini oku." },
      { p: "adjective", tr: "(sanat) soyut", d: "Gerçek nesneleri değil şekil ve renkleri gösteren.", ex: "She paints abstract pictures.", exTr: "Soyut resimler yapıyor." }
    ]
  },
  "agent": {
    senses: [
      { p: "noun", tr: "acente, temsilci", d: "Başkası adına iş yapan kişi ya da şirket: travel agent = seyahat acentesi.", ex: "We booked the holiday through a travel agent.", exTr: "Tatili bir seyahat acentesi aracılığıyla ayarladık." },
      { p: "noun", tr: "ajan", d: "Devlet için gizli bilgi toplayan kişi.", ex: "He worked as a secret agent.", exTr: "Gizli ajan olarak çalıştı." },
      { p: "noun", tr: "(kimya) madde, etken", d: "Bir değişime neden olan madde: cleaning agent = temizlik maddesi.", ex: "Vinegar is a natural cleaning agent.", exTr: "Sirke doğal bir temizlik maddesidir." }
    ]
  },
  "authority": {
    senses: [
      { p: "noun", tr: "yetki, otorite", d: "Karar verme ya da emir verme hakkı.", ex: "Only the manager has the authority to sign this.", exTr: "Bunu imzalama yetkisi yalnızca müdürde." },
      { p: "noun", tr: "the authorities: yetkililer, makamlar", d: "Resmî kurumlar.", ex: "The local authorities closed the road.", exTr: "Yerel yetkililer yolu kapattı." },
      { p: "noun", tr: "(bir konuda) uzman, otorite", d: "Bir alanda çok bilgili kişi.", ex: "She is an authority on ancient history.", exTr: "Antik tarih konusunda bir otorite." }
    ]
  },
  "bet": {
    senses: [
      { p: "verb / noun", tr: "bahse girmek; bahis", d: "Bir sonucu tahmin edip para yatırmak.", ex: "He bet £10 on the match.", exTr: "Maça 10 sterlin bahis oynadı." },
      { p: "phrase", tr: "I bet: eminim, kesin", d: "Gündelik dilde güçlü tahmin.", ex: "I bet you're hungry after that walk.", exTr: "O yürüyüşten sonra acıkmışsındır, eminim." },
      { p: "noun", tr: "your best bet: en iyi seçenek", d: "En akıllıca tercih.", ex: "Your best bet is to take the metro.", exTr: "En iyisi metroya binmen." }
    ]
  },
  "bound": {
    senses: [
      { p: "phrase", tr: "be bound to: kesin, mutlaka -ecek", d: "Bir şeyin olmasının neredeyse kesin olduğunu anlatır.", ex: "If you work hard, you're bound to succeed.", exTr: "Çok çalışırsan mutlaka başarırsın." },
      { p: "adjective", tr: "(bound for) -e gitmekte olan", d: "Bir yere doğru yola çıkmış.", ex: "This train is bound for Izmir.", exTr: "Bu tren İzmir'e gidiyor." },
      { p: "adjective", tr: "(bound by) -e bağlı, yükümlü", d: "Bir kural ya da sözle bağlanmış.", ex: "Doctors are bound by strict rules of confidentiality.", exTr: "Doktorlar katı gizlilik kurallarına bağlıdır." }
    ]
  },
  "cabinet": {
    senses: [
      { p: "noun", tr: "dolap", d: "Rafları ve kapakları olan dolap.", ex: "The medicine is in the bathroom cabinet.", exTr: "İlaç banyo dolabında." },
      { p: "noun", tr: "kabine (bakanlar kurulu)", d: "Hükümetin bakanlardan oluşan çekirdeği.", ex: "The Prime Minister announced the new cabinet.", exTr: "Başbakan yeni kabineyi açıkladı." }
    ]
  },
  "chamber": {
    senses: [
      { p: "noun", tr: "(meclis) salon; meclis", d: "Resmî toplantıların yapıldığı salon ya da yasama meclisinin bir kanadı.", ex: "Parliament has two chambers.", exTr: "Parlamentonun iki meclisi var." },
      { p: "noun", tr: "oda, bölme", d: "Kapalı alan: the heart's four chambers = kalbin dört odacığı.", ex: "The human heart has four chambers.", exTr: "İnsan kalbinin dört odacığı vardır." },
      { p: "noun", tr: "oda (kurum)", d: "Chamber of Commerce = Ticaret Odası.", ex: "She is a member of the Chamber of Commerce.", exTr: "Ticaret Odası üyesi." }
    ]
  },
  "clause": {
    senses: [
      { p: "noun", tr: "(sözleşme, yasa) madde", d: "Bir sözleşme ya da yasanın bölümü.", ex: "Read every clause before you sign the contract.", exTr: "Sözleşmeyi imzalamadan önce her maddeyi oku." },
      { p: "noun", tr: "(dilbilgisi) cümlecik, yan cümle", d: "Özne ve fiil içeren cümle parçası: relative clause = sıfat cümleciği.", ex: "'Who lives next door' is a relative clause.", exTr: "'Who lives next door' bir sıfat cümleciğidir." }
    ]
  },
  "commission": {
    senses: [
      { p: "noun", tr: "komisyon, kurul", d: "Belirli bir işi yürütmek için kurulan resmî grup.", ex: "The European Commission proposed new rules.", exTr: "Avrupa Komisyonu yeni kurallar önerdi." },
      { p: "noun", tr: "(satış) komisyon, prim", d: "Satıştan alınan yüzde pay.", ex: "Salespeople earn a 5% commission.", exTr: "Satış elemanları %5 komisyon alıyor." },
      { p: "verb / noun", tr: "sipariş vermek; sipariş eser", d: "Bir sanatçıdan ya da kurumdan resmen bir iş istemek.", ex: "The city commissioned a new statue.", exTr: "Belediye yeni bir heykel sipariş etti." }
    ]
  },
  "compound": {
    senses: [
      { p: "noun", tr: "(kimya) bileşik", d: "İki ya da daha fazla elementten oluşan madde.", ex: "Salt is a compound of sodium and chlorine.", exTr: "Tuz, sodyum ve klordan oluşan bir bileşiktir." },
      { p: "adjective / noun", tr: "birleşik (kelime)", d: "İki kelimeden oluşan kelime: 'toothbrush'.", ex: "'Bookshop' is a compound noun.", exTr: "'Bookshop' birleşik bir isimdir." },
      { p: "verb", tr: "(sorunu) ağırlaştırmak (/kəmˈpaʊnd/)", d: "Kötü bir durumu daha da kötüleştirmek.", ex: "The flood was compounded by heavy rain.", exTr: "Sel, şiddetli yağmurla daha da ağırlaştı." },
      { p: "noun", tr: "çevrili yerleşke, site", d: "Duvarla çevrili bina grubu.", ex: "The embassy compound is heavily guarded.", exTr: "Elçilik yerleşkesi sıkı korunuyor." }
    ]
  },
  "counter": {
    senses: [
      { p: "noun", tr: "tezgâh, kontuar", d: "Dükkânda ya da bankada müşteriye hizmet verilen uzun masa.", ex: "Please pay at the counter.", exTr: "Lütfen kasada ödeyin." },
      { p: "verb", tr: "karşılık vermek, karşı koymak", d: "Bir etkiye ya da argümana karşı önlem almak.", ex: "The government took steps to counter inflation.", exTr: "Hükümet enflasyona karşı önlemler aldı." },
      { p: "phrase", tr: "over the counter: reçetesiz", d: "İlaçların reçetesiz satılması.", ex: "You can buy this medicine over the counter.", exTr: "Bu ilacı reçetesiz alabilirsin." },
      { p: "noun", tr: "sayaç", d: "Sayan alet ya da oyun pulu.", ex: "Each player has four counters.", exTr: "Her oyuncunun dört pulu var." }
    ]
  },
  "discipline": {
    senses: [
      { p: "noun", tr: "disiplin", d: "Kurallara uyma ya da kendini kontrol etme.", ex: "Learning a language requires discipline.", exTr: "Dil öğrenmek disiplin gerektirir." },
      { p: "noun", tr: "(bilim) dal, alan", d: "Akademik bir çalışma alanı.", ex: "Psychology is a relatively young discipline.", exTr: "Psikoloji nispeten genç bir bilim dalıdır." },
      { p: "verb", tr: "cezalandırmak, disiplin cezası vermek", d: "Kural ihlali için birini cezalandırmak.", ex: "The student was disciplined for cheating.", exTr: "Öğrenci kopya çektiği için disiplin cezası aldı." }
    ]
  },
  "dismiss": {
    senses: [
      { p: "verb", tr: "önemsememek, reddetmek", d: "Bir fikri ciddiye almamak.", ex: "She dismissed the idea as impossible.", exTr: "Fikri imkânsız diyerek reddetti." },
      { p: "verb", tr: "işten çıkarmak", d: "Resmî dilde birini kovmak.", ex: "He was dismissed for stealing.", exTr: "Hırsızlık yaptığı için işten çıkarıldı." },
      { p: "verb", tr: "(sınıfı) göndermek, dağıtmak", d: "Birinin gitmesine izin vermek.", ex: "The teacher dismissed the class early.", exTr: "Öğretmen sınıfı erken gönderdi." },
      { p: "verb", tr: "(dava) düşürmek", d: "Mahkemenin davayı reddetmesi.", ex: "The judge dismissed the case.", exTr: "Hâkim davayı düşürdü." }
    ]
  },
  "display": {
    senses: [
      { p: "verb / noun", tr: "sergilemek; sergi", d: "Bir şeyi insanların görmesi için ortaya koymak; 'on display' sergilenmekte.", ex: "The painting is on display in the museum.", exTr: "Tablo müzede sergileniyor." },
      { p: "verb", tr: "(duygu) göstermek", d: "Bir duygu ya da niteliği belli etmek.", ex: "She displayed great courage.", exTr: "Büyük bir cesaret gösterdi." },
      { p: "noun", tr: "ekran", d: "Bilgisayar ya da telefon ekranı.", ex: "The phone has a large display.", exTr: "Telefonun büyük bir ekranı var." }
    ]
  },
  "element": {
    senses: [
      { p: "noun", tr: "unsur, öğe", d: "Bir bütünün önemli parçası.", ex: "Trust is an important element of friendship.", exTr: "Güven, arkadaşlığın önemli bir unsurudur." },
      { p: "noun", tr: "(kimya) element", d: "Periyodik tablodaki temel madde.", ex: "Oxygen is a chemical element.", exTr: "Oksijen kimyasal bir elementtir." },
      { p: "noun", tr: "an element of: biraz, bir miktar", d: "Bir niteliğin küçük bir miktarı.", ex: "There is an element of truth in what he says.", exTr: "Söylediklerinde bir parça doğruluk var." },
      { p: "noun", tr: "the elements: doğa koşulları", d: "Kötü hava; rüzgâr, yağmur, soğuk.", ex: "The tent protected us from the elements.", exTr: "Çadır bizi kötü havadan korudu." }
    ]
  },
  "estimate": {
    senses: [
      { p: "noun", tr: "tahmin (/ˈestɪmət/)", d: "Bir miktarın yaklaşık hesabı.", ex: "This is only a rough estimate.", exTr: "Bu sadece kaba bir tahmin." },
      { p: "verb", tr: "tahmin etmek (/ˈestɪmeɪt/)", d: "Bir miktarı ya da değeri yaklaşık hesaplamak.", ex: "Experts estimate that the city has 16 million people.", exTr: "Uzmanlar şehrin nüfusunun 16 milyon olduğunu tahmin ediyor." }
    ],
    note: "İsim /ˈestɪmət/, fiil /ˈestɪmeɪt/ okunur."
  },
  "exhibit": {
    senses: [
      { p: "verb", tr: "sergilemek", d: "Sanat eserlerini halka göstermek.", ex: "Her photos were exhibited in London.", exTr: "Fotoğrafları Londra'da sergilendi." },
      { p: "verb", tr: "(belirti, özellik) göstermek", d: "Resmî dilde bir özelliği ortaya koymak.", ex: "The patient exhibited signs of stress.", exTr: "Hasta stres belirtileri gösterdi." },
      { p: "noun", tr: "sergi parçası; (ABD) sergi", d: "Müzede sergilenen eser ya da sergi.", ex: "Please do not touch the exhibits.", exTr: "Lütfen sergilenen eserlere dokunmayın." }
    ],
    note: "İsim hâli çoğunlukla 'exhibition'dır (sergi)."
  },
  "favor": {
    senses: [
      { p: "noun", tr: "iyilik", d: "'Do someone a favor' birine iyilik yapmak.", ex: "Could you do me a favor?", exTr: "Bana bir iyilik yapabilir misin?" },
      { p: "phrase", tr: "in favor of: lehinde, -den yana", d: "Bir şeyi desteklemek.", ex: "Most students are in favor of the new rule.", exTr: "Öğrencilerin çoğu yeni kuralı destekliyor." },
      { p: "verb", tr: "kayırmak; tercih etmek", d: "Birine ya da bir şeye öncelik vermek.", ex: "The new law favors small businesses.", exTr: "Yeni yasa küçük işletmelerin lehine." }
    ],
    note: "İngiliz İngilizcesinde 'favour' yazılır."
  },
  "fellow": {
    senses: [
      { p: "adjective", tr: "-daş (fellow students: sınıf arkadaşları)", d: "Aynı durumu paylaşan: fellow citizens = yurttaşlar.", ex: "She gets on well with her fellow students.", exTr: "Okul arkadaşlarıyla iyi anlaşıyor." },
      { p: "noun", tr: "(akademi) araştırma görevlisi, üye", d: "Bir üniversitede ya da akademide burslu araştırmacı.", ex: "He is a research fellow at Oxford.", exTr: "Oxford'da araştırma görevlisi." },
      { p: "noun", tr: "adam, herif (eski, gündelik)", d: "Eski moda gündelik dilde 'adam'.", ex: "He seems a nice fellow.", exTr: "İyi bir adama benziyor." }
    ]
  },
  "function": {
    senses: [
      { p: "noun", tr: "işlev, görev", d: "Bir şeyin ne işe yaradığı.", ex: "The function of the heart is to pump blood.", exTr: "Kalbin görevi kan pompalamaktır." },
      { p: "verb", tr: "çalışmak, işlemek", d: "Bir makinenin ya da sistemin çalışması.", ex: "The lift isn't functioning properly.", exTr: "Asansör düzgün çalışmıyor." },
      { p: "noun", tr: "(matematik, yazılım) fonksiyon", d: "Bir girdiye göre çıktı üreten kural.", ex: "Write a function that adds two numbers.", exTr: "İki sayıyı toplayan bir fonksiyon yaz." },
      { p: "noun", tr: "resmî tören, davet", d: "Resmî parti ya da tören.", ex: "The hotel hosts many social functions.", exTr: "Otel pek çok resmî davete ev sahipliği yapıyor." }
    ]
  },
  "hearing": {
    senses: [
      { p: "noun", tr: "işitme", d: "Duyabilme yetisi.", ex: "My grandfather's hearing is getting worse.", exTr: "Büyükbabamın işitmesi zayıflıyor." },
      { p: "noun", tr: "duruşma, oturum", d: "Mahkemede ya da resmî kurulda dinleme oturumu.", ex: "The court hearing is next week.", exTr: "Mahkeme duruşması gelecek hafta." }
    ]
  },
  "medium": {
    senses: [
      { p: "adjective", tr: "orta (boy, düzey)", d: "Ne büyük ne küçük: medium size.", ex: "I'd like a medium coffee, please.", exTr: "Orta boy bir kahve alabilir miyim, lütfen?" },
      { p: "noun", tr: "araç, mecra, ortam (çoğulu media)", d: "Bilginin ya da sanatın iletildiği yol.", ex: "Television is a powerful medium.", exTr: "Televizyon güçlü bir iletişim aracıdır." },
      { p: "noun", tr: "medyum", d: "Ruhlarla iletişim kurduğunu iddia eden kişi.", ex: "She visited a medium to contact her late father.", exTr: "Rahmetli babasıyla iletişim kurmak için bir medyuma gitti." }
    ],
    note: "'Medium-sized' orta büyüklükte demektir; 'media' (medya) ise 'medium'un çoğuludur."
  },
  "operation": {
    senses: [
      { p: "noun", tr: "ameliyat", d: "Cerrahın hastaya yaptığı müdahale.", ex: "She needs an operation on her knee.", exTr: "Dizinden ameliyat olması gerekiyor." },
      { p: "noun", tr: "operasyon, harekât", d: "Polis ya da ordunun planlı eylemi.", ex: "The police launched an operation to catch the gang.", exTr: "Polis çeteyi yakalamak için operasyon başlattı." },
      { p: "noun", tr: "işletme, faaliyet; çalışma", d: "Bir şirketin ya da makinenin çalışması; 'in operation' faaliyette.", ex: "The new metro line will be in operation next year.", exTr: "Yeni metro hattı gelecek yıl hizmete girecek." }
    ]
  },
  "potential": {
    senses: [
      { p: "noun", tr: "potansiyel, gizil güç", d: "Gelecekte geliştirilebilecek yetenek.", ex: "This student has great potential.", exTr: "Bu öğrencinin büyük bir potansiyeli var." },
      { p: "adjective", tr: "olası, muhtemel", d: "Gelecekte olabilecek.", ex: "We discussed the potential risks of the project.", exTr: "Projenin olası risklerini tartıştık." }
    ]
  },
  "primary": {
    senses: [
      { p: "adjective", tr: "başlıca, temel", d: "En önemli.", ex: "Our primary goal is safety.", exTr: "Başlıca hedefimiz güvenlik." },
      { p: "adjective", tr: "ilk(okul)", d: "Primary school = ilkokul (UK).", ex: "My son is in primary school.", exTr: "Oğlum ilkokulda." },
      { p: "adjective", tr: "birincil (kaynak)", d: "Doğrudan ilk elden gelen: primary source.", ex: "Historians use primary sources such as letters.", exTr: "Tarihçiler mektup gibi birincil kaynaklar kullanır." }
    ],
    note: "'Primary colours' ana renklerdir: kırmızı, sarı, mavi."
  },
  "prime": {
    senses: [
      { p: "adjective", tr: "başlıca, birinci", d: "En önemli ya da en uygun: prime suspect = baş şüpheli.", ex: "He is the prime suspect in the case.", exTr: "Davadaki baş şüpheli o." },
      { p: "noun", tr: "Prime Minister: başbakan", d: "Hükümetin başı.", ex: "The Prime Minister gave a speech.", exTr: "Başbakan bir konuşma yaptı." },
      { p: "adjective", tr: "(matematik) asal", d: "Yalnızca 1'e ve kendisine bölünen sayı.", ex: "7 is a prime number.", exTr: "7 asal bir sayıdır." },
      { p: "noun", tr: "in one's prime: en verimli çağında", d: "Bir kişinin en güçlü olduğu dönem.", ex: "The athlete is in his prime.", exTr: "Sporcu en parlak döneminde." }
    ]
  },
  "promotion": {
    senses: [
      { p: "noun", tr: "terfi", d: "İş yerinde daha üst bir pozisyona yükselme.", ex: "She got a promotion to manager.", exTr: "Müdürlüğe terfi etti." },
      { p: "noun", tr: "tanıtım, kampanya", d: "Bir ürünün satışını artırma çalışması.", ex: "The shop is running a special promotion this week.", exTr: "Mağaza bu hafta özel bir kampanya yapıyor." },
      { p: "noun", tr: "(spor) üst lige çıkma", d: "Takımın bir üst lige yükselmesi.", ex: "The team won promotion to the first division.", exTr: "Takım birinci lige yükseldi." }
    ]
  },
  "reform": {
    senses: [
      { p: "noun / verb", tr: "reform; reform yapmak", d: "Bir sistemi iyileştirmek için yapılan köklü değişiklik.", ex: "The government promised to reform the tax system.", exTr: "Hükümet vergi sisteminde reform yapma sözü verdi." },
      { p: "verb", tr: "ıslah olmak, düzelmek", d: "Kötü davranışları bırakıp düzelmek.", ex: "He promised to reform and stop drinking.", exTr: "Uslanıp içkiyi bırakacağına söz verdi." }
    ]
  },
  "sum": {
    senses: [
      { p: "noun", tr: "(para) miktar, meblağ", d: "Belirli bir miktar para.", ex: "They paid a large sum for the house.", exTr: "Ev için büyük bir para ödediler." },
      { p: "noun", tr: "toplam", d: "Sayıların toplamı.", ex: "The sum of 4 and 6 is 10.", exTr: "4 ile 6'nın toplamı 10'dur." },
      { p: "phrasal", tr: "sum up: özetlemek", d: "Ana noktaları kısaca söylemek.", ex: "To sum up, the plan has more advantages than disadvantages.", exTr: "Özetle, planın avantajları dezavantajlarından fazla." }
    ]
  },
  "tire": {
    senses: [
      { p: "verb", tr: "yorulmak, yormak", d: "Enerjisini tüketmek.", ex: "Long walks tire me out.", exTr: "Uzun yürüyüşler beni yoruyor." },
      { p: "noun", tr: "(araba) lastik (ABD)", d: "Amerikan İngilizcesinde lastik; İngiliz İngilizcesinde 'tyre'.", ex: "We had a flat tire on the highway.", exTr: "Otoyolda lastiğimiz patladı." },
      { p: "phrasal", tr: "tire of: -den bıkmak", d: "Bir şeyden usanmak.", ex: "I never tire of this song.", exTr: "Bu şarkıdan hiç bıkmam." }
    ]
  },
  "trial": {
    senses: [
      { p: "noun", tr: "yargılama, dava", d: "Mahkemede bir kişinin suçlu olup olmadığının incelenmesi.", ex: "The trial will begin next month.", exTr: "Dava gelecek ay başlayacak." },
      { p: "noun", tr: "deneme, test", d: "Bir şeyin işe yarayıp yaramadığını görmek için yapılan deneme: clinical trial.", ex: "The new drug is in clinical trials.", exTr: "Yeni ilaç klinik deneme aşamasında." },
      { p: "phrase", tr: "trial and error: deneme yanılma", d: "Farklı yolları deneyip doğruyu bulma.", ex: "I learned to cook by trial and error.", exTr: "Yemek yapmayı deneme yanılmayla öğrendim." }
    ],
    note: "'Free trial' ücretsiz deneme süresi demektir."
  },
  "will": {
    senses: [
      { p: "modal verb", tr: "-ecek (gelecek)", d: "Gelecekte olacak şeyler ve anlık kararlar için.", ex: "I'll call you tomorrow.", exTr: "Seni yarın ararım." },
      { p: "noun", tr: "irade, istek", d: "Bir şeyi yapma kararlılığı.", ex: "She has a strong will.", exTr: "Güçlü bir iradesi var." },
      { p: "noun", tr: "vasiyet(name)", d: "Kişinin ölümünden sonra mallarının ne olacağını yazdığı belge.", ex: "He left his house to his niece in his will.", exTr: "Vasiyetinde evini yeğenine bıraktı." }
    ],
    note: "Atasözü: 'Where there's a will, there's a way' (İsteyen her şeyi başarır)."
  },
  "yard": {
    senses: [
      { p: "noun", tr: "avlu; (ABD) bahçe", d: "Evin etrafındaki açık alan; İngiltere'de genelde betonlu avlu.", ex: "The children are playing in the yard.", exTr: "Çocuklar avluda oynuyor." },
      { p: "noun", tr: "yarda (yaklaşık 91 cm)", d: "İngiliz ve Amerikan uzunluk birimi.", ex: "The shop is a few hundred yards away.", exTr: "Dükkân birkaç yüz metre ötede." }
    ]
  },
  "swallow": {
    senses: [
      { p: "verb", tr: "yutmak", d: "Yiyecek ya da içeceği boğazdan aşağı geçirmek.", ex: "He swallowed the pill with some water.", exTr: "Hapı biraz suyla yuttu." },
      { p: "verb", tr: "(kabullenmek) yutmak", d: "Bir şeye inanmak ya da bir durumu sineye çekmek.", ex: "It was hard to swallow such criticism.", exTr: "Böyle bir eleştiriyi sindirmek zordu." },
      { p: "noun", tr: "kırlangıç", d: "Uzun çatal kuyruklu küçük kuş.", ex: "Swallows return to Turkey in spring.", exTr: "Kırlangıçlar ilkbaharda Türkiye'ye döner." }
    ],
    note: "Atasözü: 'One swallow doesn't make a summer' (Bir çiçekle yaz olmaz)."
  },
  "across": {
    senses: [
      { p: "preposition", tr: "karşıya, bir yandan öbür yana", d: "Bir şeyin bir tarafından diğer tarafına.", ex: "We swam across the river.", exTr: "Nehrin karşı yakasına yüzdük." },
      { p: "preposition", tr: "karşısında, öbür tarafında", d: "Bir şeyin karşı tarafında.", ex: "The bank is across the road.", exTr: "Banka yolun karşısında." },
      { p: "preposition", tr: "her yerinde, boyunca", d: "Bir alanın tamamında: across the country = ülke genelinde.", ex: "The news spread across the country.", exTr: "Haber ülke geneline yayıldı." },
      { p: "phrasal", tr: "come across: rastlamak", d: "Tesadüfen bulmak ya da karşılaşmak.", ex: "I came across an old photo of my parents.", exTr: "Annemle babamın eski bir fotoğrafına rastladım." }
    ]
  },
  "age": {
    senses: [
      { p: "noun", tr: "yaş", d: "Birinin kaç yaşında olduğu.", ex: "At the age of six, she started school.", exTr: "Altı yaşında okula başladı." },
      { p: "noun", tr: "çağ, dönem", d: "Tarihte uzun bir dönem: the Stone Age = Taş Devri.", ex: "We live in the digital age.", exTr: "Dijital çağda yaşıyoruz." },
      { p: "noun", tr: "ages: çok uzun zaman (gündelik)", d: "'For ages' uzun süredir.", ex: "I haven't seen you for ages!", exTr: "Seni uzun zamandır görmedim!" },
      { p: "verb", tr: "yaşlanmak", d: "Yaşı ilerlemek ya da yaşlı görünmek.", ex: "He has aged a lot in the last few years.", exTr: "Son birkaç yılda çok yaşlandı." }
    ]
  },
  "anyway": {
    senses: [
      { p: "adverb", tr: "yine de", d: "Bir engele rağmen.", ex: "It was raining, but we went out anyway.", exTr: "Yağmur yağıyordu ama yine de dışarı çıktık." },
      { p: "adverb", tr: "neyse, her neyse", d: "Konuyu değiştirmek ya da sohbeti bitirmek için.", ex: "Anyway, I have to go now. See you!", exTr: "Neyse, şimdi gitmem lazım. Görüşürüz!" },
      { p: "adverb", tr: "zaten", d: "Bir bilgiyi önemsizleştirmek için.", ex: "Don't worry about the ticket; I wasn't going to go anyway.", exTr: "Bilet için dert etme; zaten gitmeyecektim." }
    ]
  },
  "around": {
    senses: [
      { p: "preposition", tr: "etrafında, çevresinde", d: "Bir şeyin her yanında.", ex: "We sat around the table.", exTr: "Masanın etrafına oturduk." },
      { p: "adverb", tr: "yaklaşık, civarında", d: "Bir sayıdan ya da zamandan önce 'about'.", ex: "I'll be there around six.", exTr: "Saat altı civarında orada olurum." },
      { p: "adverb", tr: "oraya buraya, ortalıkta", d: "Farklı yerlere ya da belirli bir yerde.", ex: "Is there a cash machine around here?", exTr: "Buralarda bir bankamatik var mı?" }
    ]
  },
  "as": {
    senses: [
      { p: "preposition", tr: "olarak", d: "Bir görevi ya da rolü bildirir.", ex: "She works as a nurse.", exTr: "Hemşire olarak çalışıyor." },
      { p: "conjunction", tr: "-iken, -dığı sırada", d: "İki olayın aynı anda olduğunu gösterir.", ex: "The phone rang as I was leaving.", exTr: "Tam çıkarken telefon çaldı." },
      { p: "conjunction", tr: "çünkü, -diği için", d: "Neden bildirir (because'dan daha resmî).", ex: "As it was late, we took a taxi.", exTr: "Geç olduğu için taksiye bindik." },
      { p: "phrase", tr: "as ... as: kadar (eşitlik)", d: "Karşılaştırmada eşitlik: as tall as = kadar uzun.", ex: "He is as tall as his father.", exTr: "Babası kadar uzun." }
    ],
    note: "'Like' bir şeye benzemek, 'as' bir rol üstlenmek demektir: He works as a doctor (doktor olarak çalışıyor) / He talks like a doctor (doktor gibi konuşuyor)."
  },
  "clean": {
    senses: [
      { p: "verb", tr: "temizlemek", d: "Kiri ya da tozu gidermek.", ex: "I clean my room every Saturday.", exTr: "Her cumartesi odamı temizlerim." },
      { p: "adjective", tr: "temiz", d: "Kirli olmayan.", ex: "Are your hands clean?", exTr: "Ellerin temiz mi?" },
      { p: "adjective", tr: "(enerji) temiz; sabıkasız", d: "Çevreyi kirletmeyen ya da suç kaydı olmayan.", ex: "Solar power is a source of clean energy.", exTr: "Güneş enerjisi temiz bir enerji kaynağıdır." }
    ]
  },
  "comment": {
    senses: [
      { p: "noun / verb", tr: "yorum; yorum yapmak (comment on)", d: "Bir konu hakkında söylenen düşünce.", ex: "He didn't want to comment on the decision.", exTr: "Karar hakkında yorum yapmak istemedi." },
      { p: "phrase", tr: "No comment: Yorum yok", d: "Gazetecilere açıklama yapmamak için söylenir.", ex: "When the reporters asked him, he said, 'No comment.'", exTr: "Gazeteciler sorduğunda 'Yorum yok' dedi." }
    ]
  },
  "dress": {
    senses: [
      { p: "verb", tr: "giyinmek, giydirmek", d: "Kıyafetlerini giymek; 'get dressed' daha yaygındır.", ex: "I got dressed quickly and left.", exTr: "Hızlıca giyinip çıktım." },
      { p: "noun", tr: "elbise", d: "Kadınların giydiği tek parça giysi.", ex: "She bought a red dress for the party.", exTr: "Parti için kırmızı bir elbise aldı." },
      { p: "noun", tr: "kıyafet, giyim tarzı", d: "Belirli bir tarzdaki giysiler: formal dress.", ex: "Formal dress is required at the dinner.", exTr: "Akşam yemeğinde resmî kıyafet zorunlu." }
    ]
  },
  "either": {
    senses: [
      { p: "determiner", tr: "ikisinden biri, herhangi biri", d: "İki şeyden hangisi olursa.", ex: "You can sit on either side.", exTr: "İki taraftan istediğine oturabilirsin." },
      { p: "phrase", tr: "either ... or: ya ... ya da", d: "İki seçenek sunar.", ex: "We can either walk or take the bus.", exTr: "Ya yürüyebiliriz ya da otobüse binebiliriz." },
      { p: "adverb", tr: "(olumsuz) de, da", d: "Olumsuz cümle sonunda 'too' yerine.", ex: "I don't like coffee, and my sister doesn't either.", exTr: "Ben kahve sevmem, kız kardeşim de sevmez." }
    ],
    note: "Olumlu cümlede 'too', olumsuz cümlede 'either' kullanılır: I like it too. / I don't like it either."
  },
  "final": {
    senses: [
      { p: "adjective", tr: "son, sonuncu", d: "Bir dizideki en son.", ex: "This is your final chance.", exTr: "Bu senin son şansın." },
      { p: "noun", tr: "final (maç)", d: "Bir turnuvanın son maçı.", ex: "Our team reached the final.", exTr: "Takımımız finale kaldı." },
      { p: "noun", tr: "finals: final sınavları", d: "Dönem ya da yıl sonu sınavları.", ex: "I'm studying for my finals.", exTr: "Final sınavlarıma çalışıyorum." },
      { p: "adjective", tr: "kesin, değişmez", d: "Değiştirilemeyecek karar: the judge's decision is final.", ex: "The referee's decision is final.", exTr: "Hakemin kararı kesindir." }
    ]
  },
  "focus": {
    senses: [
      { p: "verb", tr: "odaklanmak (focus on)", d: "Dikkatini bir şeye vermek.", ex: "Turn off your phone and focus on your work.", exTr: "Telefonunu kapat ve işine odaklan." },
      { p: "noun", tr: "odak, ağırlık noktası", d: "Bir konunun ya da çalışmanın merkezi.", ex: "The main focus of the course is speaking.", exTr: "Dersin ana odağı konuşma." },
      { p: "noun / verb", tr: "(görüntü) net; netlemek", d: "'In focus' net, 'out of focus' bulanık.", ex: "The photo is out of focus.", exTr: "Fotoğraf bulanık." }
    ]
  },
  "help": {
    senses: [
      { p: "verb / noun", tr: "yardım etmek; yardım", d: "Birinin işini kolaylaştırmak.", ex: "Can you help me carry these bags?", exTr: "Bu çantaları taşımama yardım eder misin?" },
      { p: "phrase", tr: "can't help + V-ing: kendini alamamak", d: "Bir şeyi yapmaktan kendini tutamamak.", ex: "I couldn't help laughing.", exTr: "Gülmekten kendimi alamadım." },
      { p: "phrase", tr: "Help yourself: Buyur, kendin al", d: "Misafire yiyecek ikram ederken.", ex: "Help yourself to some cake.", exTr: "Buyur, pastadan al." }
    ]
  },
  "hope": {
    senses: [
      { p: "verb", tr: "ummak, umut etmek", d: "Bir şeyin olmasını istemek ve beklemek.", ex: "I hope you feel better soon.", exTr: "Umarım yakında iyileşirsin." },
      { p: "noun", tr: "umut", d: "İyi bir şeyin olacağına dair beklenti.", ex: "There is still hope.", exTr: "Hâlâ umut var." },
      { p: "phrase", tr: "I hope so / I hope not: Umarım öyledir / Umarım değildir", d: "Kısa cevap kalıpları.", ex: "'Will it be sunny tomorrow?' 'I hope so.'", exTr: "'Yarın hava güneşli olacak mı?' 'Umarım.'" }
    ],
    note: "'Hope' gerçekleşebilecek, 'wish' çoğunlukla gerçekleşmesi zor ya da imkânsız şeyler içindir: I hope you pass. / I wish I were taller."
  },
  "little": {
    senses: [
      { p: "adjective", tr: "küçük", d: "Küçük ve çoğunlukla sevimli.", ex: "They live in a little house by the sea.", exTr: "Deniz kenarında küçük bir evde yaşıyorlar." },
      { p: "determiner", tr: "a little: biraz", d: "Sayılamayan isimlerle olumlu 'biraz'.", ex: "Can I have a little milk in my tea?", exTr: "Çayıma biraz süt koyabilir miyim?" },
      { p: "determiner", tr: "little: çok az (neredeyse hiç)", d: "'A' olmadan olumsuz anlam taşır.", ex: "There is little hope of finding him.", exTr: "Onu bulma umudu çok az." }
    ],
    note: "'A little' olumlu (biraz var), 'little' olumsuzdur (neredeyse yok). Sayılabilir isimlerde 'a few / few' kullanılır."
  },
  "need": {
    senses: [
      { p: "verb", tr: "ihtiyaç duymak, gerekmek", d: "Bir şeyin gerekli olması.", ex: "I need a new phone.", exTr: "Yeni bir telefona ihtiyacım var." },
      { p: "verb", tr: "need to V1: -mesi gerekmek", d: "Zorunluluk bildirir.", ex: "You need to sign here.", exTr: "Buraya imza atman gerekiyor." },
      { p: "noun", tr: "ihtiyaç", d: "Gerekli olan şey; 'in need' muhtaç.", ex: "The charity helps families in need.", exTr: "Hayır kurumu muhtaç ailelere yardım ediyor." }
    ],
    note: "'Don't need to' (gerek yok) ile 'mustn't' (yasak) farklıdır."
  },
  "please": {
    senses: [
      { p: "adverb", tr: "lütfen", d: "Kibar rica ya da teklif.", ex: "Please close the window.", exTr: "Lütfen pencereyi kapat." },
      { p: "verb", tr: "memnun etmek", d: "Birini mutlu etmek.", ex: "It's hard to please everyone.", exTr: "Herkesi memnun etmek zor." },
      { p: "adjective", tr: "pleased: memnun", d: "'Pleased to meet you' tanıştığıma memnun oldum.", ex: "Pleased to meet you.", exTr: "Tanıştığımıza memnun oldum." }
    ]
  },
  "promise": {
    senses: [
      { p: "verb / noun", tr: "söz vermek; söz", d: "Bir şeyi kesinlikle yapacağını söylemek.", ex: "I promise I won't be late again.", exTr: "Söz veriyorum, bir daha geç kalmayacağım." },
      { p: "noun", tr: "gelecek vaat etme, umut", d: "'Show promise' başarılı olacağının işaretlerini göstermek.", ex: "The young player shows great promise.", exTr: "Genç oyuncu büyük umut vaat ediyor." }
    ],
    note: "'Keep a promise' sözünü tutmak, 'break a promise' sözünden dönmek demektir."
  },
  "research": {
    senses: [
      { p: "noun", tr: "araştırma (sayılamaz)", d: "Bilimsel ya da ayrıntılı inceleme.", ex: "She is doing research on bees.", exTr: "Arılar üzerine araştırma yapıyor." },
      { p: "verb", tr: "araştırmak", d: "Bir konuyu ayrıntılı incelemek.", ex: "Research the company before the interview.", exTr: "Mülakattan önce şirketi araştır." }
    ],
    note: "'Research' sayılamaz: a research değil 'a piece of research' ya da 'a study' denir; 'researches' yerine 'research' kullanılır."
  },
  "search": {
    senses: [
      { p: "verb", tr: "aramak (search for)", d: "Bir şeyi bulmaya çalışmak.", ex: "I'm searching for my keys.", exTr: "Anahtarlarımı arıyorum." },
      { p: "verb", tr: "(bir yeri, kişiyi) aramak, didik didik etmek", d: "'Search + yer/kişi' orayı aramak; aranan şey 'for' ile gelir.", ex: "The police searched the house.", exTr: "Polis evi aradı." },
      { p: "noun", tr: "arama", d: "Bir şeyi bulma çabası: internet search.", ex: "A quick search online will give you the answer.", exTr: "İnternette kısa bir arama sana cevabı verir." }
    ],
    note: "'Search the room' (odayı aramak) ile 'search for the key' (anahtarı aramak) farklıdır."
  },
  "survey": {
    senses: [
      { p: "noun / verb", tr: "anket; anket yapmak", d: "İnsanlara sorular sorarak bilgi toplama.", ex: "A survey of 1,000 students was carried out.", exTr: "1.000 öğrenciyle bir anket yapıldı." },
      { p: "noun / verb", tr: "inceleme, ekspertiz; incelemek", d: "Bir binanın ya da arazinin incelenmesi.", ex: "We had a survey done before buying the house.", exTr: "Evi almadan önce ekspertiz yaptırdık." },
      { p: "verb", tr: "(geniş bir alana) göz gezdirmek", d: "Bir yeri ya da durumu baştan sona bakmak.", ex: "She surveyed the room before she sat down.", exTr: "Oturmadan önce odaya şöyle bir göz gezdirdi." }
    ]
  },
  "target": {
    senses: [
      { p: "noun", tr: "hedef (ulaşılmak istenen)", d: "Ulaşılmak istenen sayı ya da sonuç.", ex: "Our target is to sell 500 tickets.", exTr: "Hedefimiz 500 bilet satmak." },
      { p: "noun", tr: "hedef, nişangâh", d: "Atış yapılan nesne ya da saldırı hedefi.", ex: "He hit the centre of the target.", exTr: "Hedefin tam ortasını vurdu." },
      { p: "verb", tr: "hedeflemek, yönelik olmak", d: "Belirli bir gruba yöneltmek.", ex: "The advert targets young people.", exTr: "Reklam gençlere yönelik." }
    ]
  },
  "team": {
    senses: [
      { p: "noun", tr: "takım", d: "Spor yapan oyuncu grubu.", ex: "Which team do you support?", exTr: "Hangi takımı tutuyorsun?" },
      { p: "noun", tr: "ekip", d: "Birlikte çalışan insanlar.", ex: "She works in a team of five people.", exTr: "Beş kişilik bir ekipte çalışıyor." },
      { p: "phrasal", tr: "team up (with): güçlerini birleştirmek", d: "Bir amaç için birlikte çalışmaya başlamak.", ex: "The two companies teamed up to build the app.", exTr: "İki şirket uygulamayı geliştirmek için güçlerini birleştirdi." }
    ]
  },
  "visit": {
    senses: [
      { p: "verb / noun", tr: "ziyaret etmek; ziyaret", d: "Birini görmeye ya da bir yeri gezmeye gitmek.", ex: "We visited my uncle in Trabzon.", exTr: "Trabzon'daki amcamı ziyaret ettik." },
      { p: "verb", tr: "(siteyi) ziyaret etmek", d: "Bir web sitesine girmek.", ex: "Visit our website for more information.", exTr: "Daha fazla bilgi için web sitemizi ziyaret edin." }
    ]
  },
  "welcome": {
    senses: [
      { p: "exclamation", tr: "Hoş geldiniz!", d: "Gelen birini karşılarken söylenir.", ex: "Welcome to our home!", exTr: "Evimize hoş geldiniz!" },
      { p: "verb", tr: "karşılamak; memnuniyetle karşılamak", d: "Birini ya da bir fikri sevinçle kabul etmek.", ex: "We welcome your suggestions.", exTr: "Önerilerinizi memnuniyetle karşılıyoruz." },
      { p: "phrase", tr: "You're welcome: Rica ederim", d: "'Thank you'ya verilen cevap.", ex: "'Thanks for your help.' 'You're welcome.'", exTr: "'Yardımın için teşekkürler.' 'Rica ederim.'" }
    ]
  },
  "hall": {
    senses: [
      { p: "noun", tr: "salon", d: "Toplantı, konser ya da sınav için büyük oda: concert hall.", ex: "The exam will be held in the main hall.", exTr: "Sınav ana salonda yapılacak." },
      { p: "noun", tr: "antre, koridor", d: "Evin girişindeki alan.", ex: "Leave your shoes in the hall.", exTr: "Ayakkabılarını antrede bırak." },
      { p: "noun", tr: "(UK) yurt (hall of residence)", d: "Üniversite yurdu.", ex: "First-year students usually live in halls.", exTr: "Birinci sınıf öğrencileri genellikle yurtta kalır." }
    ]
  },
  "wood": {
    senses: [
      { p: "noun", tr: "tahta, ahşap; odun", d: "Ağaçtan elde edilen malzeme.", ex: "The table is made of wood.", exTr: "Masa ahşaptan yapılmış." },
      { p: "noun", tr: "woods: koru, küçük orman", d: "Ağaçlık alan.", ex: "We went for a walk in the woods.", exTr: "Koruda yürüyüşe çıktık." }
    ]
  },
  "expert": {
    senses: [
      { p: "noun", tr: "uzman", d: "Bir konuda çok bilgili kişi (expert in/on).", ex: "She is an expert on climate change.", exTr: "İklim değişikliği konusunda bir uzman." },
      { p: "adjective", tr: "uzman, usta; uzmanca", d: "Çok bilgili ve becerili.", ex: "We need expert advice.", exTr: "Uzman tavsiyesine ihtiyacımız var." }
    ]
  },
  "vehicle": {
    senses: [
      { p: "noun", tr: "araç, taşıt", d: "Araba, otobüs, kamyon gibi taşıt.", ex: "Electric vehicles are becoming more popular.", exTr: "Elektrikli araçlar giderek yaygınlaşıyor." },
      { p: "noun", tr: "araç, vasıta (mecaz)", d: "Bir şeyi ifade etmenin ya da yapmanın yolu.", ex: "Music is a vehicle for expressing emotions.", exTr: "Müzik duyguları ifade etmenin bir aracıdır." }
    ]
  },
  "absorb": {
    senses: [
      { p: "verb", tr: "emmek, soğurmak", d: "Sıvıyı, ısıyı ya da gazı içine çekmek.", ex: "Plants absorb water through their roots.", exTr: "Bitkiler suyu kökleriyle emer." },
      { p: "verb", tr: "(bilgi) özümsemek, kavramak", d: "Bilgiyi öğrenip anlamak.", ex: "It's hard to absorb so much information in one day.", exTr: "Bir günde bu kadar çok bilgiyi özümsemek zor." },
      { p: "adjective", tr: "absorbed (in): -e dalmış", d: "Bir şeye tamamen kendini vermiş.", ex: "He was so absorbed in his book that he didn't hear me.", exTr: "Kitabına o kadar dalmıştı ki beni duymadı." }
    ]
  },
  "advocate": {
    senses: [
      { p: "verb", tr: "savunmak, desteklemek (/ˈædvəkeɪt/)", d: "Bir fikri ya da politikayı açıkça desteklemek.", ex: "The report advocates more investment in public transport.", exTr: "Rapor toplu taşımaya daha fazla yatırım yapılmasını savunuyor." },
      { p: "noun", tr: "savunucu, destekçi (/ˈædvəkət/)", d: "Bir fikrin ya da grubun savunucusu.", ex: "She is a strong advocate of women's rights.", exTr: "Kadın haklarının güçlü bir savunucusu." },
      { p: "noun", tr: "avukat (bazı ülkelerde)", d: "Mahkemede savunma yapan hukukçu.", ex: "The advocate presented the case in court.", exTr: "Avukat davayı mahkemede sundu." }
    ],
    note: "Fiil olarak 'advocate' doğrudan nesne alır (advocate a policy); 'advocate for' da kullanılır."
  },
  "attribute": {
    senses: [
      { p: "verb", tr: "(attribute to) -e bağlamak, atfetmek (/əˈtrɪbjuːt/)", d: "Bir sonucun nedenini bir şeye bağlamak.", ex: "She attributes her success to hard work.", exTr: "Başarısını sıkı çalışmaya bağlıyor." },
      { p: "noun", tr: "özellik, nitelik (/ˈætrɪbjuːt/)", d: "Bir kişinin ya da şeyin niteliği.", ex: "Patience is an important attribute for a teacher.", exTr: "Sabır, bir öğretmen için önemli bir özelliktir." }
    ],
    note: "Fiil /əˈtrɪbjuːt/, isim /ˈætrɪbjuːt/ okunur."
  },
  "awkward": {
    senses: [
      { p: "adjective", tr: "garip, rahatsız edici (an)", d: "Utanç ya da gerginlik yaratan.", ex: "There was an awkward silence after his joke.", exTr: "Şakasından sonra garip bir sessizlik oldu." },
      { p: "adjective", tr: "zor, zahmetli", d: "Ele alınması ya da kullanılması güç.", ex: "The box is an awkward shape to carry.", exTr: "Kutunun şekli taşımaya elverişsiz." },
      { p: "adjective", tr: "beceriksiz, sakar", d: "Rahat ve doğal hareket edemeyen.", ex: "He felt awkward at his first party.", exTr: "İlk partisinde kendini tuhaf ve rahatsız hissetti." }
    ]
  },
  "bid": {
    senses: [
      { p: "noun / verb", tr: "teklif; teklif vermek", d: "Açık artırmada ya da ihalede önerilen fiyat.", ex: "She bid £200 for the painting.", exTr: "Tabloya 200 sterlin teklif verdi." },
      { p: "noun", tr: "girişim, çaba", d: "Bir şeyi elde etme çabası: in a bid to = -mek amacıyla.", ex: "The city made a bid to host the Olympics.", exTr: "Şehir Olimpiyatlara ev sahipliği yapmak için aday oldu." }
    ]
  },
  "breed": {
    senses: [
      { p: "verb", tr: "(hayvan) yetiştirmek; çiftleşip çoğalmak", d: "Hayvanları üretmek ya da hayvanların yavrulaması.", ex: "Birds breed in the spring.", exTr: "Kuşlar ilkbaharda ürer." },
      { p: "noun", tr: "cins, ırk (hayvan)", d: "Bir hayvan türünün özel cinsi.", ex: "What breed is your dog?", exTr: "Köpeğin hangi cins?" },
      { p: "verb", tr: "(duygu, durum) doğurmak, yol açmak", d: "Bir şeyin ortaya çıkmasına neden olmak.", ex: "Poverty can breed crime.", exTr: "Yoksulluk suça zemin hazırlayabilir." }
    ]
  },
  "concentration": {
    senses: [
      { p: "noun", tr: "yoğunluk, derişim", d: "Bir maddenin başka bir madde içindeki miktarı.", ex: "The concentration of salt in the sea is high.", exTr: "Denizdeki tuz yoğunluğu yüksektir." },
      { p: "noun", tr: "dikkat, odaklanma", d: "Dikkatini bir şeye verme yeteneği.", ex: "Noise affects my concentration.", exTr: "Gürültü dikkatimi dağıtıyor." },
      { p: "noun", tr: "yoğunlaşma, toplanma", d: "Bir şeyin bir yerde toplanması.", ex: "There is a high concentration of factories in this area.", exTr: "Bu bölgede fabrikalar yoğunlaşmış durumda." }
    ]
  },
  "consent": {
    senses: [
      { p: "noun", tr: "onay, rıza", d: "Bir şeyin yapılmasına izin verme.", ex: "You need your parents' consent to go on the trip.", exTr: "Geziye gitmek için ailenin onayı gerekiyor." },
      { p: "verb", tr: "onay vermek, razı olmak (consent to)", d: "Resmî olarak kabul etmek.", ex: "He finally consented to the operation.", exTr: "Sonunda ameliyata razı oldu." }
    ]
  },
  "conservative": {
    senses: [
      { p: "adjective", tr: "tutucu, muhafazakâr", d: "Değişime karşı, geleneklere bağlı.", ex: "My grandparents have very conservative views.", exTr: "Büyükannemle büyükbabamın çok tutucu görüşleri var." },
      { p: "adjective", tr: "ihtiyatlı, düşük (tahmin)", d: "Bir tahminde temkinli, abartısız.", ex: "Even a conservative estimate puts the cost at $1 million.", exTr: "En temkinli tahmin bile maliyeti 1 milyon dolar olarak gösteriyor." },
      { p: "adjective / noun", tr: "(UK) Muhafazakâr Parti'ye ait", d: "Büyük harfle Conservative, İngiltere'deki parti.", ex: "She votes Conservative.", exTr: "Muhafazakâr Parti'ye oy veriyor." }
    ]
  },
  "debate": {
    senses: [
      { p: "noun / verb", tr: "tartışma; tartışmak", d: "Bir konuda farklı görüşlerin tartışılması.", ex: "There is a lot of debate about online learning.", exTr: "Çevrim içi öğrenme hakkında çok tartışma var." },
      { p: "noun", tr: "münazara", d: "Kurallı, resmî tartışma.", ex: "Our school won the national debate competition.", exTr: "Okulumuz ulusal münazara yarışmasını kazandı." },
      { p: "verb", tr: "(kendi içinde) tartmak, düşünmek", d: "Bir şeyi yapıp yapmamayı düşünmek.", ex: "I'm debating whether to buy a new laptop.", exTr: "Yeni bir dizüstü bilgisayar alıp almamayı düşünüyorum." }
    ]
  },
  "desperate": {
    senses: [
      { p: "adjective", tr: "çaresiz, umutsuz", d: "Çok kötü bir durumda ve umudunu yitirmiş.", ex: "The refugees were in a desperate situation.", exTr: "Mülteciler çaresiz bir durumdaydı." },
      { p: "adjective", tr: "(desperate for/to) çok istekli, can atan", d: "Bir şeye çok ihtiyaç duyan ya da çok isteyen.", ex: "I'm desperate for a cup of coffee.", exTr: "Bir fincan kahve için can atıyorum." },
      { p: "adjective", tr: "umutsuzca yapılan, son çare", d: "Başka yol kalmadığı için yapılan.", ex: "He made a desperate attempt to save the company.", exTr: "Şirketi kurtarmak için son bir umutsuz girişimde bulundu." }
    ]
  },
  "engage": {
    senses: [
      { p: "verb", tr: "(engage in) katılmak, ... yapmak", d: "Bir etkinliğin içinde yer almak.", ex: "Students should engage in class discussions.", exTr: "Öğrenciler sınıf tartışmalarına katılmalı." },
      { p: "verb", tr: "ilgisini çekmek", d: "Birinin dikkatini ve ilgisini tutmak.", ex: "A good teacher knows how to engage students.", exTr: "İyi bir öğretmen öğrencilerin ilgisini nasıl çekeceğini bilir." },
      { p: "adjective", tr: "engaged: nişanlı", d: "Evlenmek üzere söz vermiş.", ex: "They got engaged in June.", exTr: "Haziranda nişanlandılar." }
    ]
  },
  "examination": {
    senses: [
      { p: "noun", tr: "sınav (resmî)", d: "'Exam'in resmî hâli.", ex: "The examination lasts three hours.", exTr: "Sınav üç saat sürüyor." },
      { p: "noun", tr: "muayene", d: "Doktorun hastayı incelemesi.", ex: "The doctor carried out a medical examination.", exTr: "Doktor tıbbi muayene yaptı." },
      { p: "noun", tr: "inceleme", d: "Bir şeyin dikkatle incelenmesi.", ex: "On closer examination, the painting was a fake.", exTr: "Daha yakından incelenince tablonun sahte olduğu anlaşıldı." }
    ]
  },
  "gear": {
    senses: [
      { p: "noun", tr: "teçhizat, malzeme", d: "Belirli bir etkinlik için gereken araç ve kıyafetler (sayılamaz).", ex: "Don't forget your camping gear.", exTr: "Kamp malzemelerini unutma." },
      { p: "noun", tr: "vites", d: "Arabada hızı ayarlayan düzenek.", ex: "Change into second gear.", exTr: "İkinci vitese geç." },
      { p: "phrasal", tr: "be geared to/towards: -e yönelik olmak", d: "Belirli bir amaç ya da kitle için hazırlanmak.", ex: "The course is geared towards beginners.", exTr: "Kurs yeni başlayanlara yönelik." }
    ]
  },
  "govern": {
    senses: [
      { p: "verb", tr: "yönetmek", d: "Bir ülkeyi ya da kurumu idare etmek.", ex: "The country is governed by a coalition.", exTr: "Ülke bir koalisyon tarafından yönetiliyor." },
      { p: "verb", tr: "belirlemek, düzenlemek", d: "Bir şeyin nasıl olacağını kontrol etmek.", ex: "Strict rules govern the use of animals in research.", exTr: "Araştırmalarda hayvan kullanımı katı kurallara tabidir." }
    ],
    note: "İsimleri 'government' (hükümet) ve 'governor' (vali)'dür."
  },
  "highlight": {
    senses: [
      { p: "verb", tr: "vurgulamak, dikkat çekmek", d: "Bir şeyin önemini öne çıkarmak.", ex: "The report highlights the need for more teachers.", exTr: "Rapor daha fazla öğretmene duyulan ihtiyacı vurguluyor." },
      { p: "noun", tr: "en güzel an, öne çıkan kısım", d: "Bir olayın en ilginç ya da en iyi bölümü.", ex: "The highlight of our trip was the hot-air balloon ride.", exTr: "Gezimizin en güzel anı sıcak hava balonu turuydu." },
      { p: "verb", tr: "(metni) işaretlemek", d: "Fosforlu kalemle ya da bilgisayarda metni renklendirmek.", ex: "Highlight the key words in the text.", exTr: "Metindeki anahtar kelimeleri işaretle." }
    ]
  },
  "immediate": {
    senses: [
      { p: "adjective", tr: "anında, acil", d: "Hemen olan ya da hemen gereken.", ex: "The problem needs immediate attention.", exTr: "Sorun acil ilgi gerektiriyor." },
      { p: "adjective", tr: "yakın (aile, çevre)", d: "En yakın: immediate family = birinci derece aile.", ex: "Only immediate family attended the wedding.", exTr: "Düğüne yalnızca birinci derece aile katıldı." },
      { p: "adjective", tr: "doğrudan", d: "Arada başka bir şey olmadan.", ex: "The immediate cause of the accident was ice on the road.", exTr: "Kazanın doğrudan nedeni yoldaki buzdu." }
    ]
  },
  "institute": {
    senses: [
      { p: "noun", tr: "enstitü, kurum", d: "Araştırma ya da eğitim kurumu.", ex: "He works at a research institute.", exTr: "Bir araştırma enstitüsünde çalışıyor." },
      { p: "verb", tr: "başlatmak, uygulamaya koymak", d: "Resmî dilde bir sistem ya da kural getirmek.", ex: "The school instituted a new dress code.", exTr: "Okul yeni bir kıyafet kuralı getirdi." }
    ]
  },
  "integrity": {
    senses: [
      { p: "noun", tr: "dürüstlük, ahlaki bütünlük", d: "Güçlü ahlaki ilkelere sahip olma.", ex: "She is a woman of great integrity.", exTr: "Son derece dürüst bir kadın." },
      { p: "noun", tr: "bütünlük, sağlamlık", d: "Bir şeyin bütün ve zarar görmemiş olması.", ex: "The earthquake damaged the structural integrity of the building.", exTr: "Deprem binanın yapısal bütünlüğüne zarar verdi." }
    ],
    note: "'Academic integrity' akademik dürüstlük demektir: intihal yapmamak, kaynak göstermek."
  },
  "intelligence": {
    senses: [
      { p: "noun", tr: "zekâ", d: "Öğrenme, anlama ve düşünme yeteneği.", ex: "Artificial intelligence is changing many jobs.", exTr: "Yapay zekâ pek çok mesleği değiştiriyor." },
      { p: "noun", tr: "istihbarat", d: "Devletin gizli bilgi toplama faaliyeti ya da bu birim.", ex: "He worked for military intelligence.", exTr: "Askeri istihbaratta çalıştı." }
    ]
  },
  "joint": {
    senses: [
      { p: "adjective", tr: "ortak", d: "İki ya da daha fazla kişiye ait ya da onlarca yapılan.", ex: "They opened a joint bank account.", exTr: "Ortak bir banka hesabı açtılar." },
      { p: "noun", tr: "eklem", d: "Kemiklerin birleştiği yer.", ex: "My knee joint hurts when it's cold.", exTr: "Hava soğuyunca diz eklemim ağrıyor." },
      { p: "noun", tr: "bağlantı yeri, ek", d: "İki parçanın birleştiği nokta.", ex: "Water was leaking from a joint in the pipe.", exTr: "Borunun bir ek yerinden su sızıyordu." }
    ]
  },
  "liberal": {
    senses: [
      { p: "adjective", tr: "özgürlükçü, hoşgörülü", d: "Farklı görüş ve yaşam tarzlarına saygılı.", ex: "She has liberal views on education.", exTr: "Eğitim konusunda özgürlükçü görüşleri var." },
      { p: "adjective", tr: "(siyaset) liberal", d: "Bireysel özgürlükleri ve piyasa ekonomisini savunan.", ex: "The Liberal Party won ten seats.", exTr: "Liberal Parti on sandalye kazandı." },
      { p: "adjective", tr: "bol, cömert", d: "Bol miktarda verilen.", ex: "Add a liberal amount of salt.", exTr: "Bolca tuz ekle." },
      { p: "phrase", tr: "liberal arts: temel bilimler ve sanatlar", d: "Edebiyat, tarih, felsefe gibi genel eğitim alanları.", ex: "She studied liberal arts at university.", exTr: "Üniversitede beşerî bilimler ve sanatlar okudu." }
    ]
  },
  "living": {
    senses: [
      { p: "noun", tr: "geçim", d: "'Earn/make a living' geçimini sağlamak.", ex: "What do you do for a living?", exTr: "Geçimini nasıl sağlıyorsun? (Ne iş yapıyorsun?)" },
      { p: "adjective", tr: "yaşayan, canlı", d: "Hayatta olan.", ex: "He is one of the greatest living writers.", exTr: "Yaşayan en büyük yazarlardan biri." },
      { p: "noun", tr: "yaşam (koşulları)", d: "'Cost of living' hayat pahalılığı; 'standard of living' yaşam standardı.", ex: "The cost of living has risen sharply.", exTr: "Hayat pahalılığı keskin bir şekilde arttı." }
    ]
  },
  "overall": {
    senses: [
      { p: "adverb", tr: "genel olarak, genelde", d: "Her şey düşünüldüğünde.", ex: "Overall, I enjoyed the course.", exTr: "Genel olarak dersten keyif aldım." },
      { p: "adjective", tr: "genel, toplam", d: "Her şeyi kapsayan.", ex: "The overall cost was lower than expected.", exTr: "Toplam maliyet beklenenden düşüktü." },
      { p: "noun", tr: "overalls: tulum, iş önlüğü", d: "Kıyafetlerin üstüne giyilen koruyucu giysi.", ex: "The painter was wearing white overalls.", exTr: "Boyacı beyaz bir tulum giyiyordu." }
    ]
  },
  "parallel": {
    senses: [
      { p: "adjective", tr: "paralel, koşut", d: "Aynı yönde ilerleyip birbirine değmeyen.", ex: "The road runs parallel to the river.", exTr: "Yol nehre paralel uzanıyor." },
      { p: "noun", tr: "benzerlik", d: "İki şey arasındaki benzerlik: draw a parallel = benzerlik kurmak.", ex: "There are clear parallels between the two stories.", exTr: "İki hikâye arasında açık benzerlikler var." },
      { p: "adjective", tr: "eş zamanlı (parallel to)", d: "Aynı anda gerçekleşen.", ex: "The computer can run several tasks in parallel.", exTr: "Bilgisayar birkaç görevi aynı anda çalıştırabiliyor." }
    ]
  },
  "pose": {
    senses: [
      { p: "verb", tr: "(sorun, tehdit) oluşturmak", d: "Bir sorun ya da tehlike yaratmak: pose a threat.", ex: "Air pollution poses a serious risk to health.", exTr: "Hava kirliliği sağlık için ciddi bir risk oluşturuyor." },
      { p: "verb / noun", tr: "poz vermek; poz", d: "Fotoğraf ya da resim için belirli bir duruş almak.", ex: "We posed for a photo in front of the tower.", exTr: "Kulenin önünde fotoğraf için poz verdik." },
      { p: "verb", tr: "(soru) sormak, ortaya atmak", d: "Resmî dilde bir soru ortaya koymak.", ex: "The article poses an important question.", exTr: "Makale önemli bir soru ortaya atıyor." }
    ]
  },
  "rank": {
    senses: [
      { p: "noun", tr: "rütbe, mevki", d: "Ordu ya da kurumdaki konum.", ex: "He reached the rank of general.", exTr: "General rütbesine ulaştı." },
      { p: "verb", tr: "sıralamak; sıralamada yer almak", d: "Bir listede belirli bir yerde olmak.", ex: "The university is ranked among the top 100 in the world.", exTr: "Üniversite dünyada ilk 100 arasında yer alıyor." },
      { p: "noun", tr: "ranks: saflar, üyeler", d: "Bir grubun üyeleri.", ex: "She rose through the ranks to become CEO.", exTr: "Kademe kademe yükselerek genel müdür oldu." }
    ]
  },
  "regard": {
    senses: [
      { p: "verb", tr: "(regard as) saymak, görmek", d: "Birini ya da bir şeyi belirli bir şekilde değerlendirmek.", ex: "He is regarded as one of the best players.", exTr: "En iyi oyunculardan biri olarak görülüyor." },
      { p: "noun", tr: "saygı, itibar", d: "Birine duyulan saygı: hold in high regard.", ex: "She is held in high regard by her colleagues.", exTr: "Meslektaşları ona büyük saygı duyuyor." },
      { p: "phrase", tr: "with regard to / regarding: ... ile ilgili olarak", d: "Resmî yazışmada konuyu belirtir.", ex: "With regard to your email, we will reply soon.", exTr: "E-postanızla ilgili olarak yakında dönüş yapacağız." },
      { p: "noun", tr: "regards: selamlar", d: "Mektup sonunda 'Kind regards' saygılarımla.", ex: "Give my regards to your parents.", exTr: "Annenle babana selamlarımı ilet." }
    ]
  },
  "secure": {
    senses: [
      { p: "verb", tr: "elde etmek, güvenceye almak", d: "Zorlukla bir şeyi kazanmak.", ex: "She secured a place at a top university.", exTr: "İyi bir üniversitede yer kapmayı başardı." },
      { p: "adjective", tr: "güvenli", d: "Tehlikeden ya da saldırıdan korunmuş.", ex: "Make sure your password is secure.", exTr: "Şifrenin güvenli olduğundan emin ol." },
      { p: "adjective", tr: "sağlam, emniyetli; güvende hisseden", d: "Yerinden oynamayan ya da kendini güvende hisseden.", ex: "Children need to feel secure at home.", exTr: "Çocukların evde kendilerini güvende hissetmesi gerekir." },
      { p: "verb", tr: "sabitlemek, sıkıca bağlamak", d: "Bir şeyi kımıldamayacak şekilde tutturmak.", ex: "Secure the boxes with rope.", exTr: "Kutuları iple sağlamca bağla." }
    ]
  },
  "virtual": {
    senses: [
      { p: "adjective", tr: "sanal", d: "Bilgisayarda oluşturulmuş: virtual reality.", ex: "We took a virtual tour of the museum.", exTr: "Müzede sanal bir tur yaptık." },
      { p: "adjective", tr: "fiilî, neredeyse tam", d: "Resmen olmasa da pratikte öyle olan.", ex: "The traffic came to a virtual standstill.", exTr: "Trafik neredeyse tamamen durdu." }
    ],
    note: "Zarfı 'virtually' çoğunlukla 'neredeyse' demektir: virtually impossible = neredeyse imkânsız."
  },
  "vision": {
    senses: [
      { p: "noun", tr: "görme, görüş", d: "Görme yetisi.", ex: "He has poor vision in his left eye.", exTr: "Sol gözünün görme gücü zayıf." },
      { p: "noun", tr: "vizyon, gelecek tasavvuru", d: "Geleceğe dair güçlü fikir ya da plan.", ex: "The new director has a clear vision for the school.", exTr: "Yeni müdürün okul için net bir vizyonu var." },
      { p: "noun", tr: "hayal, düş", d: "Zihinde canlandırılan görüntü.", ex: "She had visions of a quiet life by the sea.", exTr: "Deniz kenarında sakin bir hayat hayal ediyordu." }
    ]
  },
  "welfare": {
    senses: [
      { p: "noun", tr: "refah, iyilik hâli", d: "Bir kişinin ya da grubun sağlığı ve mutluluğu.", ex: "The school is concerned about the welfare of its students.", exTr: "Okul öğrencilerinin iyiliğini önemsiyor." },
      { p: "noun", tr: "sosyal yardım (ABD)", d: "Devletin yoksullara verdiği para.", ex: "Many families depend on welfare.", exTr: "Birçok aile sosyal yardıma muhtaç." },
      { p: "phrase", tr: "animal welfare: hayvan hakları/refahı", d: "Hayvanların iyi bakılması.", ex: "She works for an animal welfare charity.", exTr: "Bir hayvan refahı derneğinde çalışıyor." }
    ]
  },
  "great": {
    senses: [
      { p: "adjective", tr: "harika, çok iyi", d: "Gündelik dilde çok beğenilen şey için.", ex: "We had a great time at the party.", exTr: "Partide harika vakit geçirdik." },
      { p: "adjective", tr: "büyük (miktar, önem)", d: "Miktarı, derecesi ya da önemi büyük.", ex: "The project was a great success.", exTr: "Proje büyük bir başarıydı." },
      { p: "adjective", tr: "büyük, ünlü, önemli (kişi)", d: "Çok önemli ya da ünlü.", ex: "Atatürk was a great leader.", exTr: "Atatürk büyük bir liderdi." }
    ],
    note: "Akrabalıkta 'great-grandmother' büyük büyükanne (babaannenin/anneannenin annesi) demektir."
  },
  "could": {
    senses: [
      { p: "modal verb", tr: "-ebildi (geçmişte yetenek)", d: "'Can'in geçmiş zaman hâli.", ex: "I could swim when I was five.", exTr: "Beş yaşındayken yüzebiliyordum." },
      { p: "modal verb", tr: "-ebilir misin? (kibar rica)", d: "'Can'den daha kibar rica.", ex: "Could you open the window, please?", exTr: "Pencereyi açabilir misiniz, lütfen?" },
      { p: "modal verb", tr: "-ebilir (olasılık)", d: "Bir şeyin mümkün olduğunu anlatır.", ex: "It could rain this afternoon.", exTr: "Bu öğleden sonra yağmur yağabilir." },
      { p: "phrase", tr: "could have + V3: -ebilirdi (ama olmadı)", d: "Geçmişte mümkün olan ama gerçekleşmeyen.", ex: "You could have told me earlier!", exTr: "Bana daha önce söyleyebilirdin!" }
    ]
  },
  "like": {
    senses: [
      { p: "verb", tr: "sevmek, hoşlanmak", d: "Bir şeyden zevk almak.", ex: "I like reading in bed.", exTr: "Yatakta kitap okumayı severim." },
      { p: "preposition", tr: "gibi", d: "Benzerlik bildirir.", ex: "She sings like a professional.", exTr: "Bir profesyonel gibi şarkı söylüyor." },
      { p: "phrase", tr: "would like: istemek (kibar)", d: "'Want'ın kibar hâli; ardından 'to V1' ya da isim gelir.", ex: "I would like a cup of tea, please.", exTr: "Bir fincan çay rica ediyorum." },
      { p: "phrase", tr: "What is ... like?: nasıl biri/bir şey?", d: "Birinin ya da bir şeyin özelliklerini sorar.", ex: "What's your new teacher like?", exTr: "Yeni öğretmenin nasıl biri?" }
    ],
    note: "'What does he like?' (Neyi sever?) ile 'What is he like?' (Nasıl biri?) farklı sorulardır."
  },
  "all right": {
    senses: [
      { p: "adjective", tr: "iyi, sağ salim", d: "Bir sorun yok, iyi durumda.", ex: "Are you all right? You look pale.", exTr: "İyi misin? Solgun görünüyorsun." },
      { p: "adjective", tr: "fena değil, idare eder", d: "Çok iyi değil ama kabul edilebilir.", ex: "The film was all right, but not great.", exTr: "Film fena değildi ama harika da değildi." },
      { p: "exclamation", tr: "tamam, peki", d: "Onay bildirir.", ex: "'Let's meet at six.' 'All right.'", exTr: "'Saat altıda buluşalım.' 'Tamam.'" }
    ]
  },
  "sadly": {
    senses: [
      { p: "adverb", tr: "üzgün bir şekilde", d: "Üzüntü içinde.", ex: "She looked sadly at the empty house.", exTr: "Boş eve üzgün üzgün baktı." },
      { p: "adverb", tr: "ne yazık ki", d: "Cümle başında üzücü bir durumu bildirir.", ex: "Sadly, the museum is closed on Mondays.", exTr: "Ne yazık ki müze pazartesileri kapalı." }
    ]
  },
  "shall": {
    senses: [
      { p: "modal verb", tr: "-elim mi? (öneri)", d: "Öneri ya da teklif için soru biçiminde.", ex: "Shall we go for a walk?", exTr: "Yürüyüşe çıkalım mı?" },
      { p: "modal verb", tr: "-eyim mi? (teklif)", d: "Yardım teklif ederken.", ex: "Shall I open the window?", exTr: "Pencereyi açayım mı?" },
      { p: "modal verb", tr: "-ecek (resmî gelecek, kural)", d: "Resmî dilde ya da yasalarda zorunluluk.", ex: "The tenant shall pay the rent on the first day of each month.", exTr: "Kiracı kirayı her ayın ilk günü ödeyecektir." }
    ]
  },
  "pick up": {
    senses: [
      { p: "phrasal", tr: "(yerden) almak, kaldırmak", d: "Bir şeyi elle alıp kaldırmak.", ex: "Please pick up your clothes from the floor.", exTr: "Lütfen kıyafetlerini yerden topla." },
      { p: "phrasal", tr: "(birini arabayla) almak", d: "Birini bir yerden alıp götürmek.", ex: "I'll pick you up at the airport.", exTr: "Seni havalimanından alırım." },
      { p: "phrasal", tr: "(dil, beceri) kendiliğinden öğrenmek", d: "Ders çalışmadan, ortamda öğrenmek.", ex: "She picked up Spanish while living in Madrid.", exTr: "Madrid'de yaşarken İspanyolcayı kaptı." },
      { p: "phrasal", tr: "canlanmak, artmak", d: "Ekonominin ya da işlerin iyileşmesi.", ex: "Sales usually pick up before the holidays.", exTr: "Satışlar genellikle bayramlardan önce canlanır." }
    ]
  },
  "absent": {
    senses: [
      { p: "adjective", tr: "yok, bulunmayan (absent from)", d: "Bir yerde olması gerekirken orada olmayan.", ex: "Three students were absent from class today.", exTr: "Bugün üç öğrenci derste yoktu." },
      { p: "adjective", tr: "dalgın", d: "Düşüncelere dalmış, ilgisiz (absent-minded = dalgın).", ex: "He gave me an absent look.", exTr: "Bana dalgın bir bakış attı." }
    ]
  },
  "ambition": {
    senses: [
      { p: "noun", tr: "hedef, büyük istek", d: "Çok istenen ve ulaşılmak istenen şey.", ex: "Her ambition is to become a pilot.", exTr: "Hayali pilot olmak." },
      { p: "noun", tr: "hırs, azim", d: "Başarılı olma konusundaki güçlü istek.", ex: "He has talent but no ambition.", exTr: "Yeteneği var ama hırsı yok." }
    ],
    note: "İngilizcede 'ambition' ve 'ambitious' çoğunlukla olumlu anlamdadır (hevesli, azimli); Türkçedeki 'hırslı'nın olumsuz tonunu taşımaz."
  },
  "association": {
    senses: [
      { p: "noun", tr: "dernek, birlik", d: "Ortak amaçlı kişilerin kurduğu kuruluş.", ex: "She joined the students' association.", exTr: "Öğrenci derneğine katıldı." },
      { p: "noun", tr: "ilişki, bağlantı", d: "İki şey arasındaki bağ: in association with = ile birlikte.", ex: "The study found an association between sleep and memory.", exTr: "Çalışma uyku ile hafıza arasında bir ilişki buldu." },
      { p: "noun", tr: "çağrışım", d: "Bir şeyin akla getirdiği duygu ya da düşünce.", ex: "The smell has happy associations for me.", exTr: "Bu koku bana mutlu anılar çağrıştırıyor." }
    ]
  },
  "bend": {
    senses: [
      { p: "verb", tr: "bükmek, eğmek", d: "Düz bir şeyi eğri hâle getirmek.", ex: "Don't bend the card.", exTr: "Kartı bükme." },
      { p: "verb", tr: "eğilmek (bend down)", d: "Vücudunu öne doğru eğmek.", ex: "He bent down to tie his shoes.", exTr: "Ayakkabısını bağlamak için eğildi." },
      { p: "noun", tr: "viraj, dönemeç", d: "Yolda ya da nehirde kıvrım.", ex: "Drive slowly; there's a sharp bend ahead.", exTr: "Yavaş sür, ileride keskin bir viraj var." },
      { p: "phrase", tr: "bend the rules: kuralları esnetmek", d: "Bir kurala tam uymamak.", ex: "The teacher bent the rules and let us leave early.", exTr: "Öğretmen kuralları esnetip erken çıkmamıza izin verdi." }
    ],
    note: "Düzensiz fiil: bend – bent – bent."
  },
  "blow": {
    senses: [
      { p: "verb", tr: "(rüzgâr) esmek", d: "Havanın hareket etmesi.", ex: "A cold wind was blowing.", exTr: "Soğuk bir rüzgâr esiyordu." },
      { p: "verb", tr: "üflemek", d: "Ağızdan hava çıkarmak: blow out = üfleyip söndürmek.", ex: "Make a wish and blow out the candles.", exTr: "Bir dilek tut ve mumları üfle." },
      { p: "noun", tr: "darbe; (mecaz) büyük kayıp", d: "Sert vuruş ya da ani kötü haber.", ex: "Losing the final was a big blow for the team.", exTr: "Finali kaybetmek takım için büyük bir darbe oldu." }
    ],
    note: "Düzensiz fiil: blow – blew – blown. 'Blow up' havaya uçurmak ya da balonu şişirmek demektir."
  },
  "bring up": {
    senses: [
      { p: "phrasal", tr: "büyütmek, yetiştirmek", d: "Bir çocuğu büyütmek.", ex: "She was brought up by her grandparents.", exTr: "Büyükannesiyle büyükbabası tarafından büyütüldü." },
      { p: "phrasal", tr: "(konu) açmak, gündeme getirmek", d: "Bir konudan söz etmeye başlamak.", ex: "Don't bring up politics at dinner.", exTr: "Akşam yemeğinde siyaset konusunu açma." }
    ]
  },
  "build up": {
    senses: [
      { p: "phrasal", tr: "birikmek, artmak", d: "Zamanla çoğalmak.", ex: "Traffic builds up after five o'clock.", exTr: "Saat beşten sonra trafik yoğunlaşıyor." },
      { p: "phrasal", tr: "geliştirmek, güçlendirmek", d: "Bir şeyi yavaş yavaş artırmak.", ex: "Regular exercise builds up your strength.", exTr: "Düzenli egzersiz gücünü artırır." }
    ]
  },
  "call up": {
    senses: [
      { p: "phrasal", tr: "telefonla aramak (ABD)", d: "Birine telefon etmek.", ex: "I'll call you up tomorrow.", exTr: "Seni yarın ararım." },
      { p: "phrasal", tr: "(anı) canlandırmak, hatırlatmak", d: "Bir anıyı akla getirmek.", ex: "The song called up memories of my childhood.", exTr: "Şarkı çocukluk anılarımı canlandırdı." },
      { p: "phrasal", tr: "(askere, millî takıma) çağırmak", d: "Birini resmen göreve çağırmak.", ex: "He was called up to the national team.", exTr: "Millî takıma çağrıldı." }
    ]
  },
  "come off": {
    senses: [
      { p: "phrasal", tr: "(parça) çıkmak, kopmak", d: "Bir şeyden ayrılmak.", ex: "A button came off my shirt.", exTr: "Gömleğimden bir düğme koptu." },
      { p: "phrasal", tr: "başarılı olmak, gerçekleşmek", d: "Bir planın istenen sonucu vermesi.", ex: "The surprise party came off perfectly.", exTr: "Sürpriz parti kusursuz geçti." }
    ]
  },
  "come up": {
    senses: [
      { p: "phrasal", tr: "(konu) açılmak, gündeme gelmek", d: "Bir konunun konuşulmaya başlanması.", ex: "Your name came up in the meeting.", exTr: "Toplantıda senin adın geçti." },
      { p: "phrasal", tr: "(beklenmedik şekilde) çıkmak", d: "Bir sorun ya da fırsatın ortaya çıkması.", ex: "Something has come up, so I can't meet you tonight.", exTr: "Bir iş çıktı, bu akşam buluşamıyorum." },
      { p: "phrasal", tr: "yaklaşmak (come up to)", d: "Birinin yanına gelmek.", ex: "A stranger came up to me and asked for directions.", exTr: "Bir yabancı yanıma gelip yol sordu." },
      { p: "phrasal", tr: "(güneş) doğmak", d: "Güneşin yükselmesi.", ex: "We watched the sun come up.", exTr: "Güneşin doğuşunu izledik." }
    ],
    note: "'Come up with' (bir fikir/çözüm bulmak) ayrı bir phrasal verb'dür."
  },
  "conceive": {
    senses: [
      { p: "verb", tr: "tasarlamak, düşünmek (conceive of)", d: "Bir fikri ya da planı zihinde oluşturmak.", ex: "The idea for the app was conceived in a café.", exTr: "Uygulama fikri bir kafede doğdu." },
      { p: "verb", tr: "gebe kalmak", d: "Bir bebeğe hamile kalmak.", ex: "She conceived her first child at 30.", exTr: "İlk çocuğuna 30 yaşında hamile kaldı." }
    ],
    note: "İsmi 'concept' (kavram) ve 'conception' (kavrayış; gebe kalma)'dır."
  },
  "concerned": {
    senses: [
      { p: "adjective", tr: "endişeli (concerned about)", d: "Bir şey hakkında kaygılı.", ex: "Doctors are concerned about her health.", exTr: "Doktorlar onun sağlığından endişe ediyor." },
      { p: "adjective", tr: "ilgili (concerned with)", d: "Bir konuyu ele alan ya da konuyla ilgisi olan.", ex: "The book is concerned with climate change.", exTr: "Kitap iklim değişikliğini ele alıyor." },
      { p: "phrase", tr: "the people concerned: ilgili kişiler", d: "İsimden sonra gelince 'söz konusu, ilgili'.", ex: "The teacher spoke to the students concerned.", exTr: "Öğretmen ilgili öğrencilerle konuştu." }
    ]
  },
  "confer": {
    senses: [
      { p: "verb", tr: "(unvan, derece) vermek (confer on)", d: "Resmî olarak bir unvan ya da hak vermek.", ex: "The university conferred an honorary degree on her.", exTr: "Üniversite ona fahri doktora unvanı verdi." },
      { p: "verb", tr: "görüşmek, danışmak (confer with)", d: "Karar vermeden önce başkalarıyla konuşmak.", ex: "The judge conferred with the lawyers.", exTr: "Hâkim avukatlarla görüştü." }
    ]
  },
  "conflict": {
    senses: [
      { p: "noun", tr: "çatışma, anlaşmazlık", d: "Gruplar ya da ülkeler arasında savaş ya da kavga.", ex: "The conflict lasted for ten years.", exTr: "Çatışma on yıl sürdü." },
      { p: "verb", tr: "çelişmek (conflict with)", d: "İki bilginin ya da planın birbiriyle uyuşmaması.", ex: "His story conflicts with the evidence.", exTr: "Anlattıkları kanıtlarla çelişiyor." },
      { p: "phrase", tr: "conflict of interest: çıkar çatışması", d: "Kişisel çıkarın görevle çelişmesi.", ex: "Judging his own son's case would be a conflict of interest.", exTr: "Kendi oğlunun davasına bakmak çıkar çatışması olur." }
    ],
    note: "İsim /ˈkɒnflɪkt/, fiil /kənˈflɪkt/ okunur."
  },
  "contact": {
    senses: [
      { p: "verb", tr: "iletişime geçmek, ulaşmak", d: "Birine telefon, e-posta vb. ile ulaşmak (edat almaz).", ex: "Please contact us if you have any questions.", exTr: "Sorunuz olursa lütfen bizimle iletişime geçin." },
      { p: "noun", tr: "temas, irtibat", d: "Biriyle iletişim hâlinde olma; 'keep in contact' görüşmeyi sürdürmek.", ex: "We lost contact after school.", exTr: "Okuldan sonra irtibatımız koptu." },
      { p: "noun", tr: "tanıdık, bağlantı", d: "İşine yarayabilecek tanıdık kişi.", ex: "She has useful contacts in the film industry.", exTr: "Film sektöründe işe yarar tanıdıkları var." },
      { p: "noun", tr: "contact lenses: kontakt lens", d: "Göze takılan lens.", ex: "I wear contact lenses instead of glasses.", exTr: "Gözlük yerine kontakt lens takıyorum." }
    ]
  },
  "correspond": {
    senses: [
      { p: "verb", tr: "uymak, karşılık gelmek (correspond to/with)", d: "Bir şeyle eşleşmek ya da ona denk olmak.", ex: "The numbers on the map correspond to the photos below.", exTr: "Haritadaki numaralar aşağıdaki fotoğraflara karşılık geliyor." },
      { p: "verb", tr: "yazışmak", d: "Biriyle düzenli mektuplaşmak.", ex: "They corresponded for years before they met.", exTr: "Tanışmadan önce yıllarca yazıştılar." }
    ],
    note: "'Correspondent' muhabir, 'correspondence' yazışma demektir."
  },
  "crash": {
    senses: [
      { p: "noun / verb", tr: "kaza; çarpmak", d: "Araçların çarpışması.", ex: "The car crashed into a wall.", exTr: "Araba bir duvara çarptı." },
      { p: "verb", tr: "(bilgisayar) çökmek", d: "Programın aniden durması.", ex: "My laptop crashed and I lost my work.", exTr: "Dizüstü bilgisayarım çöktü ve çalışmamı kaybettim." },
      { p: "noun", tr: "(borsa) çöküş", d: "Fiyatların aniden düşmesi.", ex: "Many people lost money in the stock market crash.", exTr: "Borsa çöküşünde pek çok kişi para kaybetti." },
      { p: "phrase", tr: "crash course: hızlandırılmış kurs", d: "Kısa sürede çok şey öğreten kurs.", ex: "I took a crash course in Italian before the trip.", exTr: "Geziden önce hızlandırılmış İtalyanca kursuna gittim." }
    ]
  },
  "deny": {
    senses: [
      { p: "verb", tr: "inkâr etmek, yalanlamak", d: "Bir şeyin doğru olmadığını söylemek (deny + V-ing).", ex: "He denied taking the money.", exTr: "Parayı aldığını inkâr etti." },
      { p: "verb", tr: "(hak, izin) vermemek, esirgemek", d: "Birinin bir şeye sahip olmasına izin vermemek.", ex: "They were denied entry to the country.", exTr: "Ülkeye girişlerine izin verilmedi." }
    ]
  },
  "depend on": {
    senses: [
      { p: "phrasal", tr: "-e bağlı olmak", d: "Bir sonucun bir şeye göre değişmesi.", ex: "The price depends on the size.", exTr: "Fiyat büyüklüğe göre değişiyor." },
      { p: "phrasal", tr: "-e güvenmek; -e muhtaç olmak", d: "Birinin desteğine ihtiyaç duymak ya da ona güvenmek.", ex: "You can depend on me.", exTr: "Bana güvenebilirsin." },
      { p: "phrase", tr: "It depends: Duruma göre değişir", d: "Kesin cevap verilemeyen sorularda.", ex: "'Are you coming tomorrow?' 'It depends on the weather.'", exTr: "'Yarın geliyor musun?' 'Havaya bağlı.'" }
    ]
  },
  "depress": {
    senses: [
      { p: "verb", tr: "moralini bozmak, üzmek", d: "Birini mutsuz etmek.", ex: "Rainy weather depresses me.", exTr: "Yağmurlu hava moralimi bozuyor." },
      { p: "verb", tr: "(fiyat, talep) düşürmek, durgunlaştırmak", d: "Ekonomik etkinliği azaltmak.", ex: "High interest rates can depress the housing market.", exTr: "Yüksek faizler konut piyasasını durgunlaştırabilir." },
      { p: "verb", tr: "(düğmeye) basmak", d: "Resmî dilde bir düğmeyi bastırmak.", ex: "Depress the pedal slowly.", exTr: "Pedala yavaşça bas." }
    ]
  },
  "dissolve": {
    senses: [
      { p: "verb", tr: "erimek, çözünmek", d: "Katı bir maddenin sıvıda dağılması.", ex: "Sugar dissolves in hot water.", exTr: "Şeker sıcak suda çözünür." },
      { p: "verb", tr: "(meclis, şirket, evlilik) feshetmek, dağıtmak", d: "Resmî olarak sona erdirmek.", ex: "Parliament was dissolved before the election.", exTr: "Seçimden önce meclis feshedildi." }
    ]
  },
  "ease": {
    senses: [
      { p: "verb", tr: "hafifletmek, azaltmak", d: "Acıyı, sıkıntıyı ya da sorunu azaltmak.", ex: "This medicine will ease the pain.", exTr: "Bu ilaç ağrıyı hafifletecek." },
      { p: "noun", tr: "kolaylık (with ease)", d: "Zorlanmadan.", ex: "She passed the test with ease.", exTr: "Sınavı kolaylıkla geçti." },
      { p: "phrase", tr: "at ease: rahat", d: "Kendini rahat hissetmek.", ex: "Her smile put me at ease.", exTr: "Gülümsemesi beni rahatlattı." }
    ]
  },
  "faint": {
    senses: [
      { p: "verb", tr: "bayılmak", d: "Kısa süreliğine bilincini kaybetmek.", ex: "He fainted because of the heat.", exTr: "Sıcaktan bayıldı." },
      { p: "adjective", tr: "belli belirsiz, zayıf, hafif", d: "Zor görülen, duyulan ya da hissedilen.", ex: "I heard a faint noise downstairs.", exTr: "Alt kattan belli belirsiz bir ses duydum." },
      { p: "adjective", tr: "baygın, başı dönen", d: "Bayılacakmış gibi hisseden.", ex: "She felt faint after the long run.", exTr: "Uzun koşudan sonra başı döndü." }
    ],
    note: "'I haven't the faintest idea' hiçbir fikrim yok demektir."
  },
  "fairly": {
    senses: [
      { p: "adverb", tr: "adil bir şekilde", d: "Hakkaniyetle.", ex: "All students must be treated fairly.", exTr: "Tüm öğrencilere adil davranılmalı." },
      { p: "adverb", tr: "oldukça, epey", d: "Orta düzeyde; 'very'den zayıf.", ex: "The exam was fairly easy.", exTr: "Sınav oldukça kolaydı." }
    ]
  },
  "forthcoming": {
    senses: [
      { p: "adjective", tr: "yaklaşan, önümüzdeki", d: "Yakında gerçekleşecek.", ex: "Details of the forthcoming exams will be announced soon.", exTr: "Yaklaşan sınavların ayrıntıları yakında açıklanacak." },
      { p: "adjective", tr: "açık sözlü, istekli (bilgi vermeye)", d: "Bilgi vermeye hazır.", ex: "He wasn't very forthcoming about his plans.", exTr: "Planları hakkında pek bir şey anlatmadı." },
      { p: "adjective", tr: "(yardım, para) sağlanan, gelen", d: "Olumsuz cümlelerde gereken şeyin gelmemesi.", ex: "No help was forthcoming.", exTr: "Hiçbir yardım gelmedi." }
    ]
  },
  "give out": {
    senses: [
      { p: "phrasal", tr: "dağıtmak", d: "Bir şeyi birçok kişiye vermek.", ex: "The teacher gave out the exam papers.", exTr: "Öğretmen sınav kâğıtlarını dağıttı." },
      { p: "phrasal", tr: "(güç, malzeme) tükenmek; (makine) bozulmak", d: "Çalışmayı ya da yetmeyi bırakmak.", ex: "After ten kilometres, my legs gave out.", exTr: "On kilometreden sonra bacaklarım beni taşımadı." },
      { p: "phrasal", tr: "(ışık, ses, ısı) yaymak", d: "Bir şeyi çevresine salmak.", ex: "The heater gives out a lot of heat.", exTr: "Isıtıcı çok ısı yayıyor." }
    ]
  },
  "go through": {
    senses: [
      { p: "phrasal", tr: "(zor bir dönem) yaşamak, geçirmek", d: "Zor bir deneyimden geçmek.", ex: "She went through a difficult time after her divorce.", exTr: "Boşandıktan sonra zor bir dönem geçirdi." },
      { p: "phrasal", tr: "dikkatle incelemek, gözden geçirmek", d: "Bir şeyi ayrıntılı olarak kontrol etmek.", ex: "Let's go through the answers together.", exTr: "Cevapları birlikte gözden geçirelim." },
      { p: "phrasal", tr: "(yasa, anlaşma) kabul edilmek", d: "Resmî olarak onaylanmak.", ex: "The new law went through parliament last week.", exTr: "Yeni yasa geçen hafta meclisten geçti." }
    ]
  },
  "harbor": {
    senses: [
      { p: "noun", tr: "liman", d: "Gemilerin güvenle durduğu kıyı alanı (UK: harbour).", ex: "Fishing boats were anchored in the harbor.", exTr: "Balıkçı tekneleri limanda demirliydi." },
      { p: "verb", tr: "(duygu, şüphe) beslemek, taşımak", d: "Bir duyguyu uzun süre içinde tutmak.", ex: "She harbored doubts about the plan.", exTr: "Plan hakkında içinde şüpheler taşıyordu." },
      { p: "verb", tr: "barındırmak, saklamak", d: "Bir suçluyu ya da mikrobu barındırmak.", ex: "Dirty kitchen cloths can harbor bacteria.", exTr: "Kirli mutfak bezleri bakteri barındırabilir." }
    ]
  },
  "hold up": {
    senses: [
      { p: "phrasal", tr: "geciktirmek", d: "Birini ya da bir şeyi bekletmek.", ex: "Sorry I'm late; I was held up in traffic.", exTr: "Kusura bakma, geç kaldım; trafikte takıldım." },
      { p: "phrasal", tr: "(silahla) soymak", d: "Bir yeri silah zoruyla soymak.", ex: "Two men held up the bank.", exTr: "İki adam bankayı soydu." },
      { p: "phrasal", tr: "(kanıt, iddia) sağlam kalmak, dayanmak", d: "İncelendiğinde doğru çıkmak.", ex: "His argument doesn't hold up.", exTr: "Argümanı inceleyince çürük çıkıyor." },
      { p: "phrasal", tr: "kaldırmak, havaya tutmak", d: "Bir şeyi yukarı kaldırmak.", ex: "Hold up your hand if you agree.", exTr: "Katılıyorsan elini kaldır." }
    ]
  },
  "impact": {
    senses: [
      { p: "noun", tr: "etki (impact on)", d: "Bir şeyin başka bir şey üzerindeki güçlü etkisi.", ex: "Social media has a huge impact on young people.", exTr: "Sosyal medyanın gençler üzerinde büyük bir etkisi var." },
      { p: "noun", tr: "çarpma, çarpışma", d: "İki şeyin sertçe çarpışması.", ex: "The car was destroyed on impact.", exTr: "Araba çarpmanın etkisiyle hurdaya döndü." },
      { p: "verb", tr: "etkilemek (impact on)", d: "Bir şeyi etkilemek (özellikle ABD ve iş dili).", ex: "The new rules will impact on small businesses.", exTr: "Yeni kurallar küçük işletmeleri etkileyecek." }
    ]
  },
  "implication": {
    senses: [
      { p: "noun", tr: "olası sonuç, etki", d: "Bir karar ya da olayın gelecekteki sonucu.", ex: "We need to consider the implications of the new law.", exTr: "Yeni yasanın olası sonuçlarını göz önüne almalıyız." },
      { p: "noun", tr: "ima, dolaylı anlam", d: "Açıkça söylenmeden anlatılan şey.", ex: "The implication was that he had lied.", exTr: "İma edilen, onun yalan söylediğiydi." }
    ],
    note: "Fiili 'imply' (ima etmek)dir. Akademik metinlerde 'implications' çoğunlukla 'sonuçlar' anlamında kullanılır."
  },
  "incline": {
    senses: [
      { p: "phrase", tr: "be inclined to: -meye eğilimli olmak", d: "Bir şeyi yapmaya yatkın olmak ya da bir şeyi düşünmeye meyletmek.", ex: "I'm inclined to agree with you.", exTr: "Sana katılmaya meyilliyim." },
      { p: "noun", tr: "yokuş, eğim (/ˈɪŋklaɪn/)", d: "Eğimli yüzey.", ex: "The road goes up a steep incline.", exTr: "Yol dik bir yokuştan çıkıyor." },
      { p: "verb", tr: "eğmek (başını)", d: "Başını ya da vücudu hafifçe eğmek.", ex: "She inclined her head in agreement.", exTr: "Onaylarcasına başını eğdi." }
    ]
  },
  "index": {
    senses: [
      { p: "noun", tr: "dizin (kitap sonu)", d: "Kitabın sonundaki alfabetik konu listesi.", ex: "Look up the word in the index.", exTr: "Kelimeyi dizinde ara." },
      { p: "noun", tr: "endeks, gösterge", d: "Değişimi ölçen sayı: price index = fiyat endeksi.", ex: "The consumer price index rose by 3%.", exTr: "Tüketici fiyat endeksi %3 arttı." },
      { p: "noun", tr: "index finger: işaret parmağı", d: "Başparmaktan sonraki parmak.", ex: "He pointed with his index finger.", exTr: "İşaret parmağıyla gösterdi." }
    ],
    note: "Çoğulu 'indexes' ya da (teknik dilde) 'indices'tir."
  },
  "interior": {
    senses: [
      { p: "noun / adjective", tr: "iç kısım; iç", d: "Bir binanın ya da aracın içi.", ex: "The interior of the car is very comfortable.", exTr: "Arabanın içi çok rahat." },
      { p: "phrase", tr: "interior design: iç mimarlık, dekorasyon", d: "Bina içlerinin tasarımı.", ex: "She studies interior design.", exTr: "İç mimarlık okuyor." },
      { p: "noun", tr: "(ülkenin) iç kesimleri", d: "Kıyıdan uzak bölgeler; Ministry of the Interior = İçişleri Bakanlığı.", ex: "Few people live in the interior of the island.", exTr: "Adanın iç kesimlerinde çok az insan yaşıyor." }
    ]
  },
  "lack": {
    senses: [
      { p: "noun", tr: "eksiklik, yokluk (lack of)", d: "Bir şeyin yeterince olmaması.", ex: "I feel tired because of lack of sleep.", exTr: "Uykusuzluktan yorgun hissediyorum." },
      { p: "verb", tr: "-den yoksun olmak (edat almaz)", d: "Bir şeye sahip olmamak.", ex: "He lacks confidence.", exTr: "Kendine güveni eksik." }
    ],
    note: "Fiil olarak 'lack' edat almaz: He lacks experience (lacks of değil). İsim olarak 'a lack of' kullanılır."
  },
  "lay": {
    senses: [
      { p: "verb", tr: "koymak, yatırmak", d: "Bir şeyi düz bir şekilde bir yere koymak (nesne alır).", ex: "She laid the baby on the bed.", exTr: "Bebeği yatağa yatırdı." },
      { p: "verb", tr: "yumurtlamak", d: "Tavuk ya da kuşun yumurta bırakması.", ex: "Our hens lay an egg every day.", exTr: "Tavuklarımız her gün yumurtluyor." },
      { p: "verb", tr: "(sofrayı) kurmak", d: "'Lay the table' sofrayı kurmak.", ex: "Can you lay the table for dinner?", exTr: "Akşam yemeği için sofrayı kurabilir misin?" },
      { p: "verb", tr: "uzandı (lie'ın geçmişi)", d: "'Lie' (uzanmak) fiilinin geçmiş hâli de 'lay'dir.", ex: "He lay on the sofa and fell asleep.", exTr: "Kanepeye uzanıp uyuyakaldı." }
    ],
    note: "Çok karıştırılır: lay – laid – laid (koymak, nesne alır) / lie – lay – lain (uzanmak) / lie – lied – lied (yalan söylemek)."
  },
  "lower": {
    senses: [
      { p: "verb", tr: "alçaltmak, indirmek, düşürmek", d: "Bir şeyi aşağı indirmek ya da azaltmak.", ex: "Please lower your voice.", exTr: "Lütfen sesini alçalt." },
      { p: "adjective", tr: "daha alçak; alt", d: "'Low'un karşılaştırma hâli: lower floor = alt kat.", ex: "The lower shelves are for children's books.", exTr: "Alt raflar çocuk kitapları için." }
    ]
  },
  "mad": {
    senses: [
      { p: "adjective", tr: "kızgın (mad at)", d: "Gündelik (özellikle ABD) dilde 'angry'.", ex: "Mom will be mad at me if I'm late.", exTr: "Geç kalırsam annem bana kızar." },
      { p: "adjective", tr: "deli, çılgın", d: "Mantıksız ya da aklını kaçırmış.", ex: "You're mad to go out in this weather!", exTr: "Bu havada dışarı çıkmak delilik!" },
      { p: "adjective", tr: "mad about: -e deli olmak", d: "Bir şeyi çok sevmek.", ex: "He's mad about football.", exTr: "Futbola deli oluyor." }
    ]
  },
  "make up": {
    senses: [
      { p: "phrasal", tr: "oluşturmak", d: "Bir bütünün parçalarını oluşturmak.", ex: "Women make up 60% of the students.", exTr: "Öğrencilerin %60'ını kadınlar oluşturuyor." },
      { p: "phrasal", tr: "uydurmak", d: "Bir hikâye ya da bahane icat etmek.", ex: "He made up an excuse for being late.", exTr: "Geç kaldığı için bir bahane uydurdu." },
      { p: "phrasal", tr: "barışmak", d: "Kavgadan sonra yeniden dost olmak.", ex: "They argued, but they made up the next day.", exTr: "Tartıştılar ama ertesi gün barıştılar." },
      { p: "phrasal", tr: "make up for: telafi etmek", d: "Bir eksikliği ya da hatayı gidermek.", ex: "I'll work late to make up for the lost time.", exTr: "Kaybedilen zamanı telafi etmek için geç saate kadar çalışacağım." }
    ],
    note: "İsim olarak 'make-up' makyaj demektir."
  },
  "manual": {
    senses: [
      { p: "adjective", tr: "elle yapılan, bedensel", d: "Makine değil insan eliyle yapılan: manual work = beden işi.", ex: "The car has a manual gearbox.", exTr: "Arabanın vites kutusu manuel." },
      { p: "noun", tr: "kılavuz, el kitabı", d: "Bir cihazın nasıl kullanılacağını anlatan kitapçık.", ex: "Read the manual before you use the machine.", exTr: "Makineyi kullanmadan önce kılavuzu oku." }
    ]
  },
  "monitor": {
    senses: [
      { p: "noun", tr: "monitör, ekran", d: "Bilgisayar ya da tıbbi cihaz ekranı.", ex: "I need a bigger computer monitor.", exTr: "Daha büyük bir bilgisayar monitörüne ihtiyacım var." },
      { p: "verb", tr: "izlemek, takip etmek, denetlemek", d: "Bir şeyi düzenli olarak gözlemlemek.", ex: "Doctors are monitoring his condition closely.", exTr: "Doktorlar durumunu yakından takip ediyor." }
    ]
  },
  "mount": {
    senses: [
      { p: "verb", tr: "artmak, birikmek", d: "Yavaş yavaş çoğalmak.", ex: "Pressure was mounting on the government.", exTr: "Hükümet üzerindeki baskı artıyordu." },
      { p: "verb", tr: "(duvara vb.) monte etmek, takmak", d: "Bir şeyi bir yere sabitlemek.", ex: "The TV is mounted on the wall.", exTr: "Televizyon duvara monte edilmiş." },
      { p: "verb", tr: "düzenlemek, başlatmak", d: "Bir kampanya ya da sergi düzenlemek.", ex: "The museum mounted an exhibition of Ottoman art.", exTr: "Müze bir Osmanlı sanatı sergisi düzenledi." },
      { p: "noun", tr: "Mount: dağ (isimlerde)", d: "Dağ adlarında kullanılır: Mount Everest.", ex: "Mount Ararat is the highest mountain in Turkey.", exTr: "Ağrı Dağı Türkiye'nin en yüksek dağıdır." }
    ]
  },
  "move": {
    senses: [
      { p: "verb", tr: "taşınmak", d: "Başka bir eve ya da şehre geçmek: move house.", ex: "We moved to Izmir last year.", exTr: "Geçen yıl İzmir'e taşındık." },
      { p: "verb", tr: "hareket etmek, kımıldamak; taşımak", d: "Yerini değiştirmek.", ex: "Don't move! There's a bee on your arm.", exTr: "Kıpırdama! Kolunda bir arı var." },
      { p: "verb", tr: "duygulandırmak", d: "Birini derinden etkilemek; 'moving' dokunaklı.", ex: "The film moved me to tears.", exTr: "Film beni ağlattı." },
      { p: "noun", tr: "hamle, adım", d: "Bir oyunda ya da planda yapılan hareket.", ex: "It was a clever move to sell the shares early.", exTr: "Hisseleri erkenden satmak akıllıca bir hamleydi." }
    ]
  },
  "pass out": {
    senses: [
      { p: "phrasal", tr: "bayılmak", d: "Bilincini kaybetmek.", ex: "He passed out from the heat.", exTr: "Sıcaktan bayıldı." },
      { p: "phrasal", tr: "dağıtmak (ABD)", d: "Bir şeyi birçok kişiye vermek.", ex: "The teacher passed out the worksheets.", exTr: "Öğretmen çalışma kâğıtlarını dağıttı." }
    ]
  },
  "pay off": {
    senses: [
      { p: "phrasal", tr: "meyvesini vermek, karşılığını almak", d: "Bir çabanın sonunda başarı getirmesi.", ex: "All her hard work paid off when she got the scholarship.", exTr: "Bursu kazanınca bütün emeklerinin karşılığını aldı." },
      { p: "phrasal", tr: "(borcu) tamamen ödemek", d: "Borcun hepsini kapatmak.", ex: "It took them twenty years to pay off the mortgage.", exTr: "Konut kredisini kapatmaları yirmi yıl sürdü." }
    ]
  },
  "plug": {
    senses: [
      { p: "noun", tr: "fiş", d: "Elektrikli aleti prize bağlayan parça.", ex: "Pull out the plug before you clean it.", exTr: "Temizlemeden önce fişini çek." },
      { p: "noun", tr: "tıkaç, tapa", d: "Lavabo ya da küvetin deliğini kapatan parça.", ex: "Put the plug in and fill the bath.", exTr: "Tıkacı tak ve küveti doldur." },
      { p: "phrasal", tr: "plug in: prize takmak", d: "Bir cihazı elektriğe bağlamak.", ex: "Is the printer plugged in?", exTr: "Yazıcı prize takılı mı?" }
    ]
  },
  "plus": {
    senses: [
      { p: "preposition", tr: "artı", d: "Toplama işlemi.", ex: "Five plus three is eight.", exTr: "Beş artı üç sekiz eder." },
      { p: "conjunction", tr: "ayrıca, üstelik (gündelik)", d: "Ek bir bilgi verirken.", ex: "The flat is cheap, plus it's close to the university.", exTr: "Daire ucuz, üstelik üniversiteye de yakın." },
      { p: "noun", tr: "artı, avantaj", d: "Olumlu yön: a big plus.", ex: "Speaking English is a big plus for this job.", exTr: "İngilizce konuşmak bu iş için büyük bir artı." }
    ]
  },
  "pressure": {
    senses: [
      { p: "noun", tr: "baskı", d: "Birini bir şeyi yapmaya zorlama ya da stres.", ex: "Students are under a lot of pressure before exams.", exTr: "Öğrenciler sınavlardan önce büyük baskı altında." },
      { p: "noun", tr: "basınç", d: "Bir yüzeye uygulanan kuvvet: blood pressure = tansiyon.", ex: "The nurse checked my blood pressure.", exTr: "Hemşire tansiyonumu ölçtü." },
      { p: "verb", tr: "baskı yapmak (pressure into)", d: "Birini bir şeyi yapmaya zorlamak.", ex: "Don't let anyone pressure you into smoking.", exTr: "Kimsenin seni sigara içmeye zorlamasına izin verme." }
    ]
  },
  "put off": {
    senses: [
      { p: "phrasal", tr: "ertelemek", d: "Bir şeyi daha sonraya bırakmak (put off + V-ing).", ex: "Stop putting off your homework!", exTr: "Ödevini ertelemeyi bırak!" },
      { p: "phrasal", tr: "soğutmak, caydırmak", d: "Birinin bir şeye karşı isteğini azaltmak.", ex: "The long queue put me off going to the museum.", exTr: "Uzun kuyruk müzeye gitme hevesimi kaçırdı." }
    ]
  },
  "put out": {
    senses: [
      { p: "phrasal", tr: "(ateş) söndürmek", d: "Yangını ya da sigarayı söndürmek.", ex: "Firefighters put out the fire in an hour.", exTr: "İtfaiyeciler yangını bir saatte söndürdü." },
      { p: "phrasal", tr: "yayımlamak, piyasaya sürmek", d: "Bir açıklama ya da ürün çıkarmak.", ex: "The band put out a new album.", exTr: "Grup yeni bir albüm çıkardı." },
      { p: "phrasal", tr: "be put out: gücenmek", d: "Bir şeyden rahatsız ve kırgın olmak.", ex: "She was a bit put out that nobody called her.", exTr: "Kimsenin onu aramamasına biraz gücendi." }
    ]
  },
  "related": {
    senses: [
      { p: "adjective", tr: "akraba", d: "Aynı aileden olan.", ex: "Are you related to Ahmet?", exTr: "Ahmet'le akraba mısınız?" },
      { p: "adjective", tr: "ilgili, bağlantılı (related to)", d: "Bir şeyle bağlantısı olan.", ex: "Many health problems are related to stress.", exTr: "Birçok sağlık sorunu stresle bağlantılıdır." }
    ]
  },
  "rise": {
    senses: [
      { p: "verb", tr: "(güneş) doğmak", d: "Güneşin ufuktan yükselmesi.", ex: "The sun rises in the east.", exTr: "Güneş doğudan doğar." },
      { p: "verb / noun", tr: "artmak, yükselmek; artış", d: "Miktarın ya da seviyenin artması (nesne almaz).", ex: "Prices rose by 10% last year.", exTr: "Fiyatlar geçen yıl %10 arttı." },
      { p: "noun", tr: "(UK) maaş zammı (pay rise)", d: "Maaşa yapılan artış; ABD'de 'raise'.", ex: "She asked her boss for a pay rise.", exTr: "Patronundan zam istedi." }
    ],
    note: "'Rise' nesne almaz (fiyatlar yükselir), 'raise' nesne alır (birini/bir şeyi yükseltmek): Prices rose. / They raised prices. Düzensiz fiil: rise – rose – risen."
  },
  "run into": {
    senses: [
      { p: "phrasal", tr: "(sorun) ile karşılaşmak", d: "Beklenmedik bir zorlukla karşılaşmak.", ex: "We ran into problems with the software.", exTr: "Yazılımla ilgili sorunlarla karşılaştık." },
      { p: "phrasal", tr: "(birine) tesadüfen rastlamak", d: "Birini beklenmedik bir yerde görmek.", ex: "I ran into my old teacher at the supermarket.", exTr: "Süpermarkette eski öğretmenime rastladım." },
      { p: "phrasal", tr: "çarpmak", d: "Araçla ya da koşarken bir şeye çarpmak.", ex: "The bus ran into a tree.", exTr: "Otobüs bir ağaca çarptı." }
    ]
  },
  "account for": {
    senses: [
      { p: "phrasal", tr: "oluşturmak (oran)", d: "Bir bütünün belirli bir kısmını oluşturmak.", ex: "Students account for half of the city's population.", exTr: "Şehir nüfusunun yarısını öğrenciler oluşturuyor." },
      { p: "phrasal", tr: "açıklamak, hesabını vermek", d: "Bir şeyin nedenini açıklamak.", ex: "How do you account for the missing money?", exTr: "Kayıp parayı nasıl açıklıyorsun?" }
    ]
  },
  "add up to": {
    senses: [
      { p: "phrasal", tr: "toplamı ... etmek", d: "Sayıların toplamının belirli bir miktar olması.", ex: "The bills add up to 500 lira.", exTr: "Faturaların toplamı 500 lira ediyor." },
      { p: "phrasal", tr: "sonucunu doğurmak, anlamına gelmek", d: "Küçük şeylerin birleşip büyük bir sonuç oluşturması.", ex: "Small savings can add up to a lot of money.", exTr: "Küçük tasarruflar birikip büyük bir paraya dönüşebilir." }
    ],
    note: "'It doesn't add up' mantıklı gelmiyor, tutarsız demektir."
  },
  "arms": {
    senses: [
      { p: "noun", tr: "silahlar", d: "Savaşta kullanılan silahlar: arms race = silahlanma yarışı.", ex: "The country stopped selling arms to its neighbour.", exTr: "Ülke komşusuna silah satmayı durdurdu." },
      { p: "noun", tr: "kollar", d: "'Arm' kelimesinin çoğulu.", ex: "She held the baby in her arms.", exTr: "Bebeği kollarında tuttu." }
    ]
  },
  "catch up with": {
    senses: [
      { p: "phrasal", tr: "yetişmek", d: "Önde giden birine ya da bir seviyeye ulaşmak.", ex: "Go ahead; I'll catch up with you later.", exTr: "Sen git, sonra sana yetişirim." },
      { p: "phrasal", tr: "hasret gidermek, haberleşmek", d: "Uzun süredir görmediğin biriyle görüşüp haberleşmek.", ex: "It was great to catch up with old friends.", exTr: "Eski arkadaşlarla hasret gidermek harikaydı." },
      { p: "phrasal", tr: "(sonuç) birinin peşini bulmak", d: "Kötü davranışların sonunda karşılığının gelmesi.", ex: "His lies finally caught up with him.", exTr: "Yalanları sonunda onun peşini buldu." }
    ]
  },
  "come on": {
    senses: [
      { p: "exclamation", tr: "Hadi!", d: "Birini acele ettirmek ya da cesaretlendirmek için.", ex: "Come on, we'll miss the train!", exTr: "Hadi, treni kaçıracağız!" },
      { p: "exclamation", tr: "Hadi ama! (inanmama)", d: "Birinin söylediğine inanmadığını göstermek için.", ex: "Oh, come on! That can't be true.", exTr: "Hadi ama! Bu doğru olamaz." },
      { p: "phrasal", tr: "(ışık, cihaz) yanmak, açılmak", d: "Bir cihazın çalışmaya başlaması.", ex: "The lights came on at six.", exTr: "Işıklar saat altıda yandı." }
    ]
  },
  "complement": {
    senses: [
      { p: "verb", tr: "tamamlamak, bütünlemek", d: "Bir şeyi daha iyi ya da eksiksiz hâle getirmek.", ex: "The wine complements the fish perfectly.", exTr: "Şarap balığı mükemmel tamamlıyor." },
      { p: "noun", tr: "(dilbilgisi) tümleç", d: "Fiili tamamlayan öğe.", ex: "In 'She is a doctor', 'a doctor' is the complement.", exTr: "'She is a doctor' cümlesinde 'a doctor' tümleçtir." }
    ],
    note: "'Complement' (tamamlamak) ile 'compliment' (iltifat) aynı okunur ama farklı kelimelerdir."
  },
  "converse": {
    senses: [
      { p: "verb", tr: "sohbet etmek (/kənˈvɜːs/)", d: "Resmî dilde konuşmak.", ex: "They conversed in French.", exTr: "Fransızca sohbet ettiler." },
      { p: "noun / adjective", tr: "ters, karşıt (/ˈkɒnvɜːs/)", d: "Bir şeyin tersi; 'conversely' tersine.", ex: "The converse is also true.", exTr: "Tersi de doğrudur." }
    ]
  },
  "failure": {
    senses: [
      { p: "noun", tr: "başarısızlık", d: "Bir şeyi başaramama.", ex: "The plan was a complete failure.", exTr: "Plan tam bir başarısızlıktı." },
      { p: "noun", tr: "(organ, makine) yetmezlik, arıza", d: "Bir organın ya da sistemin çalışmaması: heart failure = kalp yetmezliği.", ex: "The accident was caused by engine failure.", exTr: "Kazaya motor arızası neden oldu." },
      { p: "noun", tr: "failure to V1: -memesi, -mama", d: "Bir şeyi yapmama durumu.", ex: "His failure to reply was rude.", exTr: "Cevap vermemesi kabaca bir davranıştı." }
    ]
  },
  "flesh": {
    senses: [
      { p: "noun", tr: "et (vücut)", d: "İnsan ya da hayvan vücudundaki yumuşak doku.", ex: "The knife cut into his flesh.", exTr: "Bıçak etine saplandı." },
      { p: "noun", tr: "meyve eti", d: "Meyvenin yenilen yumuşak kısmı.", ex: "The flesh of a mango is sweet and orange.", exTr: "Manganın eti tatlı ve turuncudur." },
      { p: "phrase", tr: "in the flesh: bizzat, canlı canlı", d: "Fotoğrafta değil gerçekte.", ex: "I saw my favourite singer in the flesh!", exTr: "En sevdiğim şarkıcıyı canlı canlı gördüm!" }
    ]
  },
  "get around": {
    senses: [
      { p: "phrasal", tr: "dolaşmak, gezmek", d: "Bir yerde bir yerden başka yere gitmek.", ex: "The easiest way to get around Istanbul is by ferry and metro.", exTr: "İstanbul'da dolaşmanın en kolay yolu vapur ve metro." },
      { p: "phrasal", tr: "(sorun, kural) aşmak, etrafından dolaşmak", d: "Bir engeli çözmenin yolunu bulmak.", ex: "We found a way to get around the problem.", exTr: "Sorunu aşmanın bir yolunu bulduk." },
      { p: "phrasal", tr: "(haber) yayılmak", d: "Bir haberin birçok kişiye ulaşması.", ex: "News gets around fast in a small town.", exTr: "Küçük bir kasabada haber çabuk yayılır." }
    ],
    note: "'Get around to + V-ing' sonunda bir şeyi yapmaya fırsat bulmak demektir."
  },
  "hardware": {
    senses: [
      { p: "noun", tr: "(bilgisayar) donanım", d: "Bilgisayarın fiziksel parçaları; 'software' yazılım.", ex: "The problem is with the hardware, not the software.", exTr: "Sorun yazılımda değil, donanımda." },
      { p: "noun", tr: "hırdavat", d: "Çekiç, çivi gibi alet ve malzemeler.", ex: "You can buy screws at the hardware store.", exTr: "Vidaları hırdavatçıdan alabilirsin." }
    ]
  },
  "hold back": {
    senses: [
      { p: "phrasal", tr: "(gelişmeyi) engellemek", d: "Birinin ya da bir şeyin ilerlemesini durdurmak.", ex: "Fear of making mistakes can hold you back.", exTr: "Hata yapma korkusu ilerlemeni engelleyebilir." },
      { p: "phrasal", tr: "(duygu) tutmak, bastırmak", d: "Bir duyguyu göstermemek.", ex: "She couldn't hold back her tears.", exTr: "Gözyaşlarını tutamadı." },
      { p: "phrasal", tr: "(bilgi) saklamak", d: "Bir bilgiyi söylememek.", ex: "I think he's holding something back.", exTr: "Bence bir şey saklıyor." }
    ]
  },
  "judgement": {
    senses: [
      { p: "noun", tr: "sağduyu, muhakeme", d: "Doğru karar verme yeteneği.", ex: "I trust your judgement.", exTr: "Muhakemene güveniyorum." },
      { p: "noun", tr: "görüş, değerlendirme", d: "Bir şey hakkında varılan kanaat.", ex: "In my judgement, the plan will work.", exTr: "Bence plan işe yarayacak." },
      { p: "noun", tr: "(mahkeme) karar, hüküm", d: "Mahkemenin verdiği karar.", ex: "The court will give its judgement next week.", exTr: "Mahkeme kararını gelecek hafta verecek." }
    ],
    note: "ABD'de genellikle 'judgment' yazılır."
  },
  "lay down": {
    senses: [
      { p: "phrasal", tr: "(kural, ilke) koymak, belirlemek", d: "Resmî olarak kural koymak.", ex: "The rules are laid down in the student handbook.", exTr: "Kurallar öğrenci el kitabında belirtilmiştir." },
      { p: "phrasal", tr: "yere koymak; (silah) bırakmak", d: "Bir şeyi yere bırakmak ya da savaşmayı bırakmak.", ex: "The soldiers laid down their weapons.", exTr: "Askerler silahlarını bıraktı." }
    ]
  },
  "license": {
    senses: [
      { p: "noun", tr: "ehliyet, ruhsat, lisans", d: "Bir şeyi yapma izni veren resmî belge: driving licence.", ex: "You need a license to sell alcohol.", exTr: "Alkol satmak için ruhsat gerekir." },
      { p: "verb", tr: "ruhsat vermek, izin vermek", d: "Resmî olarak yetki vermek.", ex: "The restaurant is licensed to serve wine.", exTr: "Restoranın şarap servisi yapma izni var." }
    ],
    note: "İngiliz İngilizcesinde isim 'licence', fiil 'license' yazılır; Amerikan İngilizcesinde ikisi de 'license'."
  },
  "military": {
    senses: [
      { p: "noun", tr: "ordu, silahlı kuvvetler (the military)", d: "Bir ülkenin askeri gücü.", ex: "He joined the military after school.", exTr: "Okuldan sonra orduya katıldı." },
      { p: "adjective", tr: "askeri", d: "Ordu ile ilgili: military service = askerlik.", ex: "Military service is compulsory in some countries.", exTr: "Bazı ülkelerde askerlik zorunludur." }
    ]
  },
  "orange": {
    senses: [
      { p: "noun", tr: "portakal", d: "Turuncu renkli turunçgil meyvesi.", ex: "I drink orange juice every morning.", exTr: "Her sabah portakal suyu içerim." },
      { p: "adjective / noun", tr: "turuncu", d: "Portakal rengi.", ex: "She painted the door orange.", exTr: "Kapıyı turuncuya boyadı." }
    ]
  },
  "passing": {
    senses: [
      { p: "phrase", tr: "in passing: laf arasında, geçerken", d: "Ana konu değilken kısaca.", ex: "She mentioned her new job in passing.", exTr: "Yeni işinden laf arasında bahsetti." },
      { p: "adjective", tr: "geçici, kısa süreli", d: "Uzun sürmeyen: a passing interest.", ex: "It was just a passing interest.", exTr: "Bu sadece geçici bir ilgiydi." },
      { p: "noun", tr: "(zaman) geçmesi; vefat", d: "Zamanın ilerlemesi ya da birinin ölümü (kibar dil).", ex: "We were sad to hear of his passing.", exTr: "Vefat haberine çok üzüldük." },
      { p: "adjective", tr: "geçen (araç, kişi)", d: "Yanından geçip giden.", ex: "She waved at a passing car.", exTr: "Geçen bir arabaya el salladı." }
    ]
  },
  "phase": {
    senses: [
      { p: "noun", tr: "aşama, evre", d: "Bir sürecin bölümlerinden biri.", ex: "The first phase of the project is complete.", exTr: "Projenin ilk aşaması tamamlandı." },
      { p: "noun", tr: "geçici dönem (hevesi)", d: "Özellikle gençlerin geçici davranışları: It's just a phase.", ex: "Don't worry, it's just a phase.", exTr: "Merak etme, bu geçici bir dönem." },
      { p: "phrasal", tr: "phase in / phase out: aşamalı başlatmak / kaldırmak", d: "Bir şeyi kademeli olarak uygulamaya koymak ya da bırakmak.", ex: "Plastic bags will be phased out by 2030.", exTr: "Plastik poşetler 2030'a kadar aşamalı olarak kaldırılacak." }
    ]
  },
  "pick": {
    senses: [
      { p: "verb", tr: "seçmek", d: "Birkaç seçenek arasından birini almak.", ex: "Pick a number between one and ten.", exTr: "Birle on arasında bir sayı seç." },
      { p: "verb", tr: "(meyve, çiçek) toplamak, koparmak", d: "Bir bitkiden koparmak.", ex: "We picked cherries in the garden.", exTr: "Bahçede kiraz topladık." },
      { p: "phrase", tr: "take your pick: istediğini seç", d: "Seçimi birine bırakmak.", ex: "There are three cakes; take your pick.", exTr: "Üç pasta var; istediğini seç." }
    ],
    note: "'Pick a fight' kavga çıkarmak, 'pick someone's pocket' yankesicilik yapmak demektir."
  },
  "pin": {
    senses: [
      { p: "noun / verb", tr: "toplu iğne, raptiye; iğnelemek, tutturmak", d: "Kâğıt ya da kumaşı tutturmaya yarayan ince metal.", ex: "She pinned the notice to the board.", exTr: "Duyuruyu panoya tutturdu." },
      { p: "noun", tr: "PIN (şifre)", d: "Banka kartı şifresi (Personal Identification Number).", ex: "Never tell anyone your PIN.", exTr: "Şifreni asla kimseye söyleme." },
      { p: "phrasal", tr: "pin down: kesin olarak belirlemek", d: "Bir şeyi tam olarak tespit etmek.", ex: "Doctors couldn't pin down the cause of the pain.", exTr: "Doktorlar ağrının nedenini kesin olarak saptayamadı." }
    ]
  },
  "possession": {
    senses: [
      { p: "noun", tr: "sahip olma, elde bulundurma", d: "Bir şeyin birinin elinde olması: in possession of.", ex: "He was arrested for possession of drugs.", exTr: "Uyuşturucu bulundurmaktan tutuklandı." },
      { p: "noun", tr: "possessions: eşyalar, mal mülk", d: "Birine ait şeyler.", ex: "She lost all her possessions in the fire.", exTr: "Yangında bütün eşyalarını kaybetti." },
      { p: "noun", tr: "(sporda) top hâkimiyeti", d: "Topun bir takımda olması.", ex: "Our team had 60% possession.", exTr: "Takımımız %60 topa sahip oldu." }
    ]
  },
  "pot": {
    senses: [
      { p: "noun", tr: "tencere", d: "Yemek pişirmek için derin kap.", ex: "She made a big pot of soup.", exTr: "Büyük bir tencere çorba yaptı." },
      { p: "noun", tr: "saksı", d: "Bitki yetiştirilen kap.", ex: "Put the plant in a bigger pot.", exTr: "Bitkiyi daha büyük bir saksıya koy." },
      { p: "noun", tr: "demlik; (çay, kahve) bir demlik dolusu", d: "Çay ya da kahve kabı.", ex: "I'll make a pot of tea.", exTr: "Bir demlik çay yapayım." }
    ]
  },
  "put aside": {
    senses: [
      { p: "phrasal", tr: "(para, zaman) ayırmak, biriktirmek", d: "Bir amaç için bir kenara koymak.", ex: "I put aside a little money every month.", exTr: "Her ay biraz para biriktiriyorum." },
      { p: "phrasal", tr: "(sorun, fark) bir kenara bırakmak", d: "Bir şeyi şimdilik göz ardı etmek.", ex: "Let's put aside our differences and work together.", exTr: "Farklılıklarımızı bir kenara bırakıp birlikte çalışalım." }
    ]
  },
  "refer to": {
    senses: [
      { p: "phrasal", tr: "-den söz etmek, -e değinmek", d: "Bir şeyden bahsetmek.", ex: "In her speech, she referred to the economic crisis.", exTr: "Konuşmasında ekonomik krize değindi." },
      { p: "phrasal", tr: "anlamına gelmek, kastetmek", d: "Bir kelimenin bir şeyi ifade etmesi.", ex: "The term 'flora' refers to plant life.", exTr: "'Flora' terimi bitki örtüsünü ifade eder." },
      { p: "phrasal", tr: "-e başvurmak, bakmak", d: "Bilgi için bir kaynağa bakmak.", ex: "You may refer to your notes during the exam.", exTr: "Sınav sırasında notlarına bakabilirsin." },
      { p: "verb", tr: "refer someone to: (birini) yönlendirmek", d: "Birini bir uzmana göndermek.", ex: "My doctor referred me to a specialist.", exTr: "Doktorum beni bir uzmana yönlendirdi." }
    ]
  },
  "relate": {
    senses: [
      { p: "verb", tr: "relate to: kendini özdeşleştirmek, anlamak", d: "Birinin duygularını anlamak ya da benzer deneyimi paylaşmak.", ex: "I can relate to how you feel.", exTr: "Ne hissettiğini anlayabiliyorum." },
      { p: "verb", tr: "ilişkilendirmek, ilgili olmak", d: "İki şey arasında bağlantı kurmak.", ex: "The report relates poor health to low income.", exTr: "Rapor kötü sağlığı düşük gelirle ilişkilendiriyor." },
      { p: "verb", tr: "anlatmak (resmî)", d: "Bir hikâyeyi anlatmak.", ex: "He related the story of his journey.", exTr: "Yolculuğunun hikâyesini anlattı." }
    ]
  },
  "reverse": {
    senses: [
      { p: "verb", tr: "tersine çevirmek, geri almak", d: "Bir kararı ya da durumu tam tersine çevirmek.", ex: "The court reversed the earlier decision.", exTr: "Mahkeme önceki kararı bozdu." },
      { p: "noun / adjective", tr: "ters; tersi", d: "Bir şeyin tam karşıtı: in reverse order.", ex: "Read the names in reverse order.", exTr: "İsimleri ters sırayla oku." },
      { p: "verb", tr: "(araba) geri geri gitmek", d: "Aracı geriye sürmek.", ex: "She reversed the car out of the garage.", exTr: "Arabayı garajdan geri geri çıkardı." }
    ]
  },
  "ruler": {
    senses: [
      { p: "noun", tr: "cetvel", d: "Düz çizgi çizmeye ve ölçmeye yarayan araç.", ex: "Use a ruler to draw a straight line.", exTr: "Düz bir çizgi çizmek için cetvel kullan." },
      { p: "noun", tr: "hükümdar, yönetici", d: "Bir ülkeyi yöneten kişi.", ex: "Suleiman the Magnificent was a powerful ruler.", exTr: "Kanuni Sultan Süleyman güçlü bir hükümdardı." }
    ]
  },
  "sack": {
    senses: [
      { p: "noun", tr: "çuval, torba", d: "Büyük kaba kumaştan torba.", ex: "He carried a sack of potatoes.", exTr: "Bir çuval patates taşıdı." },
      { p: "verb / noun", tr: "(UK) işten kovmak; kovulma", d: "Gündelik dilde 'fire'; 'get the sack' kovulmak.", ex: "He got the sack for being late every day.", exTr: "Her gün geç kaldığı için kovuldu." }
    ],
    note: "'Hit the sack' yatıp uyumak demektir."
  },
  "scheme": {
    senses: [
      { p: "noun", tr: "(resmî) plan, program", d: "UK'de devletin ya da kurumun düzenli programı.", ex: "The government started a new scheme to help young workers.", exTr: "Hükümet genç çalışanlara yardım için yeni bir program başlattı." },
      { p: "noun / verb", tr: "dolap, entrika; entrika çevirmek", d: "Gizli, hileli plan.", ex: "He was caught in a scheme to cheat investors.", exTr: "Yatırımcıları dolandırma planıyla yakalandı." },
      { p: "phrase", tr: "colour scheme: renk düzeni", d: "Bir yerde kullanılan renklerin uyumu.", ex: "I like the colour scheme of your living room.", exTr: "Oturma odanın renk düzenini beğendim." }
    ]
  },
  "secondary": {
    senses: [
      { p: "adjective", tr: "ikincil, ikinci derecede", d: "Daha az önemli.", ex: "Price is a secondary issue; quality comes first.", exTr: "Fiyat ikincil bir mesele; kalite önce gelir." },
      { p: "adjective", tr: "ortaöğretim (secondary school)", d: "11-18 yaş arası okul (UK).", ex: "She teaches at a secondary school.", exTr: "Bir ortaöğretim okulunda öğretmen." },
      { p: "adjective", tr: "ikincil (kaynak)", d: "Başka kaynakları yorumlayan: secondary source.", ex: "A textbook is a secondary source.", exTr: "Ders kitabı ikincil bir kaynaktır." }
    ]
  },
  "see through": {
    senses: [
      { p: "phrasal", tr: "(hilesini) anlamak, kanmamak", d: "Birinin gerçek niyetini fark etmek.", ex: "I saw through his lies immediately.", exTr: "Yalanlarını hemen anladım." },
      { p: "phrasal", tr: "sonuna kadar götürmek", d: "Bir işi bitene kadar sürdürmek.", ex: "She promised to see the project through.", exTr: "Projeyi sonuna kadar götüreceğine söz verdi." }
    ],
    note: "'See-through' sıfat olarak şeffaf, içi görünen demektir."
  },
  "select": {
    senses: [
      { p: "verb", tr: "seçmek", d: "Dikkatle seçmek ('choose'dan daha resmî).", ex: "Select the correct answer.", exTr: "Doğru cevabı seçin." },
      { p: "adjective", tr: "seçkin, seçilmiş", d: "Az sayıda ve özel.", ex: "Only a select group of students was invited.", exTr: "Yalnızca seçilmiş bir öğrenci grubu davet edildi." }
    ]
  },
  "set aside": {
    senses: [
      { p: "phrasal", tr: "(para, zaman) ayırmak", d: "Belirli bir amaç için saklamak.", ex: "Set aside an hour every day for reading.", exTr: "Her gün okumaya bir saat ayır." },
      { p: "phrasal", tr: "bir kenara bırakmak", d: "Bir şeyi şimdilik görmezden gelmek.", ex: "Let's set aside our personal feelings.", exTr: "Kişisel duygularımızı bir kenara bırakalım." },
      { p: "phrasal", tr: "(mahkeme kararını) bozmak", d: "Bir kararı geçersiz kılmak.", ex: "The higher court set aside the verdict.", exTr: "Üst mahkeme kararı bozdu." }
    ]
  },
  "set out": {
    senses: [
      { p: "phrasal", tr: "yola çıkmak", d: "Bir yolculuğa başlamak.", ex: "We set out early in the morning.", exTr: "Sabah erkenden yola çıktık." },
      { p: "phrasal", tr: "(set out to) -meyi amaçlamak, işe koyulmak", d: "Bir amaçla bir şeye başlamak.", ex: "She set out to become a doctor.", exTr: "Doktor olmayı hedefledi." },
      { p: "phrasal", tr: "(ayrıntılı) açıklamak, ortaya koymak", d: "Bir şeyi açıkça yazmak ya da anlatmak.", ex: "The report sets out the main problems.", exTr: "Rapor başlıca sorunları ortaya koyuyor." }
    ]
  },
  "share": {
    senses: [
      { p: "verb", tr: "paylaşmak", d: "Bir şeyi başkasıyla birlikte kullanmak ya da bölmek.", ex: "I share a flat with two friends.", exTr: "İki arkadaşımla aynı evi paylaşıyorum." },
      { p: "noun", tr: "pay", d: "Bir bütünden düşen kısım.", ex: "Everyone paid their share of the bill.", exTr: "Herkes hesaptaki payını ödedi." },
      { p: "noun", tr: "hisse (senedi)", d: "Bir şirketin sahiplik birimi.", ex: "He bought shares in a tech company.", exTr: "Bir teknoloji şirketinden hisse aldı." },
      { p: "verb", tr: "(fikir, bilgi) paylaşmak; (görüşe) katılmak", d: "Aynı görüşe sahip olmak ya da bilgi vermek.", ex: "I don't share your opinion.", exTr: "Senin görüşüne katılmıyorum." }
    ]
  },
  "shoot": {
    senses: [
      { p: "verb", tr: "ateş etmek, vurmak", d: "Silahla ateş etmek.", ex: "The hunter shot a rabbit.", exTr: "Avcı bir tavşan vurdu." },
      { p: "verb / noun", tr: "(film, fotoğraf) çekmek; çekim", d: "Kamera ile çekim yapmak.", ex: "The film was shot in Cappadocia.", exTr: "Film Kapadokya'da çekildi." },
      { p: "verb", tr: "şut çekmek", d: "Topu kaleye ya da potaya atmak.", ex: "He shot and scored!", exTr: "Şut çekti ve gol attı!" },
      { p: "noun", tr: "filiz", d: "Bitkinin yeni sürgünü.", ex: "Green shoots appeared in spring.", exTr: "İlkbaharda yeşil filizler çıktı." }
    ],
    note: "Düzensiz fiil: shoot – shot – shot."
  },
  "since": {
    senses: [
      { p: "conjunction", tr: "çünkü, -diği için", d: "Bir nedeni bildirir (bilinen bir neden).", ex: "Since you're here, you can help me.", exTr: "Madem buradasın, bana yardım edebilirsin." },
      { p: "preposition", tr: "-den beri", d: "Present Perfect ile bir başlangıç noktası bildirir.", ex: "I have lived here since 2015.", exTr: "2015'ten beri burada yaşıyorum." },
      { p: "adverb", tr: "o zamandan beri", d: "Geçmişteki bir andan şimdiye kadar.", ex: "We met in 2010 and have been friends ever since.", exTr: "2010'da tanıştık ve o zamandan beri arkadaşız." }
    ],
    note: "'Since' başlangıç noktasıyla (since Monday), 'for' süreyle kullanılır (for three days)."
  },
  "sphere": {
    senses: [
      { p: "noun", tr: "küre", d: "Top şeklinde geometrik cisim.", ex: "The Earth is not a perfect sphere.", exTr: "Dünya kusursuz bir küre değildir." },
      { p: "noun", tr: "alan, saha (etki)", d: "Bir etkinlik ya da ilgi alanı: the political sphere.", ex: "Women are now active in every sphere of public life.", exTr: "Kadınlar artık kamusal hayatın her alanında etkin." }
    ]
  },
  "spread": {
    senses: [
      { p: "verb", tr: "yayılmak; yaymak", d: "Daha geniş bir alana ulaşmak.", ex: "The virus spread quickly.", exTr: "Virüs hızla yayıldı." },
      { p: "verb", tr: "sürmek", d: "Yumuşak bir maddeyi yüzeye yaymak.", ex: "She spread butter on her bread.", exTr: "Ekmeğine tereyağı sürdü." },
      { p: "verb", tr: "(zamana) yaymak", d: "Bir işi uzun süreye bölmek.", ex: "You can spread the payments over twelve months.", exTr: "Ödemeleri on iki aya yayabilirsin." }
    ],
    note: "Düzensiz fiil ve üç hâli aynıdır: spread – spread – spread."
  },
  "stand by": {
    senses: [
      { p: "phrasal", tr: "(birinin) yanında olmak, desteklemek", d: "Zor zamanda birine destek olmak.", ex: "My family stood by me when I lost my job.", exTr: "İşimi kaybettiğimde ailem yanımda durdu." },
      { p: "phrasal", tr: "(sözünün, kararının) arkasında durmak", d: "Söylediği şeyi değiştirmemek.", ex: "I stand by what I said.", exTr: "Söylediğimin arkasındayım." },
      { p: "phrasal", tr: "hazır beklemek", d: "Gerektiğinde harekete geçmek üzere beklemek.", ex: "Ambulances were standing by.", exTr: "Ambulanslar hazırda bekliyordu." },
      { p: "phrasal", tr: "seyirci kalmak", d: "Kötü bir şeye müdahale etmemek.", ex: "We can't just stand by and watch.", exTr: "Öylece seyirci kalamayız." }
    ]
  },
  "stand for": {
    senses: [
      { p: "phrasal", tr: "(kısaltma) ... anlamına gelmek", d: "Bir kısaltmanın açılımı olmak.", ex: "BBC stands for British Broadcasting Corporation.", exTr: "BBC, British Broadcasting Corporation'ın kısaltmasıdır." },
      { p: "phrasal", tr: "savunmak, temsil etmek", d: "Bir ilkeyi desteklemek.", ex: "The party stands for equality.", exTr: "Parti eşitliği savunuyor." },
      { p: "phrasal", tr: "(won't stand for) katlanmamak, göz yummamak", d: "Olumsuz cümlelerde bir şeye izin vermemek.", ex: "I won't stand for this behaviour.", exTr: "Bu davranışa göz yummam." }
    ]
  },
  "start up": {
    senses: [
      { p: "phrasal", tr: "(motor, bilgisayar) çalıştırmak; çalışmak", d: "Bir makineyi çalıştırmak.", ex: "The engine won't start up.", exTr: "Motor çalışmıyor." },
      { p: "phrasal", tr: "(iş) kurmak", d: "Yeni bir şirket başlatmak; 'start-up' yeni girişim.", ex: "They started up a small online business.", exTr: "Küçük bir internet işi kurdular." }
    ]
  },
  "step up": {
    senses: [
      { p: "phrasal", tr: "artırmak, yoğunlaştırmak", d: "Çabayı ya da hızı artırmak.", ex: "The police have stepped up security at the airport.", exTr: "Polis havalimanında güvenliği artırdı." },
      { p: "phrasal", tr: "sorumluluk almak, öne çıkmak", d: "Gerektiğinde bir görevi üstlenmek.", ex: "When the captain was injured, she stepped up.", exTr: "Kaptan sakatlanınca sorumluluğu o üstlendi." }
    ]
  },
  "strip": {
    senses: [
      { p: "noun", tr: "şerit, ince uzun parça", d: "Dar ve uzun parça: Gaza Strip = Gazze Şeridi.", ex: "Cut the paper into thin strips.", exTr: "Kâğıdı ince şeritler hâlinde kes." },
      { p: "verb", tr: "soymak, sökmek, kazımak", d: "Bir yüzeyin kaplamasını çıkarmak.", ex: "We stripped the old wallpaper.", exTr: "Eski duvar kâğıdını söktük." },
      { p: "verb", tr: "soyunmak", d: "Giysilerini çıkarmak.", ex: "The doctor asked him to strip to the waist.", exTr: "Doktor ondan belden yukarısını soyunmasını istedi." },
      { p: "verb", tr: "(hak, unvan) elinden almak (strip of)", d: "Birinin bir şeyini resmî olarak almak.", ex: "He was stripped of his medal.", exTr: "Madalyası elinden alındı." }
    ]
  },
  "submit": {
    senses: [
      { p: "verb", tr: "teslim etmek, sunmak", d: "Ödev, başvuru ya da belgeyi resmî olarak vermek.", ex: "Submit your application before 1 May.", exTr: "Başvurunu 1 Mayıs'tan önce teslim et." },
      { p: "verb", tr: "boyun eğmek (submit to)", d: "İsteksizce birinin gücünü kabul etmek.", ex: "They refused to submit to the new rules.", exTr: "Yeni kurallara boyun eğmeyi reddettiler." }
    ],
    note: "İsmi 'submission'dır (teslim; boyun eğme)."
  },
  "superior": {
    senses: [
      { p: "adjective", tr: "üstün, daha iyi (superior to)", d: "Daha kaliteli ya da daha iyi ('than' almaz).", ex: "This model is superior to the old one.", exTr: "Bu model eskisinden üstün." },
      { p: "noun", tr: "amir, üst", d: "İş yerinde daha yüksek mevkideki kişi.", ex: "Report the problem to your superior.", exTr: "Sorunu amirine bildir." },
      { p: "adjective", tr: "kibirli, üstten bakan", d: "Kendini başkalarından üstün gören.", ex: "She has a superior attitude.", exTr: "Tepeden bakan bir tavrı var." }
    ]
  },
  "substitute": {
    senses: [
      { p: "verb", tr: "yerine kullanmak (substitute X for Y)", d: "Bir şeyin yerine başka bir şey koymak.", ex: "You can substitute honey for sugar in this recipe.", exTr: "Bu tarifte şeker yerine bal kullanabilirsin." },
      { p: "noun", tr: "yedek (oyuncu), vekil öğretmen", d: "Birinin yerine geçen kişi.", ex: "He came on as a substitute in the second half.", exTr: "İkinci yarıda yedek olarak oyuna girdi." },
      { p: "noun", tr: "ikame, alternatif (substitute for)", d: "Bir şeyin yerini tutan şey.", ex: "There is no substitute for hard work.", exTr: "Sıkı çalışmanın yerini hiçbir şey tutamaz." }
    ],
    note: "Dikkat: 'substitute X for Y' = Y yerine X kullanmak (X yeni olandır)."
  },
  "swing": {
    senses: [
      { p: "verb", tr: "sallanmak; sallamak", d: "İleri geri hareket etmek.", ex: "The children were swinging on the gate.", exTr: "Çocuklar kapıda sallanıyordu." },
      { p: "noun", tr: "salıncak", d: "Çocukların sallandığı oturak.", ex: "There are swings in the park.", exTr: "Parkta salıncaklar var." },
      { p: "noun", tr: "(ani) değişim", d: "Görüş ya da ruh hâlindeki ani değişim: mood swings.", ex: "She suffers from mood swings.", exTr: "Ani duygu değişimleri yaşıyor." }
    ],
    note: "Düzensiz fiil: swing – swung – swung. 'In full swing' tam gaz devam eden demektir."
  },
  "take up": {
    senses: [
      { p: "phrasal", tr: "(hobi, spor) başlamak", d: "Yeni bir uğraşa başlamak.", ex: "I've taken up yoga.", exTr: "Yogaya başladım." },
      { p: "phrasal", tr: "(yer, zaman) kaplamak, almak", d: "Bir alanı ya da süreyi doldurmak.", ex: "This sofa takes up too much space.", exTr: "Bu kanepe çok yer kaplıyor." },
      { p: "phrasal", tr: "(teklif) kabul etmek", d: "'Take someone up on an offer' teklifi kabul etmek.", ex: "I'll take you up on that offer.", exTr: "Bu teklifini kabul ediyorum." }
    ]
  },
  "tap": {
    senses: [
      { p: "noun", tr: "musluk (UK)", d: "Suyun aktığı musluk; ABD'de 'faucet'.", ex: "Don't leave the tap running.", exTr: "Musluğu açık bırakma." },
      { p: "verb / noun", tr: "hafifçe vurmak; dokunmak", d: "Parmakla hafifçe vurmak; ekrana dokunmak.", ex: "Tap the screen twice to zoom in.", exTr: "Yakınlaştırmak için ekrana iki kez dokun." },
      { p: "verb", tr: "(kaynak) kullanmak, yararlanmak (tap into)", d: "Bir kaynaktan faydalanmak.", ex: "The company wants to tap into the Asian market.", exTr: "Şirket Asya pazarına girmek istiyor." },
      { p: "verb", tr: "(telefonu) dinlemek", d: "Gizlice telefon dinlemek.", ex: "The police tapped his phone.", exTr: "Polis telefonunu dinledi." }
    ],
    note: "'Tap water' musluk suyu demektir."
  },
  "tape": {
    senses: [
      { p: "noun / verb", tr: "bant; bantlamak", d: "Yapışkan şerit.", ex: "Fix the poster to the wall with tape.", exTr: "Posteri duvara bantla yapıştır." },
      { p: "noun / verb", tr: "kaset, kayıt; kaydetmek", d: "Ses ya da görüntü kaydı (eski).", ex: "The interview was recorded on tape.", exTr: "Röportaj kasete kaydedildi." },
      { p: "phrase", tr: "red tape: bürokrasi, kırtasiyecilik", d: "Gereksiz resmî prosedürler.", ex: "Starting a business involves a lot of red tape.", exTr: "İş kurmak çok fazla bürokrasi gerektiriyor." }
    ]
  },
  "thesis": {
    senses: [
      { p: "noun", tr: "tez (yüksek lisans, doktora)", d: "Bir derece için yazılan uzun araştırma çalışması.", ex: "She is writing her master's thesis on climate policy.", exTr: "İklim politikası üzerine yüksek lisans tezini yazıyor." },
      { p: "noun", tr: "tez, ana fikir, iddia", d: "Bir yazıda savunulan ana düşünce: thesis statement.", ex: "Your essay needs a clear thesis statement.", exTr: "Kompozisyonunun net bir tez cümlesine ihtiyacı var." }
    ],
    note: "Çoğulu 'theses' (/ˈθiːsiːz/)'tir."
  },
  "trace": {
    senses: [
      { p: "noun", tr: "iz, belirti", d: "Bir şeyin varlığını gösteren küçük işaret: without trace.", ex: "The ship disappeared without a trace.", exTr: "Gemi iz bırakmadan kayboldu." },
      { p: "verb", tr: "izini sürmek, bulmak", d: "Birini ya da bir şeyi araştırıp bulmak.", ex: "Police traced the call to a hotel.", exTr: "Polis aramanın bir otelden yapıldığını tespit etti." },
      { p: "verb", tr: "(kökenini) izlemek (trace back)", d: "Bir şeyin kökenini bulmak.", ex: "The tradition can be traced back to the 15th century.", exTr: "Bu geleneğin kökeni 15. yüzyıla kadar uzanıyor." },
      { p: "noun", tr: "eser miktar", d: "Çok küçük miktar: traces of nuts.", ex: "This product may contain traces of nuts.", exTr: "Bu ürün eser miktarda kuruyemiş içerebilir." }
    ]
  },
  "transfer": {
    senses: [
      { p: "verb / noun", tr: "aktarmak, havale etmek; havale", d: "Parayı ya da bilgiyi bir yerden başka yere göndermek.", ex: "I transferred the money to your account.", exTr: "Parayı hesabına aktardım." },
      { p: "verb / noun", tr: "(okul, iş, takım) nakil; transfer olmak", d: "Başka bir yere geçmek.", ex: "He transferred to a university in Ankara.", exTr: "Ankara'daki bir üniversiteye yatay geçiş yaptı." },
      { p: "noun", tr: "(havalimanı) transfer", d: "Otel ile havalimanı arası ulaşım.", ex: "The price includes airport transfers.", exTr: "Fiyata havalimanı transferleri dahil." }
    ],
    note: "Fiil /trænsˈfɜː/, isim /ˈtrænsfɜː/ okunur."
  },
  "transport": {
    senses: [
      { p: "noun", tr: "ulaşım (UK)", d: "Taşıma sistemi: public transport = toplu taşıma (ABD: transportation).", ex: "Public transport is cheap in this city.", exTr: "Bu şehirde toplu taşıma ucuz." },
      { p: "verb", tr: "taşımak, nakletmek", d: "İnsan ya da mal taşımak.", ex: "The goods are transported by ship.", exTr: "Mallar gemiyle taşınıyor." }
    ],
    note: "Fiil /trænˈspɔːt/, isim /ˈtrænspɔːt/ okunur."
  },
  "uniform": {
    senses: [
      { p: "noun", tr: "üniforma, forma", d: "Okul, iş ya da takım için giyilen aynı tip giysi.", ex: "Students must wear a school uniform.", exTr: "Öğrencilerin okul forması giymesi zorunlu." },
      { p: "adjective", tr: "tek tip, aynı, değişmeyen", d: "Her yerde aynı olan.", ex: "The rooms are uniform in size.", exTr: "Odaların hepsi aynı büyüklükte." }
    ]
  },
  "venture": {
    senses: [
      { p: "noun", tr: "(riskli) girişim, iş", d: "Riskli yeni iş: joint venture = ortak girişim.", ex: "Their new business venture was a success.", exTr: "Yeni iş girişimleri başarılı oldu." },
      { p: "verb", tr: "cesaret edip gitmek, atılmak", d: "Tehlikeli ya da bilinmeyen bir yere gitmek.", ex: "Few people venture out in this cold.", exTr: "Bu soğukta pek az kişi dışarı çıkmaya cesaret ediyor." },
      { p: "phrase", tr: "venture capital: risk sermayesi", d: "Yeni şirketlere yapılan yatırım.", ex: "The start-up raised money from venture capital firms.", exTr: "Girişim, risk sermayesi şirketlerinden para topladı." }
    ]
  },
  "wear out": {
    senses: [
      { p: "phrasal", tr: "eskimek, aşınmak; eskitmek", d: "Kullanıla kullanıla bozulmak.", ex: "My shoes have worn out.", exTr: "Ayakkabılarım eskidi." },
      { p: "phrasal", tr: "çok yormak, bitkin düşürmek", d: "Birini çok yorgun bırakmak; 'worn out' bitkin.", ex: "The long journey wore me out.", exTr: "Uzun yolculuk beni bitirdi." }
    ]
  },
  "withdraw": {
    senses: [
      { p: "verb", tr: "(para) çekmek", d: "Bankadan para almak.", ex: "I need to withdraw some cash.", exTr: "Biraz nakit para çekmem gerekiyor." },
      { p: "verb", tr: "(asker) geri çekmek; çekilmek", d: "Bir yerden ayrılmak ya da birlikleri çıkarmak.", ex: "The troops were withdrawn from the area.", exTr: "Askerler bölgeden çekildi." },
      { p: "verb", tr: "(teklif, söz) geri almak; (yarıştan) çekilmek", d: "Bir şeyi iptal etmek ya da katılmaktan vazgeçmek.", ex: "She withdrew from the race because of an injury.", exTr: "Sakatlık nedeniyle yarıştan çekildi." }
    ],
    note: "Düzensiz fiil: withdraw – withdrew – withdrawn. 'Withdrawn' sıfat olarak içine kapanık demektir."
  },
  "write off": {
    senses: [
      { p: "phrasal", tr: "(borcu) silmek", d: "Bir borcun ödenmeyeceğini kabul edip iptal etmek.", ex: "The bank wrote off the debt.", exTr: "Banka borcu sildi." },
      { p: "phrasal", tr: "gözden çıkarmak, başarısız saymak", d: "Birinin ya da bir şeyin başarılı olamayacağına karar vermek.", ex: "Don't write him off; he might surprise you.", exTr: "Onu gözden çıkarma; seni şaşırtabilir." },
      { p: "phrasal", tr: "(aracı) hurdaya çıkarmak", d: "Aracın tamir edilemeyecek kadar hasar görmesi.", ex: "The car was written off after the accident.", exTr: "Kazadan sonra araba pert oldu." }
    ]
  },
  "to": {
    senses: [
      { p: "preposition", tr: "-e, -a (yön)", d: "Bir yere doğru hareketi gösterir.", ex: "I'm going to the library.", exTr: "Kütüphaneye gidiyorum." },
      { p: "infinitive", tr: "-mek, -mak; -mek için", d: "Fiilin mastar hâli ya da amaç bildirir.", ex: "I came here to study.", exTr: "Buraya ders çalışmak için geldim." },
      { p: "preposition", tr: "-e kadar", d: "Bir aralığın sonunu gösterir: from 9 to 5.", ex: "The shop is open from 9 to 6.", exTr: "Dükkân 9'dan 6'ya kadar açık." },
      { p: "preposition", tr: "(saat) kala", d: "Saatte 'kala' anlamında.", ex: "It's ten to five.", exTr: "Saat beşe on var." }
    ],
    note: "Bazı kalıplarda 'to' edattır ve ardından V-ing gelir: look forward to meeting you, be used to waking up early."
  },
  "premise": {
    senses: [
      { p: "noun", tr: "öncül, temel varsayım", d: "Bir düşüncenin, tezin ya da hesabın üzerine kurulduğu, doğru kabul edilen fikir.", ex: "The study is based on the premise that sleep improves memory.", exTr: "Çalışma, uykunun belleği güçlendirdiği varsayımına dayanıyor." },
      { p: "noun", tr: "(çoğul: premises) bina ve arazisi, işyeri", d: "Bir şirketin ya da kurumun kullandığı bina ve çevresindeki alan; bu anlamda hep çoğul kullanılır.", ex: "Smoking is not allowed anywhere on the premises.", exTr: "Bina ve arazisi içinde hiçbir yerde sigara içilmez." }
    ],
    note: "'İşyeri, bina' anlamında daima çoğuldur: on the premises (binada), off the premises (bina dışında). Tekil 'premise' öncül demektir."
  },
  "provision": {
    senses: [
      { p: "noun", tr: "sağlama, temin", d: "Bir şeyi ihtiyacı olanlara sağlama ya da hazır etme işi.", ex: "The provision of clean water is the council's top priority.", exTr: "Temiz su sağlanması belediyenin birinci önceliği." },
      { p: "noun", tr: "(yasa, sözleşme) hüküm, madde, şart", d: "Bir yasa ya da sözleşmede belli bir durumu düzenleyen bölüm.", ex: "A provision in the contract allows either side to cancel within 30 days.", exTr: "Sözleşmedeki bir hüküm, iki tarafa da 30 gün içinde fesih hakkı tanıyor." },
      { p: "noun", tr: "(çoğul: provisions) erzak, yiyecek stoku", d: "Yolculuk ya da zor bir dönem için hazırlanan yiyecek ve malzeme.", ex: "The climbers carried enough provisions for a week.", exTr: "Dağcılar bir haftaya yetecek erzak taşıdı." }
    ],
    note: "'make provision for' bir şey için önceden hazırlık yapmak demektir: make provision for retirement."
  },
  "yield": {
    senses: [
      { p: "verb", tr: "(ürün, sonuç) vermek, sağlamak", d: "Bir işin, araştırmanın ya da toprağın ürün, kâr veya sonuç ortaya çıkarması.", ex: "The new method yielded more accurate results.", exTr: "Yeni yöntem daha doğru sonuçlar verdi." },
      { p: "verb", tr: "boyun eğmek; (trafikte) yol vermek", d: "Baskıya dayanamayıp karşı tarafın isteğini kabul etmek; trafikte öbür araca öncelik tanımak.", ex: "The government refused to yield to public pressure.", exTr: "Hükümet kamuoyu baskısına boyun eğmeyi reddetti." },
      { p: "noun", tr: "verim, getiri", d: "Bir alandan alınan ürün miktarı ya da bir yatırımın getirisi.", ex: "Rice yields have doubled since the new irrigation system was built.", exTr: "Yeni sulama sistemi kurulduğundan beri pirinç verimi iki katına çıktı." }
    ],
    note: "Akademik metinlerde 'yield results / data / insights' kalıbı çok sık geçer. Yol tabelasındaki YIELD 'yol ver' demektir."
  },
  "stake": {
    senses: [
      { p: "noun", tr: "pay, hisse", d: "Bir şirkette ya da işte sahip olunan pay.", ex: "The bank bought a 20% stake in the company.", exTr: "Banka şirketin yüzde 20'lik hissesini satın aldı." },
      { p: "noun", tr: "(at stake) tehlikede olan, kaybedilebilecek şey", d: "Bir durumun sonucuna bağlı olarak kazanılıp kaybedilebilecek şey.", ex: "With the championship at stake, the players were nervous.", exTr: "Şampiyonluk söz konusu olunca oyuncular gergindi." },
      { p: "noun", tr: "kazık", d: "Yere çakılan, sivri uçlu tahta ya da metal çubuk.", ex: "They tied the young tree to a wooden stake.", exTr: "Fidanı tahta bir kazığa bağladılar." }
    ],
    note: "'at stake' (tehlikede, söz konusu) ve 'have a stake in' (bir işte çıkarı olmak) en sık kalıplardır. 'steak' (biftek) ile karıştırma."
  },
  "stem": {
    senses: [
      { p: "verb", tr: "(stem from) kaynaklanmak", d: "Bir sorunun ya da durumun bir şeyden doğması; hep 'from' ile kullanılır.", ex: "Many of his problems stem from a lack of sleep.", exTr: "Sorunlarının çoğu uykusuzluktan kaynaklanıyor." },
      { p: "noun", tr: "sap, gövde", d: "Bitkide yaprak ve çiçekleri taşıyan ana kısım.", ex: "Cut the stems of the flowers before putting them in water.", exTr: "Çiçekleri suya koymadan önce saplarını kes." },
      { p: "verb", tr: "durdurmak, önüne geçmek", d: "Bir akışı, artışı ya da kanamayı durdurmak.", ex: "The nurse pressed on the wound to stem the bleeding.", exTr: "Hemşire kanamayı durdurmak için yaraya bastırdı." }
    ],
    note: "Tıpta 'brain stem' beyin sapı, biyolojide 'stem cell' kök hücre demektir. 'stem from' akademik yazında 'kaynaklanmak' için en yaygın fiildir."
  },
  "render": {
    senses: [
      { p: "verb", tr: "(bir hale) getirmek", d: "Bir şeyi belli bir duruma sokmak; ardından sıfat gelir.", ex: "The injury rendered him unable to walk.", exTr: "Sakatlık onu yürüyemez hale getirdi." },
      { p: "verb", tr: "(hizmet, yardım) sunmak, vermek", d: "Resmî dilde bir hizmeti ya da yardımı sağlamak.", ex: "They were paid for services rendered.", exTr: "Verdikleri hizmetler için ödeme aldılar." },
      { p: "verb", tr: "(bilgisayar) görüntü oluşturmak", d: "Bir yazılımın bir görüntüyü ya da sayfayı ekrana çizmesi.", ex: "The program takes a few minutes to render the 3D model.", exTr: "Programın 3B modeli oluşturması birkaç dakika sürüyor." }
    ],
    note: "'render + nesne + sıfat' kalıbı 'make' gibi çalışır ama daha resmîdir: render something useless / invalid."
  },
  "utility": {
    senses: [
      { p: "noun", tr: "(çoğu kez çoğul) kamu hizmeti: elektrik, su, doğalgaz", d: "Evlere ve işyerlerine sağlanan elektrik, su, gaz gibi temel hizmetler.", ex: "The rent is £800 a month, including utilities.", exTr: "Kira, faturalar dahil aylık 800 sterlin." },
      { p: "noun", tr: "yarar, fayda", d: "Bir şeyin işe yarama derecesi.", ex: "Some experts question the utility of these tests.", exTr: "Bazı uzmanlar bu testlerin yararını sorguluyor." },
      { p: "adjective", tr: "çok amaçlı, işlevsel", d: "Farklı işlerde kullanılabilen; sıfat gibi isimden önce gelir.", ex: "We bought a utility vehicle for the farm.", exTr: "Çiftlik için çok amaçlı bir araç aldık." }
    ]
  },
  "vessel": {
    senses: [
      { p: "noun", tr: "gemi, büyük tekne", d: "Denizde yük ya da yolcu taşıyan büyük deniz aracı.", ex: "A fishing vessel sank off the coast last night.", exTr: "Dün gece kıyı açıklarında bir balıkçı teknesi battı." },
      { p: "noun", tr: "(kan) damar", d: "Vücutta kanı ya da başka sıvıları taşıyan kanal.", ex: "Smoking damages the walls of the blood vessels.", exTr: "Sigara kan damarlarının duvarlarına zarar verir." },
      { p: "noun", tr: "kap", d: "Sıvı koymak için kullanılan kase, küp gibi derin kap.", ex: "Ancient vessels made of clay were found at the site.", exTr: "Kazı alanında kilden yapılmış eski kaplar bulundu." }
    ]
  },
  "conviction": {
    senses: [
      { p: "noun", tr: "inanç, kanaat", d: "Güçlü ve kolay değişmeyen bir inanç.", ex: "She spoke with great conviction about climate change.", exTr: "İklim değişikliği hakkında büyük bir inançla konuştu." },
      { p: "noun", tr: "mahkûmiyet", d: "Mahkemenin bir kişiyi suçlu bulması.", ex: "He has two previous convictions for theft.", exTr: "Hırsızlıktan iki önceki mahkûmiyeti var." }
    ],
    note: "Fiil karşılıkları ayrıdır: 'convince' ikna etmek, 'convict' mahkûm etmek. Hukuk metinlerinde 'conviction' hep 'mahkûmiyet' demektir."
  },
  "execute": {
    senses: [
      { p: "verb", tr: "uygulamak, yürütmek", d: "Bir planı, komutu ya da görevi yerine getirmek.", ex: "The team executed the plan perfectly.", exTr: "Ekip planı kusursuz uyguladı." },
      { p: "verb", tr: "idam etmek", d: "Suçlu bulunan birini yasal karar sonucu öldürmek.", ex: "The prisoner was executed in 1952.", exTr: "Mahkûm 1952'de idam edildi." }
    ]
  },
  "execution": {
    senses: [
      { p: "noun", tr: "uygulama, yürütme", d: "Bir planın ya da işin hayata geçirilmesi ve bunun nasıl yapıldığı.", ex: "The idea was good, but the execution was poor.", exTr: "Fikir iyiydi ama uygulama zayıftı." },
      { p: "noun", tr: "idam", d: "Yasal olarak verilen ölüm cezasının yerine getirilmesi.", ex: "The execution was delayed after a last-minute appeal.", exTr: "Son dakika itirazı üzerine idam ertelendi." }
    ]
  },
  "faculty": {
    senses: [
      { p: "noun", tr: "fakülte", d: "Üniversitede bir bilim dalındaki bölümlerin oluşturduğu birim.", ex: "She teaches in the Faculty of Medicine.", exTr: "Tıp Fakültesinde ders veriyor." },
      { p: "noun", tr: "öğretim kadrosu", d: "(Özellikle ABD) bir üniversitede ders veren kişilerin tümü.", ex: "Faculty and students attended the meeting.", exTr: "Toplantıya öğretim üyeleri ve öğrenciler katıldı." },
      { p: "noun", tr: "yeti, beceri", d: "Görme, duyma, akıl yürütme gibi doğal zihinsel ya da bedensel yetenek.", ex: "At 95, she still has all her faculties.", exTr: "95 yaşında, hâlâ bütün yetileri yerinde." }
    ]
  },
  "gravity": {
    senses: [
      { p: "noun", tr: "yerçekimi, kütleçekimi", d: "Cisimleri yere ya da birbirine doğru çeken fiziksel kuvvet.", ex: "The Moon's gravity causes the tides.", exTr: "Gelgitlere Ay'ın çekim kuvveti yol açar." },
      { p: "noun", tr: "ciddiyet, ağırlık", d: "Bir durumun ne kadar ciddi ve önemli olduğu.", ex: "He didn't seem to understand the gravity of the situation.", exTr: "Durumun ciddiyetini anlamamış görünüyordu." }
    ],
    note: "Sıfatı 'grave' (ciddi, vahim) ikinci anlamla bağlantılıdır: a grave mistake."
  },
  "outstanding": {
    senses: [
      { p: "adjective", tr: "olağanüstü, seçkin", d: "Çok iyi, diğerlerinden açıkça üstün.", ex: "She received an award for outstanding achievement.", exTr: "Üstün başarı ödülü aldı." },
      { p: "adjective", tr: "ödenmemiş; henüz çözülmemiş", d: "Hâlâ ödenmesi ya da yapılması gereken.", ex: "You have an outstanding balance of 200 lira.", exTr: "200 liralık ödenmemiş borcunuz var." }
    ],
    note: "'outstanding issues / debts / work' ifadelerinde 'olağanüstü' değil 'bekleyen, ödenmemiş' anlamındadır."
  },
  "partial": {
    senses: [
      { p: "adjective", tr: "kısmi", d: "Tamamı değil, yalnızca bir bölümü.", ex: "The plan was only a partial success.", exTr: "Plan yalnızca kısmen başarılı oldu." },
      { p: "adjective", tr: "taraflı", d: "Bir tarafı kayıran, adil olmayan; zıttı 'impartial' (tarafsız).", ex: "The referee was accused of being partial.", exTr: "Hakem taraflı olmakla suçlandı." },
      { p: "adjective", tr: "(be partial to) düşkün olmak", d: "Bir şeyi çok sevmek; gündelik ve biraz eski üslupta.", ex: "I'm rather partial to chocolate cake.", exTr: "Çikolatalı keke epey düşkünümdür." }
    ]
  },
  "liable": {
    senses: [
      { p: "adjective", tr: "(yasal olarak) sorumlu", d: "Bir zarar ya da borç için hukuken sorumlu olan; 'for' ile kullanılır.", ex: "The company was held liable for the accident.", exTr: "Şirket kazadan sorumlu tutuldu." },
      { p: "adjective", tr: "(be liable to) -meye yatkın, -mesi muhtemel", d: "Bir şeyin olması ya da yapılması büyük olasılık olan, genelde kötü bir şey.", ex: "This road is liable to flood after heavy rain.", exTr: "Bu yolu şiddetli yağmurdan sonra su basabilir." }
    ],
    note: "'liable for' sorumluluk, 'liable to + fiil' yatkınlık bildirir. İkisini edatla ayırt et."
  },
  "liability": {
    senses: [
      { p: "noun", tr: "(hukuki) sorumluluk, yükümlülük", d: "Bir zarar ya da borçtan yasal olarak sorumlu olma durumu.", ex: "The company denied any liability for the damage.", exTr: "Şirket hasar için hiçbir sorumluluk kabul etmedi." },
      { p: "noun", tr: "(çoğul: liabilities) borçlar", d: "Muhasebede bir kurumun ödemek zorunda olduğu tutarlar; karşıtı 'assets'.", ex: "The firm's liabilities exceed its assets.", exTr: "Firmanın borçları varlıklarını aşıyor." },
      { p: "noun", tr: "yük, zarar veren kişi ya da şey", d: "Bir gruba ya da işe sorun çıkaran, dezavantaj olan kişi veya şey.", ex: "His temper has become a liability to the team.", exTr: "Öfkesi takım için bir yük haline geldi." }
    ]
  },
  "prompt": {
    senses: [
      { p: "verb", tr: "yol açmak, harekete geçirmek", d: "Bir şeyin olmasına ya da birinin bir şey yapmasına neden olmak.", ex: "The report prompted the government to change the law.", exTr: "Rapor hükümeti yasayı değiştirmeye yöneltti." },
      { p: "adjective", tr: "hızlı, gecikmeden yapılan", d: "Hemen, zamanında yapılan.", ex: "Thank you for your prompt reply.", exTr: "Hızlı yanıtınız için teşekkürler." },
      { p: "noun", tr: "(bilgisayar) komut istemi; ipucu", d: "Ekranda kullanıcıdan bir şey girmesini isteyen işaret ya da mesaj; ezberi unutan oyuncuya fısıldanan söz.", ex: "Type your password at the prompt.", exTr: "İstem çıktığında şifreni yaz." }
    ],
    note: "Zarf hali 'promptly' (hemen, tam vaktinde) çok kullanılır: The meeting started promptly at nine."
  },
  "resolution": {
    senses: [
      { p: "noun", tr: "çözüm", d: "Bir sorunun ya da anlaşmazlığın çözülmesi.", ex: "Both sides want a peaceful resolution to the conflict.", exTr: "İki taraf da çatışmaya barışçıl bir çözüm istiyor." },
      { p: "noun", tr: "(resmî) karar", d: "Bir kurulun oylamayla aldığı resmî karar.", ex: "The UN passed a resolution calling for a ceasefire.", exTr: "BM ateşkes çağrısı yapan bir karar kabul etti." },
      { p: "noun", tr: "kararlılık; yeni yıl kararı", d: "Bir şeyi yapmaya kesin karar vermek.", ex: "My New Year's resolution is to exercise more.", exTr: "Yeni yıl kararım daha çok spor yapmak." },
      { p: "noun", tr: "(ekran, görüntü) çözünürlük", d: "Bir görüntüdeki ayrıntı netliği.", ex: "This camera takes high-resolution photos.", exTr: "Bu kamera yüksek çözünürlüklü fotoğraf çekiyor." }
    ]
  },
  "discharge": {
    senses: [
      { p: "verb", tr: "taburcu etmek", d: "Hastaneden hastayı evine göndermek.", ex: "She was discharged from hospital after three days.", exTr: "Üç gün sonra hastaneden taburcu edildi." },
      { p: "verb", tr: "boşaltmak, salmak", d: "Sıvı, gaz ya da elektriği dışarı vermek.", ex: "The factory discharges waste into the river.", exTr: "Fabrika atıklarını nehre boşaltıyor." },
      { p: "noun", tr: "akıntı", d: "Vücuttan gelen sıvı (tıpta).", ex: "The doctor examined the discharge from the wound.", exTr: "Doktor yaradan gelen akıntıyı inceledi." },
      { p: "verb", tr: "(görev, borç) yerine getirmek", d: "Resmî dilde bir sorumluluğu ya da borcu tamamlamak.", ex: "He discharged his duties with great care.", exTr: "Görevlerini büyük özenle yerine getirdi." }
    ]
  },
  "default": {
    senses: [
      { p: "noun", tr: "varsayılan (ayar)", d: "Kullanıcı değiştirmedikçe geçerli olan seçenek.", ex: "The default language is English, but you can change it.", exTr: "Varsayılan dil İngilizce, ama değiştirebilirsin." },
      { p: "noun, verb", tr: "(borcu) ödememe, temerrüde düşmek", d: "Bir borcu zamanında ödeyememek.", ex: "The country is at risk of defaulting on its debt.", exTr: "Ülke borcunu ödeyememe riskiyle karşı karşıya." },
      { p: "noun", tr: "(by default) kendiliğinden, başka seçenek olmadığı için", d: "Bir şeyin, başka biri hiçbir şey yapmadığı için gerçekleşmesi.", ex: "The other team didn't arrive, so we won by default.", exTr: "Öbür takım gelmedi, bu yüzden hükmen kazandık." }
    ]
  },
  "coverage": {
    senses: [
      { p: "noun", tr: "(haber) yayın, haberleştirme", d: "Bir olayın basında ya da televizyonda ne kadar yer aldığı.", ex: "The election received wide media coverage.", exTr: "Seçim medyada geniş yer buldu." },
      { p: "noun", tr: "(sigorta) teminat, kapsam", d: "Bir sigortanın karşıladığı durumlar ve tutarlar.", ex: "Check whether your policy includes dental coverage.", exTr: "Poliçenizin diş tedavisini kapsayıp kapsamadığını kontrol edin." },
      { p: "noun", tr: "kapsama alanı", d: "Bir hizmetin, sinyalin ya da yöntemin ulaştığı alan.", ex: "There's no mobile phone coverage in the mountains.", exTr: "Dağlarda cep telefonu çekmiyor." }
    ]
  },
  "tender": {
    senses: [
      { p: "adjective", tr: "(et) yumuşak; (vücut) hassas, ağrılı", d: "Kolay çiğnenen; dokunulunca acıyan.", ex: "My knee is still tender after the fall.", exTr: "Düşmeden sonra dizim hâlâ hassas." },
      { p: "adjective", tr: "şefkatli, sevecen", d: "Nazik ve sevgi dolu.", ex: "He gave her a tender smile.", exTr: "Ona şefkatli bir gülümsemeyle baktı." },
      { p: "noun, verb", tr: "ihale; teklif vermek", d: "Bir işi yapmak için resmî fiyat teklifi; 'tender for' teklif vermek.", ex: "Three companies tendered for the contract.", exTr: "Sözleşme için üç şirket teklif verdi." }
    ],
    note: "Tıpta 'tenderness' palpasyonda hassasiyet demektir: tenderness over the joint (eklem üzerinde hassasiyet)."
  },
  "terminal": {
    senses: [
      { p: "noun", tr: "terminal (havalimanı, otobüs)", d: "Yolcuların araçlara bindiği ve indiği bina.", ex: "Our flight leaves from Terminal 2.", exTr: "Uçağımız 2. terminalden kalkıyor." },
      { p: "adjective", tr: "ölümcül, son evrede", d: "Tedavisi olmayan ve ölümle sonuçlanacak (hastalık).", ex: "He was diagnosed with terminal cancer.", exTr: "Kendisine son evre kanser teşhisi konuldu." },
      { p: "noun", tr: "(bilgisayar) uçbirim", d: "Ana bilgisayara bağlı ekran ve klavye; komut yazılan program.", ex: "Open a terminal and type the command.", exTr: "Bir terminal aç ve komutu yaz." }
    ]
  },
  "toll": {
    senses: [
      { p: "noun", tr: "geçiş ücreti", d: "Köprü ya da otoyoldan geçmek için ödenen para.", ex: "We paid a toll to cross the bridge.", exTr: "Köprüden geçmek için geçiş ücreti ödedik." },
      { p: "noun", tr: "(can kaybı) sayısı; ağır bedel", d: "Bir felakette ölenlerin sayısı; 'take a toll' bir şeyin zamanla ağır zarar vermesi.", ex: "Years of stress have taken a heavy toll on his health.", exTr: "Yıllarca süren stres sağlığından ağır bir bedel aldı." }
    ],
    note: "'death toll' ölü sayısı demektir: The death toll has risen to 50."
  },
  "tuition": {
    senses: [
      { p: "noun", tr: "ders, eğitim", d: "(İngiliz İngilizcesi) öğretmenden alınan ders, özellikle özel ders.", ex: "She gets private tuition in maths.", exTr: "Matematikten özel ders alıyor." },
      { p: "noun", tr: "öğrenim ücreti", d: "(Amerikan İngilizcesi; 'tuition fees') okula ya da üniversiteye ödenen para.", ex: "Tuition has gone up again this year.", exTr: "Öğrenim ücreti bu yıl yine arttı." }
    ]
  },
  "ward": {
    senses: [
      { p: "noun", tr: "(hastane) koğuş, servis", d: "Hastanede belli bir tür hastanın yattığı bölüm.", ex: "He's in the children's ward on the third floor.", exTr: "Üçüncü kattaki çocuk servisinde yatıyor." },
      { p: "noun", tr: "seçim bölgesi", d: "Bir şehrin yerel seçimler için ayrıldığı bölgelerden biri.", ex: "She was elected to represent the city's north ward.", exTr: "Şehrin kuzey bölgesini temsil etmek üzere seçildi." },
      { p: "verb", tr: "(ward off) uzak tutmak, savuşturmak", d: "Bir tehlikeyi ya da hastalığı önlemek.", ex: "Some people take vitamin C to ward off colds.", exTr: "Bazı insanlar soğuk algınlığından korunmak için C vitamini alır." }
    ]
  },
  "warrant": {
    senses: [
      { p: "noun", tr: "(mahkeme) emri, müzekkere", d: "Polise tutuklama ya da arama yetkisi veren resmî belge.", ex: "The police had a warrant to search the house.", exTr: "Polisin evi aramak için arama emri vardı." },
      { p: "verb", tr: "haklı kılmak, gerektirmek", d: "Bir durumun belli bir tepkiyi ya da önlemi gerekli ve yerinde kılması.", ex: "The results do not warrant such a costly treatment.", exTr: "Sonuçlar bu kadar pahalı bir tedaviyi gerektirmiyor." }
    ],
    note: "'unwarranted' yersiz, haksız demektir: unwarranted criticism."
  },
  "volatile": {
    senses: [
      { p: "adjective", tr: "değişken, istikrarsız", d: "Hızla ve beklenmedik biçimde değişebilen (piyasa, durum, ruh hali).", ex: "Oil prices have been very volatile this year.", exTr: "Petrol fiyatları bu yıl çok dalgalı seyretti." },
      { p: "adjective", tr: "(kimya) uçucu", d: "Oda sıcaklığında kolayca buharlaşan.", ex: "Petrol is a highly volatile liquid.", exTr: "Benzin çok uçucu bir sıvıdır." }
    ]
  },
  "void": {
    senses: [
      { p: "noun", tr: "boşluk", d: "Hiçbir şeyin olmadığı alan; bir kaybın bıraktığı duygusal boşluk.", ex: "Her death left a void in his life.", exTr: "Ölümü hayatında bir boşluk bıraktı." },
      { p: "adjective", tr: "geçersiz", d: "Yasal olarak hükmü olmayan; çoğu kez 'null and void' kalıbıyla.", ex: "The contract was declared null and void.", exTr: "Sözleşme hükümsüz ve geçersiz ilan edildi." },
      { p: "adjective", tr: "(void of) -den yoksun", d: "Bir niteliği hiç taşımayan; resmî üslup.", ex: "His speech was void of any real ideas.", exTr: "Konuşması gerçek bir fikirden tamamen yoksundu." }
    ]
  },
  "utter": {
    senses: [
      { p: "adjective", tr: "tam, büsbütün", d: "Bir durumun ne kadar tam ve kesin olduğunu vurgular; hep isimden önce gelir.", ex: "The meeting was a complete and utter waste of time.", exTr: "Toplantı tam anlamıyla bir zaman kaybıydı." },
      { p: "verb", tr: "(söz, ses) çıkarmak, söylemek", d: "Ağızdan bir söz ya da ses çıkarmak.", ex: "She left without uttering a word.", exTr: "Tek kelime etmeden çıkıp gitti." }
    ],
    note: "Sıfat olarak hep olumsuz şeylerle gelir: utter chaos, utter nonsense, utter failure. Zarfı 'utterly'."
  },
  "bulk": {
    senses: [
      { p: "noun", tr: "büyük kısım, çoğunluk", d: "Bir şeyin en büyük bölümü; 'the bulk of' kalıbıyla.", ex: "The bulk of the work was done by volunteers.", exTr: "İşin büyük kısmı gönüllüler tarafından yapıldı." },
      { p: "noun", tr: "(in bulk) toptan, büyük miktarda", d: "Büyük miktarlarda, genelde daha ucuza.", ex: "It's cheaper to buy rice in bulk.", exTr: "Pirinci toptan almak daha ucuz." },
      { p: "noun", tr: "hacim, iri gövde", d: "Bir şeyin ya da birinin büyük boyutu ve ağırlığı.", ex: "He moved his huge bulk slowly across the room.", exTr: "İri cüssesini yavaşça odanın öbür ucuna taşıdı." }
    ]
  },
  "composition": {
    senses: [
      { p: "noun", tr: "bileşim, yapı", d: "Bir bütünü oluşturan parçalar ve bunların oranı.", ex: "We analysed the chemical composition of the soil.", exTr: "Toprağın kimyasal bileşimini analiz ettik." },
      { p: "noun", tr: "beste; (müzik, sanat) eser", d: "Bir besteci ya da sanatçının yarattığı yapıt; beste yapma işi.", ex: "This is one of Mozart's early compositions.", exTr: "Bu, Mozart'ın ilk bestelerinden biri." },
      { p: "noun", tr: "kompozisyon, yazı ödevi", d: "Okulda öğrencilerin yazdığı kısa metin.", ex: "Write a short composition about your hometown.", exTr: "Memleketin hakkında kısa bir kompozisyon yaz." }
    ]
  },
  "distinction": {
    senses: [
      { p: "noun", tr: "ayrım, fark", d: "İki benzer şey arasındaki fark ya da bu farkı gözetme.", ex: "We need to make a clear distinction between facts and opinions.", exTr: "Gerçeklerle görüşler arasında net bir ayrım yapmalıyız." },
      { p: "noun", tr: "üstün başarı, derece", d: "Sınavda ya da eğitimde ulaşılan en yüksek başarı derecesi.", ex: "She graduated with distinction.", exTr: "Üstün başarıyla mezun oldu." },
      { p: "noun", tr: "seçkinlik, ün", d: "Çok iyi ya da önemli olma niteliği.", ex: "He is a writer of great distinction.", exTr: "Çok seçkin bir yazar." }
    ]
  },
  "concede": {
    senses: [
      { p: "verb", tr: "(istemeyerek) kabul etmek", d: "Bir şeyin doğru olduğunu, çoğu kez gönülsüzce kabullenmek.", ex: "He conceded that he had made a mistake.", exTr: "Hata yaptığını kabul etti." },
      { p: "verb", tr: "(yenilgiyi) kabul etmek; (gol, sayı) yemek", d: "Seçimi ya da yarışmayı kaybettiğini kabul etmek; maçta karşı takıma sayı vermek.", ex: "The candidate conceded defeat late last night.", exTr: "Aday dün gece geç saatte yenilgiyi kabul etti." }
    ],
    note: "Akademik tartışmada 'It must be conceded that...' (kabul etmek gerekir ki) karşı görüşü tanımak için kullanılır."
  },
  "conception": {
    senses: [
      { p: "noun", tr: "kavrayış, anlayış, kavram", d: "Bir şeyin nasıl olduğuna dair zihindeki fikir.", ex: "Children have a different conception of time.", exTr: "Çocukların zaman anlayışı farklıdır." },
      { p: "noun", tr: "gebe kalma, döllenme", d: "Bir kadının hamile kaldığı an.", ex: "The baby was born nine months after conception.", exTr: "Bebek döllenmeden dokuz ay sonra doğdu." },
      { p: "noun", tr: "tasarlama, ortaya çıkış", d: "Bir planın ya da fikrin ilk kez düşünülmesi.", ex: "The project has changed a lot since its conception.", exTr: "Proje ilk tasarlandığından bu yana çok değişti." }
    ],
    note: "'misconception' yanlış kanı demektir: a common misconception."
  },
  "counsel": {
    senses: [
      { p: "noun", tr: "öğüt, tavsiye", d: "Deneyimli birinden alınan ciddi tavsiye; resmî üslup.", ex: "She always gave wise counsel to young doctors.", exTr: "Genç doktorlara her zaman akıllıca öğütler verirdi." },
      { p: "noun", tr: "avukat", d: "Mahkemede birini temsil eden avukat ya da avukatlar.", ex: "The defence counsel asked for more time.", exTr: "Savunma avukatı ek süre istedi." },
      { p: "verb", tr: "danışmanlık yapmak, yol göstermek", d: "Kişisel sorunları olan birine profesyonel destek vermek.", ex: "She counsels students who are struggling with stress.", exTr: "Stresle başa çıkmakta zorlanan öğrencilere danışmanlık yapıyor." }
    ],
    note: "'council' (meclis, kurul) ile telaffuzu aynıdır, anlamları farklıdır."
  },
  "custody": {
    senses: [
      { p: "noun", tr: "velayet", d: "Boşanmadan sonra çocuğa bakma ve onunla yaşama hakkı.", ex: "The mother was given custody of the children.", exTr: "Çocukların velayeti anneye verildi." },
      { p: "noun", tr: "gözaltı, nezaret", d: "Polisin bir kişiyi tutması.", ex: "Two men are being held in police custody.", exTr: "İki adam polis gözaltında tutuluyor." }
    ]
  },
  "consistency": {
    senses: [
      { p: "noun", tr: "tutarlılık", d: "Hep aynı düzeyde ya da aynı biçimde davranma, çelişkisizlik.", ex: "Good teachers apply the rules with consistency.", exTr: "İyi öğretmenler kuralları tutarlı biçimde uygular." },
      { p: "noun", tr: "kıvam", d: "Bir sıvının ya da karışımın ne kadar koyu veya akışkan olduğu.", ex: "Mix the flour and milk until it reaches a smooth consistency.", exTr: "Un ve sütü pürüzsüz bir kıvam alana kadar karıştır." }
    ]
  },
  "consultation": {
    senses: [
      { p: "noun", tr: "danışma, istişare", d: "Karar vermeden önce başkalarının görüşünü alma süreci.", ex: "The plan was made after consultation with local residents.", exTr: "Plan, mahalle sakinlerinin görüşü alındıktan sonra hazırlandı." },
      { p: "noun", tr: "(doktor) muayene, görüşme", d: "Bir doktor ya da uzmanla tavsiye almak için yapılan görüşme.", ex: "The first consultation is free.", exTr: "İlk muayene ücretsizdir." }
    ]
  },
  "contend": {
    senses: [
      { p: "verb", tr: "ileri sürmek, savunmak", d: "Bir şeyin doğru olduğunu iddia etmek; akademik ve resmî üslup.", ex: "Some scientists contend that the theory is wrong.", exTr: "Bazı bilim insanları kuramın yanlış olduğunu ileri sürüyor." },
      { p: "verb", tr: "(contend with) uğraşmak, mücadele etmek", d: "Zor bir durumla başa çıkmaya çalışmak.", ex: "Nurses have to contend with long hours and low pay.", exTr: "Hemşireler uzun mesai ve düşük maaşla mücadele etmek zorunda." },
      { p: "verb", tr: "(contend for) yarışmak", d: "Bir şeyi kazanmak için başkalarıyla yarışmak.", ex: "Five teams are contending for the title.", exTr: "Şampiyonluk için beş takım yarışıyor." }
    ]
  },
  "appreciation": {
    senses: [
      { p: "noun", tr: "takdir, minnettarlık", d: "Birinin yaptığı şey için duyulan teşekkür duygusu.", ex: "We sent flowers to show our appreciation.", exTr: "Minnetimizi göstermek için çiçek gönderdik." },
      { p: "noun", tr: "anlama, kavrayış", d: "Bir şeyin değerini ya da önemini anlama.", ex: "The course gives students an appreciation of modern art.", exTr: "Ders, öğrencilere modern sanatı anlama becerisi kazandırıyor." },
      { p: "noun", tr: "değer artışı", d: "Bir varlığın zamanla değerinin yükselmesi; zıttı 'depreciation'.", ex: "The appreciation of the dollar has made imports cheaper.", exTr: "Doların değer kazanması ithalatı ucuzlattı." }
    ]
  },
  "acquisition": {
    senses: [
      { p: "noun", tr: "edinme, kazanım", d: "Bir bilgiyi ya da beceriyi öğrenerek kazanma.", ex: "Children's language acquisition is remarkably fast.", exTr: "Çocuklarda dil edinimi dikkat çekici derecede hızlıdır." },
      { p: "noun", tr: "satın alma; satın alınan şey", d: "Bir şirketin başka bir şirketi ya da bir müzenin bir eseri satın alması.", ex: "The museum's latest acquisition is a Roman statue.", exTr: "Müzenin en son edindiği eser bir Roma heykeli." }
    ],
    note: "Dilbilimde 'language acquisition' (dil edinimi) ve 'second language acquisition' sık geçen terimlerdir."
  },
  "admission": {
    senses: [
      { p: "noun", tr: "(okula, kuruma) giriş, kabul", d: "Bir okula, hastaneye ya da kuruma kabul edilme.", ex: "Admission to the university is very competitive.", exTr: "Üniversiteye kabul çok rekabetçi." },
      { p: "noun", tr: "giriş ücreti", d: "Bir yere girmek için ödenen para.", ex: "Admission is free for children under 12.", exTr: "12 yaş altı çocuklar için giriş ücretsiz." },
      { p: "noun", tr: "itiraf, kabul", d: "Kötü ya da utanç verici bir şeyin doğru olduğunu kabul etme.", ex: "His silence was an admission of guilt.", exTr: "Sessizliği suçunu kabul etmesi demekti." }
    ],
    note: "Hastanede 'admission' yatış demektir: hospital admission, admission rate (yatış oranı)."
  },
  "adoption": {
    senses: [
      { p: "noun", tr: "evlat edinme", d: "Başkasının çocuğunu yasal olarak kendi çocuğu olarak alma.", ex: "They decided to put the baby up for adoption.", exTr: "Bebeği evlatlık vermeye karar verdiler." },
      { p: "noun", tr: "benimseme, kabul", d: "Yeni bir yöntemi, fikri ya da teknolojiyi kullanmaya başlama.", ex: "The adoption of new technology has increased productivity.", exTr: "Yeni teknolojinin benimsenmesi verimliliği artırdı." }
    ]
  },
  "assert": {
    senses: [
      { p: "verb", tr: "ileri sürmek, kesinlikle söylemek", d: "Bir şeyin doğru olduğunu güvenle söylemek.", ex: "The author asserts that education is the key to equality.", exTr: "Yazar, eğitimin eşitliğin anahtarı olduğunu ileri sürüyor." },
      { p: "verb", tr: "(assert oneself / one's rights) kendini kabul ettirmek, hakkını savunmak", d: "Gücünü, hakkını ya da varlığını kararlılıkla göstermek.", ex: "You need to assert yourself more in meetings.", exTr: "Toplantılarda kendini daha çok kabul ettirmelisin." }
    ],
    note: "Sıfatı 'assertive' girişken, kendinden emin demektir; olumlu anlamda kullanılır."
  },
  "asset": {
    senses: [
      { p: "noun", tr: "değerli kişi ya da şey, kazanç", d: "Yararlı ya da değerli olan nitelik, kişi veya şey.", ex: "Her language skills are a great asset to the team.", exTr: "Dil becerileri takım için büyük bir kazanç." },
      { p: "noun", tr: "(çoğul: assets) varlıklar, mal varlığı", d: "Bir kişiye ya da şirkete ait para, mülk ve diğer değerler.", ex: "The company's assets are worth £2 million.", exTr: "Şirketin varlıkları 2 milyon sterlin değerinde." }
    ]
  },
  "breakdown": {
    senses: [
      { p: "noun", tr: "arıza", d: "Bir makinenin ya da aracın çalışmaz hale gelmesi.", ex: "We had a breakdown on the motorway.", exTr: "Otoyolda arabamız arızalandı." },
      { p: "noun", tr: "çöküş, bozulma", d: "Bir ilişkinin, sistemin ya da görüşmenin başarısız olması.", ex: "The breakdown of talks led to a strike.", exTr: "Görüşmelerin çökmesi greve yol açtı." },
      { p: "noun", tr: "ayrıntılı döküm", d: "Bir toplamın kalemler halinde gösterilmesi.", ex: "Can you give me a breakdown of the costs?", exTr: "Bana masrafların ayrıntılı dökümünü verebilir misin?" },
      { p: "noun", tr: "(nervous breakdown) sinir krizi, ruhsal çöküntü", d: "Ağır stres sonrası kişinin günlük hayatı sürdüremeyecek hale gelmesi.", ex: "She had a nervous breakdown after years of overwork.", exTr: "Yıllarca aşırı çalıştıktan sonra ruhsal bir çöküntü yaşadı." }
    ],
    note: "Fiil hali iki kelimedir: break down (arızalanmak, çökmek, ayrıntılandırmak)."
  },
  "cater": {
    senses: [
      { p: "verb", tr: "(yemek) hizmeti vermek", d: "Bir etkinlik için yiyecek ve içecek sağlamak.", ex: "Who is catering the wedding?", exTr: "Düğünün yemeklerini kim hazırlıyor?" },
      { p: "verb", tr: "(cater for / to) hitap etmek, ihtiyacını karşılamak", d: "Belli bir grubun istek ya da ihtiyaçlarını karşılamak.", ex: "The school caters for children with special needs.", exTr: "Okul özel gereksinimli çocuklara hizmet veriyor." }
    ]
  },
  "circulation": {
    senses: [
      { p: "noun", tr: "(kan) dolaşım", d: "Kanın vücutta sürekli hareket etmesi.", ex: "Regular exercise improves blood circulation.", exTr: "Düzenli egzersiz kan dolaşımını iyileştirir." },
      { p: "noun", tr: "yayılma, tedavül", d: "Bir şeyin kişiden kişiye ya da piyasada dolaşması.", ex: "The new coins will be in circulation next month.", exTr: "Yeni madeni paralar gelecek ay tedavüle girecek." },
      { p: "noun", tr: "tiraj", d: "Bir gazete ya da derginin sattığı kopya sayısı.", ex: "The newspaper has a daily circulation of 300,000.", exTr: "Gazetenin günlük tirajı 300.000." }
    ]
  },
  "closure": {
    senses: [
      { p: "noun", tr: "kapanma, kapatılma", d: "Bir işyerinin, okulun ya da yolun sürekli ya da geçici olarak kapanması.", ex: "The factory closure cost 500 jobs.", exTr: "Fabrikanın kapanması 500 kişinin işine mal oldu." },
      { p: "noun", tr: "(duygusal) içsel kapanış, rahatlama", d: "Kötü bir olaydan sonra yaşanan, artık geride bırakabilme duygusu.", ex: "The trial gave the family a sense of closure.", exTr: "Dava, aileye her şeyin geride kaldığı duygusunu verdi." }
    ],
    note: "Tıpta 'wound closure' yara kapatma demektir; 'primary closure' primer kapatma."
  },
  "clinical": {
    senses: [
      { p: "adjective", tr: "klinik", d: "Hastaların doğrudan muayenesi ve tedavisiyle ilgili.", ex: "The drug is still in clinical trials.", exTr: "İlaç hâlâ klinik deneme aşamasında." },
      { p: "adjective", tr: "duygusuz, soğuk; (oda) steril", d: "Duygu göstermeyen; çok sade, sıcaklıktan yoksun.", ex: "She described the accident in a cold, clinical way.", exTr: "Kazayı soğuk ve duygusuz bir şekilde anlattı." }
    ]
  },
  "delegate": {
    senses: [
      { p: "noun", tr: "delege, temsilci", d: "Bir toplantıda ya da kongrede bir grubu temsil eden kişi.", ex: "Delegates from 40 countries attended the conference.", exTr: "Konferansa 40 ülkeden delege katıldı." },
      { p: "verb", tr: "(yetki, görev) devretmek", d: "Bir işi ya da sorumluluğu başka birine vermek.", ex: "A good manager knows how to delegate.", exTr: "İyi bir yönetici görev dağıtmayı bilir." }
    ],
    note: "İsim /ˈdelɪɡət/, fiil /ˈdelɪɡeɪt/ diye okunur; son hece farklıdır."
  },
  "descent": {
    senses: [
      { p: "noun", tr: "iniş", d: "Yukarıdan aşağı inme, özellikle uçağın inişe geçmesi.", ex: "The plane began its descent into Istanbul.", exTr: "Uçak İstanbul'a inişe geçti." },
      { p: "noun", tr: "soy, köken", d: "Bir kişinin ailesinin geldiği yer ya da ulus.", ex: "She is of Turkish descent.", exTr: "Türk asıllı." }
    ],
    note: "Fiili 'descend', soyundan gelen kişi 'descendant'. 'decent' (düzgün, terbiyeli) ile karıştırma."
  },
  "dictate": {
    senses: [
      { p: "verb", tr: "dikte etmek, yazdırmak", d: "Başkasının yazması için bir metni yüksek sesle okumak.", ex: "The doctor dictated a letter to her assistant.", exTr: "Doktor asistanına bir mektup yazdırdı." },
      { p: "verb", tr: "dayatmak; belirlemek", d: "Bir şeyin nasıl olacağını zorla ya da kesin olarak belirlemek.", ex: "The weather will dictate whether the match goes ahead.", exTr: "Maçın oynanıp oynanmayacağını hava durumu belirleyecek." }
    ],
    note: "İsim hali 'dictator' (diktatör) ve 'dictation' (dikte) ikinci ve birinci anlamla bağlantılıdır."
  },
  "disposal": {
    senses: [
      { p: "noun", tr: "atma, elden çıkarma", d: "Bir şeyden, özellikle atıktan kurtulma.", ex: "The disposal of nuclear waste is a serious problem.", exTr: "Nükleer atıkların bertarafı ciddi bir sorun." },
      { p: "noun", tr: "(at someone's disposal) emrinde, kullanımına hazır", d: "Birinin istediği zaman kullanabileceği durumda.", ex: "A car will be at your disposal during your stay.", exTr: "Kaldığınız süre boyunca emrinizde bir araba olacak." }
    ]
  },
  "dwell": {
    senses: [
      { p: "verb", tr: "(dwell on) üzerinde durmak, kafaya takmak", d: "Özellikle kötü bir şeyi uzun uzun düşünmek ya da konuşmak.", ex: "Try not to dwell on your mistakes.", exTr: "Hatalarını kafana takmamaya çalış." },
      { p: "verb", tr: "ikamet etmek, yaşamak", d: "Bir yerde yaşamak; edebi ve eski üslup.", ex: "They dwelt in a small cottage by the sea.", exTr: "Deniz kenarında küçük bir kulübede yaşadılar." }
    ],
    note: "Geçmiş zamanı 'dwelt' ya da 'dwelled'. 'dweller' bir yerde yaşayan kişi: city dwellers."
  },
  "embark": {
    senses: [
      { p: "verb", tr: "(gemiye, uçağa) binmek", d: "Bir gemiye ya da uçağa binmek; zıttı 'disembark'.", ex: "Passengers began to embark at noon.", exTr: "Yolcular öğlen gemiye binmeye başladı." },
      { p: "verb", tr: "(embark on) girişmek, başlamak", d: "Yeni, önemli ve çoğu kez zor bir işe başlamak.", ex: "She is about to embark on a new career.", exTr: "Yeni bir kariyere atılmak üzere." }
    ]
  },
  "engagement": {
    senses: [
      { p: "noun", tr: "nişan", d: "Evlenmek üzere verilen resmî söz.", ex: "They announced their engagement last week.", exTr: "Geçen hafta nişanlandıklarını duyurdular." },
      { p: "noun", tr: "katılım, ilgi", d: "Bir şeye etkin biçimde dahil olma ve ilgi gösterme.", ex: "The teacher tries to increase student engagement.", exTr: "Öğretmen öğrencilerin derse katılımını artırmaya çalışıyor." },
      { p: "noun", tr: "randevu, (resmî) program", d: "Belli bir zamanda yapılması kararlaştırılan iş ya da görüşme.", ex: "I'm sorry, I have a prior engagement.", exTr: "Kusura bakmayın, önceden verilmiş bir sözüm var." }
    ]
  },
  "enquiry": {
    senses: [
      { p: "noun", tr: "soru, bilgi talebi", d: "Bir konuda bilgi almak için sorulan soru.", ex: "For enquiries, please call the number below.", exTr: "Bilgi için lütfen aşağıdaki numarayı arayın." },
      { p: "noun", tr: "soruşturma, inceleme", d: "Bir olayın resmî olarak araştırılması.", ex: "The government has ordered an enquiry into the accident.", exTr: "Hükümet kazayla ilgili soruşturma başlatılmasını emretti." }
    ],
    note: "İngiliz İngilizcesinde 'enquiry', Amerikan İngilizcesinde 'inquiry' yazılır; resmî soruşturmada iki yazım da kullanılır."
  },
  "essence": {
    senses: [
      { p: "noun", tr: "öz, esas", d: "Bir şeyin en temel ve ayırt edici niteliği.", ex: "The essence of good teaching is clear communication.", exTr: "İyi öğretmenliğin özü açık iletişimdir." },
      { p: "noun", tr: "esans", d: "Bitkilerden elde edilen yoğun koku ya da tat özütü.", ex: "Add a few drops of vanilla essence.", exTr: "Birkaç damla vanilya esansı ekle." }
    ],
    note: "'in essence' özünde, kısacası demektir: In essence, the plan is simple."
  },
  "exclusive": {
    senses: [
      { p: "adjective", tr: "özel, seçkin, pahalı", d: "Yalnızca zengin ya da seçkin insanlara hitap eden.", ex: "They stayed at an exclusive hotel.", exTr: "Lüks ve seçkin bir otelde kaldılar." },
      { p: "adjective", tr: "yalnızca bir kişiye ya da gruba ait", d: "Başkasıyla paylaşılmayan.", ex: "The magazine has exclusive rights to the photos.", exTr: "Fotoğrafların münhasır hakları derginin." },
      { p: "noun", tr: "özel haber", d: "Yalnızca bir gazete ya da kanalın yayımladığı haber.", ex: "The newspaper ran an exclusive on the scandal.", exTr: "Gazete skandalla ilgili özel bir haber yayımladı." }
    ],
    note: "'mutually exclusive' birbirini dışlayan demektir; akademik yazında sık geçer."
  },
  "exploitation": {
    senses: [
      { p: "noun", tr: "sömürü", d: "Birini haksız yere kullanıp ondan çıkar sağlama.", ex: "The report highlights the exploitation of child workers.", exTr: "Rapor, çocuk işçilerin sömürülmesine dikkat çekiyor." },
      { p: "noun", tr: "(kaynak) işletme, yararlanma", d: "Doğal kaynakları ya da fırsatları kullanıp değerlendirme.", ex: "The exploitation of oil reserves began in the 1970s.", exTr: "Petrol rezervlerinin işletilmesi 1970'lerde başladı." }
    ]
  },
  "fabric": {
    senses: [
      { p: "noun", tr: "kumaş", d: "Giysi, perde vb. yapmakta kullanılan dokuma malzeme.", ex: "This fabric is easy to wash.", exTr: "Bu kumaş kolay yıkanıyor." },
      { p: "noun", tr: "(toplumun) dokusu, yapısı", d: "Bir toplumu ya da kurumu bir arada tutan temel yapı.", ex: "Unemployment is damaging the social fabric of the town.", exTr: "İşsizlik kasabanın toplumsal dokusunu bozuyor." },
      { p: "noun", tr: "(binanın) ana yapısı", d: "Bir binanın duvar, çatı gibi temel kısımları.", ex: "The fabric of the old church needs repair.", exTr: "Eski kilisenin ana yapısının onarılması gerekiyor." }
    ]
  },
  "fraction": {
    senses: [
      { p: "noun", tr: "kesir", d: "1/2, 3/4 gibi bir sayının parçasını gösteren ifade.", ex: "The children are learning to add fractions.", exTr: "Çocuklar kesirlerle toplama yapmayı öğreniyor." },
      { p: "noun", tr: "çok küçük bir kısım", d: "Bir bütünün çok küçük bir bölümü; 'a fraction of' kalıbıyla.", ex: "The tickets cost a fraction of the original price.", exTr: "Biletler asıl fiyatın çok küçük bir kısmına mal oldu." }
    ],
    note: "Tıpta 'ejection fraction' (ejeksiyon fraksiyonu) ve 'fracture' (kırık) farklı kelimelerdir; ikisi de Latince 'frangere' (kırmak) kökünden gelir."
  },
  "grace": {
    senses: [
      { p: "noun", tr: "zarafet", d: "Hareketlerdeki akıcı ve hoş incelik.", ex: "She moved with the grace of a dancer.", exTr: "Bir dansçının zarafetiyle hareket ediyordu." },
      { p: "noun", tr: "nezaket, incelik", d: "Kibarlık ve olgunluk; 'have the grace to' yapılması gerekeni yapacak inceliği göstermek.", ex: "He didn't even have the grace to apologise.", exTr: "Özür dileme inceliğini bile göstermedi." },
      { p: "noun", tr: "ek süre", d: "Bir ödeme ya da işin bitirilmesi için tanınan ek zaman; 'grace period'.", ex: "You have a grace period of 30 days to pay.", exTr: "Ödeme için 30 günlük ek süreniz var." },
      { p: "noun", tr: "(din) Tanrı'nın lütfu, inayeti", d: "İnanca göre Tanrı'nın insanlara bağışladığı iyilik.", ex: "They prayed for God's grace.", exTr: "Tanrı'nın lütfu için dua ettiler." }
    ]
  },
  "grasp": {
    senses: [
      { p: "verb", tr: "kavramak, anlamak", d: "Bir fikri ya da durumu tam olarak anlamak.", ex: "It took me a while to grasp the main idea.", exTr: "Ana fikri kavramam biraz zaman aldı." },
      { p: "verb", tr: "sıkıca tutmak, kavramak", d: "Bir şeyi elle sıkıca yakalamak ve tutmak.", ex: "She grasped the rope with both hands.", exTr: "İpi iki eliyle sıkıca kavradı." },
      { p: "noun", tr: "kavrayış; erişim", d: "Bir konudaki anlayış düzeyi; bir şeyi elde etme olanağı.", ex: "She has a good grasp of grammar.", exTr: "Dilbilgisini iyi kavramış." }
    ],
    note: "Elin kavrama işlevi tıpta 'grip' ya da 'grasp' diye geçer: grasp reflex (yakalama refleksi)."
  },
  "gross": {
    senses: [
      { p: "adjective", tr: "brüt", d: "Vergi ve kesintiler düşülmeden önceki (tutar); zıttı 'net'.", ex: "Her gross salary is £40,000 a year.", exTr: "Yıllık brüt maaşı 40.000 sterlin." },
      { p: "adjective", tr: "(hata, haksızlık) bariz, büyük", d: "Kabul edilemeyecek kadar açık ve ciddi.", ex: "The report found gross errors in the calculations.", exTr: "Rapor hesaplamalarda bariz hatalar buldu." },
      { p: "adjective", tr: "iğrenç", d: "(Gündelik dil) çok tiksindirici.", ex: "Ugh, that smell is gross!", exTr: "Iyy, bu koku iğrenç!" }
    ],
    note: "Tıpta 'gross' çıplak gözle görülen demektir: gross examination (makroskobik inceleme), gross anatomy (makroskobik anatomi)."
  },
  "integral": {
    senses: [
      { p: "adjective", tr: "ayrılmaz, temel", d: "Bir bütünün vazgeçilmez parçası olan; 'integral to / part of'.", ex: "Exercise is an integral part of the treatment.", exTr: "Egzersiz tedavinin ayrılmaz bir parçasıdır." },
      { p: "noun", tr: "(matematik) integral", d: "Kalkülüste bir fonksiyonun eğrisi altındaki alanı veren işlem.", ex: "We learned how to calculate an integral.", exTr: "İntegral hesaplamayı öğrendik." }
    ]
  },
  "intent": {
    senses: [
      { p: "noun", tr: "niyet, amaç", d: "Bir şeyi yapma isteği ya da planı; resmî ve hukuki üslup.", ex: "He was charged with intent to kill.", exTr: "Öldürme kastıyla suçlandı." },
      { p: "adjective", tr: "(intent on) bir şeye kafayı takmış, kararlı", d: "Bir şeyi yapmaya çok kararlı ve odaklanmış.", ex: "She was intent on finishing the project by Friday.", exTr: "Projeyi cuma gününe kadar bitirmeye kararlıydı." }
    ],
    note: "'to all intents and purposes' fiilen, aslında demektir. 'intent' ile 'intention' aynı anlamdadır; 'intent' daha resmîdir."
  },
  "levy": {
    senses: [
      { p: "noun", tr: "vergi, harç", d: "Hükümetin koyduğu ek vergi ya da zorunlu ödeme.", ex: "A levy on plastic bags has reduced their use.", exTr: "Plastik poşetlere konan vergi kullanımlarını azalttı." },
      { p: "verb", tr: "(vergi, ceza) koymak, uygulamak", d: "Resmî olarak bir vergi ya da para cezası koymak; 'levy on'.", ex: "The government levied a new tax on imports.", exTr: "Hükümet ithalata yeni bir vergi koydu." }
    ]
  },
  "lodge": {
    senses: [
      { p: "verb", tr: "(şikâyet, itiraz) yapmak, sunmak", d: "Resmî bir makama şikâyet ya da itiraz başvurusu yapmak.", ex: "She lodged a complaint with the hospital.", exTr: "Hastaneye şikâyette bulundu." },
      { p: "verb", tr: "sıkışmak, saplanmak", d: "Bir şeyin bir yere takılıp kalması.", ex: "A bone had lodged in his throat.", exTr: "Boğazına bir kemik takılmıştı." },
      { p: "noun", tr: "(dağ, av) kulübe, köşk", d: "Kırsalda tatil ya da av için kullanılan küçük ev.", ex: "We stayed in a ski lodge in the Alps.", exTr: "Alplerde bir kayak kulübesinde kaldık." },
      { p: "verb", tr: "kirada kalmak, pansiyoner olmak", d: "Birinin evinde para ödeyerek kalmak.", ex: "He lodged with a family near the university.", exTr: "Üniversitenin yakınında bir ailenin yanında pansiyoner olarak kaldı." }
    ]
  },
  "mandate": {
    senses: [
      { p: "noun", tr: "(seçim) yetki", d: "Seçilen bir hükümete halkın verdiği yetki.", ex: "The new government has a clear mandate for reform.", exTr: "Yeni hükümetin reform için açık bir yetkisi var." },
      { p: "noun", tr: "(resmî) görev, talimat", d: "Bir kuruluşa verilen resmî görev ya da emir.", ex: "The committee's mandate is to review safety standards.", exTr: "Komitenin görevi güvenlik standartlarını gözden geçirmek." },
      { p: "verb", tr: "zorunlu kılmak", d: "Bir şeyin yapılmasını yasayla ya da kuralla zorunlu tutmak.", ex: "The law mandates that all workers wear helmets.", exTr: "Yasa tüm işçilerin kask takmasını zorunlu kılıyor." }
    ],
    note: "Sıfatı 'mandatory' zorunlu demektir: mandatory training."
  },
  "manifest": {
    senses: [
      { p: "verb", tr: "(kendini) göstermek, ortaya çıkmak", d: "Bir durumun, özellikle bir hastalığın belirtileriyle görünür hale gelmesi.", ex: "The disease can manifest itself in many ways.", exTr: "Hastalık kendini birçok şekilde gösterebilir." },
      { p: "adjective", tr: "açık, belli", d: "Kolayca görülen, apaçık; resmî üslup.", ex: "Her anger was manifest in her voice.", exTr: "Öfkesi sesinden belli oluyordu." },
      { p: "noun", tr: "(gemi, uçak) yük ya da yolcu listesi", d: "Bir aracın taşıdığı yük ve yolcuların resmî listesi.", ex: "His name was not on the passenger manifest.", exTr: "Adı yolcu listesinde yoktu." }
    ],
    note: "İsim 'manifestation' belirti, görünüm demektir: clinical manifestations (klinik bulgular)."
  },
  "marginal": {
    senses: [
      { p: "adjective", tr: "küçük, önemsiz", d: "Etkisi ya da miktarı çok az olan.", ex: "There has been only a marginal improvement in sales.", exTr: "Satışlarda yalnızca küçük bir iyileşme oldu." },
      { p: "adjective", tr: "dışlanmış, sınırda kalan", d: "Toplumun ya da bir grubun kenarında, önemsenmeyen.", ex: "These ideas were once marginal but are now widely accepted.", exTr: "Bu fikirler bir zamanlar marjinaldi, şimdi geniş kabul görüyor." },
      { p: "adjective", tr: "sayfa kenarındaki", d: "Bir sayfanın boşluk kısmına yazılan.", ex: "The book was full of marginal notes.", exTr: "Kitap kenar notlarıyla doluydu." }
    ],
    note: "Türkçedeki 'marjinal' (aykırı) anlamından çok, İngilizcede 'küçük, sınırda' anlamı yaygındır: marginal increase, marginal cost."
  },
  "merit": {
    senses: [
      { p: "noun", tr: "değer, üstünlük", d: "Bir şeyi iyi ya da övgüye değer kılan nitelik.", ex: "The plan has some merit, but it's too expensive.", exTr: "Planın bazı iyi yanları var ama çok pahalı." },
      { p: "noun", tr: "(çoğul: merits) artı yönler, özü", d: "Bir şeyin iyi ve kötü yanlarına göre değerlendirilmesi; 'on its merits'.", ex: "Each case will be judged on its merits.", exTr: "Her dava kendi koşullarına göre değerlendirilecek." },
      { p: "verb", tr: "hak etmek", d: "Bir ilgiyi, ödülü ya da eleştiriyi hak etmek; resmî üslup.", ex: "The idea merits further investigation.", exTr: "Fikir daha ayrıntılı araştırılmayı hak ediyor." }
    ]
  },
  "moderate": {
    senses: [
      { p: "adjective", tr: "ılımlı, orta derecede", d: "Ne çok fazla ne çok az; aşırı olmayan.", ex: "Moderate exercise is good for your health.", exTr: "Orta düzeyde egzersiz sağlığa iyi gelir." },
      { p: "adjective, noun", tr: "(siyasette) ılımlı", d: "Aşırı görüşleri olmayan (kişi).", ex: "The party is trying to attract moderate voters.", exTr: "Parti ılımlı seçmenleri çekmeye çalışıyor." },
      { p: "verb", tr: "yumuşatmak, azaltmak; (toplantı, tartışma) yönetmek", d: "Bir şeyi daha az aşırı hale getirmek; bir tartışmayı düzenlemek.", ex: "Who will moderate tonight's debate?", exTr: "Bu akşamki tartışmayı kim yönetecek?" }
    ],
    note: "Sıfat /ˈmɒdərət/, fiil /ˈmɒdəreɪt/ diye okunur."
  },
  "modest": {
    senses: [
      { p: "adjective", tr: "alçakgönüllü", d: "Kendi başarılarını abartmayan.", ex: "She's very modest about her success.", exTr: "Başarısı konusunda çok alçakgönüllü." },
      { p: "adjective", tr: "mütevazı, küçük, sınırlı", d: "Büyük, pahalı ya da gösterişli olmayan.", ex: "They live in a modest house in the suburbs.", exTr: "Banliyöde mütevazı bir evde yaşıyorlar." }
    ],
    note: "Akademik dilde 'a modest increase / effect' küçük ama anlamlı bir artış ya da etki demektir."
  },
  "oblige": {
    senses: [
      { p: "verb", tr: "(be obliged to) zorunda kalmak", d: "Yasa, kural ya da durum yüzünden bir şeyi yapmak zorunda olmak.", ex: "Employers are obliged to provide safety equipment.", exTr: "İşverenler güvenlik ekipmanı sağlamakla yükümlü." },
      { p: "verb", tr: "iyilik etmek, isteğini yerine getirmek", d: "Birinin ricasını kabul ederek ona yardım etmek.", ex: "He asked for a lift, and I was happy to oblige.", exTr: "Arabayla bırakmamı istedi, ben de seve seve kabul ettim." }
    ],
    note: "'I'm much obliged (to you)' eski ve resmî bir teşekkür kalıbıdır. İsim 'obligation' yükümlülük."
  },
  "obscure": {
    senses: [
      { p: "adjective", tr: "az bilinen", d: "Pek tanınmayan, ünlü olmayan.", ex: "The film is based on an obscure novel.", exTr: "Film az bilinen bir romana dayanıyor." },
      { p: "adjective", tr: "anlaşılması güç, belirsiz", d: "Açık olmayan, anlaşılması zor.", ex: "The reasons for his decision remain obscure.", exTr: "Kararının nedenleri hâlâ belirsiz." },
      { p: "verb", tr: "gizlemek, örtmek", d: "Bir şeyin görülmesini ya da anlaşılmasını engellemek.", ex: "Clouds obscured the top of the mountain.", exTr: "Bulutlar dağın tepesini örttü." }
    ]
  },
  "outlet": {
    senses: [
      { p: "noun", tr: "satış noktası, mağaza", d: "Bir şirketin ürünlerini sattığı dükkân; ayrıca ucuz 'outlet' mağaza.", ex: "The company has over 200 retail outlets.", exTr: "Şirketin 200'ü aşkın satış noktası var." },
      { p: "noun", tr: "(duygu, enerji için) çıkış yolu", d: "Duyguları ya da enerjiyi dışa vurmanın bir yolu.", ex: "Painting is a creative outlet for her.", exTr: "Resim yapmak onun için yaratıcı bir çıkış yolu." },
      { p: "noun", tr: "(Amerikan İngilizcesi) priz", d: "Elektrik fişinin takıldığı yer; İngiliz İngilizcesinde 'socket'.", ex: "Is there an outlet near the bed?", exTr: "Yatağın yakınında priz var mı?" },
      { p: "noun", tr: "medya kuruluşu", d: "Haber yayınlayan gazete, kanal ya da site; 'media outlet'.", ex: "Several news outlets reported the story.", exTr: "Pek çok haber kuruluşu konuyu haberleştirdi." }
    ]
  },
  "outlook": {
    senses: [
      { p: "noun", tr: "bakış açısı, dünya görüşü", d: "Bir kişinin hayata ve olaylara genel bakışı.", ex: "She has a very positive outlook on life.", exTr: "Hayata çok olumlu bakıyor." },
      { p: "noun", tr: "gelecek beklentisi, görünüm", d: "Bir durumun gelecekte nasıl olacağına dair tahmin.", ex: "The economic outlook for next year is uncertain.", exTr: "Gelecek yılın ekonomik görünümü belirsiz." }
    ]
  },
  "patron": {
    senses: [
      { p: "noun", tr: "hami, destekçi", d: "Bir sanatçıyı, kurumu ya da hayır işini parasal olarak destekleyen kişi.", ex: "The Medici family were famous patrons of the arts.", exTr: "Medici ailesi sanatın ünlü hamileriydi." },
      { p: "noun", tr: "(dükkân, restoran) müşteri", d: "Bir işletmeyi kullanan kişi; resmî üslup.", ex: "The restaurant offers free parking to its patrons.", exTr: "Restoran müşterilerine ücretsiz otopark sunuyor." }
    ],
    note: "Türkçedeki 'patron' (işveren) anlamı İngilizcede yoktur; işveren 'boss' ya da 'employer' demektir."
  },
  "peculiar": {
    senses: [
      { p: "adjective", tr: "tuhaf, garip", d: "Alışılmadık ve biraz rahatsız edici.", ex: "There was a peculiar smell in the kitchen.", exTr: "Mutfakta tuhaf bir koku vardı." },
      { p: "adjective", tr: "(peculiar to) -e özgü, kendine has", d: "Yalnızca belli bir kişi, yer ya da gruba ait.", ex: "This custom is peculiar to the region.", exTr: "Bu gelenek bölgeye özgü." }
    ]
  },
  "peer": {
    senses: [
      { p: "noun", tr: "akran, emsal", d: "Aynı yaşta, aynı düzeyde ya da aynı meslekte olan kişi.", ex: "Teenagers often feel pressure to fit in with their peers.", exTr: "Ergenler çoğu kez akranlarına uyum sağlama baskısı hisseder." },
      { p: "verb", tr: "(dikkatle) bakmak, gözünü dikmek", d: "Görmekte zorlanılan bir şeye dikkatle bakmak; 'peer at / into'.", ex: "She peered into the dark room.", exTr: "Karanlık odaya gözlerini kısarak baktı." }
    ],
    note: "'peer review' bir makalenin aynı alandaki uzmanlarca hakem değerlendirmesinden geçmesi demektir: a peer-reviewed journal."
  },
  "pipeline": {
    senses: [
      { p: "noun", tr: "boru hattı", d: "Petrol, gaz ya da suyu uzak mesafelere taşıyan büyük boru sistemi.", ex: "The gas pipeline runs through three countries.", exTr: "Doğalgaz boru hattı üç ülkeden geçiyor." },
      { p: "noun", tr: "(in the pipeline) hazırlık aşamasında", d: "Planlanmış ya da üzerinde çalışılan ama henüz tamamlanmamış.", ex: "Several new projects are in the pipeline.", exTr: "Hazırlık aşamasında birkaç yeni proje var." }
    ]
  },
  "plead": {
    senses: [
      { p: "verb", tr: "yalvarmak", d: "Birinden bir şeyi çok istekle ve duygusal biçimde istemek; 'plead with'.", ex: "She pleaded with him to stay.", exTr: "Kalması için ona yalvardı." },
      { p: "verb", tr: "(mahkemede) suçlu ya da suçsuz olduğunu beyan etmek", d: "Bir sanığın mahkemede suçlamaya karşı tutumunu resmî olarak söylemesi.", ex: "He pleaded not guilty to all charges.", exTr: "Tüm suçlamalarda suçsuz olduğunu beyan etti." },
      { p: "verb", tr: "(bahane olarak) ileri sürmek", d: "Bir şeyi neden ya da özür olarak göstermek.", ex: "She pleaded ignorance of the rules.", exTr: "Kuralları bilmediğini öne sürdü." }
    ],
    note: "Geçmiş zamanı 'pleaded'; Amerikan İngilizcesinde 'pled' de kullanılır."
  },
  "premium": {
    senses: [
      { p: "noun", tr: "(sigorta) prim", d: "Sigorta için düzenli olarak ödenen tutar.", ex: "Car insurance premiums have risen sharply.", exTr: "Araba sigortası primleri hızla arttı." },
      { p: "noun", tr: "fazladan ödenen para, ek ücret", d: "Normal fiyatın üstünde ödenen ek tutar; 'at a premium' kıt ve pahalı.", ex: "Parking spaces are at a premium in the city centre.", exTr: "Şehir merkezinde park yeri çok kıt." },
      { p: "adjective", tr: "üstün kaliteli, birinci sınıf", d: "Daha yüksek kaliteli ve daha pahalı.", ex: "The shop sells premium coffee.", exTr: "Dükkân birinci sınıf kahve satıyor." }
    ],
    note: "'put / place a premium on' bir şeye büyük önem vermek demektir."
  },
  "privilege": {
    senses: [
      { p: "noun", tr: "ayrıcalık", d: "Yalnızca belli kişilere tanınan özel hak ya da avantaj.", ex: "Education should be a right, not a privilege.", exTr: "Eğitim bir ayrıcalık değil, hak olmalı." },
      { p: "noun", tr: "onur, şeref", d: "Bir şeyi yapma fırsatından duyulan büyük memnuniyet.", ex: "It was a privilege to work with such talented people.", exTr: "Bu kadar yetenekli insanlarla çalışmak bir onurdu." }
    ],
    note: "'privileged' ayrıcalıklı demektir; hukukta 'privileged information' gizli tutulması yasal olarak korunan bilgi."
  },
  "probe": {
    senses: [
      { p: "verb, noun", tr: "araştırmak, soruşturmak; soruşturma", d: "Bir şeyi derinlemesine incelemek ya da resmî bir inceleme.", ex: "Police are probing the cause of the fire.", exTr: "Polis yangının nedenini araştırıyor." },
      { p: "noun", tr: "sonda, prob", d: "Vücudu ya da bir yeri incelemek için kullanılan ince alet; ölçüm cihazı.", ex: "The doctor used a probe to examine the wound.", exTr: "Doktor yarayı incelemek için sonda kullandı." },
      { p: "noun", tr: "uzay sondası", d: "Uzayı incelemek için gönderilen insansız araç.", ex: "The space probe sent back pictures of Mars.", exTr: "Uzay sondası Mars'ın fotoğraflarını gönderdi." }
    ]
  },
  "projection": {
    senses: [
      { p: "noun", tr: "tahmin, öngörü", d: "Mevcut verilere dayanarak yapılan gelecek tahmini.", ex: "Sales projections for next year look promising.", exTr: "Gelecek yılın satış tahminleri umut verici görünüyor." },
      { p: "noun", tr: "(görüntü) yansıtma", d: "Bir görüntünün ekrana ya da duvara yansıtılması.", ex: "The projection on the screen was blurry.", exTr: "Ekrandaki yansıtma bulanıktı." },
      { p: "noun", tr: "çıkıntı", d: "Bir yüzeyden dışarı taşan kısım.", ex: "Be careful of the sharp projections on the rock.", exTr: "Kayadaki sivri çıkıntılara dikkat et." }
    ],
    note: "Radyolojide 'projection' çekim yönü demektir: anteroposterior (AP) and lateral projections."
  },
  "prominent": {
    senses: [
      { p: "adjective", tr: "önde gelen, tanınmış", d: "Önemli ve iyi bilinen.", ex: "She is a prominent member of the community.", exTr: "Toplumun önde gelen bir üyesi." },
      { p: "adjective", tr: "belirgin, göze çarpan", d: "Kolayca görülen, dışarı çıkıntılı ya da dikkat çeken.", ex: "The statue stands in a prominent position in the square.", exTr: "Heykel meydanda göze çarpan bir yerde duruyor." }
    ],
    note: "Anatomide 'prominence' kabarıklık, çıkıntı demektir: laryngeal prominence (Adem elması)."
  },
  "prosecution": {
    senses: [
      { p: "noun", tr: "kovuşturma", d: "Birine karşı mahkemede dava açılması süreci.", ex: "He faces prosecution for fraud.", exTr: "Dolandırıcılık nedeniyle kovuşturmayla karşı karşıya." },
      { p: "noun", tr: "(the prosecution) iddia makamı, savcılık", d: "Mahkemede sanığın suçlu olduğunu kanıtlamaya çalışan taraf.", ex: "The prosecution presented new evidence.", exTr: "İddia makamı yeni deliller sundu." }
    ],
    note: "Karşı taraf 'the defence' (savunma). 'persecution' (zulüm) ile karıştırma."
  },
  "qualification": {
    senses: [
      { p: "noun", tr: "diploma, yeterlik belgesi", d: "Bir eğitimi ya da sınavı tamamlayınca alınan belge.", ex: "You need a teaching qualification for this job.", exTr: "Bu iş için öğretmenlik yeterlik belgesi gerekiyor." },
      { p: "noun", tr: "(bir iş için gereken) nitelik, beceri", d: "Bir işi yapmaya uygun kılan bilgi ya da deneyim.", ex: "What are the qualifications for the position?", exTr: "Pozisyon için aranan nitelikler neler?" },
      { p: "noun", tr: "çekince, sınırlama", d: "Bir ifadenin geçerliliğini kısıtlayan ek; 'without qualification' kayıtsız şartsız.", ex: "I can recommend him without qualification.", exTr: "Onu çekincesiz tavsiye edebilirim." },
      { p: "noun", tr: "(spor) elemeleri geçme", d: "Bir yarışmanın sonraki aşamasına katılma hakkı kazanma.", ex: "The team's qualification for the World Cup was a surprise.", exTr: "Takımın Dünya Kupası'na katılma hakkı kazanması sürpriz oldu." }
    ]
  },
  "reflection": {
    senses: [
      { p: "noun", tr: "yansıma, akis", d: "Aynada ya da suda görülen görüntü.", ex: "She looked at her reflection in the mirror.", exTr: "Aynadaki yansımasına baktı." },
      { p: "noun", tr: "düşünme, tefekkür", d: "Bir şey üzerinde dikkatle ve uzun süre düşünme.", ex: "After some reflection, he decided to accept the offer.", exTr: "Biraz düşündükten sonra teklifi kabul etmeye karar verdi." },
      { p: "noun", tr: "(bir şeyin) göstergesi", d: "Bir durumun bir şeyi açıkça göstermesi; 'a reflection of / on'.", ex: "The test results are a reflection of hard work.", exTr: "Sınav sonuçları sıkı çalışmanın göstergesi." }
    ]
  },
  "reproduction": {
    senses: [
      { p: "noun", tr: "üreme", d: "Canlıların yavru meydana getirmesi.", ex: "The study looks at reproduction in plants.", exTr: "Çalışma bitkilerde üremeyi inceliyor." },
      { p: "noun", tr: "kopya, reprodüksiyon", d: "Bir sanat eserinin ya da eşyanın aslına benzetilerek yapılmış kopyası.", ex: "The painting in the hall is a reproduction, not the original.", exTr: "Koridordaki tablo bir reprodüksiyon, aslı değil." },
      { p: "noun", tr: "(ses, görüntü) yeniden üretme, kopyalama", d: "Bir sesi, görüntüyü ya da metni çoğaltma.", ex: "Unauthorised reproduction of this book is prohibited.", exTr: "Bu kitabın izinsiz çoğaltılması yasaktır." }
    ]
  },
  "resignation": {
    senses: [
      { p: "noun", tr: "istifa", d: "Bir işten ya da görevden resmî olarak ayrılma; istifa mektubu.", ex: "The minister handed in her resignation.", exTr: "Bakan istifasını sundu." },
      { p: "noun", tr: "boyun eğme, teslimiyet", d: "Değiştirilemeyecek kötü bir durumu sessizce kabullenme.", ex: "He accepted the news with quiet resignation.", exTr: "Haberi sessiz bir teslimiyetle karşıladı." }
    ]
  },
  "restraint": {
    senses: [
      { p: "noun", tr: "kendini tutma, ölçülülük", d: "Duygularını ya da davranışlarını kontrol altında tutma.", ex: "The police showed great restraint during the protest.", exTr: "Polis gösteri sırasında büyük bir soğukkanlılık gösterdi." },
      { p: "noun", tr: "kısıtlama, sınırlama", d: "Bir şeyi sınırlayan kural ya da koşul.", ex: "The government introduced restraints on spending.", exTr: "Hükümet harcamalara kısıtlamalar getirdi." },
      { p: "noun", tr: "bağlama aracı (kemer vb.)", d: "Bir kişiyi yerinde tutan kemer ya da kayış.", ex: "Children must use a car seat or other restraint.", exTr: "Çocuklar oto koltuğu ya da başka bir emniyet sistemi kullanmalı." }
    ]
  },
  "retrieve": {
    senses: [
      { p: "verb", tr: "geri almak, bulup getirmek", d: "Bir şeyi bırakıldığı ya da kaybolduğu yerden geri almak.", ex: "She went back to retrieve her bag from the taxi.", exTr: "Çantasını taksiden almak için geri döndü." },
      { p: "verb", tr: "(veri, bilgi) erişmek, çağırmak", d: "Bilgisayardan ya da bellekten bilgiyi bulup getirmek.", ex: "The system can retrieve old records in seconds.", exTr: "Sistem eski kayıtlara saniyeler içinde erişebiliyor." }
    ]
  },
  "rotation": {
    senses: [
      { p: "noun", tr: "dönme, dönüş", d: "Bir cismin kendi ekseni çevresinde dönmesi.", ex: "The rotation of the Earth causes day and night.", exTr: "Dünyanın kendi çevresinde dönmesi gece ve gündüzü oluşturur." },
      { p: "noun", tr: "nöbetleşe çalışma, rotasyon", d: "Görevlerin ya da işlerin sırayla değiştirilmesi.", ex: "Junior doctors work on a rotation through different departments.", exTr: "Asistan doktorlar farklı bölümlerde rotasyonla çalışır." },
      { p: "noun", tr: "(tarım) ekim nöbeti", d: "Toprağı korumak için her yıl farklı ürün ekme.", ex: "Crop rotation keeps the soil healthy.", exTr: "Ürün nöbeti toprağı sağlıklı tutar." }
    ],
    note: "Anatomide 'internal / external rotation' iç ve dış rotasyon, 'rotator cuff' rotator manşet demektir."
  },
  "ruling": {
    senses: [
      { p: "noun", tr: "(mahkeme, yetkili kurum) karar", d: "Bir mahkemenin ya da yetkili kurumun resmî kararı.", ex: "The court's ruling was a victory for workers.", exTr: "Mahkemenin kararı işçiler için bir zaferdi." },
      { p: "adjective", tr: "iktidardaki, yöneten", d: "Bir ülkeyi ya da grubu yöneten.", ex: "The ruling party lost its majority.", exTr: "İktidar partisi çoğunluğu kaybetti." }
    ]
  },
  "scholarship": {
    senses: [
      { p: "noun", tr: "burs", d: "Başarılı ya da ihtiyacı olan öğrencilere verilen eğitim parası.", ex: "She won a scholarship to study at Oxford.", exTr: "Oxford'da okumak için burs kazandı." },
      { p: "noun", tr: "bilimsel çalışma, ilim", d: "Ciddi akademik araştırma ve bunun ürettiği bilgi.", ex: "The book is a fine piece of scholarship.", exTr: "Kitap çok iyi bir akademik çalışma." }
    ],
    note: "'scholar' bilgin, akademisyen demektir. 'grant' ise araştırma ödeneği ya da hibe için kullanılır."
  },
  "seal": {
    senses: [
      { p: "verb", tr: "(sıkıca) kapatmak, mühürlemek", d: "Bir zarfı, kabı ya da girişi hava, su geçirmeyecek şekilde kapatmak.", ex: "Seal the jar tightly to keep the food fresh.", exTr: "Yiyeceğin taze kalması için kavanozu sıkıca kapat." },
      { p: "noun", tr: "mühür", d: "Bir belgenin resmî olduğunu gösteren işaret ya da damga.", ex: "The letter bore the official seal of the king.", exTr: "Mektupta kralın resmî mührü vardı." },
      { p: "noun", tr: "fok", d: "Denizde yaşayan, yüzgeç gibi ayakları olan memeli.", ex: "We saw seals lying on the rocks.", exTr: "Kayalarda yatan foklar gördük." },
      { p: "verb", tr: "kesinleştirmek, sonuçlandırmak", d: "Bir anlaşmayı ya da sonucu kesin hale getirmek; 'seal a deal'.", ex: "A late goal sealed the victory.", exTr: "Son dakika golü galibiyeti garantiledi." }
    ]
  },
  "shed": {
    senses: [
      { p: "verb", tr: "(yaprak, tüy, deri) dökmek", d: "Bir bitkinin ya da hayvanın yaprağını, tüyünü ya da derisini dökmesi.", ex: "The trees shed their leaves in autumn.", exTr: "Ağaçlar sonbaharda yapraklarını döker." },
      { p: "verb", tr: "kurtulmak, azaltmak", d: "İstenmeyen bir şeyden kurtulmak: kilo, iş gücü vb.", ex: "The company plans to shed 300 jobs.", exTr: "Şirket 300 kişiyi işten çıkarmayı planlıyor." },
      { p: "noun", tr: "kulübe, baraka", d: "Bahçede alet koymak için kullanılan küçük ahşap yapı.", ex: "The lawnmower is in the garden shed.", exTr: "Çim biçme makinesi bahçedeki kulübede." },
      { p: "verb", tr: "(shed light on) aydınlatmak, ışık tutmak", d: "Bir konuyu daha anlaşılır hale getirmek.", ex: "The new study sheds light on the causes of the disease.", exTr: "Yeni çalışma hastalığın nedenlerine ışık tutuyor." }
    ],
    note: "Fiil düzensizdir: shed – shed – shed. 'shed tears' gözyaşı dökmek demektir."
  },
  "sophisticated": {
    senses: [
      { p: "adjective", tr: "gelişmiş, karmaşık", d: "Çok gelişmiş ve karmaşık bir şekilde tasarlanmış (teknoloji, yöntem).", ex: "The hospital uses sophisticated imaging equipment.", exTr: "Hastane gelişmiş görüntüleme cihazları kullanıyor." },
      { p: "adjective", tr: "kültürlü, görmüş geçirmiş", d: "Dünyayı, sanatı ve modayı iyi bilen, zarif kişi.", ex: "She is a sophisticated woman who has lived in many countries.", exTr: "Pek çok ülkede yaşamış, görmüş geçirmiş bir kadın." }
    ]
  },
  "span": {
    senses: [
      { p: "noun", tr: "süre, zaman aralığı", d: "Bir şeyin sürdüğü zaman dilimi.", ex: "Over a span of ten years, the city doubled in size.", exTr: "On yıllık bir süre içinde şehir iki kat büyüdü." },
      { p: "noun", tr: "(attention span) dikkat süresi", d: "Birinin dikkatini bir şeye verebildiği süre.", ex: "Young children have a short attention span.", exTr: "Küçük çocukların dikkat süresi kısadır." },
      { p: "verb", tr: "kapsamak; üzerinden geçmek", d: "Belli bir zaman ya da alanı kapsamak; bir köprünün bir yerin üzerinden uzanması.", ex: "Her career spanned four decades.", exTr: "Kariyeri kırk yıla yayıldı." },
      { p: "noun", tr: "açıklık, genişlik", d: "Bir köprünün ya da kanadın iki ucu arasındaki uzaklık.", ex: "The bridge has a span of 300 metres.", exTr: "Köprünün açıklığı 300 metre." }
    ]
  },
  "spine": {
    senses: [
      { p: "noun", tr: "omurga, belkemiği", d: "Kafatasının altından kuyruk sokumuna uzanan, omurlardan oluşan ve omuriliği koruyan kemik sütun.", ex: "The X-ray showed no damage to the spine.", exTr: "Röntgen omurgada hasar göstermedi." },
      { p: "noun", tr: "kitap sırtı", d: "Kitabın kapağının sayfaları birleştiren kısmı.", ex: "The title is printed on the spine of the book.", exTr: "Başlık kitabın sırtına basılmış." },
      { p: "noun", tr: "diken", d: "Bazı bitki ve hayvanların üzerindeki sivri uç.", ex: "Cactus spines can be very sharp.", exTr: "Kaktüs dikenleri çok sivri olabilir." }
    ],
    note: "Anatomide sıfatı 'spinal'dır: spinal cord (omurilik), spinal column (omurga). Kemik çıkıntıya da 'spine' denir: spine of the scapula (spina scapulae)."
  },
  "stall": {
    senses: [
      { p: "noun", tr: "(pazar) tezgâh", d: "Pazarda ya da sokakta mal satılan küçük açık dükkân.", ex: "He runs a fruit stall in the market.", exTr: "Pazarda meyve tezgâhı işletiyor." },
      { p: "verb", tr: "(motor) stop etmek", d: "Bir aracın motorunun aniden durması.", ex: "The car stalled at the traffic lights.", exTr: "Araba trafik ışıklarında stop etti." },
      { p: "verb", tr: "duraksamak; oyalamak", d: "Bir sürecin ilerleyememesi; zaman kazanmak için bir şeyi geciktirmek.", ex: "Peace talks have stalled.", exTr: "Barış görüşmeleri tıkandı." }
    ]
  },
  "strand": {
    senses: [
      { p: "noun", tr: "tel, lif", d: "Saç, ip ya da iplik gibi ince uzun parça.", ex: "She pushed a strand of hair from her face.", exTr: "Yüzündeki bir tutam saçı geri itti." },
      { p: "noun", tr: "(bir konunun) boyutu, kolu", d: "Bir fikrin, planın ya da hikâyenin ayrı bir parçası.", ex: "The novel brings together several strands of the story.", exTr: "Roman hikâyenin birkaç farklı kolunu bir araya getiriyor." },
      { p: "verb", tr: "(be stranded) mahsur kalmak", d: "Ulaşım olmadığı için bir yerde çaresiz kalmak.", ex: "Hundreds of passengers were stranded at the airport.", exTr: "Yüzlerce yolcu havalimanında mahsur kaldı." }
    ],
    note: "Biyolojide 'DNA strand' DNA zinciri demektir: double-stranded DNA."
  },
  "streak": {
    senses: [
      { p: "noun", tr: "çizgi, şerit", d: "Çevresinden farklı renkte ince uzun iz.", ex: "She has a few grey streaks in her hair.", exTr: "Saçında birkaç gri tutam var." },
      { p: "noun", tr: "(galibiyet, şans) seri", d: "Arka arkaya gelen başarı ya da başarısızlıklar.", ex: "The team is on a five-game winning streak.", exTr: "Takım beş maçlık galibiyet serisinde." },
      { p: "noun", tr: "(kişilikte) yan, eğilim", d: "Bir kişinin karakterindeki belli bir özellik.", ex: "He has a stubborn streak.", exTr: "İnatçı bir yanı var." }
    ]
  },
  "stroke": {
    senses: [
      { p: "noun", tr: "inme, felç", d: "Beynin bir bölümüne giden kan akışının aniden kesilmesi ya da beyin içine kanama olması sonucu ortaya çıkan tablo.", ex: "Her grandfather had a stroke last year.", exTr: "Dedesi geçen yıl inme geçirdi." },
      { p: "noun", tr: "vuruş; (yüzme) kulaç", d: "Bir topa vurma ya da kürek çekme hareketi; yüzme stili.", ex: "She swam across the lake with powerful strokes.", exTr: "Güçlü kulaçlarla gölü yüzerek geçti." },
      { p: "noun", tr: "(kalem, fırça) darbesi, çizgi", d: "Bir kalem ya da fırçayla çizilen tek çizgi.", ex: "The artist painted the sky with a few quick strokes.", exTr: "Sanatçı gökyüzünü birkaç hızlı fırça darbesiyle boyadı." },
      { p: "verb", tr: "okşamak", d: "Bir hayvanı ya da birinin saçını elle yavaşça sıvazlamak.", ex: "The child gently stroked the cat.", exTr: "Çocuk kediyi nazikçe okşadı." }
    ],
    note: "'a stroke of luck' şans eseri, 'at a stroke' tek hamlede demektir. Tıpta 'heat stroke' sıcak çarpması."
  },
  "subordinate": {
    senses: [
      { p: "noun", tr: "ast, emir altındaki kişi", d: "İş yerinde birinden daha alt pozisyonda çalışan kişi.", ex: "She is respected by her subordinates.", exTr: "Astları ona saygı duyar." },
      { p: "adjective", tr: "ikincil, daha az önemli", d: "Başka bir şeye göre daha az önemli ya da ona bağlı.", ex: "Profit should be subordinate to patient safety.", exTr: "Kâr, hasta güvenliğinden sonra gelmeli." },
      { p: "adjective", tr: "(dilbilgisi) yan (cümle)", d: "Tek başına anlam taşımayan, ana cümleye bağlı cümle.", ex: "'Because I was tired' is a subordinate clause.", exTr: "'Because I was tired' bir yan cümledir." }
    ],
    note: "Sıfat ve isim /səˈbɔːdɪnət/, fiil /səˈbɔːdɪneɪt/ (ikinci plana atmak) diye okunur."
  },
  "suspension": {
    senses: [
      { p: "noun", tr: "askıya alma, geçici durdurma", d: "Bir şeyin bir süreliğine durdurulması.", ex: "Fighting led to the suspension of the peace talks.", exTr: "Çatışmalar barış görüşmelerinin askıya alınmasına yol açtı." },
      { p: "noun", tr: "(okul, iş) uzaklaştırma, men cezası", d: "Birinin cezası olarak okuldan, işten ya da maçlardan geçici olarak uzaklaştırılması.", ex: "The player received a three-match suspension.", exTr: "Oyuncu üç maç men cezası aldı." },
      { p: "noun", tr: "(araç) süspansiyon", d: "Aracı yol sarsıntılarından koruyan yaylı sistem.", ex: "The car's suspension needs repairing.", exTr: "Arabanın süspansiyonunun tamir edilmesi gerekiyor." },
      { p: "noun", tr: "(kimya, eczacılık) süspansiyon", d: "Katı parçacıkların bir sıvı içinde dağılmış halde durduğu karışım.", ex: "Shake the suspension well before use.", exTr: "Kullanmadan önce süspansiyonu iyice çalkalayın." }
    ]
  },
  "temple": {
    senses: [
      { p: "noun", tr: "tapınak", d: "Bazı dinlerde ibadet edilen bina.", ex: "We visited an ancient Greek temple.", exTr: "Antik bir Yunan tapınağını gezdik." },
      { p: "noun", tr: "şakak", d: "Başın iki yanında, göz ile kulak arasındaki bölge.", ex: "He felt a sharp pain in his left temple.", exTr: "Sol şakağında keskin bir ağrı hissetti." }
    ]
  },
  "tissue": {
    senses: [
      { p: "noun", tr: "(biyoloji) doku", d: "Vücutta benzer hücrelerin oluşturduğu yapı: kas, sinir, bağ dokusu vb.", ex: "The scan showed damage to the soft tissue around the knee.", exTr: "Görüntüleme dizin çevresindeki yumuşak dokuda hasar gösterdi." },
      { p: "noun", tr: "kâğıt mendil, peçete", d: "Burun silmek için kullanılan ince kâğıt.", ex: "Could you pass me a tissue?", exTr: "Bana bir kâğıt mendil uzatır mısın?" }
    ],
    note: "Ortopedide 'soft tissue' yumuşak doku (kas, tendon, bağ) demektir: soft tissue injury."
  },
  "tide": {
    senses: [
      { p: "noun", tr: "gelgit", d: "Ay'ın çekimiyle denizin günde iki kez yükselip alçalması.", ex: "The tide is coming in, so let's move our towels.", exTr: "Su yükseliyor, havlularımızı taşıyalım." },
      { p: "noun", tr: "gidişat, eğilim", d: "Bir olayın ya da kamuoyunun genel yönü.", ex: "The tide of public opinion has turned against the plan.", exTr: "Kamuoyunun gidişatı plan aleyhine döndü." }
    ],
    note: "'high tide' met (yükselen su), 'low tide' cezir (alçalan su). 'turn the tide' gidişatı tersine çevirmek."
  },
  "trail": {
    senses: [
      { p: "noun", tr: "patika", d: "Kırda ya da ormanda yürüyüş için kullanılan dar yol.", ex: "We followed a trail through the forest.", exTr: "Ormanın içinden bir patikayı izledik." },
      { p: "noun", tr: "iz", d: "Bir kişinin ya da hayvanın geride bıraktığı işaretler.", ex: "The storm left a trail of destruction.", exTr: "Fırtına geride bir yıkım izi bıraktı." },
      { p: "verb", tr: "(maçta, yarışta) geride olmak", d: "Bir yarışta ya da seçimde rakibin gerisinde kalmak.", ex: "The team was trailing by two goals at half-time.", exTr: "Takım ilk yarıda iki gol gerideydi." },
      { p: "verb", tr: "(yerde) sürüklemek, sürünmek", d: "Bir şeyin arkadan yere değerek gitmesi.", ex: "Her long dress trailed on the floor.", exTr: "Uzun elbisesi yerde sürünüyordu." }
    ],
    note: "'clinical trial' (klinik deneme) ile 'trail' (iz, patika) yazımı farklıdır; sık karıştırılır."
  },
  "transparent": {
    senses: [
      { p: "adjective", tr: "şeffaf, saydam", d: "Arkasındaki şeyin görülebildiği (cam, plastik).", ex: "The box is made of transparent plastic.", exTr: "Kutu saydam plastikten yapılmış." },
      { p: "adjective", tr: "açık, hesap verebilir", d: "Yaptıklarını ve kararlarını açıkça gösteren, gizli bir şey olmayan.", ex: "The selection process must be fair and transparent.", exTr: "Seçim süreci adil ve şeffaf olmalı." },
      { p: "adjective", tr: "(yalan, bahane) apaçık, belli", d: "Gerçek amacı kolayca anlaşılan.", ex: "His excuse was a transparent lie.", exTr: "Bahanesi apaçık bir yalandı." }
    ]
  },
  "vocal": {
    senses: [
      { p: "adjective", tr: "sesini yükselten, açık sözlü", d: "Fikirlerini açıkça ve yüksek sesle dile getiren.", ex: "She has been a vocal critic of the new policy.", exTr: "Yeni politikanın açık sözlü bir eleştirmeni oldu." },
      { p: "adjective", tr: "ses ile ilgili", d: "Sesle ya da ses organlarıyla ilgili.", ex: "The singer injured her vocal cords.", exTr: "Şarkıcı ses tellerini incitti." },
      { p: "noun", tr: "(çoğul: vocals) vokal", d: "Bir şarkının sözlerinin söylendiği kısım.", ex: "Who sang the lead vocals on this song?", exTr: "Bu şarkıda solo vokali kim söyledi?" }
    ]
  },
  "withdrawal": {
    senses: [
      { p: "noun", tr: "(asker) geri çekilme", d: "Askerlerin ya da bir grubun bir yerden çekilmesi.", ex: "The withdrawal of troops began in May.", exTr: "Askerlerin geri çekilmesi mayısta başladı." },
      { p: "noun", tr: "para çekme", d: "Banka hesabından para alma.", ex: "You can make withdrawals from any cash machine.", exTr: "Herhangi bir bankamatikten para çekebilirsiniz." },
      { p: "noun", tr: "yoksunluk (belirtileri)", d: "Bağımlılık yapan bir maddeyi bırakınca ortaya çıkan rahatsızlık.", ex: "He suffered severe withdrawal symptoms after quitting.", exTr: "Bıraktıktan sonra ağır yoksunluk belirtileri yaşadı." },
      { p: "noun", tr: "(destek, izin) geri alma, vazgeçme", d: "Verilen bir şeyin geri alınması ya da bir şeyden çekilme.", ex: "The withdrawal of funding forced the project to close.", exTr: "Finansmanın geri çekilmesi projeyi kapanmaya zorladı." }
    ]
  }
};

(function applyWordSenses() {
  if (typeof allWords === 'undefined') return;
  for (const w of allWords) {
    const e = WORD_SENSES[w.w];
    if (!e) continue;
    if (e.senses && !(Array.isArray(w.senses) && w.senses.length)) w.senses = e.senses;
    if (e.note && !w.note) w.note = e.note;
  }
})();
