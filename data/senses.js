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
  },
  "about": {
    senses: [
      { p: "preposition", tr: "hakkında, ile ilgili", d: "Bir konuyu, kişiyi ya da olayı konu alan; onunla ilgili.", ex: "We watched a documentary about the history of medicine.", exTr: "Tıp tarihi hakkında bir belgesel izledik." },
      { p: "adverb", tr: "yaklaşık, aşağı yukarı", d: "Bir sayının, miktarın ya da zamanın kesin değil, yaklaşık olduğunu belirtir.", ex: "The trip takes about three hours by car.", exTr: "Yolculuk arabayla yaklaşık üç saat sürüyor." },
      { p: "adverb", tr: "ortalıkta, etrafta", d: "Bir şeyin bir yerde yaygın olarak bulunduğunu anlatır; daha çok İngiliz İngilizcesinde kullanılır.", ex: "There's a lot of flu about at the moment.", exTr: "Şu sıralar ortalıkta çok grip var." }
    ],
    note: "'Be about to' bir şeyi yapmak üzere olmak demektir: I was about to leave (Tam çıkmak üzereydim)."
  },
  "area": {
    senses: [
      { p: "noun", tr: "bölge, semt", d: "Bir şehrin, ülkenin ya da herhangi bir yerin belli bir kısmı.", ex: "They live in a quiet area near the park.", exTr: "Parkın yakınında sakin bir semtte yaşıyorlar." },
      { p: "noun", tr: "alan, dal", d: "Bir bilgi, çalışma ya da etkinlik konusu; uzmanlık alanı.", ex: "Her main area of research is knee surgery.", exTr: "Başlıca araştırma alanı diz cerrahisi." },
      { p: "noun", tr: "(geometri) alan, yüzölçümü", d: "Bir yüzeyin büyüklüğü; metrekare gibi birimlerle ölçülür.", ex: "Calculate the area of the room in square metres.", exTr: "Odanın alanını metrekare olarak hesaplayın." }
    ]
  },
  "behind": {
    senses: [
      { p: "preposition", tr: "arkasında", d: "Bir şeyin ya da kişinin arka tarafında.", ex: "The car park is behind the hospital.", exTr: "Otopark hastanenin arkasında." },
      { p: "adverb", tr: "geride, geri kalmış", d: "Yapılması gereken işte, ödemede ya da programda gecikmiş durumda.", ex: "I missed a week of school and fell behind.", exTr: "Okulda bir hafta kaçırdım ve geri kaldım." }
    ]
  },
  "cartoon": {
    senses: [
      { p: "noun", tr: "çizgi film", d: "Çizimlerle hazırlanan, genellikle çocuklara yönelik hareketli film.", ex: "My son watches cartoons every Saturday morning.", exTr: "Oğlum her cumartesi sabahı çizgi film izler." },
      { p: "noun", tr: "karikatür", d: "Gazete ya da dergide yer alan, çoğunlukla güldürücü ya da eleştirel çizim.", ex: "There is a funny cartoon about politicians in today's newspaper.", exTr: "Bugünkü gazetede politikacılarla ilgili komik bir karikatür var." }
    ]
  },
  "chart": {
    senses: [
      { p: "noun", tr: "grafik, çizelge", d: "Bilgileri sayılar, çizgiler ya da sütunlarla gösteren şekil veya tablo.", ex: "This chart shows how prices changed over the year.", exTr: "Bu grafik, fiyatların yıl boyunca nasıl değiştiğini gösteriyor." },
      { p: "noun", tr: "(hasta) takip çizelgesi", d: "Hastanın bulgularının ve tedavisinin kaydedildiği belge; daha çok Amerikan İngilizcesinde kullanılır.", ex: "The nurse wrote the patient's temperature on the chart.", exTr: "Hemşire hastanın ateşini takip çizelgesine yazdı." },
      { p: "noun", tr: "(the charts) müzik listesi", d: "'The charts' en çok satan ya da dinlenen şarkıların haftalık listesidir.", ex: "Her new song went straight to number one in the charts.", exTr: "Yeni şarkısı listelerde doğrudan bir numaraya yükseldi." }
    ]
  },
  "cheap": {
    senses: [
      { p: "adjective", tr: "ucuz", d: "Fiyatı düşük olan; az parayla satın alınabilen.", ex: "The bus is much cheaper than a taxi.", exTr: "Otobüs taksiden çok daha ucuz." },
      { p: "adjective", tr: "kalitesiz, adi", d: "Ucuz olduğu için kötü yapılmış ya da değersiz görünen.", ex: "The shoes looked nice, but they were cheap and broke quickly.", exTr: "Ayakkabılar güzel görünüyordu ama kalitesizdi ve çabuk bozuldu." },
      { p: "adjective", tr: "cimri", d: "Para harcamak istemeyen; daha çok Amerikan konuşma dilinde kullanılır.", ex: "My brother is too cheap to buy anyone a coffee.", exTr: "Kardeşim kimseye bir kahve ısmarlamayacak kadar cimri." }
    ]
  },
  "cold": {
    senses: [
      { p: "adjective", tr: "soğuk", d: "Sıcaklığı düşük olan; insanı üşüten ya da serinleten.", ex: "Drink your tea before it gets cold.", exTr: "Çayını soğumadan iç." },
      { p: "noun", tr: "soğuk algınlığı, nezle", d: "Burun akıntısı, hapşırık ve boğaz ağrısıyla seyreden hafif viral üst solunum yolu enfeksiyonu.", ex: "I stayed at home because I had a bad cold.", exTr: "Kötü bir soğuk algınlığım olduğu için evde kaldım." },
      { p: "adjective", tr: "soğuk, mesafeli", d: "Sevgi ve ilgi göstermeyen; davranışlarında mesafeli olan.", ex: "She gave me a cold look and walked away.", exTr: "Bana soğuk bir bakış atıp uzaklaştı." }
    ],
    note: "'Catch a cold' soğuk algınlığına yakalanmak demektir; 'I am cold' ise üşüyorum anlamına gelir."
  },
  "cool": {
    senses: [
      { p: "adjective", tr: "serin", d: "Hafif soğuk; rahatsız etmeyecek kadar soğuk.", ex: "It's a cool evening, so bring a light jacket.", exTr: "Serin bir akşam, o yüzden ince bir ceket al." },
      { p: "adjective", tr: "havalı, harika", d: "Konuşma dilinde çok beğenilen, moda ya da harika bulunan.", ex: "Your new bike looks really cool!", exTr: "Yeni bisikletin çok havalı görünüyor!" },
      { p: "verb", tr: "soğutmak, soğumak", d: "Bir şeyin sıcaklığını düşürmek ya da sıcaklığı düşmek.", ex: "Let the cake cool for ten minutes before you cut it.", exTr: "Keki kesmeden önce on dakika soğumaya bırakın." }
    ]
  },
  "correct": {
    senses: [
      { p: "adjective", tr: "doğru", d: "Hatası olmayan; gerçeğe ya da kurala uygun.", ex: "Please check that your address is correct.", exTr: "Lütfen adresinizin doğru olduğunu kontrol edin." },
      { p: "verb", tr: "düzeltmek", d: "Bir hatayı gidermek ya da yanlışları işaretleyip doğrusunu göstermek.", ex: "The teacher corrected our homework in red pen.", exTr: "Öğretmen ödevlerimizi kırmızı kalemle düzeltti." }
    ]
  },
  "dark": {
    senses: [
      { p: "adjective", tr: "karanlık", d: "Işığın az olduğu ya da hiç olmadığı.", ex: "It gets dark very early in winter.", exTr: "Kışın hava çok erken kararıyor." },
      { p: "adjective", tr: "koyu (renk)", d: "Rengi siyaha yakın olan; açık renkli olmayan.", ex: "He was wearing a dark blue suit.", exTr: "Koyu mavi bir takım elbise giyiyordu." },
      { p: "adjective", tr: "kasvetli, kara", d: "Üzücü, kötü ya da korkutucu konularla ilgili; iç karartıcı.", ex: "The film has some dark moments, so it isn't for children.", exTr: "Filmde bazı kasvetli sahneler var, bu yüzden çocuklara uygun değil." }
    ]
  },
  "dear": {
    senses: [
      { p: "adjective", tr: "sevgili, sayın", d: "Mektup ve e-postaların başında hitap olarak ya da çok sevilen biri için kullanılır.", ex: "Dear Dr Smith, thank you for your quick reply.", exTr: "Sayın Dr. Smith, hızlı yanıtınız için teşekkür ederim." },
      { p: "adjective", tr: "pahalı", d: "Eski ya da resmî İngiliz İngilizcesinde fiyatı yüksek olan.", ex: "Fresh fruit is very dear in winter.", exTr: "Taze meyve kışın çok pahalı." },
      { p: "exclamation", tr: "Hay Allah!, Eyvah!", d: "Şaşkınlık, üzüntü ya da hayal kırıklığı belirten ünlem; 'Oh dear!' biçiminde kullanılır.", ex: "Oh dear, I've left my keys at home!", exTr: "Hay Allah, anahtarlarımı evde unuttum!" }
    ],
    note: "Resmî mektuplarda 'Dear' Türkçedeki 'Sayın' karşılığıdır; samimiyet anlamı taşımaz."
  },
  "down": {
    senses: [
      { p: "adverb", tr: "aşağı", d: "Daha alçak bir yere ya da konuma doğru.", ex: "The cat jumped down from the wall.", exTr: "Kedi duvardan aşağı atladı." },
      { p: "adverb", tr: "düşmüş, azalmış", d: "Bir miktarın, fiyatın ya da seviyenin azaldığını anlatır.", ex: "Petrol prices went down a lot last month.", exTr: "Geçen ay benzin fiyatları epey düştü." },
      { p: "preposition", tr: "(yol) boyunca, ileride", d: "Bir yol ya da koridor boyunca, konuşandan biraz uzakta.", ex: "The pharmacy is just down the road from here.", exTr: "Eczane buradan yolun biraz ilerisinde." }
    ],
    note: "'Feel down' moralsiz, keyifsiz olmak demektir; bir sistem için 'down' çalışmıyor, çökmüş anlamına gelir."
  },
  "drink": {
    senses: [
      { p: "verb", tr: "içmek", d: "Su, süt ya da başka bir sıvıyı ağızdan almak.", ex: "You should drink more water when it's hot.", exTr: "Hava sıcakken daha fazla su içmelisin." },
      { p: "verb", tr: "içki içmek", d: "Nesnesiz kullanıldığında özellikle alkollü içki içmek anlamına gelir.", ex: "No wine for me, thanks. I don't drink.", exTr: "Bana şarap yok, teşekkürler. İçki içmiyorum." }
    ]
  },
  "duck": {
    senses: [
      { p: "noun", tr: "ördek", d: "Göl ve nehirlerde yaşayan, geniş gagalı, perdeli ayaklı kuş.", ex: "The children fed bread to the ducks in the park.", exTr: "Çocuklar parktaki ördeklere ekmek verdi." },
      { p: "verb", tr: "eğilmek", d: "Bir şeye çarpmamak ya da görünmemek için başını ve vücudunu hızla eğmek.", ex: "He had to duck to get through the low door.", exTr: "Alçak kapıdan geçmek için eğilmesi gerekti." }
    ]
  },
  "exercise": {
    senses: [
      { p: "noun", tr: "egzersiz, spor", d: "Sağlığı korumak ve formda kalmak için yapılan bedensel etkinlik.", ex: "Regular exercise is good for your heart.", exTr: "Düzenli egzersiz kalp için faydalıdır." },
      { p: "noun", tr: "alıştırma", d: "Bir konuyu pekiştirmek için ders kitabında yer alan soru ya da etkinlik.", ex: "Please do exercises 3 and 4 on page 20.", exTr: "Lütfen 20. sayfadaki 3. ve 4. alıştırmaları yapın." },
      { p: "verb", tr: "(hak, yetki) kullanmak", d: "Bir hakkı, gücü ya da yetkiyi kullanmak; resmî bir anlatımdır.", ex: "Every citizen should exercise the right to vote.", exTr: "Her vatandaş oy hakkını kullanmalı." }
    ]
  },
  "extra": {
    senses: [
      { p: "adjective", tr: "ek, ilave", d: "Normalden ya da gerekenden fazla olan; ek olarak verilen.", ex: "Can I have an extra blanket, please?", exTr: "Ek bir battaniye alabilir miyim, lütfen?" },
      { p: "adverb", tr: "çok daha, özellikle", d: "Bir niteliğin normalden daha fazla olması gerektiğini vurgular.", ex: "Be extra careful on the icy roads tonight.", exTr: "Bu gece buzlu yollarda çok daha dikkatli ol." },
      { p: "noun", tr: "figüran", d: "Filmde kalabalık sahnelerde yer alan, konuşmayan oyuncu.", ex: "She worked as an extra in a famous war film.", exTr: "Ünlü bir savaş filminde figüran olarak çalıştı." }
    ]
  },
  "fast": {
    senses: [
      { p: "adjective", tr: "hızlı", d: "Hareketi ya da işi kısa sürede yapan; süratli.", ex: "This is the fastest train to the airport.", exTr: "Havalimanına giden en hızlı tren bu." },
      { p: "adjective", tr: "(saat) ileri", d: "Bir saat için gerçek zamandan daha ileriyi gösteren.", ex: "My watch is five minutes fast.", exTr: "Saatim beş dakika ileri." },
      { p: "adverb", tr: "derin (uykuda)", d: "'Fast asleep' kalıbında kullanılır: derin bir uykuda, mışıl mışıl.", ex: "The baby was fast asleep when we got home.", exTr: "Eve vardığımızda bebek mışıl mışıl uyuyordu." }
    ],
    note: "Fiil olarak 'fast' oruç tutmak, isim olarak oruç demektir; ameliyat öncesi açlık için de 'fasting' kullanılır."
  },
  "fat": {
    senses: [
      { p: "noun", tr: "yağ", d: "Besinlerde ve vücutta bulunan, enerji depolayan yağlı madde.", ex: "This yoghurt is low in fat and sugar.", exTr: "Bu yoğurt az yağlı ve az şekerli." },
      { p: "adjective", tr: "şişman", d: "Vücudunda fazla yağ olan, kilolu; doğrudan söylendiğinde kaba kaçabilir.", ex: "Our cat got fat because it eats all day.", exTr: "Kedimiz bütün gün yemek yediği için şişmanladı." }
    ],
    note: "İnsanlar için 'fat' kırıcıdır; 'overweight' ya da 'a bit heavy' daha naziktir."
  },
  "few": {
    senses: [
      { p: "determiner", tr: "birkaç (a few)", d: "'A few' biçiminde: az sayıda ama yeterli, birkaç tane.", ex: "I'll be back in a few minutes.", exTr: "Birkaç dakika içinde dönerim." },
      { p: "determiner", tr: "çok az, pek az", d: "'A' olmadan kullanıldığında beklenenden az, neredeyse hiç anlamında olumsuz bir vurgu taşır.", ex: "Few people came to the meeting because of the snow.", exTr: "Kar yüzünden toplantıya çok az kişi geldi." }
    ],
    note: "'A few' olumlu (birkaç), 'few' olumsuz (çok az) bir anlam verir; sayılamayan isimlerde 'a little' ve 'little' kullanılır."
  },
  "film": {
    senses: [
      { p: "noun", tr: "film", d: "Sinemada ya da televizyonda izlenen, hareketli görüntülerden oluşan öykü.", ex: "We watched a great film at the cinema last night.", exTr: "Dün gece sinemada harika bir film izledik." },
      { p: "noun", tr: "ince tabaka", d: "Bir yüzeyi kaplayan çok ince katman.", ex: "There was a thin film of dust on the table.", exTr: "Masanın üzerinde ince bir toz tabakası vardı." },
      { p: "verb", tr: "filme çekmek", d: "Bir olayı ya da kişiyi kamerayla kaydetmek, filme almak.", ex: "They filmed the wedding on their phones.", exTr: "Düğünü telefonlarıyla filme çektiler." }
    ]
  },
  "fire": {
    senses: [
      { p: "noun", tr: "ateş", d: "Yanan bir şeyden çıkan ısı, ışık ve alev.", ex: "We sat around the fire and told stories.", exTr: "Ateşin etrafına oturup hikâyeler anlattık." },
      { p: "noun", tr: "yangın", d: "Bina ya da orman gibi yerleri saran ve zarar veren kontrolsüz ateş.", ex: "The fire destroyed three houses in the village.", exTr: "Yangın köydeki üç evi yok etti." },
      { p: "verb", tr: "kovmak, işten çıkarmak", d: "Konuşma dilinde birini işinden çıkarmak anlamına gelir.", ex: "The manager fired him for being late every day.", exTr: "Müdür, her gün geç kaldığı için onu kovdu." },
      { p: "verb", tr: "ateş etmek", d: "Silahla kurşun ya da mermi atmak.", ex: "The soldiers fired at the enemy plane.", exTr: "Askerler düşman uçağına ateş etti." }
    ]
  },
  "form": {
    senses: [
      { p: "noun", tr: "form, başvuru kâğıdı", d: "Bilgi yazılarak doldurulan basılı ya da çevrimiçi belge.", ex: "Please fill in this form before you see the doctor.", exTr: "Doktora görünmeden önce lütfen bu formu doldurun." },
      { p: "noun", tr: "biçim, tür", d: "Bir şeyin ortaya çıktığı şekil ya da çeşit.", ex: "Walking is a simple form of exercise.", exTr: "Yürümek basit bir egzersiz türüdür." },
      { p: "verb", tr: "oluşturmak", d: "Bir şeyi meydana getirmek ya da bir araya gelerek bir bütün oluşturmak.", ex: "The students formed a circle around the teacher.", exTr: "Öğrenciler öğretmenin etrafında bir çember oluşturdu." }
    ]
  },
  "free": {
    senses: [
      { p: "adjective", tr: "özgür", d: "Başkasının kontrolü altında olmayan; istediğini yapabilen.", ex: "After ten years in prison, the man was finally free.", exTr: "On yıl hapiste kaldıktan sonra adam nihayet özgürdü." },
      { p: "adjective", tr: "ücretsiz, bedava", d: "Karşılığında para ödemek gerekmeyen; bedavaya verilen.", ex: "Entry to the museum is free on Sundays.", exTr: "Müzeye giriş pazar günleri ücretsiz." },
      { p: "adjective", tr: "boş, müsait", d: "Kişi için meşgul olmayan; yer ya da zaman için boş olan.", ex: "Are you free for lunch on Friday?", exTr: "Cuma günü öğle yemeği için müsait misin?" },
      { p: "verb", tr: "serbest bırakmak, kurtarmak", d: "Birini ya da bir şeyi tutulduğu ya da sıkıştığı yerden kurtarmak.", ex: "The firefighters freed the driver from the car.", exTr: "İtfaiyeciler sürücüyü araçtan kurtardı." }
    ]
  },
  "guess": {
    senses: [
      { p: "verb", tr: "tahmin etmek", d: "Kesin bilgiye dayanmadan bir şeyin doğru cevabını bulmaya çalışmak.", ex: "Can you guess how old my grandfather is?", exTr: "Dedemin kaç yaşında olduğunu tahmin edebilir misin?" },
      { p: "verb", tr: "sanırım, herhalde (I guess)", d: "Amerikan konuşma dilinde 'I guess' sanırım ya da herhalde anlamına gelir.", ex: "I guess you're right about the weather.", exTr: "Sanırım hava konusunda haklısın." }
    ]
  },
  "have": {
    senses: [
      { p: "verb", tr: "sahip olmak", d: "Bir şeyin birine ait olması ya da birinde bulunması.", ex: "We have two children and a small dog.", exTr: "İki çocuğumuz ve küçük bir köpeğimiz var." },
      { p: "verb", tr: "yemek, içmek, yapmak", d: "Yemek, içecek ya da bir etkinlikle kullanıldığında onu yapmak anlamına gelir.", ex: "We usually have breakfast at seven.", exTr: "Genellikle yedide kahvaltı yaparız." },
      { p: "verb", tr: "zorunda olmak (have to)", d: "'Have to' kalıbında bir şeyi yapmanın gerekli olduğunu anlatır.", ex: "I have to work late tonight.", exTr: "Bu gece geç saate kadar çalışmak zorundayım." }
    ],
    note: "Rahatsızlıklar için de kullanılır: 'I have a headache' başım ağrıyor, 'I have a cold' nezleyim demektir."
  },
  "house": {
    senses: [
      { p: "noun", tr: "ev", d: "İnsanların içinde yaşadığı bina; genellikle tek bir aileye ait.", ex: "They bought an old house near the sea.", exTr: "Denize yakın eski bir ev satın aldılar." },
      { p: "verb", tr: "barındırmak, yerleştirmek", d: "Birine kalacak yer sağlamak ya da bir şeyi bir binada bulundurmak.", ex: "The old building now houses a small museum.", exTr: "Eski bina şimdi küçük bir müzeye ev sahipliği yapıyor." }
    ],
    note: "Fiil olan 'house' /haʊz/, isim olan 'house' ise /haʊs/ diye okunur."
  },
  "interview": {
    senses: [
      { p: "noun", tr: "iş görüşmesi, mülakat", d: "Bir işe ya da okula alınacak adayla yapılan resmî görüşme.", ex: "I have a job interview at the hospital tomorrow.", exTr: "Yarın hastanede bir iş görüşmem var." },
      { p: "noun", tr: "röportaj", d: "Gazeteci ya da sunucunun bir kişiye sorular sorduğu görüşme.", ex: "The singer gave a long interview on the radio.", exTr: "Şarkıcı radyoda uzun bir röportaj verdi." },
      { p: "verb", tr: "ifadesini almak, sorgulamak", d: "Polisin bir tanığa ya da şüpheliye bir olay hakkında soru sorması.", ex: "The police interviewed two witnesses after the accident.", exTr: "Polis kazadan sonra iki tanığın ifadesini aldı." }
    ]
  },
  "key": {
    senses: [
      { p: "noun", tr: "anahtar", d: "Kilidi açıp kapamaya yarayan küçük metal araç.", ex: "I can't find my car keys anywhere.", exTr: "Araba anahtarlarımı hiçbir yerde bulamıyorum." },
      { p: "noun", tr: "tuş", d: "Klavye, piyano ya da telefon üzerinde basılan her bir düğme.", ex: "Press any key to start the game.", exTr: "Oyunu başlatmak için herhangi bir tuşa basın." },
      { p: "adjective", tr: "kilit, en önemli", d: "Bir durumda en önemli olan; sonucu belirleyen.", ex: "Sleep is a key part of a healthy life.", exTr: "Uyku, sağlıklı bir yaşamın en önemli parçalarından biridir." }
    ]
  },
  "late": {
    senses: [
      { p: "adverb", tr: "geç", d: "Beklenen ya da olağan zamandan sonra.", ex: "The train arrived twenty minutes late.", exTr: "Tren yirmi dakika geç geldi." },
      { p: "adjective", tr: "(dönem) sonları", d: "Bir dönemin, günün ya da yaş aralığının son kısmına ait.", ex: "She moved to London in her late twenties.", exTr: "Yirmili yaşlarının sonunda Londra'ya taşındı." },
      { p: "adjective", tr: "merhum, rahmetli", d: "Ölmüş olan; isimden önce saygıyla kullanılır.", ex: "The library is named after my late grandfather.", exTr: "Kütüphaneye rahmetli dedemin adı verildi." }
    ],
    note: "'Lately' geç değil, son zamanlarda demektir: I've been very tired lately."
  },
  "line": {
    senses: [
      { p: "noun", tr: "çizgi", d: "Bir yüzey üzerinde çizilmiş uzun ve ince iz.", ex: "Draw a line under the title of your essay.", exTr: "Kompozisyonunun başlığının altına bir çizgi çiz." },
      { p: "noun", tr: "sıra, kuyruk", d: "Bir şey için arka arkaya bekleyen insan dizisi; daha çok Amerikan İngilizcesinde.", ex: "There was a long line outside the pharmacy.", exTr: "Eczanenin önünde uzun bir kuyruk vardı." },
      { p: "noun", tr: "satır", d: "Bir yazıda yan yana dizilmiş kelimelerin oluşturduğu sıra.", ex: "Read the second line on page five.", exTr: "Beşinci sayfadaki ikinci satırı oku." },
      { p: "noun", tr: "(telefon) hat", d: "İki telefon arasındaki bağlantı; konuşmanın yapıldığı hat.", ex: "Please hold the line while I find the doctor.", exTr: "Ben doktoru bulurken lütfen hatta kalın." }
    ],
    note: "Bekleme sırası için İngiliz İngilizcesi 'queue', Amerikan İngilizcesi 'line' kullanır."
  },
  "market": {
    senses: [
      { p: "noun", tr: "pazar", d: "İnsanların açık havada ya da bir binada mal alıp sattığı yer.", ex: "We buy fresh vegetables at the market every Saturday.", exTr: "Her cumartesi pazardan taze sebze alırız." },
      { p: "noun", tr: "piyasa", d: "Belli bir mal ya da hizmetin alınıp satıldığı ekonomik ortam.", ex: "The housing market is very slow this year.", exTr: "Konut piyasası bu yıl çok durgun." },
      { p: "verb", tr: "pazarlamak", d: "Bir ürünü tanıtıp satmak için reklam ve planlama yapmak.", ex: "The company markets its products to young people.", exTr: "Şirket ürünlerini gençlere pazarlıyor." }
    ]
  },
  "model": {
    senses: [
      { p: "noun", tr: "maket", d: "Bir şeyin genellikle daha küçük ölçekte yapılmış kopyası.", ex: "My son built a model of a plane.", exTr: "Oğlum bir uçak maketi yaptı." },
      { p: "noun", tr: "manken, model", d: "Giysileri tanıtmak ya da fotoğraf çektirmek için poz veren kişi.", ex: "She works as a fashion model in Milan.", exTr: "Milano'da manken olarak çalışıyor." },
      { p: "noun", tr: "(ürün) model, tip", d: "Bir ürünün belli bir tasarıma ya da yıla ait türü.", ex: "This phone is the latest model.", exTr: "Bu telefon en son model." }
    ]
  },
  "negative": {
    senses: [
      { p: "adjective", tr: "olumsuz", d: "Kötü, karamsar ya da karşı çıkan bir tutum veya etki taşıyan.", ex: "Try not to be so negative about the future.", exTr: "Gelecek hakkında bu kadar olumsuz olmamaya çalış." },
      { p: "adjective", tr: "(test) negatif", d: "Tıbbi bir testte aranan hastalığın ya da maddenin bulunmadığını gösteren.", ex: "Good news: your blood test was negative.", exTr: "İyi haber: kan testiniz negatif çıktı." }
    ],
    note: "Tıbbi testte 'negative' genelde iyi haberdir; 'positive' ise aranan şeyin bulunduğunu gösterir."
  },
  "notebook": {
    senses: [
      { p: "noun", tr: "defter", d: "Not almak için kullanılan, sayfaları ciltli küçük kitap.", ex: "Write the new words in your notebook.", exTr: "Yeni kelimeleri defterine yaz." },
      { p: "noun", tr: "dizüstü bilgisayar", d: "Küçük ve taşınabilir bilgisayar; 'laptop' ile aynı anlamdadır.", ex: "This notebook has a fast processor and a large screen.", exTr: "Bu dizüstü bilgisayarın hızlı bir işlemcisi ve büyük bir ekranı var." }
    ]
  },
  "off": {
    senses: [
      { p: "adverb", tr: "(cihaz) kapalı", d: "Bir cihaz, ışık ya da makine için çalışmayan, kapatılmış.", ex: "Turn the lights off when you leave the room.", exTr: "Odadan çıkarken ışıkları kapat." },
      { p: "adverb", tr: "izinli", d: "İşten uzakta; izinli ya da tatilde.", ex: "I'm taking two days off next week.", exTr: "Gelecek hafta iki gün izin alıyorum." },
      { p: "adverb", tr: "indirimli", d: "Fiyattan belli bir miktarın düşüldüğünü anlatır.", ex: "All winter coats are 30 percent off today.", exTr: "Bugün tüm kışlık montlarda yüzde 30 indirim var." },
      { p: "preposition", tr: "açıklarında, -den uzakta", d: "Bir yerden ayrı ya da biraz uzakta; özellikle kıyının açığında.", ex: "There is a small island off the coast.", exTr: "Kıyının açıklarında küçük bir ada var." }
    ],
    note: "Yiyecek için 'off' bozulmuş demektir: This milk is off (Bu süt bozulmuş)."
  },
  "on": {
    senses: [
      { p: "preposition", tr: "üzerinde", d: "Bir yüzeye değerek ya da dayanarak onun üstünde.", ex: "Your glasses are on the kitchen table.", exTr: "Gözlüğün mutfak masasının üzerinde." },
      { p: "adverb", tr: "(cihaz) açık, çalışıyor", d: "Bir cihaz, ışık ya da makine için açık, çalışır durumda.", ex: "Don't touch the iron while it's on.", exTr: "Ütü açıkken ona dokunma." },
      { p: "preposition", tr: "(gün, tarih) -de, -da", d: "Haftanın günleriyle ve tarihlerle zaman bildirmek için kullanılır.", ex: "My appointment is on Monday morning.", exTr: "Randevum pazartesi sabahı." },
      { p: "preposition", tr: "hakkında, üzerine", d: "Bir kitabın, dersin ya da konuşmanın konusunu belirtir.", ex: "She gave a talk on knee injuries in athletes.", exTr: "Sporcularda diz yaralanmaları üzerine bir konuşma yaptı." }
    ],
    note: "Saat için 'at', gün ve tarih için 'on', ay ve yıl için 'in' kullanılır: at five, on Monday, in May."
  },
  "once": {
    senses: [
      { p: "adverb", tr: "bir kez", d: "Bir şeyin yalnızca bir defa olduğunu ya da yapıldığını anlatır.", ex: "Take this tablet once a day after a meal.", exTr: "Bu tableti günde bir kez yemekten sonra alın." },
      { p: "adverb", tr: "bir zamanlar, eskiden", d: "Geçmişteki bir dönemde; artık öyle olmayan bir durumu anlatır.", ex: "This building was once a school.", exTr: "Bu bina bir zamanlar okuldu." },
      { p: "conjunction", tr: "-ir -mez, -dikten sonra", d: "Bir şey olur olmaz ya da olduktan hemen sonra anlamına gelir.", ex: "Once you finish your homework, you can play.", exTr: "Ödevini bitirir bitirmez oynayabilirsin." }
    ],
    note: "'At once' bir kez değil, hemen, derhal demektir."
  },
  "opposite": {
    senses: [
      { p: "preposition", tr: "karşısında", d: "Bir şeyin tam karşı tarafında, ona bakacak biçimde.", ex: "The bank is opposite the train station.", exTr: "Banka tren istasyonunun karşısında." },
      { p: "adjective", tr: "zıt, ters", d: "Tamamen farklı ya da karşıt olan; ters yönde olan.", ex: "They walked off in opposite directions.", exTr: "Zıt yönlere doğru yürüyüp gittiler." }
    ]
  },
  "out": {
    senses: [
      { p: "adverb", tr: "dışarıda, dışarı", d: "Bir yerin içinden dışarıya; evde ya da işte olmayan.", ex: "My mother is out at the moment; can I take a message?", exTr: "Annem şu an dışarıda; mesaj bırakmak ister misiniz?" },
      { p: "adverb", tr: "sönmüş", d: "Ateş ya da ışık için artık yanmayan.", ex: "The fire was out by the time we arrived.", exTr: "Biz vardığımızda yangın sönmüştü." },
      { p: "adverb", tr: "çıkmış, yayımlanmış", d: "Kitap, film ya da ürün için satışa veya gösterime girmiş.", ex: "Her new book is out next month.", exTr: "Yeni kitabı gelecek ay çıkıyor." }
    ]
  },
  "over": {
    senses: [
      { p: "preposition", tr: "üzerinde, üstünden", d: "Bir şeyin yukarısında ya da üstünden geçerek.", ex: "A plane flew low over our house.", exTr: "Bir uçak evimizin üzerinden alçaktan uçtu." },
      { p: "preposition", tr: "-den fazla", d: "Belli bir sayı, miktar ya da yaştan daha fazla.", ex: "Over fifty people came to the party.", exTr: "Partiye elliden fazla kişi geldi." },
      { p: "preposition", tr: "boyunca, sırasında", d: "Belli bir zaman dilimi içinde, o süre boyunca.", ex: "I'll read your report over the weekend.", exTr: "Raporunu hafta sonu okuyacağım." }
    ],
    note: "'Be over' bitmek demektir: The meeting is over (Toplantı bitti)."
  },
  "past": {
    senses: [
      { p: "noun", tr: "geçmiş", d: "Şimdiden önceki zaman ve o zamanda olan olaylar.", ex: "In the past, people wrote letters instead of emails.", exTr: "Geçmişte insanlar e-posta yerine mektup yazardı." },
      { p: "preposition", tr: "(saat) geçe", d: "Saat söylerken belirtilen saatten sonraki dakikaları anlatır.", ex: "The film starts at half past seven.", exTr: "Film yedi buçukta başlıyor." },
      { p: "preposition", tr: "önünden, yanından (geçerek)", d: "Bir şeyin ya da kişinin yanından geçip ilerisine doğru.", ex: "She walked past me without saying hello.", exTr: "Merhaba demeden yanımdan geçip gitti." }
    ]
  },
  "picture": {
    senses: [
      { p: "noun", tr: "resim, fotoğraf", d: "Çizilmiş, boyanmış ya da fotoğrafla çekilmiş görüntü.", ex: "Can I take a picture of you two?", exTr: "İkinizin bir fotoğrafını çekebilir miyim?" },
      { p: "verb", tr: "hayal etmek, gözünde canlandırmak", d: "Bir şeyi ya da kişiyi zihninde canlandırmak.", ex: "I can't picture my dad with long hair.", exTr: "Babamı uzun saçlı hayal edemiyorum." },
      { p: "noun", tr: "durum, tablo", d: "Bir durumun genel görünümü; 'the big picture' işin bütünü demektir.", ex: "The doctor gave us a clear picture of the treatment.", exTr: "Doktor tedavi hakkında bize net bir tablo çizdi." }
    ]
  },
  "positive": {
    senses: [
      { p: "adjective", tr: "olumlu", d: "İyimser; iyi yanları gören ya da iyi sonuç veren.", ex: "She has a very positive attitude to life.", exTr: "Hayata karşı çok olumlu bir tavrı var." },
      { p: "adjective", tr: "kesinlikle emin", d: "Bir şeyden kesinlikle emin, hiç şüphesi olmayan.", ex: "I'm positive that I locked the door.", exTr: "Kapıyı kilitlediğimden kesinlikle eminim." },
      { p: "adjective", tr: "(test) pozitif", d: "Tıbbi bir testte aranan hastalığın ya da maddenin bulunduğunu gösteren.", ex: "My flu test came back positive.", exTr: "Grip testim pozitif çıktı." }
    ]
  },
  "practice": {
    senses: [
      { p: "noun", tr: "pratik, alıştırma", d: "Bir beceriyi geliştirmek için düzenli olarak tekrar yapma.", ex: "Speaking English well takes a lot of practice.", exTr: "İngilizceyi iyi konuşmak çok pratik gerektirir." },
      { p: "noun", tr: "muayenehane, (mesleki) pratik", d: "Doktorun, diş hekiminin ya da avukatın çalıştığı işyeri veya mesleki faaliyeti.", ex: "She opened a private practice in the city centre.", exTr: "Şehir merkezinde özel muayenehane açtı." },
      { p: "noun", tr: "uygulama", d: "Bir fikrin ya da yöntemin gerçek hayatta uygulanması; 'in practice' uygulamada demektir.", ex: "The plan sounds good, but in practice it's difficult.", exTr: "Plan kulağa iyi geliyor ama uygulamada zor." }
    ],
    note: "İngiliz İngilizcesinde isim 'practice', fiil 'practise' yazılır; Amerikan İngilizcesinde ikisi de 'practice' olarak yazılır."
  },
  "question": {
    senses: [
      { p: "noun", tr: "soru", d: "Bir bilgiyi öğrenmek için birine yöneltilen cümle.", ex: "Do you have any questions about the medicine?", exTr: "İlaç hakkında sorunuz var mı?" },
      { p: "verb", tr: "sorguya çekmek", d: "Birine, özellikle polis olarak, bir olay hakkında resmî biçimde sorular sormak.", ex: "The police questioned the driver for two hours.", exTr: "Polis sürücüyü iki saat sorguladı." },
      { p: "verb", tr: "şüphe etmek, sorgulamak", d: "Bir şeyin doğruluğundan ya da gerekliliğinden şüphe etmek.", ex: "Nobody questioned the doctor's decision at the time.", exTr: "O zaman kimse doktorun kararını sorgulamadı." }
    ],
    note: "'Out of the question' imkânsız, söz konusu bile değil demektir."
  },
  "report": {
    senses: [
      { p: "noun", tr: "rapor", d: "Bir konu hakkında inceleme sonucunda hazırlanan yazılı açıklama.", ex: "The doctor wrote a short report on the patient's progress.", exTr: "Doktor, hastanın gidişatı hakkında kısa bir rapor yazdı." },
      { p: "noun", tr: "haber", d: "Bir olayı gazetede, radyoda ya da televizyonda anlatan haber yazısı veya yayını.", ex: "According to news reports, the road is closed.", exTr: "Haberlere göre yol kapalı." },
      { p: "verb", tr: "bildirmek, ihbar etmek", d: "Bir olayı, suçu ya da sorunu yetkililere resmî olarak haber vermek.", ex: "You should report the theft to the police.", exTr: "Hırsızlığı polise bildirmelisin." }
    ],
    note: "Türkçedeki hastalık raporu için İngilizcede genellikle 'sick note' ya da 'medical certificate' denir."
  },
  "return": {
    senses: [
      { p: "verb", tr: "dönmek", d: "Bir yere ya da bir duruma geri gelmek veya gitmek.", ex: "She returned home after a week in hospital.", exTr: "Hastanede bir hafta kaldıktan sonra eve döndü." },
      { p: "verb", tr: "iade etmek, geri vermek", d: "Alınan bir şeyi sahibine ya da yerine geri vermek.", ex: "Please return the books to the library by Friday.", exTr: "Lütfen kitapları cumaya kadar kütüphaneye iade edin." },
      { p: "noun", tr: "gidiş-dönüş (bilet)", d: "İngiliz İngilizcesinde gidiş-dönüş bileti; Amerikan İngilizcesinde 'round trip' denir.", ex: "A return to Manchester costs forty pounds.", exTr: "Manchester'a gidiş-dönüş bileti kırk sterlin." }
    ],
    note: "'Return' zaten geri anlamı içerir; 'return back' demek yanlıştır."
  },
  "rule": {
    senses: [
      { p: "noun", tr: "kural", d: "Neyin yapılıp neyin yapılamayacağını belirleyen talimat ya da ilke.", ex: "You can't use your phone in class; it's a school rule.", exTr: "Sınıfta telefon kullanamazsın; bu bir okul kuralı." },
      { p: "verb", tr: "yönetmek, hüküm sürmek", d: "Bir ülkeyi ya da halkı yönetmek, üzerinde egemenlik kurmak.", ex: "The king ruled the country for forty years.", exTr: "Kral ülkeyi kırk yıl yönetti." },
      { p: "verb", tr: "(mahkeme) karar vermek", d: "Mahkemenin ya da yetkili bir kurulun resmî olarak karar vermesi.", ex: "The court ruled that the company must pay.", exTr: "Mahkeme, şirketin ödeme yapması gerektiğine karar verdi." }
    ],
    note: "'Rule out' bir olasılığı dışlamak demektir; tıpta bir tanıyı ekarte etmek için kullanılır."
  },
  "section": {
    senses: [
      { p: "noun", tr: "bölüm, kısım", d: "Bir şeyin bölündüğü parçalardan her biri.", ex: "Read the first section of the report carefully.", exTr: "Raporun ilk bölümünü dikkatle oku." },
      { p: "noun", tr: "(doku) kesit", d: "Anatomi ve histolojide bir doku ya da organdan kesilerek elde edilen ince dilim.", ex: "We looked at a section of liver under the microscope.", exTr: "Mikroskopta bir karaciğer kesitine baktık." },
      { p: "noun", tr: "sezaryen", d: "Bebeğin karın ve rahim duvarına yapılan cerrahi kesiyle doğurtulması; 'Caesarean section' ya da 'C-section'.", ex: "The baby was delivered by Caesarean section.", exTr: "Bebek sezaryenle doğurtuldu." }
    ]
  },
  "show": {
    senses: [
      { p: "verb", tr: "göstermek", d: "Bir şeyi birinin görmesini ya da anlamasını sağlamak.", ex: "Can you show me the way to the station?", exTr: "Bana istasyonun yolunu gösterebilir misin?" },
      { p: "noun", tr: "program, gösteri", d: "Televizyonda, radyoda ya da sahnede izleyiciye sunulan eğlence programı.", ex: "My favourite TV show starts at nine.", exTr: "En sevdiğim televizyon programı dokuzda başlıyor." },
      { p: "noun", tr: "fuar, sergi", d: "Ürünlerin, hayvanların ya da eserlerin halka sergilendiği etkinlik.", ex: "We saw some amazing cars at the motor show.", exTr: "Otomobil fuarında harika arabalar gördük." }
    ]
  },
  "sorry": {
    senses: [
      { p: "exclamation", tr: "özür dilerim, pardon", d: "Bir hata ya da rahatsızlık için özür dilemek amacıyla kullanılır.", ex: "Sorry, I didn't mean to step on your foot.", exTr: "Özür dilerim, ayağına basmak istemedim." },
      { p: "adjective", tr: "üzgün", d: "Birinin başına gelen kötü bir şey için üzüntü duyan.", ex: "I'm so sorry to hear about your father.", exTr: "Babanızın haberini aldığıma çok üzüldüm." },
      { p: "exclamation", tr: "Efendim?", d: "Söyleneni duymadığında tekrar edilmesini istemek için soru tonuyla söylenir.", ex: "Sorry? Could you say that again, please?", exTr: "Efendim? Bir daha söyler misiniz, lütfen?" }
    ]
  },
  "statement": {
    senses: [
      { p: "noun", tr: "açıklama, beyan", d: "Resmî olarak yapılan yazılı ya da sözlü duyuru.", ex: "The hospital made a statement about the new rules.", exTr: "Hastane yeni kurallarla ilgili bir açıklama yaptı." },
      { p: "noun", tr: "(banka) hesap özeti, ekstre", d: "Bankanın hesaptaki para hareketlerini gösteren belgesi.", ex: "Check your bank statement at the end of each month.", exTr: "Her ayın sonunda banka hesap özetini kontrol et." },
      { p: "noun", tr: "(polis) ifade", d: "Bir olay hakkında polise verilen resmî anlatım.", ex: "The witness gave a statement to the police.", exTr: "Tanık polise ifade verdi." }
    ]
  },
  "stop": {
    senses: [
      { p: "verb", tr: "durmak, durdurmak", d: "Hareket etmeyi ya da bir şeyi yapmayı kesmek.", ex: "The bus stopped in front of the school.", exTr: "Otobüs okulun önünde durdu." },
      { p: "verb", tr: "bırakmak (alışkanlık)", d: "Bir alışkanlığı ya da sürekli yapılan bir şeyi tamamen bırakmak.", ex: "My uncle stopped smoking ten years ago.", exTr: "Amcam on yıl önce sigarayı bıraktı." },
      { p: "noun", tr: "durak", d: "Otobüs ya da trenin yolcu almak için durduğu yer.", ex: "Get off the bus at the next stop.", exTr: "Bir sonraki durakta otobüsten in." }
    ],
    note: "'Stop smoking' sigarayı bırakmak, 'stop to smoke' ise sigara içmek için durmak demektir."
  },
  "study": {
    senses: [
      { p: "verb", tr: "ders çalışmak, okumak", d: "Bir konuyu öğrenmek için çalışmak ya da üniversitede bir bölümde okumak.", ex: "She is studying medicine at Ankara University.", exTr: "Ankara Üniversitesi'nde tıp okuyor." },
      { p: "noun", tr: "araştırma, çalışma", d: "Bir konuyu ayrıntılı olarak inceleyen bilimsel araştırma.", ex: "A new study shows that walking lowers blood pressure.", exTr: "Yeni bir araştırma, yürümenin kan basıncını düşürdüğünü gösteriyor." },
      { p: "noun", tr: "çalışma odası", d: "Evde okumak, yazmak ya da çalışmak için kullanılan oda.", ex: "My father reads in his study every evening.", exTr: "Babam her akşam çalışma odasında okur." }
    ]
  },
  "test": {
    senses: [
      { p: "noun", tr: "sınav", d: "Bilgiyi ya da beceriyi ölçmek için yapılan, genellikle kısa sınav.", ex: "We have a maths test on Friday.", exTr: "Cuma günü matematik sınavımız var." },
      { p: "noun", tr: "(tıbbi) tahlil, test", d: "Vücutta bir hastalığın ya da maddenin olup olmadığını anlamak için yapılan inceleme.", ex: "The doctor wants me to have a blood test.", exTr: "Doktor kan tahlili yaptırmamı istiyor." },
      { p: "verb", tr: "denemek, sınamak", d: "Bir şeyin iyi çalışıp çalışmadığını görmek için onu denemek.", ex: "They are testing a new vaccine on volunteers.", exTr: "Yeni bir aşıyı gönüllüler üzerinde deniyorlar." }
    ]
  },
  "text": {
    senses: [
      { p: "noun", tr: "metin", d: "Bir kitapta, belgede ya da sayfada yer alan yazılı sözcükler.", ex: "Read the text and answer the questions below.", exTr: "Metni okuyun ve aşağıdaki soruları cevaplayın." },
      { p: "verb", tr: "mesaj atmak", d: "Cep telefonuyla yazılı kısa mesaj göndermek.", ex: "I'll text you when I get to the hospital.", exTr: "Hastaneye varınca sana mesaj atarım." }
    ]
  },
  "through": {
    senses: [
      { p: "preposition", tr: "içinden, arasından", d: "Bir şeyin bir ucundan girip öbür ucundan çıkarak.", ex: "The train goes through a long tunnel.", exTr: "Tren uzun bir tünelden geçiyor." },
      { p: "preposition", tr: "aracılığıyla, sayesinde", d: "Bir şeyin ya da kişinin yardımıyla, onun aracılığıyla.", ex: "I found this job through a friend.", exTr: "Bu işi bir arkadaşım aracılığıyla buldum." },
      { p: "preposition", tr: "(dahil) -e kadar", d: "Amerikan İngilizcesinde bir aralığın son gününü de içine alarak.", ex: "The clinic is open Monday through Friday.", exTr: "Klinik pazartesiden cumaya kadar açık." }
    ],
    note: "İngiliz İngilizcesinde 'Monday to Friday' denir; Amerikan kullanımındaki 'through' son günün de dahil olduğunu açıkça belirtir."
  },
  "time": {
    senses: [
      { p: "noun", tr: "zaman, vakit", d: "Saniye, dakika, gün ve yıllarla ölçülen süre.", ex: "I don't have much time this morning.", exTr: "Bu sabah pek vaktim yok." },
      { p: "noun", tr: "saat", d: "Saatin gösterdiği belli bir an; 'What time is it?' saat kaç demektir.", ex: "What time does the pharmacy close?", exTr: "Eczane saat kaçta kapanıyor?" },
      { p: "noun", tr: "kez, defa", d: "Bir şeyin olduğu ya da yapıldığı her bir durum.", ex: "I've been to Paris three times.", exTr: "Paris'e üç kez gittim." }
    ],
    note: "'Times' çarpma işleminde çarpı demektir: Two times three is six. 'Have a good time' iyi eğlenmek demektir."
  },
  "title": {
    senses: [
      { p: "noun", tr: "başlık, ad", d: "Bir kitabın, filmin, şarkının ya da yazının adı.", ex: "What's the title of the book you're reading?", exTr: "Okuduğun kitabın adı ne?" },
      { p: "noun", tr: "unvan", d: "Bir kişinin adından önce gelen, mesleğini ya da konumunu gösteren sözcük.", ex: "Please write your title, for example Mr, Mrs or Dr.", exTr: "Lütfen unvanınızı yazın; örneğin Bay, Bayan ya da Dr." },
      { p: "noun", tr: "şampiyonluk", d: "Bir spor yarışmasında kazanılan birincilik unvanı.", ex: "The team won the title for the third year in a row.", exTr: "Takım üst üste üçüncü kez şampiyon oldu." }
    ]
  },
  "turn": {
    senses: [
      { p: "verb", tr: "dönmek, döndürmek", d: "Yönünü değiştirmek ya da bir şeyi kendi ekseni etrafında hareket ettirmek.", ex: "Turn left at the end of the street.", exTr: "Sokağın sonunda sola dön." },
      { p: "noun", tr: "sıra", d: "Bir şeyi yapma hakkının birkaç kişi arasında sırayla gelmesi.", ex: "Please wait, it's not your turn yet.", exTr: "Lütfen bekle, henüz senin sıran değil." },
      { p: "verb", tr: "olmak, hâline gelmek", d: "Başka bir duruma, renge ya da yaşa geçmek.", ex: "The leaves turn red and yellow in autumn.", exTr: "Sonbaharda yapraklar kırmızıya ve sarıya döner." }
    ]
  },
  "warm": {
    senses: [
      { p: "adjective", tr: "ılık, sıcak", d: "Hoş bir şekilde sıcak; ne soğuk ne de çok sıcak.", ex: "Wash your hands with warm water and soap.", exTr: "Ellerini ılık su ve sabunla yıka." },
      { p: "adjective", tr: "samimi, sıcakkanlı", d: "Dostça ve sevgi dolu; insanı rahat hissettiren.", ex: "The family gave us a very warm welcome.", exTr: "Aile bizi çok sıcak karşıladı." },
      { p: "verb", tr: "ısıtmak", d: "Bir şeyin sıcaklığını biraz artırmak ya da ısınmak.", ex: "I'll warm the soup for dinner.", exTr: "Akşam yemeği için çorbayı ısıtacağım." }
    ]
  },
  "water": {
    senses: [
      { p: "noun", tr: "su", d: "Renksiz, kokusuz, içilen ve yaşam için gerekli sıvı.", ex: "Can I have a glass of water, please?", exTr: "Bir bardak su alabilir miyim, lütfen?" },
      { p: "verb", tr: "sulamak", d: "Bitkilere ya da toprağa su vermek.", ex: "Don't forget to water the plants while I'm away.", exTr: "Ben yokken bitkileri sulamayı unutma." },
      { p: "verb", tr: "(göz) yaşarmak, (ağız) sulanmak", d: "Gözlerden yaş ya da ağızdan tükürük gelmek.", ex: "Onions always make my eyes water.", exTr: "Soğan her zaman gözlerimi yaşartır." }
    ]
  },
  "work": {
    senses: [
      { p: "verb", tr: "çalışmak", d: "Para kazanmak için bir işte görev yapmak.", ex: "My sister works as a nurse in a big hospital.", exTr: "Kız kardeşim büyük bir hastanede hemşire olarak çalışıyor." },
      { p: "verb", tr: "işe yaramak, etki etmek", d: "Bir makinenin, yöntemin ya da ilacın beklenen sonucu vermesi.", ex: "The new medicine is working well.", exTr: "Yeni ilaç iyi etki ediyor." },
      { p: "noun", tr: "eser", d: "Bir sanatçının ya da yazarın ortaya koyduğu kitap, tablo ya da müzik.", ex: "This museum has several works by Picasso.", exTr: "Bu müzede Picasso'nun birkaç eseri var." }
    ],
    note: "İş anlamındaki 'work' sayılamaz: 'a work' değil, 'a job' ya da 'some work' denir."
  },
  "wrong": {
    senses: [
      { p: "adjective", tr: "yanlış", d: "Doğru olmayan, gerçeğe ya da kurala uymayan; hatalı.", ex: "Sorry, I think you have the wrong number.", exTr: "Özür dilerim, sanırım yanlış numarayı aradınız." },
      { p: "adjective", tr: "sorunlu, ters giden", d: "Bir sorun ya da arıza olan; 'What's wrong?' ne oldu demektir.", ex: "Something is wrong with my car.", exTr: "Arabamda bir sorun var." },
      { p: "noun", tr: "(ahlaken) yanlış, kötülük", d: "Ahlaken kötü ya da haksız olan davranış.", ex: "Children must learn the difference between right and wrong.", exTr: "Çocuklar doğru ile yanlış arasındaki farkı öğrenmeli." }
    ]
  },
  "attention": {
    senses: [
      { p: "noun", tr: "dikkat", d: "Bir şeye bakma, onu dinleme ya da onu düşünme hâli.", ex: "Please pay attention to what the teacher says.", exTr: "Lütfen öğretmenin söylediklerine dikkat edin." },
      { p: "noun", tr: "(tıbbi) bakım, müdahale", d: "Bir kişinin ya da sorunun ihtiyaç duyduğu ilgi ve bakım.", ex: "The injured driver needed urgent medical attention.", exTr: "Yaralı sürücünün acil tıbbi müdahaleye ihtiyacı vardı." }
    ]
  },
  "available": {
    senses: [
      { p: "adjective", tr: "mevcut, bulunabilir", d: "Alınabilen, kullanılabilen ya da elde edilebilen.", ex: "This medicine is available without a prescription.", exTr: "Bu ilaç reçetesiz alınabiliyor." },
      { p: "adjective", tr: "(kişi) müsait", d: "Bir kişi için meşgul olmayan, görüşmeye ya da iş yapmaya uygun.", ex: "The doctor is not available until three o'clock.", exTr: "Doktor saat üçe kadar müsait değil." }
    ]
  },
  "average": {
    senses: [
      { p: "noun", tr: "ortalama", d: "Sayıların toplamının, sayı adedine bölünmesiyle bulunan değer.", ex: "The average of 2, 4 and 6 is 4.", exTr: "2, 4 ve 6'nın ortalaması 4'tür." },
      { p: "adjective", tr: "vasat, sıradan", d: "Ne iyi ne kötü; olağan ya da sıradan olan.", ex: "The food was only average, but the service was great.", exTr: "Yemekler vasattı ama hizmet harikaydı." },
      { p: "verb", tr: "ortalama ... olmak", d: "Ortalama olarak belli bir miktara ulaşmak ya da o miktarda olmak.", ex: "We average about forty patients a day.", exTr: "Günde ortalama kırk kadar hasta bakıyoruz." }
    ]
  },
  "bat": {
    senses: [
      { p: "noun", tr: "yarasa", d: "Geceleri uçan, ses yansımasıyla yön bulan küçük memeli hayvan.", ex: "Bats sleep during the day and fly at night.", exTr: "Yarasalar gündüz uyur, gece uçar." },
      { p: "noun", tr: "(beyzbol, kriket) sopa", d: "Beyzbol ve kriket gibi oyunlarda topa vurmak için kullanılan sopa.", ex: "He hit the ball hard with his bat.", exTr: "Topa sopasıyla sertçe vurdu." }
    ]
  },
  "benefit": {
    senses: [
      { p: "noun", tr: "fayda, yarar", d: "Bir şeyin sağladığı iyi sonuç ya da avantaj.", ex: "Regular exercise has many health benefits.", exTr: "Düzenli egzersizin sağlığa pek çok faydası var." },
      { p: "noun", tr: "(sosyal) yardım, ödenek", d: "Devletin işsiz, hasta ya da yoksul kişilere düzenli verdiği para yardımı.", ex: "She lost her job and is now on benefits.", exTr: "İşini kaybetti ve şimdi devlet yardımı alıyor." }
    ]
  },
  "number": {
    senses: [
      { p: "noun", tr: "sayı", d: "Miktar belirten ve sayarken kullanılan matematiksel değer.", ex: "Choose a number between one and ten.", exTr: "Bir ile on arasında bir sayı seç." },
      { p: "noun", tr: "numara", d: "Telefon, ev ya da oda gibi şeyleri tanımlamak için verilen rakam dizisi.", ex: "What is the number of your hotel room?", exTr: "Otel odanızın numarası kaç?" },
      { p: "noun", tr: "birçok (a number of)", d: "'A number of' kalıbı birkaç ya da birçok anlamına gelir.", ex: "A number of patients complained about the noise.", exTr: "Birçok hasta gürültüden şikâyet etti." }
    ],
    note: "'The number of' ise sayısı demektir ve tekil fiil alır: The number of cases is rising."
  },
  "end": {
    senses: [
      { p: "noun", tr: "son", d: "Bir olayın, sürenin ya da öykünün bittiği an veya kısım.", ex: "We'll talk about it at the end of the lesson.", exTr: "Bunu dersin sonunda konuşacağız." },
      { p: "noun", tr: "uç", d: "Uzun bir şeyin en uzak noktası ya da kenarı.", ex: "Hold the other end of the rope.", exTr: "İpin öbür ucundan tut." },
      { p: "noun", tr: "amaç", d: "Ulaşılmak istenen hedef; 'a means to an end' bir amaca giden araç demektir.", ex: "For him, the job was just a means to an end.", exTr: "Onun için bu iş sadece amaca ulaşmanın bir aracıydı." }
    ]
  },
  "good": {
    senses: [
      { p: "adjective", tr: "iyi", d: "Kalitesi yüksek, hoşa giden ya da istenen nitelikte.", ex: "That was a really good film.", exTr: "Gerçekten iyi bir filmdi." },
      { p: "adjective", tr: "uslu", d: "Çocuklar için söz dinleyen, yaramazlık yapmayan.", ex: "Be good and stay with your grandma.", exTr: "Uslu dur ve ninenin yanında kal." },
      { p: "noun", tr: "iyilik, yarar", d: "Birinin yararına olan şey; 'for your own good' kendi iyiliğin için demektir.", ex: "I'm telling you this for your own good.", exTr: "Bunu senin iyiliğin için söylüyorum." }
    ],
    note: "Çoğul 'goods' mal, eşya demektir. 'Good' sıfattır; zarf olarak 'well' kullanılır: She sings well."
  },
  "brilliant": {
    senses: [
      { p: "adjective", tr: "çok zeki, çok yetenekli", d: "Zekâsı ya da yeteneği olağanüstü olan; işinde çok başarılı.", ex: "She is a brilliant doctor and her patients love her.", exTr: "Çok yetenekli bir doktor ve hastaları ona bayılıyor." },
      { p: "adjective", tr: "harika, süper", d: "Gündelik İngiliz İngilizcesinde bir şeyin çok iyi olduğunu söylemek için kullanılır.", ex: "We had a brilliant time at the concert last night.", exTr: "Dün akşam konserde harika vakit geçirdik." },
      { p: "adjective", tr: "(ışık, renk) parlak", d: "Işığı ya da rengi çok parlak ve canlı olan.", ex: "The room was full of brilliant sunshine in the morning.", exTr: "Sabah oda pırıl pırıl güneş ışığıyla doluydu." }
    ]
  },
  "brush": {
    senses: [
      { p: "noun", tr: "fırça", d: "Saç, diş, boya ya da temizlik için kullanılan kıllı araç.", ex: "She cleaned her shoes with an old brush and some soap.", exTr: "Ayakkabılarını eski bir fırça ve biraz sabunla temizledi." },
      { p: "verb", tr: "fırçalamak", d: "Dişleri, saçı ya da bir yüzeyi fırçayla temizlemek veya düzeltmek.", ex: "Brush your teeth twice a day, for two minutes each time.", exTr: "Dişlerini günde iki kez, her seferinde iki dakika fırçala." },
      { p: "verb", tr: "hafifçe değmek, sürtünmek", d: "Yanından geçerken bir şeye çok hafifçe dokunmak; genellikle 'brush against' kalıbıyla.", ex: "Her hand brushed against mine as she passed the salt.", exTr: "Tuzu uzatırken eli elime hafifçe değdi." }
    ]
  },
  "bug": {
    senses: [
      { p: "noun", tr: "böcek", d: "Gündelik dilde küçük böcek ya da benzeri ufak canlı.", ex: "There's a bug in my salad, so I'm sending it back.", exTr: "Salatamda böcek var, o yüzden geri gönderiyorum." },
      { p: "noun", tr: "(yazılımda) hata", d: "Bir bilgisayar programının yanlış çalışmasına yol açan hata.", ex: "The new update fixed a bug that made the app crash.", exTr: "Yeni güncelleme, uygulamanın çökmesine neden olan bir hatayı giderdi." },
      { p: "noun", tr: "mikrop, hafif enfeksiyon", d: "Gündelik dilde kısa süren hafif bir enfeksiyon ya da ona yol açan mikrop.", ex: "Half the office is off work with a stomach bug.", exTr: "Ofisin yarısı mide enfeksiyonu yüzünden işe gelemiyor." },
      { p: "noun", tr: "dinleme cihazı", d: "Konuşmaları gizlice dinlemek için bir yere yerleştirilen küçük mikrofon.", ex: "The police found a bug hidden under the desk.", exTr: "Polis masanın altına saklanmış bir dinleme cihazı buldu." }
    ]
  },
  "bulb": {
    senses: [
      { p: "noun", tr: "ampul", d: "Elektrikle ışık veren, camdan yapılmış lamba parçası.", ex: "Can you change the bulb in the bathroom? It's not working.", exTr: "Banyodaki ampulü değiştirebilir misin? Çalışmıyor." },
      { p: "noun", tr: "(bitki) soğan", d: "Lale gibi bitkilerin toprak altındaki yuvarlak, besin depolayan kısmı.", ex: "We planted tulip bulbs in the garden in October.", exTr: "Ekimde bahçeye lale soğanları diktik." }
    ],
    note: "Anatomide 'bulb' soğancık ya da bulbus demektir: 'olfactory bulb' koku soğancığı, 'hair bulb' kıl soğanıdır."
  },
  "cereal": {
    senses: [
      { p: "noun", tr: "kahvaltılık gevrek", d: "Sütle yenen, tahıldan yapılmış kuru kahvaltı yiyeceği.", ex: "I usually have cereal and a banana before work.", exTr: "İşten önce genellikle gevrek ve bir muz yerim." },
      { p: "noun", tr: "tahıl", d: "Buğday, arpa, mısır, pirinç gibi taneleri besin olarak kullanılan bitki.", ex: "Wheat and rice are the most important cereals in the world.", exTr: "Buğday ve pirinç dünyanın en önemli tahıllarıdır." }
    ],
    note: "'Cereal' ile 'serial' (dizi, seri) aynı okunur; yazarken karıştırmayın."
  },
  "circle": {
    senses: [
      { p: "noun", tr: "daire, çember", d: "Merkezden her noktası eşit uzaklıkta olan yuvarlak şekil.", ex: "The children sat in a circle around the teacher.", exTr: "Çocuklar öğretmenin etrafında halka şeklinde oturdu." },
      { p: "noun", tr: "(arkadaş, iş) çevre", d: "Ortak ilgisi ya da ilişkisi olan insanlardan oluşan grup.", ex: "She has a small circle of close friends.", exTr: "Küçük bir yakın arkadaş çevresi var." },
      { p: "verb", tr: "daire içine almak", d: "Bir kelimeyi ya da cevabı etrafına yuvarlak çizerek işaretlemek.", ex: "Read the questions and circle the correct answer.", exTr: "Soruları okuyun ve doğru cevabı daire içine alın." },
      { p: "verb", tr: "etrafında dönmek, tur atmak", d: "Bir şeyin çevresinde ya da üzerinde daire çizerek dolaşmak.", ex: "The plane circled the airport for twenty minutes before landing.", exTr: "Uçak inmeden önce yirmi dakika havalimanının üzerinde tur attı." }
    ]
  },
  "cleaner": {
    senses: [
      { p: "noun", tr: "temizlikçi", d: "Ev, ofis gibi yerleri temizleyerek para kazanan kişi.", ex: "A cleaner comes to our flat every Tuesday morning.", exTr: "Her salı sabahı dairemize bir temizlikçi geliyor." },
      { p: "noun", tr: "temizlik maddesi", d: "Yüzeyleri temizlemek için kullanılan sıvı ya da toz kimyasal ürün.", ex: "Keep the kitchen cleaner away from small children.", exTr: "Mutfak temizlik ürününü küçük çocuklardan uzak tutun." },
      { p: "noun", tr: "kuru temizlemeci", d: "'The cleaner's' ya da 'the cleaners' biçiminde kuru temizleme dükkânı.", ex: "I need to take my suit to the cleaner's tomorrow.", exTr: "Yarın takımımı kuru temizlemeciye götürmem lazım." }
    ]
  },
  "clear": {
    senses: [
      { p: "adjective", tr: "anlaşılır, açık", d: "Kolayca anlaşılan, kafa karıştırmayan, ne demek istediği belli olan.", ex: "The surgeon gave us a clear explanation of the operation.", exTr: "Cerrah ameliyatı bize anlaşılır bir şekilde açıkladı." },
      { p: "adjective", tr: "berrak, saydam", d: "İçinden görülebilen; hava için bulutsuz ve açık.", ex: "The water was so clear that we could see the fish.", exTr: "Su o kadar berraktı ki balıkları görebiliyorduk." },
      { p: "verb", tr: "toplamak, boşaltmak", d: "Bir yerden eşyaları ya da engelleri kaldırıp orayı boşaltmak.", ex: "Can you help me clear the table after dinner?", exTr: "Yemekten sonra masayı toplamama yardım eder misin?" }
    ]
  },
  "coach": {
    senses: [
      { p: "noun", tr: "antrenör, koç", d: "Bir sporcuyu ya da takımı çalıştıran ve yönlendiren kişi.", ex: "The coach told the players to stay calm in the second half.", exTr: "Antrenör oyunculara ikinci yarıda sakin kalmalarını söyledi." },
      { p: "noun", tr: "şehirlerarası otobüs", d: "İngiliz İngilizcesinde uzun yolculuklar için kullanılan konforlu otobüs.", ex: "We took the coach from London to Oxford.", exTr: "Londra'dan Oxford'a otobüsle gittik." },
      { p: "verb", tr: "çalıştırmak, eğitmek", d: "Birini bir spor ya da beceri için eğitip hazırlamak.", ex: "She coaches the school basketball team after class.", exTr: "Derslerden sonra okulun basketbol takımını çalıştırıyor." },
      { p: "noun", tr: "(tren) vagon", d: "İngiliz İngilizcesinde trenin yolcu taşıyan vagonu.", ex: "Our seats are in coach C, near the front of the train.", exTr: "Koltuklarımız trenin ön tarafındaki C vagonunda." }
    ]
  },
  "code": {
    senses: [
      { p: "noun", tr: "şifre, kod", d: "Bir kapıyı ya da cihazı açmak için girilen sayı veya gizli işaret sistemi.", ex: "Enter the four-digit code to open the door.", exTr: "Kapıyı açmak için dört haneli şifreyi girin." },
      { p: "noun", tr: "(yazılım) kod", d: "Bir bilgisayar programını oluşturan komutların bütünü.", ex: "He writes code for a small software company.", exTr: "Küçük bir yazılım şirketi için kod yazıyor." },
      { p: "noun", tr: "kurallar, yönetmelik", d: "Bir grubun ya da kurumun uyması gereken kurallar bütünü.", ex: "The school has a strict dress code for students.", exTr: "Okulun öğrenciler için katı bir kıyafet kuralı var." }
    ]
  },
  "control": {
    senses: [
      { p: "noun", tr: "kontrol, hâkimiyet", d: "Bir şeyi ya da birini yönetme, istediği gibi yönlendirme gücü.", ex: "The driver lost control of the car on the icy road.", exTr: "Sürücü buzlu yolda arabanın kontrolünü kaybetti." },
      { p: "verb", tr: "hâkim olmak, zapt etmek", d: "Bir şeyi ya da duyguları dizginlemek, sınırlamak veya yönetmek.", ex: "Try to control your anger when you talk to him.", exTr: "Onunla konuşurken öfkene hâkim olmaya çalış." },
      { p: "noun", tr: "kontrol grubu", d: "Bilimsel çalışmada tedavi almayan, karşılaştırma için kullanılan grup ya da kişi.", ex: "Patients in the control group received a placebo.", exTr: "Kontrol grubundaki hastalara plasebo verildi." },
      { p: "noun", tr: "(cihaz) kumanda", d: "Bir makineyi çalıştırmaya yarayan düğme, tuş ya da kol; genelde çoğul kullanılır.", ex: "The pilot checked all the controls before takeoff.", exTr: "Pilot kalkıştan önce bütün kumandaları gözden geçirdi." }
    ],
    note: "Yanlış arkadaş: 'kontrol etmek' (gözden geçirmek) çoğunlukla 'check' demektir; 'control' ise hâkim olmak, yönetmek anlamındadır."
  },
  "cook": {
    senses: [
      { p: "verb", tr: "pişirmek, yemek yapmak", d: "Yiyecekleri ısıtarak ya da pişirerek yemek hazırlamak.", ex: "My father cooks dinner for us every Friday.", exTr: "Babam her cuma bize akşam yemeği yapar." },
      { p: "noun", tr: "aşçı", d: "Evde ya da profesyonel olarak yemek yapan kişi.", ex: "My grandmother is a wonderful cook.", exTr: "Büyükannem harika yemek yapar." }
    ],
    note: "Dikkat: 'cook' aşçı demektir; 'cooker' ise ocak ya da fırındır (UK). 'He is a good cooker' yanlıştır."
  },
  "copy": {
    senses: [
      { p: "noun", tr: "kopya, suret", d: "Bir şeyin aynısı olarak yapılmış ikinci örnek; fotokopi.", ex: "Please send me a copy of your passport.", exTr: "Lütfen bana pasaportunun bir kopyasını gönder." },
      { p: "noun", tr: "(kitap, gazete) nüsha, adet", d: "Aynı kitap, dergi ya da gazetenin basılmış tek bir tanesi.", ex: "The book sold a million copies in its first year.", exTr: "Kitap ilk yılında bir milyon adet sattı." },
      { p: "verb", tr: "taklit etmek, kopya çekmek", d: "Birinin yaptığını aynen yapmak ya da sınavda başkasının cevabını yazmak.", ex: "Little children often copy what their parents do.", exTr: "Küçük çocuklar çoğu zaman anne babalarının yaptıklarını taklit eder." }
    ]
  },
  "cycle": {
    senses: [
      { p: "noun", tr: "döngü, devir", d: "Belli bir sırayla tekrar tekrar yaşanan olaylar dizisi.", ex: "A normal menstrual cycle lasts about twenty-eight days.", exTr: "Normal bir adet döngüsü yaklaşık yirmi sekiz gün sürer." },
      { p: "verb", tr: "bisiklete binmek", d: "Bir yere bisikletle gitmek ya da bisiklet sürmek.", ex: "I cycle to work when the weather is nice.", exTr: "Hava güzel olduğunda işe bisikletle giderim." }
    ]
  },
  "deep": {
    senses: [
      { p: "adjective", tr: "derin", d: "Yüzeyden aşağıya ya da içeriye doğru uzaklığı fazla olan.", ex: "Be careful, the water is deep at this end of the pool.", exTr: "Dikkat et, havuzun bu tarafında su derin." },
      { p: "adjective", tr: "(ses) kalın, pes", d: "Sesi tok ve alçak perdeli olan.", ex: "He has a deep voice, so he sounds older than he is.", exTr: "Sesi kalın, bu yüzden olduğundan yaşlı gibi duruyor." },
      { p: "adjective", tr: "(renk) koyu", d: "Renk için yoğun, koyu ve canlı olan.", ex: "She wore a deep red dress to the party.", exTr: "Partiye koyu kırmızı bir elbise giydi." }
    ]
  },
  "deserted": {
    senses: [
      { p: "adjective", tr: "ıssız, bomboş", d: "İnsanların bulunmadığı, terk edilmiş gibi görünen (yer).", ex: "At midnight the streets were completely deserted.", exTr: "Gece yarısı sokaklar bomboştu." },
      { p: "verb", tr: "terk etti, yüzüstü bıraktı", d: "'Desert' fiilinin geçmiş hali; birini ya da görevini yüzüstü bırakmak.", ex: "Her husband deserted her when the children were small.", exTr: "Kocası, çocuklar küçükken onu terk etti." }
    ],
    note: "'Desert' (çöl) ile 'dessert' (tatlı) karıştırılır. Fiil olan 'desert' ise 'dessert' gibi ikinci heceden vurgulanır."
  },
  "device": {
    senses: [
      { p: "noun", tr: "cihaz, aygıt", d: "Belli bir iş için yapılmış küçük alet ya da elektronik araç.", ex: "Please turn off all electronic devices during the flight.", exTr: "Lütfen uçuş boyunca tüm elektronik cihazlarınızı kapatın." },
      { p: "noun", tr: "(edebiyat) anlatım tekniği", d: "Yazarın etki yaratmak için kullandığı söz sanatı ya da yöntem.", ex: "Repetition is a common device in poems and songs.", exTr: "Tekrar, şiir ve şarkılarda sık kullanılan bir anlatım tekniğidir." }
    ]
  },
  "direct": {
    senses: [
      { p: "adjective", tr: "doğrudan, aktarmasız", d: "Arada başka bir kişi, yer ya da durak olmadan gerçekleşen.", ex: "Is there a direct flight from Istanbul to Tokyo?", exTr: "İstanbul'dan Tokyo'ya aktarmasız uçuş var mı?" },
      { p: "adjective", tr: "açık sözlü, dolaysız", d: "Düşündüğünü lafı dolandırmadan, açıkça ve dürüstçe söyleyen.", ex: "She is very direct and always says what she thinks.", exTr: "Çok açık sözlüdür ve her zaman düşündüğünü söyler." },
      { p: "verb", tr: "(film, oyun) yönetmek", d: "Bir filmi, oyunu ya da bir işi yönlendirip yönetmek.", ex: "Who directed the film we watched last night?", exTr: "Dün akşam izlediğimiz filmi kim yönetti?" },
      { p: "verb", tr: "yol tarif etmek", d: "Birine bir yere nasıl gideceğini göstermek.", ex: "Could you direct me to the nearest hospital?", exTr: "Bana en yakın hastanenin yolunu tarif edebilir misiniz?" }
    ]
  },
  "double": {
    senses: [
      { p: "adjective", tr: "çift, iki kişilik", d: "İki parçadan oluşan ya da iki kişi için yapılmış.", ex: "We booked a double room with a view of the sea.", exTr: "Deniz manzaralı iki kişilik bir oda ayırttık." },
      { p: "determiner", tr: "iki katı", d: "Bir miktarın, fiyatın ya da sayının iki misli.", ex: "Taxis cost double the normal price after midnight.", exTr: "Gece yarısından sonra taksiler normal fiyatın iki katı." },
      { p: "verb", tr: "iki katına çıkmak", d: "Sayı ya da miktar olarak iki misli olmak veya iki misline çıkarmak.", ex: "The number of patients doubled over the last ten years.", exTr: "Hasta sayısı son on yılda iki katına çıktı." }
    ],
    note: "Otelde 'double room' tek büyük yataklı, 'twin room' ise iki ayrı yataklı iki kişilik odadır."
  },
  "drama": {
    senses: [
      { p: "noun", tr: "tiyatro, dram", d: "Sahnede ya da ekranda oynanmak için yazılmış eser ya da tiyatro sanatı.", ex: "My daughter takes drama classes every Saturday.", exTr: "Kızım her cumartesi tiyatro dersi alıyor." },
      { p: "noun", tr: "olay, gerginlik", d: "Heyecan, kavga ya da gerginlik yaratan olaylar; abartılı tepkiler.", ex: "There was a lot of drama at the office today.", exTr: "Bugün ofiste ortalık çok karıştı." }
    ]
  },
  "dream": {
    senses: [
      { p: "noun", tr: "rüya", d: "Uyurken zihinde görülen görüntü ve olaylar.", ex: "Last night I had a funny dream about my old school.", exTr: "Dün gece eski okulumla ilgili komik bir rüya gördüm." },
      { p: "noun", tr: "hayal", d: "Gerçekleşmesi çok istenen amaç ya da istek.", ex: "Her dream is to become a surgeon one day.", exTr: "Onun hayali bir gün cerrah olmak." },
      { p: "verb", tr: "hayal etmek, rüya görmek", d: "Bir şeyi çok istemek ya da uykuda rüya görmek; 'dream of/about' kalıbıyla.", ex: "He dreams of opening his own restaurant.", exTr: "Kendi restoranını açmanın hayalini kuruyor." }
    ],
    note: "'Rüya görmek' için 'see a dream' denmez; 'have a dream' ya da 'dream' kullanılır. Geçmiş hali 'dreamed' ya da 'dreamt' olur."
  },
  "drive": {
    senses: [
      { p: "verb", tr: "(araç) sürmek, arabayla götürmek", d: "Araba gibi bir aracı kullanmak ya da birini arabayla bir yere götürmek.", ex: "Can you drive me to the airport tomorrow morning?", exTr: "Yarın sabah beni havalimanına bırakabilir misin?" },
      { p: "noun", tr: "araba yolculuğu", d: "Arabayla yapılan kısa ya da uzun yolculuk.", ex: "It's a two-hour drive from here to the coast.", exTr: "Buradan sahile arabayla iki saat." },
      { p: "noun", tr: "dürtü, azim, hırs", d: "İnsanı bir şeyi yapmaya iten güçlü istek ya da enerji.", ex: "He has a lot of drive and works very hard.", exTr: "Çok hırslı ve çok çalışkan biri." },
      { p: "noun", tr: "(bilgisayar) sürücü, disk", d: "Bilgisayarda dosya ve verilerin saklandığı disk ya da depolama birimi.", ex: "Save a copy of the file on an external drive.", exTr: "Dosyanın bir kopyasını harici bir diske kaydet." }
    ],
    note: "Düzensiz fiil: drive, drove, driven. 'Drive someone crazy' birini çıldırtmak demektir."
  },
  "dry": {
    senses: [
      { p: "adjective", tr: "kuru", d: "İçinde ya da üzerinde su veya nem olmayan.", ex: "My skin gets very dry in the winter.", exTr: "Kışın cildim çok kuruyor." },
      { p: "verb", tr: "kurulamak, kurutmak", d: "Bir şeyin ıslaklığını havluyla, ısıyla ya da havayla gidermek.", ex: "Dry your hands with this clean towel.", exTr: "Ellerini bu temiz havluyla kurula." },
      { p: "adjective", tr: "(şarap) sek", d: "Şarap ya da içki için şekeri az, tatlı olmayan.", ex: "Would you like a glass of dry white wine?", exTr: "Bir kadeh sek beyaz şarap ister misiniz?" },
      { p: "adjective", tr: "(mizah) ince, ciddi yüzle yapılan", d: "Şakayı ciddi bir yüzle, belli etmeden yapan.", ex: "My uncle has a very dry sense of humour.", exTr: "Amcamın, ciddi bir yüzle espri yapan ince bir mizahı var." }
    ]
  },
  "empty": {
    senses: [
      { p: "adjective", tr: "boş", d: "İçinde hiçbir şey ya da kimse olmayan.", ex: "The fridge is empty, so we need to go shopping.", exTr: "Buzdolabı boş, o yüzden alışverişe gitmemiz lazım." },
      { p: "verb", tr: "boşaltmak", d: "Bir kabın ya da yerin içindekileri dışarı çıkarmak.", ex: "Could you empty the dishwasher before you go out?", exTr: "Çıkmadan önce bulaşık makinesini boşaltabilir misin?" },
      { p: "adjective", tr: "içi boş, anlamsız", d: "Gerçek bir değeri ya da anlamı olmayan.", ex: "Politicians often make empty promises before an election.", exTr: "Politikacılar seçimden önce sık sık boş vaatlerde bulunur." }
    ],
    note: "'On an empty stomach' aç karnına demektir: 'Take this tablet on an empty stomach.'"
  },
  "experience": {
    senses: [
      { p: "noun", tr: "deneyim, tecrübe", d: "Bir işi yaparak zamanla kazanılan bilgi ve beceri; sayılamaz.", ex: "We are looking for a nurse with at least two years' experience.", exTr: "En az iki yıllık deneyimi olan bir hemşire arıyoruz." },
      { p: "noun", tr: "yaşantı, başa gelen olay", d: "Kişinin yaşadığı ve onu etkileyen tek bir olay; sayılabilir.", ex: "Travelling alone in India was an amazing experience.", exTr: "Hindistan'da tek başıma seyahat etmek inanılmaz bir deneyimdi." },
      { p: "verb", tr: "yaşamak, geçirmek", d: "Bir durumu, duyguyu ya da belirtiyi yaşamak.", ex: "Some patients experience mild headaches after the treatment.", exTr: "Bazı hastalar tedaviden sonra hafif baş ağrısı yaşar." }
    ],
    note: "Birikim anlamında sayılamaz: 'an experience' değil 'experience' denir. Tek bir yaşantı ise sayılabilir: 'a great experience'."
  },
  "fight": {
    senses: [
      { p: "verb", tr: "dövüşmek, kavga etmek", d: "Birine vurarak ya da güç kullanarak saldırmak, boğuşmak.", ex: "Two boys were fighting in the playground after school.", exTr: "Okuldan sonra iki çocuk oyun alanında kavga ediyordu." },
      { p: "verb", tr: "tartışmak, ağız kavgası yapmak", d: "Biriyle yüksek sesle ve öfkeyle tartışmak.", ex: "My neighbours fight about money almost every night.", exTr: "Komşularım neredeyse her gece para yüzünden tartışıyor." },
      { p: "verb", tr: "mücadele etmek", d: "Bir şeyi engellemek ya da elde etmek için çok çaba göstermek.", ex: "The doctors are fighting to save his life.", exTr: "Doktorlar onun hayatını kurtarmak için mücadele ediyor." }
    ]
  },
  "finish": {
    senses: [
      { p: "verb", tr: "bitirmek", d: "Bir işi sonuna kadar yapıp tamamlamak.", ex: "I'll call you when I finish work tonight.", exTr: "Bu akşam işten çıkınca seni ararım." },
      { p: "noun", tr: "bitiş, son", d: "Bir yarışın ya da olayın son anı veya son bölümü.", ex: "It was a close race from start to finish.", exTr: "Başından sonuna kadar çekişmeli bir yarıştı." },
      { p: "noun", tr: "(yüzey) cila, son kat", d: "Mobilya ya da bir yüzeye verilen son görünüm, parlaklık veya kaplama.", ex: "The table has a shiny black finish.", exTr: "Masanın parlak siyah bir cilası var." }
    ],
    note: "'Finish' fiilinden sonra -ing gelir: 'I finished reading the book' doğrudur, 'finished to read' yanlıştır."
  },
  "following": {
    senses: [
      { p: "adjective", tr: "sonraki, ertesi", d: "Zaman olarak bir şeyin hemen ardından gelen.", ex: "We arrived on Friday and visited the museum the following morning.", exTr: "Cuma günü vardık ve ertesi sabah müzeyi gezdik." },
      { p: "adjective", tr: "aşağıdaki", d: "'The following' biçiminde, birazdan sayılacak ya da yazılacak olan.", ex: "Please answer the following questions in English.", exTr: "Lütfen aşağıdaki soruları İngilizce cevaplayın." },
      { p: "preposition", tr: "-den sonra, -in ardından", d: "Bir olaydan hemen sonra, çoğu kez onun sonucu olarak.", ex: "Following the operation, she stayed in hospital for a week.", exTr: "Ameliyattan sonra bir hafta hastanede kaldı." },
      { p: "noun", tr: "hayran kitlesi, takipçiler", d: "Bir kişiyi, grubu ya da fikri destekleyen insanlar.", ex: "The singer has a huge following on social media.", exTr: "Şarkıcının sosyal medyada çok büyük bir hayran kitlesi var." }
    ]
  },
  "frame": {
    senses: [
      { p: "noun", tr: "çerçeve", d: "Resim, kapı, pencere ya da gözlüğü çevreleyen ve tutan kenar.", ex: "I need new glasses because the frame is broken.", exTr: "Çerçevesi kırıldığı için yeni gözlüğe ihtiyacım var." },
      { p: "noun", tr: "vücut yapısı, beden", d: "İnsan vücudunun kemik yapısı ve büyüklüğü.", ex: "He has a small frame, but he is very strong.", exTr: "Ufak tefek yapılı ama çok güçlü." },
      { p: "verb", tr: "suçu üstüne yıkmak, tuzak kurmak", d: "Masum birini sahte kanıtlarla suçlu gösterecek şekilde tuzağa düşürmek.", ex: "He says he was framed for a crime he didn't commit.", exTr: "İşlemediği bir suç için kendisine tuzak kurulduğunu söylüyor." }
    ]
  },
  "further": {
    senses: [
      { p: "adverb", tr: "daha uzağa, daha ileride", d: "Mesafe olarak daha uzak bir noktaya ya da noktada.", ex: "The hotel is a bit further down this road.", exTr: "Otel bu yolun biraz daha ilerisinde." },
      { p: "adjective", tr: "ek, ilave, daha fazla", d: "Var olana ek olarak gelen, daha fazla olan.", ex: "For further information, please call our office.", exTr: "Daha fazla bilgi için lütfen ofisimizi arayın." }
    ],
    note: "Mesafe için 'further' ve 'farther' ikisi de kullanılır; 'ek, ilave' anlamında ise yalnız 'further' doğrudur."
  },
  "future": {
    senses: [
      { p: "noun", tr: "gelecek", d: "Şu andan sonra gelecek olan zaman.", ex: "Nobody knows what will happen in the future.", exTr: "Gelecekte ne olacağını kimse bilmez." },
      { p: "adjective", tr: "müstakbel, gelecekteki", d: "İleride belli bir konuma ya da duruma gelecek olan.", ex: "She met her future husband at university.", exTr: "Müstakbel kocasıyla üniversitede tanıştı." },
      { p: "noun", tr: "(dilbilgisi) gelecek zaman", d: "Dilbilgisinde gelecekte olacak eylemleri anlatan fiil zamanı.", ex: "In English, the future tense is often formed with 'will'.", exTr: "İngilizcede gelecek zaman çoğunlukla 'will' ile yapılır." }
    ],
    note: "'In the future' gelecekte demektir; İngiliz İngilizcesinde 'in future' ise bundan sonra, bir daha anlamında kullanılır."
  },
  "guy": {
    senses: [
      { p: "noun", tr: "adam, eleman", d: "Gündelik dilde bir erkek için kullanılan samimi söz.", ex: "He's a really nice guy, and you'll like him.", exTr: "Çok iyi biridir, onu seveceksin." },
      { p: "noun", tr: "(guys) arkadaşlar, millet", d: "Çoğul olarak, kadın erkek fark etmeksizin bir gruba seslenmek için kullanılır.", ex: "Hi guys, are you ready to start the meeting?", exTr: "Selam millet, toplantıya başlamaya hazır mısınız?" }
    ]
  },
  "half": {
    senses: [
      { p: "noun", tr: "yarı, yarım", d: "Bir bütünün eşit iki parçasından biri.", ex: "Half of the students in my class are from other countries.", exTr: "Sınıfımdaki öğrencilerin yarısı başka ülkelerden." },
      { p: "noun", tr: "(saat) buçuk", d: "'Half past' kalıbıyla saatin otuz geçtiğini anlatır.", ex: "The train leaves at half past seven.", exTr: "Tren yedi buçukta kalkıyor." },
      { p: "noun", tr: "(maç) devre", d: "Bir maçın eşit iki bölümünden biri.", ex: "Our team scored twice in the second half.", exTr: "Takımımız ikinci yarıda iki gol attı." }
    ]
  },
  "happily": {
    senses: [
      { p: "adverb", tr: "mutlu bir şekilde, neşeyle", d: "Mutlu, neşeli ve memnun bir halde.", ex: "The kids were singing happily in the back of the car.", exTr: "Çocuklar arabanın arkasında neşeyle şarkı söylüyordu." },
      { p: "adverb", tr: "neyse ki", d: "Bir olayın iyi sonuçlandığını belirtmek için cümle başında kullanılır.", ex: "Happily, nobody was hurt in the accident.", exTr: "Neyse ki kazada kimse yaralanmadı." },
      { p: "adverb", tr: "seve seve, memnuniyetle", d: "Bir şeyi hiç itiraz etmeden, isteyerek.", ex: "I'd happily help you move house this weekend.", exTr: "Bu hafta sonu taşınmana seve seve yardım ederim." }
    ]
  },
  "heat": {
    senses: [
      { p: "noun", tr: "sıcak, sıcaklık", d: "Sıcak olma durumu; özellikle sıcak hava.", ex: "I can't sleep in this heat without a fan.", exTr: "Bu sıcakta vantilatör olmadan uyuyamıyorum." },
      { p: "verb", tr: "ısıtmak", d: "Bir şeyi sıcak hale getirmek; sık sık 'heat up' kalıbıyla.", ex: "Heat the milk slowly, but don't let it boil.", exTr: "Sütü yavaşça ısıt ama kaynamasına izin verme." },
      { p: "noun", tr: "(yarışma) eleme turu", d: "Bir yarışta finale kalanları belirleyen ön tur.", ex: "She won her heat and qualified for the final.", exTr: "Eleme turunu kazandı ve finale kaldı." }
    ]
  },
  "hike": {
    senses: [
      { p: "noun", tr: "doğa yürüyüşü", d: "Kırda ya da dağda yapılan uzun yürüyüş.", ex: "We went on a ten-kilometre hike through the forest.", exTr: "Ormanda on kilometrelik bir yürüyüş yaptık." },
      { p: "noun", tr: "(fiyat) zam, ani artış", d: "Fiyat, vergi ya da ücretlerde büyük ve ani yükseliş.", ex: "The tenants are angry about another rent hike.", exTr: "Kiracılar yeni bir kira zammına kızgın." }
    ]
  },
  "hit": {
    senses: [
      { p: "verb", tr: "vurmak", d: "Eliyle ya da bir aletle bir şeye güçlü bir şekilde dokunmak.", ex: "She hit the ball so hard that it went over the fence.", exTr: "Topa o kadar sert vurdu ki çitin üzerinden uçtu." },
      { p: "verb", tr: "çarpmak", d: "Hareket eden bir şeyin başka bir şeye sertçe değmesi.", ex: "A car hit the tree outside our house last night.", exTr: "Dün gece evimizin önündeki ağaca bir araba çarptı." },
      { p: "noun", tr: "hit, çok tutulan şey", d: "Çok satan ya da çok beğenilen şarkı, film veya ürün.", ex: "Her new song was a big hit all over Europe.", exTr: "Yeni şarkısı bütün Avrupa'da büyük ses getirdi." },
      { p: "verb", tr: "(bir düzeye) ulaşmak", d: "Bir sayıya ya da düzeye ulaşmak.", ex: "Temperatures hit forty degrees in the city yesterday.", exTr: "Dün şehirde sıcaklık kırk dereceyi buldu." }
    ]
  },
  "home": {
    senses: [
      { p: "noun", tr: "ev, yuva", d: "Kişinin yaşadığı ve kendini ait hissettiği yer.", ex: "Their home is a small flat near the hospital.", exTr: "Evleri hastanenin yakınında küçük bir daire." },
      { p: "adverb", tr: "eve, evde", d: "Evine doğru ya da evinde; önünde 'to' kullanılmaz.", ex: "I usually get home at about six o'clock.", exTr: "Eve genellikle saat altı gibi gelirim." },
      { p: "noun", tr: "huzurevi, bakımevi", d: "Yaşlıların ya da bakıma muhtaç kişilerin kaldığı kurum; 'care home', 'nursing home'.", ex: "My grandfather lives in a care home near the sea.", exTr: "Dedem deniz kenarında bir huzurevinde kalıyor." },
      { p: "adjective", tr: "ev sahibi; yurt içi", d: "Kendi sahasıyla ya da kendi ülkesiyle ilgili.", ex: "The home team won the match three nil.", exTr: "Ev sahibi takım maçı üç sıfır kazandı." }
    ],
    note: "'Go home' doğrudur, 'go to home' yanlıştır. 'At home' evde demektir."
  },
  "honey": {
    senses: [
      { p: "noun", tr: "bal", d: "Arıların çiçek özünden yaptığı tatlı ve koyu sıvı.", ex: "I like a spoonful of honey in my tea.", exTr: "Çayıma bir kaşık bal koymayı severim." },
      { p: "noun", tr: "tatlım, canım", d: "Sevgiliye, eşe ya da çocuğa sevgiyle seslenirken kullanılır.", ex: "Honey, can you pick up the kids from school today?", exTr: "Canım, bugün çocukları okuldan alabilir misin?" }
    ]
  },
  "hurt": {
    senses: [
      { p: "verb", tr: "yaralamak, incitmek", d: "Birinin ya da kendi bedenine zarar verip acı vermek.", ex: "Be careful with that knife or you'll hurt yourself.", exTr: "O bıçağa dikkat et yoksa kendini yaralarsın." },
      { p: "verb", tr: "acımak, ağrımak", d: "Vücudun bir yerinin ağrıması; öznesi ağrıyan yerdir.", ex: "My back hurts when I sit for a long time.", exTr: "Uzun süre oturunca sırtım ağrıyor." },
      { p: "verb", tr: "kalbini kırmak, üzmek", d: "Söz ya da davranışla birinin duygularını incitmek.", ex: "I didn't want to hurt her feelings, so I said nothing.", exTr: "Onu kırmak istemedim, o yüzden hiçbir şey söylemedim." },
      { p: "adjective", tr: "kırgın, incinmiş", d: "Birinin davranışı yüzünden üzgün ve kırılmış.", ex: "She felt hurt when nobody remembered her birthday.", exTr: "Kimse doğum gününü hatırlamayınca kırıldı." }
    ],
    note: "Düzensiz fiil: hurt, hurt, hurt. 'It hurts' (acıyor) kalıbında nesne gerekmez: 'Where does it hurt?'"
  },
  "identify": {
    senses: [
      { p: "verb", tr: "kimliğini belirlemek, tanımak", d: "Birinin ya da bir şeyin kim veya ne olduğunu saptamak.", ex: "The police have identified the man in the photo.", exTr: "Polis fotoğraftaki adamın kimliğini belirledi." },
      { p: "verb", tr: "tespit etmek, saptamak", d: "Bir sorunu, nedeni ya da ihtiyacı bulup ortaya koymak.", ex: "Doctors have identified a new risk factor for heart disease.", exTr: "Doktorlar kalp hastalığı için yeni bir risk faktörü tespit etti." },
      { p: "verb", tr: "kendini özdeşleştirmek", d: "'Identify with' kalıbıyla birinin duygularını anlayıp kendini onun yerine koymak.", ex: "Many teenagers identify with the main character in the book.", exTr: "Pek çok genç kitabın ana karakteriyle kendini özdeşleştiriyor." }
    ]
  },
  "image": {
    senses: [
      { p: "noun", tr: "görüntü, resim", d: "Fotoğraf, ekran ya da ayna gibi bir yüzeyde görülen şekil.", ex: "The doctor looked carefully at the images from the scan.", exTr: "Doktor tarama görüntülerini dikkatle inceledi." },
      { p: "noun", tr: "imaj, itibar", d: "Bir kişi ya da kurumun başkalarının gözündeki genel izlenimi.", ex: "The company is trying to improve its image after the scandal.", exTr: "Şirket skandaldan sonra imajını düzeltmeye çalışıyor." },
      { p: "noun", tr: "zihinde canlanan resim", d: "Bir kişi, yer ya da olayın akılda kalan ya da hayal edilen görüntüsü.", ex: "I still have a clear image of my first day at school.", exTr: "Okuldaki ilk günüm hâlâ gözümün önünde." }
    ]
  },
  "instant": {
    senses: [
      { p: "adjective", tr: "anında olan, ani", d: "Hiç beklemeden, hemen o anda gerçekleşen.", ex: "This cream gives instant relief from itching.", exTr: "Bu krem kaşıntıyı anında rahatlatır." },
      { p: "adjective", tr: "(yiyecek) hazır", d: "Su ekleyerek çabucak hazırlanan (kahve, çorba vb.).", ex: "I'm afraid we only have instant coffee.", exTr: "Maalesef sadece hazır kahvemiz var." },
      { p: "noun", tr: "an", d: "Göz açıp kapayıncaya kadar geçen çok kısa zaman dilimi.", ex: "For an instant, I thought I saw my old friend.", exTr: "Bir an eski arkadaşımı gördüğümü sandım." }
    ]
  },
  "involve": {
    senses: [
      { p: "verb", tr: "gerektirmek, içermek", d: "Bir işin ya da durumun doğal bir parçası olarak bir şeyi kapsamak.", ex: "The job involves a lot of travelling abroad.", exTr: "Bu iş çok fazla yurt dışı seyahati gerektiriyor." },
      { p: "verb", tr: "dahil etmek, katmak", d: "Birini bir etkinliğe ya da karara katılımcı olarak almak.", ex: "We try to involve parents in all school activities.", exTr: "Velileri okulun bütün etkinliklerine dahil etmeye çalışıyoruz." },
      { p: "verb", tr: "(hastalık) tutmak", d: "Tıpta bir hastalığın belli bir organa ya da bölgeye yayılması.", ex: "The infection has involved both lungs.", exTr: "Enfeksiyon her iki akciğeri de tutmuş." }
    ]
  },
  "jump": {
    senses: [
      { p: "verb", tr: "zıplamak, atlamak", d: "Ayaklarıyla yerden güçlü bir şekilde kalkıp havaya ya da bir yere sıçramak.", ex: "The children jumped into the pool one by one.", exTr: "Çocuklar havuza birer birer atladı." },
      { p: "verb", tr: "irkilmek, yerinden sıçramak", d: "Korku ya da şaşkınlıkla aniden ürkmek.", ex: "The loud noise outside made me jump.", exTr: "Dışarıdaki yüksek ses yüzünden yerimden sıçradım." },
      { p: "verb", tr: "(fiyat) fırlamak", d: "Bir sayının ya da fiyatın birden çok artması.", ex: "Prices jumped by twenty percent in just one month.", exTr: "Fiyatlar sadece bir ayda yüzde yirmi fırladı." }
    ]
  },
  "kit": {
    senses: [
      { p: "noun", tr: "takım, set", d: "Belli bir iş için bir arada tutulan araç ve malzemeler.", ex: "My son got a science kit for his birthday.", exTr: "Oğluma doğum gününde bir deney seti hediye ettiler." },
      { p: "noun", tr: "(spor) forma, kıyafet", d: "İngiliz İngilizcesinde bir spor için giyilen kıyafet ve eşyalar.", ex: "Don't forget your football kit for tomorrow's match.", exTr: "Yarınki maç için futbol formanı unutma." },
      { p: "noun", tr: "(birleştirilecek) parça seti", d: "Birleştirilerek bir şey yapılan hazır parçalar.", ex: "He built the model plane from a kit.", exTr: "Maket uçağı hazır bir parça setinden kendisi yaptı." }
    ]
  },
  "least": {
    senses: [
      { p: "determiner", tr: "en az", d: "Miktar ya da derece olarak en küçük.", ex: "Choose the option that costs the least money.", exTr: "En az paraya mal olan seçeneği seç." },
      { p: "adverb", tr: "en azından (at least)", d: "'At least' kalıbıyla, kötü bir durumdaki olumlu yanı belirtir.", ex: "It's raining, but at least it isn't cold.", exTr: "Yağmur yağıyor ama en azından soğuk değil." },
      { p: "adverb", tr: "hiç (not in the least)", d: "'Not in the least' kalıbıyla olumsuzluğu güçlendirir; hiç, hiç de.", ex: "I'm not in the least tired after the walk.", exTr: "Yürüyüşten sonra hiç yorgun değilim." }
    ]
  },
  "lift": {
    senses: [
      { p: "verb", tr: "kaldırmak", d: "Bir şeyi yerden ya da aşağıdan yukarı kaldırmak.", ex: "Bend your knees when you lift a heavy box.", exTr: "Ağır bir kutu kaldırırken dizlerini bük." },
      { p: "noun", tr: "asansör", d: "Binada insanları katlar arasında taşıyan araç; ABD'de 'elevator'.", ex: "Let's take the lift to the fifth floor.", exTr: "Beşinci kata asansörle çıkalım." },
      { p: "noun", tr: "arabayla bırakma", d: "Birini arabayla bir yere götürme; 'give someone a lift' kalıbıyla.", ex: "Can you give me a lift to the station?", exTr: "Beni istasyona bırakabilir misin?" }
    ],
    note: "'Lift' (asansör) İngiliz, 'elevator' Amerikan İngilizcesidir. ABD'de 'give a lift' yerine 'give a ride' denir."
  },
  "look": {
    senses: [
      { p: "verb", tr: "bakmak", d: "Gözlerini bir şeye çevirmek; 'look at' kalıbıyla.", ex: "Look at that bird on the roof.", exTr: "Çatıdaki şu kuşa bak." },
      { p: "verb", tr: "görünmek, gibi durmak", d: "Dışarıdan belli bir şekilde görünmek; ardından sıfat gelir.", ex: "You look tired today. Did you sleep well?", exTr: "Bugün yorgun görünüyorsun. İyi uyudun mu?" },
      { p: "noun", tr: "bakış, göz atma", d: "Bir şeye kısa bir süre bakma; 'have a look' ya da 'take a look'.", ex: "Can I have a look at your notes?", exTr: "Notlarına bir göz atabilir miyim?" }
    ],
    note: "'Look' bakmak, 'see' görmek, 'watch' bir süre izlemek demektir. 'Look like' ise birine benzemektir."
  },
  "low": {
    senses: [
      { p: "adjective", tr: "alçak", d: "Yerden ya da zeminden yüksekliği az olan.", ex: "Be careful, the ceiling is very low here.", exTr: "Dikkat et, burada tavan çok alçak." },
      { p: "adjective", tr: "düşük, az", d: "Miktar, seviye ya da değer olarak normalden az.", ex: "Her blood pressure is a little low this morning.", exTr: "Bu sabah tansiyonu biraz düşük." },
      { p: "adjective", tr: "(ses) alçak, kısık", d: "Yüksek olmayan ya da perdesi pes olan ses için kullanılır.", ex: "They spoke in low voices so the baby wouldn't wake up.", exTr: "Bebek uyanmasın diye alçak sesle konuştular." },
      { p: "adjective", tr: "moralsiz, keyifsiz", d: "Kendini üzgün, mutsuz ve enerjisiz hisseden.", ex: "She has been feeling low since she lost her job.", exTr: "İşini kaybettiğinden beri morali bozuk." }
    ]
  },
  "manner": {
    senses: [
      { p: "noun", tr: "tarz, biçim, tavır", d: "Bir şeyin yapılış şekli ya da kişinin davranış tarzı.", ex: "The doctor explained the results in a calm manner.", exTr: "Doktor sonuçları sakin bir şekilde açıkladı." },
      { p: "noun", tr: "(manners) görgü, terbiye", d: "Çoğul olarak, toplum içinde kibar ve uygun davranma kuralları.", ex: "It's bad manners to talk with your mouth full.", exTr: "Ağzın doluyken konuşmak görgüsüzlüktür." }
    ]
  },
  "mobile": {
    senses: [
      { p: "noun", tr: "cep telefonu", d: "İngiliz İngilizcesinde cep telefonu; ABD'de 'cell phone' denir.", ex: "I'll call you on your mobile when I arrive.", exTr: "Varınca seni cep telefonundan ararım." },
      { p: "adjective", tr: "gezici, taşınabilir", d: "Kolayca bir yerden başka bir yere götürülebilen.", ex: "A mobile clinic visits the village once a month.", exTr: "Köye ayda bir gezici bir klinik geliyor." },
      { p: "adjective", tr: "(hasta) hareket edebilen, yürüyebilen", d: "Tıpta kendi başına yürüyebilen ya da rahatça yer değiştirebilen.", ex: "After the hip operation, she was mobile again within a week.", exTr: "Kalça ameliyatından sonra bir hafta içinde yeniden yürüyebiliyordu." }
    ]
  },
  "musical": {
    senses: [
      { p: "adjective", tr: "müzikle ilgili, müzik", d: "Müziğe ait ya da müzikle ilgili.", ex: "Can you play any musical instruments?", exTr: "Herhangi bir müzik aleti çalabiliyor musun?" },
      { p: "adjective", tr: "müziğe yetenekli", d: "Müziğe yatkın, müziği seven ve iyi anlayan.", ex: "All three of their children are very musical.", exTr: "Üç çocuklarının da müzik yeteneği çok iyi." },
      { p: "noun", tr: "müzikal", d: "Şarkı ve dansların hikâyenin parçası olduğu oyun ya da film.", ex: "We saw a musical in London last summer.", exTr: "Geçen yaz Londra'da bir müzikal izledik." }
    ]
  },
  "narrow": {
    senses: [
      { p: "adjective", tr: "dar", d: "Bir kenardan öbür kenara genişliği az olan.", ex: "The streets in the old town are very narrow.", exTr: "Eski şehirdeki sokaklar çok dar." },
      { p: "adjective", tr: "kıl payı", d: "Çok az bir farkla gerçekleşen (kurtuluş, galibiyet).", ex: "We had a narrow escape when the tree fell near our car.", exTr: "Ağaç arabamızın yanına düşünce kıl payı kurtulduk." },
      { p: "verb", tr: "daraltmak, azaltmak", d: "Seçenekleri ya da kapsamı sınırlamak; sık sık 'narrow down' kalıbıyla.", ex: "We have narrowed the list down to three candidates.", exTr: "Listeyi üç adaya indirdik." }
    ]
  },
  "national": {
    senses: [
      { p: "adjective", tr: "ulusal", d: "Bütün bir ülkeye ait ya da ülke çapında olan.", ex: "Today is a national holiday, so the banks are closed.", exTr: "Bugün resmi tatil, o yüzden bankalar kapalı." },
      { p: "noun", tr: "vatandaş, uyruklu", d: "Belli bir ülkenin vatandaşı olan kişi.", ex: "Two Turkish nationals were injured in the accident.", exTr: "Kazada iki Türk vatandaşı yaralandı." }
    ],
    note: "'National' milliyetçi demek değildir; milliyetçi 'nationalist' olur."
  },
  "native": {
    senses: [
      { p: "adjective", tr: "ana (dil), doğduğu (yer)", d: "Kişinin doğduğu yere ya da ilk öğrendiği dile ait.", ex: "He went back to his native country after he retired.", exTr: "Emekli olduktan sonra doğduğu ülkeye geri döndü." },
      { p: "adjective", tr: "(bitki, hayvan) yerli, özgü", d: "Bir bölgede doğal olarak yetişen ya da yaşayan.", ex: "This flower is native to the mountains of Turkey.", exTr: "Bu çiçek Türkiye'nin dağlarına özgüdür." },
      { p: "noun", tr: "(bir yerin) yerlisi", d: "Belli bir yerde doğup büyümüş olan kişi.", ex: "She is a native of Izmir but lives in Ankara now.", exTr: "Aslen İzmirli ama şimdi Ankara'da yaşıyor." }
    ]
  },
  "nervous": {
    senses: [
      { p: "adjective", tr: "gergin, tedirgin", d: "Bir şeyden endişe ya da korku duyan, heyecanlı.", ex: "I always get nervous before a big presentation.", exTr: "Büyük bir sunumdan önce hep heyecanlanırım." },
      { p: "adjective", tr: "sinirsel, sinir (sistemi)", d: "Tıpta sinirlere ya da sinir sistemine ait.", ex: "The brain is part of the central nervous system.", exTr: "Beyin, merkezi sinir sisteminin bir parçasıdır." }
    ],
    note: "Yanlış arkadaş: 'nervous' sinirli (kızgın) değil, gergin demektir. Sinirli için 'angry' ya da 'irritable' kullanılır."
  },
  "notice": {
    senses: [
      { p: "verb", tr: "fark etmek", d: "Bir şeyi görmek ya da farkına varmak.", ex: "Did you notice that Ali wasn't at the meeting?", exTr: "Ali'nin toplantıda olmadığını fark ettin mi?" },
      { p: "noun", tr: "ilan, duyuru", d: "Herkesin okuması için bir yere asılan yazılı bilgi.", ex: "There's a notice on the door saying the shop is closed.", exTr: "Kapıda dükkânın kapalı olduğunu belirten bir duyuru var." },
      { p: "noun", tr: "önceden haber, bildirim", d: "Bir şeyin olacağını önceden bildirme; 'at short notice', 'give notice'.", ex: "Thanks for coming at such short notice.", exTr: "Son dakika haber vermemize rağmen geldiğin için teşekkürler." }
    ]
  },
  "offer": {
    senses: [
      { p: "verb", tr: "teklif etmek, önermek", d: "Birine bir şeyi vermeyi önermek ya da isteyip istemediğini sormak.", ex: "They offered me the job after the second interview.", exTr: "İkinci mülakattan sonra bana işi teklif ettiler." },
      { p: "noun", tr: "indirim, kampanya", d: "Mağazada belli bir süre için uygulanan özel fiyat; 'special offer'.", ex: "These shoes are on special offer this week.", exTr: "Bu ayakkabılar bu hafta indirimde." }
    ]
  },
  "original": {
    senses: [
      { p: "adjective", tr: "ilk, asıl", d: "En başta var olan, sonradan değişmemiş.", ex: "Our original plan was to fly, but we took the train.", exTr: "İlk planımız uçakla gitmekti ama trene bindik." },
      { p: "adjective", tr: "özgün, yaratıcı", d: "Yeni ve farklı, daha önce düşünülmemiş.", ex: "She has some really original ideas for the project.", exTr: "Proje için gerçekten özgün fikirleri var." },
      { p: "noun", tr: "asıl, orijinal (belge, eser)", d: "Bir belgenin ya da sanat eserinin kopya olmayan ilk hali.", ex: "Keep the original and give them a photocopy.", exTr: "Aslını sende tut, onlara bir fotokopi ver." }
    ]
  },
  "pardon": {
    senses: [
      { p: "exclamation", tr: "efendim?, anlayamadım", d: "Söyleneni duymadığında kibarca tekrar istemek için kullanılır.", ex: "Pardon? Could you say that again, please?", exTr: "Efendim? Tekrar söyler misiniz lütfen?" },
      { p: "noun", tr: "(hukuk) af", d: "Devlet başkanı gibi bir yetkilinin suçluyu cezasından resmen bağışlaması.", ex: "The president gave him a pardon after ten years in prison.", exTr: "Cumhurbaşkanı on yıl hapis yattıktan sonra onu affetti." }
    ],
    note: "Türkçedeki 'pardon' (özür dilerim) karşılığı çoğunlukla 'sorry' ya da 'excuse me' olur; 'Pardon?' ise duymadığınızı belirtir."
  },
  "pay": {
    senses: [
      { p: "verb", tr: "ödemek", d: "Bir mal ya da hizmet karşılığında para vermek.", ex: "Can I pay by card, or do you only take cash?", exTr: "Kartla ödeyebilir miyim, yoksa sadece nakit mi alıyorsunuz?" },
      { p: "noun", tr: "maaş, ücret", d: "Bir işte çalışma karşılığında alınan para.", ex: "The pay is good, but the hours are very long.", exTr: "Maaşı iyi ama çalışma saatleri çok uzun." },
      { p: "verb", tr: "kârlı olmak, değmek", d: "Bir davranışın sonunda yarar sağlaması; 'it pays to' kalıbıyla.", ex: "It pays to book your flights early.", exTr: "Uçak biletlerini erken almak kârlı olur." }
    ],
    note: "'Pay attention' dikkat etmek, 'pay a visit' ziyaret etmek demektir. Düzensiz fiil: pay, paid, paid."
  },
  "pharmacy": {
    senses: [
      { p: "noun", tr: "eczane", d: "İlaç satılan ve reçetelerin karşılandığı dükkân.", ex: "Is there a pharmacy open on Sundays near here?", exTr: "Buralarda pazar günü açık olan bir eczane var mı?" },
      { p: "noun", tr: "eczacılık", d: "İlaç hazırlama ve dağıtma bilimi ya da mesleği.", ex: "My cousin is studying pharmacy at university.", exTr: "Kuzenim üniversitede eczacılık okuyor." }
    ],
    note: "İngiltere'de eczaneye 'chemist's', ABD'de 'drugstore' da denir."
  },
  "pop": {
    senses: [
      { p: "verb", tr: "patlamak, patlatmak", d: "Kısa ve keskin bir sesle patlamak ya da bir şeyi böyle patlatmak.", ex: "The little boy cried when his balloon popped.", exTr: "Küçük çocuk balonu patlayınca ağladı." },
      { p: "verb", tr: "kısaca uğramak, gidivermek", d: "Gündelik dilde bir yere kısa süreliğine gitmek; 'pop in', 'pop out'.", ex: "I'm just popping out to the shop for some milk.", exTr: "Süt almak için markete bir uğrayıp geliyorum." },
      { p: "noun", tr: "pop müzik", d: "Gençler arasında sevilen, akılda kalıcı şarkılardan oluşan müzik türü.", ex: "My daughter listens to pop music all day.", exTr: "Kızım bütün gün pop müzik dinliyor." }
    ]
  },
  "position": {
    senses: [
      { p: "noun", tr: "konum, yer", d: "Bir şeyin ya da kişinin bulunduğu yer.", ex: "Can you show me our position on the map?", exTr: "Haritada nerede olduğumuzu gösterebilir misin?" },
      { p: "noun", tr: "duruş, pozisyon", d: "Bedenin ya da bir şeyin duruş biçimi.", ex: "Lie in a comfortable position and close your eyes.", exTr: "Rahat bir pozisyonda uzan ve gözlerini kapat." },
      { p: "noun", tr: "(iş) kadro, görev", d: "Bir kurumdaki görev ya da iş.", ex: "She applied for a position at the university hospital.", exTr: "Üniversite hastanesindeki bir kadroya başvurdu." },
      { p: "noun", tr: "durum", d: "Kişinin içinde bulunduğu durum; 'be in a position to' kalıbıyla.", ex: "I'm not in a position to lend you money right now.", exTr: "Şu anda sana borç verecek durumda değilim." }
    ]
  },
  "pronounce": {
    senses: [
      { p: "verb", tr: "telaffuz etmek", d: "Bir kelimenin seslerini belli bir şekilde söylemek.", ex: "I never know how to pronounce his surname.", exTr: "Soyadını nasıl telaffuz edeceğimi hiç bilemiyorum." },
      { p: "verb", tr: "(resmen) ilan etmek", d: "Yetkiyle ve resmî olarak bir şeyi açıklamak; 'pronounce dead' kalıbında olduğu gibi.", ex: "He was pronounced dead on arrival at the hospital.", exTr: "Hastaneye getirildiğinde öldüğü bildirildi." }
    ],
    note: "Fiil 'pronounce' iken isim 'pronunciation' olur; 'pronounciation' yazımı yanlıştır."
  },
  "pudding": {
    senses: [
      { p: "noun", tr: "puding, muhallebi", d: "Süt, şeker ve nişastayla yapılan yumuşak kıvamlı tatlı.", ex: "My mother makes rice pudding with cinnamon on top.", exTr: "Annem üstüne tarçın serpilmiş sütlaç yapar." },
      { p: "noun", tr: "(UK) tatlı", d: "İngiliz İngilizcesinde yemekten sonra yenen her türlü tatlı.", ex: "What are we having for pudding after dinner tonight?", exTr: "Bu akşam yemekten sonra tatlı olarak ne var?" }
    ],
    note: "'Black pudding' tatlı değil, kanla yapılan bir tür İngiliz sucuğudur."
  },
  "pupil": {
    senses: [
      { p: "noun", tr: "(okul) öğrenci", d: "Okula giden çocuk; özellikle İngiliz İngilizcesinde kullanılır.", ex: "There are thirty pupils in my son's class.", exTr: "Oğlumun sınıfında otuz öğrenci var." },
      { p: "noun", tr: "göz bebeği", d: "Gözün ortasında ışığı içeri alan siyah, yuvarlak açıklık.", ex: "The doctor checked whether her pupils reacted to light.", exTr: "Doktor göz bebeklerinin ışığa tepki verip vermediğini kontrol etti." }
    ]
  },
  "quiz": {
    senses: [
      { p: "noun", tr: "kısa sınav", d: "Öğrencilerin bilgisini ölçmek için yapılan kısa, küçük sınav.", ex: "We have a short math quiz tomorrow morning.", exTr: "Yarın sabah kısa bir matematik sınavımız var." },
      { p: "noun", tr: "bilgi yarışması", d: "Katılanların soruları cevaplayarak yarıştığı oyun ya da program.", ex: "Our team won the pub quiz last Thursday.", exTr: "Takımımız geçen perşembe bardaki bilgi yarışmasını kazandı." }
    ]
  },
  "racket": {
    senses: [
      { p: "noun", tr: "raket", d: "Tenis, badminton gibi oyunlarda topa vurmak için kullanılan telli araç.", ex: "She hit the ball hard with her racket.", exTr: "Topa raketiyle sertçe vurdu." },
      { p: "noun", tr: "gürültü, patırtı", d: "Rahatsız edici, yüksek ve sürekli ses.", ex: "The neighbours were making a terrible racket all night.", exTr: "Komşular bütün gece korkunç bir gürültü yaptı." },
      { p: "noun", tr: "dolandırıcılık, yasa dışı iş", d: "Para kazanmak için yapılan yasa dışı ya da hileli iş.", ex: "The police uncovered a racket selling fake medicine.", exTr: "Polis sahte ilaç satan bir şebekeyi ortaya çıkardı." }
    ]
  },
  "rap": {
    senses: [
      { p: "noun", tr: "rap (müzik)", d: "Sözlerin ritim eşliğinde hızlıca, konuşur gibi söylendiği müzik türü.", ex: "My son listens to rap music while he studies.", exTr: "Oğlum ders çalışırken rap müzik dinliyor." },
      { p: "verb", tr: "(hafifçe) vurmak, tıklatmak", d: "Bir yüzeye kısa ve sert biçimde birkaç kez vurmak.", ex: "Someone rapped on the window to get my attention.", exTr: "Biri dikkatimi çekmek için cama tıklattı." }
    ]
  },
  "react": {
    senses: [
      { p: "verb", tr: "tepki göstermek", d: "Bir olay ya da söz karşısında belli bir şekilde davranmak.", ex: "How did your parents react when you told them the news?", exTr: "Haberi verdiğinde annen baban nasıl tepki gösterdi?" },
      { p: "verb", tr: "(kimya) tepkimeye girmek", d: "Bir maddenin başka bir maddeyle kimyasal değişime uğraması.", ex: "Iron reacts with water and air to form rust.", exTr: "Demir, su ve havayla tepkimeye girerek pas oluşturur." },
      { p: "verb", tr: "(vücut) reaksiyon vermek", d: "Vücudun bir ilaca ya da maddeye kötü veya alerjik yanıt vermesi.", ex: "Some patients react badly to penicillin.", exTr: "Bazı hastalar penisiline kötü reaksiyon verir." }
    ]
  },
  "ride": {
    senses: [
      { p: "verb", tr: "(bisiklet, at) binmek", d: "Ata, bisiklete ya da motosiklete binip onu sürmek.", ex: "My daughter is learning to ride a bike.", exTr: "Kızım bisiklete binmeyi öğreniyor." },
      { p: "verb", tr: "(yolcu olarak) gitmek", d: "Otobüs, tren ya da arabada yolcu olarak yolculuk etmek.", ex: "I ride the bus to work every morning.", exTr: "Her sabah işe otobüsle giderim." },
      { p: "noun", tr: "kısa yolculuk", d: "Araba, bisiklet ya da otobüsle yapılan kısa yolculuk.", ex: "It's a short bus ride from the hotel to the beach.", exTr: "Otelden plaja otobüsle kısa bir yol." },
      { p: "noun", tr: "(lunapark) oyuncak", d: "Lunaparkta binilen dönme dolap gibi eğlence aracı.", ex: "The children wanted to try every ride at the fair.", exTr: "Çocuklar lunaparktaki bütün oyuncaklara binmek istedi." }
    ],
    note: "Arabayı kullanmak 'drive', yolcu olarak gitmek 'ride' ile anlatılır. Düzensiz fiil: ride, rode, ridden."
  },
  "round": {
    senses: [
      { p: "adjective", tr: "yuvarlak", d: "Daire ya da top biçiminde olan.", ex: "We bought a round table for the kitchen.", exTr: "Mutfak için yuvarlak bir masa aldık." },
      { p: "noun", tr: "tur, raunt", d: "Bir yarışmanın, maçın ya da görüşmelerin bir aşaması.", ex: "She was knocked out in the first round of the tournament.", exTr: "Turnuvanın ilk turunda elendi." },
      { p: "noun", tr: "(hastane) vizite", d: "Doktorun hastaları sırayla gördüğü düzenli dolaşma; 'ward round', 'rounds'.", ex: "The surgeons do their ward round at eight every morning.", exTr: "Cerrahlar her sabah sekizde servis vizitesi yapar." },
      { p: "preposition", tr: "etrafında, çevresinde", d: "Bir şeyin çevresinde, onu dolaşacak şekilde; 'around' ile aynı.", ex: "We sat round the fire and told stories.", exTr: "Ateşin etrafına oturup hikâyeler anlattık." }
    ]
  },
  "score": {
    senses: [
      { p: "noun", tr: "skor, puan", d: "Bir oyunda ya da sınavda alınan sayı veya sonuç.", ex: "What was the score at half-time?", exTr: "Devre arasında skor kaçtı?" },
      { p: "verb", tr: "(gol, sayı) atmak", d: "Bir maçta gol ya da sayı yapmak; sınavda puan almak.", ex: "He scored two goals in the last ten minutes.", exTr: "Son on dakikada iki gol attı." },
      { p: "noun", tr: "(film) müziği, partisyon", d: "Bir müzik eserinin yazılı notaları ya da bir filmin özgün müziği.", ex: "The film's score was written by a famous composer.", exTr: "Filmin müziğini ünlü bir besteci yazdı." },
      { p: "noun", tr: "onlarca (scores of)", d: "'Scores of' kalıbıyla çok sayıda anlamına gelir.", ex: "Scores of people waited outside the hospital for news.", exTr: "Onlarca kişi haber almak için hastanenin önünde bekledi." }
    ]
  },
  "screen": {
    senses: [
      { p: "noun", tr: "ekran", d: "Televizyon, bilgisayar ya da telefonun görüntü veren yüzü.", ex: "I spend too much time looking at a screen every day.", exTr: "Her gün ekrana bakarak çok fazla zaman geçiriyorum." },
      { p: "verb", tr: "(hastalık için) taramak", d: "Belirtisi olmayan kişileri bir hastalık açısından test etmek.", ex: "All newborns are screened for hearing problems.", exTr: "Tüm yenidoğanlar işitme sorunları açısından taranır." },
      { p: "noun", tr: "paravan, perde", d: "Bir yeri bölmek ya da gizlemek için kullanılan katlanır bölme.", ex: "The nurse pulled a screen around the bed.", exTr: "Hemşire yatağın etrafına bir paravan çekti." },
      { p: "verb", tr: "(film) göstermek, yayınlamak", d: "Bir filmi ya da programı sinemada veya televizyonda göstermek.", ex: "The film will be screened at cinemas next month.", exTr: "Film önümüzdeki ay sinemalarda gösterilecek." }
    ],
    note: "Tıpta 'screening' tarama demektir: 'breast cancer screening' meme kanseri taramasıdır."
  },
  "seat": {
    senses: [
      { p: "noun", tr: "koltuk, oturacak yer", d: "Oturmak için yapılmış yer; sandalye, koltuk ya da sıra.", ex: "Is this seat free, or are you waiting for someone?", exTr: "Bu koltuk boş mu, yoksa birini mi bekliyorsunuz?" },
      { p: "verb", tr: "oturtmak, yerleştirmek", d: "Birini bir yere oturtmak; 'be seated' kalıbı oturmak demektir.", ex: "Please remain seated until the plane stops.", exTr: "Lütfen uçak durana kadar yerinizden kalkmayın." },
      { p: "noun", tr: "(meclis) sandalye", d: "Parlamentoda ya da bir kurulda üyelik.", ex: "The party won twenty new seats in the election.", exTr: "Parti seçimde yirmi yeni sandalye kazandı." }
    ]
  },
  "sense": {
    senses: [
      { p: "noun", tr: "duyu", d: "Görme, işitme, koku, tat ya da dokunma yeteneklerinden biri.", ex: "Dogs have a much better sense of smell than people.", exTr: "Köpeklerin koku alma duyusu insanlarınkinden çok daha iyidir." },
      { p: "noun", tr: "anlam", d: "Bir kelimenin ya da ifadenin taşıdığı anlamlardan biri.", ex: "This word has two different senses in English.", exTr: "Bu kelimenin İngilizcede iki farklı anlamı var." },
      { p: "noun", tr: "akıl, sağduyu", d: "Doğru karar verme yeteneği; 'common sense' sağduyu demektir.", ex: "She had the sense to call an ambulance immediately.", exTr: "Hemen ambulans çağıracak kadar aklı başındaydı." },
      { p: "verb", tr: "sezmek, hissetmek", d: "Bir şeyi görmeden ya da duymadan anlamak.", ex: "I sensed that something was wrong with him.", exTr: "Onunla ilgili bir şeylerin ters gittiğini sezdim." }
    ],
    note: "Yanlış arkadaş: 'sensible' hassas değil, mantıklı demektir; hassas 'sensitive' olur. 'It makes sense' ise mantıklı demektir."
  },
  "shape": {
    senses: [
      { p: "noun", tr: "şekil, biçim", d: "Bir şeyin dış hatlarının oluşturduğu biçim.", ex: "The cake was in the shape of a heart.", exTr: "Pasta kalp şeklindeydi." },
      { p: "noun", tr: "form, kondisyon", d: "Kişinin fiziksel durumu ya da bir şeyin genel durumu; 'in shape' kalıbıyla.", ex: "I go running three times a week to stay in shape.", exTr: "Formda kalmak için haftada üç kez koşuya çıkıyorum." },
      { p: "verb", tr: "biçimlendirmek, etkilemek", d: "Bir şeye biçim vermek ya da gelişimini belirlemek.", ex: "Her childhood shaped the person she became.", exTr: "Çocukluğu, onun nasıl biri olacağını belirledi." }
    ]
  },
  "sleepy": {
    senses: [
      { p: "adjective", tr: "uykulu", d: "Uykusu gelmiş, uyumak isteyen ya da yorgunluktan gözleri kapanan.", ex: "The long car ride made the kids sleepy and quiet.", exTr: "Uzun araba yolculuğu çocukların uykusunu getirdi ve onları sessizleştirdi." },
      { p: "adjective", tr: "(yer) sakin, durgun", d: "Çok az hareket ve olayın olduğu, sakin ve sessiz yerler için kullanılır.", ex: "They moved from London to a sleepy village by the sea.", exTr: "Londra'dan deniz kenarındaki sakin bir köye taşındılar." }
    ]
  },
  "slim": {
    senses: [
      { p: "adjective", tr: "ince, zayıf", d: "Vücudu ince ve hoş görünümlü olan; olumlu bir anlam taşır.", ex: "She has always been tall and slim, like her mother.", exTr: "Annesi gibi o da her zaman uzun boylu ve ince olmuştur." },
      { p: "adjective", tr: "(ihtimal) zayıf, düşük", d: "Olasılık ya da fırsat için kullanıldığında çok az, düşük anlamına gelir.", ex: "There's only a slim chance that the flight will leave on time.", exTr: "Uçağın zamanında kalkma ihtimali çok düşük." }
    ],
    note: "'Slim' olumlu bir incelik bildirir; 'skinny' ise çoğu zaman fazla zayıf anlamında olumsuzdur."
  },
  "smell": {
    senses: [
      { p: "noun", tr: "koku", d: "Burunla algılanan, bir şeyden yayılan hoş ya da kötü koku.", ex: "There's a strange smell coming from the fridge.", exTr: "Buzdolabından garip bir koku geliyor." },
      { p: "verb", tr: "kokmak", d: "Belli bir koku yaymak; tek başına kullanılırsa genellikle kötü kokmak demektir.", ex: "These flowers smell wonderful, but the old cheese smells terrible.", exTr: "Bu çiçekler harika kokuyor ama eski peynir berbat kokuyor." },
      { p: "verb", tr: "koklamak", d: "Bir şeyin kokusunu almak için burnunu yaklaştırıp havayı içine çekmek.", ex: "Smell this milk and tell me if it's still fresh.", exTr: "Şu sütü kokla ve hâlâ taze mi, söyle." }
    ],
    note: "Koku anlatırken 'smell good/bad' denir; 'smell well' yanlıştır, çünkü bu fiilden sonra zarf değil sıfat gelir."
  },
  "smoke": {
    senses: [
      { p: "noun", tr: "duman", d: "Bir şey yanarken havaya yükselen gri ya da siyah gaz bulutu.", ex: "We saw black smoke rising from the roof of the factory.", exTr: "Fabrikanın çatısından siyah dumanın yükseldiğini gördük." },
      { p: "verb", tr: "sigara içmek", d: "Sigara, pipo ya da puro içmek; tek başına çoğunlukla sigara içmek anlamındadır.", ex: "My grandfather smoked for forty years, then quit.", exTr: "Dedem kırk yıl sigara içti, sonra bıraktı." },
      { p: "verb", tr: "tütsülemek", d: "Et ya da balığı korumak ve tat vermek için dumanla işlemek.", ex: "They smoke the fish over a wood fire for several hours.", exTr: "Balığı birkaç saat boyunca odun ateşinin üzerinde tütsülüyorlar." }
    ],
    note: "Sigara için 'drink' kullanılmaz; 'Sigara içiyor' İngilizcede 'He smokes' olur."
  },
  "snowball": {
    senses: [
      { p: "noun", tr: "kartopu", d: "Elle sıkıştırılıp yuvarlak hale getirilen ve oyunda atılan kar topu.", ex: "My brother threw a snowball at me and ran away.", exTr: "Kardeşim bana kartopu atıp kaçtı." },
      { p: "verb", tr: "çığ gibi büyümek", d: "Bir sorunun ya da durumun giderek ve hızla büyüyüp artması.", ex: "The small problem snowballed into a huge crisis for the company.", exTr: "Küçük sorun çığ gibi büyüyerek şirket için dev bir krize dönüştü." }
    ]
  },
  "soda": {
    senses: [
      { p: "noun", tr: "gazlı içecek", d: "Özellikle Amerikan İngilizcesinde kola gibi tatlı ve gazlı meşrubat.", ex: "Would you like a soda or some juice with your pizza?", exTr: "Pizzanın yanında gazlı içecek mi yoksa meyve suyu mu istersin?" },
      { p: "noun", tr: "soda (gazlı su)", d: "Şekersiz, karbonatlı su; 'soda water' ya da 'club soda' olarak da geçer.", ex: "She mixed the lime juice with soda and lots of ice.", exTr: "Misket limonu suyunu soda ve bolca buzla karıştırdı." },
      { p: "noun", tr: "karbonat (baking soda)", d: "'Baking soda' mutfakta kabartma için kullanılan sodyum bikarbonattır.", ex: "Add a teaspoon of baking soda to make the cake rise.", exTr: "Kekin kabarması için bir çay kaşığı karbonat ekleyin." }
    ],
    note: "Türkçedeki soda için İngilizcede çoğunlukla 'sparkling water' ya da 'soda water' denir; tek başına 'soda' ABD'de gazlı meşrubattır."
  },
  "sort": {
    senses: [
      { p: "noun", tr: "tür, çeşit", d: "Ortak özellikleri olan şeylerden oluşan grup; 'kind' ile aynı anlamdadır.", ex: "What sort of books do you like to read?", exTr: "Ne tür kitaplar okumayı seversin?" },
      { p: "verb", tr: "ayırmak, sıralamak", d: "Şeyleri türüne, büyüklüğüne ya da sırasına göre gruplara ayırmak.", ex: "Please sort the clothes into dark and light colors before washing.", exTr: "Lütfen yıkamadan önce çamaşırları koyu ve açık renkler olarak ayır." },
      { p: "phrasal verb", tr: "(sort out) halletmek, çözmek", d: "'Sort out' bir sorunu ya da karışık bir durumu çözüp düzene koymak demektir.", ex: "Don't worry, I'll sort out the problem with the bank tomorrow.", exTr: "Merak etme, bankayla ilgili sorunu yarın hallederim." }
    ]
  },
  "specific": {
    senses: [
      { p: "adjective", tr: "belirli, kesin", d: "Genel olmayan, açıkça tanımlanmış ve ayrıntılı olan.", ex: "Can you give me a specific time for the meeting?", exTr: "Toplantı için bana kesin bir saat verebilir misin?" },
      { p: "adjective", tr: "(specific to) -e özgü", d: "'Specific to' bir şeyin yalnızca belli bir yere, gruba ya da duruma ait olduğunu belirtir.", ex: "This type of bird is specific to a few islands in the Pacific.", exTr: "Bu kuş türü Pasifik'teki birkaç adaya özgüdür." }
    ],
    note: "Tıp dilinde 'specific' özgül, 'specificity' özgüllük demektir; 'sensitivity' ise duyarlılıktır."
  },
  "speed": {
    senses: [
      { p: "noun", tr: "hız", d: "Bir şeyin ne kadar hızlı hareket ettiğini ya da gerçekleştiğini gösteren ölçü.", ex: "The train reached a speed of 300 kilometers per hour.", exTr: "Tren saatte 300 kilometre hıza ulaştı." },
      { p: "verb", tr: "hız sınırını aşmak", d: "Araç kullanırken izin verilen hız sınırının üzerinde gitmek.", ex: "He got a ticket because he was speeding near a school.", exTr: "Bir okulun yakınında hız sınırını aştığı için ceza yedi." },
      { p: "phrasal verb", tr: "(speed up) hızlanmak, hızlandırmak", d: "'Speed up' bir şeyin daha hızlı olması ya da daha hızlı yapılması demektir.", ex: "We need to speed up if we want to finish by six.", exTr: "Altıya kadar bitirmek istiyorsak hızlanmamız gerekiyor." }
    ]
  },
  "start": {
    senses: [
      { p: "verb", tr: "başlamak, başlatmak", d: "Bir işi, olayı ya da süreci yapmaya veya gerçekleşmeye başlamak.", ex: "The movie starts at eight, so let's leave at half past seven.", exTr: "Film sekizde başlıyor, o yüzden yedi buçukta çıkalım." },
      { p: "verb", tr: "(motor) çalıştırmak, çalışmak", d: "Bir aracın ya da makinenin motorunu çalışır duruma getirmek veya motorun çalışması.", ex: "My car wouldn't start this morning because of the cold.", exTr: "Soğuk yüzünden arabam bu sabah çalışmadı." },
      { p: "noun", tr: "irkilme", d: "Korku ya da şaşkınlıkla aniden yapılan küçük sıçrama hareketi.", ex: "I woke up with a start when the phone rang.", exTr: "Telefon çalınca irkilerek uyandım." }
    ]
  },
  "step": {
    senses: [
      { p: "noun", tr: "adım", d: "Yürürken bir ayağı kaldırıp öne koyarak yapılan hareket.", ex: "The baby took her first steps yesterday.", exTr: "Bebek dün ilk adımlarını attı." },
      { p: "noun", tr: "basamak", d: "Merdivende ya da kapı önünde ayak basılan her bir düz yüzey.", ex: "Be careful, the front steps are icy this morning.", exTr: "Dikkat et, ön basamaklar bu sabah buz tutmuş." },
      { p: "noun", tr: "önlem, aşama", d: "Bir amaca ulaşmak için yapılan işlerden ya da alınan önlemlerden biri.", ex: "The government must take steps to reduce air pollution.", exTr: "Hükümet hava kirliliğini azaltmak için önlem almalı." },
      { p: "verb", tr: "basmak", d: "Ayağını bir şeyin üzerine koymak; genellikle 'step on' kalıbıyla kullanılır.", ex: "Sorry, I didn't mean to step on your foot.", exTr: "Pardon, ayağına basmak istemedim." }
    ]
  },
  "store": {
    senses: [
      { p: "noun", tr: "mağaza, dükkân", d: "Eşya satılan yer; Amerikan İngilizcesinde büyük küçük her dükkân için kullanılır.", ex: "Can you buy some milk at the store on your way home?", exTr: "Eve gelirken marketten biraz süt alabilir misin?" },
      { p: "verb", tr: "saklamak, depolamak", d: "Bir şeyi daha sonra kullanmak üzere belli bir yerde tutmak.", ex: "Store the medicine in a cool, dry place away from children.", exTr: "İlacı çocuklardan uzakta, serin ve kuru bir yerde saklayın." },
      { p: "noun", tr: "stok, erzak", d: "Sonra kullanmak için biriktirilmiş yiyecek ya da malzeme miktarı.", ex: "Squirrels keep a store of nuts for the winter.", exTr: "Sincaplar kış için fındık stoku biriktirir." }
    ]
  },
  "stove": {
    senses: [
      { p: "noun", tr: "ocak", d: "Amerikan İngilizcesinde mutfakta yemek pişirilen ocak; İngiltere'de buna 'cooker' denir.", ex: "Don't leave the stove on when you go out.", exTr: "Dışarı çıkarken ocağı açık bırakma." },
      { p: "noun", tr: "soba", d: "Odun ya da kömür yakarak odayı ısıtan kapalı metal ısıtıcı.", ex: "We sat around the wood stove on cold winter nights.", exTr: "Soğuk kış gecelerinde odun sobasının etrafında otururduk." }
    ]
  },
  "straight": {
    senses: [
      { p: "adjective", tr: "düz", d: "Eğri ya da kıvrık olmayan; saç için dalgasız anlamına gelir.", ex: "She has long, straight hair and green eyes.", exTr: "Uzun, düz saçları ve yeşil gözleri var." },
      { p: "adverb", tr: "doğruca, hemen", d: "Başka bir yere uğramadan ya da beklemeden, doğrudan.", ex: "After school, go straight home and do your homework.", exTr: "Okuldan sonra doğruca eve git ve ödevini yap." },
      { p: "adverb", tr: "art arda, aralıksız", d: "Sayılarla kullanıldığında ara vermeden, üst üste anlamına gelir.", ex: "It rained for five days straight last week.", exTr: "Geçen hafta beş gün aralıksız yağmur yağdı." },
      { p: "adjective", tr: "dürüst, net", d: "Kaçamak yapmayan, doğruyu açıkça söyleyen; 'straight answer' net cevaptır.", ex: "Just give me a straight answer: did you break it?", exTr: "Bana sadece net bir cevap ver: onu sen mi kırdın?" }
    ]
  },
  "support": {
    senses: [
      { p: "verb", tr: "desteklemek", d: "Bir kişiye, fikre ya da plana yardım ederek veya onaylayarak arka çıkmak.", ex: "My parents always supported my decision to study medicine.", exTr: "Ailem tıp okuma kararımı her zaman destekledi." },
      { p: "verb", tr: "(takım) tutmak", d: "Bir spor takımını sevip maçlarını izlemek ve kazanmasını istemek.", ex: "Which football team do you support?", exTr: "Hangi futbol takımını tutuyorsun?" },
      { p: "verb", tr: "geçindirmek, bakmak", d: "Bir kişinin ya da ailenin yaşam masraflarını para kazanarak karşılamak.", ex: "He works two jobs to support his family.", exTr: "Ailesini geçindirmek için iki işte çalışıyor." },
      { p: "verb", tr: "(ağırlık) taşımak", d: "Bir şeyin ağırlığını altından tutarak onun düşmesini ya da çökmesini engellemek.", ex: "Those old wooden posts can't support the weight of the roof.", exTr: "O eski ahşap direkler çatının ağırlığını taşıyamaz." }
    ],
    note: "Takım tutmak için 'support' kullanılır; 'hold a team' yanlıştır."
  },
  "suppose": {
    senses: [
      { p: "verb", tr: "sanmak, tahmin etmek", d: "Kesin bilmeden bir şeyin doğru ya da muhtemel olduğunu düşünmek.", ex: "I suppose she's still at work, because her car isn't here.", exTr: "Sanırım hâlâ işte, çünkü arabası burada değil." },
      { p: "verb", tr: "(be supposed to) -mesi gerekmek", d: "'Be supposed to' bir şeyin kurala, plana ya da beklentiye göre yapılması gerektiğini anlatır.", ex: "You're supposed to wear a helmet on a bike.", exTr: "Bisiklette kask takman gerekiyor." },
      { p: "verb", tr: "diyelim ki, farz et", d: "Cümle başında 'suppose' ya da 'supposing' varsayımsal bir durumu ortaya koyar.", ex: "Suppose you won the lottery, what would you buy first?", exTr: "Diyelim ki piyangoyu kazandın, ilk ne alırdın?" }
    ],
    note: "'Be supposed to' çoğu zaman gerçekleşmeyen bir beklentiyi ima eder: 'He was supposed to call' (araması gerekiyordu ama aramadı)."
  },
  "surf": {
    senses: [
      { p: "verb", tr: "sörf yapmak", d: "Sörf tahtası üzerinde dengede durarak dalgaların üstünde kaymak.", ex: "We spent the summer learning to surf in Portugal.", exTr: "Yazı Portekiz'de sörf yapmayı öğrenerek geçirdik." },
      { p: "verb", tr: "(internette) gezinmek", d: "İnternette sayfadan sayfaya ya da televizyonda kanaldan kanala geçerek dolaşmak.", ex: "I surfed the internet for an hour looking for cheap flights.", exTr: "Ucuz uçak bileti bulmak için bir saat internette gezindim." },
      { p: "noun", tr: "kıyıya vuran dalgalar", d: "Kıyıya çarparak beyaz köpük oluşturan deniz dalgaları.", ex: "The children played in the surf all afternoon.", exTr: "Çocuklar bütün öğleden sonra kıyıya vuran dalgalarda oynadı." }
    ]
  },
  "sweet": {
    senses: [
      { p: "adjective", tr: "tatlı, şekerli", d: "Şeker ya da bal gibi şekerli bir tadı olan.", ex: "This tea is too sweet for me because I don't take sugar.", exTr: "Bu çay bana fazla tatlı, çünkü ben şekersiz içerim." },
      { p: "adjective", tr: "sevimli, nazik", d: "Kişi ya da davranış için kibar, sevecen ve hoş anlamına gelir.", ex: "It was really sweet of you to bring me flowers.", exTr: "Bana çiçek getirmen çok incelikliydi." },
      { p: "noun", tr: "şekerleme, şeker", d: "İngiliz İngilizcesinde çocukların yediği şeker ve şekerlemeler; ABD'de bunlara 'candy' denir.", ex: "Grandma always has a bag of sweets in her handbag.", exTr: "Büyükannemin çantasında her zaman bir paket şeker olur." }
    ],
    note: "Yemekten sonra yenen tatlıya 'dessert' denir; 'sweets' İngiltere'de şekerleme anlamındadır."
  },
  "talk": {
    senses: [
      { p: "verb", tr: "konuşmak", d: "Biriyle sözle iletişim kurmak ya da sohbet etmek.", ex: "Can I talk to you for a minute after class?", exTr: "Dersten sonra seninle bir dakika konuşabilir miyim?" },
      { p: "noun", tr: "konuşma, sunum", d: "Bir konu hakkında bir topluluğa yapılan bilgilendirici konuşma.", ex: "A famous doctor gave a talk about healthy sleep at our school.", exTr: "Ünlü bir doktor okulumuzda sağlıklı uyku üzerine bir konuşma yaptı." },
      { p: "noun", tr: "(çoğul) görüşmeler, müzakereler", d: "'Talks' çoğul olarak resmî görüşmeler ya da müzakereler anlamına gelir.", ex: "The two countries will hold peace talks next month.", exTr: "İki ülke gelecek ay barış görüşmeleri yapacak." }
    ]
  },
  "taste": {
    senses: [
      { p: "noun", tr: "tat", d: "Bir yiyecek ya da içeceğin ağızda bıraktığı tatlı, tuzlu gibi his.", ex: "I don't like the taste of coffee without milk.", exTr: "Sütsüz kahvenin tadını sevmiyorum." },
      { p: "verb", tr: "tadına bakmak", d: "Bir yiyeceğin tadını anlamak için ondan biraz yemek ya da içmek.", ex: "Taste the sauce and tell me if it needs more salt.", exTr: "Sosun tadına bak ve daha fazla tuz gerekip gerekmediğini söyle." },
      { p: "verb", tr: "tadı ... olmak", d: "Belli bir tadı olmak; arkasından sıfat ya da 'like' gelir.", ex: "This soup tastes like my grandmother's.", exTr: "Bu çorbanın tadı büyükannemin çorbası gibi." },
      { p: "noun", tr: "zevk, beğeni", d: "Güzel ve uygun olanı seçebilme yeteneği; giyim ve dekorasyonda sık kullanılır.", ex: "She has great taste in clothes and furniture.", exTr: "Giyim ve mobilya konusunda çok iyi bir zevki var." }
    ]
  },
  "third": {
    senses: [
      { p: "number", tr: "üçüncü", d: "Bir sıralamada ikinciden hemen sonra gelen, üç numaralı.", ex: "Our classroom is on the third floor, next to the library.", exTr: "Sınıfımız üçüncü katta, kütüphanenin yanında." },
      { p: "noun", tr: "üçte bir", d: "Bir bütünün eşit üç parçasından her biri.", ex: "About a third of the students walk to school.", exTr: "Öğrencilerin yaklaşık üçte biri okula yürüyerek gidiyor." }
    ]
  },
  "toast": {
    senses: [
      { p: "noun", tr: "kızarmış ekmek", d: "Tost makinesinde ya da ateşte kızartılmış dilim ekmek.", ex: "Would you like butter or honey on your toast?", exTr: "Kızarmış ekmeğine tereyağı mı yoksa bal mı istersin?" },
      { p: "noun", tr: "kadeh kaldırma", d: "Birinin şerefine ya da mutluluğu için birlikte kadeh kaldırıp içme.", ex: "Let's raise a toast to the happy couple!", exTr: "Mutlu çift için kadeh kaldıralım!" }
    ],
    note: "Ekmek anlamında 'toast' sayılamaz: 'a slice of toast' denir. Türkçedeki kaşarlı tost ise 'toasted sandwich' olur."
  },
  "top": {
    senses: [
      { p: "noun", tr: "tepe, üst", d: "Bir şeyin en yüksek noktası ya da üst kısmı.", ex: "We climbed to the top of the hill to watch the sunset.", exTr: "Gün batımını izlemek için tepenin zirvesine tırmandık." },
      { p: "adjective", tr: "en iyi, en üst düzey", d: "Bir alanda en başarılı, en önemli ya da en yüksek seviyede olan.", ex: "She is one of the top students in her class.", exTr: "Sınıfının en başarılı öğrencilerinden biri." },
      { p: "noun", tr: "(giysi) üst, bluz", d: "Belden yukarı giyilen tişört, bluz gibi kıyafet.", ex: "I bought a new top to wear with these jeans.", exTr: "Bu kotla giymek için yeni bir üst aldım." },
      { p: "noun", tr: "kapak", d: "Şişe, kavanoz ya da kalem gibi şeylerin ağzını kapatan parça.", ex: "Put the top back on the bottle, please.", exTr: "Lütfen şişenin kapağını geri kapat." }
    ]
  },
  "tour": {
    senses: [
      { p: "noun", tr: "tur, gezi", d: "Bir şehir, bina ya da bölgeyi gezmek için yapılan ziyaret.", ex: "Our guide took us on a walking tour of the old town.", exTr: "Rehberimiz bize eski şehirde yürüyerek bir tur attırdı." },
      { p: "noun", tr: "turne", d: "Bir müzik grubunun ya da sanatçının farklı şehirlerde gösteri yaptığı yolculuk.", ex: "The band is going on a world tour next year.", exTr: "Grup gelecek yıl dünya turnesine çıkıyor." }
    ]
  },
  "treasure": {
    senses: [
      { p: "noun", tr: "hazine", d: "Altın, mücevher gibi çok değerli eşyalardan oluşan birikim.", ex: "The divers found treasure from an old Spanish ship.", exTr: "Dalgıçlar eski bir İspanyol gemisinden kalma hazine buldu." },
      { p: "verb", tr: "çok değer vermek", d: "Bir eşyayı ya da anıyı çok kıymetli bulup özenle saklamak.", ex: "I treasure the letters my grandfather wrote to me.", exTr: "Dedemin bana yazdığı mektuplara çok değer veriyorum." }
    ]
  },
  "trouble": {
    senses: [
      { p: "noun", tr: "sorun, dert", d: "Zorluk, endişe ya da sıkıntı yaratan durum.", ex: "The trouble is that we don't have enough money.", exTr: "Sorun şu ki yeterince paramız yok." },
      { p: "noun", tr: "zahmet", d: "Bir şeyi yapmak için harcanan fazladan çaba; 'no trouble' zahmet olmaz demektir.", ex: "She went to a lot of trouble to cook for us.", exTr: "Bize yemek yapmak için çok zahmete girdi." },
      { p: "noun", tr: "(sağlık) rahatsızlık", d: "Bir organda süregelen hastalık ya da işlev bozukluğu; 'heart trouble' gibi.", ex: "My uncle has had back trouble for years.", exTr: "Amcamın yıllardır bel rahatsızlığı var." },
      { p: "verb", tr: "rahatsız etmek", d: "Birini endişelendirmek ya da bir şey isteyerek ona zahmet vermek.", ex: "Sorry to trouble you, but could you open the window?", exTr: "Rahatsız ettiğim için kusura bakmayın ama pencereyi açabilir misiniz?" }
    ]
  },
  "twin": {
    senses: [
      { p: "noun", tr: "ikiz", d: "Aynı anneden aynı doğumda dünyaya gelen iki çocuktan her biri.", ex: "The twins look so alike that even their teacher confuses them.", exTr: "İkizler o kadar benziyor ki öğretmenleri bile onları karıştırıyor." },
      { p: "adjective", tr: "(oda) iki tek yataklı", d: "Otelde 'twin room' iki ayrı tek kişilik yatağı olan odadır.", ex: "We booked a twin room because we wanted separate beds.", exTr: "Ayrı yataklar istediğimiz için iki tek yataklı bir oda ayırttık." },
      { p: "adjective", tr: "(şehir) kardeş", d: "'Twin town' ya da 'twin city' birbiriyle resmî dostluk ilişkisi kurmuş şehirlerdir.", ex: "Our town has a twin town in the south of France.", exTr: "Kasabamızın Fransa'nın güneyinde bir kardeş şehri var." }
    ],
    note: "Otelde çift kişilik yatak isterseniz 'double room', iki ayrı yatak isterseniz 'twin room' deyin."
  },
  "underground": {
    senses: [
      { p: "adverb", tr: "yer altında", d: "Toprak yüzeyinin altında, yerin derinliklerinde ya da içinde.", ex: "Moles live underground and rarely come up to the surface.", exTr: "Köstebekler yer altında yaşar ve nadiren yüzeye çıkar." },
      { p: "adjective", tr: "gizli, yasa dışı", d: "Yasaklanmış olup gizlice faaliyet gösteren grup ya da hareket için kullanılır.", ex: "During the war, she worked for an underground newspaper.", exTr: "Savaş sırasında gizli bir gazetede çalıştı." }
    ],
    note: "İngiltere'de 'the Underground' (ya da 'the Tube') Londra metrosudur; ABD'de metroya 'subway' denir."
  },
  "underline": {
    senses: [
      { p: "verb", tr: "altını çizmek", d: "Bir kelimenin ya da cümlenin altına çizgi çekmek.", ex: "Underline the answer with a red pen.", exTr: "Cevabın altını kırmızı kalemle çiz." },
      { p: "verb", tr: "vurgulamak", d: "Bir şeyin önemini özellikle belirtmek ya da açıkça göstermek.", ex: "The accident underlines the need for better safety rules.", exTr: "Kaza, daha iyi güvenlik kurallarına duyulan ihtiyacı vurguluyor." }
    ]
  },
  "unlucky": {
    senses: [
      { p: "adjective", tr: "şanssız", d: "Başına kötü şeyler gelen ya da talihi yaver gitmeyen.", ex: "The team was unlucky to lose in the last minute.", exTr: "Takım son dakikada kaybederek şanssızlık yaşadı." },
      { p: "adjective", tr: "uğursuz", d: "Kötü şans getirdiğine inanılan; genellikle batıl inançlarda kullanılır.", ex: "Some people think that thirteen is an unlucky number.", exTr: "Bazı insanlar on üçün uğursuz bir sayı olduğunu düşünür." }
    ]
  },
  "use": {
    senses: [
      { p: "verb", tr: "kullanmak", d: "Bir şeyi belli bir amaç için işe koşmak.", ex: "Can I use your phone to call my mother?", exTr: "Annemi aramak için telefonunu kullanabilir miyim?" },
      { p: "noun", tr: "fayda, yarar", d: "'It's no use' ya da 'What's the use?' kalıplarında boşuna, faydası yok anlamı verir.", ex: "It's no use crying about it now.", exTr: "Şimdi buna ağlamanın faydası yok." },
      { p: "verb", tr: "(used to) eskiden ...-erdi", d: "'Used to' geçmişte düzenli yapılan ama artık yapılmayan alışkanlıkları anlatır.", ex: "I used to play the piano when I was a child.", exTr: "Çocukken piyano çalardım." }
    ],
    note: "'Used to do' eskiden yapardım; 'be used to doing' ise bir şeye alışkın olmak demektir."
  },
  "whose": {
    senses: [
      { p: "determiner", tr: "kimin", d: "Soru cümlesinde bir şeyin kime ait olduğunu sormak için kullanılır.", ex: "Whose jacket is this on the chair?", exTr: "Sandalyedeki bu ceket kimin?" },
      { p: "pronoun", tr: "(ilgi) -in ... olduğu", d: "Bir kişiyi ya da şeyi, ona ait olan bir şeyle tanımlayan ilgi zamiri.", ex: "I have a friend whose father is a famous chef.", exTr: "Babası ünlü bir aşçı olan bir arkadaşım var." }
    ],
    note: "'Whose' ile 'who's' (who is) aynı okunur ama anlamları farklıdır; yazarken karıştırmayın."
  },
  "wildly": {
    senses: [
      { p: "adverb", tr: "çılgınca, kontrolsüzce", d: "Taşkın, düzensiz ve kontrolden çıkmış bir şekilde.", ex: "The fans cheered wildly when the team scored.", exTr: "Takım gol atınca taraftarlar çılgınca tezahürat yaptı." },
      { p: "adverb", tr: "son derece, aşırı", d: "Sıfatlardan önce gelerek çok büyük ölçüde anlamı katar.", ex: "The two brothers have wildly different personalities.", exTr: "İki kardeşin kişilikleri birbirinden son derece farklı." }
    ]
  },
  "wish": {
    senses: [
      { p: "verb", tr: "dilemek", d: "Birine iyi bir şey olmasını istemek ya da bunu ona söylemek.", ex: "We wish you a happy birthday and a great year!", exTr: "Sana mutlu bir doğum günü ve harika bir yıl dileriz!" },
      { p: "verb", tr: "(I wish) keşke", d: "'I wish' gerçek olmayan bir durumun farklı olmasını istemeyi ya da pişmanlığı anlatır.", ex: "I wish I had more time to read.", exTr: "Keşke okumaya daha çok vaktim olsa." },
      { p: "noun", tr: "dilek", d: "İstenen şey; özellikle mum üflerken ya da yıldız kayarken tutulan dilek.", ex: "Close your eyes and make a wish before you blow out the candles.", exTr: "Mumları üflemeden önce gözlerini kapat ve bir dilek tut." }
    ]
  },
  "wooden": {
    senses: [
      { p: "adjective", tr: "ahşap, tahta", d: "Tahtadan ya da ağaç malzemeden yapılmış olan.", ex: "My grandfather made me a little wooden horse.", exTr: "Dedem bana küçük tahta bir at yaptı." },
      { p: "adjective", tr: "(oyunculuk) yapmacık, cansız", d: "Oyunculuk ya da davranış için katı, doğal olmayan ve duygusuz anlamına gelir.", ex: "The film was good, but the main actor was a bit wooden.", exTr: "Film iyiydi ama başrol oyuncusu biraz yapmacık ve cansızdı." }
    ]
  },
  "yet": {
    senses: [
      { p: "adverb", tr: "henüz, daha", d: "Olumsuz ve soru cümlelerinde şu ana kadar anlamında kullanılır.", ex: "Have you finished your homework yet?", exTr: "Ödevini bitirdin mi artık?" },
      { p: "conjunction", tr: "ama, yine de", d: "İki zıt fikri bağlar; 'but' gibidir ama daha şaşırtıcı bir zıtlık verir.", ex: "The test was short, yet very difficult.", exTr: "Sınav kısaydı ama çok zordu." },
      { p: "adverb", tr: "şimdiye kadarki", d: "En üstünlük sıfatından sonra gelen 'yet' şimdiye kadarki anlamına gelir.", ex: "This is their best album yet.", exTr: "Bu, şimdiye kadarki en iyi albümleri." }
    ],
    note: "Olumlu cümlede 'henüz/çoktan' için 'yet' değil 'already' kullanılır: 'I've already eaten.'"
  },
  "academic": {
    senses: [
      { p: "adjective", tr: "akademik, eğitimle ilgili", d: "Okul, üniversite ve öğrenimle ya da bilimsel çalışmayla ilgili olan.", ex: "The academic year starts in September and ends in June.", exTr: "Akademik yıl eylülde başlar ve haziranda biter." },
      { p: "noun", tr: "akademisyen", d: "Üniversitede ders veren ve araştırma yapan öğretim üyesi.", ex: "She left her job as an academic to start a company.", exTr: "Şirket kurmak için akademisyenliği bıraktı." },
      { p: "adjective", tr: "(soru) teorik, artık önemsiz", d: "Sonucu değiştirmeyecek ve pratikte bir önemi kalmamış soru ya da tartışma için kullanılır.", ex: "The tickets are sold out, so the question is academic now.", exTr: "Biletler tükendi, yani bu sorunun artık bir önemi yok." }
    ]
  },
  "ahead": {
    senses: [
      { p: "adverb", tr: "ileride, önde", d: "Mekânda birinin ya da bir şeyin önünde, ileri doğru.", ex: "There's a gas station about two kilometers ahead.", exTr: "Yaklaşık iki kilometre ileride bir benzin istasyonu var." },
      { p: "adverb", tr: "önümüzde, gelecekte", d: "Zamanda gelecekte olan; 'the days ahead' önümüzdeki günler demektir.", ex: "We have a busy week ahead of us.", exTr: "Önümüzde yoğun bir hafta var." },
      { p: "adverb", tr: "önceden", d: "Bir şey olmadan önce, zamanından evvel; 'plan ahead' önceden planlamaktır.", ex: "It's a good idea to book your tickets ahead.", exTr: "Biletlerini önceden ayırtmak iyi bir fikir." }
    ],
    note: "'Go ahead' izin verirken buyurun, devam edin anlamında da kullanılır."
  },
  "alcoholic": {
    senses: [
      { p: "adjective", tr: "alkollü", d: "İçeriğinde alkol bulunan içecekler için kullanılır.", ex: "They don't serve alcoholic drinks at this café.", exTr: "Bu kafede alkollü içecek servis edilmiyor." },
      { p: "adjective", tr: "alkolik, alkol bağımlısı", d: "Alkol kullanımını kontrol edemeyen, alkole bağımlı olan kişi için kullanılır.", ex: "His alcoholic father finally got help at a clinic.", exTr: "Alkolik babası sonunda bir klinikte yardım aldı." }
    ]
  },
  "allowance": {
    senses: [
      { p: "noun", tr: "harçlık", d: "Ailenin çocuğa düzenli olarak verdiği küçük miktarda para.", ex: "Tom saves half of his allowance every week.", exTr: "Tom her hafta harçlığının yarısını biriktiriyor." },
      { p: "noun", tr: "ödenek", d: "İşveren ya da devletin belli bir masraf için düzenli olarak ödediği para.", ex: "Employees get a travel allowance for business trips.", exTr: "Çalışanlar iş seyahatleri için yol ödeneği alıyor." },
      { p: "noun", tr: "izin verilen miktar, hak", d: "Bir şeyden izin verilen en yüksek miktar; 'baggage allowance' bagaj hakkıdır.", ex: "My ticket has a baggage allowance of twenty kilos.", exTr: "Biletimin yirmi kiloluk bagaj hakkı var." }
    ]
  },
  "ambitious": {
    senses: [
      { p: "adjective", tr: "hırslı, azimli", d: "Başarılı, zengin ya da güçlü olmak için çok çalışan kişi için kullanılır.", ex: "My sister is very ambitious and wants to run her own company.", exTr: "Kız kardeşim çok hırslı ve kendi şirketini yönetmek istiyor." },
      { p: "adjective", tr: "(plan) iddialı, büyük", d: "Plan ya da hedef için başarması zor ve çok emek isteyen anlamına gelir.", ex: "The city has an ambitious plan to plant a million trees.", exTr: "Şehrin bir milyon ağaç dikmek için iddialı bir planı var." }
    ]
  },
  "animated": {
    senses: [
      { p: "adjective", tr: "animasyon, çizgi (film)", d: "Çizimler ya da bilgisayar görüntüleriyle hareketli hale getirilmiş film için kullanılır.", ex: "This animated movie is fun for both kids and adults.", exTr: "Bu animasyon filmi hem çocuklar hem yetişkinler için eğlenceli." },
      { p: "adjective", tr: "canlı, hararetli", d: "Konuşma ya da kişi için heyecanlı, enerjik ve coşkulu anlamına gelir.", ex: "They had an animated discussion about football during dinner.", exTr: "Akşam yemeğinde futbol hakkında hararetli bir tartışma yaptılar." }
    ]
  },
  "anyhow": {
    senses: [
      { p: "adverb", tr: "yine de", d: "Az önce söylenen duruma rağmen anlamında kullanılır; 'anyway' ile aynıdır.", ex: "The tickets were expensive, but we bought them anyhow.", exTr: "Biletler pahalıydı ama biz yine de aldık." },
      { p: "adverb", tr: "neyse, her neyse", d: "Konuşmada konuyu değiştirmek ya da asıl konuya dönmek için kullanılır.", ex: "Anyhow, let's talk about your plans for the summer.", exTr: "Neyse, yaz planlarından bahsedelim." },
      { p: "adverb", tr: "gelişigüzel, özensizce", d: "Düzen ve dikkat göstermeden, rastgele ve özensiz bir şekilde.", ex: "He threw his clothes into the bag anyhow and ran out.", exTr: "Kıyafetlerini çantaya gelişigüzel tıkıp dışarı koştu." }
    ]
  },
  "arrest": {
    senses: [
      { p: "verb", tr: "gözaltına almak, tutuklamak", d: "Polisin bir suç şüphelisini yakalayıp yasal olarak alıkoyması.", ex: "The man was arrested for stealing a car.", exTr: "Adam araba çaldığı için gözaltına alındı." },
      { p: "noun", tr: "(tıp) durma, arrest", d: "'Cardiac arrest' kalbin aniden durması, yani kardiyak arrest anlamına gelir.", ex: "He survived a cardiac arrest thanks to quick CPR.", exTr: "Hızlı yapılan KPR sayesinde kalp durmasından sağ kurtuldu." }
    ],
    note: "'Cardiac arrest' (kalp durması) ile 'heart attack' (kalp krizi, miyokard enfarktüsü) aynı şey değildir."
  },
  "attachment": {
    senses: [
      { p: "noun", tr: "(e-posta) eki", d: "Bir e-postayla birlikte gönderilen dosya, fotoğraf ya da belge.", ex: "I couldn't open the attachment you sent this morning.", exTr: "Bu sabah gönderdiğin eki açamadım." },
      { p: "noun", tr: "bağlılık, bağlanma", d: "Birine ya da bir şeye karşı duyulan güçlü sevgi ve duygusal bağ.", ex: "Young children form a strong attachment to their parents.", exTr: "Küçük çocuklar ebeveynlerine güçlü bir bağlanma geliştirir." },
      { p: "noun", tr: "(anatomi) yapışma yeri", d: "Bir kasın, tendonun ya da bağın kemiğe tutunduğu nokta.", ex: "The tendon tore away from its attachment on the bone.", exTr: "Tendon kemikteki yapışma yerinden koptu." }
    ]
  },
  "avenue": {
    senses: [
      { p: "noun", tr: "cadde, bulvar", d: "Şehirde genellikle iki yanı ağaçlı ya da binalı geniş yol.", ex: "Our office is on Fifth Avenue, near the park.", exTr: "Ofisimiz parkın yakınında, Beşinci Cadde'de." },
      { p: "noun", tr: "yol, seçenek", d: "Bir sorunu çözmek ya da bir amaca ulaşmak için denenebilecek yöntem.", ex: "The police are exploring every avenue to find the missing girl.", exTr: "Polis kayıp kızı bulmak için her yolu deniyor." }
    ]
  },
  "bang": {
    senses: [
      { p: "noun", tr: "patlama sesi, gürültü", d: "Kapı çarpması ya da patlama gibi ani ve yüksek ses.", ex: "The door closed with a loud bang.", exTr: "Kapı büyük bir gürültüyle kapandı." },
      { p: "verb", tr: "(sertçe) vurmak, çarpmak", d: "Bir şeye ses çıkaracak şekilde sertçe vurmak ya da çarpmak.", ex: "I banged my head on the cupboard door.", exTr: "Kafamı dolap kapağına çarptım." },
      { p: "noun", tr: "(ABD, çoğul) kâkül, perçem", d: "Amerikan İngilizcesinde 'bangs' alna düşecek şekilde kesilmiş ön saçtır.", ex: "My daughter wants to have bangs like her favorite singer.", exTr: "Kızım en sevdiği şarkıcı gibi kâkül kestirmek istiyor." }
    ],
    note: "Ön saça İngiltere'de 'fringe', ABD'de 'bangs' denir."
  },
  "bark": {
    senses: [
      { p: "verb", tr: "havlamak", d: "Köpeğin kısa, sert ve yüksek sesler çıkarması.", ex: "Our dog always barks at the postman.", exTr: "Köpeğimiz postacıya hep havlar." },
      { p: "noun", tr: "ağaç kabuğu", d: "Ağacın gövdesini ve dallarını dıştan saran sert tabaka.", ex: "The bark of this old tree is thick and rough.", exTr: "Bu yaşlı ağacın kabuğu kalın ve pürüzlü." },
      { p: "verb", tr: "(emir) bağırmak", d: "Birine kızgın ve sert bir sesle emir vermek ya da bağırmak.", ex: "The coach barked orders at the players from the side of the field.", exTr: "Antrenör saha kenarından oyunculara sert bir sesle emirler yağdırdı." }
    ]
  },
  "base": {
    senses: [
      { p: "noun", tr: "taban, alt kısım", d: "Bir şeyin en alt bölümü ya da üzerinde durduğu kısım.", ex: "There's a crack at the base of the vase.", exTr: "Vazonun tabanında bir çatlak var." },
      { p: "noun", tr: "üs, merkez", d: "Askerlerin konuşlandığı yer ya da bir kişinin veya şirketin çalıştığı ana merkez.", ex: "The soldiers returned to their base after the mission.", exTr: "Askerler görevden sonra üslerine döndü." },
      { p: "verb", tr: "(be based on) -e dayanmak", d: "'Be based on' bir şeyin başka bir şeyi temel aldığını anlatır.", ex: "The film is based on a true story.", exTr: "Film gerçek bir hikâyeye dayanıyor." }
    ],
    note: "Kalıplara dikkat: 'based on' bir şeye dayanmak, 'based in' bir yerde yerleşik olmak demektir: 'The company is based in Istanbul.'"
  },
  "basin": {
    senses: [
      { p: "noun", tr: "lavabo, leğen", d: "İngiliz İngilizcesinde el yüz yıkanan lavabo ya da su konan geniş kap.", ex: "There's soap and a towel next to the basin.", exTr: "Lavabonun yanında sabun ve havlu var." },
      { p: "noun", tr: "(coğrafya) havza", d: "Bir nehrin ve kollarının sularını topladığı geniş alçak bölge.", ex: "The Amazon basin is home to thousands of animal species.", exTr: "Amazon havzası binlerce hayvan türüne ev sahipliği yapar." }
    ]
  },
  "bathe": {
    senses: [
      { p: "verb", tr: "yıkamak (yara, bebek)", d: "Birini ya da vücudun bir bölümünü suyla nazikçe yıkamak, temizlemek.", ex: "The nurse bathed the wound with saline.", exTr: "Hemşire yarayı serum fizyolojikle yıkadı." },
      { p: "verb", tr: "yıkanmak, banyo yapmak", d: "Amerikan İngilizcesinde küvette yıkanmak; İngiltere'de buna çoğunlukla 'have a bath' denir.", ex: "In the past, people bathed only once a week.", exTr: "Eskiden insanlar haftada sadece bir kez yıkanırdı." },
      { p: "verb", tr: "denize girmek, yüzmek", d: "Özellikle eski İngiliz kullanımında denizde ya da gölde yüzmek.", ex: "Children were bathing in the lake on the hot afternoon.", exTr: "Sıcak öğleden sonrada çocuklar gölde yüzüyordu." }
    ]
  },
  "beg": {
    senses: [
      { p: "verb", tr: "yalvarmak", d: "Bir şeyi çok istediği için birinden ısrarla ve içtenlikle rica etmek.", ex: "She begged her dad to buy her a puppy.", exTr: "Babasına ona bir köpek yavrusu alması için yalvardı." },
      { p: "verb", tr: "dilenmek", d: "Sokakta insanlardan para ya da yiyecek istemek.", ex: "An old man was begging for money outside the station.", exTr: "İstasyonun önünde yaşlı bir adam para dileniyordu." }
    ]
  },
  "blush": {
    senses: [
      { p: "verb", tr: "(yüzü) kızarmak", d: "Utanma ya da mahcubiyet yüzünden yüzün kızarması.", ex: "She blushed when everyone sang happy birthday to her.", exTr: "Herkes ona doğum günü şarkısı söyleyince yüzü kızardı." },
      { p: "noun", tr: "allık", d: "Yanaklara pembe renk vermek için sürülen makyaj malzemesi.", ex: "She put on a little blush before the party.", exTr: "Partiden önce biraz allık sürdü." }
    ]
  },
  "bold": {
    senses: [
      { p: "adjective", tr: "cesur, atılgan", d: "Risk almaktan korkmayan, kendinden emin ve cesaretli.", ex: "It was bold of him to ask the boss for a big raise.", exTr: "Patrondan büyük bir zam istemesi cesurcaydı." },
      { p: "adjective", tr: "kalın (yazı)", d: "Yazıda harflerin daha koyu ve kalın basıldığı yazı tipi için kullanılır.", ex: "The important words are printed in bold.", exTr: "Önemli kelimeler kalın harflerle basılmış." },
      { p: "adjective", tr: "(renk) canlı, göze çarpan", d: "Renk ya da desen için parlak, güçlü ve dikkat çekici anlamına gelir.", ex: "She painted the kitchen in bold colors like red and orange.", exTr: "Mutfağı kırmızı ve turuncu gibi canlı renklere boyadı." }
    ]
  },
  "border": {
    senses: [
      { p: "noun", tr: "sınır", d: "İki ülkeyi ya da bölgeyi birbirinden ayıran çizgi.", ex: "We had to show our passports at the border.", exTr: "Sınırda pasaportlarımızı göstermek zorunda kaldık." },
      { p: "noun", tr: "kenar, kenar süsü", d: "Bir şeyin kenarı boyunca uzanan şerit ya da süs.", ex: "The plate is white with a thin blue border.", exTr: "Tabak beyaz, kenarında ince mavi bir şerit var." },
      { p: "verb", tr: "sınır komşusu olmak", d: "Bir ülkenin ya da bölgenin başka biriyle ortak sınırının olması.", ex: "Turkey borders eight countries, including Greece and Iran.", exTr: "Türkiye'nin Yunanistan ve İran dahil sekiz ülkeyle sınırı vardır." }
    ]
  },
  "bore": {
    senses: [
      { p: "verb", tr: "sıkmak", d: "Birini ilgisiz ya da uzun anlatımla bıktırmak, canını sıkmak.", ex: "Please don't bore me with the details of your diet.", exTr: "Lütfen diyetinin ayrıntılarıyla canımı sıkma." },
      { p: "noun", tr: "sıkıcı kişi ya da iş", d: "Konuşmasıyla insanı sıkan kişi ya da yapması can sıkıcı olan iş.", ex: "Filling in forms is such a bore.", exTr: "Form doldurmak çok sıkıcı bir iş." },
      { p: "verb", tr: "delmek, oymak", d: "Matkap gibi bir aletle bir şeyde derin ve yuvarlak delik açmak.", ex: "The workers bored a hole through the wall for the new pipe.", exTr: "İşçiler yeni boru için duvarda bir delik açtı." }
    ],
    note: "'Bore' aynı zamanda 'bear' fiilinin geçmiş halidir. 'I'm bored' sıkıldım, 'I'm boring' ise ben sıkıcıyım demektir."
  },
  "bow": {
    senses: [
      { p: "verb", tr: "(selam için) eğilmek", d: "Saygı ya da teşekkür göstermek için başını ve gövdesini öne eğmek.", ex: "The pianist stood up and bowed to the audience.", exTr: "Piyanist ayağa kalkıp seyircileri eğilerek selamladı." },
      { p: "noun", tr: "yay", d: "Ok atmak ya da keman gibi telli çalgıları çalmak için kullanılan araç.", ex: "He shot the arrow with a wooden bow.", exTr: "Oku tahta bir yayla attı." },
      { p: "noun", tr: "fiyonk", d: "Kurdele ya da iple yapılan, iki halkalı süs düğümü.", ex: "She tied a red bow on top of the present.", exTr: "Hediyenin üstüne kırmızı bir fiyonk bağladı." }
    ],
    note: "Eğilmek anlamında 'bow' /baʊ/ (bau), yay ve fiyonk anlamında /bəʊ/ (bou) okunur."
  },
  "brand": {
    senses: [
      { p: "noun", tr: "marka", d: "Bir şirketin ürünlerine verdiği ad ve kimlik.", ex: "Which brand of toothpaste do you usually buy?", exTr: "Genellikle hangi marka diş macunu alırsın?" },
      { p: "verb", tr: "damgalamak, yaftalamak", d: "Birini haksız yere kötü bir sıfatla nitelendirmek; 'brand someone a liar' gibi.", ex: "The newspapers branded him a liar, but he was innocent.", exTr: "Gazeteler onu yalancı diye damgaladı ama o masumdu." }
    ]
  },
  "breathless": {
    senses: [
      { p: "adjective", tr: "nefes nefese", d: "Koşma ya da yorulma sonucu nefesi daralmış, soluk soluğa kalmış.", ex: "After climbing the stairs, my grandmother was completely breathless.", exTr: "Merdivenleri çıktıktan sonra büyükannem nefes nefese kalmıştı." },
      { p: "adjective", tr: "(heyecandan) nefesi kesilmiş", d: "Heyecan, şaşkınlık ya da hayranlık yüzünden nefesi kesilmiş olan.", ex: "The view from the mountain left us breathless.", exTr: "Dağdan görünen manzara nefesimizi kesti." }
    ],
    note: "Tıpta 'breathlessness' nefes darlığı (dispne) anlamında kullanılır; 'shortness of breath' ile eş anlamlıdır."
  },
  "breeze": {
    senses: [
      { p: "noun", tr: "esinti, meltem", d: "Hafif, hoş ve genellikle serinletici rüzgâr.", ex: "We sat by the sea and enjoyed the evening breeze.", exTr: "Deniz kenarında oturup akşam melteminin tadını çıkardık." },
      { p: "noun", tr: "çok kolay iş", d: "Gündelik dilde zahmetsizce yapılan, çocuk oyuncağı gibi kolay şey.", ex: "The exam was a breeze because I studied every day.", exTr: "Her gün çalıştığım için sınav çocuk oyuncağıydı." }
    ]
  },
  "brother-in-law": {
    senses: [
      { p: "noun", tr: "kayınbirader", d: "Eşin erkek kardeşi; Türkçede hem karının hem kocanın erkek kardeşi için kullanılır.", ex: "My brother-in-law is my wife's younger brother.", exTr: "Kayınbiraderim eşimin küçük erkek kardeşi." },
      { p: "noun", tr: "enişte", d: "Kız kardeşin kocası; Türkçede bu akrabaya enişte denir.", ex: "My sister and her husband, my brother-in-law, live in Ankara.", exTr: "Kız kardeşim ve kocası, yani eniştem, Ankara'da yaşıyor." },
      { p: "noun", tr: "bacanak", d: "Eşin kız kardeşinin kocası; İngilizcede bu akraba için de sık kullanılır.", ex: "My wife's sister married Tom, so he's my brother-in-law now.", exTr: "Baldızım Tom'la evlendi, yani o artık bacanağım." }
    ],
    note: "Baldız, görümce, yenge ve elti İngilizcede çoğunlukla tek kelimeyle 'sister-in-law' olarak karşılanır."
  },
  "bun": {
    senses: [
      { p: "noun", tr: "çörek, sandviç ekmeği", d: "Küçük, yuvarlak ve yumuşak ekmek; hamburger ekmeği ya da tatlı çörek olabilir.", ex: "We bought some sweet cinnamon buns from the bakery.", exTr: "Fırından birkaç tatlı tarçınlı çörek aldık." },
      { p: "noun", tr: "(saç) topuz", d: "Uzun saçın başın arkasında ya da üstünde yuvarlak şekilde toplanması.", ex: "Ballet dancers usually wear their hair in a bun.", exTr: "Bale dansçıları saçlarını genellikle topuz yapar." }
    ]
  },
  "burning": {
    senses: [
      { p: "adjective", tr: "yanan, alev alan", d: "Ateş almış, alevler içinde ya da yanmakta olan.", ex: "Firefighters rescued a family from the burning house.", exTr: "İtfaiyeciler yanan evden bir aileyi kurtardı." },
      { p: "adjective", tr: "yanma tarzında, yakıcı", d: "Ağrı ya da his için ateş gibi yakan, yanma şeklinde hissedilen anlamına gelir.", ex: "He felt a burning pain in his chest after running.", exTr: "Koştuktan sonra göğsünde yanma şeklinde bir ağrı hissetti." },
      { p: "adjective", tr: "çok önemli, acil", d: "Konu ya da soru için hemen ilgilenilmesi gereken, çok önemli olan.", ex: "Housing prices are a burning issue for young people.", exTr: "Konut fiyatları gençler için acil ve çok önemli bir sorun." }
    ]
  },
  "by": {
    senses: [
      { p: "preposition", tr: "tarafından", d: "Edilgen cümlelerde işi yapan kişiyi ya da şeyi gösterir.", ex: "This photo was taken by my brother.", exTr: "Bu fotoğraf kardeşim tarafından çekildi." },
      { p: "preposition", tr: "yanında, kenarında", d: "Bir şeye çok yakın, onun hemen yanında anlamına gelir.", ex: "We stayed in a small hotel by the sea.", exTr: "Deniz kenarında küçük bir otelde kaldık." },
      { p: "preposition", tr: "(en geç) -e kadar", d: "Bir zaman sınırını gösterir; o zamandan daha geç olmamak üzere demektir.", ex: "Please send me the report by Friday.", exTr: "Lütfen raporu bana en geç cuma gününe kadar gönder." },
      { p: "preposition", tr: "ile (araç, yöntem)", d: "Ulaşım aracını ya da bir şeyin nasıl yapıldığını gösterir.", ex: "Most students here come to school by bus.", exTr: "Buradaki öğrencilerin çoğu okula otobüsle geliyor." }
    ],
    note: "'By Friday' en geç cuma demektir; 'until Friday' ise cumaya kadar süren bir durumu anlatır."
  },
  "cabin": {
    senses: [
      { p: "noun", tr: "kulübe", d: "Ormanda ya da dağda genellikle ahşaptan yapılmış küçük ev.", ex: "My uncle built a log cabin in the mountains.", exTr: "Amcam dağlarda kütükten bir kulübe yaptı." },
      { p: "noun", tr: "(uçak) kabin; (gemi) kamara", d: "Uçakta yolcuların oturduğu bölüm ya da gemide yatılan küçük oda.", ex: "We had a cabin with a small window on the ship.", exTr: "Gemide küçük pencereli bir kamaramız vardı." }
    ]
  },
  "calf": {
    senses: [
      { p: "noun", tr: "buzağı", d: "İnek yavrusu; fil ve balina gibi bazı büyük hayvanların yavrusu da olabilir.", ex: "The little calf stayed close to its mother in the field.", exTr: "Küçük buzağı tarlada annesinin yanından ayrılmadı." },
      { p: "noun", tr: "(anatomi) baldır", d: "Bacağın arka tarafında, diz ile ayak bileği arasındaki kaslı bölge.", ex: "I pulled a muscle in my calf while running.", exTr: "Koşarken baldır kasım çekti." }
    ],
    note: "Çoğulu düzensizdir: 'calves'. 'Calf muscle' baldır kası (gastroknemius ve soleus) demektir."
  },
  "campaign": {
    senses: [
      { p: "noun", tr: "kampanya", d: "Belli bir amaca ulaşmak için planlanan reklam, siyasi ya da toplumsal etkinlikler dizisi.", ex: "The election campaign lasted three months.", exTr: "Seçim kampanyası üç ay sürdü." },
      { p: "verb", tr: "mücadele etmek, kampanya yürütmek", d: "Bir değişiklik için insanları örgütleyip uzun süre çaba göstermek.", ex: "Local parents are campaigning for a safer road near the school.", exTr: "Yerel veliler okulun yakınında daha güvenli bir yol için mücadele ediyor." },
      { p: "noun", tr: "(askerî) sefer, harekât", d: "Bir savaşta belli bir bölgede yürütülen askerî harekâtlar dizisi.", ex: "Napoleon's campaign in Russia ended in disaster.", exTr: "Napolyon'un Rusya seferi felaketle sonuçlandı." }
    ],
    note: "Türkçedeki 'kampanya' indirim anlamında da kullanılır; İngilizcede bunun için 'sale' ya da 'special offer' denir."
  },
  "canteen": {
    senses: [
      { p: "noun", tr: "kantin, yemekhane", d: "Okul, fabrika ya da işyerinde yemek yenen ve satılan yer.", ex: "The food in the hospital canteen is cheap but good.", exTr: "Hastane yemekhanesindeki yemekler ucuz ama güzel." },
      { p: "noun", tr: "matara", d: "Askerlerin ya da yürüyüşçülerin su taşımak için kullandığı küçük kap.", ex: "Fill your canteen with water before the long walk.", exTr: "Uzun yürüyüşten önce mataranı suyla doldur." }
    ]
  },
  "caravan": {
    senses: [
      { p: "noun", tr: "karavan", d: "İngiliz İngilizcesinde arabanın arkasına takılan, içinde yaşanabilen araç; ABD'de 'trailer' denir.", ex: "We spent our summer holiday in a caravan by the lake.", exTr: "Yaz tatilimizi göl kenarında bir karavanda geçirdik." },
      { p: "noun", tr: "kervan", d: "Çölde birlikte yolculuk eden ve develerle yük taşıyan insan topluluğu.", ex: "A long caravan of camels crossed the desert.", exTr: "Uzun bir deve kervanı çölü geçti." }
    ],
    note: "Kendi motoru olan karavana İngiltere'de 'motorhome', ABD'de 'RV' denir."
  },
  "carriage": {
    senses: [
      { p: "noun", tr: "at arabası, fayton", d: "Atların çektiği, yolcu taşıyan dört tekerlekli araba.", ex: "The tourists took a carriage ride around the old town.", exTr: "Turistler eski şehirde faytonla bir tur attı." },
      { p: "noun", tr: "(tren) vagon", d: "İngiliz İngilizcesinde trende yolcuların oturduğu bölüm; ABD'de buna 'car' denir.", ex: "The first carriage of the train was completely full.", exTr: "Trenin ilk vagonu tamamen doluydu." },
      { p: "noun", tr: "(baby carriage) bebek arabası", d: "'Baby carriage' Amerikan İngilizcesinde bebeğin yatarak taşındığı bebek arabasıdır.", ex: "She pushed the baby carriage slowly through the park.", exTr: "Bebek arabasını parkta yavaşça itiyordu." }
    ]
  },
  "casual": {
    senses: [
      { p: "adjective", tr: "(giyim) rahat, günlük", d: "Resmî olmayan, rahat ve gündelik giyim ya da ortam için kullanılır.", ex: "On Fridays, we can wear casual clothes to the office.", exTr: "Cuma günleri ofise günlük kıyafetle gelebiliyoruz." },
      { p: "adjective", tr: "gelişigüzel, öylesine", d: "Fazla düşünmeden, ilgisizce ya da üstünkörü yapılan.", ex: "He made a casual remark, but she was really hurt.", exTr: "Laf arasında öylesine bir yorum yaptı ama o gerçekten kırıldı." },
      { p: "adjective", tr: "(iş) geçici, düzensiz", d: "Sürekli olmayan, gerektiğinde yapılan iş ya da çalışan için kullanılır.", ex: "He found casual work on a farm during the summer.", exTr: "Yazın bir çiftlikte geçici bir iş buldu." }
    ]
  },
  "chain": {
    senses: [
      { p: "noun", tr: "zincir", d: "Birbirine geçmiş metal halkalardan oluşan uzun dizi.", ex: "My bike chain broke on the way to school.", exTr: "Okula giderken bisikletimin zinciri koptu." },
      { p: "noun", tr: "(mağaza, otel) zinciri", d: "Aynı şirkete ait, aynı adı taşıyan birçok mağaza, restoran ya da otel.", ex: "She works for a big chain of coffee shops.", exTr: "Büyük bir kahve dükkânı zincirinde çalışıyor." }
    ]
  },
  "channel": {
    senses: [
      { p: "noun", tr: "(TV) kanal", d: "Televizyon ya da radyoda belli bir yayın istasyonu.", ex: "Can you switch to the sports channel, please?", exTr: "Spor kanalına geçebilir misin lütfen?" },
      { p: "noun", tr: "(deniz) kanal, boğaz", d: "İki denizi birleştiren doğal ve dar deniz geçidi ya da su yolu.", ex: "The ferry crosses the channel in about ninety minutes.", exTr: "Feribot kanalı yaklaşık doksan dakikada geçiyor." },
      { p: "noun", tr: "(iletişim) yol, kanal", d: "Bilginin ya da şikâyetin iletildiği resmî yol veya yöntem.", ex: "Please make your complaint through the official channels.", exTr: "Lütfen şikâyetinizi resmî kanallardan iletin." }
    ],
    note: "Doğal su yoluna 'channel', insan yapımı kanala 'canal' denir: the English Channel (Manş Denizi), the Panama Canal."
  },
  "chapter": {
    senses: [
      { p: "noun", tr: "(kitap) bölüm", d: "Bir kitabın numaralandırılmış ya da başlıklı bölümlerinden her biri.", ex: "Please read chapter five before the next lesson.", exTr: "Lütfen bir sonraki dersten önce beşinci bölümü okuyun." },
      { p: "noun", tr: "(hayatta) dönem, sayfa", d: "Bir kişinin hayatında ya da tarihte önemli ve ayrı bir dönem.", ex: "Moving abroad was the start of a new chapter in my life.", exTr: "Yurt dışına taşınmak hayatımda yeni bir sayfanın başlangıcıydı." }
    ]
  },
  "cheat": {
    senses: [
      { p: "verb", tr: "kopya çekmek, hile yapmak", d: "Sınavda ya da oyunda kurallara aykırı davranarak haksız avantaj sağlamak.", ex: "Two students were caught cheating in the math exam.", exTr: "İki öğrenci matematik sınavında kopya çekerken yakalandı." },
      { p: "verb", tr: "(cheat on) aldatmak", d: "'Cheat on someone' eşini ya da sevgilisini başkasıyla aldatmak demektir.", ex: "She found out that her boyfriend was cheating on her.", exTr: "Erkek arkadaşının onu aldattığını öğrendi." },
      { p: "verb", tr: "dolandırmak, kazıklamak", d: "Birini kandırarak parasını ya da hakkını almak.", ex: "The shop cheated us by charging twice for the same item.", exTr: "Dükkân aynı ürün için iki kez para alarak bizi kazıkladı." },
      { p: "noun", tr: "hileci, hilekâr", d: "Hile yapan, kuralları çiğneyerek kazanmaya çalışan kişi.", ex: "Nobody wants to play cards with him because he's a cheat.", exTr: "Kimse onunla kâğıt oynamak istemiyor çünkü hilekârın teki." }
    ],
    note: "'Cheat' daha geniştir: her türlü hile yapmayı anlatır; başkasının cevabını yazmak da bir hiledir ve bunun için 'copy' de kullanılır. 'Cheat sheet' kopya kâğıdıdır."
  },
  "cheer": {
    senses: [
      { p: "verb", tr: "tezahürat yapmak", d: "Sevinç ya da destek göstermek için bağırmak ve alkışlamak.", ex: "Thousands of fans cheered as the players came onto the field.", exTr: "Oyuncular sahaya çıkınca binlerce taraftar tezahürat yaptı." },
      { p: "phrasal verb", tr: "(cheer up) neşelendirmek", d: "'Cheer up' üzgün birini neşelendirmek ya da kendisi neşelenmek demektir.", ex: "I bought her some flowers to cheer her up.", exTr: "Onu neşelendirmek için biraz çiçek aldım." }
    ],
    note: "'Cheers!' kadeh kaldırırken şerefe demektir; İngiltere'de gündelik dilde teşekkürler anlamında da kullanılır."
  },
  "chilly": {
    senses: [
      { p: "adjective", tr: "serin, soğukça", d: "Hava ya da yer için hoş olmayacak kadar soğuk.", ex: "Take a sweater because the evenings get chilly in autumn.", exTr: "Sonbaharda akşamlar serinliyor, o yüzden bir kazak al." },
      { p: "adjective", tr: "soğuk, mesafeli", d: "Davranış ya da karşılama için samimiyetsiz, soğuk ve arkadaşça olmayan.", ex: "We got a chilly welcome from our new neighbors.", exTr: "Yeni komşularımız bizi soğuk karşıladı." }
    ]
  },
  "claim": {
    senses: [
      { p: "verb", tr: "iddia etmek", d: "Kanıt göstermeden bir şeyin doğru olduğunu söylemek.", ex: "He claims that he has never been to Paris before.", exTr: "Daha önce hiç Paris'e gitmediğini iddia ediyor." },
      { p: "verb", tr: "talep etmek", d: "Hakkı olan bir şeyi, örneğin parayı ya da tazminatı resmî olarak istemek.", ex: "You can claim the cost of the taxi from your company.", exTr: "Taksi masrafını şirketinden talep edebilirsin." },
      { p: "verb", tr: "(can) almak", d: "Kaza, savaş ya da hastalık için birçok kişinin ölümüne yol açmak.", ex: "The earthquake claimed hundreds of lives.", exTr: "Deprem yüzlerce kişinin hayatına mal oldu." }
    ]
  },
  "climber": {
    senses: [
      { p: "noun", tr: "dağcı, tırmanıcı", d: "Dağlara ya da kayalara tırmanan kişi.", ex: "Two climbers were rescued from the mountain after the storm.", exTr: "Fırtınadan sonra iki dağcı dağdan kurtarıldı." },
      { p: "noun", tr: "sarmaşık, tırmanıcı bitki", d: "Duvar ya da ağaç gibi yüzeylere tutunarak yukarı doğru büyüyen bitki.", ex: "Roses and other climbers cover the walls of the old house.", exTr: "Güller ve diğer sarmaşıklar eski evin duvarlarını kaplıyor." }
    ]
  },
  "collar": {
    senses: [
      { p: "noun", tr: "yaka", d: "Gömlek, ceket gibi giysilerin boyun çevresindeki kısmı.", ex: "There's a coffee stain on the collar of your shirt.", exTr: "Gömleğinin yakasında bir kahve lekesi var." },
      { p: "noun", tr: "tasma", d: "Köpeğin ya da kedinin boynuna takılan kayış.", ex: "The cat's collar has a little bell on it.", exTr: "Kedinin tasmasında küçük bir zil var." },
      { p: "noun", tr: "(tıp) boyunluk", d: "Boyun yaralanmalarında boynu sabit tutmak için takılan destek; 'cervical collar' da denir.", ex: "After the car accident, she had to wear a neck collar.", exTr: "Trafik kazasından sonra boyunluk takmak zorunda kaldı." }
    ],
    note: "'Collarbone' köprücük kemiği (klavikula) demektir."
  },
  "commercial": {
    senses: [
      { p: "adjective", tr: "ticari", d: "Alım satım, ticaret ya da kâr elde etmekle ilgili olan.", ex: "This street has many commercial buildings and few homes.", exTr: "Bu sokakta çok sayıda ticari bina ve az sayıda ev var." },
      { p: "noun", tr: "reklam (filmi)", d: "Televizyon ya da radyoda yayınlanan kısa reklam.", ex: "I hate it when commercials interrupt a good movie.", exTr: "Güzel bir filmin reklamlarla bölünmesinden nefret ediyorum." }
    ]
  },
  "comparative": {
    senses: [
      { p: "adjective", tr: "karşılaştırmalı", d: "Birden fazla şeyi karşılaştırarak inceleyen ya da öyle yapılan.", ex: "She is doing a comparative study of two school systems.", exTr: "İki okul sistemi üzerine karşılaştırmalı bir çalışma yapıyor." },
      { p: "noun", tr: "karşılaştırma derecesi", d: "Sıfat ya da zarfın 'bigger, more expensive' gibi daha fazlasını bildiren biçimi.", ex: "Better is the comparative of good.", exTr: "Better, good kelimesinin karşılaştırma derecesidir." },
      { p: "adjective", tr: "görece, nispi", d: "Başka bir şeye ya da önceki duruma göre değerlendirilen; 'comparative ease' görece kolaylıktır.", ex: "After the busy city, we enjoyed the comparative quiet of the village.", exTr: "Kalabalık şehirden sonra köyün görece sessizliğinin keyfini çıkardık." }
    ]
  },
  "competitor": {
    senses: [
      { p: "noun", tr: "rakip", d: "Aynı pazarda müşteri kazanmak için yarışan şirket ya da kişi.", ex: "Our main competitor has just lowered its prices.", exTr: "Ana rakibimiz fiyatlarını yeni düşürdü." },
      { p: "noun", tr: "yarışmacı", d: "Bir yarışmaya ya da spor müsabakasına katılan kişi.", ex: "More than two hundred competitors took part in the race.", exTr: "Yarışa iki yüzden fazla yarışmacı katıldı." }
    ]
  },
  "compose": {
    senses: [
      { p: "verb", tr: "bestelemek", d: "Bir müzik eserini yaratmak ve notaya dökmek.", ex: "Mozart composed his first piece at the age of five.", exTr: "Mozart ilk eserini beş yaşında besteledi." },
      { p: "verb", tr: "(be composed of) -den oluşmak", d: "'Be composed of' bir bütünün hangi parçalardan oluştuğunu anlatır.", ex: "Water is composed of hydrogen and oxygen.", exTr: "Su, hidrojen ve oksijenden oluşur." },
      { p: "verb", tr: "yazmak, kaleme almak", d: "Bir mektubu, şiiri ya da konuşmayı dikkatle düşünerek yazmak.", ex: "It took me an hour to compose a polite email to my boss.", exTr: "Patronuma kibar bir e-posta yazmak bir saatimi aldı." },
      { p: "verb", tr: "(compose yourself) sakinleşmek", d: "'Compose yourself' heyecan ya da üzüntüden sonra kendini toparlayıp sakinleşmek demektir.", ex: "She took a deep breath to compose herself before the interview.", exTr: "Mülakattan önce kendini toparlamak için derin bir nefes aldı." }
    ]
  },
  "concentrate": {
    senses: [
      { p: "verb", tr: "odaklanmak, dikkatini vermek", d: "Zihnini ve dikkatini tek bir işe ya da konuya yöneltmek; genellikle 'concentrate on' kalıbıyla.", ex: "I can't concentrate on my book with all this noise.", exTr: "Bu gürültüde kitabıma odaklanamıyorum." },
      { p: "verb", tr: "(bir yerde) toplanmak", d: "İnsanların ya da şeylerin belli bir bölgede bir araya toplanması; çoğunlukla edilgen kullanılır.", ex: "Most of the country's population is concentrated in the big cities.", exTr: "Ülke nüfusunun büyük kısmı büyük şehirlerde toplanmıştır." },
      { p: "verb", tr: "(kimya) yoğunlaştırmak, deriştirmek", d: "Bir çözeltideki suyu azaltarak onu daha yoğun, derişik hale getirmek.", ex: "The juice is concentrated by boiling off most of the water.", exTr: "Meyve suyu, içindeki suyun çoğu kaynatılarak buharlaştırılıp yoğunlaştırılır." }
    ],
    note: "Edatı 'on' olur: 'concentrate on your work'; 'concentrate to' yanlıştır."
  },
  "conclude": {
    senses: [
      { p: "verb", tr: "sonucuna varmak", d: "Eldeki bilgileri değerlendirerek bir yargıya ulaşmak; genellikle 'conclude that' kalıbıyla.", ex: "After reading the report, the doctors concluded that surgery was necessary.", exTr: "Raporu okuduktan sonra doktorlar ameliyatın gerekli olduğu sonucuna vardı." },
      { p: "verb", tr: "bitirmek, sona ermek", d: "Bir konuşmayı, toplantıyı ya da etkinliği resmi bir biçimde sona erdirmek.", ex: "The concert concluded with a beautiful song from the whole choir.", exTr: "Konser, tüm koronun söylediği güzel bir şarkıyla sona erdi." },
      { p: "verb", tr: "(anlaşma) imzalamak, akdetmek", d: "Bir anlaşmayı ya da sözleşmeyi görüşmelerden sonra resmen tamamlamak.", ex: "The two countries concluded a trade agreement last year.", exTr: "İki ülke geçen yıl bir ticaret anlaşması imzaladı." }
    ]
  },
  "congress": {
    senses: [
      { p: "noun", tr: "kongre, kurultay", d: "Bir meslek ya da kuruluşun üyelerinin bir araya geldiği büyük resmi toplantı.", ex: "Thousands of surgeons attended the international congress in Istanbul.", exTr: "Binlerce cerrah İstanbul'daki uluslararası kongreye katıldı." },
      { p: "noun", tr: "(ABD) Kongre, yasama meclisi", d: "ABD'de Senato ve Temsilciler Meclisi'nden oluşan yasama organı; büyük harfle yazılır.", ex: "The new law must be approved by Congress before it takes effect.", exTr: "Yeni yasanın yürürlüğe girmesi için Kongre tarafından onaylanması gerekiyor." }
    ],
    note: "ABD'deki yasama organı anlamında büyük harfle ve genellikle 'the' olmadan yazılır: 'Congress passed the bill.'"
  },
  "contrast": {
    senses: [
      { p: "noun", tr: "zıtlık, tezat", d: "İki şey karşılaştırıldığında ortaya çıkan belirgin farklılık.", ex: "There is a big contrast between life in the city and in the village.", exTr: "Şehir hayatı ile köy hayatı arasında büyük bir zıtlık var." },
      { p: "noun", tr: "(görüntü) kontrast", d: "Bir ekranda ya da fotoğrafta açık ve koyu alanlar arasındaki parlaklık farkı.", ex: "Turn up the contrast on the screen so the text is easier to read.", exTr: "Yazının daha kolay okunması için ekranın kontrastını artır." },
      { p: "noun", tr: "(tıp) kontrast madde", d: "Görüntülemede damarların ya da organların daha net görünmesi için verilen madde.", ex: "The patient was given contrast before the CT scan.", exTr: "Hastaya BT taramasından önce kontrast madde verildi." }
    ],
    note: "'In contrast to' ya da 'by contrast' kalıpları 'aksine, buna karşılık' anlamında çok sık kullanılır."
  },
  "count": {
    senses: [
      { p: "verb", tr: "saymak", d: "Sayıları sırayla söylemek ya da bir şeylerin toplam sayısını bulmak.", ex: "Can you count how many chairs we have in the room?", exTr: "Odada kaç sandalye olduğunu sayabilir misin?" },
      { p: "verb", tr: "geçerli olmak, sayılmak", d: "Hesaba katılmak, önemi ya da geçerliliği olmak.", ex: "The first game was just practice, so it doesn't count.", exTr: "İlk oyun sadece antrenmandı, yani sayılmaz." },
      { p: "phrasal verb", tr: "(count on) güvenmek", d: "Birinin yardımına ya da bir şeyin olacağına güvenmek, bel bağlamak.", ex: "You can always count on me if you need help.", exTr: "Yardıma ihtiyacın olursa bana her zaman güvenebilirsin." },
      { p: "noun", tr: "sayım, (kan) sayımı", d: "Sayarak bulunan toplam; tıpta kandaki hücrelerin sayısı için de kullanılır.", ex: "The patient's white blood cell count was higher than normal.", exTr: "Hastanın lökosit sayısı normalden yüksekti." }
    ]
  },
  "cream": {
    senses: [
      { p: "noun", tr: "krema, kaymak", d: "Sütün üstünde toplanan yağlı kısım; tatlılarda ve kahvede kullanılır.", ex: "Would you like some cream in your coffee?", exTr: "Kahvene biraz krema ister misin?" },
      { p: "noun", tr: "krem, merhem", d: "Cilde sürülen yumuşak kıvamlı ilaç ya da kozmetik ürün.", ex: "Put this cream on the rash twice a day.", exTr: "Bu kremi döküntünün üzerine günde iki kez sür." },
      { p: "adjective", tr: "krem rengi", d: "Sarımtırak beyaz, açık bej tonunda olan.", ex: "She wore a cream dress to the wedding.", exTr: "Düğüne krem rengi bir elbise giydi." }
    ]
  },
  "cricket": {
    senses: [
      { p: "noun", tr: "kriket", d: "İki takımın sopa ve topla oynadığı, özellikle İngiltere ve Hindistan'da popüler spor.", ex: "My cousins in London play cricket every weekend in summer.", exTr: "Londra'daki kuzenlerim yazın her hafta sonu kriket oynuyor." },
      { p: "noun", tr: "cırcır böceği", d: "Geceleri kanatlarını sürterek tiz ses çıkaran küçük, zıplayan böcek.", ex: "We could hear crickets singing in the grass all night.", exTr: "Bütün gece çimenlerde cırcır böceklerinin ötüşünü duyabiliyorduk." }
    ]
  },
  "criminal": {
    senses: [
      { p: "noun", tr: "suçlu", d: "Yasaya aykırı bir suç işlemiş ya da suçtan hüküm giymiş kişi.", ex: "The police finally caught the criminal who robbed the bank.", exTr: "Polis sonunda bankayı soyan suçluyu yakaladı." },
      { p: "adjective", tr: "cezai, suçla ilgili", d: "Suçla ya da ceza hukukuyla ilgili; 'criminal record' sabıka kaydı demektir.", ex: "He can't get the job because he has a criminal record.", exTr: "Sabıka kaydı olduğu için o işe giremiyor." },
      { p: "adjective", tr: "(gündelik) çok yanlış, rezalet", d: "Ahlaken çok yanlış ya da kabul edilemez; konuşma dilinde abartıyla kullanılır.", ex: "It's criminal to throw away so much good food.", exTr: "Bu kadar iyi yiyeceği çöpe atmak tam bir rezalet." }
    ]
  },
  "crisp": {
    senses: [
      { p: "adjective", tr: "gevrek, çıtır", d: "Kuru, sert ve ısırınca kolayca kırılan; taze sebze ve meyve için de kullanılır.", ex: "I love these crisp green apples from the market.", exTr: "Pazardaki bu çıtır yeşil elmalara bayılıyorum." },
      { p: "noun", tr: "(İngiliz İngilizcesi) cips", d: "Patatesten yapılan ince, kızarmış atıştırmalık; genellikle çoğul kullanılır.", ex: "Can I have a packet of crisps and a cola?", exTr: "Bir paket cips ve bir kola alabilir miyim?" },
      { p: "adjective", tr: "(hava) serin ve kuru", d: "Havanın soğuk ama kuru, ferah ve berrak olduğunu anlatır.", ex: "We went for a walk on a crisp autumn morning.", exTr: "Serin ve berrak bir sonbahar sabahı yürüyüşe çıktık." }
    ],
    note: "İngiliz İngilizcesinde 'crisps' cips, 'chips' kızarmış patatestir; Amerikan İngilizcesinde 'chips' cips, kızarmış patates ise 'fries' olur."
  },
  "crossroads": {
    senses: [
      { p: "noun", tr: "kavşak, dört yol ağzı", d: "İki ya da daha fazla yolun birbirini kestiği yer.", ex: "Turn left at the next crossroads and you'll see the hospital.", exTr: "Bir sonraki kavşaktan sola dön, hastaneyi göreceksin." },
      { p: "noun", tr: "dönüm noktası", d: "Hayatta ya da bir süreçte önemli bir karar verilmesi gereken an.", ex: "After graduating, she felt she was at a crossroads in her life.", exTr: "Mezun olduktan sonra hayatında bir dönüm noktasında olduğunu hissetti." }
    ],
    note: "Sonundaki -s'ye rağmen tekil olarak da kullanılır: 'a crossroads'."
  },
  "curl": {
    senses: [
      { p: "noun", tr: "bukle, lüle", d: "Kıvrılarak halka biçimini almış saç tutamı.", ex: "The little girl had beautiful blonde curls.", exTr: "Küçük kızın güzel sarı bukleleri vardı." },
      { p: "phrasal verb", tr: "(curl up) kıvrılıp yatmak", d: "Dizlerini karnına çekerek top gibi kıvrılmak; genellikle rahatça uzanmak için.", ex: "The cat curled up on the sofa and fell asleep.", exTr: "Kedi kanepede kıvrılıp uyudu." }
    ]
  },
  "cushion": {
    senses: [
      { p: "noun", tr: "minder, kırlent", d: "Oturmayı ya da yaslanmayı rahatlatan, içi yumuşak dolgulu kılıf.", ex: "She put a soft cushion behind her back.", exTr: "Sırtının arkasına yumuşak bir kırlent koydu." },
      { p: "noun", tr: "(mecaz) güvence, tampon", d: "Beklenmedik kötü durumlara karşı koruma sağlayan para ya da zaman payı.", ex: "We keep some money in the bank as a cushion for emergencies.", exTr: "Acil durumlara karşı güvence olarak bankada biraz para tutuyoruz." }
    ]
  },
  "cut": {
    senses: [
      { p: "verb", tr: "kesmek", d: "Bıçak, makas gibi keskin bir aletle bir şeyi parçalara ayırmak ya da yaralamak.", ex: "I cut my finger while I was slicing tomatoes.", exTr: "Domates doğrarken parmağımı kestim." },
      { p: "verb", tr: "azaltmak, düşürmek", d: "Miktarı, fiyatı ya da harcamayı düşürmek.", ex: "The company plans to cut prices before the holidays.", exTr: "Şirket, tatilden önce fiyatları düşürmeyi planlıyor." },
      { p: "noun", tr: "kesik, yara", d: "Keskin bir şeyle derinin kesilmesiyle oluşan yara.", ex: "Clean the cut and cover it with a bandage.", exTr: "Kesiği temizle ve üstünü bir bandajla kapat." },
      { p: "noun", tr: "pay, hisse", d: "Bir kazançtan ya da paradan birine düşen bölüm.", ex: "The agent takes a ten percent cut of every sale.", exTr: "Aracı her satıştan yüzde on pay alıyor." }
    ],
    note: "Düzensiz fiildir: cut – cut – cut; geçmiş zaman ve üçüncü hali de 'cut' olur."
  },
  "damage": {
    senses: [
      { p: "noun", tr: "hasar, zarar", d: "Bir şeye ya da birine verilen fiziksel ya da başka türden zarar.", ex: "The storm caused serious damage to the roof.", exTr: "Fırtına çatıda ciddi hasara yol açtı." },
      { p: "noun", tr: "(damages) tazminat", d: "Mahkemenin zarar gören kişiye ödenmesine karar verdiği para; çoğul kullanılır.", ex: "The court ordered the company to pay damages to the injured worker.", exTr: "Mahkeme, şirketin yaralanan işçiye tazminat ödemesine hükmetti." }
    ],
    note: "Hasar anlamında sayılamaz: 'a lot of damage' denir; 'damages' ise tazminat demektir."
  },
  "dating": {
    senses: [
      { p: "noun", tr: "flört, biriyle çıkma", d: "Romantik bir ilişki amacıyla biriyle düzenli olarak buluşma.", ex: "Online dating has become very popular in the last ten years.", exTr: "İnternet üzerinden flört son on yılda çok yaygınlaştı." },
      { p: "noun", tr: "yaş tayini, tarihlendirme", d: "Bir nesnenin ya da fosilin ne kadar eski olduğunu bilimsel yöntemlerle belirleme.", ex: "Carbon dating showed that the bones were about 5,000 years old.", exTr: "Karbon yaş tayini, kemiklerin yaklaşık 5.000 yıllık olduğunu gösterdi." }
    ]
  },
  "decay": {
    senses: [
      { p: "noun", tr: "çürüme", d: "Bitki, hayvan ya da yiyecek gibi organik maddenin zamanla bozulup çürümesi.", ex: "The smell of decay came from the old fruit in the bin.", exTr: "Çöpteki eski meyvelerden çürüme kokusu geliyordu." },
      { p: "noun", tr: "(diş) çürük", d: "Dişte bakterilerin yol açtığı mine ve dentin yıkımı; 'tooth decay' diş çürüğüdür.", ex: "Eating too much sugar can lead to tooth decay.", exTr: "Çok fazla şeker yemek diş çürüğüne yol açabilir." },
      { p: "noun", tr: "çöküş, gerileme", d: "Bir binanın, bölgenin ya da toplumun bakımsızlıkla giderek kötüleşmesi.", ex: "The old part of the city has fallen into decay.", exTr: "Şehrin eski bölümü bakımsızlıktan çöküntüye uğradı." }
    ]
  },
  "definite": {
    senses: [
      { p: "adjective", tr: "kesin, belli", d: "Değişmeyecek biçimde kararlaştırılmış ya da şüpheye yer bırakmayan.", ex: "We don't have a definite date for the wedding yet.", exTr: "Düğün için henüz kesin bir tarihimiz yok." },
      { p: "adjective", tr: "(dilbilgisi) belirli", d: "Dilbilgisinde bilinen, belirli bir şeyi gösteren; 'the definite article' belirli tanımlıktır.", ex: "In English, the word 'the' is called the definite article.", exTr: "İngilizcede 'the' kelimesine belirli tanımlık denir." }
    ],
    note: "'Definite' (kesin) ile 'definitely' (kesinlikle) ve 'definitive' (nihai, son) karıştırılmamalı."
  },
  "demo": {
    senses: [
      { p: "noun", tr: "tanıtım, gösterim", d: "Bir ürünün ya da programın nasıl çalıştığını gösteren uygulamalı tanıtım.", ex: "The salesman gave us a quick demo of the new phone.", exTr: "Satıcı bize yeni telefonun kısa bir tanıtımını yaptı." },
      { p: "noun", tr: "demo kaydı", d: "Bir müzisyenin yapımcılara göndermek için hazırladığı deneme kaydı.", ex: "The band sent their demo to several record companies.", exTr: "Grup demo kaydını birkaç plak şirketine gönderdi." },
      { p: "noun", tr: "gösteri yürüyüşü, eylem", d: "Bir şeyi protesto etmek için yapılan toplu yürüyüş; 'demonstration' kelimesinin kısaltması.", ex: "Thousands of students joined the demo outside the parliament.", exTr: "Binlerce öğrenci meclis önündeki eyleme katıldı." }
    ]
  },
  "demonstration": {
    senses: [
      { p: "noun", tr: "gösteri, protesto eylemi", d: "Bir grubun bir konudaki görüşünü ya da itirazını kamuya açık şekilde göstermesi.", ex: "There was a peaceful demonstration against the new law.", exTr: "Yeni yasaya karşı barışçıl bir gösteri yapıldı." },
      { p: "noun", tr: "uygulamalı gösterim", d: "Bir şeyin nasıl yapıldığını ya da çalıştığını yaparak gösterme.", ex: "The nurse gave a demonstration of how to use the inhaler.", exTr: "Hemşire inhalerin nasıl kullanılacağını uygulamalı olarak gösterdi." },
      { p: "noun", tr: "gösterge, kanıt", d: "Bir duygunun ya da niteliğin açıkça ortaya konması.", ex: "The gift was a demonstration of her gratitude.", exTr: "Hediye onun minnettarlığının bir göstergesiydi." }
    ]
  },
  "dependent": {
    senses: [
      { p: "adjective", tr: "bağımlı, muhtaç", d: "Bir şeye ya da birine ihtiyaç duyan, onsuz yapamayan; 'dependent on' kalıbıyla.", ex: "Many elderly people are dependent on their children for help.", exTr: "Pek çok yaşlı insan yardım için çocuklarına muhtaçtır." },
      { p: "adjective", tr: "-e bağlı", d: "Sonucu başka bir şeye göre değişen; 'dependent on' kalıbıyla.", ex: "The price of the trip is dependent on the number of people.", exTr: "Yolculuğun fiyatı kişi sayısına bağlı." },
      { p: "noun", tr: "bakmakla yükümlü olunan kişi", d: "Geçimi bir başkası tarafından sağlanan kişi, özellikle çocuk ya da eş.", ex: "Employees can add their dependents to the health insurance plan.", exTr: "Çalışanlar bakmakla yükümlü oldukları kişileri sağlık sigortasına ekleyebilir." }
    ],
    note: "Edatı 'on' olur: 'dependent on'. İngiliz İngilizcesinde isim hali çoğunlukla 'dependant' diye yazılır."
  },
  "depression": {
    senses: [
      { p: "noun", tr: "depresyon", d: "Uzun süren derin üzüntü, isteksizlik ve umutsuzlukla seyreden ruhsal hastalık.", ex: "He was treated for depression after his wife died.", exTr: "Eşi öldükten sonra depresyon tedavisi gördü." },
      { p: "noun", tr: "ekonomik buhran", d: "Üretimin ve ticaretin uzun süre çok düştüğü, işsizliğin arttığı dönem.", ex: "Millions of people lost their jobs during the Great Depression.", exTr: "Büyük Buhran sırasında milyonlarca insan işini kaybetti." },
      { p: "noun", tr: "(hava) alçak basınç", d: "Meteorolojide yağış ve rüzgâr getiren alçak hava basıncı alanı.", ex: "A depression over the sea will bring heavy rain tomorrow.", exTr: "Denizin üzerindeki alçak basınç yarın şiddetli yağmur getirecek." },
      { p: "noun", tr: "çukur, çöküntü", d: "Bir yüzeyde ya da arazide çevresine göre aşağıda kalan alan.", ex: "Water collected in a small depression in the ground.", exTr: "Su, zemindeki küçük bir çukurda birikti." }
    ]
  },
  "dial": {
    senses: [
      { p: "verb", tr: "(numara) çevirmek, aramak", d: "Telefonda bir numarayı tuşlayarak ya da çevirerek aramak.", ex: "In an emergency, dial 911 for an ambulance.", exTr: "Acil bir durumda ambulans için 911'i ara." },
      { p: "noun", tr: "kadran, ayar düğmesi", d: "Saatte ya da ölçü aletinde sayıların gösterildiği yüz veya ayar yapılan döner düğme.", ex: "Turn the dial on the oven to 180 degrees.", exTr: "Fırının düğmesini 180 dereceye çevir." }
    ],
    note: "İngiliz İngilizcesinde 'dialled, dialling', Amerikan İngilizcesinde 'dialed, dialing' yazılır."
  },
  "disable": {
    senses: [
      { p: "verb", tr: "devre dışı bırakmak", d: "Bir makinenin, sistemin ya da özelliğin çalışmasını durdurmak, kapatmak.", ex: "You can disable the camera in the app's privacy settings.", exTr: "Uygulamanın gizlilik ayarlarından kamerayı devre dışı bırakabilirsin." },
      { p: "verb", tr: "sakat bırakmak", d: "Bir hastalığın ya da yaralanmanın kişinin vücut işlevlerini kalıcı olarak kısıtlaması.", ex: "A serious back injury disabled him for several years.", exTr: "Ciddi bir bel yaralanması onu birkaç yıl boyunca iş göremez hale getirdi." }
    ],
    note: "Engelli bireyler için 'disabled people' ya da 'people with disabilities' denir; 'handicapped' eskimiş ve kırıcı sayılır."
  },
  "discount": {
    senses: [
      { p: "noun", tr: "indirim", d: "Bir ürünün ya da hizmetin normal fiyatından yapılan düşüş.", ex: "Students get a 20 percent discount at the museum.", exTr: "Öğrenciler müzede yüzde 20 indirim alıyor." },
      { p: "verb", tr: "göz ardı etmek, önemsememek", d: "Bir fikri, olasılığı ya da bilgiyi doğru veya önemli saymamak.", ex: "We can't discount the possibility of an infection.", exTr: "Enfeksiyon olasılığını göz ardı edemeyiz." }
    ]
  },
  "discourage": {
    senses: [
      { p: "verb", tr: "cesaretini kırmak", d: "Birinin güvenini ya da hevesini azaltarak umutsuzluğa düşürmek.", ex: "Don't let one bad exam result discourage you.", exTr: "Tek bir kötü sınav sonucunun cesaretini kırmasına izin verme." },
      { p: "verb", tr: "caydırmak, vazgeçirmek", d: "Bir davranışı önlemeye ya da birini bir şeyden alıkoymaya çalışmak; 'discourage from' kalıbıyla.", ex: "The high taxes are meant to discourage people from smoking.", exTr: "Yüksek vergiler insanları sigara içmekten caydırmayı amaçlıyor." }
    ]
  },
  "distant": {
    senses: [
      { p: "adjective", tr: "uzak", d: "Mekân ya da zaman bakımından çok uzakta olan.", ex: "She dreams of travelling to distant countries.", exTr: "Uzak ülkelere seyahat etmeyi hayal ediyor." },
      { p: "adjective", tr: "mesafeli, soğuk", d: "Davranışlarında sıcaklık göstermeyen, duygusal olarak uzak duran.", ex: "He has been quiet and distant since the argument.", exTr: "Tartışmadan beri sessiz ve mesafeli davranıyor." },
      { p: "adjective", tr: "(akraba) uzak", d: "Akrabalık bağı zayıf olan, aile ağacında uzak kalan.", ex: "She is a distant cousin of my mother.", exTr: "O, annemin uzak bir kuzeni." }
    ]
  },
  "dive": {
    senses: [
      { p: "verb", tr: "dalmak, suya atlamak", d: "Başı önde suya atlamak ya da su altında yüzmek.", ex: "The boys dived into the lake from the rocks.", exTr: "Çocuklar kayalardan göle atladı." },
      { p: "verb", tr: "(fiyat) birden düşmek", d: "Fiyatların, değerlerin ya da rakamların hızla ve büyük ölçüde düşmesi.", ex: "Share prices dived sharply after the bad news.", exTr: "Kötü haberin ardından hisse fiyatları birden düştü." }
    ],
    note: "Geçmiş zamanı İngiliz İngilizcesinde 'dived', Amerikan İngilizcesinde çoğunlukla 'dove' olur."
  },
  "drawer": {
    senses: [
      { p: "noun", tr: "çekmece", d: "Masa ya da dolapta ileri geri çekilerek açılan kutu biçimli bölme.", ex: "The scissors are in the top drawer of my desk.", exTr: "Makas, masamın en üst çekmecesinde." },
      { p: "noun", tr: "çizer, resim çizen kişi", d: "Kalemle resim ya da çizim yapan kişi.", ex: "My son is a very good drawer for his age.", exTr: "Oğlum yaşına göre çok iyi resim çiziyor." }
    ]
  },
  "drill": {
    senses: [
      { p: "noun", tr: "matkap, delgi", d: "Tahta, duvar, metal ya da kemikte delik açmaya yarayan döner uçlu alet.", ex: "I need a drill to put up these shelves.", exTr: "Bu rafları takmak için bir matkaba ihtiyacım var." },
      { p: "noun", tr: "tatbikat", d: "Acil bir duruma hazırlık için yapılan uygulamalı deneme.", ex: "We had a fire drill at the hospital this morning.", exTr: "Bu sabah hastanede yangın tatbikatı yaptık." },
      { p: "noun", tr: "alıştırma, dril", d: "Bir beceriyi tekrar yoluyla öğretmek için yapılan alıştırma.", ex: "The teacher gave us a grammar drill on irregular verbs.", exTr: "Öğretmen bize düzensiz fiillerle ilgili bir dilbilgisi alıştırması verdi." }
    ]
  },
  "drop": {
    senses: [
      { p: "verb", tr: "düşürmek, düşmek", d: "Bir şeyin elden kayarak ya da kendiliğinden aşağı düşmesi.", ex: "Be careful not to drop the glasses.", exTr: "Bardakları düşürmemeye dikkat et." },
      { p: "noun", tr: "damla", d: "Bir sıvının küçük, yuvarlak parçası; çoğulu göz damlası gibi ilaçlar için de kullanılır.", ex: "Put two drops in each eye every morning.", exTr: "Her sabah her göze iki damla damlat." },
      { p: "noun", tr: "düşüş, azalma", d: "Miktar, sıcaklık ya da seviyedeki ani azalma.", ex: "There was a sudden drop in her blood pressure.", exTr: "Kan basıncında ani bir düşüş oldu." },
      { p: "verb", tr: "(arabayla) bırakmak", d: "Birini bir yere arabayla götürüp indirmek; çoğunlukla 'drop off' kalıbıyla.", ex: "Can you drop me at the station on your way?", exTr: "Yolun üstündeyse beni istasyonda bırakabilir misin?" }
    ]
  },
  "drown": {
    senses: [
      { p: "verb", tr: "(suda) boğulmak, boğmak", d: "Su altında nefes alamayarak ölmek ya da birinin bu şekilde ölmesine yol açmak.", ex: "A young man drowned while swimming in the river.", exTr: "Nehirde yüzen genç bir adam boğuldu." },
      { p: "phrasal verb", tr: "(drown out) sesi bastırmak", d: "Daha yüksek bir sesin başka bir sesi duyulmaz hale getirmesi.", ex: "The loud music drowned out our conversation in the cafe.", exTr: "Kafedeki yüksek müzik konuşmamızı bastırdı." }
    ],
    note: "'Drown' suda boğularak ölmek demektir; kurtarılan kişi için 'almost drowned' denir. Nefesi kesilerek boğulmak ise 'choke' ya da 'suffocate' olur."
  },
  "dying": {
    senses: [
      { p: "adjective", tr: "ölmek üzere, can çekişen", d: "Ölümü yaklaşmış, yaşamının son evresinde olan.", ex: "The doctor sat with the dying patient through the night.", exTr: "Doktor, ölmek üzere olan hastanın yanında gece boyunca oturdu." },
      { p: "verb", tr: "can atmak, çok istemek", d: "Bir şeyi çok istemek; konuşma dilinde 'be dying to' ya da 'be dying for' kalıbıyla.", ex: "I'm dying to see the photos from your trip!", exTr: "Gezinin fotoğraflarını görmek için can atıyorum!" }
    ],
    note: "'Dying' (die: ölmek) ile 'dyeing' (dye: boyamak) karıştırılmamalı."
  },
  "economy": {
    senses: [
      { p: "noun", tr: "ekonomi", d: "Bir ülkenin ya da bölgenin üretim, ticaret ve para sisteminin bütünü.", ex: "The country's economy grew by three percent last year.", exTr: "Ülke ekonomisi geçen yıl yüzde üç büyüdü." },
      { p: "noun", tr: "tutumluluk, tasarruf", d: "Parayı, zamanı ya da kaynakları dikkatli ve israf etmeden kullanma.", ex: "For reasons of economy, we turn off the heating at night.", exTr: "Tasarruf amacıyla geceleri ısıtmayı kapatıyoruz." },
      { p: "noun", tr: "ekonomi sınıfı", d: "Uçakta en ucuz yolcu sınıfı; 'economy class' da denir.", ex: "We always fly economy to save money.", exTr: "Para biriktirmek için hep ekonomi sınıfında uçuyoruz." }
    ],
    note: "'Economic' ekonomiyle ilgili, 'economical' ise tutumlu, az harcayan demektir."
  },
  "episode": {
    senses: [
      { p: "noun", tr: "(dizi) bölüm", d: "Bir dizinin, radyo programının ya da hikâyenin ayrı ayrı yayımlanan parçalarından biri.", ex: "I watched three episodes of the series last night.", exTr: "Dün gece dizinin üç bölümünü izledim." },
      { p: "noun", tr: "olay, dönem", d: "Bir kişinin yaşamında ya da tarihte ayrıca anılan önemli olay veya kısa dönem.", ex: "That was a difficult episode in my life.", exTr: "O, hayatımın zor bir dönemiydi." },
      { p: "noun", tr: "(tıp) atak, nöbet", d: "Bir hastalığın belirtilerinin ortaya çıktığı ya da şiddetlendiği sınırlı dönem.", ex: "She had another episode of chest pain during the night.", exTr: "Gece boyunca yine bir göğüs ağrısı atağı geçirdi." }
    ]
  },
  "equal": {
    senses: [
      { p: "adjective", tr: "eşit", d: "Sayı, miktar, değer ya da hak bakımından aynı olan.", ex: "Men and women should get equal pay for equal work.", exTr: "Kadınlar ve erkekler eşit iş için eşit ücret almalı." },
      { p: "verb", tr: "etmek, eşit olmak", d: "Matematikte bir işlemin sonucu olmak ya da bir başarıya denk gelmek.", ex: "If you add two and three, it equals five.", exTr: "İki ile üçü toplarsan beş eder." },
      { p: "noun", tr: "eş, dengi", d: "Yetenek, değer ya da konum bakımından başka biriyle aynı düzeyde olan kişi.", ex: "She treats her students as equals, not as children.", exTr: "Öğrencilerine çocuk gibi değil, kendi dengi gibi davranıyor." }
    ],
    note: "İngiliz İngilizcesinde 'equalled', Amerikan İngilizcesinde 'equaled' yazılır."
  },
  "escape": {
    senses: [
      { p: "verb", tr: "kaçmak, firar etmek", d: "Hapisten, tehlikeli ya da kötü bir yerden kurtulup uzaklaşmak.", ex: "Two prisoners escaped from the jail last night.", exTr: "Dün gece iki mahkûm cezaevinden kaçtı." },
      { p: "verb", tr: "kurtulmak, atlatmak", d: "Kötü bir şeyden zarar görmeden ya da az zararla kurtulmak.", ex: "Luckily, the driver escaped serious injury in the crash.", exTr: "Neyse ki sürücü kazayı ciddi bir yaralanma olmadan atlattı." },
      { p: "verb", tr: "(gaz, sıvı) sızmak", d: "Gazın ya da sıvının bir delik veya çatlaktan dışarı çıkması.", ex: "Gas was escaping from a crack in the pipe.", exTr: "Borudaki bir çatlaktan gaz sızıyordu." },
      { p: "verb", tr: "aklına gelmemek", d: "Bir ismin ya da bilginin o an hatırlanamaması; 'escapes me' kalıbıyla.", ex: "I know his face, but his name escapes me.", exTr: "Yüzünü tanıyorum ama adı aklıma gelmiyor." }
    ]
  },
  "establishment": {
    senses: [
      { p: "noun", tr: "kuruluş, işletme", d: "Otel, restoran ya da mağaza gibi bir iş yeri veya kurum.", ex: "This restaurant is one of the oldest establishments in town.", exTr: "Bu restoran, şehrin en eski işletmelerinden biri." },
      { p: "noun", tr: "kurma, tesis etme", d: "Bir kurumun, sistemin ya da ilişkinin kurulması, oluşturulması.", ex: "The establishment of the new hospital took five years.", exTr: "Yeni hastanenin kurulması beş yıl sürdü." },
      { p: "noun", tr: "yerleşik düzen, egemen çevreler", d: "Bir ülkede gücü elinde tutan geleneksel ve etkili kişiler ile kurumlar; 'the Establishment'.", ex: "The young writer often criticized the political establishment.", exTr: "Genç yazar sık sık siyasi düzeni eleştirirdi." }
    ]
  },
  "examiner": {
    senses: [
      { p: "noun", tr: "sınav görevlisi", d: "Bir sınavı hazırlayan, yöneten ya da değerlendiren kişi.", ex: "The examiner asked me to describe a picture.", exTr: "Sınav görevlisi benden bir resmi tarif etmemi istedi." },
      { p: "noun", tr: "denetçi, müfettiş", d: "Bir kurumun hesaplarını, işlemlerini ya da başvurularını resmi olarak inceleyen kişi.", ex: "A bank examiner checked the company's accounts.", exTr: "Bir banka müfettişi şirketin hesaplarını inceledi." },
      { p: "noun", tr: "(ABD) adli tabip", d: "Şüpheli ölümlerde ölüm nedenini belirlemek için otopsi yapan resmi hekim; 'medical examiner'.", ex: "The medical examiner found no signs of violence on the body.", exTr: "Adli tabip cesette herhangi bir şiddet izine rastlamadı." }
    ]
  },
  "exchange": {
    senses: [
      { p: "verb", tr: "değiştirmek, değiş tokuş etmek", d: "Bir şeyi verip karşılığında başka bir şey almak; mağazada ürünü değiştirmek de olur.", ex: "Can I exchange this shirt for a larger size?", exTr: "Bu gömleği daha büyük bir bedenle değiştirebilir miyim?" },
      { p: "noun", tr: "döviz, kambiyo", d: "Bir ülkenin parasını başka ülkenin parasına çevirme; 'exchange rate' döviz kurudur.", ex: "What is the exchange rate for euros today?", exTr: "Bugün avronun döviz kuru ne kadar?" },
      { p: "noun", tr: "borsa", d: "Hisse senetlerinin ya da malların alınıp satıldığı resmi piyasa; 'stock exchange' menkul kıymetler borsasıdır.", ex: "Her company is listed on the stock exchange.", exTr: "Şirketi borsada işlem görüyor." },
      { p: "noun", tr: "değişim programı", d: "Öğrencilerin ya da çalışanların bir süreliğine karşılıklı olarak başka ülkeye gittiği program.", ex: "I spent six months in Spain on a student exchange.", exTr: "Öğrenci değişim programıyla altı ay İspanya'da kaldım." }
    ]
  },
  "exhausted": {
    senses: [
      { p: "adjective", tr: "bitkin, çok yorgun", d: "Fiziksel ya da zihinsel olarak tamamen tükenmiş, son derece yorgun.", ex: "After the night shift, I was completely exhausted.", exTr: "Gece nöbetinden sonra tamamen bitkindim." },
      { p: "adjective", tr: "tükenmiş, bitmiş", d: "Bir kaynağın, malzemenin ya da olasılığın tamamen kullanılıp bitmiş olması.", ex: "When the oil supplies are exhausted, we will need other fuels.", exTr: "Petrol kaynakları tükendiğinde başka yakıtlara ihtiyacımız olacak." }
    ]
  },
  "export": {
    senses: [
      { p: "noun", tr: "ihracat, ihraç malı", d: "Bir ülkenin başka ülkelere sattığı mal ya da hizmet veya bu satış işi.", ex: "Tea is one of the country's main exports.", exTr: "Çay, ülkenin başlıca ihraç ürünlerinden biri." },
      { p: "verb", tr: "(bilgisayar) dışa aktarmak", d: "Bir programdaki verileri başka bir programda kullanılacak biçimde kaydetmek.", ex: "You can export the table as a PDF file.", exTr: "Tabloyu PDF dosyası olarak dışa aktarabilirsin." }
    ]
  },
  "extinct": {
    senses: [
      { p: "adjective", tr: "nesli tükenmiş", d: "Bir hayvan ya da bitki türünün dünyada hiç canlı üyesi kalmamış olması.", ex: "Dinosaurs became extinct about 66 million years ago.", exTr: "Dinozorların nesli yaklaşık 66 milyon yıl önce tükendi." },
      { p: "adjective", tr: "(yanardağ) sönmüş", d: "Bir yanardağın artık etkin olmaması ve bir daha püskürmesinin beklenmemesi.", ex: "The town is built on the side of an extinct volcano.", exTr: "Kasaba, sönmüş bir yanardağın yamacına kurulmuş." }
    ]
  },
  "facility": {
    senses: [
      { p: "noun", tr: "tesis", d: "Belirli bir amaç için yapılmış bina ya da yer, örneğin hastane veya fabrika.", ex: "The new medical facility will open next spring.", exTr: "Yeni sağlık tesisi önümüzdeki bahar açılacak." },
      { p: "noun", tr: "(facilities) olanaklar, imkânlar", d: "Bir yerde kullanıma sunulan donanım ve hizmetler; çoğunlukla çoğul kullanılır.", ex: "The hotel has excellent sports facilities, including a pool.", exTr: "Otelde havuz dahil mükemmel spor olanakları var." },
      { p: "noun", tr: "yatkınlık, beceri", d: "Bir şeyi kolayca yapabilme yeteneği; 'a facility for' kalıbıyla.", ex: "She has a real facility for learning languages.", exTr: "Onun dil öğrenmeye gerçekten yatkınlığı var." }
    ]
  },
  "facing": {
    senses: [
      { p: "verb", tr: "karşı karşıya kalmak", d: "Zor bir durumla, sorunla ya da tehlikeyle yüz yüze olmak.", ex: "The hospital is facing a serious shortage of nurses.", exTr: "Hastane ciddi bir hemşire açığıyla karşı karşıya." },
      { p: "verb", tr: "-e bakan, -e dönük", d: "Bir binanın, odanın ya da kişinin belli bir yöne doğru bakması.", ex: "We booked a room facing the sea.", exTr: "Denize bakan bir oda ayırttık." }
    ]
  },
  "faithful": {
    senses: [
      { p: "adjective", tr: "sadık, vefalı", d: "Bir kişiye, inanca ya da düşünceye bağlılığını sürdüren, ihanet etmeyen.", ex: "He has been a faithful friend for thirty years.", exTr: "Otuz yıldır sadık bir dost." },
      { p: "adjective", tr: "aslına uygun", d: "Bir çevirinin, kopyanın ya da anlatımın aslıyla tam olarak örtüşmesi.", ex: "The film is a faithful adaptation of the novel.", exTr: "Film, romanın aslına sadık bir uyarlaması." },
      { p: "noun", tr: "(the faithful) müminler, inananlar", d: "Bir dine ya da harekete bağlı olan kişiler topluluğu.", ex: "The faithful gathered at the mosque for Friday prayers.", exTr: "Müminler cuma namazı için camide toplandı." }
    ]
  },
  "far": {
    senses: [
      { p: "adverb", tr: "uzak, uzağa", d: "Mekân ya da zaman bakımından büyük bir mesafede.", ex: "How far is the hospital from your house?", exTr: "Hastane evinden ne kadar uzak?" },
      { p: "adverb", tr: "çok daha, fazlasıyla", d: "Karşılaştırmalarda farkı güçlendirir; 'far better' çok daha iyi demektir.", ex: "This new medicine works far better than the old one.", exTr: "Bu yeni ilaç eskisinden çok daha iyi etki ediyor." },
      { p: "adverb", tr: "(so far) şimdiye kadar", d: "Konuşulan ana kadar geçen sürede; 'so far' kalıbıyla kullanılır.", ex: "So far, the patient is responding well to treatment.", exTr: "Hasta şimdiye kadar tedaviye iyi yanıt veriyor." },
      { p: "adjective", tr: "öbür, en uçtaki", d: "İki uçtan daha uzakta olanı; 'the far end' en uç, 'the far side' öbür taraf.", ex: "Our seats were at the far end of the room.", exTr: "Yerlerimiz odanın en ucundaydı." }
    ],
    note: "Olumlu cümlelerde tek başına 'far' yerine çoğunlukla 'a long way' denir: 'It's a long way.' Soru ve olumsuz cümlelerde 'far' doğaldır."
  },
  "feedback": {
    senses: [
      { p: "noun", tr: "geri bildirim", d: "Bir iş ya da performans hakkında verilen değerlendirme ve öneriler.", ex: "My supervisor gave me useful feedback on my presentation.", exTr: "Hocam sunumum hakkında yararlı geri bildirim verdi." },
      { p: "noun", tr: "(ses) cızırtı, ötme", d: "Mikrofonun hoparlörden gelen sesi yeniden alması sonucu oluşan tiz ötme sesi.", ex: "There was loud feedback when he moved the microphone near the speaker.", exTr: "Mikrofonu hoparlöre yaklaştırınca yüksek bir cızırtı oldu." },
      { p: "noun", tr: "(fizyoloji) geri besleme", d: "Bir sürecin sonucunun aynı süreci düzenlemesi; 'negative feedback' negatif geri beslemedir.", ex: "Cortisol controls its own release through negative feedback.", exTr: "Kortizol kendi salınımını negatif geri besleme ile düzenler." }
    ],
    note: "Sayılamaz bir isimdir: 'a feedback' ya da 'feedbacks' denmez; 'some feedback' veya 'a piece of feedback' denir."
  },
  "fetch": {
    senses: [
      { p: "verb", tr: "gidip getirmek", d: "Bir yere gidip birini ya da bir şeyi alıp geri getirmek.", ex: "Could you fetch me a glass of water, please?", exTr: "Bana bir bardak su getirebilir misin lütfen?" },
      { p: "verb", tr: "(fiyat) getirmek, satılmak", d: "Bir şeyin satıldığında belli bir miktarda para kazandırması.", ex: "The old painting fetched over a million dollars at auction.", exTr: "Eski tablo açık artırmada bir milyon dolardan fazlaya satıldı." }
    ],
    note: "'Bring' bir şeyi yanında getirmek, 'fetch' ise gidip alıp geri getirmektir."
  },
  "fighter": {
    senses: [
      { p: "noun", tr: "dövüşçü", d: "Boks gibi dövüş sporları yapan ya da savaşta çarpışan kişi.", ex: "He trained for years to become a professional fighter.", exTr: "Profesyonel bir dövüşçü olmak için yıllarca antrenman yaptı." },
      { p: "noun", tr: "savaş uçağı", d: "Düşman uçaklarına saldırmak için yapılmış hızlı askeri uçak; 'fighter jet' de denir.", ex: "Two fighter jets flew low over the city.", exTr: "İki savaş uçağı şehrin üzerinden alçaktan uçtu." },
      { p: "noun", tr: "mücadeleci, savaşçı", d: "Zorluklara ya da hastalığa karşı pes etmeden mücadele eden kişi.", ex: "My grandmother is a real fighter; she never gives up.", exTr: "Büyükannem gerçek bir savaşçı; asla pes etmez." }
    ]
  },
  "filling": {
    senses: [
      { p: "noun", tr: "(diş) dolgu", d: "Çürük temizlendikten sonra dişteki boşluğu kapatmak için konan madde.", ex: "I need to see the dentist because I lost a filling.", exTr: "Dolgum düştüğü için diş hekimine gitmem gerekiyor." },
      { p: "noun", tr: "(yemek) iç, harç", d: "Böreğin, pastanın ya da sandviçin içine konan malzeme.", ex: "This pie has a delicious apple and cinnamon filling.", exTr: "Bu turtanın elmalı ve tarçınlı nefis bir içi var." }
    ]
  },
  "fitness": {
    senses: [
      { p: "noun", tr: "fiziksel form, kondisyon", d: "Düzenli egzersiz ve sağlıklı yaşamla kazanılan bedensel güç ve dayanıklılık.", ex: "Swimming is a great way to improve your fitness.", exTr: "Yüzmek, kondisyonunu geliştirmenin harika bir yolu." },
      { p: "noun", tr: "uygunluk, yeterlilik", d: "Bir kişinin ya da şeyin belirli bir iş veya amaç için uygun olması.", ex: "The board will decide on his fitness for the job.", exTr: "Kurul, onun bu iş için uygun olup olmadığına karar verecek." }
    ]
  },
  "fixed": {
    senses: [
      { p: "adjective", tr: "sabit, değişmez", d: "Değişmeyen ya da belirli bir yere, miktara bağlanmış olan.", ex: "The bank offers a loan with a fixed interest rate.", exTr: "Banka sabit faizli bir kredi sunuyor." },
      { p: "adjective", tr: "tamir edilmiş, onarılmış", d: "Bozukken onarılıp yeniden çalışır hale getirilmiş.", ex: "Is your car fixed yet, or is it still at the garage?", exTr: "Araban tamir edildi mi, yoksa hâlâ serviste mi?" },
      { p: "adjective", tr: "(maç, seçim) şikeli, hileli", d: "Sonucu önceden gizlice ve hileyle ayarlanmış olan.", ex: "Many fans believed that the match was fixed.", exTr: "Birçok taraftar maçın şikeli olduğuna inanıyordu." }
    ]
  },
  "flood": {
    senses: [
      { p: "noun", tr: "sel, su baskını", d: "Çok yağmur ya da taşan nehir nedeniyle normalde kuru olan yerlerin su altında kalması.", ex: "The flood destroyed hundreds of homes in the valley.", exTr: "Sel, vadideki yüzlerce evi yıktı." },
      { p: "noun", tr: "(mecaz) yağmur, akın", d: "Bir anda gelen çok büyük miktarda şey ya da insan.", ex: "We received a flood of emails after the announcement.", exTr: "Duyurudan sonra yağmur gibi e-posta aldık." }
    ]
  },
  "folk": {
    senses: [
      { p: "noun", tr: "insanlar, ahali", d: "Belirli bir türden ya da bölgeden insanlar; konuşma dilinde 'folks' da kullanılır.", ex: "Country folk are usually very friendly to strangers.", exTr: "Taşralı insanlar yabancılara genellikle çok dostça davranır." },
      { p: "noun", tr: "(folks) aile, anne baba", d: "Amerikan konuşma dilinde kişinin ailesi, özellikle annesi ve babası.", ex: "I'm going home to visit my folks this weekend.", exTr: "Bu hafta sonu ailemi ziyaret etmek için eve gidiyorum." },
      { p: "adjective", tr: "halk (müziği, dansı)", d: "Bir halkın geleneksel kültüründen gelen, kuşaktan kuşağa aktarılan.", ex: "We watched a group performing traditional folk dances.", exTr: "Geleneksel halk oyunları sergileyen bir grubu izledik." }
    ]
  },
  "fond": {
    senses: [
      { p: "adjective", tr: "düşkün, seven", d: "Birini ya da bir şeyi çok seven; 'be fond of' kalıbıyla.", ex: "My grandfather is very fond of his garden.", exTr: "Büyükbabam bahçesine çok düşkündür." },
      { p: "adjective", tr: "(anı) tatlı, güzel", d: "Sevgi ve özlemle hatırlanan; 'fond memories' tatlı anılar demektir.", ex: "I have fond memories of summers at my aunt's house.", exTr: "Teyzemin evinde geçen yazlara dair güzel anılarım var." }
    ],
    note: "Edatı 'of' olur: 'fond of music'; 'fond to' denmez."
  },
  "force": {
    senses: [
      { p: "noun", tr: "güç, kuvvet, zor", d: "Fiziksel güç ya da şiddet; fizikte cisimleri hareket ettiren etki.", ex: "The police had to use force to open the door.", exTr: "Polis kapıyı açmak için zor kullanmak zorunda kaldı." },
      { p: "verb", tr: "zorlamak, mecbur bırakmak", d: "Birini istemediği bir şeyi yapmaya zorlamak.", ex: "Bad weather forced the pilot to land early.", exTr: "Kötü hava pilotu erken inmeye zorladı." },
      { p: "noun", tr: "(askeri) kuvvetler, birlik", d: "Ordu ya da polis gibi düzenli ve silahlı grup; 'armed forces' silahlı kuvvetlerdir.", ex: "He served in the air force for ten years.", exTr: "On yıl hava kuvvetlerinde görev yaptı." },
      { p: "noun", tr: "yürürlük", d: "Bir yasanın ya da kuralın geçerli olması; 'come into force' yürürlüğe girmek demektir.", ex: "The new rules will come into force next month.", exTr: "Yeni kurallar gelecek ay yürürlüğe girecek." }
    ]
  },
  "former": {
    senses: [
      { p: "adjective", tr: "eski, önceki", d: "Daha önce belli bir görevde ya da durumda olmuş ama artık olmayan.", ex: "The former president gave a speech at the university.", exTr: "Eski cumhurbaşkanı üniversitede bir konuşma yaptı." },
      { p: "noun", tr: "(the former) ilki, birincisi", d: "Daha önce sözü edilen iki şeyden ilki; ikincisi için 'the latter' kullanılır.", ex: "Of the two options, I prefer the former.", exTr: "İki seçenekten ilkini tercih ederim." }
    ]
  },
  "formula": {
    senses: [
      { p: "noun", tr: "formül", d: "Matematik ya da kimyada bir kuralı veya bileşimi simgelerle gösteren ifade.", ex: "The chemical formula for water is H2O.", exTr: "Suyun kimyasal formülü H2O'dur." },
      { p: "noun", tr: "yöntem, çözüm yolu", d: "Bir sonuca ulaşmak için izlenen belirli plan ya da yol.", ex: "There is no magic formula for success.", exTr: "Başarının sihirli bir formülü yok." },
      { p: "noun", tr: "bebek maması", d: "Anne sütü yerine bebeklere verilen, toz sütten hazırlanan mama.", ex: "We feed our baby formula at night.", exTr: "Geceleri bebeğimize mama veriyoruz." }
    ],
    note: "Bilimsel metinlerde çoğulu 'formulae', gündelik dilde 'formulas' olur."
  },
  "frequency": {
    senses: [
      { p: "noun", tr: "sıklık", d: "Bir şeyin belirli bir sürede ne kadar sık olduğu ya da tekrarlandığı.", ex: "The frequency of heart attacks increases with age.", exTr: "Kalp krizlerinin sıklığı yaşla birlikte artar." },
      { p: "noun", tr: "frekans", d: "Fizikte ses, ışık ya da radyo dalgasının saniyedeki titreşim sayısı.", ex: "Dogs can hear sounds at a much higher frequency than humans.", exTr: "Köpekler insanlardan çok daha yüksek frekanstaki sesleri duyabilir." }
    ]
  },
  "fuel": {
    senses: [
      { p: "noun", tr: "yakıt", d: "Isı ya da enerji elde etmek için yakılan benzin, kömür, odun gibi madde.", ex: "We need to stop and buy fuel before the motorway.", exTr: "Otoyoldan önce durup yakıt almamız gerekiyor." },
      { p: "verb", tr: "körüklemek, alevlendirmek", d: "Bir duyguyu, tartışmayı ya da durumu daha da güçlendirmek, artırmak.", ex: "His angry comments only fuelled the argument.", exTr: "Onun öfkeli yorumları tartışmayı daha da alevlendirdi." }
    ],
    note: "Geçmiş zamanı İngiliz İngilizcesinde 'fuelled', Amerikan İngilizcesinde 'fueled' yazılır."
  },
  "generation": {
    senses: [
      { p: "noun", tr: "nesil, kuşak", d: "Aşağı yukarı aynı dönemde doğmuş insanların tümü ya da aile içindeki bir basamak.", ex: "Three generations of the family live in the same house.", exTr: "Ailenin üç kuşağı aynı evde yaşıyor." },
      { p: "noun", tr: "üretim, elde etme", d: "Elektrik, ısı ya da enerji gibi bir şeyin üretilmesi.", ex: "Wind is used for the generation of electricity.", exTr: "Rüzgâr, elektrik üretiminde kullanılır." }
    ]
  },
  "gesture": {
    senses: [
      { p: "noun", tr: "el kol hareketi", d: "Bir duyguyu ya da düşünceyi anlatmak için yapılan el, kol veya baş hareketi.", ex: "She made a gesture for me to sit down.", exTr: "Bana oturmamı işaret eden bir hareket yaptı." },
      { p: "noun", tr: "jest, incelik", d: "Duyguları ya da iyi niyeti göstermek için yapılan davranış.", ex: "Sending flowers to the nurses was a kind gesture.", exTr: "Hemşirelere çiçek göndermek nazik bir jestti." }
    ]
  },
  "glorious": {
    senses: [
      { p: "adjective", tr: "(hava) harika, pırıl pırıl", d: "Çok güzel, göz alıcı; özellikle güneşli ve güzel hava için kullanılır.", ex: "We had glorious weather for the whole week.", exTr: "Bütün hafta boyunca harika bir hava vardı." },
      { p: "adjective", tr: "şanlı, görkemli", d: "Büyük başarı ve onur getiren, övgüye layık.", ex: "The team celebrated a glorious victory in the final.", exTr: "Takım finalde kazandığı şanlı zaferi kutladı." }
    ]
  },
  "go": {
    senses: [
      { p: "verb", tr: "gitmek", d: "Bir yerden başka bir yere hareket etmek ya da bir yere doğru yola çıkmak.", ex: "We went to the beach last Sunday.", exTr: "Geçen pazar sahile gittik." },
      { p: "verb", tr: "olmak, hale gelmek", d: "Bir duruma geçmek; özellikle kötü yönde değişmek için kullanılır.", ex: "The milk has gone bad, so don't drink it.", exTr: "Süt bozulmuş, o yüzden içme." },
      { p: "verb", tr: "(iş, olay) geçmek", d: "Bir olayın ya da işin belli bir biçimde sonuçlanması.", ex: "How did the operation go this morning?", exTr: "Bu sabahki ameliyat nasıl geçti?" },
      { p: "noun", tr: "sıra; deneme", d: "Oyunda birinin sırası ya da bir şeyi yapma girişimi; 'have a go' denemek demektir.", ex: "It's your go now, so roll the dice.", exTr: "Şimdi sıra sende, zarı at." }
    ],
    note: "Düzensiz fiildir: go – went – gone. 'Has been' gidip dönmeyi, 'has gone' ise gidip henüz dönmemeyi anlatır."
  },
  "goodness": {
    senses: [
      { p: "exclamation", tr: "vay canına, aman Tanrım", d: "Şaşkınlık, korku ya da rahatlama bildiren ünlem; 'my goodness' şeklinde de kullanılır.", ex: "Goodness, look how much you've grown!", exTr: "Vay canına, bak ne kadar büyümüşsün!" },
      { p: "noun", tr: "iyilik, iyi kalplilik", d: "İyi, dürüst ve yardımsever olma niteliği.", ex: "She helped us out of the goodness of her heart.", exTr: "Bize sırf iyi kalpliliğinden yardım etti." }
    ]
  },
  "grill": {
    senses: [
      { p: "noun", tr: "ızgara", d: "Yiyeceği doğrudan ateşin ya da ısının üzerinde pişirmeye yarayan metal çubuklu düzenek.", ex: "We cooked burgers on the grill in the garden.", exTr: "Bahçedeki ızgarada hamburger pişirdik." },
      { p: "verb", tr: "sorguya çekmek", d: "Birine uzun süre ve ısrarla çok sayıda soru sormak; konuşma dilinde.", ex: "The police grilled him for hours about the robbery.", exTr: "Polis onu soygun hakkında saatlerce sorguya çekti." }
    ]
  },
  "gum": {
    senses: [
      { p: "noun", tr: "sakız", d: "Çiğnemek için yapılan, yutulmayan tatlı ve yumuşak madde; 'chewing gum' da denir.", ex: "Please don't chew gum in the classroom.", exTr: "Lütfen sınıfta sakız çiğneme." },
      { p: "noun", tr: "diş eti", d: "Dişlerin köklerini saran pembe yumuşak doku; genellikle çoğul kullanılır.", ex: "My gums bleed when I brush my teeth.", exTr: "Dişlerimi fırçalarken diş etlerim kanıyor." }
    ],
    note: "Sakız anlamında sayılamaz: 'a piece of gum' denir, 'a gum' denmez."
  },
  "handsome": {
    senses: [
      { p: "adjective", tr: "yakışıklı", d: "Erkekler için çekici ve hoş görünümlü; kadınlar için alımlı, etkileyici anlamında da kullanılır.", ex: "Her brother is tall and handsome.", exTr: "Erkek kardeşi uzun boylu ve yakışıklı." },
      { p: "adjective", tr: "(miktar) yüklü, cömert", d: "Para ya da miktar bakımından beklenenden büyük, bol.", ex: "She made a handsome profit when she sold the flat.", exTr: "Daireyi sattığında yüklü bir kâr elde etti." }
    ]
  },
  "handy": {
    senses: [
      { p: "adjective", tr: "kullanışlı, işe yarar", d: "Kullanımı kolay ve bir işte çok yararlı olan.", ex: "A small first-aid kit is handy to have in the car.", exTr: "Arabada küçük bir ilk yardım çantası bulundurmak çok işe yarar." },
      { p: "adjective", tr: "el altında, yakında", d: "Gerektiğinde hemen ulaşılabilecek kadar yakında olan; 'keep something handy' kalıbıyla.", ex: "Keep your passport handy when you get to the airport.", exTr: "Havalimanına vardığında pasaportunu el altında tut." },
      { p: "adjective", tr: "becerikli, eli yatkın", d: "Elleriyle iş yapmada, özellikle tamirde becerikli; 'handy with' kalıbıyla.", ex: "My dad is very handy with tools.", exTr: "Babam aletleri kullanmada çok beceriklidir." }
    ],
    note: "'Come in handy' ileride işe yaramak demektir: 'This rope might come in handy.'"
  },
  "hop": {
    senses: [
      { p: "verb", tr: "sekmek, zıplamak", d: "Tek ayak üstünde ya da kuş, tavşan gibi küçük sıçramalarla ilerlemek.", ex: "The little bird hopped across the grass.", exTr: "Küçük kuş çimenlerin üzerinde seke seke ilerledi." },
      { p: "verb", tr: "(araca) atlamak, binmek", d: "Bir araca hızla binmek ya da inmek; konuşma dilinde 'hop in' veya 'hop on' kalıbıyla.", ex: "Hop in, and I'll drive you home.", exTr: "Atla, seni eve bırakayım." },
      { p: "noun", tr: "şerbetçiotu", d: "Bira yapımında acılık ve aroma vermek için kullanılan bitki; genellikle çoğul kullanılır.", ex: "Hops give beer its bitter taste.", exTr: "Şerbetçiotu biraya acı tadını verir." }
    ]
  },
  "hopefully": {
    senses: [
      { p: "adverb", tr: "umarım, inşallah", d: "Konuşanın bir şeyin olmasını umduğunu belirtmek için genellikle cümle başında kullanılır.", ex: "Hopefully, the test results will be normal.", exTr: "Umarım test sonuçları normal çıkar." },
      { p: "adverb", tr: "umutla, umut içinde", d: "Umut eden bir tavırla, bir şey bekleyerek.", ex: "The dog looked hopefully at the food on my plate.", exTr: "Köpek tabağımdaki yemeğe umutla baktı." }
    ]
  },
  "hopeless": {
    senses: [
      { p: "adjective", tr: "umutsuz, ümitsiz", d: "Düzelme ya da başarı olasılığı hiç görünmeyen durum için kullanılır.", ex: "The situation seemed hopeless until help finally arrived.", exTr: "Yardım sonunda gelene kadar durum umutsuz görünüyordu." },
      { p: "adjective", tr: "beceriksiz, berbat", d: "Bir işte çok kötü olan, hiç becerisi olmayan; 'hopeless at' kalıbıyla.", ex: "I'm hopeless at remembering people's names.", exTr: "İnsanların isimlerini hatırlamakta berbatım." }
    ]
  },
  "hostess": {
    senses: [
      { p: "noun", tr: "ev sahibesi", d: "Konuklarını ağırlayan, bir parti ya da davet veren kadın.", ex: "Our hostess served a wonderful dinner.", exTr: "Ev sahibemiz harika bir akşam yemeği ikram etti." },
      { p: "noun", tr: "(restoran) karşılama görevlisi", d: "Restoranda müşterileri karşılayıp masalarına yerleştiren kadın görevli.", ex: "The hostess showed us to a table by the window.", exTr: "Karşılama görevlisi bizi pencere kenarındaki bir masaya götürdü." },
      { p: "noun", tr: "(eskimiş) hostes", d: "Uçakta yolculara hizmet eden kadın görevli; bugün 'flight attendant' denir.", ex: "Years ago, my aunt worked as an air hostess.", exTr: "Yıllar önce teyzem hostes olarak çalışmıştı." }
    ],
    note: "Türkçedeki 'hostes' için bugün İngilizcede 'flight attendant' kullanılır; 'air hostess' eskimiş sayılır."
  },
  "humanity": {
    senses: [
      { p: "noun", tr: "insanlık, insanoğlu", d: "Dünyadaki bütün insanlar, bir bütün olarak insan türü.", ex: "Climate change is a serious threat to humanity.", exTr: "İklim değişikliği insanlık için ciddi bir tehdit." },
      { p: "noun", tr: "insaniyet, merhamet", d: "İnsanlara karşı gösterilen şefkat, anlayış ve iyilik.", ex: "The nurses treated the refugees with great humanity.", exTr: "Hemşireler mültecilere büyük bir şefkatle davrandı." },
      { p: "noun", tr: "(the humanities) beşeri bilimler", d: "Edebiyat, tarih ve felsefe gibi insan kültürünü inceleyen bilim dalları; çoğul kullanılır.", ex: "She studied the humanities before going to medical school.", exTr: "Tıp fakültesine girmeden önce beşeri bilimler okudu." }
    ]
  },
  "idol": {
    senses: [
      { p: "noun", tr: "idol, hayranlık duyulan kişi", d: "Çok sevilen ve hayranlıkla örnek alınan ünlü kişi.", ex: "The singer was my idol when I was a teenager.", exTr: "Ergenliğimde o şarkıcı benim idolümdü." },
      { p: "noun", tr: "put", d: "Bir tanrıyı temsil ettiğine inanılarak tapılan heykel ya da resim.", ex: "The ancient people worshipped idols made of stone.", exTr: "Eski insanlar taştan yapılmış putlara taparlardı." }
    ]
  },
  "improper": {
    senses: [
      { p: "adjective", tr: "uygunsuz, yakışıksız", d: "Ahlaka, görgü kurallarına ya da duruma uymayan; yakışık almayan.", ex: "It was improper for the manager to accept expensive gifts from clients.", exTr: "Müdürün müşterilerden pahalı hediyeler kabul etmesi uygunsuzdu." },
      { p: "adjective", tr: "yanlış, usulsüz", d: "Kurallara ya da doğru yönteme uygun olmayan; hatalı biçimde yapılan.", ex: "Improper storage of the vaccine can make it less effective.", exTr: "Aşının yanlış saklanması etkisini azaltabilir." },
      { p: "adjective", tr: "(matematik) bileşik kesir", d: "'Improper fraction' payı paydasından büyük ya da ona eşit olan kesir, yani bileşik kesirdir.", ex: "Seven over four is an improper fraction.", exTr: "Yedi bölü dört bir bileşik kesirdir." }
    ]
  },
  "indicate": {
    senses: [
      { p: "verb", tr: "göstermek, işaret etmek", d: "Bir şeyin varlığını ya da doğruluğunu göstermek; bir yeri eliyle işaret etmek.", ex: "The test results indicate that the infection has cleared.", exTr: "Test sonuçları enfeksiyonun geçtiğini gösteriyor." },
      { p: "verb", tr: "sinyal vermek", d: "(İngiliz İngilizcesi) Araç kullanırken dönüş yönünü sinyal lambasıyla belirtmek.", ex: "Always indicate before you turn left at the junction.", exTr: "Kavşakta sola dönmeden önce mutlaka sinyal ver." },
      { p: "verb", tr: "(tıp) endike olmak", d: "Tıpta bir tedavinin ya da işlemin uygun ve gerekli olduğunu belirtmek; genelde edilgen kullanılır.", ex: "Surgery is indicated if the fracture is displaced.", exTr: "Kırık deplase ise cerrahi endikedir." }
    ],
    note: "Tıpta 'indication' endikasyon, 'contraindication' kontrendikasyon demektir; 'is indicated' kalıbı 'endikedir' diye çevrilir."
  },
  "involved": {
    senses: [
      { p: "adjective", tr: "dahil, ilgili", d: "Bir olayın, işin ya da durumun içinde yer alan, ona katılan.", ex: "Three cars were involved in the accident on the highway.", exTr: "Otoyoldaki kazaya üç araç karıştı." },
      { p: "adjective", tr: "karmaşık, uzun soluklu", d: "Pek çok ayrıntısı ve aşaması olduğu için anlaşılması ya da yapılması zor.", ex: "The application process is quite involved and takes several weeks.", exTr: "Başvuru süreci oldukça karmaşık ve birkaç hafta sürüyor." },
      { p: "adjective", tr: "(biriyle) ilişkisi olan", d: "'Be involved with someone' biriyle romantik bir ilişki içinde olmak anlamına gelir.", ex: "She was involved with a colleague for two years.", exTr: "İki yıl boyunca bir iş arkadaşıyla ilişkisi vardı." }
    ],
    note: "Edatla anlam değişir: 'involved in' bir işe karışmış ya da katılmış, 'involved with someone' biriyle ilişkisi olan demektir."
  },
  "irregular": {
    senses: [
      { p: "adjective", tr: "düzensiz", d: "Belli bir düzene ya da eşit aralıklara uymayan.", ex: "The patient had an irregular heartbeat during the night.", exTr: "Hastanın gece boyunca kalp atışları düzensizdi." },
      { p: "adjective", tr: "(dilbilgisi) kuralsız", d: "Çekimi genel kurala uymayan; örneğin geçmiş zamanı -ed ile yapılmayan fiil.", ex: "Go is an irregular verb because its past form is went.", exTr: "Go düzensiz bir fiildir çünkü geçmiş hali went'tir." },
      { p: "adjective", tr: "biçimsiz, girintili çıkıntılı", d: "Şekli düzgün ya da simetrik olmayan; kenarları girintili çıkıntılı.", ex: "The lesion had irregular borders, so the doctor ordered a biopsy.", exTr: "Lezyonun sınırları düzensiz olduğu için doktor biyopsi istedi." }
    ]
  },
  "irritate": {
    senses: [
      { p: "verb", tr: "sinirlendirmek, kızdırmak", d: "Birini sürekli tekrarlanan bir davranışla rahatsız edip sinirlendirmek.", ex: "My neighbor's loud music really irritates me.", exTr: "Komşumun yüksek sesli müziği beni gerçekten sinirlendiriyor." },
      { p: "verb", tr: "tahriş etmek", d: "Deride, gözde ya da mukozada kızarıklık, kaşıntı veya yanmaya yol açmak.", ex: "This soap can irritate sensitive skin.", exTr: "Bu sabun hassas cildi tahriş edebilir." }
    ]
  },
  "irritated": {
    senses: [
      { p: "adjective", tr: "sinirli, canı sıkkın", d: "Bir şey yüzünden sabrı tükenmiş, hafifçe kızgın.", ex: "She looked irritated when the bus was late again.", exTr: "Otobüs yine geç kalınca sinirli görünüyordu." },
      { p: "adjective", tr: "tahriş olmuş", d: "Kızarmış, kaşınan ya da yanan; özellikle deri ve göz için.", ex: "My eyes are red and irritated from the smoke.", exTr: "Dumandan gözlerim kızardı ve tahriş oldu." }
    ],
    note: "'Irritated' kişinin ne hissettiğini, 'irritating' ise sinir bozan şeyi anlatır: I'm irritated, it's irritating."
  },
  "jelly": {
    senses: [
      { p: "noun", tr: "jöle", d: "(İngiliz İngilizcesi) Meyve suyu ve jelatinle yapılan, titrek kıvamlı tatlı.", ex: "The kids had jelly and ice cream at the party.", exTr: "Çocuklar partide jöle ve dondurma yedi." },
      { p: "noun", tr: "reçel (ABD)", d: "(Amerikan İngilizcesi) Meyve suyundan yapılan, ekmeğe sürülen berrak ve koyu kıvamlı reçel.", ex: "He made a peanut butter and jelly sandwich for lunch.", exTr: "Öğle yemeği için fıstık ezmeli ve reçelli bir sandviç yaptı." },
      { p: "noun", tr: "jel, pelte", d: "Katı ile sıvı arası, yumuşak ve kaygan kıvamdaki madde.", ex: "The frog eggs were covered in a clear jelly.", exTr: "Kurbağa yumurtaları şeffaf, pelte gibi bir maddeyle kaplıydı." }
    ],
    note: "Amerikalıların 'jelly' dediği şey reçele benzer; İngilizlerin jöle tatlısına ABD'de genelde 'Jell-O' denir."
  },
  "jersey": {
    senses: [
      { p: "noun", tr: "forma", d: "Sporcuların giydiği, üzerinde takım renkleri ve numara bulunan üst giysi.", ex: "The players swapped jerseys after the match.", exTr: "Oyuncular maçtan sonra formalarını değiş tokuş etti." },
      { p: "noun", tr: "kazak", d: "(İngiliz İngilizcesi) Yünden örülmüş, başa geçirilerek giyilen kalın üst giysi.", ex: "It's chilly, so put on a warm jersey.", exTr: "Hava serin, o yüzden sıcak bir kazak giy." },
      { p: "noun", tr: "jarse (kumaş)", d: "Esnek, yumuşak ve örme yapılı ince kumaş.", ex: "This dress is made of soft cotton jersey.", exTr: "Bu elbise yumuşak pamuklu jarseden yapılmış." }
    ]
  },
  "jog": {
    senses: [
      { p: "verb", tr: "hafif tempoda koşmak", d: "Spor amacıyla yavaş ve düzenli bir tempoda koşmak.", ex: "She jogs five kilometers along the river three times a week.", exTr: "Haftada üç kez nehir boyunca beş kilometre koşuyor." },
      { p: "verb", tr: "dürtmek, hafifçe çarpmak", d: "Birine ya da bir şeye istemeden ya da dikkat çekmek için hafifçe çarpmak.", ex: "Someone jogged my arm and I spilled my coffee.", exTr: "Biri koluma çarptı ve kahvemi döktüm." },
      { p: "verb", tr: "(hafızayı) tazelemek", d: "'Jog someone's memory' birinin unuttuğu bir şeyi hatırlamasına yardım etmek demektir.", ex: "This old photo might jog your memory about the trip.", exTr: "Bu eski fotoğraf o geziyi hatırlamana yardımcı olabilir." }
    ]
  },
  "juicy": {
    senses: [
      { p: "adjective", tr: "sulu", d: "Meyve ya da et gibi yiyecekler için bol sulu ve lezzetli.", ex: "This steak is tender and very juicy.", exTr: "Bu biftek yumuşak ve çok sulu." },
      { p: "adjective", tr: "ilginç, merak uyandıran", d: "Dedikodu ya da haber için heyecan verici, çoğu zaman skandal içeren.", ex: "She told me some juicy gossip about our new neighbors.", exTr: "Yeni komşularımız hakkında bana çok ilginç dedikodular anlattı." },
      { p: "adjective", tr: "(iş, rol) cazip, kazançlı", d: "Para, fırsat ya da ilgi bakımından çok çekici olan.", ex: "The actor finally got a juicy role in a big film.", exTr: "Oyuncu sonunda büyük bir filmde çok iyi bir rol kaptı." }
    ]
  },
  "jumper": {
    senses: [
      { p: "noun", tr: "kazak (İngiltere)", d: "(İngiliz İngilizcesi) Yünden örülmüş, başa geçirilerek giyilen sıcak üst giysi.", ex: "I'm wearing a thick wool jumper because the office is so cold.", exTr: "Ofis çok soğuk olduğu için kalın yün bir kazak giydim." },
      { p: "noun", tr: "jile elbise (ABD)", d: "(Amerikan İngilizcesi) Bluz ya da tişört üzerine giyilen kolsuz elbise.", ex: "My daughter wore a gray jumper over a white shirt.", exTr: "Kızım beyaz bir gömleğin üstüne gri bir jile elbise giydi." },
      { p: "noun", tr: "atlayıcı (sporcu)", d: "Uzun atlama ya da yüksek atlama gibi dallarda yarışan sporcu.", ex: "She is the best high jumper in her school.", exTr: "Okulunun en iyi yüksek atlamacısı o." }
    ],
    note: "Kazak anlamı İngiliz İngilizcesidir; ABD'de kazağa 'sweater' denir ve 'jumper' kolsuz jile elbise anlamına gelir."
  },
  "kick": {
    senses: [
      { p: "verb", tr: "tekmelemek", d: "Ayakla bir şeye ya da birine sertçe vurmak.", ex: "The horse kicked him in the leg.", exTr: "At bacağına çifte attı." },
      { p: "noun", tr: "keyif, heyecan", d: "Gündelik dilde bir şeyden alınan büyük zevk; 'get a kick out of' kalıbıyla kullanılır.", ex: "My dad gets a real kick out of fixing old cars.", exTr: "Babam eski arabaları tamir etmekten büyük keyif alıyor." },
      { p: "verb", tr: "(alışkanlık) bırakmak", d: "'Kick the habit' kötü bir alışkanlığı, örneğin sigarayı bırakmak demektir.", ex: "He finally kicked the habit after smoking for twenty years.", exTr: "Yirmi yıl sigara içtikten sonra sonunda bu alışkanlığı bıraktı." },
      { p: "phrasal verb", tr: "başlamak (kick off)", d: "'Kick off' bir maçın ya da etkinliğin başlaması veya başlatılması anlamına gelir.", ex: "The match kicks off at eight o'clock tonight.", exTr: "Maç bu akşam saat sekizde başlıyor." }
    ]
  },
  "kindly": {
    senses: [
      { p: "adverb", tr: "kibarca, nazikçe", d: "Nazik, iyi niyetli ve yardımsever bir şekilde.", ex: "The nurse spoke kindly to the frightened child.", exTr: "Hemşire korkmuş çocukla nazikçe konuştu." },
      { p: "adverb", tr: "lütfen (resmi)", d: "Resmi ya da sert bir ricada 'lütfen' anlamında kullanılır.", ex: "Would you kindly turn off your phone during the meeting?", exTr: "Toplantı sırasında lütfen telefonunuzu kapatır mısınız?" },
      { p: "adjective", tr: "sevecen, iyi kalpli", d: "Sıcak, şefkatli ve iyi kalpli; genellikle yaşlı kişiler için kullanılır.", ex: "A kindly old man helped me carry my bags.", exTr: "İyi kalpli yaşlı bir adam çantalarımı taşımama yardım etti." }
    ],
    note: "'Not take kindly to something' bir şeyi hoş karşılamamak demektir: He doesn't take kindly to criticism."
  },
  "knit": {
    senses: [
      { p: "verb", tr: "örmek", d: "Şiş ya da makineyle yünden giysi gibi şeyler yapmak.", ex: "My grandmother knitted me a sweater for my birthday.", exTr: "Büyükannem doğum günüm için bana bir kazak ördü." },
      { p: "verb", tr: "(kemik) kaynamak", d: "Kırık kemik uçlarının birleşip iyileşmesi, kaynaması.", ex: "The broken bone should knit in about six weeks.", exTr: "Kırık kemiğin yaklaşık altı haftada kaynaması beklenir." },
      { p: "verb", tr: "kenetlemek, birbirine bağlamak", d: "Kişileri ya da grupları birbirine sıkıca bağlamak; 'close-knit' sıkı bağlı demektir.", ex: "The tragedy knitted the small community together.", exTr: "Trajedi küçük topluluğu birbirine kenetledi." }
    ],
    note: "Geçmiş hali hem 'knitted' hem 'knit' olabilir; baştaki k okunmaz: /nɪt/."
  },
  "knock": {
    senses: [
      { p: "verb", tr: "(kapı) çalmak", d: "Kapıya ya da bir yüzeye elle vurarak ses çıkarmak.", ex: "Please knock before you come into my room.", exTr: "Lütfen odama girmeden önce kapıyı çal." },
      { p: "verb", tr: "çarpıp düşürmek", d: "İstemeden bir şeye çarpıp onu düşürmek ya da yerinden oynatmak.", ex: "The cat knocked a glass off the table.", exTr: "Kedi masadan bir bardak düşürdü." },
      { p: "noun", tr: "darbe, çarpma", d: "Bir yere çarpma sonucu oluşan darbe; mecazen talihsizlik ya da sarsıntı.", ex: "He took a hard knock to the head during the game.", exTr: "Maç sırasında başına sert bir darbe aldı." },
      { p: "phrasal verb", tr: "nakavt etmek (knock out)", d: "'Knock out' birine vurarak onu bayıltmak ya da bir yarışmadan elemek demektir.", ex: "The boxer knocked out his opponent in the second round.", exTr: "Boksör rakibini ikinci rauntta nakavt etti." }
    ]
  },
  "ladder": {
    senses: [
      { p: "noun", tr: "el merdiveni", d: "İki uzun direk arasına basamaklar takılarak yapılan taşınabilir merdiven.", ex: "Hold the ladder steady while I change the light bulb.", exTr: "Ben ampulü değiştirirken merdiveni sabit tut." },
      { p: "noun", tr: "(çorapta) kaçık", d: "(İngiliz İngilizcesi) İnce çorapta yukarı doğru uzanan kaçmış ilmek çizgisi.", ex: "I've got a ladder in my tights, so I need new ones.", exTr: "Külotlu çorabım kaçmış, yenisini almam lazım." },
      { p: "noun", tr: "basamak, kademe", d: "Kariyerde ya da toplumda adım adım yükselinen hiyerarşi düzeni.", ex: "She worked hard to climb the career ladder.", exTr: "Kariyer basamaklarını tırmanmak için çok çalıştı." }
    ]
  },
  "landing": {
    senses: [
      { p: "noun", tr: "iniş", d: "Uçağın ya da başka bir hava aracının yere inmesi.", ex: "The pilot made a safe landing even though one engine had failed.", exTr: "Motorlardan biri arızalanmasına rağmen pilot güvenli bir iniş yaptı." },
      { p: "noun", tr: "(merdiven) sahanlık", d: "Merdivenin üst ucunda ya da iki kat arasında bulunan düz alan.", ex: "The bathroom is on the landing at the top of the stairs.", exTr: "Banyo merdivenin başındaki sahanlıkta." }
    ]
  },
  "latest": {
    senses: [
      { p: "adjective", tr: "en son, en yeni", d: "Zaman bakımından en son olan; en güncel.", ex: "Have you seen the latest pictures from the wedding?", exTr: "Düğünden gelen en son fotoğrafları gördün mü?" },
      { p: "noun", tr: "en geç (at the latest)", d: "'At the latest' bir şeyin en geç hangi zamana kadar olacağını belirtir.", ex: "Please send me the report by Friday at the latest.", exTr: "Lütfen raporu bana en geç cuma gününe kadar gönder." }
    ],
    note: "'Latest' en yeni demektir. 'Last' bağlama göre bir önceki ya da en son olanı anlatır: her last book bir önceki kitabı da olabilir, son kitabı da. En yenisini açıkça söylemek için 'latest' kullanılır."
  },
  "laundry": {
    senses: [
      { p: "noun", tr: "çamaşır", d: "Yıkanacak ya da yeni yıkanmış giysi, çarşaf ve havlular.", ex: "There's a pile of clean laundry on the bed to fold.", exTr: "Yatağın üstünde katlanacak bir yığın temiz çamaşır var." },
      { p: "noun", tr: "çamaşırhane", d: "Çamaşırların yıkandığı oda ya da bu hizmeti veren işletme.", ex: "The hotel laundry washed and ironed my shirts overnight.", exTr: "Otelin çamaşırhanesi gömleklerimi bir gecede yıkayıp ütüledi." }
    ],
    note: "Çamaşır anlamında sayılamaz: 'laundries' değil 'some laundry' denir; 'do the laundry' çamaşır yıkamak demektir."
  },
  "legal": {
    senses: [
      { p: "adjective", tr: "yasal, meşru", d: "Kanuna uygun olan ya da kanunun izin verdiği, suç sayılmayan.", ex: "Is it legal to drive with headphones in this country?", exTr: "Bu ülkede kulaklıkla araba kullanmak yasal mı?" },
      { p: "adjective", tr: "hukuki", d: "Hukukla ya da hukuk sistemiyle ilgili olan.", ex: "The company is facing legal action from its former employees.", exTr: "Şirket, eski çalışanlarının açtığı davalarla karşı karşıya." }
    ],
    note: "'Legal advice' yasal tavsiye değil hukuki danışmanlıktır; 'take legal action' dava açmak demektir."
  },
  "level": {
    senses: [
      { p: "noun", tr: "seviye, düzey", d: "Bir şeyin miktarı, derecesi ya da yüksekliği.", ex: "Her blood sugar level was higher than normal.", exTr: "Kan şekeri düzeyi normalden yüksekti." },
      { p: "adjective", tr: "düz, yatay", d: "Eğimi ya da çukuru olmayan; yüzeyi tamamen düz.", ex: "Make sure the table is level before you put the glasses on it.", exTr: "Bardakları koymadan önce masanın düz durduğundan emin ol." },
      { p: "adjective", tr: "eşit, berabere", d: "İki şeyin aynı yükseklikte olması ya da yarışta puanların eşit olması.", ex: "The two teams were level at half-time.", exTr: "İki takım devre arasında berabereydi." },
      { p: "verb", tr: "yerle bir etmek", d: "Bir yeri düzleştirmek ya da bir binayı tamamen yıkmak.", ex: "The earthquake levelled many buildings in the old town.", exTr: "Deprem eski şehirdeki birçok binayı yerle bir etti." }
    ]
  },
  "limitation": {
    senses: [
      { p: "noun", tr: "kısıtlama, sınırlama", d: "Bir şeyi sınırlayan kural ya da durum; sınırlama işi.", ex: "There are strict limitations on how much luggage you can carry.", exTr: "Ne kadar bagaj taşıyabileceğine dair sıkı kısıtlamalar var." },
      { p: "noun", tr: "eksiklik, kısıtlılık", d: "Bir kişinin ya da şeyin yetersiz kaldığı nokta; araştırmalarda çalışmanın kısıtlılıkları.", ex: "One limitation of this study is its small sample size.", exTr: "Bu çalışmanın kısıtlılıklarından biri örneklem büyüklüğünün küçük olmasıdır." }
    ]
  },
  "liquid": {
    senses: [
      { p: "noun", tr: "sıvı", d: "Su gibi akabilen, belirli bir şekli olmayan madde.", ex: "Drink plenty of liquids when you have a fever.", exTr: "Ateşin olduğunda bol sıvı tüket." },
      { p: "adjective", tr: "(finans) likit, nakde çevrilebilir", d: "Paraya kolay ve hızlı biçimde çevrilebilen varlıklar için kullanılır.", ex: "Cash and savings accounts are liquid assets.", exTr: "Nakit ve tasarruf hesapları likit varlıklardır." }
    ]
  },
  "live": {
    senses: [
      { p: "verb", tr: "yaşamak, oturmak", d: "Hayatta olmak ya da belli bir yerde ikamet etmek; /lɪv/ diye okunur.", ex: "How long have you lived in this city?", exTr: "Ne zamandır bu şehirde yaşıyorsun?" },
      { p: "adjective", tr: "canlı (yayın, müzik)", d: "Kayıttan değil, gerçekleştiği anda yayımlanan ya da seyirci önünde yapılan; /laɪv/ diye okunur.", ex: "There is live music at the restaurant on Fridays.", exTr: "Restoranda cuma günleri canlı müzik var." },
      { p: "adjective", tr: "elektrikli, akım taşıyan", d: "İçinden elektrik akımı geçen, bu yüzden dokunması tehlikeli olan.", ex: "Don't touch that wire because it's still live.", exTr: "O kabloya dokunma çünkü hâlâ elektrik var." }
    ],
    note: "Fiil /lɪv/ (liv), sıfat /laɪv/ (layv) okunur: 'I live here' ama 'a live show'."
  },
  "locate": {
    senses: [
      { p: "verb", tr: "yerini bulmak, tespit etmek", d: "Bir şeyin ya da birinin tam olarak nerede olduğunu bulmak.", ex: "The GPS helped us locate the hotel quickly.", exTr: "GPS otelin yerini hızlıca bulmamıza yardım etti." },
      { p: "verb", tr: "bulunmak, yer almak", d: "'Be located' bir yerin belli bir konumda bulunması demektir.", ex: "The hospital is located in the city center.", exTr: "Hastane şehir merkezinde bulunuyor." },
      { p: "verb", tr: "kurmak, yerleştirmek", d: "Bir işyerini ya da tesisi belli bir yere kurmak veya taşımak.", ex: "The company decided to locate its new factory near the port.", exTr: "Şirket yeni fabrikasını limanın yakınına kurmaya karar verdi." }
    ]
  },
  "lover": {
    senses: [
      { p: "noun", tr: "sevgili, âşık", d: "Biriyle romantik ilişkisi olan kişi; çoğu zaman gizli ya da evlilik dışı bir ilişkiyi anlatır.", ex: "The novel is about two lovers who cannot be together.", exTr: "Roman, bir arada olamayan iki âşığı anlatıyor." },
      { p: "noun", tr: "(bir şeyin) hayranı, düşkünü", d: "Bir şeyi çok seven, ona büyük ilgi duyan kişi; 'music lover' gibi.", ex: "This book is perfect for animal lovers.", exTr: "Bu kitap hayvanseverler için harika." }
    ],
    note: "'Lover' yoğun ya da gizli bir ilişki çağrıştırır; gündelik dilde sevgili için 'boyfriend', 'girlfriend' ya da 'partner' daha doğaldır."
  },
  "lump": {
    senses: [
      { p: "noun", tr: "topak, parça", d: "Belirli bir şekli olmayan katı parça; ayrıca kesme şeker tanesi.", ex: "Do you take one lump of sugar or two?", exTr: "Bir kesme şeker mi alırsın, iki mi?" },
      { p: "noun", tr: "(tıp) şişlik, kitle", d: "Vücutta elle hissedilen anormal şişlik ya da kitle.", ex: "She found a lump in her breast and saw a doctor.", exTr: "Göğsünde bir kitle fark etti ve doktora gitti." },
      { p: "verb", tr: "bir tutmak (lump together)", d: "'Lump together' farklı şeyleri ya da kişileri ayrım yapmadan aynı gruba koymak demektir.", ex: "You can't lump all teenagers together as lazy.", exTr: "Bütün gençleri tembel diye aynı kefeye koyamazsın." }
    ]
  },
  "mailbox": {
    senses: [
      { p: "noun", tr: "posta kutusu", d: "(Amerikan İngilizcesi) Evin önündeki ya da sokaktaki mektup kutusu.", ex: "We put a new mailbox at the end of the driveway.", exTr: "Garaj yolunun ucuna yeni bir posta kutusu koyduk." },
      { p: "noun", tr: "(e-posta) gelen kutusu", d: "E-posta hesabında gelen iletilerin toplandığı bölüm.", ex: "My mailbox is full, so I need to delete old emails.", exTr: "Gelen kutum dolu, eski e-postaları silmem gerekiyor." }
    ],
    note: "İngiltere'de sokaktaki kutuya 'postbox', kapıdaki mektup yarığına 'letterbox' denir; 'mailbox' daha çok Amerikan kullanımıdır."
  },
  "marble": {
    senses: [
      { p: "noun", tr: "mermer", d: "Cilalanınca parlayan, heykel ve yapılarda kullanılan sert taş.", ex: "The statue is carved from white marble.", exTr: "Heykel beyaz mermerden oyulmuş." },
      { p: "noun", tr: "misket, bilye", d: "Çocukların oyunlarda kullandığı küçük, renkli cam top.", ex: "The children were playing marbles in the yard.", exTr: "Çocuklar avluda misket oynuyordu." }
    ]
  },
  "mend": {
    senses: [
      { p: "verb", tr: "tamir etmek, dikmek", d: "Bozuk ya da yırtık bir şeyi onarıp yeniden kullanılabilir hale getirmek.", ex: "My grandmother mended the torn sleeve of my shirt.", exTr: "Büyükannem gömleğimin yırtık kolunu dikti." },
      { p: "verb", tr: "iyileşmek", d: "Bir yaranın, kırığın ya da hastalığın iyileşmesi; 'on the mend' iyileşmekte demektir.", ex: "My leg is mending well after the operation.", exTr: "Ameliyattan sonra bacağım iyiye gidiyor." },
      { p: "verb", tr: "(ilişkiyi) düzeltmek", d: "Bozulan bir ilişkiyi ya da durumu yeniden iyi hale getirmek.", ex: "They are trying to mend their relationship after the argument.", exTr: "Tartışmadan sonra ilişkilerini düzeltmeye çalışıyorlar." }
    ]
  },
  "mental": {
    senses: [
      { p: "adjective", tr: "zihinsel", d: "Akılla, düşünme ya da hesaplama yeteneğiyle ilgili.", ex: "Doing mental arithmetic keeps your brain active.", exTr: "Akıldan hesap yapmak beynini aktif tutar." },
      { p: "adjective", tr: "ruhsal, psikiyatrik", d: "Akıl sağlığıyla ve ruhsal hastalıklarla ilgili.", ex: "Exercise is good for both physical and mental health.", exTr: "Egzersiz hem beden hem de ruh sağlığı için iyidir." }
    ]
  },
  "messy": {
    senses: [
      { p: "adjective", tr: "dağınık, pis", d: "Düzensiz ve kirli; eşyaların ortalığa saçıldığı.", ex: "Eating spaghetti with small children is always messy.", exTr: "Küçük çocuklarla spagetti yemek her zaman ortalığı batırır." },
      { p: "adjective", tr: "karmaşık, sancılı", d: "Sorunlu, çözülmesi zor ve çoğu zaman duygusal açıdan yıpratıcı.", ex: "They went through a long and messy divorce.", exTr: "Uzun ve sancılı bir boşanma süreci yaşadılar." }
    ]
  },
  "meter": {
    senses: [
      { p: "noun", tr: "sayaç", d: "Kullanılan elektrik, su, gaz miktarını ya da taksi ücretini ölçen cihaz.", ex: "A man came to read the electricity meter this morning.", exTr: "Bu sabah bir adam elektrik sayacını okumaya geldi." },
      { p: "noun", tr: "metre (ABD yazımı)", d: "Uzunluk birimi; İngiliz yazımında 'metre' olarak yazılır.", ex: "She ran the hundred meters in under twelve seconds.", exTr: "Yüz metreyi on iki saniyenin altında koştu." }
    ],
    note: "İngiliz İngilizcesinde uzunluk birimi 'metre', ölçü aleti 'meter' diye yazılır; ABD'de ikisi de 'meter'dır."
  },
  "miserable": {
    senses: [
      { p: "adjective", tr: "perişan, çok mutsuz", d: "Kendini çok kötü, üzgün ve mutsuz hisseden.", ex: "He was miserable for months after his best friend moved away.", exTr: "En yakın arkadaşı taşındıktan sonra aylarca perişan oldu." },
      { p: "adjective", tr: "berbat, iç karartıcı", d: "Hava, yer ya da koşullar için çok kötü ve can sıkıcı.", ex: "It was a cold and miserable day, so we stayed inside.", exTr: "Soğuk ve iç karartıcı bir gündü, o yüzden içeride kaldık." },
      { p: "adjective", tr: "(miktar) çok az, yetersiz", d: "Bir miktarın utanç verici derecede düşük olduğunu anlatır.", ex: "They pay a miserable salary for such hard work.", exTr: "Bu kadar ağır bir iş için çok düşük bir maaş ödüyorlar." }
    ]
  },
  "nasty": {
    senses: [
      { p: "adjective", tr: "kötü, iğrenç", d: "Tadı, kokusu ya da görünüşü hiç hoş olmayan.", ex: "This medicine has a really nasty taste.", exTr: "Bu ilacın tadı gerçekten çok kötü." },
      { p: "adjective", tr: "kaba, kötü niyetli", d: "Başkalarına karşı acımasız, kaba ya da zarar vermek isteyen.", ex: "Why are you being so nasty to your sister?", exTr: "Kız kardeşine neden bu kadar kaba davranıyorsun?" },
      { p: "adjective", tr: "(yara, kaza) ciddi", d: "Yaralanma, kaza ya da hastalık için ciddi ve ağrılı.", ex: "He had a nasty fall and broke his wrist.", exTr: "Kötü bir şekilde düştü ve bileğini kırdı." }
    ]
  },
  "navy": {
    senses: [
      { p: "noun", tr: "deniz kuvvetleri, donanma", d: "Bir ülkenin denizde savaşan askeri gücü ve gemileri.", ex: "My uncle served in the navy for twenty years.", exTr: "Amcam yirmi yıl deniz kuvvetlerinde görev yaptı." },
      { p: "adjective", tr: "lacivert", d: "Koyu mavi renk; 'navy blue' olarak da söylenir.", ex: "He wore a navy suit to the interview.", exTr: "Mülakata lacivert bir takım elbiseyle gitti." }
    ]
  },
  "nuclear": {
    senses: [
      { p: "adjective", tr: "nükleer", d: "Atom çekirdeğinin parçalanması ya da birleşmesiyle elde edilen enerji veya silahla ilgili.", ex: "The country plans to build a new nuclear power station.", exTr: "Ülke yeni bir nükleer santral kurmayı planlıyor." },
      { p: "adjective", tr: "(hücre) çekirdeğe ait", d: "Hücre çekirdeğiyle ilgili; örneğin çekirdek zarı ya da çekirdek DNA'sı.", ex: "The nuclear membrane surrounds the genetic material of the cell.", exTr: "Çekirdek zarı hücrenin genetik materyalini çevreler." },
      { p: "adjective", tr: "çekirdek (aile)", d: "'Nuclear family' yalnızca anne, baba ve çocuklardan oluşan aile demektir.", ex: "The nuclear family is becoming less common in many countries.", exTr: "Çekirdek aile birçok ülkede giderek daha az yaygın hale geliyor." }
    ]
  },
  "occasion": {
    senses: [
      { p: "noun", tr: "özel gün, etkinlik", d: "Kutlama yapılan önemli olay ya da tören.", ex: "She saves her best dress for special occasions.", exTr: "En güzel elbisesini özel günler için saklar." },
      { p: "noun", tr: "sefer, kez", d: "Bir şeyin olduğu belirli zaman ya da durum.", ex: "I've met him on several occasions at conferences.", exTr: "Onunla konferanslarda birkaç kez karşılaştım." },
      { p: "noun", tr: "vesile, sebep", d: "Bir şeyin yapılması için uygun neden ya da fırsat.", ex: "Her promotion was the occasion for a big family dinner.", exTr: "Terfisi büyük bir aile yemeğine vesile oldu." }
    ]
  },
  "occur": {
    senses: [
      { p: "verb", tr: "meydana gelmek, olmak", d: "Bir olayın, özellikle beklenmedik bir şeyin gerçekleşmesi.", ex: "Most accidents occur at home, not on the roads.", exTr: "Kazaların çoğu yollarda değil, evde meydana gelir." },
      { p: "verb", tr: "(aklına) gelmek", d: "'Occur to someone' bir düşüncenin birinin aklına gelmesi demektir.", ex: "It never occurred to me that she might be lonely.", exTr: "Yalnız olabileceği hiç aklıma gelmemişti." },
      { p: "verb", tr: "görülmek, bulunmak", d: "Bir hastalığın, maddenin ya da canlının belli bir yerde veya grupta bulunması.", ex: "This type of fracture occurs mainly in elderly women.", exTr: "Bu tür kırık daha çok yaşlı kadınlarda görülür." }
    ],
    note: "Geçmiş hali çift r ile yazılır: occurred, occurring; isim hali de 'occurrence' şeklindedir."
  },
  "offense": {
    senses: [
      { p: "noun", tr: "suç", d: "Yasaya aykırı davranış; genellikle ağır olmayan suçlar için kullanılır.", ex: "Driving without a license is a serious offense.", exTr: "Ehliyetsiz araç kullanmak ciddi bir suçtur." },
      { p: "noun", tr: "gücenme, kırılma", d: "Birinin söz ya da davranışla incinmesi; 'take offense' alınmak, gücenmek demektir.", ex: "I didn't mean to cause any offense with my joke.", exTr: "Şakamla kimseyi kırmak istemedim." },
      { p: "noun", tr: "(spor) hücum", d: "(Amerikan İngilizcesi) Bir takımda sayı yapmaya çalışan hücum hattı ya da hücum.", ex: "Our team has a strong offense but a weak defense.", exTr: "Takımımızın hücumu güçlü ama savunması zayıf." }
    ],
    note: "Amerikan yazımı 'offense', İngiliz yazımı 'offence'tir; 'No offense' alınma ama, kırılma ama demektir."
  },
  "official": {
    senses: [
      { p: "adjective", tr: "resmi", d: "Bir devlet kurumundan ya da yetkili makamdan gelen, onaylı.", ex: "The official results will be announced tomorrow.", exTr: "Resmi sonuçlar yarın açıklanacak." },
      { p: "noun", tr: "yetkili, görevli", d: "Bir kurumda ya da devlette sorumluluk taşıyan görevli kişi.", ex: "A government official spoke to the press this morning.", exTr: "Bir hükümet yetkilisi bu sabah basına açıklama yaptı." }
    ]
  },
  "opening": {
    senses: [
      { p: "noun", tr: "açılış", d: "Bir yerin, etkinliğin ya da şeyin ilk kez açılması veya başlangıcı.", ex: "Thousands of people attended the opening ceremony of the Olympics.", exTr: "Olimpiyatların açılış törenine binlerce kişi katıldı." },
      { p: "noun", tr: "açıklık, aralık", d: "İçinden geçilebilecek boşluk ya da delik.", ex: "The cat escaped through a small opening in the fence.", exTr: "Kedi çitteki küçük bir aralıktan kaçtı." },
      { p: "noun", tr: "boş kadro, açık pozisyon", d: "Bir işyerinde doldurulmayı bekleyen iş pozisyonu.", ex: "There's an opening for a nurse in the emergency department.", exTr: "Acil serviste boş bir hemşire kadrosu var." }
    ]
  },
  "oral": {
    senses: [
      { p: "adjective", tr: "sözlü", d: "Yazılı olarak değil, konuşarak ve sözle yapılan; sınav ya da anlaşma için.", ex: "The students gave short oral presentations about their projects.", exTr: "Öğrenciler projeleri hakkında kısa sözlü sunumlar yaptı." },
      { p: "adjective", tr: "ağızla ilgili, ağız", d: "Ağızla ilgili; ağız sağlığı ya da ağız boşluğu için kullanılır.", ex: "Good oral hygiene helps prevent gum disease.", exTr: "İyi ağız hijyeni diş eti hastalıklarını önlemeye yardımcı olur." },
      { p: "adjective", tr: "ağızdan (alınan)", d: "İlaçlar için yutularak, ağız yoluyla alınan.", ex: "The doctor prescribed an oral antibiotic for ten days.", exTr: "Doktor on gün boyunca ağızdan alınacak bir antibiyotik yazdı." }
    ]
  },
  "orbit": {
    senses: [
      { p: "noun", tr: "yörünge", d: "Bir gök cisminin başka bir cismin çevresinde izlediği eğri yol.", ex: "The rocket put a new weather satellite into orbit.", exTr: "Roket yeni bir hava durumu uydusunu yörüngeye yerleştirdi." },
      { p: "noun", tr: "(anatomi) göz çukuru, orbita", d: "Kafatasında göz küresini ve çevresindeki yapıları barındıran kemik boşluk.", ex: "The X-ray showed a fracture of the left orbit.", exTr: "Röntgende sol orbitada kırık görüldü." },
      { p: "noun", tr: "etki alanı", d: "Bir kişinin, ülkenin ya da kurumun etkisi altındaki alan.", ex: "The small country remained within the orbit of its powerful neighbor.", exTr: "Küçük ülke güçlü komşusunun etki alanında kalmaya devam etti." }
    ]
  },
  "organ": {
    senses: [
      { p: "noun", tr: "organ", d: "Vücutta belirli bir işlevi gören yapı; kalp, karaciğer ya da böbrek gibi.", ex: "She donated her organs to help other patients.", exTr: "Diğer hastalara yardım etmek için organlarını bağışladı." },
      { p: "noun", tr: "org (müzik aleti)", d: "Borulardan geçen havayla ya da elektronik olarak ses çıkaran tuşlu çalgı.", ex: "He plays the organ at the church every Sunday.", exTr: "Her pazar kilisede org çalıyor." }
    ]
  },
  "out-of-date": {
    senses: [
      { p: "adjective", tr: "eskimiş, güncel olmayan", d: "Artık kullanılmayan ya da güncel bilgileri yansıtmayan.", ex: "We were using an out-of-date map, so we got lost.", exTr: "Eski bir harita kullanıyorduk, o yüzden kaybolduk." },
      { p: "adjective", tr: "süresi dolmuş, tarihi geçmiş", d: "Kullanım ya da geçerlilik süresi geçmiş; belge, kart, ilaç ya da yiyecek için.", ex: "Throw away any out-of-date medicines in the cupboard.", exTr: "Dolaptaki son kullanma tarihi geçmiş ilaçları at." }
    ],
    note: "İsimden önce tireli yazılır (an out-of-date map); yüklem olarak tiresizdir: The map is out of date."
  },
  "overnight": {
    senses: [
      { p: "adverb", tr: "gece boyunca, geceyi geçirerek", d: "Bütün gece süresince ya da geceyi bir yerde geçirerek.", ex: "Can I stay overnight at your place after the party?", exTr: "Partiden sonra geceyi sende geçirebilir miyim?" },
      { p: "adverb", tr: "bir gecede, birdenbire", d: "Çok kısa sürede, beklenmedik biçimde ve aniden.", ex: "She became famous almost overnight after the video.", exTr: "O videodan sonra neredeyse bir gecede ünlü oldu." },
      { p: "adjective", tr: "bir gecelik", d: "Bir gece süren ya da gece boyunca yapılan.", ex: "The patient was kept in hospital for overnight observation.", exTr: "Hasta bir gece gözlem için hastanede tutuldu." }
    ]
  },
  "overweight": {
    senses: [
      { p: "adjective", tr: "fazla kilolu", d: "Sağlıklı sayılan ağırlıktan fazla; tıpta beden kitle indeksi 25 ile 30 arası.", ex: "Being overweight increases the risk of knee arthritis.", exTr: "Fazla kilolu olmak diz artrozu riskini artırır." },
      { p: "adjective", tr: "(bagaj) fazla ağır", d: "İzin verilen ağırlık sınırını aşan; özellikle bavul ve paketler için.", ex: "My suitcase was overweight, so I paid an extra fee.", exTr: "Bavulum fazla ağırdı, o yüzden ek ücret ödedim." }
    ],
    note: "Tıpta 'overweight' fazla kilolu, 'obese' ise obez demektir; ikisi aynı kategori değildir."
  },
  "pack": {
    senses: [
      { p: "verb", tr: "(bavul) hazırlamak, toplamak", d: "Yolculuk için eşyaları bavula ya da çantaya yerleştirmek.", ex: "Have you packed everything for tomorrow's flight?", exTr: "Yarınki uçuş için her şeyi topladın mı?" },
      { p: "noun", tr: "paket", d: "Birlikte satılan aynı türden ürünlerin küçük kutusu ya da paketi.", ex: "I bought a pack of batteries at the supermarket.", exTr: "Süpermarketten bir paket pil aldım." },
      { p: "noun", tr: "sürü", d: "Birlikte avlanan köpek ya da kurt gibi hayvanların oluşturduğu grup.", ex: "A pack of wolves was seen near the village.", exTr: "Köyün yakınında bir kurt sürüsü görüldü." },
      { p: "verb", tr: "tıka basa doldurmak", d: "Bir yeri insanla ya da eşyayla tamamen doldurmak.", ex: "Thousands of fans packed the stadium for the final.", exTr: "Binlerce taraftar final için stadı doldurdu." }
    ]
  },
  "packed": {
    senses: [
      { p: "adjective", tr: "tıklım tıklım", d: "Bir yerin insanlarla tamamen dolu ve çok kalabalık olması.", ex: "The restaurant was packed with tourists on Saturday night.", exTr: "Cumartesi gecesi restoran turistlerle tıklım tıklımdı." },
      { p: "adjective", tr: "(bavulu) toplanmış, hazır", d: "Yolculuk için eşyaları toplanmış ve bavulu hazır olan.", ex: "Are you packed and ready to leave?", exTr: "Bavulunu topladın mı, çıkmaya hazır mısın?" },
      { p: "adjective", tr: "evden hazırlanmış (yemek)", d: "'Packed lunch' evde hazırlanıp okula ya da işe götürülen öğle yemeğidir.", ex: "My son takes a packed lunch to school every day.", exTr: "Oğlum her gün okula beslenme götürüyor." }
    ]
  },
  "paddle": {
    senses: [
      { p: "noun", tr: "kürek (kano)", d: "Kano ya da küçük teknelerde elle tutulan kısa kürek.", ex: "He dropped his paddle and the canoe drifted away.", exTr: "Küreğini düşürdü ve kano akıntıyla uzaklaştı." },
      { p: "verb", tr: "sığ suda yürümek", d: "(İngiliz İngilizcesi) Denizin ya da gölün sığ yerinde yalınayak yürüyüp oynamak.", ex: "The kids paddled in the sea while we sat on the beach.", exTr: "Biz kumsalda otururken çocuklar denizin sığ yerinde oynadı." },
      { p: "noun", tr: "(masa tenisi) raket", d: "(Amerikan İngilizcesi) Masa tenisinde kullanılan küçük, yuvarlak raket.", ex: "Can I borrow your paddle for a game of ping-pong?", exTr: "Bir masa tenisi maçı için raketini ödünç alabilir miyim?" }
    ]
  },
  "palm": {
    senses: [
      { p: "noun", tr: "avuç içi", d: "Elin parmaklar ile bilek arasındaki iç yüzü.", ex: "My palms get sweaty when I speak in public.", exTr: "Topluluk önünde konuşurken avuçlarım terler." },
      { p: "noun", tr: "palmiye", d: "Gövdesi dalsız, tepesinde büyük yaprakları olan sıcak iklim ağacı.", ex: "We relaxed under a palm tree on the beach.", exTr: "Kumsalda bir palmiye ağacının altında dinlendik." }
    ]
  },
  "pass": {
    senses: [
      { p: "verb", tr: "geçmek", d: "Bir şeyin ya da birinin yanından, üstünden veya içinden geçip ilerlemek.", ex: "We passed a small café on our way to the station.", exTr: "İstasyona giderken küçük bir kafenin önünden geçtik." },
      { p: "verb", tr: "(sınavı) geçmek, başarmak", d: "Bir sınavda ya da testte başarılı olmak.", ex: "Did you pass your driving test?", exTr: "Sürücü sınavını geçtin mi?" },
      { p: "verb", tr: "uzatmak, vermek", d: "Bir şeyi elden ele birine vermek ya da uzatmak.", ex: "Could you pass me the salt, please?", exTr: "Tuzu uzatır mısın lütfen?" },
      { p: "noun", tr: "paso, giriş kartı", d: "Bir yere girmeye ya da ulaşımı kullanmaya izin veren belge veya kart.", ex: "You need a pass to enter the building.", exTr: "Binaya girmek için giriş kartına ihtiyacın var." }
    ],
    note: "'Pass away' vefat etmek, 'pass out' bayılmak demektir; sınavı geçmek 'pass', sınavdan kalmak 'fail'dir."
  },
  "peaceful": {
    senses: [
      { p: "adjective", tr: "huzurlu, sakin", d: "Gürültü ve endişeden uzak, sessiz ve rahatlatıcı.", ex: "We spent a peaceful weekend in the mountains.", exTr: "Dağlarda huzurlu bir hafta sonu geçirdik." },
      { p: "adjective", tr: "barışçıl", d: "Şiddet kullanmadan yapılan ya da savaşa karşı olan.", ex: "Thousands of people joined the peaceful protest in the square.", exTr: "Binlerce kişi meydandaki barışçıl gösteriye katıldı." }
    ]
  },
  "peel": {
    senses: [
      { p: "verb", tr: "(kabuğunu) soymak", d: "Meyve ya da sebzenin kabuğunu çıkarmak.", ex: "Peel the carrots and slice them thinly.", exTr: "Havuçları soyup ince ince doğra." },
      { p: "verb", tr: "soyulmak, pul pul dökülmek", d: "Derinin, boyanın ya da bir yüzeyin ince tabakalar halinde kalkması.", ex: "My skin started to peel after I got sunburned.", exTr: "Güneşte yandıktan sonra derim soyulmaya başladı." },
      { p: "noun", tr: "kabuk", d: "Portakal, limon ya da patates gibi meyve ve sebzelerin dış kabuğu.", ex: "Add some grated lemon peel to the cake mixture.", exTr: "Kek karışımına biraz rendelenmiş limon kabuğu ekle." }
    ],
    note: "Meyve kabuğu 'peel', fındık ya da yumurta kabuğu 'shell', ağaç kabuğu ise 'bark' diye ayrılır."
  },
  "pint": {
    senses: [
      { p: "noun", tr: "pint (ölçü birimi)", d: "Sıvılar için ölçü birimi; İngiltere'de yaklaşık 0,57, ABD'de 0,47 litre.", ex: "We need a pint of milk for the recipe.", exTr: "Tarif için yaklaşık yarım litre süte ihtiyacımız var." },
      { p: "noun", tr: "bir bardak bira", d: "(İngiliz İngilizcesi) Gündelik dilde barda içilen bir bardak bira.", ex: "Shall we go for a pint after work?", exTr: "İşten sonra bir bira içmeye gidelim mi?" }
    ]
  },
  "pit": {
    senses: [
      { p: "noun", tr: "çukur", d: "Toprakta kazılmış ya da doğal olarak oluşmuş derin çukur.", ex: "They cooked the meat in a pit filled with hot stones.", exTr: "Eti sıcak taşlarla dolu bir çukurda pişirdiler." },
      { p: "noun", tr: "(meyve) çekirdek", d: "(Amerikan İngilizcesi) Kiraz ya da şeftali gibi meyvelerin ortasındaki tek sert çekirdek.", ex: "Be careful, the cherries still have pits in them.", exTr: "Dikkat et, kirazlar hâlâ çekirdekli." },
      { p: "noun", tr: "maden ocağı", d: "(İngiliz İngilizcesi) Kömür çıkarılan maden ve maden ocağı.", ex: "His grandfather worked in the pit for forty years.", exTr: "Dedesi kırk yıl maden ocağında çalıştı." }
    ],
    note: "İngiltere'de meyve çekirdeğine 'stone' denir; 'armpit' ise koltuk altı demektir."
  },
  "policy": {
    senses: [
      { p: "noun", tr: "politika, ilke", d: "Bir hükümetin, kurumun ya da şirketin uyguladığı yöntem ve kurallar bütünü.", ex: "The hospital has a strict no-smoking policy.", exTr: "Hastanenin sıkı bir sigara yasağı politikası var." },
      { p: "noun", tr: "(sigorta) poliçe", d: "Sigorta şirketiyle yapılan sözleşmeyi gösteren belge.", ex: "Check your insurance policy before you travel abroad.", exTr: "Yurt dışına çıkmadan önce sigorta poliçeni kontrol et." }
    ],
    note: "'Policy' ile 'politics' karıştırılmamalı: politics siyasettir, policy ise belirli bir konudaki uygulama ve kurallardır."
  },
  "polish": {
    senses: [
      { p: "noun", tr: "cila, oje", d: "Bir yüzeyi parlatmak için sürülen madde; 'nail polish' tırnak cilası, yani ojedir.", ex: "She bought red nail polish for the party.", exTr: "Parti için kırmızı oje aldı." },
      { p: "verb", tr: "parlatmak, cilalamak", d: "Bir yüzeyi bez ve cilayla ovarak parlak hale getirmek.", ex: "He polished the old silver spoons until they shone.", exTr: "Eski gümüş kaşıkları parlayana kadar ovdu." },
      { p: "verb", tr: "geliştirmek, ilerletmek", d: "Bir beceriyi ya da metni üzerinde çalışarak daha iyi hale getirmek; 'polish up' da denir.", ex: "I need to polish my English before the interview.", exTr: "Mülakattan önce İngilizcemi geliştirmem lazım." }
    ],
    note: "Büyük harfle 'Polish' /ˈpoʊlɪʃ/ Lehçe ya da Polonyalı demektir; küçük harfli 'polish' /ˈpɒlɪʃ/ cila anlamındadır."
  },
  "positively": {
    senses: [
      { p: "adverb", tr: "olumlu bir şekilde", d: "İyi, olumlu ya da destekleyici bir biçimde.", ex: "Most patients responded positively to the new treatment.", exTr: "Hastaların çoğu yeni tedaviye olumlu yanıt verdi." },
      { p: "adverb", tr: "kesinlikle, düpedüz", d: "Söylenen şeyin doğruluğunu ya da şiddetini vurgulamak için kullanılır.", ex: "The food at that restaurant was positively awful.", exTr: "O restorandaki yemekler düpedüz berbattı." }
    ]
  },
  "possibly": {
    senses: [
      { p: "adverb", tr: "belki, muhtemelen", d: "Bir şeyin olabileceğini ama kesin olmadığını belirtir.", ex: "The meeting will possibly be moved to Thursday.", exTr: "Toplantı belki perşembeye alınır." },
      { p: "adverb", tr: "hiçbir şekilde (olumsuz)", d: "'Can't possibly' gibi olumsuz cümlelerde imkânsızlığı vurgular.", ex: "I can't possibly finish all this work by tomorrow.", exTr: "Bu işin hepsini yarına kadar bitirmem hiçbir şekilde mümkün değil." },
      { p: "adverb", tr: "acaba (rica)", d: "Kibar ricalarda 'could you possibly' kalıbıyla isteği yumuşatır.", ex: "Could you possibly lend me your car this weekend?", exTr: "Acaba bu hafta sonu arabanı bana ödünç verebilir misin?" }
    ]
  },
  "prayer": {
    senses: [
      { p: "noun", tr: "dua", d: "Tanrı'ya yalvarmak, şükretmek ya da bir dilekte bulunmak için söylenen sözler.", ex: "She said a quiet prayer before the operation.", exTr: "Ameliyattan önce sessizce bir dua etti." },
      { p: "noun", tr: "namaz, ibadet", d: "Belli zamanlarda yapılan toplu ya da bireysel ibadet; Müslümanlarda namaz.", ex: "My father goes to the mosque for Friday prayers.", exTr: "Babam cuma namazı için camiye gider." }
    ]
  },
  "prepared": {
    senses: [
      { p: "adjective", tr: "hazırlıklı", d: "Bir duruma karşı önceden hazırlık yapmış olan.", ex: "We weren't prepared for such heavy snow.", exTr: "Böyle yoğun bir kara hazırlıklı değildik." },
      { p: "adjective", tr: "istekli, razı", d: "'Be prepared to' bir şeyi yapmaya gönüllü ya da razı olmak demektir.", ex: "I'm not prepared to wait another hour for him.", exTr: "Onu bir saat daha beklemeye hiç niyetim yok." },
      { p: "adjective", tr: "önceden hazırlanmış", d: "Önceden hazırlanıp yazılmış ya da yapılmış; konuşma veya yemek için.", ex: "The minister read a prepared statement to journalists.", exTr: "Bakan gazetecilere önceden hazırlanmış bir açıklama okudu." }
    ]
  },
  "profile": {
    senses: [
      { p: "noun", tr: "yandan görünüş, profil", d: "Bir kişinin yüzünün ya da bir nesnenin yandan görünüşü.", ex: "The photo shows her face in profile.", exTr: "Fotoğraf yüzünü yandan gösteriyor." },
      { p: "noun", tr: "(hesap) profil sayfası", d: "Bir sitede ya da uygulamada kişiyi tanıtan fotoğraf ve bilgilerin bulunduğu sayfa.", ex: "Don't forget to add a photo to your profile.", exTr: "Profiline fotoğraf eklemeyi unutma." },
      { p: "noun", tr: "tanıtım yazısı", d: "Gazete ya da dergide bir kişiyi veya kurumu anlatan kısa yazı.", ex: "The magazine published a profile of the young surgeon.", exTr: "Dergi genç cerrahı tanıtan bir yazı yayımladı." }
    ]
  },
  "promote": {
    senses: [
      { p: "verb", tr: "terfi ettirmek", d: "Birini işte daha yüksek bir göreve ya da rütbeye yükseltmek.", ex: "She was promoted to head nurse last year.", exTr: "Geçen yıl başhemşireliğe terfi etti." },
      { p: "verb", tr: "tanıtımını yapmak", d: "Bir ürünü, filmi ya da etkinliği satmak veya duyurmak için reklamını yapmak.", ex: "The singer is on tour to promote her new album.", exTr: "Şarkıcı yeni albümünün tanıtımı için turnede." },
      { p: "verb", tr: "desteklemek, teşvik etmek", d: "Bir şeyin gelişmesine, artmasına ya da yayılmasına katkıda bulunmak.", ex: "Regular exercise helps promote healthy sleep.", exTr: "Düzenli egzersiz sağlıklı uykuyu destekler." }
    ]
  },
  "pull": {
    senses: [
      { p: "verb", tr: "çekmek", d: "Bir şeyi kendine doğru ya da arkandan gelecek şekilde güç uygulayarak hareket ettirmek.", ex: "Pull the rope as hard as you can.", exTr: "İpi olabildiğince güçlü çek." },
      { p: "verb", tr: "(kası) incitmek", d: "'Pull a muscle' bir kası aşırı gerip incitmek, kas zorlanması yaşamak demektir.", ex: "I pulled a muscle in my back while lifting a box.", exTr: "Kutu kaldırırken sırtımdaki bir kası incittim." },
      { p: "phrasal verb", tr: "kenara çekmek (pull over)", d: "'Pull over' aracı yolun kenarına çekip durdurmak demektir.", ex: "The police officer told me to pull over.", exTr: "Polis memuru bana kenara çekmemi söyledi." }
    ]
  },
  "purse": {
    senses: [
      { p: "noun", tr: "kadın cüzdanı", d: "(İngiliz İngilizcesi) Kadınların para ve kart taşıdığı küçük cüzdan.", ex: "She took a coin out of her purse.", exTr: "Cüzdanından bir bozuk para çıkardı." },
      { p: "noun", tr: "el çantası", d: "(Amerikan İngilizcesi) Kadınların günlük eşyalarını taşıdığı el ya da omuz çantası.", ex: "She left her purse on the back seat of the car.", exTr: "Çantasını arabanın arka koltuğunda unuttu." }
    ],
    note: "İngiltere'de 'purse' cüzdan, 'handbag' el çantasıdır; ABD'de ise 'purse' el çantası, 'wallet' cüzdandır."
  },
  "push": {
    senses: [
      { p: "verb", tr: "itmek", d: "Bir şeyi elle ya da vücutla kendinden uzaklaştıracak biçimde güç uygulamak.", ex: "Can you help me push the car off the road?", exTr: "Arabayı yoldan çıkarmak için itmeme yardım eder misin?" },
      { p: "verb", tr: "zorlamak, baskı yapmak", d: "Birini bir şeyi yapması için ısrarla sıkıştırmak ya da çok çalıştırmak.", ex: "My parents pushed me to study medicine.", exTr: "Ailem tıp okumam için bana baskı yaptı." },
      { p: "verb", tr: "(düğmeye) basmak", d: "Bir düğmeye ya da tuşa parmakla bastırmak.", ex: "Push the red button to stop the machine.", exTr: "Makineyi durdurmak için kırmızı düğmeye bas." }
    ]
  },
  "puzzle": {
    senses: [
      { p: "noun", tr: "bulmaca, yapboz", d: "Zekâ ya da sabır gerektiren oyun; yapboz ya da kelime bulmacası.", ex: "We spent the evening doing a jigsaw puzzle.", exTr: "Akşamı bir yapboz yaparak geçirdik." },
      { p: "noun", tr: "muamma, bilmece", d: "Anlaşılması ya da açıklanması zor olan durum.", ex: "Why he left so suddenly is still a puzzle to me.", exTr: "Neden bu kadar aniden gittiği benim için hâlâ bir muamma." },
      { p: "verb", tr: "şaşırtmak, kafasını karıştırmak", d: "Birini anlayamadığı bir şeyle şaşkına çevirmek.", ex: "The strange symptoms puzzled the doctors.", exTr: "Tuhaf belirtiler doktorların kafasını karıştırdı." }
    ]
  },
  "quake": {
    senses: [
      { p: "noun", tr: "deprem", d: "Gündelik dilde 'earthquake' kelimesinin kısa hali; yer sarsıntısı.", ex: "Several people were injured in last night's quake.", exTr: "Dün geceki depremde birkaç kişi yaralandı." },
      { p: "verb", tr: "titremek, sarsılmak", d: "Korku, soğuk ya da güçlü bir sarsıntı nedeniyle titremek.", ex: "She was quaking with fear as she opened the letter.", exTr: "Mektubu açarken korkudan titriyordu." }
    ]
  },
  "qualify": {
    senses: [
      { p: "verb", tr: "hak kazanmak", d: "Bir yarışmada ya da başvuruda bir sonraki aşamaya geçmeye hak kazanmak.", ex: "Our team qualified for the World Cup for the first time.", exTr: "Takımımız ilk kez Dünya Kupası'na katılmaya hak kazandı." },
      { p: "verb", tr: "(meslekte) yeterlilik almak", d: "Eğitimini tamamlayıp bir mesleği yapma yetkisi ve diploması kazanmak.", ex: "She qualified as a doctor in 2015.", exTr: "2015'te hekimlik diplomasını aldı." },
      { p: "verb", tr: "(sözüne) kayıt düşmek", d: "Bir ifadeyi daha az kesin hale getirmek için ona açıklama ya da koşul eklemek.", ex: "I'd like to qualify my earlier statement a little.", exTr: "Önceki sözüme küçük bir kayıt düşmek istiyorum." }
    ]
  },
  "railroad": {
    senses: [
      { p: "noun", tr: "demiryolu", d: "(Amerikan İngilizcesi) Trenlerin gittiği raylı yol ve bu sistemi işleten kuruluş.", ex: "The town grew quickly after the railroad was built.", exTr: "Demiryolu yapıldıktan sonra kasaba hızla büyüdü." },
      { p: "verb", tr: "zorla yaptırmak", d: "Birini düşünmesine fırsat vermeden bir şeyi yapmaya zorlamak ya da bir kararı aceleyle geçirmek.", ex: "The workers felt they were railroaded into accepting the deal.", exTr: "İşçiler anlaşmayı kabul etmeye zorlandıklarını hissetti." }
    ],
    note: "İngiliz İngilizcesinde demiryolu için 'railway' denir."
  },
  "reception": {
    senses: [
      { p: "noun", tr: "resepsiyon, danışma", d: "Otel ya da hastane gibi yerlerde ziyaretçilerin karşılandığı kayıt bölümü.", ex: "Ask at reception if you need a taxi to the airport.", exTr: "Havalimanına taksi gerekirse resepsiyona sor." },
      { p: "noun", tr: "karşılanma, tepki", d: "Bir kişiye, fikre ya da esere gösterilen genel tepki.", ex: "The new film got a warm reception from critics.", exTr: "Yeni film eleştirmenlerden sıcak bir ilgi gördü." },
      { p: "noun", tr: "davet, kabul töreni", d: "Bir kutlama ya da önemli bir konuğu karşılamak için verilen resmi davet.", ex: "The wedding reception was held in a lovely garden.", exTr: "Düğün yemeği güzel bir bahçede verildi." },
      { p: "noun", tr: "(sinyal) çekim", d: "Radyo, televizyon ya da telefon sinyalinin alınma kalitesi.", ex: "The reception is terrible in this part of the building.", exTr: "Binanın bu kısmında telefon çok kötü çekiyor." }
    ]
  },
  "reclaim": {
    senses: [
      { p: "verb", tr: "geri almak", d: "Kaybedilen, alınan ya da ödenen bir şeyi resmi yoldan geri istemek ve almak.", ex: "You can reclaim travel costs from your employer.", exTr: "Yol masraflarını işvereninden geri alabilirsin." },
      { p: "verb", tr: "(arazi) kazanmak, ıslah etmek", d: "Denizden, bataklıktan ya da çölden toprak kazanıp kullanılabilir hale getirmek.", ex: "Much of the city was built on land reclaimed from the sea.", exTr: "Şehrin büyük bölümü denizden kazanılan toprak üzerine kurulmuş." },
      { p: "verb", tr: "geri kazanmak", d: "Atık malzemeden yeniden kullanılabilir madde elde etmek.", ex: "The factory reclaims metal from old cars.", exTr: "Fabrika eski arabalardan metal geri kazanıyor." }
    ],
    note: "Havalimanında bagaj alım yeri İngiltere'de 'baggage reclaim', ABD'de 'baggage claim' diye geçer."
  },
  "registration": {
    senses: [
      { p: "noun", tr: "kayıt", d: "Bir kursa, okula ya da etkinliğe adını resmî olarak yazdırma işlemi.", ex: "Online registration for the conference opens next Monday.", exTr: "Konferans için çevrim içi kayıtlar önümüzdeki pazartesi başlıyor." },
      { p: "noun", tr: "(araç) tescil, plaka", d: "Aracın resmî olarak kaydedilmesi; İngiltere'de 'registration number' plaka numarasıdır.", ex: "The police wrote down the car's registration number.", exTr: "Polis arabanın plaka numarasını not aldı." }
    ]
  },
  "release": {
    senses: [
      { p: "verb", tr: "serbest bırakmak", d: "Tutuklu, rehine, hayvan ya da hastanın bir yerden ayrılmasına izin vermek.", ex: "The hostages were released after three days.", exTr: "Rehineler üç gün sonra serbest bırakıldı." },
      { p: "verb", tr: "piyasaya sürmek, yayımlamak", d: "Film, albüm, ürün ya da bilgiyi halka sunmak, çıkarmak.", ex: "The band will release a new album in March.", exTr: "Grup martta yeni bir albüm çıkaracak." },
      { p: "verb", tr: "salmak, salgılamak", d: "Bir maddeyi ya da enerjiyi dışarı vermek; tıpta hormon salgılanması için de kullanılır.", ex: "The body releases adrenaline when you are frightened.", exTr: "Korktuğunuzda vücut adrenalin salgılar." },
      { p: "noun", tr: "basın bülteni", d: "'Press release' kalıbında bir kurumun basına yaptığı resmî yazılı duyurudur.", ex: "The hospital issued a press release about the new unit.", exTr: "Hastane yeni ünite hakkında bir basın bülteni yayımladı." }
    ]
  },
  "rent": {
    senses: [
      { p: "noun", tr: "kira", d: "Bir ev ya da yer için düzenli olarak sahibine ödenen para.", ex: "Our rent goes up by ten percent next year.", exTr: "Kiramız seneye yüzde on artıyor." },
      { p: "verb", tr: "kiralamak (kiracı olarak)", d: "Bir şeyi parasını ödeyerek belirli bir süre kullanmak.", ex: "We rented a car for a week in Italy.", exTr: "İtalya'da bir haftalığına araba kiraladık." },
      { p: "phrasal verb", tr: "kiraya vermek", d: "'Rent out' kalıbıyla, sahip olunan bir şeyi para karşılığı başkasına kullandırmak.", ex: "She rents out her flat to students.", exTr: "Dairesini öğrencilere kiraya veriyor." }
    ],
    note: "'Rent' hem kiralamak hem kiraya vermek olabilir; kiraya vermeyi netleştirmek için 'rent out' ya da İngiltere'de 'let' kullanılır."
  },
  "repay": {
    senses: [
      { p: "verb", tr: "(borç) geri ödemek", d: "Ödünç alınan parayı sahibine geri vermek.", ex: "It took him five years to repay the bank loan.", exTr: "Banka kredisini geri ödemesi beş yılını aldı." },
      { p: "verb", tr: "iyiliğin karşılığını vermek", d: "Birinin yaptığı iyiliğe ya da desteğe karşılık olarak bir şey yapmak.", ex: "How can I ever repay your kindness?", exTr: "İyiliğinizin karşılığını nasıl ödeyebilirim?" }
    ]
  },
  "reserve": {
    senses: [
      { p: "verb", tr: "ayırtmak, rezervasyon yapmak", d: "Masa, oda ya da bileti önceden kendi adına ayırtmak.", ex: "We reserved two seats for the evening show.", exTr: "Akşam gösterisi için iki koltuk ayırttık." },
      { p: "noun", tr: "yedek, stok, rezerv", d: "İhtiyaç anında kullanılmak üzere saklanan miktar; çoğu zaman çoğul 'reserves' biçiminde.", ex: "The country has large oil reserves.", exTr: "Ülkenin büyük petrol rezervleri var." },
      { p: "noun", tr: "yedek oyuncu", d: "Sporda gerekirse oyuna girmek için bekleyen oyuncu.", ex: "He started the match as a reserve but scored twice.", exTr: "Maça yedek olarak başladı ama iki gol attı." },
      { p: "noun", tr: "koruma alanı", d: "'Nature reserve' kalıbında bitki ve hayvanların korunduğu doğal alan.", ex: "We saw rare birds at the nature reserve.", exTr: "Doğa koruma alanında nadir kuşlar gördük." }
    ]
  },
  "respect": {
    senses: [
      { p: "noun", tr: "saygı", d: "Birine ya da bir şeye duyulan değer verme ve hürmet duygusu.", ex: "Children should show respect to their teachers.", exTr: "Çocuklar öğretmenlerine saygı göstermeli." },
      { p: "noun", tr: "açı, bakım, yön", d: "'In this respect' ya da 'in some respects' kalıbında belirli bir açıdan anlamı.", ex: "In some respects, the new plan is better than the old one.", exTr: "Bazı açılardan yeni plan eskisinden daha iyi." },
      { p: "verb", tr: "(kurala, isteğe) uymak", d: "Bir kurala, karara ya da isteğe saygı gösterip onu çiğnememek.", ex: "Please respect the hospital's rules about visiting hours.", exTr: "Lütfen hastanenin ziyaret saatleriyle ilgili kurallarına uyun." }
    ],
    note: "'With respect to' resmî dilde '... ile ilgili olarak' anlamına gelir; saygıyla ilgisi yoktur."
  },
  "respectable": {
    senses: [
      { p: "adjective", tr: "saygın, saygıdeğer", d: "Toplumun düzgün ve dürüst gördüğü, iyi tanınan.", ex: "She wanted a respectable job in a bank.", exTr: "Bankada saygın bir iş istiyordu." },
      { p: "adjective", tr: "makul, fena değil", d: "Miktar ya da kalite bakımından yeterince iyi, kabul edilebilir.", ex: "He got a respectable score on his first exam.", exTr: "İlk sınavından fena olmayan bir puan aldı." }
    ]
  },
  "revise": {
    senses: [
      { p: "verb", tr: "gözden geçirip düzeltmek", d: "Bir metni, planı ya da tahmini değiştirerek düzeltmek ve güncellemek.", ex: "The company revised its sales forecast for next year.", exTr: "Şirket gelecek yılın satış tahminini revize etti." },
      { p: "verb", tr: "(UK) sınava çalışmak, tekrar yapmak", d: "İngiliz İngilizcesinde sınavdan önce öğrenilen konuları yeniden çalışmak.", ex: "I need to revise for my chemistry exam tomorrow.", exTr: "Yarınki kimya sınavım için tekrar yapmam lazım." }
    ],
    note: "Amerikan İngilizcesinde sınava çalışmak için 'review' ya da 'study' denir; orada 'revise' yalnızca düzeltmek anlamındadır."
  },
  "revision": {
    senses: [
      { p: "noun", tr: "düzeltme, değişiklik", d: "Bir metin ya da planda yapılan değişiklik veya gözden geçirme.", ex: "The contract needs a few revisions before we sign it.", exTr: "İmzalamadan önce sözleşmede birkaç düzeltme yapılması gerekiyor." },
      { p: "noun", tr: "(UK) sınav tekrarı", d: "İngiliz İngilizcesinde sınava hazırlanmak için konuları yeniden çalışma.", ex: "I did three hours of revision for my history exam.", exTr: "Tarih sınavım için üç saat tekrar yaptım." },
      { p: "noun", tr: "(cerrahi) revizyon", d: "Önceki bir ameliyatı, örneğin bir protezi, düzeltmek ya da yenilemek için yapılan ameliyat.", ex: "She needed revision surgery on her hip fifteen years later.", exTr: "On beş yıl sonra kalçasından revizyon ameliyatı olması gerekti." }
    ]
  },
  "rocket": {
    senses: [
      { p: "noun", tr: "roket", d: "Uzaya ya da havaya fırlatılan, yakıtla çok hızlı ilerleyen araç.", ex: "The rocket carried a new satellite into space.", exTr: "Roket yeni bir uyduyu uzaya taşıdı." },
      { p: "verb", tr: "(fiyat) fırlamak", d: "Fiyat ya da sayı gibi değerlerin çok kısa sürede hızla yükselmesi.", ex: "House prices have rocketed in the last two years.", exTr: "Ev fiyatları son iki yılda fırladı." },
      { p: "noun", tr: "(UK) roka", d: "Salatalarda kullanılan acımsı yeşil yaprak; Amerikan İngilizcesinde 'arugula' denir.", ex: "I'd like a salad with rocket and tomatoes, please.", exTr: "Roka ve domatesli bir salata istiyorum, lütfen." }
    ]
  },
  "roll": {
    senses: [
      { p: "verb", tr: "yuvarlamak, yuvarlanmak", d: "Bir şeyi döndürerek ilerletmek ya da kendi ekseninde dönerek ilerlemek.", ex: "The coin rolled under the sofa.", exTr: "Bozuk para kanepenin altına yuvarlandı." },
      { p: "noun", tr: "rulo, top", d: "Sarılarak silindir biçimine getirilmiş kâğıt, kumaş ya da film.", ex: "We need another roll of toilet paper.", exTr: "Bir rulo tuvalet kâğıdına daha ihtiyacımız var." },
      { p: "noun", tr: "küçük ekmek", d: "Tek kişilik küçük yuvarlak ekmek; içine malzeme konarak sandviç yapılır.", ex: "I had a cheese roll for lunch.", exTr: "Öğle yemeğinde peynirli bir sandviç yedim." },
      { p: "noun", tr: "yoklama listesi", d: "Bir gruptaki kişilerin isim listesi; 'call the roll' yoklama almak demektir.", ex: "The teacher called the roll at nine o'clock.", exTr: "Öğretmen saat dokuzda yoklama aldı." }
    ]
  },
  "romance": {
    senses: [
      { p: "noun", tr: "aşk ilişkisi", d: "İki kişi arasındaki romantik, çoğu zaman heyecanlı ve kısa süreli ilişki.", ex: "Their romance began at a friend's wedding.", exTr: "Aşkları bir arkadaşlarının düğününde başladı." },
      { p: "noun", tr: "aşk romanı", d: "Konusu aşk olan roman ya da film türü.", ex: "She loves reading romances on the beach.", exTr: "Plajda aşk romanları okumaya bayılır." },
      { p: "noun", tr: "romantizm, büyü", d: "Bir yere ya da duruma ait heyecan verici, gizemli ve çekici hava.", ex: "I love the romance of old train journeys.", exTr: "Eski tren yolculuklarının romantizmine bayılırım." }
    ]
  },
  "rotten": {
    senses: [
      { p: "adjective", tr: "çürük, çürümüş", d: "Bozulup kokmuş, yenmeyecek ya da kullanılamayacak hâle gelmiş.", ex: "The wooden floor was rotten and dangerous.", exTr: "Ahşap zemin çürümüştü ve tehlikeliydi." },
      { p: "adjective", tr: "berbat, çok kötü", d: "Gündelik dilde çok kötü; 'feel rotten' kendini çok kötü hissetmektir.", ex: "I feel rotten, so I'm staying in bed today.", exTr: "Kendimi berbat hissediyorum, o yüzden bugün yatakta kalıyorum." }
    ]
  },
  "rubber": {
    senses: [
      { p: "noun", tr: "kauçuk, lastik", d: "Ağaç özünden ya da yapay olarak elde edilen esnek, su geçirmez madde.", ex: "Car tyres are made mostly of rubber.", exTr: "Araba lastikleri çoğunlukla kauçuktan yapılır." },
      { p: "noun", tr: "(UK) silgi", d: "Kurşun kalem izini silmeye yarayan küçük nesne; Amerikan İngilizcesinde 'eraser' denir.", ex: "Can I borrow your rubber for a moment?", exTr: "Silgini biraz ödünç alabilir miyim?" }
    ]
  },
  "runway": {
    senses: [
      { p: "noun", tr: "(havalimanı) pist", d: "Uçakların kalkış ve iniş yaptığı uzun, düz yol.", ex: "Our plane waited on the runway for an hour.", exTr: "Uçağımız pistte bir saat bekledi." },
      { p: "noun", tr: "podyum", d: "Defilede mankenlerin kıyafetleri sergilerken yürüdüğü uzun sahne.", ex: "The models walked down the runway in summer dresses.", exTr: "Mankenler yazlık elbiselerle podyumda yürüdü." }
    ]
  },
  "sample": {
    senses: [
      { p: "noun", tr: "örnek, numune", d: "İncelenmek ya da test edilmek üzere alınan küçük miktar; tıpta kan, idrar örneği.", ex: "The nurse took a blood sample from my arm.", exTr: "Hemşire kolumdan kan örneği aldı." },
      { p: "noun", tr: "deneme ürünü, tadımlık", d: "Müşteriye denemesi için ücretsiz verilen küçük ürün.", ex: "The shop was giving out free samples of cheese.", exTr: "Dükkân bedava peynir tadımlıkları dağıtıyordu." },
      { p: "noun", tr: "(araştırma) örneklem", d: "Bir araştırmada bütün toplumu temsil etmek üzere seçilen kişi grubu.", ex: "The study used a sample of 500 adults.", exTr: "Çalışmada 500 yetişkinden oluşan bir örneklem kullanıldı." },
      { p: "verb", tr: "tadına bakmak, denemek", d: "Bir yiyeceği ya da deneyimi az miktarda tadarak denemek.", ex: "You can sample local dishes at the market.", exTr: "Pazarda yöresel yemeklerin tadına bakabilirsiniz." }
    ]
  },
  "scan": {
    senses: [
      { p: "verb", tr: "göz gezdirmek", d: "Bir metni ya da yeri belirli bir şeyi aramak için hızla gözden geçirmek.", ex: "I quickly scanned the list for my name.", exTr: "Adımı bulmak için listeye hızla göz gezdirdim." },
      { p: "verb", tr: "(tarayıcıyla) taramak", d: "Bir belgeyi ya da resmi makineyle dijital hâle getirip bilgisayara aktarmak.", ex: "Could you scan this form and email it to me?", exTr: "Bu formu tarayıp bana e-postayla gönderebilir misin?" },
      { p: "noun", tr: "(tıp) görüntüleme, tarama", d: "BT, MR ya da ultrason gibi cihazlarla vücudun içinin görüntülenmesi.", ex: "The doctor ordered a brain scan after the accident.", exTr: "Doktor kazadan sonra beyin görüntülemesi istedi." }
    ],
    note: "'Scan' tek başına cihazı belirtmez: 'CT scan' BT, 'MRI scan' MR, 'ultrasound scan' ultrason demektir."
  },
  "scenery": {
    senses: [
      { p: "noun", tr: "manzara", d: "Bir bölgenin dağ, orman, deniz gibi doğal görünümü.", ex: "We stopped the car to enjoy the mountain scenery.", exTr: "Dağ manzarasının tadını çıkarmak için arabayı durdurduk." },
      { p: "noun", tr: "(tiyatro) dekor", d: "Sahnede oyunun geçtiği yeri canlandıran boyalı arka plan ve eşyalar.", ex: "The students painted the scenery for the school play.", exTr: "Öğrenciler okul oyununun dekorunu boyadı." }
    ],
    note: "'Scenery' sayılamaz: 'a scenery' ya da 'sceneries' denmez; tek bir görüntü için 'a view' kullanılır."
  },
  "scooter": {
    senses: [
      { p: "noun", tr: "(motorlu) skuter", d: "Küçük tekerlekli, sürücünün ayaklarını önündeki düz tabana koyduğu hafif motosiklet.", ex: "He rides a scooter to work to avoid traffic.", exTr: "Trafiğe takılmamak için işe skuterle gidiyor." },
      { p: "noun", tr: "trotinet", d: "Ayakla itilerek sürülen, gidonlu ve iki küçük tekerlekli araç.", ex: "The children were racing their scooters in the park.", exTr: "Çocuklar parkta trotinetleriyle yarışıyordu." }
    ]
  },
  "script": {
    senses: [
      { p: "noun", tr: "senaryo, metin", d: "Film, oyun ya da konuşmada söylenecek sözlerin yazılı hâli.", ex: "She wrote the script for a popular TV series.", exTr: "Popüler bir dizinin senaryosunu yazdı." },
      { p: "noun", tr: "yazı, alfabe", d: "Bir dilin yazılmasında kullanılan harf ya da işaret sistemi.", ex: "Russian is written in Cyrillic script.", exTr: "Rusça Kiril alfabesiyle yazılır." },
      { p: "noun", tr: "(bilgisayar) betik", d: "Bir işlemi otomatik olarak yapan kısa bilgisayar programı.", ex: "I wrote a simple script to rename the files.", exTr: "Dosyaları yeniden adlandırmak için basit bir betik yazdım." },
      { p: "noun", tr: "(ABD, gündelik) reçete", d: "Amerikan İngilizcesinde gündelik dilde doktorun yazdığı ilaç reçetesi.", ex: "The doctor gave me a script for antibiotics.", exTr: "Doktor bana antibiyotik reçetesi yazdı." }
    ]
  },
  "second-hand": {
    senses: [
      { p: "adjective", tr: "ikinci el", d: "Daha önce başka birine ait olmuş, kullanılmış.", ex: "She buys most of her clothes from second-hand shops.", exTr: "Kıyafetlerinin çoğunu ikinci el dükkânlarından alıyor." },
      { p: "adverb", tr: "dolaylı yoldan, başkasından", d: "Bilgi ya da haber için doğrudan değil, başka biri aracılığıyla.", ex: "I only heard the news second-hand.", exTr: "Haberi sadece başkasından duydum." }
    ],
    note: "'Second-hand smoke' pasif içicilikte solunan dumandır; ayrı yazılan 'second hand' ise saatin saniye ibresidir."
  },
  "server": {
    senses: [
      { p: "noun", tr: "(bilgisayar) sunucu", d: "Ağdaki diğer bilgisayarlara veri ve hizmet sağlayan bilgisayar.", ex: "All our files are stored on the company server.", exTr: "Bütün dosyalarımız şirketin sunucusunda saklanıyor." },
      { p: "noun", tr: "garson", d: "Restoranda yemekleri ve içecekleri masalara getiren kişi; özellikle Amerikan İngilizcesinde.", ex: "Our server recommended the fish of the day.", exTr: "Garsonumuz günün balığını önerdi." },
      { p: "noun", tr: "(tenis) servis atan oyuncu", d: "Tenis, voleybol gibi sporlarda topu oyuna başlatan oyuncu.", ex: "The server hit the ball into the net twice.", exTr: "Servisi atan oyuncu topu iki kez fileye taktı." }
    ]
  },
  "setting": {
    senses: [
      { p: "noun", tr: "ortam, mekân", d: "Bir olayın, hikâyenin ya da filmin geçtiği yer ve zaman.", ex: "The novel's setting is a small village in Scotland.", exTr: "Roman İskoçya'da küçük bir köyde geçiyor." },
      { p: "noun", tr: "ayar", d: "Bir makinenin ya da cihazın çalışma biçimini belirleyen düzenleme.", ex: "Change the camera settings before you take the photo.", exTr: "Fotoğrafı çekmeden önce kamera ayarlarını değiştir." }
    ]
  },
  "settlement": {
    senses: [
      { p: "noun", tr: "anlaşma, uzlaşma", d: "Bir anlaşmazlığı sona erdiren resmî anlaşma; mahkeme dışı uzlaşma da olabilir.", ex: "The workers accepted a pay settlement after the strike.", exTr: "İşçiler grevden sonra ücret anlaşmasını kabul etti." },
      { p: "noun", tr: "yerleşim yeri", d: "İnsanların yerleşip yaşamaya başladığı köy ya da küçük kasaba.", ex: "Archaeologists found the remains of an ancient settlement.", exTr: "Arkeologlar eski bir yerleşim yerinin kalıntılarını buldu." }
    ]
  },
  "shake": {
    senses: [
      { p: "verb", tr: "sallamak, çalkalamak", d: "Bir şeyi hızla ileri geri ya da aşağı yukarı hareket ettirmek.", ex: "Shake the bottle well before you open it.", exTr: "Şişeyi açmadan önce iyice çalkala." },
      { p: "verb", tr: "titremek", d: "Korku, soğuk ya da hastalık yüzünden vücudun istemeden titremesi.", ex: "Her hands were shaking before the interview.", exTr: "Mülakattan önce elleri titriyordu." },
      { p: "verb", tr: "sarsmak", d: "Bir olayın birini derinden üzmesi ya da şoke etmesi.", ex: "We were all shaken by the news of the accident.", exTr: "Kaza haberiyle hepimiz sarsıldık." },
      { p: "noun", tr: "milkshake", d: "Gündelik dilde süt ve dondurmayla yapılan köpüklü soğuk içecek.", ex: "I'll have a burger and a chocolate shake.", exTr: "Bir hamburger ve çikolatalı milkshake alacağım." }
    ],
    note: "Düzensiz çekim: shake – shook – shaken. El sıkışmak 'shake hands' ile söylenir."
  },
  "sickness": {
    senses: [
      { p: "noun", tr: "hastalık", d: "Hasta olma durumu; özellikle işe ya da okula gelememeye yol açan rahatsızlık.", ex: "He has had a lot of time off for sickness this year.", exTr: "Bu yıl hastalık yüzünden çok izin kullandı." },
      { p: "noun", tr: "bulantı", d: "Mide bulantısı ve kusma; 'motion sickness' taşıt tutması, 'morning sickness' gebelik bulantısıdır.", ex: "Many pregnant women suffer from morning sickness.", exTr: "Birçok hamile kadın sabah bulantısı yaşar." }
    ]
  },
  "significance": {
    senses: [
      { p: "noun", tr: "önem", d: "Bir şeyin taşıdığı önem ve etkisinin büyüklüğü.", ex: "The election result has great political significance.", exTr: "Seçim sonucunun büyük siyasi önemi var." },
      { p: "noun", tr: "anlam", d: "Bir işaret, söz ya da olayın taşıdığı özel ya da gizli anlam.", ex: "What is the significance of the red line on the flag?", exTr: "Bayraktaki kırmızı çizginin anlamı ne?" },
      { p: "noun", tr: "(istatistik) anlamlılık", d: "İstatistikte bir sonucun tesadüfle açıklanamayacak kadar güçlü olması.", ex: "The difference did not reach statistical significance.", exTr: "Fark istatistiksel anlamlılığa ulaşmadı." }
    ]
  },
  "sister-in-law": {
    senses: [
      { p: "noun", tr: "görümce, baldız", d: "Eşin kız kardeşi; kadın için görümce, erkek için baldız.", ex: "My sister-in-law, my husband's sister, lives next door.", exTr: "Görümcem, yani kocamın kız kardeşi, yan evde oturuyor." },
      { p: "noun", tr: "yenge", d: "Kişinin kendi erkek kardeşiyle evli olan kadın.", ex: "My brother and my sister-in-law have just had a baby.", exTr: "Erkek kardeşim ve yengem yeni bir bebek sahibi oldu." },
      { p: "noun", tr: "elti", d: "Bir kadının, kocasının erkek kardeşiyle evli olan kadına göre akrabalığı.", ex: "My sister-in-law and I married two brothers.", exTr: "Eltimle ben iki kardeşle evlendik." }
    ],
    note: "İngilizcede tek kelime olan 'sister-in-law' Türkçede görümce, baldız, yenge ya da elti olabilir; çoğulu 'sisters-in-law' biçimindedir."
  },
  "sixth": {
    senses: [
      { p: "adjective", tr: "altıncı", d: "Sıralamada beşinciden sonra gelen, altı numaralı olan.", ex: "Our office is on the sixth floor.", exTr: "Ofisimiz altıncı katta." },
      { p: "noun", tr: "altıda bir", d: "Bir bütünün eşit altı parçasından her biri.", ex: "A sixth of the students failed the test.", exTr: "Öğrencilerin altıda biri sınavda kaldı." }
    ]
  },
  "skip": {
    senses: [
      { p: "verb", tr: "atlamak, es geçmek", d: "Bir şeyi yapmadan geçmek ya da bir bölümü okumadan atlamak.", ex: "Let's skip the next chapter and go to chapter five.", exTr: "Sonraki bölümü atlayıp beşinci bölüme geçelim." },
      { p: "verb", tr: "seke seke gitmek", d: "Her adımda hafifçe zıplayarak neşeyle yürümek ya da koşmak.", ex: "The little girl skipped happily down the street.", exTr: "Küçük kız sokakta neşeyle seke seke yürüdü." },
      { p: "verb", tr: "(UK) ip atlamak", d: "İngiliz İngilizcesinde ip çevirerek üzerinden zıplamak; Amerikan İngilizcesinde 'jump rope' denir.", ex: "The children were skipping in the playground.", exTr: "Çocuklar oyun alanında ip atlıyordu." },
      { p: "noun", tr: "(UK) moloz konteyneri", d: "Büyük çöp ve inşaat atıklarını taşımak için kullanılan büyük metal konteyner.", ex: "We hired a skip to clear out the garage.", exTr: "Garajı boşaltmak için bir moloz konteyneri kiraladık." }
    ]
  },
  "sleeve": {
    senses: [
      { p: "noun", tr: "(giysi) kol, yen", d: "Gömlek, ceket gibi giysilerde kolu örten bölüm.", ex: "This shirt has short sleeves, perfect for summer.", exTr: "Bu gömleğin kolları kısa, yaz için mükemmel." },
      { p: "noun", tr: "(plak) kılıf, kapak", d: "Plak, CD ya da belgeyi korumak için kullanılan ince kılıf.", ex: "The record sleeve was signed by the band.", exTr: "Plak kapağı grup tarafından imzalanmıştı." }
    ]
  },
  "solid": {
    senses: [
      { p: "adjective", tr: "katı", d: "Sıvı ya da gaz olmayan, belirli bir şekli olan.", ex: "Water becomes solid when it freezes.", exTr: "Su donduğunda katı hâle gelir." },
      { p: "adjective", tr: "sağlam, güvenilir", d: "Güçlü yapılı, kolay kırılmayan; ayrıca güvenilir ve sağlam temelli.", ex: "The police have solid evidence against him.", exTr: "Polisin ona karşı sağlam kanıtları var." },
      { p: "adjective", tr: "som, masif", d: "İçi boş olmayan ya da başka maddeyle karışmamış, baştan sona aynı maddeden.", ex: "She wore a ring of solid gold.", exTr: "Som altından bir yüzük takıyordu." },
      { p: "adjective", tr: "aralıksız, kesintisiz", d: "Zaman belirtirken hiç ara vermeden süren, kesintisiz.", ex: "It rained for three solid days.", exTr: "Üç gün aralıksız yağmur yağdı." }
    ]
  },
  "sore": {
    senses: [
      { p: "adjective", tr: "ağrılı, sızlayan", d: "Vücudun bir yeri iltihap, yara ya da yorgunluk nedeniyle ağrıyan.", ex: "I've got a sore throat and a slight fever.", exTr: "Boğazım ağrıyor ve hafif ateşim var." },
      { p: "noun", tr: "yara", d: "Ciltte ağrılı ya da iltihaplı açık yara; 'pressure sore' bası yarası, 'cold sore' uçuktur.", ex: "The elderly patient developed a pressure sore on the heel.", exTr: "Yaşlı hastanın topuğunda bası yarası gelişti." },
      { p: "adjective", tr: "(ABD, gündelik) kırgın, küs", d: "Haksızlığa uğradığını düşünerek birine kırgın ve öfkeli.", ex: "She's still sore about losing the game.", exTr: "Oyunu kaybettiği için hâlâ kırgın." }
    ]
  },
  "sour": {
    senses: [
      { p: "adjective", tr: "ekşi", d: "Limon ya da sirke gibi keskin, asitli tadı olan.", ex: "This yogurt tastes a bit sour.", exTr: "Bu yoğurdun tadı biraz ekşi." },
      { p: "adjective", tr: "(ilişki, durum) bozulmuş", d: "İlişki ya da işler için kötüye giden; 'turn sour' kalıbıyla kullanılır.", ex: "Their friendship turned sour after the argument.", exTr: "Tartışmadan sonra arkadaşlıkları bozuldu." },
      { p: "adjective", tr: "huysuz, asık suratlı", d: "Mutsuz, hoşnutsuz ve öfkeli görünen; asık suratlı.", ex: "He gave me a sour look and left the room.", exTr: "Bana ters ters bakıp odadan çıktı." }
    ],
    note: "Süt için 'go sour' ekşimek, kesilmek demektir; 'sour cream' ise ekşi kremadır."
  },
  "sponge": {
    senses: [
      { p: "noun", tr: "sünger", d: "Temizlikte ya da yıkanırken kullanılan, suyu emen yumuşak malzeme.", ex: "I washed the car with a big sponge.", exTr: "Arabayı büyük bir süngerle yıkadım." },
      { p: "noun", tr: "pandispanya", d: "'Sponge cake' olarak da bilinen, hafif ve yumuşak kek.", ex: "My grandmother made a lemon sponge for my birthday.", exTr: "Büyükannem doğum günüm için limonlu pandispanya yaptı." },
      { p: "phrasal verb", tr: "otlakçılık etmek", d: "'Sponge off' kalıbıyla para ödemeden başkasının sırtından geçinmek.", ex: "He's thirty and still sponges off his parents.", exTr: "Otuz yaşında ve hâlâ ailesinin sırtından geçiniyor." }
    ]
  },
  "stain": {
    senses: [
      { p: "noun", tr: "leke", d: "Kumaş ya da bir yüzeyde kolayca çıkmayan renkli iz.", ex: "There's a red wine stain on the carpet.", exTr: "Halıda kırmızı şarap lekesi var." },
      { p: "noun", tr: "(laboratuvar) boya, boyama", d: "Mikroskopta hücreleri ya da bakterileri görünür kılmak için kullanılan boya ya da yöntem.", ex: "A Gram stain showed bacteria in the sample.", exTr: "Gram boyaması örnekte bakteri olduğunu gösterdi." }
    ]
  },
  "standard": {
    senses: [
      { p: "noun", tr: "düzey, kalite", d: "Bir şeyin ne kadar iyi olduğunu gösteren kalite seviyesi.", ex: "The standard of teaching at this school is excellent.", exTr: "Bu okulda öğretimin kalitesi mükemmel." },
      { p: "adjective", tr: "standart, olağan", d: "Özel olmayan, her zaman kullanılan ya da genel kabul gören.", ex: "This is the standard treatment for a broken wrist.", exTr: "Bu, el bileği kırığı için standart tedavidir." },
      { p: "noun", tr: "(çoğul) ahlaki ilkeler", d: "'Standards' çoğul olarak kişinin doğru davranış hakkındaki ilkeleri.", ex: "She has high moral standards and never lies.", exTr: "Yüksek ahlaki ilkeleri var ve asla yalan söylemez." }
    ]
  },
  "sting": {
    senses: [
      { p: "verb", tr: "sokmak", d: "Arı, akrep ya da bitkinin iğnesiyle deriye batıp acıtması.", ex: "Bees only sting when they feel threatened.", exTr: "Arılar yalnızca tehdit hissettiklerinde sokar." },
      { p: "verb", tr: "yanmak, sızlamak", d: "Gözde ya da yarada keskin, yakıcı bir acı hissetmek.", ex: "The shampoo made my eyes sting.", exTr: "Şampuan gözlerimi yaktı." },
      { p: "noun", tr: "(polis) tuzak operasyonu", d: "Suçluları yakalamak için polisin gizlice kurduğu tuzak.", ex: "Three men were arrested in a police sting.", exTr: "Bir polis operasyonunda üç adam tutuklandı." }
    ],
    note: "Düzensiz çekim: sting – stung – stung."
  },
  "stressed": {
    senses: [
      { p: "adjective", tr: "stresli, gergin", d: "Baskı ve endişe yüzünden gergin ve huzursuz olan.", ex: "She looks stressed because of her new job.", exTr: "Yeni işi yüzünden stresli görünüyor." },
      { p: "adjective", tr: "(hece) vurgulu", d: "Telaffuzda daha güçlü ve belirgin söylenen hece ya da kelime için.", ex: "In the word 'banana', the second syllable is stressed.", exTr: "'Banana' kelimesinde ikinci hece vurguludur." }
    ],
    note: "'Stressed' kişinin hâlidir, 'stressful' ise stres yaratan durumdur: 'a stressful job' stresli bir iştir."
  },
  "stuff": {
    senses: [
      { p: "noun", tr: "şey, eşya", d: "Gündelik dilde adı söylenmeyen eşyalar, maddeler ya da konular.", ex: "Is this your stuff on my desk?", exTr: "Masamdaki bu eşyalar senin mi?" },
      { p: "verb", tr: "doldurmak, tıkıştırmak", d: "Bir şeyin içini sıkıca doldurmak ya da bir şeyi bir yere tıkıştırmak.", ex: "He stuffed his clothes into a small bag.", exTr: "Kıyafetlerini küçük bir çantaya tıkıştırdı." },
      { p: "verb", tr: "tıka basa yemek", d: "Gündelik dilde çok fazla yemek; 'stuff yourself' kalıbıyla kullanılır.", ex: "We stuffed ourselves with pizza last night.", exTr: "Dün gece pizzayla tıka basa doyduk." }
    ],
    note: "'Stuff' sayılamaz: 'a stuff' ya da 'stuffs' denmez; 'some stuff', 'a lot of stuff' kullanılır."
  },
  "stuffed": {
    senses: [
      { p: "adjective", tr: "tıka basa doymuş", d: "Gündelik dilde artık hiçbir şey yiyemeyecek kadar tok.", ex: "No more for me, thanks, I'm absolutely stuffed.", exTr: "Benim için yeter, teşekkürler, tıka basa doydum." },
      { p: "adjective", tr: "dolma, içi doldurulmuş", d: "Pişirilmeden önce içine pilav, kıyma ya da başka malzeme konmuş.", ex: "My mother makes delicious stuffed peppers.", exTr: "Annem çok lezzetli biber dolması yapar." },
      { p: "adjective", tr: "(oyuncak) pelüş", d: "İçi pamukla doldurulmuş; 'stuffed animal' pelüş oyuncak hayvandır.", ex: "My daughter sleeps with her stuffed rabbit.", exTr: "Kızım pelüş tavşanıyla uyuyor." }
    ]
  },
  "succeed": {
    senses: [
      { p: "verb", tr: "başarmak, başarılı olmak", d: "İstenen sonuca ulaşmak; 'succeed in doing' kalıbıyla kullanılır.", ex: "She finally succeeded in passing her driving test.", exTr: "Sonunda ehliyet sınavını geçmeyi başardı." },
      { p: "verb", tr: "yerine geçmek", d: "Bir görevde ya da tahtta birinin yerini almak.", ex: "Who will succeed him as head of department?", exTr: "Bölüm başkanı olarak onun yerine kim geçecek?" }
    ],
    note: "'Succeed to do' değil 'succeed in doing' denir; 'success' isim, 'successful' sıfattır."
  },
  "supply": {
    senses: [
      { p: "verb", tr: "sağlamak, tedarik etmek", d: "Birine ihtiyaç duyduğu bir şeyi vermek ya da düzenli olarak ulaştırmak.", ex: "The farm supplies fresh vegetables to local restaurants.", exTr: "Çiftlik yerel restoranlara taze sebze sağlıyor." },
      { p: "noun", tr: "(çoğul) malzeme, erzak", d: "'Supplies' çoğul olarak bir iş ya da yolculuk için gereken malzemeler.", ex: "The hospital is running out of medical supplies.", exTr: "Hastanede tıbbi malzeme tükeniyor." },
      { p: "noun", tr: "arz", d: "Ekonomide bir mal ya da hizmetin piyasada bulunan miktarı.", ex: "Prices rise when supply is lower than demand.", exTr: "Arz talepten düşük olduğunda fiyatlar yükselir." }
    ],
    note: "Tıpta 'blood supply' bir doku ya da organın kanlanmasıdır: 'loss of blood supply' kanlanmanın bozulması demektir."
  },
  "surgery": {
    senses: [
      { p: "noun", tr: "ameliyat", d: "Hastalık ya da yaralanmayı tedavi etmek için vücudun açılarak yapılan işlem.", ex: "She had surgery to repair a torn ligament.", exTr: "Yırtılan bağını onarmak için ameliyat oldu." },
      { p: "noun", tr: "cerrahi (tıp dalı)", d: "Hastalıkları ameliyatla tedavi eden tıp dalı.", ex: "She decided to specialize in surgery after medical school.", exTr: "Tıp fakültesinden sonra cerrahide uzmanlaşmaya karar verdi." },
      { p: "noun", tr: "(UK) muayenehane", d: "İngiltere'de aile hekiminin ya da diş hekiminin hastaları muayene ettiği yer.", ex: "The doctor's surgery opens at eight in the morning.", exTr: "Doktorun muayenehanesi sabah sekizde açılıyor." }
    ],
    note: "Ameliyat anlamında çoğunlukla sayılamaz: 'have surgery' ameliyat olmak, 'perform surgery' ameliyat yapmaktır."
  },
  "takeaway": {
    senses: [
      { p: "noun", tr: "paket yemek", d: "Restorandan alınıp evde ya da başka yerde yenen hazır yemek.", ex: "Let's get a Chinese takeaway tonight.", exTr: "Bu akşam paket Çin yemeği alalım." },
      { p: "noun", tr: "paket servis yapan dükkân", d: "Yemekleri dışarıda yenmek üzere satan restoran ya da dükkân.", ex: "There's a good pizza takeaway near the station.", exTr: "İstasyonun yakınında iyi bir paket servis pizzacı var." },
      { p: "noun", tr: "çıkarılan ders, ana mesaj", d: "Bir toplantı, sunum ya da deneyimden akılda kalan en önemli fikir.", ex: "The key takeaway from the meeting is that we need more staff.", exTr: "Toplantıdan çıkan ana sonuç, daha fazla personele ihtiyacımız olduğu." }
    ],
    note: "Paket yemek anlamı İngiliz İngilizcesidir; Amerikan İngilizcesinde 'takeout' denir."
  },
  "tasteless": {
    senses: [
      { p: "adjective", tr: "tatsız, lezzetsiz", d: "Yemek için hiç ya da çok az tadı olan.", ex: "Hospital food is often tasteless and cold.", exTr: "Hastane yemeği genellikle tatsız ve soğuktur." },
      { p: "adjective", tr: "zevksiz", d: "Görünüş ya da tasarım bakımından kaba ve zevkten yoksun.", ex: "The hotel was full of tasteless gold furniture.", exTr: "Otel zevksiz, yaldızlı mobilyalarla doluydu." },
      { p: "adjective", tr: "yersiz, yakışıksız", d: "Söz ya da şaka için başkalarını incitebilecek kadar uygunsuz.", ex: "He made a tasteless joke at the funeral.", exTr: "Cenazede yersiz bir şaka yaptı." }
    ]
  },
  "tax": {
    senses: [
      { p: "noun", tr: "vergi", d: "Devletin gelirden, maldan ya da hizmetlerden aldığı zorunlu para.", ex: "The government plans to raise the tax on cigarettes.", exTr: "Hükümet sigara vergisini artırmayı planlıyor." },
      { p: "verb", tr: "yormak, zorlamak", d: "Birinin gücünü, sabrını ya da yeteneğini çok zorlamak.", ex: "Long night shifts can tax even the strongest doctors.", exTr: "Uzun gece nöbetleri en güçlü doktorları bile zorlayabilir." }
    ],
    note: "'Taxing' sıfatı yorucu, zahmetli demektir: 'a taxing job' yorucu bir iştir."
  },
  "teller": {
    senses: [
      { p: "noun", tr: "veznedar", d: "Bankada para yatırma ve çekme işlemlerini yapan görevli.", ex: "The teller asked to see my ID card.", exTr: "Veznedar kimlik kartımı görmek istedi." },
      { p: "noun", tr: "anlatıcı; (fortune teller) falcı", d: "Hikâye ya da masal anlatan kişi; 'fortune teller' fal bakan kişidir.", ex: "The fortune teller looked closely at my palm.", exTr: "Falcı avucuma dikkatle baktı." }
    ]
  },
  "temper": {
    senses: [
      { p: "noun", tr: "ruh hâli, keyif", d: "Kişinin belirli bir andaki ruh hâli; 'in a good/bad temper' kalıbında.", ex: "She was in a bad temper all morning.", exTr: "Bütün sabah keyifsizdi." },
      { p: "noun", tr: "öfke, sinir", d: "Kolay sinirlenme eğilimi; 'lose your temper' öfkelenip kendini kaybetmektir.", ex: "Try to keep your temper with the children.", exTr: "Çocuklara karşı sakinliğini korumaya çalış." },
      { p: "verb", tr: "yumuşatmak, hafifletmek", d: "Bir şeyin sertliğini ya da etkisini başka bir şeyle azaltmak.", ex: "She tempered her criticism with a few kind words.", exTr: "Eleştirisini birkaç nazik sözle yumuşattı." }
    ],
    note: "Dikkat: 'lose your temper' sinirlenmek, 'keep your temper' ise sakin kalmak demektir."
  },
  "terrific": {
    senses: [
      { p: "adjective", tr: "harika, müthiş", d: "Gündelik dilde son derece iyi, mükemmel ya da çok hoş.", ex: "You look terrific in that dress!", exTr: "O elbisenin içinde harika görünüyorsun!" },
      { p: "adjective", tr: "(miktar, hız) çok büyük", d: "Miktar, hız ya da güç bakımından olağanüstü büyük.", ex: "The car was moving at a terrific speed.", exTr: "Araba müthiş bir hızla gidiyordu." }
    ],
    note: "'Terrific' olumlu bir kelimedir; 'terrible' (berbat) ya da 'terrifying' (dehşet verici) ile karıştırma."
  },
  "that": {
    senses: [
      { p: "determiner", tr: "o, şu", d: "Uzaktaki ya da daha önce sözü edilen kişiyi veya şeyi gösterir.", ex: "Can you pass me that book on the shelf?", exTr: "Raftaki şu kitabı bana uzatır mısın?" },
      { p: "conjunction", tr: "ki, -dığını", d: "Bir yan cümleyi ana cümleye bağlar; çoğu zaman söylenmeden atlanabilir.", ex: "She said that she would be late.", exTr: "Geç kalacağını söyledi." },
      { p: "pronoun", tr: "(ilgi zamiri) -an, -dığı", d: "Kişiyi ya da şeyi tanımlayan yan cümleyi başlatır; 'which' ya da 'who' yerine geçer.", ex: "This is the car that I bought last year.", exTr: "Bu, geçen yıl aldığım araba." },
      { p: "adverb", tr: "o kadar", d: "Bir sıfatı ya da zarfı güçlendirir; çoğunlukla olumsuz cümlelerde kullanılır.", ex: "The exam wasn't that difficult after all.", exTr: "Sınav aslında o kadar da zor değildi." }
    ]
  },
  "thirst": {
    senses: [
      { p: "noun", tr: "susuzluk, susama", d: "Su ya da sıvı içme ihtiyacı hissetme durumu.", ex: "Excessive thirst can be a sign of diabetes.", exTr: "Aşırı susama diyabet belirtisi olabilir." },
      { p: "noun", tr: "(bir şeye) büyük istek", d: "'Thirst for' kalıbıyla bir şeye duyulan güçlü arzu, susamışlık.", ex: "She has a real thirst for knowledge.", exTr: "Gerçekten bilgiye susamış biri." }
    ]
  },
  "though": {
    senses: [
      { p: "conjunction", tr: "-se de, -mesine rağmen", d: "İki zıt fikri bağlar; 'although' ile aynı anlamda ama daha gündeliktir.", ex: "I enjoyed the film, though it was very long.", exTr: "Çok uzun olmasına rağmen filmden keyif aldım." },
      { p: "adverb", tr: "yine de, ama", d: "Cümle sonunda kullanılarak önceki söze karşıt bir fikir ekler.", ex: "The food was cold. The service was great, though.", exTr: "Yemek soğuktu. Yine de servis harikaydı." },
      { p: "conjunction", tr: "(as though) sanki", d: "'As though' kalıbında bir durumu benzetme yoluyla anlatır; 'as if' ile aynıdır.", ex: "He looked as though he hadn't slept all night.", exTr: "Sanki bütün gece uyumamış gibi görünüyordu." }
    ]
  },
  "throughout": {
    senses: [
      { p: "preposition", tr: "(zaman) boyunca", d: "Bir sürenin başından sonuna kadar, bütünü boyunca.", ex: "It rained heavily throughout the whole night.", exTr: "Bütün gece boyunca şiddetli yağmur yağdı." },
      { p: "preposition", tr: "(yer) her yerinde", d: "Bir yerin her yanında, baştan başa her köşesinde.", ex: "The hotel has free Wi-Fi throughout the building.", exTr: "Otelin her yerinde ücretsiz Wi-Fi var." }
    ]
  },
  "tick": {
    senses: [
      { p: "noun", tr: "tik, doğru işareti", d: "Bir şeyin doğru ya da tamamlandığını göstermek için konan küçük işaret.", ex: "The teacher put a tick next to each correct answer.", exTr: "Öğretmen her doğru cevabın yanına tik koydu." },
      { p: "verb", tr: "(saat) tıkırdamak", d: "Saatin düzenli, kısa ve hafif sesler çıkarması.", ex: "I could hear the clock ticking in the quiet room.", exTr: "Sessiz odada saatin tıkırdadığını duyabiliyordum." },
      { p: "noun", tr: "kene", d: "Hayvan ve insan derisine yapışıp kan emen, hastalık taşıyabilen küçük parazit.", ex: "Check your skin for ticks after walking in the forest.", exTr: "Ormanda yürüdükten sonra cildinizde kene olup olmadığını kontrol edin." }
    ],
    note: "İşaret anlamı İngiliz İngilizcesidir; Amerikan İngilizcesinde 'check mark' denir ve 'tick the box' yerine 'check the box' kullanılır."
  },
  "tile": {
    senses: [
      { p: "noun", tr: "fayans, karo", d: "Duvar ya da zemine döşenen ince, düz seramik parça.", ex: "We chose blue tiles for the kitchen wall.", exTr: "Mutfak duvarı için mavi fayans seçtik." },
      { p: "noun", tr: "kiremit", d: "Çatıyı kaplamak için kullanılan pişmiş topraktan parça.", ex: "The storm blew several tiles off the roof.", exTr: "Fırtına çatıdan birkaç kiremit uçurdu." }
    ]
  },
  "till": {
    senses: [
      { p: "preposition", tr: "-e kadar", d: "Belirli bir zamana ya da olaya kadar; 'until' kelimesinin gündelik hâlidir.", ex: "The shop is open till ten tonight.", exTr: "Dükkân bu akşam ona kadar açık." },
      { p: "noun", tr: "(UK) kasa", d: "Dükkânda paranın konduğu çekmece ya da ödemenin yapıldığı kasa.", ex: "Please pay at the till by the door.", exTr: "Lütfen kapının yanındaki kasada ödeyin." },
      { p: "verb", tr: "(toprağı) sürmek", d: "Ekin ekmek için toprağı sürüp işlemek.", ex: "Farmers tilled the land with simple tools.", exTr: "Çiftçiler toprağı basit aletlerle sürdü." }
    ]
  },
  "total": {
    senses: [
      { p: "noun", tr: "toplam", d: "Birkaç sayının ya da miktarın toplanmasıyla elde edilen sonuç.", ex: "We raised a total of 3,000 dollars for charity.", exTr: "Hayır için toplam 3.000 dolar topladık." },
      { p: "adjective", tr: "tam, mutlak", d: "Bir şeyin tamamen, eksiksiz olduğunu vurgular.", ex: "The party was a total disaster.", exTr: "Parti tam bir felaketti." },
      { p: "verb", tr: "toplamı ... olmak", d: "Toplandığında belirli bir sayıya ya da miktara ulaşmak.", ex: "Sales totaled two million euros last year.", exTr: "Satışlar geçen yıl toplam iki milyon avroya ulaştı." }
    ]
  },
  "touch": {
    senses: [
      { p: "verb", tr: "dokunmak", d: "Eli ya da vücudun bir yerini bir şeye değdirmek.", ex: "Please don't touch the paintings in the museum.", exTr: "Lütfen müzedeki tablolara dokunmayın." },
      { p: "verb", tr: "duygulandırmak", d: "Birini etkileyip duygulandırmak; çoğunlukla 'be touched' biçiminde kullanılır.", ex: "I was really touched by your kind letter.", exTr: "Nazik mektubun beni çok duygulandırdı." },
      { p: "noun", tr: "iletişim, irtibat", d: "'Keep in touch' ya da 'get in touch' kalıbında haberleşme, iletişim.", ex: "Let's keep in touch after you move abroad.", exTr: "Yurt dışına taşındıktan sonra da haberleşelim." },
      { p: "noun", tr: "azıcık, bir tutam", d: "'A touch of' kalıbında çok küçük bir miktar.", ex: "Add a touch of salt to the sauce.", exTr: "Sosa bir tutam tuz ekle." }
    ]
  },
  "trash": {
    senses: [
      { p: "noun", tr: "(ABD) çöp", d: "Atılan kâğıt, ambalaj gibi işe yaramaz şeyler; İngiliz İngilizcesinde 'rubbish' denir.", ex: "Don't forget to empty the trash can.", exTr: "Çöp kutusunu boşaltmayı unutma." },
      { p: "verb", tr: "dağıtmak, berbat etmek", d: "Gündelik dilde bir yeri ya da eşyayı kırıp döküp mahvetmek.", ex: "The fans trashed the hotel room after the concert.", exTr: "Hayranlar konserden sonra otel odasını darmadağın etti." },
      { p: "verb", tr: "yerden yere vurmak", d: "Gündelik dilde bir şeyi ya da birini sert biçimde eleştirmek.", ex: "The critics trashed his new movie.", exTr: "Eleştirmenler onun yeni filmini yerden yere vurdu." }
    ]
  },
  "trick": {
    senses: [
      { p: "noun", tr: "hile, kandırmaca", d: "Birini kandırmak ya da aldatmak için yapılan oyun.", ex: "Pretending to be ill was just a trick to miss school.", exTr: "Hasta numarası yapmak sadece okulu kaçırmak için bir hileydi." },
      { p: "noun", tr: "(gösteri) numara", d: "Sihirbazın ya da hayvanın seyirciyi şaşırtan becerili hareketi.", ex: "The magician did a clever card trick.", exTr: "Sihirbaz akıllıca bir kart numarası yaptı." },
      { p: "noun", tr: "püf noktası", d: "Bir işi kolayca yapmanın etkili yolu; 'the trick is to' kalıbıyla kullanılır.", ex: "The trick is to add the sugar slowly.", exTr: "İşin püf noktası şekeri yavaş yavaş eklemek." },
      { p: "verb", tr: "kandırmak", d: "Birini yalan ya da hileyle aldatıp bir şey yaptırmak.", ex: "He tricked me into paying for his dinner.", exTr: "Beni kandırıp akşam yemeğinin parasını bana ödetti." }
    ]
  },
  "trim": {
    senses: [
      { p: "verb", tr: "(uçlarını) kesip düzeltmek", d: "Saç, sakal ya da çit gibi şeylerin uçlarını hafifçe keserek düzeltmek.", ex: "He trims his beard every morning.", exTr: "Sakalını her sabah düzeltiyor." },
      { p: "verb", tr: "azaltmak, kısmak", d: "Bütçe, maliyet ya da sayıyı biraz azaltmak.", ex: "The company needs to trim its costs this year.", exTr: "Şirketin bu yıl maliyetlerini azaltması gerekiyor." },
      { p: "noun", tr: "süs şeridi", d: "Giysi ya da eşyanın kenarına eklenen süsleyici şerit ya da malzeme.", ex: "The jacket has a fur trim around the hood.", exTr: "Ceketin kapüşonunun çevresinde kürk şerit var." }
    ]
  },
  "trolley": {
    senses: [
      { p: "noun", tr: "(UK) alışveriş arabası", d: "Süpermarkette ya da havalimanında eşya taşımak için itilen tekerlekli araba.", ex: "I left my trolley near the checkout.", exTr: "Alışveriş arabamı kasanın yanında bıraktım." },
      { p: "noun", tr: "(hastane) sedye, servis arabası", d: "Hastanede hasta, ilaç ya da yemek taşımak için kullanılan tekerlekli araç.", ex: "The nurses wheeled the patient into theatre on a trolley.", exTr: "Hemşireler hastayı sedyeyle ameliyathaneye götürdü." },
      { p: "noun", tr: "(ABD) tramvay", d: "Amerikan İngilizcesinde şehir içinde raylarda giden elektrikli araç.", ex: "We took the trolley down to the harbor.", exTr: "Tramvayla limana indik." }
    ]
  },
  "trunk": {
    senses: [
      { p: "noun", tr: "(ağaç) gövde", d: "Ağacın dallarının çıktığı kalın ana gövdesi.", ex: "The old oak tree has a very thick trunk.", exTr: "Yaşlı meşe ağacının gövdesi çok kalın." },
      { p: "noun", tr: "(ABD) bagaj", d: "Arabanın arkasındaki eşya bölmesi; İngiliz İngilizcesinde 'boot' denir.", ex: "I always keep a first-aid kit in the trunk.", exTr: "Bagajda her zaman bir ilk yardım çantası bulundururum." },
      { p: "noun", tr: "(fil) hortum", d: "Filin su içmek ve nesneleri tutmak için kullandığı uzun burnu.", ex: "The elephant lifted the log with its trunk.", exTr: "Fil kütüğü hortumuyla kaldırdı." },
      { p: "noun", tr: "(vücut) gövde", d: "Vücudun baş, kollar ve bacaklar dışında kalan ana kısmı.", ex: "The burns covered most of his trunk and arms.", exTr: "Yanıklar gövdesinin ve kollarının çoğunu kaplıyordu." }
    ],
    note: "'Swimming trunks' erkek deniz şortu, yani mayodur; her zaman çoğul kullanılır."
  },
  "tumble": {
    senses: [
      { p: "verb", tr: "yuvarlanmak, düşmek", d: "Dengesini kaybedip yuvarlanarak ya da takla atarak düşmek.", ex: "She tumbled off her bike and hurt her knee.", exTr: "Bisikletinden düşüp dizini incitti." },
      { p: "verb", tr: "(fiyat) hızla düşmek", d: "Fiyat, değer ya da sayının kısa sürede çok düşmesi.", ex: "Oil prices tumbled after the announcement.", exTr: "Açıklamanın ardından petrol fiyatları hızla düştü." }
    ]
  },
  "undo": {
    senses: [
      { p: "verb", tr: "çözmek, açmak", d: "Düğme, fermuar, düğüm ya da bağı çözüp açmak.", ex: "Can you help me undo this button?", exTr: "Bu düğmeyi açmama yardım eder misin?" },
      { p: "verb", tr: "geri almak", d: "Bilgisayarda yapılan son işlemi iptal edip önceki hâline döndürmek.", ex: "Press Ctrl and Z to undo your last change.", exTr: "Son değişikliğinizi geri almak için Ctrl ve Z'ye basın." },
      { p: "verb", tr: "boşa çıkarmak, mahvetmek", d: "Yapılan işi ya da emeği bozup etkisini yok etmek.", ex: "One mistake can undo years of hard work.", exTr: "Tek bir hata yılların emeğini boşa çıkarabilir." }
    ],
    note: "Düzensiz çekim: undo – undid – undone."
  },
  "unfit": {
    senses: [
      { p: "adjective", tr: "formsuz, kondisyonsuz", d: "Düzenli egzersiz yapmadığı için bedensel olarak zinde olmayan.", ex: "I've become really unfit since I stopped running.", exTr: "Koşmayı bıraktığımdan beri kondisyonum çok düştü." },
      { p: "adjective", tr: "uygun olmayan, elverişsiz", d: "Bir amaç ya da iş için yeterli ya da uygun olmayan.", ex: "This water is unfit for drinking.", exTr: "Bu su içmeye elverişli değil." }
    ]
  },
  "unrelated": {
    senses: [
      { p: "adjective", tr: "ilgisiz, alakasız", d: "Aralarında bağlantı ya da neden-sonuç ilişkisi olmayan.", ex: "Her headaches were unrelated to the accident.", exTr: "Baş ağrılarının kazayla ilgisi yoktu." },
      { p: "adjective", tr: "akraba olmayan", d: "Aynı aileden gelmeyen, aralarında kan bağı bulunmayan.", ex: "Although they share a surname, they are unrelated.", exTr: "Soyadları aynı olsa da akraba değiller." }
    ]
  },
  "upset": {
    senses: [
      { p: "adjective", tr: "üzgün, morali bozuk", d: "Kötü bir olay yüzünden üzülmüş ya da kırılmış.", ex: "She was upset because nobody remembered her birthday.", exTr: "Kimse doğum gününü hatırlamadığı için üzgündü." },
      { p: "adjective", tr: "(mide) bozuk", d: "'Upset stomach' kalıbında hafif mide bulantısı ya da hazımsızlık.", ex: "I've got an upset stomach after that spicy food.", exTr: "O baharatlı yemekten sonra midem bozuldu." },
      { p: "verb", tr: "(plan, düzen) bozmak", d: "Bir planı, düzeni ya da dengeyi beklenmedik biçimde bozmak.", ex: "The bad weather upset our travel plans.", exTr: "Kötü hava seyahat planlarımızı bozdu." },
      { p: "noun", tr: "sürpriz yenilgi", d: "Sporda güçlü takımın beklenmedik biçimde yenilmesi.", ex: "The small club's win was the biggest upset of the season.", exTr: "Küçük kulübün galibiyeti sezonun en büyük sürpriziydi." }
    ],
    note: "Düzensiz fiil: upset – upset – upset; 'upsetted' denmez."
  },
  "vacancy": {
    senses: [
      { p: "noun", tr: "boş kadro, açık pozisyon", d: "Bir kurumda doldurulmayı bekleyen iş pozisyonu.", ex: "We have two vacancies for night nurses.", exTr: "Gece hemşireleri için iki açık kadromuz var." },
      { p: "noun", tr: "boş oda", d: "Otel ya da pansiyonda kiralanabilecek boş oda.", ex: "The sign outside the hotel said 'No vacancies'.", exTr: "Otelin dışındaki tabelada 'Boş oda yok' yazıyordu." }
    ],
    note: "'Vacancy' tatil değildir; tatil Amerikan İngilizcesinde 'vacation', İngiliz İngilizcesinde 'holiday' olur."
  },
  "vain": {
    senses: [
      { p: "adjective", tr: "(in vain) boşuna, nafile", d: "'In vain' kalıbında hiçbir sonuç vermeden, boşu boşuna.", ex: "All our efforts to fix the old car were in vain.", exTr: "Eski arabayı tamir etme çabalarımızın hepsi boşa gitti." },
      { p: "adjective", tr: "kibirli, kendini beğenmiş", d: "Görünüşüne ya da yeteneklerine aşırı önem veren, kendini beğenmiş.", ex: "He's so vain that he checks his hair in every mirror.", exTr: "O kadar kendini beğenmiş ki her aynada saçına bakıyor." }
    ],
    note: "'Vain', 'vein' (damar) ile aynı okunur; yazımlarını karıştırma."
  },
  "valentine": {
    senses: [
      { p: "noun", tr: "sevgililer günü kartı", d: "14 Şubat'ta sevilen kişiye, çoğu zaman isimsiz gönderilen kart.", ex: "Did you get any valentines this year?", exTr: "Bu yıl hiç sevgililer günü kartı aldın mı?" },
      { p: "noun", tr: "sevgili", d: "Sevgililer Günü'nde kart ya da hediye gönderilen sevilen kişi.", ex: "Will you be my valentine this year?", exTr: "Bu Sevgililer Günü'nde sevgilim olur musun?" }
    ]
  },
  "value": {
    senses: [
      { p: "noun", tr: "değer", d: "Bir şeyin para olarak ya da önem bakımından ne kadar ettiği.", ex: "The value of our house has doubled.", exTr: "Evimizin değeri iki katına çıktı." },
      { p: "noun", tr: "fiyatına değerlik", d: "'Good value' ya da 'value for money' kalıbında ödenen paraya değme.", ex: "The set lunch is good value at ten pounds.", exTr: "On sterline fiks öğle menüsü gerçekten uygun." },
      { p: "noun", tr: "(çoğul) değerler, ilkeler", d: "'Values' çoğul olarak doğru ve önemli sayılan ahlaki inançlar.", ex: "Honesty is one of our family's core values.", exTr: "Dürüstlük ailemizin temel değerlerinden biridir." },
      { p: "verb", tr: "değer vermek", d: "Birini ya da bir şeyi önemli bulmak, kıymetini bilmek.", ex: "I really value your honest advice and support.", exTr: "Dürüst tavsiyene ve desteğine çok değer veriyorum." }
    ]
  },
  "wardrobe": {
    senses: [
      { p: "noun", tr: "gardırop, elbise dolabı", d: "Giysilerin asılarak saklandığı büyük, kapaklı dolap.", ex: "I put my winter clothes at the top of the wardrobe.", exTr: "Kışlık giysilerimi gardırobun en üstüne koydum." },
      { p: "noun", tr: "(birinin) giysileri", d: "Bir kişinin sahip olduğu ya da giydiği giysilerin tümü.", ex: "She bought a whole new wardrobe for her new job.", exTr: "Yeni işi için baştan aşağı yeni giysiler aldı." }
    ],
    note: "ABD'de gömme elbise dolabına çoğunlukla 'closet' denir; 'wardrobe' daha çok İngiliz kullanımıdır."
  },
  "warmly": {
    senses: [
      { p: "adverb", tr: "içtenlikle, sıcak bir şekilde", d: "Dostça ve candan; birini karşılarken ya da selamlarken gösterilen sıcaklıkla.", ex: "The old teacher smiled warmly at her former students.", exTr: "Yaşlı öğretmen eski öğrencilerine içtenlikle gülümsedi." },
      { p: "adverb", tr: "kalın, sıkı (giyinmek)", d: "Soğuktan korunacak, vücudu sıcak tutacak biçimde.", ex: "Dress warmly, because it's snowing in the mountains.", exTr: "Kalın giyin, çünkü dağlarda kar yağıyor." }
    ]
  },
  "waste": {
    senses: [
      { p: "noun", tr: "israf, kayıp", d: "Zamanın, paranın ya da bir şeyin gereksiz ve yararsız biçimde harcanması.", ex: "That meeting was a complete waste of time.", exTr: "O toplantı tam bir zaman kaybıydı." },
      { p: "verb", tr: "boşa harcamak", d: "Bir şeyi gereksiz yere ya da yararsız biçimde kullanıp tüketmek.", ex: "Turn off the tap and don't waste water.", exTr: "Musluğu kapat ve suyu boşa harcama." },
      { p: "noun", tr: "atık", d: "Kullanıldıktan sonra artan, atılması gereken madde; ör. tıbbi atık.", ex: "The hospital has strict rules for medical waste.", exTr: "Hastanenin tıbbi atıklar için katı kuralları var." }
    ],
    note: "'Waste' (israf) ile 'waist' (bel) aynı okunur; yazarken karıştırmayın."
  },
  "wax": {
    senses: [
      { p: "noun", tr: "balmumu, mum", d: "Arıların ürettiği ya da petrolden elde edilen, ısıtınca eriyen yumuşak madde.", ex: "Melted wax dripped from the candle onto the table.", exTr: "Mumdan eriyen balmumu masaya damladı." },
      { p: "verb", tr: "cilalamak", d: "Bir yüzeyi parlatmak ve korumak için üzerine cila sürmek.", ex: "He waxes his car every month.", exTr: "Arabasını her ay cilalıyor." },
      { p: "verb", tr: "ağda yapmak", d: "Vücuttaki tüyleri sıcak ya da soğuk ağdayla kökünden almak.", ex: "She waxes her legs before the summer holiday.", exTr: "Yaz tatilinden önce bacaklarına ağda yapıyor." },
      { p: "noun", tr: "kulak kiri", d: "Dış kulak yolunda biriken sarımsı salgı; tıpta serümen denir.", ex: "The doctor cleaned the wax out of my ear.", exTr: "Doktor kulağımdaki kiri temizledi." }
    ]
  },
  "weigh": {
    senses: [
      { p: "verb", tr: "ağırlığında olmak, gelmek", d: "Belirli bir ağırlığa sahip olmak; kaç kilo geldiğini belirtir.", ex: "The baby weighed three kilos at birth.", exTr: "Bebek doğduğunda üç kiloydu." },
      { p: "verb", tr: "tartmak", d: "Bir şeyin ya da birinin ağırlığını tartıyla ölçmek.", ex: "The nurse weighs every patient before surgery.", exTr: "Hemşire ameliyattan önce her hastayı tartıyor." },
      { p: "verb", tr: "(seçenekleri) tartmak, ölçüp biçmek", d: "Karar vermeden önce artıları ve eksileri dikkatle düşünmek.", ex: "You should weigh the risks before you decide.", exTr: "Karar vermeden önce riskleri iyice tartmalısın." }
    ],
    note: "'Weigh' fiildir, 'weight' ise isim: 'I weigh 70 kilos' ya da 'My weight is 70 kilos.'"
  },
  "western": {
    senses: [
      { p: "adjective", tr: "batı, batıdaki", d: "Bir ülkenin ya da dünyanın batı bölgesinde bulunan veya oradan gelen.", ex: "They live in a small town in western Turkey.", exTr: "Türkiye'nin batısında küçük bir kasabada yaşıyorlar." },
      { p: "adjective", tr: "Batılı", d: "Avrupa ve Kuzey Amerika kültürüne ya da yaşam tarzına ait olan.", ex: "Many young people here prefer Western fashion.", exTr: "Buradaki pek çok genç Batı modasını tercih ediyor." },
      { p: "noun", tr: "western (kovboy filmi)", d: "Amerika'nın vahşi batısında geçen, kovboyları anlatan film ya da roman.", ex: "My grandfather loves watching old westerns on TV.", exTr: "Dedem televizyonda eski western filmleri izlemeye bayılır." }
    ]
  },
  "whistle": {
    senses: [
      { p: "verb", tr: "ıslık çalmak", d: "Dudakları büzüp hava üfleyerek ince, tiz bir ses ya da melodi çıkarmak.", ex: "He always whistles while he is cooking.", exTr: "Yemek yaparken hep ıslık çalar." },
      { p: "noun", tr: "düdük", d: "Üflenince tiz ses çıkaran küçük alet; hakemler ve polisler kullanır.", ex: "The referee blew the whistle, and the game stopped.", exTr: "Hakem düdüğü çaldı ve oyun durdu." }
    ]
  },
  "wire": {
    senses: [
      { p: "noun", tr: "tel, kablo", d: "Metalden yapılmış ince ve esnek tel; elektrik iletmek için de kullanılır.", ex: "Be careful, that wire carries electricity.", exTr: "Dikkat et, o kabloda elektrik var." },
      { p: "verb", tr: "(elektrik) tesisatını döşemek", d: "Bir binaya ya da cihaza elektrik kablolarını bağlamak.", ex: "An electrician wired the new kitchen last week.", exTr: "Yeni mutfağın elektrik tesisatını geçen hafta bir elektrikçi döşedi." },
      { p: "verb", tr: "(para) havale etmek", d: "Parayı bir banka hesabından başka birine elektronik olarak göndermek.", ex: "My parents wired me some money for the rent.", exTr: "Annemle babam kira için bana biraz para havale etti." }
    ]
  },
  "wisdom": {
    senses: [
      { p: "noun", tr: "bilgelik, akıl", d: "Deneyim ve bilgiyle doğru karar verebilme yeteneği.", ex: "My grandmother is full of wisdom and good advice.", exTr: "Büyükannem bilgelik ve güzel öğütlerle dolu." },
      { p: "noun", tr: "yirmi yaş dişi (wisdom tooth)", d: "Ağzın en arkasında, genellikle geç çıkan üçüncü büyük azı dişi.", ex: "I had my wisdom teeth removed last year.", exTr: "Geçen yıl yirmi yaş dişlerimi çektirdim." }
    ]
  },
  "wizard": {
    senses: [
      { p: "noun", tr: "büyücü", d: "Masallarda ve hikâyelerde sihirli güçleri olan adam.", ex: "The old wizard turned the frog into a prince.", exTr: "Yaşlı büyücü kurbağayı prense dönüştürdü." },
      { p: "noun", tr: "(bir konuda) dahi, usta", d: "Bir işte son derece becerikli ve yetenekli kişi.", ex: "My sister is a wizard with computers.", exTr: "Kız kardeşim bilgisayar konusunda bir dahi." },
      { p: "noun", tr: "(bilgisayar) sihirbaz", d: "Bir programı adım adım kurmaya ya da ayarlamaya yardım eden araç.", ex: "Follow the setup wizard to install the printer.", exTr: "Yazıcıyı kurmak için kurulum sihirbazının adımlarını izle." }
    ]
  },
  "wonder": {
    senses: [
      { p: "verb", tr: "merak etmek", d: "Bir şeyi bilmek istemek ya da kendi kendine sormak.", ex: "I wonder why she didn't call me back.", exTr: "Neden beni geri aramadığını merak ediyorum." },
      { p: "noun", tr: "hayranlık, hayret", d: "Güzel ya da olağanüstü bir şey karşısında duyulan şaşkınlık ve hayranlık.", ex: "The children looked at the snow in wonder.", exTr: "Çocuklar kara hayranlıkla baktı." },
      { p: "noun", tr: "harika, mucize", d: "Çok etkileyici, olağanüstü şey; ör. dünyanın yedi harikası.", ex: "The pyramids are one of the wonders of the world.", exTr: "Piramitler dünyanın harikalarından biridir." }
    ],
    note: "'No wonder' kalıbı 'hiç şaşırtıcı değil' demektir: 'No wonder you're tired.'"
  },
  "workshop": {
    senses: [
      { p: "noun", tr: "atölye", d: "Bir şeylerin yapıldığı ya da onarıldığı çalışma yeri.", ex: "My uncle repairs old furniture in his workshop.", exTr: "Amcam atölyesinde eski mobilyaları tamir ediyor." },
      { p: "noun", tr: "çalıştay, uygulamalı eğitim", d: "Katılımcıların bir konuda birlikte çalışıp pratik yaptığı kısa eğitim toplantısı.", ex: "I attended a two-day workshop on first aid.", exTr: "İlk yardım üzerine iki günlük bir çalıştaya katıldım." }
    ]
  },
  "worm": {
    senses: [
      { p: "noun", tr: "solucan", d: "Toprakta yaşayan, bacaksız, uzun ve yumuşak gövdeli küçük hayvan.", ex: "Birds were pulling worms out of the wet ground.", exTr: "Kuşlar ıslak topraktan solucan çekip çıkarıyordu." },
      { p: "noun", tr: "(bağırsak) kurdu, parazit", d: "İnsan ya da hayvan bağırsağında yaşayan parazit kurt.", ex: "The vet gave our dog some medicine for worms.", exTr: "Veteriner köpeğimize kurt ilacı verdi." },
      { p: "noun", tr: "(bilgisayar) solucan virüsü", d: "Ağ üzerinden kendi kendine çoğalıp yayılan zararlı bilgisayar programı.", ex: "A worm spread through the company's computers overnight.", exTr: "Bir solucan virüsü bir gecede şirketin bilgisayarlarına yayıldı." }
    ]
  },
  "worn": {
    senses: [
      { p: "adjective", tr: "eskimiş, aşınmış", d: "Uzun süre kullanıldığı için yıpranmış ve eski görünen.", ex: "These shoes are worn, so I need new ones.", exTr: "Bu ayakkabılar eskimiş, yenilerine ihtiyacım var." },
      { p: "adjective", tr: "yorgun, bitkin (worn out)", d: "Çok çalışmaktan ya da uğraşmaktan aşırı yorgun düşmüş.", ex: "After the night shift, I was completely worn out.", exTr: "Nöbetten sonra tamamen bitkin düşmüştüm." },
      { p: "verb", tr: "giyilmiş (wear fiilinin 3. hâli)", d: "'Wear' fiilinin üçüncü hâli; giymiş ya da takmış anlamında kullanılır.", ex: "She has worn the same dress to every party.", exTr: "Her partiye aynı elbiseyi giydi." }
    ],
    note: "Düzensiz çekim: wear – wore – worn."
  },
  "worth": {
    senses: [
      { p: "adjective", tr: "değerinde", d: "Belirli bir para değerinde olan; ardından bir miktar gelir.", ex: "This old watch is worth about five hundred dollars.", exTr: "Bu eski saat yaklaşık beş yüz dolar değerinde." },
      { p: "adjective", tr: "(yapmaya) değer", d: "Yapılan zahmete, harcanan zamana ya da paraya değen.", ex: "The museum is really worth visiting.", exTr: "Müze gerçekten görülmeye değer." },
      { p: "noun", tr: "değer, kıymet", d: "Birinin ya da bir şeyin önemi, yararı ya da parasal karşılığı.", ex: "Don't let anyone make you doubt your own worth.", exTr: "Kimsenin sana kendi değerinden şüphe ettirmesine izin verme." }
    ],
    note: "'Worth' sonrasında fiil -ing alır: 'worth seeing', 'worth trying'; 'worth to see' yanlıştır."
  },
  "wound": {
    senses: [
      { p: "noun", tr: "yara", d: "Bıçak, kurşun gibi bir şeyle vücutta açılan, genellikle derin yara.", ex: "The nurse cleaned and dressed the wound.", exTr: "Hemşire yarayı temizleyip pansuman yaptı." },
      { p: "verb", tr: "yaralamak", d: "Birini silahla ya da keskin bir şeyle yaralamak; mecazen duygularını incitmek.", ex: "Two soldiers were badly wounded in the attack.", exTr: "Saldırıda iki asker ağır yaralandı." },
      { p: "verb", tr: "sardı, kurdu (wind fiilinin geçmişi)", d: "'Wind' fiilinin geçmiş hâli; bir şeyi sardı ya da saati kurdu anlamında.", ex: "She wound the bandage around his arm.", exTr: "Bandajı kolunun etrafına sardı." }
    ],
    note: "Yara anlamında /wuːnd/ okunur; 'wind' (sarmak) fiilinin geçmişi olan 'wound' ise /waʊnd/ okunur."
  },
  "zip": {
    senses: [
      { p: "noun", tr: "fermuar", d: "Giysi ya da çantayı açıp kapamaya yarayan dişli kapama düzeneği.", ex: "Can you help me with the zip on this dress?", exTr: "Bu elbisenin fermuarına yardım eder misin?" },
      { p: "verb", tr: "(dosya) sıkıştırmak", d: "Bilgisayar dosyalarını daha az yer kaplayacak biçimde tek dosyada toplamak.", ex: "Please zip the photos before you send them.", exTr: "Fotoğrafları göndermeden önce lütfen sıkıştır." },
      { p: "noun", tr: "posta kodu (zip code, ABD)", d: "ABD'de adreslerde kullanılan beş haneli posta kodu.", ex: "Please write your zip code on the form.", exTr: "Lütfen formun üzerine posta kodunu yaz." },
      { p: "verb", tr: "hızla geçmek", d: "Bir yerden bir yere çok hızlı ve kısa bir sesle hareket etmek.", ex: "A motorbike zipped past us on the road.", exTr: "Yolda bir motosiklet yanımızdan hızla geçip gitti." }
    ],
    note: "Fermuara İngiltere'de 'zip', ABD'de 'zipper' denir."
  },
  "abruptly": {
    senses: [
      { p: "adverb", tr: "aniden, birdenbire", d: "Beklenmedik bir anda, hiçbir uyarı olmadan.", ex: "The car stopped abruptly in front of the school.", exTr: "Araba okulun önünde aniden durdu." },
      { p: "adverb", tr: "ters bir şekilde, kabaca", d: "Kısa ve kaba bir tavırla, nezaket göstermeden.", ex: "He answered abruptly and left the room.", exTr: "Ters bir şekilde cevap verip odadan çıktı." }
    ]
  },
  "accordingly": {
    senses: [
      { p: "adverb", tr: "buna göre, uygun şekilde", d: "Duruma ya da söylenene uygun biçimde davranarak.", ex: "Read the instructions and fill in the form accordingly.", exTr: "Talimatları oku ve formu ona göre doldur." },
      { p: "adverb", tr: "bu nedenle, dolayısıyla", d: "Önceki cümlenin sonucunu bildirir; daha çok resmî yazıda kullanılır.", ex: "The roads were icy; accordingly, the school was closed.", exTr: "Yollar buzluydu; bu nedenle okul kapatıldı." }
    ]
  },
  "adopted": {
    senses: [
      { p: "adjective", tr: "evlatlık", d: "Başka bir aile tarafından yasal olarak evlat edinilmiş.", ex: "Their adopted daughter is now ten years old.", exTr: "Evlatlık kızları şimdi on yaşında." },
      { p: "adjective", tr: "benimsenmiş, kabul edilmiş", d: "Bir yöntem, kural ya da yer için sonradan seçilip benimsenmiş.", ex: "The newly adopted rules will start next month.", exTr: "Yeni kabul edilen kurallar gelecek ay yürürlüğe girecek." }
    ],
    note: "'Adopted' evlat edinilen çocuk için, 'adoptive' ise evlat edinen anne baba için kullanılır."
  },
  "alert": {
    senses: [
      { p: "adjective", tr: "uyanık, tetikte", d: "Çevresinde olanlara dikkat eden, hızlı tepki vermeye hazır.", ex: "Drivers must stay alert on long journeys.", exTr: "Sürücüler uzun yolculuklarda uyanık kalmalı." },
      { p: "verb", tr: "uyarmak, haber vermek", d: "Birine bir tehlike ya da sorun hakkında hemen bilgi vermek.", ex: "A neighbor alerted the police about the fire.", exTr: "Bir komşu yangını polise haber verdi." },
      { p: "noun", tr: "uyarı, alarm", d: "Tehlikeye karşı verilen uyarı ya da bildirim; 'on alert' tetikte demektir.", ex: "I got an alert on my phone about the storm.", exTr: "Telefonuma fırtınayla ilgili bir uyarı geldi." }
    ],
    note: "Tıpta 'alert and oriented' bilinci açık ve oryante demektir."
  },
  "alien": {
    senses: [
      { p: "noun", tr: "uzaylı", d: "Başka bir gezegenden geldiği düşünülen canlı.", ex: "The film is about aliens who visit the Earth.", exTr: "Film, Dünya'yı ziyaret eden uzaylılar hakkında." },
      { p: "noun", tr: "yabancı uyruklu kişi", d: "Bir ülkede yaşayan ama o ülkenin vatandaşı olmayan kişi; resmî dilde kullanılır.", ex: "The form asks if you are a citizen or an alien.", exTr: "Formda vatandaş mı yoksa yabancı uyruklu mu olduğunuz soruluyor." },
      { p: "adjective", tr: "yabancı, alışılmadık", d: "Birine tanıdık gelmeyen ya da alışkanlıklarına ve değerlerine uymayan.", ex: "Living in a big city felt alien to me at first.", exTr: "Büyük bir şehirde yaşamak ilk başta bana yabancı geldi." }
    ]
  },
  "ambassador": {
    senses: [
      { p: "noun", tr: "büyükelçi", d: "Bir ülkeyi başka bir ülkede temsil eden en üst düzey diplomat.", ex: "She was the first woman to serve as ambassador to Japan.", exTr: "Japonya'da büyükelçi olarak görev yapan ilk kadındı." },
      { p: "noun", tr: "temsilci, elçi", d: "Bir markayı, kurumu ya da fikri tanıtan ve temsil eden kişi.", ex: "The famous runner is a brand ambassador for a sports company.", exTr: "Ünlü koşucu bir spor şirketinin marka elçisi." }
    ]
  },
  "anchor": {
    senses: [
      { p: "noun", tr: "çapa, demir", d: "Gemiyi bir yerde tutmak için denizin dibine bırakılan ağır metal araç.", ex: "The boat's anchor got stuck between two rocks.", exTr: "Teknenin çapası iki kayanın arasına sıkıştı." },
      { p: "verb", tr: "sabitlemek", d: "Bir şeyi kımıldamayacak biçimde sıkıca bir yere bağlamak ya da tutturmak.", ex: "The tent was anchored to the ground with metal pegs.", exTr: "Çadır metal kazıklarla yere sabitlenmişti." },
      { p: "noun", tr: "haber sunucusu (ABD)", d: "Televizyonda haber programını sunan ana kişi; 'news anchor' olarak da geçer.", ex: "She has worked as a TV anchor for ten years.", exTr: "On yıldır televizyonda haber sunucusu olarak çalışıyor." },
      { p: "noun", tr: "(cerrahi) ankor, sütür ankoru", d: "Tendonu kemiğe tutturmak için kemiğe yerleştirilen, ipliği taşıyan küçük implant.", ex: "The surgeon used two anchors to repair the torn tendon.", exTr: "Cerrah yırtık tendonu onarmak için iki ankor kullandı." }
    ]
  },
  "appetite": {
    senses: [
      { p: "noun", tr: "iştah", d: "Yemek yeme isteği; hastalıkta iştahsızlık sık görülen bir belirtidir.", ex: "I've lost my appetite since I got sick.", exTr: "Hastalandığımdan beri iştahım kesildi." },
      { p: "noun", tr: "istek, ilgi", d: "Bir şeye karşı duyulan güçlü istek ya da ilgi.", ex: "Young people today have a big appetite for travel.", exTr: "Bugünün gençlerinde seyahate karşı büyük bir istek var." }
    ]
  },
  "artery": {
    senses: [
      { p: "noun", tr: "atardamar, arter", d: "Kanı kalpten vücudun diğer bölümlerine taşıyan kan damarı.", ex: "A blocked artery can cause a heart attack.", exTr: "Tıkalı bir atardamar kalp krizine yol açabilir." },
      { p: "noun", tr: "ana yol, arter", d: "Bir şehirde ya da ülkede trafiğin yoğun aktığı ana yol.", ex: "This road is the main artery into the city center.", exTr: "Bu yol şehir merkezine giden ana arter." }
    ]
  },
  "ash": {
    senses: [
      { p: "noun", tr: "kül", d: "Bir şey yandıktan sonra geriye kalan gri toz.", ex: "The volcano covered the village in ash.", exTr: "Yanardağ köyü külle kapladı." },
      { p: "noun", tr: "dişbudak (ağacı)", d: "Sert odunu olan, yaprağını döken büyük bir orman ağacı.", ex: "There is a tall ash tree behind our house.", exTr: "Evimizin arkasında uzun bir dişbudak ağacı var." }
    ],
    note: "Ölen birinin yakıldıktan sonra kalan külleri için çoğul 'ashes' kullanılır."
  },
  "bare": {
    senses: [
      { p: "adjective", tr: "çıplak, açık", d: "Giysiyle ya da örtüyle kapatılmamış; ör. çıplak ayak.", ex: "Don't touch the hot sand with your bare hands.", exTr: "Sıcak kuma çıplak ellerinle dokunma." },
      { p: "adjective", tr: "boş, eşyasız", d: "İçinde ya da üzerinde hiçbir şey bulunmayan, bomboş.", ex: "The walls of the new apartment were completely bare.", exTr: "Yeni dairenin duvarları bomboştu." },
      { p: "adjective", tr: "asgari, en temel", d: "Yalnızca en gerekli olan, fazlası olmayan; 'the bare minimum' kalıbında.", ex: "We only packed the bare essentials for the trip.", exTr: "Yolculuk için yalnızca en temel ihtiyaçları yanımıza aldık." }
    ],
    note: "'Bare' (çıplak) ile 'bear' (ayı; katlanmak) aynı okunur."
  },
  "beam": {
    senses: [
      { p: "noun", tr: "ışın, huzme", d: "Bir kaynaktan çıkan dar ve düz ışık demeti.", ex: "The car's headlights sent a bright beam across the field.", exTr: "Arabanın farları tarlaya parlak bir ışık huzmesi yaydı." },
      { p: "noun", tr: "kiriş", d: "Bir binanın çatısını ya da tavanını taşıyan uzun, kalın tahta veya metal.", ex: "The old house has wooden beams on the ceiling.", exTr: "Eski evin tavanında ahşap kirişler var." },
      { p: "verb", tr: "ışıl ışıl gülümsemek", d: "Mutluluktan yüzü aydınlanarak geniş bir gülümsemeyle bakmak.", ex: "She beamed with pride when she saw her exam results.", exTr: "Sınav sonuçlarını görünce gururla ışıl ışıl gülümsedi." }
    ]
  },
  "bearing": {
    senses: [
      { p: "noun", tr: "ilgi, etki", d: "Bir şeyin başka bir şey üzerindeki etkisi; 'have a bearing on' kalıbıyla.", ex: "Age has no bearing on the decision.", exTr: "Yaşın kararla hiçbir ilgisi yok." },
      { p: "noun", tr: "yön, konum", d: "Pusulaya göre belirlenen yön; 'lose your bearings' yönünü kaybetmek demektir.", ex: "We lost our bearings in the thick fog.", exTr: "Yoğun siste yönümüzü kaybettik." },
      { p: "noun", tr: "rulman, yatak", d: "Makinede dönen parçaların az sürtünmeyle dönmesini sağlayan parça.", ex: "The mechanic replaced a broken bearing in the wheel.", exTr: "Tamirci tekerlekteki bozuk rulmanı değiştirdi." }
    ],
    note: "Ortopedide 'weight-bearing' yük verme demektir: 'full weight-bearing' tam yük verme."
  },
  "bidding": {
    senses: [
      { p: "noun", tr: "teklif verme", d: "Açık artırmada ya da ihalede fiyat teklif etme süreci.", ex: "Online bidding for the car ends at midnight.", exTr: "Araba için internetten teklif verme gece yarısı sona eriyor." },
      { p: "noun", tr: "emir, istek", d: "Birinin verdiği emir ya da istek; 'at someone's bidding' birinin emriyle.", ex: "They did everything at the king's bidding.", exTr: "Her şeyi kralın emriyle yaptılar." }
    ]
  },
  "bind": {
    senses: [
      { p: "verb", tr: "bağlamak", d: "İp ya da başka bir şeyle sıkıca bağlamak, sarmak.", ex: "They bound the prisoner's hands with rope.", exTr: "Esirin ellerini iple bağladılar." },
      { p: "verb", tr: "(yasal olarak) bağlamak, yükümlü kılmak", d: "Bir sözleşme ya da yasayla birini bir şeyi yapmaya zorunlu kılmak.", ex: "The contract binds both sides for two years.", exTr: "Sözleşme iki tarafı da iki yıl boyunca bağlıyor." },
      { p: "verb", tr: "ciltlemek", d: "Sayfaları bir araya getirip kapakla birleştirerek kitap hâline getirmek.", ex: "The library binds old magazines into books.", exTr: "Kütüphane eski dergileri ciltleyip kitap hâline getiriyor." },
      { p: "verb", tr: "(biyoloji) bağlanmak", d: "Bir molekülün başka bir moleküle ya da reseptöre kimyasal olarak bağlanması.", ex: "The drug binds to receptors in the brain.", exTr: "İlaç beyindeki reseptörlere bağlanır." }
    ],
    note: "Düzensiz çekim: bind – bound – bound."
  },
  "bishop": {
    senses: [
      { p: "noun", tr: "piskopos", d: "Hristiyan kilisesinde bir bölgedeki rahiplerin başı olan yüksek rütbeli din adamı.", ex: "The bishop visited the small church in our village.", exTr: "Piskopos köyümüzdeki küçük kiliseyi ziyaret etti." },
      { p: "noun", tr: "(satranç) fil", d: "Satrançta tahtada yalnızca çapraz hareket eden taş.", ex: "She moved her bishop and won the game.", exTr: "Filini oynatıp oyunu kazandı." }
    ]
  },
  "blast": {
    senses: [
      { p: "noun", tr: "patlama", d: "Bomba ya da gaz gibi bir şeyin şiddetli biçimde patlaması.", ex: "Ten people were injured in the blast.", exTr: "Patlamada on kişi yaralandı." },
      { p: "noun", tr: "şiddetli esinti, hava akımı", d: "Ani ve güçlü bir rüzgâr ya da hava akımı.", ex: "A blast of cold air came in when I opened the door.", exTr: "Kapıyı açınca içeri soğuk bir hava dalgası girdi." },
      { p: "noun", tr: "çok eğlenceli şey (gayriresmî)", d: "Gayriresmî dilde çok eğlenceli geçen zaman; 'have a blast' kalıbıyla.", ex: "We had a blast at the birthday party.", exTr: "Doğum günü partisinde çok eğlendik." },
      { p: "verb", tr: "(müziği) son ses açmak", d: "Müziği ya da sesi çok yüksek sesle çalmak.", ex: "My neighbor blasts loud music every night.", exTr: "Komşum her gece müziği son ses açıyor." }
    ],
    note: "Hematolojide 'blast' olgunlaşmamış kan hücresidir; lösemide periferik kanda blast görülebilir."
  },
  "bolt": {
    senses: [
      { p: "noun", tr: "cıvata, sürgü", d: "Somunla parçaları tutturan vida ya da kapıyı kilitleyen sürgü.", ex: "Tighten the bolts on the wheel before you drive.", exTr: "Arabayı sürmeden önce tekerleğin cıvatalarını sık." },
      { p: "noun", tr: "yıldırım", d: "Gökyüzünden yere inen tek bir şimşek çizgisi; 'a bolt of lightning'.", ex: "A bolt of lightning hit the old tree.", exTr: "Yaşlı ağaca yıldırım düştü." },
      { p: "verb", tr: "aniden fırlamak, kaçmak", d: "Korkuyla ya da birdenbire çok hızlı koşarak bir yerden kaçmak.", ex: "The horse bolted when it heard the loud noise.", exTr: "At yüksek sesi duyunca birden kaçtı." }
    ]
  },
  "booth": {
    senses: [
      { p: "noun", tr: "kabin, kulübe", d: "İçinde bir kişinin bir şey yaptığı küçük kapalı bölme; ör. telefon kulübesi.", ex: "There used to be a phone booth on every corner.", exTr: "Eskiden her köşede bir telefon kulübesi vardı." },
      { p: "noun", tr: "stant", d: "Fuarda ya da pazarda ürünlerin sergilendiği veya satıldığı küçük bölüm.", ex: "Our company has a booth at the medical congress.", exTr: "Şirketimizin tıp kongresinde bir standı var." },
      { p: "noun", tr: "(restoranda) separe", d: "Restoranda karşılıklı koltukları ve bir masası olan bölme.", ex: "We sat in a booth near the window.", exTr: "Pencerenin yanındaki bir separeye oturduk." }
    ]
  },
  "bracket": {
    senses: [
      { p: "noun", tr: "parantez, ayraç", d: "Bir sözcüğü ya da sayıyı ayırmak için kullanılan ( ) ya da [ ] işaretleri.", ex: "Put the patient's age in brackets after the name.", exTr: "Hastanın yaşını adından sonra parantez içinde yaz." },
      { p: "noun", tr: "(yaş, gelir) grubu, dilim", d: "Yaş ya da gelir gibi belirli sınırlar arasında kalan grup.", ex: "Most of our patients are in the older age bracket.", exTr: "Hastalarımızın çoğu ileri yaş grubunda." },
      { p: "noun", tr: "dirsek, raf desteği", d: "Duvara raf gibi bir şeyi tutturmak için kullanılan L biçimli metal parça.", ex: "We need two metal brackets to hold the shelf.", exTr: "Rafı tutmak için iki metal dirseğe ihtiyacımız var." }
    ],
    note: "İngiltere'de 'brackets' normal parantezdir; ABD'de buna 'parentheses' denir, 'brackets' ise köşeli parantezdir."
  },
  "breeding": {
    senses: [
      { p: "noun", tr: "(hayvan) üreme, çiftleşme", d: "Hayvanların yavru yapmak için çiftleşmesi.", ex: "Many birds come back here in spring to breed during the breeding season.", exTr: "Birçok kuş baharda üreme mevsiminde çiftleşmek için buraya geri döner." },
      { p: "noun", tr: "yetiştirme, ıslah", d: "İstenen özellikleri elde etmek için hayvan ya da bitki yetiştirme.", ex: "Horse breeding is a big business in this region.", exTr: "Bu bölgede at yetiştiriciliği büyük bir iş." },
      { p: "noun", tr: "terbiye, görgü", d: "Kişinin aileden aldığı görgü ve terbiye; eski bir kullanımdır.", ex: "Her polite manners showed good breeding.", exTr: "Kibar tavırları iyi bir terbiye aldığını gösteriyordu." }
    ],
    note: "'Breeding ground' mecazen bir şeyin üreyip yayıldığı ortamdır: 'a breeding ground for bacteria.'"
  },
  "breezy": {
    senses: [
      { p: "adjective", tr: "esintili, rüzgârlı", d: "Hafif ama sürekli bir rüzgârın estiği hava için kullanılır.", ex: "Bring a jacket, it gets breezy near the sea in the evening.", exTr: "Bir ceket al, akşamları deniz kenarı esintili oluyor." },
      { p: "adjective", tr: "neşeli, rahat tavırlı", d: "Kendinden emin, neşeli ve kaygısız bir tavırla davranan.", ex: "She answered the questions in a breezy, friendly way.", exTr: "Soruları rahat ve samimi bir tavırla yanıtladı." }
    ]
  },
  "bubbly": {
    senses: [
      { p: "adjective", tr: "neşeli, hayat dolu", d: "Enerjik, neşeli ve konuşkan bir kişiliğe sahip.", ex: "Our new receptionist is very bubbly and friendly.", exTr: "Yeni resepsiyonistimiz çok neşeli ve güler yüzlü." },
      { p: "adjective", tr: "köpüklü, kabarcıklı", d: "İçinde çok sayıda gaz kabarcığı bulunan.", ex: "The children love bubbly drinks like soda.", exTr: "Çocuklar gazoz gibi köpüklü içecekleri çok sever." },
      { p: "noun", tr: "şampanya (gayriresmî)", d: "Gayriresmî dilde şampanya ya da köpüklü şarap.", ex: "We opened a bottle of bubbly to celebrate.", exTr: "Kutlamak için bir şişe şampanya açtık." }
    ]
  },
  "bump": {
    senses: [
      { p: "verb", tr: "çarpmak, toslamak", d: "Yanlışlıkla bir şeye ya da birine hafifçe vurmak.", ex: "Be careful not to bump the table with your bag.", exTr: "Çantanla masaya çarpmamaya dikkat et." },
      { p: "noun", tr: "tümsek", d: "Yolun ya da bir yüzeyin kabarık, yüksek kısmı.", ex: "Drive slowly, there are bumps in the road.", exTr: "Yavaş sür, yolda tümsekler var." },
      { p: "noun", tr: "şişlik", d: "Bir darbeden sonra vücutta oluşan küçük kabarıklık.", ex: "My son has a big bump on his forehead after he fell.", exTr: "Oğlumun düştükten sonra alnında büyük bir şişlik var." },
      { p: "phrasal verb", tr: "(bump into) rastlamak", d: "Biriyle beklenmedik biçimde karşılaşmak; 'bump into someone' kalıbıyla.", ex: "I bumped into an old friend at the supermarket.", exTr: "Süpermarkette eski bir arkadaşıma rastladım." }
    ]
  },
  "bust": {
    senses: [
      { p: "verb", tr: "kırmak, bozmak (gayriresmî)", d: "Gayriresmî dilde bir şeyi kırmak ya da bozmak.", ex: "Who busted the lock on the back door?", exTr: "Arka kapının kilidini kim kırdı?" },
      { p: "adjective", tr: "iflas etmiş (go bust)", d: "Bir şirketin parası bitip kapanması; 'go bust' kalıbıyla kullanılır.", ex: "The small company went bust after two years.", exTr: "Küçük şirket iki yıl sonra iflas etti." },
      { p: "noun", tr: "büst", d: "Bir kişinin baş, boyun ve omuzlarını gösteren heykel.", ex: "There is a bust of Atatürk in the school garden.", exTr: "Okul bahçesinde bir Atatürk büstü var." }
    ]
  },
  "buzz": {
    senses: [
      { p: "noun", tr: "vızıltı, uğultu", d: "Arı gibi böceklerin ya da makinelerin çıkardığı sürekli alçak ses.", ex: "I could hear the buzz of a bee near the window.", exTr: "Pencerenin yanında bir arının vızıltısını duyabiliyordum." },
      { p: "noun", tr: "heyecan, coşku", d: "Bir yerdeki canlı ve heyecanlı hava ya da kısa süreli coşku.", ex: "There was a real buzz in the city before the final.", exTr: "Finalden önce şehirde gerçek bir heyecan vardı." },
      { p: "verb", tr: "(telefon) titremek", d: "Telefonun titreşimle ya da kısa bir sesle bildirim vermesi.", ex: "My phone buzzed in my pocket during the lecture.", exTr: "Ders sırasında telefonum cebimde titredi." }
    ]
  },
  "cane": {
    senses: [
      { p: "noun", tr: "baston", d: "Yürürken destek almak için kullanılan değnek.", ex: "After the hip surgery, she walked with a cane.", exTr: "Kalça ameliyatından sonra bastonla yürüdü." },
      { p: "noun", tr: "kamış", d: "Şeker kamışı ya da bambu gibi bitkilerin uzun ve boğumlu sapı.", ex: "Sugar cane grows well in hot, wet countries.", exTr: "Şeker kamışı sıcak ve yağışlı ülkelerde iyi yetişir." }
    ]
  },
  "carrier": {
    senses: [
      { p: "noun", tr: "taşıyıcı (hastalık, gen)", d: "Bir hastalık etkenini ya da geni taşıyıp başkalarına geçirebilen, çoğu zaman belirtisiz kişi.", ex: "She is a carrier of the gene but has no symptoms.", exTr: "Bu genin taşıyıcısı ama hiçbir belirtisi yok." },
      { p: "noun", tr: "taşımacılık şirketi, havayolu", d: "Yolcu ya da yük taşıyan şirket; özellikle havayolu şirketi.", ex: "Which carrier are you flying with to London?", exTr: "Londra'ya hangi havayolu şirketiyle uçuyorsun?" }
    ]
  },
  "carve": {
    senses: [
      { p: "verb", tr: "oymak, yontmak", d: "Tahtayı ya da taşı keserek ona bir şekil vermek.", ex: "My grandfather carved this little bird from wood.", exTr: "Bu küçük kuşu dedem tahtadan oydu." },
      { p: "verb", tr: "(eti) dilimlemek", d: "Pişmiş büyük bir et parçasını sofrada ince dilimlere kesmek.", ex: "Can you carve the chicken while I make the salad?", exTr: "Ben salatayı yaparken sen tavuğu dilimleyebilir misin?" }
    ]
  },
  "casually": {
    senses: [
      { p: "adverb", tr: "rahat, gündelik şekilde", d: "Resmî olmayan, rahat bir biçimde; ör. rahat giyinmek.", ex: "You can dress casually for the party.", exTr: "Partiye rahat giyinebilirsin." },
      { p: "adverb", tr: "laf arasında, umursamazca", d: "Önemsemiyormuş gibi, sanki önemsiz bir şeymiş gibi.", ex: "She casually mentioned that she was moving to Canada.", exTr: "Kanada'ya taşınacağını laf arasında söyledi." }
    ]
  },
  "caution": {
    senses: [
      { p: "noun", tr: "dikkat, ihtiyat", d: "Tehlikeden ya da hatadan kaçınmak için gösterilen özen.", ex: "Use this medicine with caution in elderly patients.", exTr: "Bu ilacı yaşlı hastalarda dikkatli kullanın." },
      { p: "noun", tr: "uyarı, ihtar", d: "Özellikle polisin küçük bir suç için verdiği resmî uyarı.", ex: "The police let the young driver go with a caution.", exTr: "Polis genç sürücüyü bir uyarıyla serbest bıraktı." }
    ],
    note: "'Caution' fiil olarak da kullanılır: 'caution someone against something' birini bir şeye karşı uyarmak."
  },
  "chancellor": {
    senses: [
      { p: "noun", tr: "şansölye (Almanya başbakanı)", d: "Almanya ve Avusturya'da hükümetin başı olan kişi.", ex: "The German chancellor visited Ankara last week.", exTr: "Almanya Başbakanı geçen hafta Ankara'yı ziyaret etti." },
      { p: "noun", tr: "(İngiltere) maliye bakanı", d: "Birleşik Krallık'ta ekonomi ve bütçeden sorumlu bakan; 'Chancellor of the Exchequer'.", ex: "The Chancellor announced new taxes in the budget.", exTr: "Maliye Bakanı bütçede yeni vergiler açıkladı." },
      { p: "noun", tr: "rektör", d: "Bazı üniversitelerde en üst yönetici ya da onursal başkan.", ex: "The chancellor of the university gave a speech at graduation.", exTr: "Üniversitenin rektörü mezuniyette bir konuşma yaptı." }
    ]
  },
  "charm": {
    senses: [
      { p: "noun", tr: "çekicilik, cazibe", d: "İnsanları etkileyen ve hoşlarına giden sevimli, çekici özellik.", ex: "Everyone loves her for her warmth and charm.", exTr: "Sıcaklığı ve cazibesi yüzünden herkes onu çok sever." },
      { p: "noun", tr: "muska, uğur", d: "Uğur getirdiğine inanılan küçük nesne ya da bilezikte taşınan süs.", ex: "He always carries a lucky charm in his pocket.", exTr: "Cebinde hep bir uğur taşır." },
      { p: "verb", tr: "büyülemek, etkilemek", d: "Birini sevimliliğiyle etkileyip hoşuna gitmek.", ex: "The little girl charmed everyone at the dinner.", exTr: "Küçük kız yemekte herkesi büyüledi." }
    ],
    note: "'Work like a charm' çok iyi işe yaramak, tıkır tıkır işlemek demektir."
  },
  "chill": {
    senses: [
      { p: "noun", tr: "serinlik, soğukluk", d: "Havadaki hafif ama rahatsız edici soğukluk.", ex: "You can feel the chill of autumn in the mornings now.", exTr: "Artık sabahları sonbaharın serinliğini hissedebiliyorsun." },
      { p: "noun", tr: "üşüme, titreme", d: "Ateşle birlikte görülebilen soğuk hissi ve titreme; tıpta çoğunlukla 'chills' olarak geçer.", ex: "The patient had a high fever and chills.", exTr: "Hastanın yüksek ateşi ve titremesi vardı." },
      { p: "verb", tr: "soğutmak", d: "Yiyeceği ya da içeceği buzdolabında soğuk hâle getirmek.", ex: "Chill the dessert for two hours before serving.", exTr: "Tatlıyı servis etmeden önce iki saat soğutun." },
      { p: "phrasal verb", tr: "(chill out) rahatlamak, kafa dinlemek", d: "Gayriresmî dilde dinlenmek, kafa dinlemek ya da sakinleşmek.", ex: "We just chilled out at home all weekend.", exTr: "Bütün hafta sonu evde kafa dinledik." }
    ]
  },
  "circuit": {
    senses: [
      { p: "noun", tr: "(elektrik) devre", d: "Elektrik akımının içinden geçtiği kapalı yol.", ex: "There is a problem in the electrical circuit.", exTr: "Elektrik devresinde bir sorun var." },
      { p: "noun", tr: "pist", d: "Araba ya da motosiklet yarışlarının yapıldığı kapalı yarış yolu.", ex: "The racing circuit is just outside the city.", exTr: "Yarış pisti şehrin hemen dışında." },
      { p: "noun", tr: "tur, dolaşma", d: "Bir yerin çevresinde dolaşıp başlangıç noktasına dönülen yol.", ex: "We ran two circuits of the park before breakfast.", exTr: "Kahvaltıdan önce parkın etrafında iki tur koştuk." }
    ]
  },
  "clip": {
    senses: [
      { p: "noun", tr: "klip, kısa video", d: "Bir filmden ya da programdan alınmış kısa bölüm.", ex: "She sent me a funny video clip of her cat.", exTr: "Bana kedisinin komik bir videosunu gönderdi." },
      { p: "noun", tr: "ataş, toka, klips", d: "Kâğıtları, saçı ya da başka şeyleri bir arada tutan küçük metal veya plastik parça.", ex: "Use a clip to keep these papers together.", exTr: "Bu kâğıtları bir arada tutmak için ataş kullan." },
      { p: "verb", tr: "kırpmak, kesmek", d: "Makasla bir şeyin küçük bir kısmını kesmek.", ex: "I clip my dog's nails once a month.", exTr: "Köpeğimin tırnaklarını ayda bir keserim." }
    ]
  },
  "clog": {
    senses: [
      { p: "verb", tr: "tıkamak, tıkanmak", d: "Bir boruyu ya da yolu, bir şey birikerek geçişi engelleyecek biçimde kapamak.", ex: "Leaves have clogged the gutters on the roof.", exTr: "Yapraklar çatıdaki olukları tıkamış." },
      { p: "noun", tr: "takunya", d: "Kalın tahta tabanlı, genellikle arkası açık ayakkabı.", ex: "Many nurses wear clogs at work.", exTr: "Birçok hemşire işte takunya giyer." }
    ]
  },
  "coarse": {
    senses: [
      { p: "adjective", tr: "iri taneli, pürüzlü", d: "Yüzeyi sert ve pürüzlü ya da taneleri iri olan.", ex: "Use coarse salt for this recipe.", exTr: "Bu tarif için iri taneli tuz kullan." },
      { p: "adjective", tr: "kaba, terbiyesiz", d: "Davranışı ya da konuşması nezaketsiz ve görgüsüz.", ex: "His coarse jokes upset some of the guests.", exTr: "Kaba şakaları bazı misafirleri üzdü." }
    ],
    note: "'Coarse' (kaba) ile 'course' (ders; rota) aynı okunur."
  },
  "colon": {
    senses: [
      { p: "noun", tr: "iki nokta üst üste", d: "Bir listeden ya da açıklamadan önce kullanılan (:) noktalama işareti.", ex: "Put a colon before the list of names.", exTr: "İsim listesinden önce iki nokta üst üste koy." },
      { p: "noun", tr: "kolon, kalın bağırsak", d: "Kalın bağırsağın çekumdan rektuma uzanan en uzun bölümü.", ex: "Regular screening can find colon cancer early.", exTr: "Düzenli tarama kolon kanserini erken bulabilir." }
    ]
  },
  "comic": {
    senses: [
      { p: "adjective", tr: "komik, güldürü", d: "Komik olan ya da güldürmek amacıyla yazılmış veya yapılmış.", ex: "The film has some great comic moments.", exTr: "Filmde çok güzel komik anlar var." },
      { p: "noun", tr: "çizgi roman", d: "Hikâyeyi resimlerle ve konuşma balonlarıyla anlatan dergi ya da kitap.", ex: "My son reads comics before going to bed.", exTr: "Oğlum yatmadan önce çizgi roman okur." },
      { p: "noun", tr: "komedyen", d: "İnsanları güldürmeyi meslek edinmiş kişi.", ex: "The comic told jokes for an hour.", exTr: "Komedyen bir saat boyunca fıkra anlattı." }
    ]
  },
  "commute": {
    senses: [
      { p: "verb", tr: "(işe) gidip gelmek", d: "Ev ile iş ya da okul arasında düzenli olarak yolculuk etmek.", ex: "I commute to the hospital by metro every day.", exTr: "Hastaneye her gün metroyla gidip geliyorum." },
      { p: "verb", tr: "(cezayı) hafifletmek", d: "Hukukta verilen bir cezayı daha hafif bir cezaya çevirmek.", ex: "The death sentence was commuted to life in prison.", exTr: "İdam cezası ömür boyu hapse çevrildi." }
    ]
  },
  "complimentary": {
    senses: [
      { p: "adjective", tr: "ücretsiz, ikram", d: "Otel, restoran gibi bir işletmenin müşteriye bedava sunduğu.", ex: "The hotel offers complimentary breakfast to all guests.", exTr: "Otel tüm misafirlerine ücretsiz kahvaltı sunuyor." },
      { p: "adjective", tr: "övgü dolu, iltifat eden", d: "Birini ya da bir şeyi öven, beğeni bildiren.", ex: "My boss was very complimentary about my report.", exTr: "Patronum raporum hakkında çok övücü konuştu." }
    ],
    note: "'Complimentary' (övgü dolu; ücretsiz) ile 'complementary' (tamamlayıcı) karıştırılır; 'complementary medicine' tamamlayıcı tıptır."
  },
  "compromise": {
    senses: [
      { p: "noun", tr: "uzlaşma, orta yol", d: "İki tarafın da bazı isteklerinden vazgeçerek anlaşmaya varması.", ex: "Marriage is often about finding a compromise.", exTr: "Evlilik çoğu zaman orta yolu bulmaktır." },
      { p: "verb", tr: "tehlikeye atmak, zayıflatmak", d: "Bir şeyin güvenliğini, kalitesini ya da itibarını zayıflatmak veya tehlikeye sokmak.", ex: "Don't compromise your health by working too much.", exTr: "Çok fazla çalışarak sağlığını tehlikeye atma." }
    ],
    note: "Tıpta 'immunocompromised' bağışıklığı baskılanmış demektir; 'vascular compromise' dolaşımın bozulmasıdır."
  },
  "con": {
    senses: [
      { p: "noun", tr: "eksi yön, dezavantaj", d: "Bir şeyin olumsuz tarafı; 'pros and cons' artılar ve eksiler demektir.", ex: "We discussed the pros and cons of the new treatment.", exTr: "Yeni tedavinin artılarını ve eksilerini konuştuk." },
      { p: "verb", tr: "dolandırmak, kandırmak", d: "Gayriresmî dilde birini yalanla kandırıp parasını almak.", ex: "A man conned my grandmother out of her savings.", exTr: "Bir adam büyükannemi kandırıp birikimlerini aldı." }
    ]
  },
  "conductor": {
    senses: [
      { p: "noun", tr: "orkestra şefi", d: "Bir orkestrayı ya da koroyu yöneten kişi.", ex: "The conductor raised her arms, and the music began.", exTr: "Şef kollarını kaldırdı ve müzik başladı." },
      { p: "noun", tr: "kondüktör, biletçi", d: "Trende ya da otobüste biletleri kontrol eden görevli.", ex: "The conductor checked our tickets on the train.", exTr: "Kondüktör trende biletlerimizi kontrol etti." },
      { p: "noun", tr: "iletken", d: "Elektriği ya da ısıyı ileten madde.", ex: "Copper is a good conductor of electricity.", exTr: "Bakır iyi bir elektrik iletkenidir." }
    ]
  },
  "cone": {
    senses: [
      { p: "noun", tr: "koni", d: "Tabanı daire olan ve sivri bir uçta biten şekil; trafik konisi gibi.", ex: "Workers put orange cones around the hole in the road.", exTr: "İşçiler yoldaki çukurun etrafına turuncu koniler koydu." },
      { p: "noun", tr: "(dondurma) külahı", d: "Dondurmanın konulduğu, yenebilen koni biçimli bisküvi.", ex: "I'd like two scoops of chocolate in a cone.", exTr: "Külahta iki top çikolatalı istiyorum." },
      { p: "noun", tr: "kozalak", d: "Çam gibi ağaçların tohumlarını taşıyan sert, pullu meyvesi.", ex: "The children collected pine cones in the forest.", exTr: "Çocuklar ormanda çam kozalağı topladı." },
      { p: "noun", tr: "(göz) koni hücresi", d: "Retinada renkleri ve ayrıntıları algılayan ışığa duyarlı hücre.", ex: "Cones in the eye help us see colors.", exTr: "Gözdeki koni hücreleri renkleri görmemize yardım eder." }
    ]
  },
  "conjunction": {
    senses: [
      { p: "noun", tr: "bağlaç", d: "Sözcükleri ya da cümleleri birbirine bağlayan sözcük; ör. and, but.", ex: "The word because is a conjunction that gives a reason.", exTr: "'Because' sözcüğü neden bildiren bir bağlaçtır." },
      { p: "noun", tr: "birlikte (in conjunction with)", d: "Bir şeyle birlikte, ona eşlik ederek; 'in conjunction with' kalıbıyla.", ex: "This drug is used in conjunction with physiotherapy.", exTr: "Bu ilaç fizyoterapiyle birlikte kullanılır." }
    ]
  },
  "console": {
    senses: [
      { p: "verb", tr: "teselli etmek, avutmak", d: "Üzgün ya da acı çeken birini rahatlatmaya çalışmak.", ex: "She tried to console her friend after the funeral.", exTr: "Cenazeden sonra arkadaşını teselli etmeye çalıştı." },
      { p: "noun", tr: "(oyun) konsol, kontrol paneli", d: "Televizyona bağlanan video oyun cihazı ya da düğmelerin bulunduğu kontrol paneli.", ex: "He spends hours playing games on his console.", exTr: "Saatlerce konsolunda oyun oynuyor." }
    ],
    note: "Fiil ikinci heceden (conSOLE), isim ilk heceden (CONsole) vurgulanır."
  },
  "constitution": {
    senses: [
      { p: "noun", tr: "anayasa", d: "Bir devletin temel yasası; yönetimin ilke ve kurallarını belirler.", ex: "The new constitution was accepted by the people.", exTr: "Yeni anayasa halk tarafından kabul edildi." },
      { p: "noun", tr: "bünye", d: "Bir kişinin genel sağlık durumu ve hastalıklara karşı direnci.", ex: "She has a strong constitution and rarely gets ill.", exTr: "Güçlü bir bünyesi var, nadiren hastalanır." }
    ]
  },
  "consultant": {
    senses: [
      { p: "noun", tr: "danışman", d: "Bir konuda uzman olan ve kurumlara ücret karşılığı tavsiye veren kişi.", ex: "My cousin works as a financial consultant for small businesses.", exTr: "Kuzenim küçük işletmelere mali danışmanlık yapıyor." },
      { p: "noun", tr: "(İngiltere) kıdemli uzman hekim", d: "İngiltere'de hastanede bir bölümde en kıdemli düzeydeki uzman doktor.", ex: "She works as a consultant surgeon in a London hospital.", exTr: "Londra'daki bir hastanede kıdemli uzman cerrah olarak çalışıyor." }
    ],
    note: "ABD'de hastanedeki kıdemli uzman hekime 'consultant' değil, 'attending physician' denir."
  },
  "crude": {
    senses: [
      { p: "adjective", tr: "ham, işlenmemiş", d: "Doğal hâlinde olan, henüz arıtılmamış; ör. ham petrol.", ex: "The ship was carrying thousands of barrels of crude oil.", exTr: "Gemi binlerce varil ham petrol taşıyordu." },
      { p: "adjective", tr: "kabaca yapılmış, özensiz", d: "Basit ve özensiz yapılmış ya da ayrıntısı az olan.", ex: "The children made a crude map of the village.", exTr: "Çocuklar köyün kabaca bir haritasını çizdi." },
      { p: "adjective", tr: "kaba, terbiyesiz", d: "Konuşması ya da şakaları kaba ve uygunsuz olan.", ex: "Please don't tell crude jokes in front of the kids.", exTr: "Lütfen çocukların yanında kaba şakalar yapma." }
    ],
    note: "Epidemiyolojide 'crude rate' ham orandır; yaş gibi etkenlere göre düzeltilmemiştir."
  },
  "cuff": {
    senses: [
      { p: "noun", tr: "kol ağzı, manşet", d: "Gömlek ya da ceket kolunun bilek kısmındaki kenar.", ex: "There's a coffee stain on the cuff of my shirt.", exTr: "Gömleğimin kol ağzında kahve lekesi var." },
      { p: "noun", tr: "kelepçe (handcuffs)", d: "Polisin tutuklunun bileklerine taktığı birbirine bağlı iki metal halka.", ex: "The police led the man away in cuffs.", exTr: "Polis adamı kelepçeli olarak götürdü." },
      { p: "noun", tr: "(tansiyon aleti) manşon, kaf", d: "Tansiyon ölçülürken kola sarılıp şişirilen bant.", ex: "The nurse wrapped the cuff around my arm.", exTr: "Hemşire tansiyon manşonunu koluma sardı." },
      { p: "noun", tr: "(rotator) manşet", d: "Omuz eklemini saran dört kas ve tendondan oluşan yapı; 'rotator cuff'.", ex: "My father tore his rotator cuff while playing tennis.", exTr: "Babam tenis oynarken rotator manşetini yırttı." }
    ],
    note: "'Off the cuff' hazırlıksız, doğaçlama demektir: 'an off-the-cuff remark.'"
  },
  "cultivate": {
    senses: [
      { p: "verb", tr: "(toprağı) işlemek, yetiştirmek", d: "Toprağı sürüp ekin ya da bitki yetiştirmek.", ex: "Farmers here cultivate rice and cotton.", exTr: "Buradaki çiftçiler pirinç ve pamuk yetiştiriyor." },
      { p: "verb", tr: "geliştirmek, kurmak", d: "Bir beceriyi, ilişkiyi ya da alışkanlığı zamanla emek vererek geliştirmek.", ex: "She worked hard to cultivate good relationships with her colleagues.", exTr: "İş arkadaşlarıyla iyi ilişkiler kurmak için çok çabaladı." }
    ]
  },
  "cure": {
    senses: [
      { p: "noun", tr: "tedavi, çare", d: "Bir hastalığı tamamen iyileştiren ilaç ya da tedavi yöntemi.", ex: "There is still no cure for the common cold.", exTr: "Soğuk algınlığının hâlâ kesin bir tedavisi yok." },
      { p: "verb", tr: "(et, balık) kurutmak, tuzlamak", d: "Eti ya da balığı tuz, duman veya kurutmayla uzun süre dayanacak hâle getirmek.", ex: "Pastırma is beef that is cured with salt and spices.", exTr: "Pastırma, tuz ve baharatla kurutulmuş sığır etidir." }
    ],
    note: "'Cure' tamamen iyileştirmek demektir; 'treat' ise iyileşme garantisi olmadan tedavi etmektir."
  },
  "curse": {
    senses: [
      { p: "noun", tr: "lanet, beddua", d: "Birinin başına kötülük gelmesi için edilen sihirli söz ya da dua.", ex: "The villagers believed there was a curse on the old house.", exTr: "Köylüler eski evin lanetli olduğuna inanıyordu." },
      { p: "verb", tr: "küfretmek, sövmek", d: "Öfkeyle kaba ve kötü sözler söylemek.", ex: "He cursed loudly when he hit his finger with the hammer.", exTr: "Çekiçle parmağına vurunca yüksek sesle küfretti." }
    ]
  },
  "dash": {
    senses: [
      { p: "verb", tr: "koşmak, fırlamak", d: "Bir yere çok hızlı ve aceleyle gitmek.", ex: "I have to dash, or I'll miss the bus.", exTr: "Hemen çıkmam lazım, yoksa otobüsü kaçıracağım." },
      { p: "noun", tr: "tire, kısa çizgi", d: "Cümlede ara söz ya da ek bilgi için kullanılan uzun çizgi işareti.", ex: "Use a dash to add extra information in a sentence.", exTr: "Bir cümlede ek bilgi vermek için tire kullan." },
      { p: "noun", tr: "azıcık, bir tutam", d: "Yemeğe ya da içeceğe eklenen çok küçük bir miktar.", ex: "Add a dash of lemon juice to the soup.", exTr: "Çorbaya birkaç damla limon suyu ekle." },
      { p: "verb", tr: "(umudu) yıkmak", d: "Birinin umudunu ya da planını yok etmek; 'dash someone's hopes' kalıbıyla.", ex: "The injury dashed his hopes of playing in the final.", exTr: "Sakatlık finalde oynama umutlarını yıktı." }
    ]
  },
  "dawn": {
    senses: [
      { p: "noun", tr: "şafak, tan", d: "Sabah güneşin doğmaya başladığı, havanın aydınlandığı zaman.", ex: "The fishermen go out to sea before dawn.", exTr: "Balıkçılar şafak sökmeden denize açılır." },
      { p: "noun", tr: "başlangıç, doğuş", d: "Bir dönemin ya da olayın başlangıcı.", ex: "This invention marked the dawn of a new age.", exTr: "Bu buluş yeni bir çağın başlangıcı oldu." },
      { p: "phrasal verb", tr: "(dawn on) aklına gelmek, fark etmek", d: "Bir şeyin birinin aklına birden gelmesi; 'it dawned on me' kalıbıyla.", ex: "It suddenly dawned on me that I had left my keys at home.", exTr: "Anahtarlarımı evde unuttuğum birden aklıma geldi." }
    ]
  },
  "decent": {
    senses: [
      { p: "adjective", tr: "düzgün, makul", d: "Yeterince iyi ve kabul edilebilir nitelikte olan.", ex: "You need a decent salary to live in this city.", exTr: "Bu şehirde yaşamak için makul bir maaşa ihtiyacın var." },
      { p: "adjective", tr: "dürüst, terbiyeli", d: "Ahlaklı, dürüst ve başkalarına saygı gösteren biri için kullanılır.", ex: "Her father was a kind and decent man.", exTr: "Babası nazik ve dürüst bir adamdı." },
      { p: "adjective", tr: "giyinik, üstü başı düzgün", d: "Gayriresmî dilde üzerinde uygun giysiler olan, çıplak olmayan.", ex: "Can I come in? Are you decent?", exTr: "Girebilir miyim? Üstün başın düzgün mü?" }
    ]
  },
  "decisive": {
    senses: [
      { p: "adjective", tr: "belirleyici, kesin", d: "Bir sonucu ya da olayın gidişatını açıkça belirleyen.", ex: "Early treatment can be decisive for the patient's recovery.", exTr: "Erken tedavi, hastanın iyileşmesinde belirleyici olabilir." },
      { p: "adjective", tr: "kararlı, hızlı karar veren", d: "Tereddüt etmeden hızlı ve kesin kararlar verebilen.", ex: "A good surgeon must be calm and decisive.", exTr: "İyi bir cerrah sakin ve kararlı olmalı." }
    ]
  },
  "deck": {
    senses: [
      { p: "noun", tr: "güverte", d: "Bir geminin üzerinde yürünebilen düz zemin.", ex: "The passengers were dancing on the deck all night.", exTr: "Yolcular bütün gece güvertede dans ediyordu." },
      { p: "noun", tr: "(iskambil) deste", d: "Bir oyun için kullanılan iskambil kâğıtlarının tamamı.", ex: "Shuffle the deck before you deal the cards.", exTr: "Kâğıtları dağıtmadan önce desteyi karıştır." },
      { p: "noun", tr: "ahşap teras", d: "Evin dışında, yerden biraz yüksekte yapılmış ahşap zemin.", ex: "In summer we eat dinner out on the deck.", exTr: "Yazın akşam yemeğini dışarıda, ahşap terasta yeriz." },
      { p: "noun", tr: "(otobüs) kat", d: "Çift katlı otobüsün katlarından biri.", ex: "Let's sit on the top deck of the bus.", exTr: "Otobüsün üst katına oturalım." }
    ],
    note: "Kâğıt destesine İngiltere'de çoğunlukla 'a pack of cards', ABD'de 'a deck of cards' denir."
  },
  "deed": {
    senses: [
      { p: "noun", tr: "iş, davranış", d: "Birinin yaptığı, özellikle iyi ya da kötü bir iş.", ex: "She is known in the village for her kind deeds.", exTr: "Köyde iyilikleriyle tanınır." },
      { p: "noun", tr: "tapu, senet", d: "Bir mülkün kime ait olduğunu gösteren resmî belge.", ex: "Keep the deeds to the house in a safe place.", exTr: "Evin tapusunu güvenli bir yerde sakla." }
    ]
  },
  "defensive": {
    senses: [
      { p: "adjective", tr: "savunmaya yönelik", d: "Saldırıya karşı korunmak ya da savunmak için yapılan.", ex: "The soldiers built defensive walls around the city.", exTr: "Askerler şehrin etrafına savunma duvarları ördü." },
      { p: "adjective", tr: "alıngan, savunmacı", d: "Eleştiriye karşı hemen kendini savunan, kolay alınan.", ex: "Why are you so defensive? I was only asking a question.", exTr: "Neden bu kadar alınganlık yapıyorsun? Sadece bir soru sordum." }
    ]
  },
  "digest": {
    senses: [
      { p: "verb", tr: "sindirmek", d: "Yiyeceği mide ve bağırsaklarda vücudun kullanabileceği hâle getirmek.", ex: "Fatty food takes longer to digest.", exTr: "Yağlı yiyeceklerin sindirilmesi daha uzun sürer." },
      { p: "verb", tr: "(bilgiyi) özümsemek, sindirmek", d: "Bir bilgiyi ya da haberi düşünüp tam olarak anlamak.", ex: "It took me a while to digest the bad news.", exTr: "Kötü haberi sindirmem biraz zaman aldı." },
      { p: "noun", tr: "özet, bülten", d: "Haberlerin ya da yazıların kısa ve düzenli bir özeti.", ex: "I get a weekly digest of medical news by email.", exTr: "E-postayla haftalık bir tıp haberleri özeti alıyorum." }
    ],
    note: "Fiil ikinci heceden (diGEST), isim ilk heceden (DIgest) vurgulanır."
  },
  "dim": {
    senses: [
      { p: "adjective", tr: "loş, sönük", d: "Işığı zayıf olan ya da iyi aydınlatılmamış yer için kullanılır.", ex: "The hallway was dim, so I turned on the light.", exTr: "Koridor loştu, bu yüzden ışığı açtım." },
      { p: "verb", tr: "(ışığı) kısmak", d: "Bir lambanın ya da ekranın parlaklığını azaltmak.", ex: "Can you dim the lights a little?", exTr: "Işıkları biraz kısabilir misin?" },
      { p: "adjective", tr: "kalın kafalı (gayriresmî)", d: "Gayriresmî dilde zekâsı kıt, olayları geç anlayan.", ex: "He's nice, but he's a bit dim.", exTr: "İyi biri ama biraz kalın kafalı." }
    ]
  },
  "dip": {
    senses: [
      { p: "verb", tr: "batırmak, banmak", d: "Bir şeyi kısa süre sıvının içine sokup çıkarmak.", ex: "She dipped a biscuit into her tea.", exTr: "Bisküvisini çayına batırdı." },
      { p: "noun", tr: "(meze) sos, dip sos", d: "İçine cips ya da sebze banılarak yenen koyu sos.", ex: "We served carrots with a yogurt dip.", exTr: "Havuçları yoğurtlu bir sosla servis ettik." },
      { p: "noun", tr: "kısa yüzme", d: "Denizde ya da havuzda kısa süre yüzme.", ex: "Let's go for a quick dip in the sea.", exTr: "Hadi denize girip çıkalım." },
      { p: "noun", tr: "düşüş, azalma", d: "Miktarda, fiyatta ya da seviyede kısa süreli düşüş.", ex: "There was a small dip in sales last month.", exTr: "Geçen ay satışlarda küçük bir düşüş oldu." }
    ]
  },
  "dock": {
    senses: [
      { p: "noun", tr: "rıhtım, iskele", d: "Gemilerin yükleme ve boşaltma için yanaştığı yer.", ex: "The ship arrived at the dock early in the morning.", exTr: "Gemi sabah erkenden rıhtıma yanaştı." },
      { p: "noun", tr: "sanık kürsüsü", d: "Mahkemede sanığın durduğu ya da oturduğu bölüm.", ex: "The man stood silently in the dock.", exTr: "Adam sanık kürsüsünde sessizce duruyordu." },
      { p: "verb", tr: "(maaştan) kesinti yapmak", d: "Birinin maaşından ya da puanından bir miktar düşmek.", ex: "The company docked my pay for being late.", exTr: "Şirket geç kaldığım için maaşımdan kesinti yaptı." }
    ]
  },
  "drain": {
    senses: [
      { p: "verb", tr: "süzmek, boşaltmak", d: "Bir sıvının akıp gitmesini sağlamak; ör. sebzenin suyunu süzmek.", ex: "Wash the rice and drain it well.", exTr: "Pirinci yıka ve suyunu iyice süz." },
      { p: "noun", tr: "gider, lağım", d: "Kirli suyun aktığı boru ya da yerdeki ızgaralı delik.", ex: "The kitchen drain is blocked again.", exTr: "Mutfak gideri yine tıkandı." },
      { p: "noun", tr: "(tıp) dren", d: "Ameliyattan sonra yaradan kan ya da sıvıyı dışarı akıtan ince tüp.", ex: "The surgeon removed the drain two days after the operation.", exTr: "Cerrah dreni ameliyattan iki gün sonra çıkardı." },
      { p: "verb", tr: "tüketmek, yormak", d: "Birinin enerjisini ya da kaynaklarını yavaş yavaş bitirmek.", ex: "Long night shifts really drain my energy.", exTr: "Uzun gece nöbetleri enerjimi gerçekten tüketiyor." }
    ]
  },
  "dumb": {
    senses: [
      { p: "adjective", tr: "aptal, aptalca (gayriresmî)", d: "Gayriresmî dilde aptal ya da saçma; kaba kaçabilir.", ex: "That was a dumb mistake, but everyone makes them.", exTr: "Aptalca bir hataydı ama herkes böyle hatalar yapar." },
      { p: "adjective", tr: "dilsiz, dili tutulmuş", d: "Konuşamayan ya da şaşkınlıktan konuşamaz hâle gelen; 'struck dumb' kalıbında.", ex: "She was struck dumb with surprise.", exTr: "Şaşkınlıktan dili tutuldu." }
    ],
    note: "Konuşamayan kişiler için 'dumb' bugün kırıcı sayılır; 'unable to speak' ya da 'nonverbal' tercih edilir."
  },
  "echo": {
    senses: [
      { p: "noun", tr: "yankı", d: "Sesin bir yüzeye çarpıp geri dönmesiyle yeniden duyulması.", ex: "We heard the echo of our voices in the cave.", exTr: "Mağarada seslerimizin yankısını duyduk." },
      { p: "verb", tr: "(görüşü) tekrarlamak, katılmak", d: "Başkasının düşüncesini ya da sözlerini tekrar ederek desteklemek.", ex: "Many doctors echoed her concerns about the new drug.", exTr: "Birçok doktor yeni ilaçla ilgili kaygılarını paylaştı." },
      { p: "noun", tr: "(tıp) eko, ekokardiyografi", d: "Gayriresmî tıp dilinde kalbin ultrasonla incelenmesi.", ex: "The cardiologist ordered an echo to check her heart.", exTr: "Kardiyolog kalbini kontrol etmek için eko istedi." }
    ]
  },
  "elective": {
    senses: [
      { p: "adjective", tr: "seçmeli", d: "Zorunlu olmayan, öğrencinin isteğine göre seçtiği ders için kullanılır.", ex: "Students can take two elective subjects in their final year.", exTr: "Öğrenciler son yıllarında iki seçmeli ders alabilir." },
      { p: "adjective", tr: "(ameliyat) elektif, planlı", d: "Acil olmayan, önceden planlanıp zamanı belirlenen tıbbi işlem için kullanılır.", ex: "All elective surgery was cancelled during the pandemic.", exTr: "Pandemi sırasında tüm elektif ameliyatlar iptal edildi." }
    ]
  },
  "enclose": {
    senses: [
      { p: "verb", tr: "(zarfa) eklemek, iliştirmek", d: "Mektupla ya da zarfla birlikte bir belge göndermek.", ex: "Please enclose a copy of your passport with the form.", exTr: "Lütfen forma pasaportunuzun bir fotokopisini ekleyin." },
      { p: "verb", tr: "çevrelemek, etrafını çevirmek", d: "Bir alanın etrafını duvar ya da çitle kapatmak.", ex: "The garden is enclosed by a high stone wall.", exTr: "Bahçe yüksek bir taş duvarla çevrili." }
    ]
  },
  "exhaust": {
    senses: [
      { p: "verb", tr: "çok yormak, bitkin düşürmek", d: "Birini fiziksel ya da zihinsel olarak çok yormak.", ex: "Looking after three small children exhausts me.", exTr: "Üç küçük çocuğa bakmak beni çok yoruyor." },
      { p: "verb", tr: "tüketmek, bitirmek", d: "Bir şeyi tamamen kullanıp hiç bırakmamak.", ex: "We have exhausted all other treatment options.", exTr: "Diğer tüm tedavi seçeneklerini tükettik." },
      { p: "noun", tr: "egzoz", d: "Motordan çıkan gazlar ya da bu gazları dışarı atan boru.", ex: "The exhaust from old cars pollutes the air.", exTr: "Eski arabaların egzozu havayı kirletiyor." }
    ]
  },
  "feast": {
    senses: [
      { p: "noun", tr: "ziyafet, şölen", d: "Birçok çeşit yemeğin sunulduğu büyük ve özel yemek.", ex: "After the wedding, there was a big feast in the garden.", exTr: "Düğünden sonra bahçede büyük bir ziyafet vardı." },
      { p: "noun", tr: "(dinî) bayram", d: "Dinî bir olayı kutlamak için yapılan özel gün.", ex: "The Feast of Sacrifice is an important holiday in Turkey.", exTr: "Kurban Bayramı Türkiye'de önemli bir bayramdır." }
    ],
    note: "'A feast for the eyes' göze hitap eden, çok güzel bir şey demektir."
  },
  "fiber": {
    senses: [
      { p: "noun", tr: "(besin) lifi", d: "Sebze, meyve ve tahıllarda bulunan, sindirilemeyen ve bağırsak hareketlerine yardım eden kısım.", ex: "Eat more fruit and vegetables to get enough fiber.", exTr: "Yeterli lif almak için daha fazla meyve ve sebze ye." },
      { p: "noun", tr: "elyaf, iplik", d: "Kumaş yapımında kullanılan doğal ya da yapay ince iplik.", ex: "This sweater is made from natural fibers.", exTr: "Bu kazak doğal elyaftan yapılmış." },
      { p: "noun", tr: "(sinir, kas) lifi", d: "Sinir ya da kas dokusunu oluşturan ince, uzun yapı.", ex: "Each muscle contains thousands of fibers.", exTr: "Her kas binlerce lif içerir." }
    ],
    note: "ABD'de 'fiber', İngiltere'de 'fibre' yazılır."
  },
  "fiddle": {
    senses: [
      { p: "verb", tr: "kurcalamak, oynayıp durmak", d: "Bir şeyle sıkıntıdan ya da sinirden elleriyle sürekli oynamak.", ex: "Stop fiddling with your hair while you talk.", exTr: "Konuşurken saçınla oynayıp durma." },
      { p: "noun", tr: "keman (gayriresmî)", d: "Gayriresmî dilde keman; özellikle halk müziğinde çalınan keman.", ex: "My uncle plays the fiddle in a folk band.", exTr: "Amcam bir halk müziği grubunda keman çalıyor." },
      { p: "verb", tr: "(hesaplarla) oynamak, hile yapmak", d: "Gayriresmî dilde kayıtları ya da hesapları hileyle değiştirmek.", ex: "The manager was caught fiddling the accounts.", exTr: "Müdür hesaplarda oynama yaparken yakalandı." }
    ]
  },
  "flap": {
    senses: [
      { p: "verb", tr: "(kanat) çırpmak", d: "Bir kuşun kanatlarını hızla aşağı yukarı hareket ettirmesi.", ex: "A small bird was flapping in the water, trying to fly.", exTr: "Küçük bir kuş uçmaya çalışarak suyun içinde kanat çırpıyordu." },
      { p: "verb", tr: "dalgalanmak, sallanmak", d: "Rüzgârda bir kumaşın ya da kâğıdın gürültüyle sallanması.", ex: "The flags were flapping in the strong wind.", exTr: "Bayraklar sert rüzgârda dalgalanıyordu." },
      { p: "noun", tr: "kapak (zarf, cep)", d: "Bir zarfın, cebin ya da çadırın açılıp kapanan yassı parçası.", ex: "Lick the flap and close the envelope.", exTr: "Zarfın kapağını yalayıp kapat." },
      { p: "noun", tr: "(cerrahi) flep", d: "Kendi kan akımıyla bir yerden kaldırılıp başka bölgeye aktarılan doku parçası.", ex: "The plastic surgeon covered the wound with a skin flap.", exTr: "Plastik cerrah yarayı bir deri flebiyle kapattı." }
    ]
  },
  "flask": {
    senses: [
      { p: "noun", tr: "termos, matara", d: "Sıcak ya da soğuk içecek taşımak için kullanılan kapaklı kap.", ex: "I took a flask of hot tea on the hike.", exTr: "Yürüyüşe bir termos sıcak çay götürdüm." },
      { p: "noun", tr: "(laboratuvar) balon joje, şişe", d: "Laboratuvarda sıvıları karıştırmak ya da ısıtmak için kullanılan cam kap.", ex: "The student heated the liquid in a glass flask.", exTr: "Öğrenci sıvıyı cam bir balon jojede ısıttı." }
    ]
  },
  "flatter": {
    senses: [
      { p: "verb", tr: "pohpohlamak, iltifat etmek", d: "Birini memnun etmek için onu aşırı ya da samimiyetsizce övmek.", ex: "Don't try to flatter me, just tell me the truth.", exTr: "Beni pohpohlamaya çalışma, bana sadece doğruyu söyle." },
      { p: "verb", tr: "yakışmak, güzel göstermek", d: "Bir giysinin ya da rengin birini olduğundan daha güzel göstermesi.", ex: "That color really flatters you.", exTr: "O renk sana gerçekten çok yakışıyor." }
    ],
    note: "'Be flattered' iltifattan memnun olmak demektir: 'I'm flattered!' Gururum okşandı."
  },
  "flutter": {
    senses: [
      { p: "verb", tr: "çırpınmak, uçuşmak", d: "Hafif ve hızlı biçimde sallanmak; kanat, bayrak ya da yaprak için kullanılır.", ex: "A butterfly fluttered over the flowers.", exTr: "Bir kelebek çiçeklerin üzerinde kanat çırptı." },
      { p: "noun", tr: "heyecan, kıpırtı", d: "Heyecan ya da sinirden kaynaklanan kıpırtı hissi.", ex: "I felt a flutter of excitement before the exam.", exTr: "Sınavdan önce içimde bir heyecan kıpırtısı hissettim." },
      { p: "noun", tr: "(kalp) flutter", d: "Kulakçıkların çok hızlı ve düzenli kasıldığı ritim bozukluğu; 'atrial flutter'.", ex: "The ECG showed atrial flutter in the elderly patient.", exTr: "EKG yaşlı hastada atriyal flutter gösterdi." }
    ]
  },
  "foul": {
    senses: [
      { p: "adjective", tr: "pis, iğrenç", d: "Kokusu, tadı ya da görünüşü çok kötü olan.", ex: "The water in the old pond tasted foul.", exTr: "Eski göletteki suyun tadı berbattı." },
      { p: "adjective", tr: "berbat (hava, ruh hâli)", d: "Çok kötü; ör. fırtınalı hava ya da sinirli bir ruh hâli.", ex: "Dad is in a foul mood this morning.", exTr: "Babam bu sabah çok huysuz." },
      { p: "noun", tr: "faul", d: "Sporda kurallara aykırı hareket, özellikle rakibe yapılan haksız temas.", ex: "The referee gave a foul against our captain.", exTr: "Hakem kaptanımız aleyhine faul verdi." }
    ],
    note: "'Foul play' hile ya da suç şüphesi demektir: 'Police do not suspect foul play.'"
  },
  "freak": {
    senses: [
      { p: "noun", tr: "(bir şeyin) delisi, tutkunu", d: "Gayriresmî dilde bir şeye aşırı ilgi duyan kişi; ör. 'a fitness freak'.", ex: "My brother is a health freak who never eats sugar.", exTr: "Kardeşim hiç şeker yemeyen bir sağlık delisi." },
      { p: "noun", tr: "ucube, tuhaf kimse", d: "Çok farklı ya da tuhaf görünen veya davranan kişi; kırıcı olabilir.", ex: "The other kids treated him like a freak.", exTr: "Diğer çocuklar ona ucube gibi davrandı." },
      { p: "phrasal verb", tr: "(freak out) çıldırmak, panik yapmak", d: "Gayriresmî dilde aniden çok korkmak, sinirlenmek ya da paniğe kapılmak.", ex: "My mom freaked out when she saw the mess.", exTr: "Annem dağınıklığı görünce çıldırdı." },
      { p: "adjective", tr: "olağandışı, garip (kaza)", d: "Çok nadir ve beklenmedik biçimde olan; 'a freak accident' kalıbında.", ex: "He broke his leg in a freak accident at home.", exTr: "Evde garip bir kazada bacağını kırdı." }
    ]
  },
  "frosty": {
    senses: [
      { p: "adjective", tr: "ayazlı, buz gibi", d: "Havanın donacak kadar soğuk olduğu, yüzeylerin kırağıyla kaplandığı.", ex: "It was a frosty morning, and the car windows were white.", exTr: "Ayazlı bir sabahtı ve arabanın camları bembeyazdı." },
      { p: "adjective", tr: "soğuk, mesafeli", d: "Davranışı dostça olmayan, soğuk ve mesafeli.", ex: "She gave me a frosty look when I arrived late.", exTr: "Geç geldiğimde bana soğuk bir bakış attı." }
    ]
  },
  "fume": {
    senses: [
      { p: "noun", tr: "duman, zararlı gaz", d: "Kötü kokulu ya da zararlı gaz veya duman; çoğunlukla çoğul kullanılır.", ex: "Breathing in car fumes all day is bad for your lungs.", exTr: "Bütün gün araba egzozu solumak akciğerlerine zararlı." },
      { p: "verb", tr: "öfkeden köpürmek", d: "İçten içe çok sinirlenmek, öfkeden köpürmek.", ex: "She was fuming because the train was late again.", exTr: "Tren yine geciktiği için öfkeden köpürüyordu." }
    ],
    note: "Duman anlamında neredeyse her zaman çoğul kullanılır: 'exhaust fumes.'"
  },
  "furnish": {
    senses: [
      { p: "verb", tr: "döşemek, eşyayla donatmak", d: "Bir evi ya da odayı mobilya ve eşyalarla donatmak.", ex: "They furnished the new apartment with second-hand furniture.", exTr: "Yeni daireyi ikinci el mobilyalarla döşediler." },
      { p: "verb", tr: "sağlamak, vermek", d: "Resmî dilde birine gereken bilgiyi ya da belgeyi vermek.", ex: "Please furnish us with a copy of your report.", exTr: "Lütfen bize raporunuzun bir kopyasını gönderin." }
    ],
    note: "'Furnished' eşyalı demektir: 'a furnished apartment' eşyalı daire."
  },
  "fuse": {
    senses: [
      { p: "noun", tr: "sigorta", d: "Fazla akım geçince eriyerek elektrik devresini kesen küçük güvenlik parçası.", ex: "The lights went out because a fuse blew.", exTr: "Sigorta attığı için ışıklar söndü." },
      { p: "verb", tr: "kaynaştırmak, birleştirmek", d: "İki şeyi birleştirip tek bir bütün hâline getirmek; cerrahide kemikleri kaynaştırmak.", ex: "The surgeon fused two vertebrae in her lower back.", exTr: "Cerrah bel bölgesindeki iki omuru kaynaştırdı." },
      { p: "noun", tr: "fitil", d: "Bombayı ya da havai fişeği patlatmak için yakılan ip.", ex: "He lit the fuse and ran away from the fireworks.", exTr: "Fitili yakıp havai fişeklerden uzağa koştu." }
    ],
    note: "'Have a short fuse' çabuk sinirlenen biri olmak demektir."
  },
  "getaway": {
    senses: [
      { p: "noun", tr: "kısa tatil, kaçamak", d: "Dinlenmek için başka bir yere yapılan kısa tatil.", ex: "A short getaway to the mountains is just what I need.", exTr: "Dağlara kısa bir kaçamak tam da ihtiyacım olan şey." },
      { p: "noun", tr: "(suçlu) kaçış, firar", d: "Bir suçtan sonra olay yerinden kaçma.", ex: "The robbers made their getaway in a stolen car.", exTr: "Soyguncular çalıntı bir arabayla kaçtı." }
    ]
  },
  "gig": {
    senses: [
      { p: "noun", tr: "konser, sahne gösterisi", d: "Bir müzisyenin ya da grubun verdiği canlı performans.", ex: "The band has a gig in a small bar tonight.", exTr: "Grubun bu akşam küçük bir barda konseri var." },
      { p: "noun", tr: "geçici iş", d: "Gayriresmî dilde kısa süreli ya da serbest çalışılan iş.", ex: "He has a part-time gig as a delivery driver.", exTr: "Yarı zamanlı kurye olarak geçici bir işi var." }
    ]
  },
  "giveaway": {
    senses: [
      { p: "noun", tr: "bedava dağıtım, çekiliş", d: "Bir şirketin reklam için ücretsiz verdiği ürün ya da düzenlediği çekiliş.", ex: "The shop is having a giveaway for its first birthday.", exTr: "Mağaza birinci yıl dönümü için çekiliş yapıyor." },
      { p: "noun", tr: "ele veren ipucu", d: "Gizlenmek istenen bir şeyi istemeden açığa çıkaran işaret; 'a dead giveaway'.", ex: "His red face was a dead giveaway that he was lying.", exTr: "Kızaran yüzü yalan söylediğini açıkça ele veriyordu." }
    ]
  },
  "glare": {
    senses: [
      { p: "noun", tr: "göz kamaştıran ışık", d: "Güneşin ya da bir lambanın gözü rahatsız eden sert, parlak ışığı.", ex: "I wear sunglasses because of the glare from the snow.", exTr: "Kardan yansıyan ışık gözümü kamaştırdığı için güneş gözlüğü takıyorum." },
      { p: "verb", tr: "öfkeyle bakmak", d: "Birine kızgın ve sert bir bakışla uzun süre bakmak.", ex: "She glared at me when I laughed at her mistake.", exTr: "Hatasına güldüğümde bana öfkeyle baktı." }
    ]
  },
  "gown": {
    senses: [
      { p: "noun", tr: "uzun elbise, gece elbisesi", d: "Özel davetlerde giyilen, yere kadar uzanan şık kadın elbisesi.", ex: "She wore a red silk gown to the awards ceremony.", exTr: "Ödül törenine kırmızı ipek bir gece elbisesi giydi." },
      { p: "noun", tr: "(hastane) önlük", d: "Hastaların giydiği arkadan bağlanan önlük; cerrahın steril önlüğüne de 'surgical gown' denir.", ex: "The nurse asked him to change into a hospital gown.", exTr: "Hemşire ondan hastane önlüğünü giymesini istedi." },
      { p: "noun", tr: "cüppe", d: "Hâkimlerin, akademisyenlerin ve mezunların törenlerde giydiği uzun, bol giysi.", ex: "The graduates walked onto the stage in black gowns.", exTr: "Mezunlar sahneye siyah cüppeleriyle çıktı." }
    ]
  },
  "graphic": {
    senses: [
      { p: "adjective", tr: "grafik, görsel", d: "Çizim, tasarım ve görsel düzenlemeyle ilgili.", ex: "She studied graphic design at an art school in Istanbul.", exTr: "Grafik tasarımı İstanbul'da bir sanat okulunda okudu." },
      { p: "adjective", tr: "çok açık, ayrıntılı", d: "Şiddet veya rahatsız edici olayları bütün ayrıntılarıyla açıkça gösteren ya da anlatan.", ex: "The film contains graphic violence and is not for children.", exTr: "Film çok açık şiddet sahneleri içeriyor ve çocuklara uygun değil." }
    ],
    note: "Bir şiddet ya da yaralanma anlatımı için 'graphic' grafik değil, 'çok açık, ayrıntılı' demektir."
  },
  "grip": {
    senses: [
      { p: "noun", tr: "kavrama, tutuş", d: "Bir şeyi elle sıkıca tutma ya da kavrama gücü; tıpta 'grip strength' kavrama gücüdür.", ex: "Hold the handle firmly and don't lose your grip.", exTr: "Kolu sıkıca tut ve elinden kaçırma." },
      { p: "noun", tr: "hâkimiyet, kontrol", d: "Bir durum, kişi ya da grup üzerindeki denetim ve etki.", ex: "The government is trying to tighten its grip on the media.", exTr: "Hükümet medya üzerindeki hâkimiyetini artırmaya çalışıyor." },
      { p: "verb", tr: "(ilgiyi) sarmak, sürüklemek", d: "Bir kitabın, filmin veya olayın kişinin bütün dikkatini çekip onu içine alması.", ex: "The story gripped me from the very first page.", exTr: "Hikâye beni daha ilk sayfadan sardı." }
    ],
    note: "'Get a grip' deyimi 'kendine gel, sakin ol' anlamına gelir; bir şeyi tutmakla ilgisi yoktur."
  },
  "guardian": {
    senses: [
      { p: "noun", tr: "vasi, veli", d: "Bir çocuğun bakımından ve haklarından yasal olarak sorumlu olan kişi.", ex: "Children under 16 need a parent or guardian to sign the form.", exTr: "16 yaşından küçük çocukların formu bir ebeveyne ya da vasiye imzalatması gerekir." },
      { p: "noun", tr: "koruyucu, bekçi", d: "Değerleri, doğayı veya bir geleneği koruyan, gözeten kişi ya da kurum.", ex: "The museum sees itself as a guardian of the city's history.", exTr: "Müze kendini şehrin tarihinin koruyucusu olarak görüyor." }
    ]
  },
  "guts": {
    senses: [
      { p: "noun", tr: "cesaret, yüreklilik", d: "Zor veya korkutucu bir şeyi yapmayı sağlayan cesaret; gündelik bir kullanımdır.", ex: "It took a lot of guts to tell her boss the truth.", exTr: "Patronuna gerçeği söylemek büyük cesaret istedi." },
      { p: "noun", tr: "bağırsaklar, iç organlar", d: "İnsanın veya hayvanın karın içindeki organları, özellikle bağırsaklar.", ex: "The fisherman cleaned the fish and threw the guts into the sea.", exTr: "Balıkçı balığı temizleyip iç organlarını denize attı." }
    ],
    note: "Tekil 'gut' bağırsak demektir; 'gut feeling' ise içgüdüsel his, önsezi anlamına gelir."
  },
  "hack": {
    senses: [
      { p: "verb", tr: "(sisteme) sızmak, hacklemek", d: "Bir bilgisayar sistemine veya hesaba izinsiz girmek.", ex: "A student hacked the school's computer system to change grades.", exTr: "Bir öğrenci notları değiştirmek için okulun bilgisayar sistemine sızdı." },
      { p: "verb", tr: "kesip yarmak, doğramak", d: "Bir şeyi sert ve düzensiz darbelerle kesmek ya da yarmak.", ex: "They hacked their way through the thick jungle.", exTr: "Sık ormanda dalları keserek kendilerine yol açtılar." },
      { p: "noun", tr: "pratik çözüm, püf noktası", d: "Bir işi kolaylaştıran akıllıca ve pratik yöntem; 'life hack' olarak da kullanılır.", ex: "Here's a simple hack for keeping your bread fresh longer.", exTr: "İşte ekmeğini daha uzun süre taze tutmak için basit bir püf noktası." }
    ],
    note: "'Can't hack it' gündelik dilde 'kaldıramamak, başa çıkamamak' demektir."
  },
  "hail": {
    senses: [
      { p: "noun", tr: "dolu", d: "Fırtınalarda gökten yağan küçük, sert buz taneleri.", ex: "The hail was so heavy that it damaged several cars.", exTr: "Dolu o kadar şiddetliydi ki birkaç arabaya zarar verdi." },
      { p: "verb", tr: "(taksi) çevirmek", d: "El kaldırarak veya seslenerek bir taksiyi durdurmak.", ex: "She stepped into the street and hailed a cab.", exTr: "Caddeye çıkıp bir taksi çevirdi." },
      { p: "verb", tr: "övmek, göklere çıkarmak", d: "Birini veya bir şeyi herkesin önünde büyük beğeniyle övmek; genellikle 'hail as' kalıbıyla.", ex: "The new drug was hailed as a breakthrough in cancer treatment.", exTr: "Yeni ilaç, kanser tedavisinde çığır açan bir gelişme olarak övüldü." }
    ],
    note: "'Hail from' bir yerin yerlisi olmak demektir: 'She hails from Izmir.' (İzmirlidir.)"
  },
  "handicap": {
    senses: [
      { p: "noun", tr: "dezavantaj, engel", d: "Başarıyı veya ilerlemeyi zorlaştıran durum ya da eksiklik.", ex: "Her poor eyesight was a serious handicap in her job.", exTr: "Gözlerinin iyi görmemesi işinde ciddi bir dezavantajdı." },
      { p: "noun", tr: "(spor) handikap", d: "Golf veya at yarışında oyuncuların şansını eşitlemek için verilen puan ya da yük.", ex: "My uncle has a golf handicap of twelve.", exTr: "Amcamın golfteki handikap puanı on iki." }
    ],
    note: "'Handicap' engellilik anlamında eski ve kırıcı sayılır; bugün 'disability' kullanılır."
  },
  "hatch": {
    senses: [
      { p: "verb", tr: "yumurtadan çıkmak", d: "Yavru bir hayvanın yumurtayı kırarak dışarı çıkması.", ex: "Ten little turtles hatched on the beach last night.", exTr: "Dün gece kumsalda on küçük kaplumbağa yumurtadan çıktı." },
      { p: "verb", tr: "(plan) kurmak, tasarlamak", d: "Genellikle gizlice bir plan veya düzen hazırlamak.", ex: "The two boys hatched a plan to escape from school.", exTr: "İki çocuk okuldan kaçmak için bir plan kurdu." },
      { p: "noun", tr: "kapak, ambar kapağı", d: "Gemide, uçakta veya tavanda açılıp kapanan küçük kapı.", ex: "The sailor climbed down through the hatch.", exTr: "Denizci kapaktan aşağı indi." }
    ]
  },
  "hearty": {
    senses: [
      { p: "adjective", tr: "doyurucu, bol", d: "Yemek için kullanılır: bol, besleyici ve karın doyuran.", ex: "We had a hearty breakfast before the long hike.", exTr: "Uzun yürüyüşten önce doyurucu bir kahvaltı yaptık." },
      { p: "adjective", tr: "içten, candan", d: "Duygu ve davranışta sıcak, samimi ve coşkulu.", ex: "They gave us a hearty welcome when we arrived.", exTr: "Vardığımızda bizi içtenlikle karşıladılar." }
    ]
  },
  "hedge": {
    senses: [
      { p: "noun", tr: "çit (çalılardan)", d: "Bahçe sınırında sık dikilip budanan çalılardan oluşan sıra.", ex: "My father spends hours cutting the hedge in summer.", exTr: "Babam yazın çiti budamak için saatler harcıyor." },
      { p: "noun", tr: "(riske karşı) güvence", d: "Olası bir kayba karşı koruma sağlayan yatırım veya önlem; 'hedge against' kalıbıyla.", ex: "Many people buy gold as a hedge against inflation.", exTr: "Birçok kişi enflasyona karşı güvence olarak altın alır." }
    ],
    note: "Fiil olarak 'hedge' net cevap vermekten kaçınmak, lafı dolandırmak anlamında da kullanılır."
  },
  "hint": {
    senses: [
      { p: "noun", tr: "ipucu", d: "Bir şeyi tahmin etmeye ya da bulmaya yardım eden küçük bilgi.", ex: "Can you give me a hint about the answer?", exTr: "Cevapla ilgili bana bir ipucu verebilir misin?" },
      { p: "verb", tr: "ima etmek", d: "Bir şeyi doğrudan söylemeden üstü kapalı biçimde belirtmek.", ex: "She hinted that she might leave the company soon.", exTr: "Yakında şirketten ayrılabileceğini ima etti." },
      { p: "noun", tr: "(a hint of) hafif iz", d: "Bir tat, koku ya da duygunun çok küçük, belli belirsiz miktarı.", ex: "The soup has a hint of lemon and garlic.", exTr: "Çorbada hafif bir limon ve sarımsak tadı var." }
    ]
  },
  "hood": {
    senses: [
      { p: "noun", tr: "kapüşon, başlık", d: "Montun veya kazağın arkasına bağlı, başı örten parçası.", ex: "His face was hidden under the hood of his jacket.", exTr: "Yüzü ceketinin kapüşonunun altında gizliydi." },
      { p: "noun", tr: "(ABD) motor kapağı, kaput", d: "Arabanın önünde motoru örten kapak; İngiltere'de 'bonnet' denir.", ex: "The mechanic opened the hood to check the engine.", exTr: "Tamirci motoru kontrol etmek için kaputu açtı." },
      { p: "noun", tr: "(mutfak) davlumbaz", d: "Ocağın üzerindeki dumanı ve kokuyu çeken cihaz; 'cooker hood' ya da 'range hood'.", ex: "Turn on the hood when you fry fish.", exTr: "Balık kızartırken davlumbazı çalıştır." }
    ]
  },
  "hover": {
    senses: [
      { p: "verb", tr: "havada asılı durmak", d: "Kuşun, helikopterin veya böceğin havada bir noktada kımıldamadan durması.", ex: "A small drone hovered above our garden for a minute.", exTr: "Küçük bir dron bir dakika boyunca bahçemizin üzerinde havada asılı kaldı." },
      { p: "verb", tr: "(imleci) üzerine getirmek", d: "Fareyi tıklamadan bir öğenin üzerinde tutmak; 'hover over' kalıbıyla.", ex: "Hover over the icon to see more information.", exTr: "Daha fazla bilgi görmek için imleci simgenin üzerine getirin." },
      { p: "verb", tr: "(bir değer) civarında seyretmek", d: "Bir sayının veya oranın belli bir düzeyin çevresinde küçük değişimlerle kalması.", ex: "Unemployment has hovered around ten percent for years.", exTr: "İşsizlik yıllardır yüzde on civarında seyrediyor." }
    ]
  },
  "identification": {
    senses: [
      { p: "noun", tr: "kimlik (belgesi)", d: "Kim olduğunu kanıtlayan resmî belge; kısaca 'ID' denir.", ex: "Please bring a valid form of identification, such as a passport.", exTr: "Lütfen pasaport gibi geçerli bir kimlik belgesi getirin." },
      { p: "noun", tr: "tanımlama, teşhis", d: "Bir kişinin veya şeyin kim ya da ne olduğunu belirleme işlemi.", ex: "The police asked her to help with the identification of the suspect.", exTr: "Polis, şüphelinin teşhisine yardım etmesini istedi." },
      { p: "noun", tr: "özdeşleşme", d: "Kendini başka biriyle aynı hissetme veya onunla güçlü duygusal bağ kurma.", ex: "Readers feel a strong identification with the main character.", exTr: "Okurlar ana karakterle güçlü bir özdeşleşme yaşıyor." }
    ]
  },
  "idle": {
    senses: [
      { p: "adjective", tr: "boş, aylak", d: "Çalışmayan, yapacak işi olmayan ya da boş boş duran.", ex: "I hate sitting idle while everyone else is working.", exTr: "Herkes çalışırken boş oturmaktan nefret ederim." },
      { p: "adjective", tr: "çalışmayan (makine)", d: "Kullanılmayan, işletilmeyen makine veya fabrika için kullanılır.", ex: "Hundreds of machines stood idle during the power cut.", exTr: "Elektrik kesintisi sırasında yüzlerce makine çalışmadan bekledi." },
      { p: "adjective", tr: "boş, asılsız (tehdit, söz)", d: "Hiçbir sonucu ya da gerçek dayanağı olmayan.", ex: "Don't worry, it was just an idle threat.", exTr: "Merak etme, sadece boş bir tehditti." },
      { p: "verb", tr: "rölantide çalışmak", d: "Motorun araç hareket etmeden düşük devirde çalışması.", ex: "The taxi driver left the engine idling outside.", exTr: "Taksici motoru dışarıda rölantide çalışır halde bıraktı." }
    ],
    note: "'Idle' ile 'idol' (idol, put) aynı okunur; yazımlarını karıştırmayın."
  },
  "impulse": {
    senses: [
      { p: "noun", tr: "dürtü, ani istek", d: "Önceden düşünmeden bir şeyi yapma yönündeki ani ve güçlü istek.", ex: "He acted on impulse and booked a flight to Rome.", exTr: "Ani bir dürtüyle hareket edip Roma'ya uçak bileti aldı." },
      { p: "noun", tr: "(sinir) uyarı, impuls", d: "Sinir lifleri boyunca iletilen elektriksel sinyal; 'nerve impulse' olarak geçer.", ex: "Nerve impulses travel from the brain to the muscles.", exTr: "Sinir uyarıları beyinden kaslara iletilir." }
    ],
    note: "'Impulse buying' plansız, anlık alışveriş demektir."
  },
  "inclusive": {
    senses: [
      { p: "adjective", tr: "dahil, kapsayan", d: "Bir fiyatın veya sürenin belirtilen her şeyi içine aldığını gösteren.", ex: "All the prices on the menu are inclusive of tax.", exTr: "Menüdeki bütün fiyatlara vergi dahildir." },
      { p: "adjective", tr: "kapsayıcı, herkese açık", d: "Farklı geçmişten ve özellikten herkesi dışlamadan içine alan.", ex: "Our school tries to be an inclusive place for all children.", exTr: "Okulumuz bütün çocuklar için kapsayıcı bir yer olmaya çalışıyor." }
    ],
    note: "İngiliz İngilizcesinde 'Monday to Friday inclusive', pazartesi ve cuma da dahil demektir."
  },
  "interfere": {
    senses: [
      { p: "verb", tr: "karışmak, müdahale etmek", d: "Kendini ilgilendirmeyen bir işe izinsiz karışmak; 'interfere in' kalıbıyla.", ex: "Please don't interfere in my private life.", exTr: "Lütfen özel hayatıma karışma." },
      { p: "verb", tr: "engel olmak, bozmak", d: "Bir şeyin düzgün işlemesini veya gelişmesini olumsuz etkilemek; 'interfere with' kalıbıyla.", ex: "Loud music can interfere with your sleep.", exTr: "Yüksek sesli müzik uykunu bozabilir." }
    ],
    note: "'Interfere in' bir işe burnunu sokmak, 'interfere with' ise bir şeyi engellemek, bozmak anlamında kullanılır."
  },
  "intersection": {
    senses: [
      { p: "noun", tr: "kavşak", d: "İki veya daha fazla yolun birbirini kestiği yer.", ex: "There was an accident at the busy intersection near our house.", exTr: "Evimizin yakınındaki kalabalık kavşakta bir kaza oldu." },
      { p: "noun", tr: "kesişim", d: "Matematikte veya genel anlamda iki şeyin ortak olduğu nokta ya da alan.", ex: "The intersection of the two lines is point A.", exTr: "İki doğrunun kesişim noktası A noktasıdır." }
    ],
    note: "Kavşak anlamında İngiliz İngilizcesinde daha çok 'junction' ya da 'crossroads' denir."
  },
  "intuitive": {
    senses: [
      { p: "adjective", tr: "sezgisel", d: "Mantık yürütmeden, iç duyguya dayanarak anlayan ya da bilen.", ex: "She has an intuitive understanding of how children think.", exTr: "Çocukların nasıl düşündüğünü sezgisel olarak anlıyor." },
      { p: "adjective", tr: "kullanımı kolay", d: "Bir program veya cihaz için: öğrenmeye gerek kalmadan kolayca kullanılabilen.", ex: "The new app is very intuitive, even for older users.", exTr: "Yeni uygulamanın kullanımı yaşlı kullanıcılar için bile çok kolay." }
    ]
  },
  "invasion": {
    senses: [
      { p: "noun", tr: "işgal, istila", d: "Bir ordunun başka bir ülkeye zorla girmesi.", ex: "The invasion of the country began in the spring.", exTr: "Ülkenin işgali ilkbaharda başladı." },
      { p: "noun", tr: "(özel hayat) ihlal", d: "Birinin hakkına veya özel alanına izinsiz girme; 'invasion of privacy' kalıbıyla.", ex: "Taking photos of people without asking is an invasion of privacy.", exTr: "İnsanların izni olmadan fotoğraflarını çekmek özel hayatın ihlalidir." },
      { p: "noun", tr: "(tıp) invazyon", d: "Tümör hücrelerinin veya mikropların çevre dokulara yayılması.", ex: "The scan showed no invasion of the surrounding tissue.", exTr: "Görüntülemede çevre dokulara invazyon görülmedi." }
    ]
  },
  "itch": {
    senses: [
      { p: "verb", tr: "kaşınmak", d: "Ciltte kaşıma isteği uyandıran rahatsız edici bir his olmak.", ex: "My skin itches after I swim in the pool.", exTr: "Havuzda yüzdükten sonra cildim kaşınıyor." },
      { p: "verb", tr: "(bir şeye) can atmak", d: "Bir şeyi yapmayı çok istemek; genellikle 'be itching to' kalıbıyla.", ex: "The kids are itching to open their presents.", exTr: "Çocuklar hediyelerini açmak için can atıyor." }
    ],
    note: "'Itch' kaşınmak, 'scratch' ise kaşımak demektir; ikisi sık karıştırılır."
  },
  "killing": {
    senses: [
      { p: "noun", tr: "öldürme, cinayet", d: "Bir insanı veya hayvanı kasten öldürme eylemi.", ex: "Police are investigating the killing of a local shopkeeper.", exTr: "Polis, mahalledeki bir esnafın öldürülmesini soruşturuyor." },
      { p: "noun", tr: "büyük kazanç, vurgun", d: "Kısa sürede elde edilen çok büyük kazanç; 'make a killing' kalıbıyla.", ex: "He made a killing on the stock market last year.", exTr: "Geçen yıl borsada büyük para kazandı." }
    ]
  },
  "kingdom": {
    senses: [
      { p: "noun", tr: "krallık", d: "Bir kral veya kraliçe tarafından yönetilen ülke.", ex: "The old king ruled the kingdom for forty years.", exTr: "Yaşlı kral krallığı kırk yıl yönetti." },
      { p: "noun", tr: "(biyoloji) âlem", d: "Canlıların sınıflandırılmasındaki en büyük gruplardan biri, örneğin hayvanlar âlemi.", ex: "Fungi belong to a separate kingdom from plants.", exTr: "Mantarlar bitkilerden ayrı bir âleme aittir." }
    ]
  },
  "lame": {
    senses: [
      { p: "adjective", tr: "topal", d: "Bacağındaki veya ayağındaki bir sorun yüzünden düzgün yürüyemeyen; çoğunlukla hayvanlar için.", ex: "The horse went lame and couldn't finish the race.", exTr: "At topalladı ve yarışı bitiremedi." },
      { p: "adjective", tr: "(bahane) zayıf, inandırıcı olmayan", d: "Bir bahane veya açıklama için: ikna edici olmayan, zayıf.", ex: "Being tired is a lame excuse for missing the meeting.", exTr: "Yorgun olmak, toplantıyı kaçırmak için zayıf bir bahane." }
    ],
    note: "İnsanlar için 'lame' (topal) bugün kırıcı sayılır; 'walks with a limp' demek daha uygundur."
  },
  "landmark": {
    senses: [
      { p: "noun", tr: "simge yapı, önemli nokta", d: "Bir yeri tanımaya yarayan, kolayca görülen ünlü yapı veya doğal nokta.", ex: "The Galata Tower is one of Istanbul's best-known landmarks.", exTr: "Galata Kulesi, İstanbul'un en bilinen simge yapılarından biridir." },
      { p: "noun", tr: "dönüm noktası", d: "Bir gelişmede önemli bir aşamayı belirleyen olay veya buluş.", ex: "The discovery of penicillin was a landmark in medicine.", exTr: "Penisilinin keşfi tıpta bir dönüm noktasıydı." },
      { p: "noun", tr: "(anatomi) işaret noktası", d: "Muayene veya ameliyatta yön bulmak için kullanılan, ele gelen ya da görülen yapı.", ex: "The surgeon used bony landmarks to plan the incision.", exTr: "Cerrah kesiyi planlamak için kemik işaret noktalarını kullandı." }
    ]
  },
  "landslide": {
    senses: [
      { p: "noun", tr: "heyelan, toprak kayması", d: "Yamaçtaki toprağın ve kayaların aşağı doğru kayması.", ex: "The village was buried by a landslide after days of rain.", exTr: "Günlerce süren yağmurdan sonra köy bir heyelanın altında kaldı." },
      { p: "noun", tr: "ezici zafer", d: "Bir seçimde çok büyük farkla kazanılan zafer; 'win by a landslide' kalıbıyla.", ex: "The party won the election by a landslide.", exTr: "Parti seçimi açık ara kazandı." }
    ]
  },
  "lane": {
    senses: [
      { p: "noun", tr: "şerit", d: "Taşıtların tek sıra halinde ilerlediği, çizgilerle ayrılmış yol bölümü.", ex: "Move into the right lane if you're taking the next exit.", exTr: "Bir sonraki çıkışa gireceksen sağ şeride geç." },
      { p: "noun", tr: "dar yol", d: "Özellikle kırsalda, iki yanı çit veya duvarla çevrili dar yol.", ex: "We walked down a quiet country lane to the village.", exTr: "Köye sakin bir kır yolundan yürüdük." },
      { p: "noun", tr: "(yüzme, koşu) kulvar", d: "Yarışlarda her yarışmacıya ayrılan, çizgi veya iple belirlenmiş bölüm.", ex: "The fastest swimmer is in lane four.", exTr: "En hızlı yüzücü dördüncü kulvarda." }
    ]
  },
  "lap": {
    senses: [
      { p: "noun", tr: "kucak", d: "Oturan birinin belinden dizlerine kadar olan üst bacak kısmı.", ex: "The cat jumped onto my lap and started purring.", exTr: "Kedi kucağıma atlayıp mırlamaya başladı." },
      { p: "noun", tr: "tur", d: "Bir pistin veya parkurun bir kez baştan sona dolaşılması.", ex: "He ran ten laps around the track before breakfast.", exTr: "Kahvaltıdan önce pistin etrafında on tur koştu." }
    ]
  },
  "lapse": {
    senses: [
      { p: "noun", tr: "dalgınlık, anlık hata", d: "Dikkatteki veya hafızadaki kısa süreli eksiklikten doğan hata.", ex: "A moment's lapse in attention can be dangerous in surgery.", exTr: "Ameliyatta anlık bir dikkat dağınıklığı tehlikeli olabilir." },
      { p: "noun", tr: "(zaman) ara, aradan geçen süre", d: "İki olay arasında geçen zaman dilimi.", ex: "After a lapse of five years, they met again.", exTr: "Aradan beş yıl geçtikten sonra yeniden karşılaştılar." },
      { p: "verb", tr: "süresi dolmak, geçersiz olmak", d: "Bir belgenin, üyeliğin veya hakkın yenilenmediği için geçerliliğini yitirmesi.", ex: "I forgot to renew my insurance and it lapsed.", exTr: "Sigortamı yenilemeyi unuttum ve süresi doldu." },
      { p: "verb", tr: "(bir duruma) düşmek, girmek", d: "Yavaş yavaş kötü ya da pasif bir duruma geçmek; 'lapse into' kalıbıyla.", ex: "The patient lapsed into a coma after the operation.", exTr: "Hasta ameliyattan sonra komaya girdi." }
    ]
  },
  "leak": {
    senses: [
      { p: "verb", tr: "sızmak, sızdırmak", d: "Bir sıvının veya gazın bir delikten ya da çatlaktan kaçması.", ex: "The roof leaks every time it rains.", exTr: "Her yağmur yağdığında çatı su sızdırıyor." },
      { p: "verb", tr: "(bilgi) sızdırmak", d: "Gizli bir bilgiyi izinsiz olarak basına veya kamuoyuna vermek.", ex: "Someone leaked the report to the newspapers.", exTr: "Biri raporu gazetelere sızdırdı." }
    ]
  },
  "lighten": {
    senses: [
      { p: "verb", tr: "hafifletmek", d: "Bir yükü, işi veya sıkıntıyı daha az ağır hale getirmek.", ex: "Hiring an assistant will lighten your workload.", exTr: "Bir asistan almak iş yükünü hafifletir." },
      { p: "verb", tr: "aydınlatmak, rengini açmak", d: "Bir şeyi daha aydınlık veya daha açık renkli yapmak.", ex: "She lightened her hair for the summer.", exTr: "Yaz için saçlarını açtırdı." },
      { p: "phrasal verb", tr: "(lighten up) rahatlamak", d: "Fazla ciddi olmayı bırakıp gevşemek; 'lighten up' kalıbıyla.", ex: "Lighten up a bit, it's only a game!", exTr: "Biraz rahatla, sadece bir oyun!" }
    ]
  },
  "linen": {
    senses: [
      { p: "noun", tr: "keten", d: "Keten bitkisinin liflerinden yapılan serin ve dayanıklı kumaş.", ex: "He wore a white linen shirt on the beach.", exTr: "Plajda beyaz keten bir gömlek giydi." },
      { p: "noun", tr: "çarşaf, örtü takımı", d: "Yatak çarşafı, yastık kılıfı ve masa örtüsü gibi ev tekstili; 'bed linen' kalıbıyla.", ex: "The hotel changes the bed linen every day.", exTr: "Otel çarşafları her gün değiştiriyor." }
    ]
  },
  "literally": {
    senses: [
      { p: "adverb", tr: "kelimesi kelimesine", d: "Bir sözün mecaz değil, gerçek ve tam anlamıyla.", ex: "If you translate an idiom literally, it often sounds strange.", exTr: "Bir deyimi kelimesi kelimesine çevirirsen çoğu zaman tuhaf durur." },
      { p: "adverb", tr: "gerçekten, tam anlamıyla", d: "Bir şeyin abartı olmadığını, gerçekten öyle olduğunu vurgular.", ex: "There were literally thousands of people at the concert.", exTr: "Konserde gerçekten binlerce insan vardı." },
      { p: "adverb", tr: "(abartıyla) resmen", d: "Gündelik konuşmada mecazlı bir sözü güçlendirmek için de kullanılır.", ex: "I was literally dying of boredom in that meeting.", exTr: "O toplantıda resmen can sıkıntısından ölüyordum." }
    ],
    note: "Gündelik dilde 'literally' çoğu zaman abartı için kullanılır; resmî yazıda bu kullanımdan kaçının."
  },
  "litter": {
    senses: [
      { p: "noun", tr: "yere atılan çöp", d: "Sokağa veya parklara atılmış kâğıt, şişe gibi çöpler.", ex: "The beach was covered in litter after the festival.", exTr: "Festivalden sonra kumsal çöple kaplıydı." },
      { p: "noun", tr: "(bir batında doğan) yavrular", d: "Bir hayvanın tek doğumda dünyaya getirdiği yavruların tümü.", ex: "Our cat had a litter of five kittens.", exTr: "Kedimiz beş yavru doğurdu." },
      { p: "noun", tr: "(kedi) kumu", d: "Evcil kedilerin tuvaleti için kullanılan kum veya benzeri malzeme; 'cat litter'.", ex: "Don't forget to change the cat litter.", exTr: "Kedi kumunu değiştirmeyi unutma." }
    ],
    note: "Çöp anlamında sayılamaz: 'a litter' değil, 'some litter' denir."
  },
  "marker": {
    senses: [
      { p: "noun", tr: "keçeli kalem", d: "Kalın uçlu, renkli mürekkepli yazı veya işaretleme kalemi.", ex: "The teacher wrote the dates on the board with a marker.", exTr: "Öğretmen tarihleri tahtaya keçeli kalemle yazdı." },
      { p: "noun", tr: "işaret, belirti", d: "Bir şeyin yerini veya varlığını gösteren nesne ya da işaret.", ex: "Wooden markers show where the path goes.", exTr: "Ahşap işaretler patikanın nereden geçtiğini gösteriyor." },
      { p: "noun", tr: "(tıp) belirteç", d: "Bir hastalığın varlığını gösteren ölçülebilir madde; 'tumor marker' gibi.", ex: "The doctor ordered blood tests for tumor markers.", exTr: "Doktor tümör belirteçleri için kan tahlili istedi." }
    ]
  },
  "mill": {
    senses: [
      { p: "noun", tr: "değirmen", d: "Tahılı öğüterek una dönüştüren yapı veya makine.", ex: "The old mill still grinds flour for the village bakery.", exTr: "Eski değirmen hâlâ köy fırını için un öğütüyor." },
      { p: "noun", tr: "fabrika", d: "Kâğıt, kumaş veya çelik gibi ham maddelerin işlendiği fabrika.", ex: "My grandfather worked in a cotton mill for forty years.", exTr: "Dedem kırk yıl bir pamuk fabrikasında çalıştı." },
      { p: "noun", tr: "(biber, kahve) öğütücü", d: "Biber veya kahve gibi şeyleri öğütmeye yarayan küçük alet.", ex: "Could you pass me the pepper mill, please?", exTr: "Biber öğütücüyü uzatır mısın, lütfen?" }
    ]
  },
  "mint": {
    senses: [
      { p: "noun", tr: "nane", d: "Serinletici kokulu, yemekte ve çayda kullanılan yeşil bitki.", ex: "I'd like a cup of fresh mint tea.", exTr: "Bir fincan taze nane çayı istiyorum." },
      { p: "noun", tr: "darphane", d: "Devletin madeni para bastığı kurum veya yer.", ex: "The coins are produced at the national mint.", exTr: "Madeni paralar ulusal darphanede basılıyor." }
    ],
    note: "'In mint condition' hiç kullanılmamış gibi, yepyeni durumda demektir."
  },
  "mock": {
    senses: [
      { p: "verb", tr: "alay etmek", d: "Birini taklit ederek veya küçümseyerek onunla dalga geçmek.", ex: "The other kids mocked him for his accent.", exTr: "Diğer çocuklar aksanı yüzünden onunla alay etti." },
      { p: "adjective", tr: "deneme (sınavı)", d: "Gerçek sınavdan önce alıştırma için yapılan; 'mock exam' kalıbıyla.", ex: "Our mock exams are in March, three months before the real ones.", exTr: "Deneme sınavlarımız martta, asıl sınavlardan üç ay önce." },
      { p: "adjective", tr: "sahte, taklit", d: "Gerçek olmayan ama gerçeğe benzetilerek yapılmış.", ex: "The sofa is covered in mock leather.", exTr: "Kanepe suni deriyle kaplı." }
    ]
  },
  "mold": {
    senses: [
      { p: "noun", tr: "küf", d: "Nemli ortamda yiyeceklerde veya duvarlarda oluşan mantar tabakası.", ex: "The bathroom ceiling is black with mold.", exTr: "Banyonun tavanı küften kapkara olmuş." },
      { p: "noun", tr: "kalıp", d: "Sıvı bir maddeye şekil vermek için içine döküldüğü kap.", ex: "Pour the chocolate into the mold and let it cool.", exTr: "Çikolatayı kalıba dök ve soğumaya bırak." },
      { p: "verb", tr: "şekil vermek, biçimlendirmek", d: "Bir maddeye ya da bir kişinin karakterine biçim vermek.", ex: "Parents help to mold their children's character.", exTr: "Ebeveynler çocuklarının karakterinin şekillenmesine yardım eder." }
    ],
    note: "İngiliz yazımı 'mould', Amerikan yazımı 'mold' şeklindedir."
  },
  "moving": {
    senses: [
      { p: "adjective", tr: "dokunaklı, duygulandırıcı", d: "İnsanı derinden etkileyen, hüzün ya da sempati uyandıran.", ex: "It was a very moving speech, and many people cried.", exTr: "Çok dokunaklı bir konuşmaydı, birçok kişi ağladı." },
      { p: "adjective", tr: "hareketli, hareket eden", d: "Yerinden kıpırdayan veya hareket halinde olan.", ex: "Never jump off a moving train.", exTr: "Hareket halindeki bir trenden asla atlama." }
    ]
  },
  "myth": {
    senses: [
      { p: "noun", tr: "efsane, mit", d: "Eski çağlardan kalan, tanrıları ve kahramanları anlatan geleneksel hikâye.", ex: "Many Greek myths tell stories about gods and heroes.", exTr: "Pek çok Yunan miti tanrılar ve kahramanlar hakkında hikâyeler anlatır." },
      { p: "noun", tr: "yanlış inanış", d: "Pek çok kişinin doğru sandığı ama aslında yanlış olan düşünce.", ex: "It's a myth that cracking your knuckles causes arthritis.", exTr: "Parmak çıtlatmanın artrite yol açtığı yanlış bir inanıştır." }
    ]
  },
  "navigate": {
    senses: [
      { p: "verb", tr: "yön bulmak, yolunu bulmak", d: "Harita, pusula veya başka araçlarla gideceği yönü belirlemek.", ex: "Sailors used the stars to navigate at night.", exTr: "Denizciler geceleri yön bulmak için yıldızları kullanırdı." },
      { p: "verb", tr: "(sitede) gezinmek", d: "Bir internet sitesinde veya uygulamada sayfalar arasında dolaşmak.", ex: "The website is easy to navigate.", exTr: "Sitede gezinmek kolay." },
      { p: "verb", tr: "(karmaşık bir durumda) yolunu bulmak", d: "Karmaşık bir durumu veya sistemi dikkatle idare ederek içinden çıkmak.", ex: "She helped me navigate the complicated hospital system.", exTr: "Karmaşık hastane sisteminde yolumu bulmama yardım etti." }
    ]
  },
  "nursery": {
    senses: [
      { p: "noun", tr: "kreş, anaokulu", d: "Okul çağından küçük çocuklara gündüz bakılan yer; 'nursery school' da denir.", ex: "We pick up our son from nursery at five o'clock.", exTr: "Oğlumuzu saat beşte kreşten alıyoruz." },
      { p: "noun", tr: "bebek odası", d: "Evde bebeğin veya küçük çocuğun uyuduğu ve oynadığı oda.", ex: "They painted the nursery yellow before the baby arrived.", exTr: "Bebek doğmadan önce bebek odasını sarıya boyadılar." },
      { p: "noun", tr: "fidanlık", d: "Bitki ve fidanların yetiştirilip satıldığı yer.", ex: "We bought some young trees from the local nursery.", exTr: "Yakındaki fidanlıktan birkaç fidan aldık." }
    ],
    note: "'Nursery rhyme' çocuk tekerlemesi demektir; hemşirelikle (nursing) ilgisi yoktur."
  },
  "operator": {
    senses: [
      { p: "noun", tr: "santral görevlisi, operatör", d: "Telefon santralinde çağrıları bağlayan veya yönlendiren kişi.", ex: "Dial zero to speak to the operator.", exTr: "Operatörle görüşmek için sıfırı tuşlayın." },
      { p: "noun", tr: "(makine) kullanan kişi", d: "Bir makineyi veya cihazı çalıştıran kişi.", ex: "The crane operator was injured in the accident.", exTr: "Vinç operatörü kazada yaralandı." },
      { p: "noun", tr: "işletmeci, şirket", d: "Bir hizmeti veya işletmeyi yürüten firma; 'tour operator' gibi.", ex: "We booked our holiday through a tour operator.", exTr: "Tatilimizi bir tur şirketi aracılığıyla ayarladık." }
    ],
    note: "Türkçedeki 'operatör doktor' (cerrah) anlamı İngilizcede yoktur; cerraha 'surgeon' denir."
  },
  "owing": {
    senses: [
      { p: "preposition", tr: "(owing to) nedeniyle, yüzünden", d: "Bir şeyin sebebini belirtir; 'because of' ile aynı anlamda, daha resmî bir kalıptır.", ex: "The match was postponed owing to the heavy snow.", exTr: "Maç yoğun kar nedeniyle ertelendi." },
      { p: "adjective", tr: "ödenmemiş, borç kalan", d: "Henüz ödenmemiş ve birine borçlu olunan.", ex: "There is still fifty pounds owing on the bill.", exTr: "Faturada hâlâ elli sterlin ödenmemiş borç var." }
    ]
  },
  "pad": {
    senses: [
      { p: "noun", tr: "bloknot, not defteri", d: "Kenarından koparılabilen yapraklardan oluşan kâğıt destesi.", ex: "I always keep a small pad in my bag for notes.", exTr: "Not almak için çantamda hep küçük bir bloknot taşırım." },
      { p: "noun", tr: "ped, koruyucu yastık", d: "Darbeye karşı korumak veya sıvı emmek için kullanılan yumuşak parça.", ex: "Wear knee pads when you go skateboarding.", exTr: "Kaykay yaparken dizlik tak." },
      { p: "noun", tr: "(fırlatma) rampası, iniş alanı", d: "Helikopterin indiği veya roketin fırlatıldığı düz alan.", ex: "The rocket is ready on the launch pad.", exTr: "Roket fırlatma rampasında hazır bekliyor." }
    ]
  },
  "patch": {
    senses: [
      { p: "noun", tr: "yama", d: "Yırtığı veya deliği kapatmak için üzerine dikilen kumaş parçası.", ex: "My jeans have a patch on the knee.", exTr: "Kotumun dizinde bir yama var." },
      { p: "noun", tr: "parça, leke, alan", d: "Çevresinden farklı görünen küçük bir alan.", ex: "There were patches of ice on the road this morning.", exTr: "Bu sabah yolda yer yer buzlanma vardı." },
      { p: "noun", tr: "(cilt) bant, flaster", d: "İlacı deriden vermek için cilde yapıştırılan bant; 'nicotine patch' gibi.", ex: "He's using nicotine patches to help him stop smoking.", exTr: "Sigarayı bırakmak için nikotin bandı kullanıyor." }
    ],
    note: "'Go through a bad patch' kötü bir dönemden geçmek demektir."
  },
  "peg": {
    senses: [
      { p: "noun", tr: "askı, kanca", d: "Duvara takılan, üzerine ceket veya şapka asılan çubuk.", ex: "There's a row of pegs for the children's coats.", exTr: "Çocukların montları için bir sıra askı var." },
      { p: "noun", tr: "(çamaşır) mandal", d: "Islak çamaşırları ipe tutturmaya yarayan küçük kıskaç; 'clothes peg'.", ex: "I need more pegs to hang out the washing.", exTr: "Çamaşırları asmak için daha fazla mandala ihtiyacım var." },
      { p: "noun", tr: "(çadır) kazık", d: "Çadırı yere sabitlemek için toprağa çakılan çubuk.", ex: "We pushed the tent pegs into the ground.", exTr: "Çadır kazıklarını toprağa çaktık." }
    ],
    note: "Mandal için ABD'de 'clothespin' denir; bu anlamda 'peg' daha çok İngiliz kullanımıdır."
  },
  "penalty": {
    senses: [
      { p: "noun", tr: "ceza", d: "Bir kuralı veya yasayı çiğnemenin karşılığında verilen ceza.", ex: "There is a heavy penalty for parking here.", exTr: "Buraya park etmenin cezası ağır." },
      { p: "noun", tr: "penaltı", d: "Futbolda ceza sahasındaki faulden sonra kaleye tek başına atılan vuruş.", ex: "He scored a penalty in the last minute of the game.", exTr: "Maçın son dakikasında penaltıdan gol attı." }
    ]
  },
  "petrified": {
    senses: [
      { p: "adjective", tr: "ödü kopmuş, dehşete düşmüş", d: "Aşırı korkudan donup kalmış, kımıldayamayacak hale gelmiş.", ex: "She was petrified when she heard footsteps behind her in the dark.", exTr: "Karanlıkta arkasından ayak sesleri duyunca dehşete düştü." },
      { p: "adjective", tr: "taşlaşmış", d: "Çok uzun süre içinde mineral birikimiyle taşa dönüşmüş.", ex: "We saw a petrified forest in Arizona.", exTr: "Arizona'da taşlaşmış bir orman gördük." }
    ]
  },
  "phantom": {
    senses: [
      { p: "noun", tr: "hayalet", d: "Gerçekte var olmayan, görüldüğü sanılan ruh veya görüntü.", ex: "The children claimed they had seen a phantom on the stairs.", exTr: "Çocuklar merdivende bir hayalet gördüklerini iddia etti." },
      { p: "adjective", tr: "hayali, gerçek olmayan", d: "Gerçekte olmadığı halde varmış gibi hissedilen veya görünen.", ex: "After the amputation, he suffered from phantom limb pain.", exTr: "Amputasyondan sonra fantom uzuv ağrısı çekti." }
    ]
  },
  "pine": {
    senses: [
      { p: "noun", tr: "çam", d: "Yaprakları iğne biçiminde olan, kozalaklı ve her dem yeşil ağaç.", ex: "The house is surrounded by tall pine trees.", exTr: "Ev uzun çam ağaçlarıyla çevrili." },
      { p: "verb", tr: "hasretini çekmek, özlemek", d: "Birini veya bir şeyi çok özleyip üzülmek; 'pine for' kalıbıyla.", ex: "She is still pining for her old life in the village.", exTr: "Hâlâ köydeki eski hayatının hasretini çekiyor." }
    ]
  },
  "plaster": {
    senses: [
      { p: "noun", tr: "sıva", d: "Duvar ve tavanları düzgünce kaplamak için kullanılan kireçli karışım.", ex: "The workers put fresh plaster on the kitchen walls.", exTr: "İşçiler mutfak duvarlarını yeniden sıvadı." },
      { p: "noun", tr: "alçı", d: "Kırık kemiği sabitlemek için kullanılan, sertleşen sargı; 'plaster cast' da denir.", ex: "Her arm was in plaster for six weeks.", exTr: "Kolu altı hafta alçıda kaldı." },
      { p: "noun", tr: "(İng.) yara bandı", d: "Küçük kesikleri kapatmak için cilde yapıştırılan bant; ABD'de 'Band-Aid' denir.", ex: "Put a plaster on that cut so it stays clean.", exTr: "Temiz kalması için o kesiğe bir yara bandı yapıştır." },
      { p: "verb", tr: "kaplamak, her yere yapıştırmak", d: "Bir yüzeyi bir maddeyle kalınca kaplamak ya da bir yere bolca yapıştırmak.", ex: "His bedroom walls were plastered with posters.", exTr: "Yatak odasının duvarları posterlerle kaplıydı." }
    ],
    note: "Alçı için 'plaster cast' ya da kısaca 'cast' denir; 'She's in a cast' de doğrudur."
  },
  "poll": {
    senses: [
      { p: "noun", tr: "anket, kamuoyu yoklaması", d: "Bir konuda insanların görüşünü öğrenmek için yapılan soru çalışması.", ex: "A recent poll shows that most people support the plan.", exTr: "Son yapılan bir anket, çoğu insanın planı desteklediğini gösteriyor." },
      { p: "noun", tr: "(the polls) seçim, sandık", d: "Seçimde oy verme işlemi veya oy verilen yer; çoğunlukla 'the polls'.", ex: "Voters will go to the polls next Sunday.", exTr: "Seçmenler önümüzdeki pazar sandık başına gidecek." },
      { p: "verb", tr: "(ankette) görüşünü sormak", d: "Bir grup insana bir anket kapsamında soru sormak.", ex: "We polled 500 doctors about their working hours.", exTr: "500 doktora çalışma saatleriyle ilgili görüşlerini sorduk." }
    ]
  },
  "possessive": {
    senses: [
      { p: "adjective", tr: "sahiplenici, kıskanç", d: "Birini veya bir şeyi yalnızca kendine ait görmek isteyen.", ex: "Her boyfriend is very possessive and hates her going out.", exTr: "Erkek arkadaşı çok kıskanç ve onun dışarı çıkmasından nefret ediyor." },
      { p: "adjective", tr: "(dilbilgisi) iyelik bildiren", d: "Bir şeyin kime ait olduğunu gösteren, örneğin 'mine' ve 'yours'.", ex: "Possessive pronouns like 'mine' and 'yours' show who owns something.", exTr: "'Mine' ve 'yours' gibi iyelik zamirleri bir şeyin kime ait olduğunu gösterir." }
    ]
  },
  "punch": {
    senses: [
      { p: "noun", tr: "yumruk", d: "Kapalı elle birine veya bir şeye vurulan sert darbe.", ex: "He threw a punch at the other player.", exTr: "Diğer oyuncuya bir yumruk savurdu." },
      { p: "verb", tr: "zımbalamak, delmek", d: "Bir alet kullanarak kâğıtta veya metalde delik açmak.", ex: "The conductor punched our tickets on the train.", exTr: "Kondüktör trende biletlerimizi zımbaladı." },
      { p: "noun", tr: "punç", d: "Meyve suları ve bazen alkolle hazırlanıp büyük kâsede sunulan içecek.", ex: "We served fruit punch at the birthday party.", exTr: "Doğum günü partisinde meyve punçu ikram ettik." }
    ],
    note: "'Punch line' bir fıkranın güldüren son cümlesidir."
  },
  "rail": {
    senses: [
      { p: "noun", tr: "ray, demiryolu", d: "Trenlerin üzerinde gittiği çelik çubuk; 'by rail' trenle demektir.", ex: "Most of the goods are now transported by rail.", exTr: "Malların çoğu artık demiryoluyla taşınıyor." },
      { p: "noun", tr: "tırabzan, korkuluk", d: "Merdiven veya balkon kenarında tutunmak için konulan çubuk.", ex: "Hold on to the rail when you go down the stairs.", exTr: "Merdivenden inerken tırabzana tutun." },
      { p: "noun", tr: "askı çubuğu", d: "Havlu veya giysi asmak için kullanılan yatay çubuk.", ex: "Hang the wet towel on the heated rail.", exTr: "Islak havluyu ısıtmalı askıya as." }
    ]
  },
  "ram": {
    senses: [
      { p: "noun", tr: "koç", d: "Boynuzlu erkek koyun; dişisine 'ewe' denir.", ex: "The ram has large curved horns.", exTr: "Koçun büyük, kıvrık boynuzları var." },
      { p: "verb", tr: "çarpmak, toslamak", d: "Bir araçla veya güçle bir şeye kasten sertçe vurmak.", ex: "The thief rammed his car into a police van.", exTr: "Hırsız arabasıyla bir polis minibüsüne çarptı." }
    ],
    note: "Bilgisayardaki 'RAM' (bellek) bir kısaltmadır ve bu kelimeyle ilgisi yoktur."
  },
  "rash": {
    senses: [
      { p: "noun", tr: "(ciltte) kızarıklık, döküntü", d: "Ciltte çoğunlukla kaşıntılı kırmızı lekeler veya kabarcıklar.", ex: "The child developed a rash after taking the antibiotic.", exTr: "Çocukta antibiyotiği aldıktan sonra döküntü çıktı." },
      { p: "adjective", tr: "aceleci, düşüncesiz", d: "Sonuçlarını düşünmeden hızla karar veren ya da yapılan.", ex: "It was rash of him to quit his job without a plan.", exTr: "Hiçbir plan yapmadan işini bırakması düşüncesizceydi." },
      { p: "noun", tr: "art arda yaşanan olaylar", d: "Kısa sürede art arda yaşanan çok sayıda kötü olay; 'a rash of' kalıbıyla.", ex: "There has been a rash of burglaries in our area.", exTr: "Bölgemizde art arda hırsızlık olayları yaşandı." }
    ]
  },
  "rattle": {
    senses: [
      { p: "verb", tr: "takırdamak", d: "Sert şeylerin birbirine çarparak kısa ve tekrarlanan sesler çıkarması.", ex: "The windows rattled in the strong wind.", exTr: "Pencereler şiddetli rüzgârda takırdadı." },
      { p: "noun", tr: "çıngırak", d: "Bebeklerin elinde sallandıkça tıkırdayarak ses çıkaran oyuncak.", ex: "The baby laughed when I shook the rattle.", exTr: "Çıngırağı salladığımda bebek güldü." },
      { p: "verb", tr: "sinirini bozmak, tedirgin etmek", d: "Birini endişelendirip kafasını karıştırmak; gündelik bir kullanımdır.", ex: "The hard questions really rattled him during the interview.", exTr: "Zor sorular görüşme sırasında onu epey tedirgin etti." }
    ]
  },
  "resident": {
    senses: [
      { p: "noun", tr: "sakin, oturan", d: "Bir yerde, özellikle bir mahallede veya şehirde sürekli yaşayan kişi.", ex: "The residents of this street are complaining about the noise.", exTr: "Bu sokağın sakinleri gürültüden şikâyet ediyor." },
      { p: "noun", tr: "asistan hekim", d: "Hastanede uzmanlık eğitimi gören doktor; özellikle Amerikan kullanımıdır.", ex: "She is a second-year resident in orthopedic surgery.", exTr: "Ortopedi bölümünde ikinci yıl asistanı." },
      { p: "adjective", tr: "ikamet eden", d: "Bir ülkede veya yerde yasal olarak yaşayan.", ex: "You must be resident in the UK to apply for this job.", exTr: "Bu işe başvurmak için Birleşik Krallık'ta ikamet ediyor olmalısınız." }
    ],
    note: "'Residency' asistanlık dönemi demektir; 'fellow' ise uzmanlık sonrası yan dal eğitimi alan hekimdir."
  },
  "rim": {
    senses: [
      { p: "noun", tr: "kenar, ağız", d: "Bardak, fincan veya yuvarlak bir şeyin dış kenarı.", ex: "There was lipstick on the rim of the glass.", exTr: "Bardağın kenarında ruj izi vardı." },
      { p: "noun", tr: "jant", d: "Lastiğin takıldığı, tekerleğin metal dış çemberi.", ex: "He hit the curb and bent the rim of his front wheel.", exTr: "Kaldırıma çarpınca ön tekerleğinin jantı eğildi." }
    ]
  },
  "rosy": {
    senses: [
      { p: "adjective", tr: "pembe, al", d: "Sağlıklı ve canlı görünen pembe renkte.", ex: "The baby had rosy cheeks after her nap.", exTr: "Bebeğin uykudan sonra yanakları al al olmuştu." },
      { p: "adjective", tr: "iç açıcı, umut verici", d: "Geleceğin iyi ve başarılı olacağını düşündüren.", ex: "The future doesn't look very rosy for the company.", exTr: "Şirketin geleceği pek iç açıcı görünmüyor." }
    ]
  },
  "ruin": {
    senses: [
      { p: "noun", tr: "harabe, kalıntı", d: "Yıkılmış eski bir yapının kalan kısımları; çoğunlukla çoğul 'ruins' kullanılır.", ex: "We visited the ruins of an ancient Roman city.", exTr: "Antik bir Roma kentinin kalıntılarını gezdik." },
      { p: "verb", tr: "mahvetmek", d: "Bir şeyi tamamen bozmak veya değerini yok etmek.", ex: "The heavy rain completely ruined our picnic in the park.", exTr: "Şiddetli yağmur parktaki pikniğimizi tamamen mahvetti." },
      { p: "noun", tr: "iflas, yıkım", d: "Parasını veya sahip olduğu her şeyi kaybetme durumu.", ex: "Gambling brought him to financial ruin.", exTr: "Kumar onu mali yıkıma sürükledi." }
    ]
  },
  "runaway": {
    senses: [
      { p: "noun", tr: "evden kaçan kişi, kaçak", d: "Evinden veya bulunduğu yerden kaçmış kişi, özellikle bir genç.", ex: "The shelter helps teenage runaways find a safe place to stay.", exTr: "Barınak, evden kaçan gençlerin kalacak güvenli bir yer bulmasına yardım ediyor." },
      { p: "adjective", tr: "kontrolden çıkmış", d: "Hızla ve denetimsiz biçimde ilerleyen ya da hareket eden.", ex: "The runaway train crashed into the station.", exTr: "Kontrolden çıkan tren istasyona çarptı." },
      { p: "adjective", tr: "(başarı) büyük, beklenmedik", d: "Beklenenin çok üstünde ve kolayca elde edilen.", ex: "The movie was a runaway success.", exTr: "Film beklenmedik büyüklükte bir başarı yakaladı." }
    ]
  },
  "rusty": {
    senses: [
      { p: "adjective", tr: "paslı", d: "Nem yüzünden üzeri pasla kaplanmış metal için kullanılır.", ex: "The garden gate was old and rusty.", exTr: "Bahçe kapısı eski ve paslıydı." },
      { p: "adjective", tr: "körelmiş (beceri)", d: "Uzun süre kullanılmadığı için eskisi kadar iyi olmayan bilgi veya beceri.", ex: "I haven't played the piano in years, so I'm a little rusty.", exTr: "Yıllardır piyano çalmadım, o yüzden biraz körelmişim." }
    ]
  },
  "scent": {
    senses: [
      { p: "noun", tr: "(hoş) koku", d: "Bir çiçeğin, parfümün veya yiyeceğin hoş ve hafif kokusu.", ex: "The room was filled with the scent of roses.", exTr: "Oda gül kokusuyla dolmuştu." },
      { p: "noun", tr: "iz, koku izi", d: "Bir hayvanın veya insanın geride bıraktığı, köpeklerin takip ettiği koku.", ex: "The police dogs quickly picked up the scent.", exTr: "Polis köpekleri izi hemen buldu." }
    ]
  },
  "scramble": {
    senses: [
      { p: "verb", tr: "(elleri de kullanarak) tırmanmak", d: "Zor bir yere elleri ve ayakları kullanarak aceleyle tırmanmak.", ex: "The children scrambled over the wall to get their ball.", exTr: "Çocuklar toplarını almak için duvara tırmanıp öbür tarafa geçti." },
      { p: "verb", tr: "kapışmak, birbirini itmek", d: "Bir şeyi elde etmek için başkalarıyla aceleyle yarışmak.", ex: "People scrambled for the last few tickets.", exTr: "İnsanlar son birkaç bilet için kapıştı." },
      { p: "verb", tr: "(yumurta) çırpıp pişirmek", d: "Yumurtayı karıştırarak tavada pişirmek; 'scrambled eggs' çırpılmış yumurtadır.", ex: "I scrambled some eggs for breakfast.", exTr: "Kahvaltı için çırpılmış yumurta yaptım." }
    ]
  },
  "sheer": {
    senses: [
      { p: "adjective", tr: "tamamen, saf, katıksız", d: "Bir duyguyu veya niteliği vurgular: başka hiçbir şey karışmamış.", ex: "She passed the exam through sheer hard work.", exTr: "Sınavı tamamen sıkı çalışması sayesinde geçti." },
      { p: "adjective", tr: "(yamaç) dik", d: "Neredeyse dikey olarak yükselen veya inen.", ex: "There is a sheer drop to the sea below.", exTr: "Aşağıda denize doğru dimdik bir uçurum var." },
      { p: "adjective", tr: "(kumaş) ince, transparan", d: "Çok ince dokunmuş, içini gösteren kumaş için kullanılır.", ex: "She wore a dress with sheer sleeves.", exTr: "Kolları tül gibi ince bir elbise giydi." }
    ]
  },
  "sketch": {
    senses: [
      { p: "noun", tr: "taslak, eskiz", d: "Bir resmin veya planın hızlıca çizilmiş basit, ayrıntısız hali.", ex: "Before painting, she drew a rough sketch in pencil.", exTr: "Boyamadan önce kurşun kalemle kaba bir eskiz çizdi." },
      { p: "noun", tr: "skeç", d: "Televizyonda veya sahnede oynanan kısa, komik gösteri.", ex: "The comedy show is famous for its funny sketches.", exTr: "Komedi programı eğlenceli skeçleriyle ünlü." }
    ]
  },
  "skim": {
    senses: [
      { p: "verb", tr: "göz gezdirmek, hızla okumak", d: "Ana fikri anlamak için bir metni ayrıntıya girmeden hızlıca okumak.", ex: "I skimmed the article during my lunch break.", exTr: "Öğle arasında makaleye göz gezdirdim." },
      { p: "verb", tr: "(yüzeyini) sıyırmak, köpüğünü almak", d: "Bir sıvının yüzeyindeki yağı veya köpüğü almak.", ex: "Skim the fat off the soup before serving it.", exTr: "Servis etmeden önce çorbanın yağını al." }
    ],
    note: "'Skimmed milk' (ABD'de 'skim milk') yağsız süt demektir."
  },
  "sparkling": {
    senses: [
      { p: "adjective", tr: "gazlı, köpüklü", d: "Su veya şarap gibi içecekler için: içinde gaz kabarcıkları olan.", ex: "We celebrated with a bottle of sparkling wine.", exTr: "Bir şişe köpüklü şarapla kutladık." },
      { p: "adjective", tr: "ışıl ışıl, parlak", d: "Işığı yansıtarak küçük ışıltılarla parıldayan, pırıl pırıl olan.", ex: "The sea was sparkling in the morning sun.", exTr: "Deniz sabah güneşinde ışıl ışıl parlıyordu." },
      { p: "adjective", tr: "(performans) göz kamaştırıcı", d: "Canlı, neşeli ve etkileyici; bir gösteri veya sohbet için kullanılır.", ex: "She gave a sparkling performance in the final.", exTr: "Finalde göz kamaştırıcı bir performans sergiledi." }
    ]
  },
  "specialty": {
    senses: [
      { p: "noun", tr: "spesiyalite, özel yemek", d: "Bir restoranın veya yörenin en iyi bilinen yemeği ya da ürünü.", ex: "Baklava is a famous specialty of Gaziantep.", exTr: "Baklava, Gaziantep'e özgü meşhur bir lezzettir." },
      { p: "noun", tr: "uzmanlık alanı, branş", d: "Bir kişinin, özellikle bir doktorun uzmanlaştığı alan.", ex: "Her specialty is pediatric heart surgery.", exTr: "Uzmanlık alanı çocuk kalp cerrahisi." }
    ],
    note: "İngiliz yazımı 'speciality' şeklindedir; anlam aynıdır."
  },
  "sprout": {
    senses: [
      { p: "verb", tr: "filizlenmek, çimlenmek", d: "Bir tohumun veya bitkinin yeni sürgün vermesi.", ex: "Potatoes start to sprout if you keep them too long.", exTr: "Patatesler fazla uzun bekletilirse filizlenmeye başlar." },
      { p: "noun", tr: "Brüksel lahanası", d: "Küçük, lahana biçimli yeşil sebze; 'Brussels sprout' teriminin kısası.", ex: "I've never liked sprouts, even as a child.", exTr: "Brüksel lahanasını çocukken bile hiç sevmedim." },
      { p: "verb", tr: "(mantar gibi) türemek", d: "Bir şeyin kısa sürede ve çok sayıda ortaya çıkması; 'sprout up' kalıbıyla.", ex: "New cafés are sprouting up all over the city.", exTr: "Şehrin her yerinde mantar gibi yeni kafeler açılıyor." }
    ]
  },
  "squash": {
    senses: [
      { p: "verb", tr: "ezmek, sıkıştırmak", d: "Bir şeyi bastırarak yassılaştırmak veya dar bir yere sıkıştırmak.", ex: "Be careful not to squash the tomatoes in the bag.", exTr: "Poşetteki domatesleri ezmemeye dikkat et." },
      { p: "noun", tr: "kabak", d: "Balkabağı ve benzerlerini içeren, kabuklu sebze türü.", ex: "We made soup with roasted squash and onions.", exTr: "Fırınlanmış kabak ve soğanla çorba yaptık." },
      { p: "noun", tr: "squash (spor)", d: "Dört duvarla çevrili kortta raketle oynanan top oyunu.", ex: "I play squash with my colleague every Thursday.", exTr: "Her perşembe iş arkadaşımla squash oynuyorum." },
      { p: "noun", tr: "(İng.) meyve şurubu", d: "Suyla seyreltilerek içilen tatlı, yoğun meyveli içecek.", ex: "The kids drank orange squash at the party.", exTr: "Çocuklar partide portakal şurubu içti." }
    ]
  },
  "standby": {
    senses: [
      { p: "noun", tr: "yedek, hazırda bekleyen", d: "Gerektiğinde hemen kullanılmak üzere hazır tutulan kişi veya şey; 'on standby' kalıbıyla.", ex: "An ambulance was on standby during the match.", exTr: "Maç boyunca bir ambulans hazırda bekledi." },
      { p: "noun", tr: "bekleme (modu)", d: "Bir cihazın tamamen kapanmadan az enerjiyle beklediği durum.", ex: "Don't leave the TV on standby all night.", exTr: "Televizyonu bütün gece bekleme modunda bırakma." }
    ]
  },
  "staple": {
    senses: [
      { p: "noun", tr: "temel gıda, temel ürün", d: "Bir toplumun düzenli olarak tükettiği ana besin veya ürün.", ex: "Bread and potatoes are staples of the local diet.", exTr: "Ekmek ve patates yöre mutfağının temel gıdalarıdır." },
      { p: "noun", tr: "zımba teli", d: "Kâğıtları birbirine tutturan ince, U biçimli metal tel.", ex: "The stapler has run out of staples.", exTr: "Zımbanın teli bitti." },
      { p: "noun", tr: "(cerrahi) deri zımbası", d: "Yarayı veya dokuyu kapatmak için cerrahide kullanılan metal klips.", ex: "The surgeon closed the wound with staples instead of stitches.", exTr: "Cerrah yarayı dikiş yerine zımbayla kapattı." }
    ]
  },
  "sticky": {
    senses: [
      { p: "adjective", tr: "yapışkan", d: "Yüzeyine dokunan şeyi tutan, yapış yapış olan.", ex: "Wipe the table, it's still sticky from the juice.", exTr: "Masayı sil, hâlâ meyve suyundan yapış yapış." },
      { p: "adjective", tr: "(durum) çetrefil, zor", d: "İdare edilmesi zor ve can sıkıcı.", ex: "We found ourselves in a sticky situation with the landlord.", exTr: "Ev sahibiyle kendimizi zor bir durumun içinde bulduk." },
      { p: "adjective", tr: "(hava) nemli, bunaltıcı", d: "Sıcak ve nemli olduğu için insanı terleten.", ex: "It was a hot, sticky day in July.", exTr: "Temmuzda sıcak ve bunaltıcı bir gündü." }
    ]
  },
  "stitch": {
    senses: [
      { p: "noun", tr: "dikiş, ilmek", d: "İğne ve iplikle yapılan tek bir dikiş ya da örgüdeki ilmek.", ex: "She sewed the button on with a few quick stitches.", exTr: "Düğmeyi birkaç hızlı dikişle dikti." },
      { p: "noun", tr: "(cerrahi) dikiş, sütür", d: "Yarayı kapatmak için atılan dikiş; çoğunlukla çoğul 'stitches' kullanılır.", ex: "The cut was deep and needed eight stitches.", exTr: "Kesik derindi ve sekiz dikiş gerekti." },
      { p: "noun", tr: "yan ağrısı, sancı", d: "Koşarken karnın yanında aniden hissedilen keskin ağrı.", ex: "I had to stop running because I got a stitch.", exTr: "Böğrüme sancı girdiği için koşmayı bırakmak zorunda kaldım." }
    ],
    note: "'Stitches' gündelik dildeki kelimedir; tıbbi metinlerde daha çok 'sutures' kullanılır."
  },
  "straw": {
    senses: [
      { p: "noun", tr: "saman", d: "Hayvan yemi veya yatak olarak kullanılan kurumuş tahıl sapları.", ex: "The farmer put fresh straw in the barn.", exTr: "Çiftçi ahıra taze saman koydu." },
      { p: "noun", tr: "pipet", d: "İçecekleri içmek için kullanılan ince boru.", ex: "Paper straws are better for the environment than plastic ones.", exTr: "Kâğıt pipetler çevre için plastik olanlardan daha iyidir." }
    ],
    note: "'The last straw' bardağı taşıran son damla demektir."
  },
  "stray": {
    senses: [
      { p: "adjective", tr: "başıboş, sahipsiz", d: "Evi veya sahibi olmayan, sokakta yaşayan (hayvan).", ex: "Stray dogs often gather near the market.", exTr: "Sahipsiz köpekler sık sık pazarın yakınında toplanır." },
      { p: "verb", tr: "(yoldan, konudan) sapmak", d: "Asıl yoldan veya konudan farkında olmadan uzaklaşmak.", ex: "Let's not stray too far from the main topic.", exTr: "Ana konudan fazla uzaklaşmayalım." },
      { p: "adjective", tr: "(kurşun) serseri, tek tük", d: "Hedefinden sapmış ya da diğerlerinden ayrı düşmüş.", ex: "He was hit by a stray bullet.", exTr: "Ona serseri bir kurşun isabet etti." }
    ]
  },
  "stretch": {
    senses: [
      { p: "verb", tr: "germek, esnemek", d: "Kasları açmak için kolları, bacakları veya gövdeyi uzatmak.", ex: "Stand up and stretch your arms above your head.", exTr: "Ayağa kalk ve kollarını başının üzerine doğru ger." },
      { p: "verb", tr: "uzanmak, yayılmak", d: "Bir alanın veya şeyin belli bir mesafe boyunca devam etmesi.", ex: "The beach stretches for miles along the coast.", exTr: "Plaj kıyı boyunca kilometrelerce uzanıyor." },
      { p: "noun", tr: "(yol, zaman) bölüm, süre", d: "Bir yolun veya zamanın kesintisiz bir parçası.", ex: "This stretch of road is very dangerous at night.", exTr: "Yolun bu kısmı geceleri çok tehlikeli." }
    ]
  },
  "stuffy": {
    senses: [
      { p: "adjective", tr: "havasız, boğucu", d: "İçeride temiz hava olmadığı için sıcak ve rahatsız edici.", ex: "The office gets really stuffy in the afternoon.", exTr: "Ofis öğleden sonra iyice havasız oluyor." },
      { p: "adjective", tr: "kasıntı, aşırı resmi", d: "Fazla ciddi, eski kafalı ve resmî davranan.", ex: "The restaurant was nice, but the waiters were a bit stuffy.", exTr: "Restoran güzeldi ama garsonlar biraz kasıntıydı." },
      { p: "adjective", tr: "(burun) tıkalı", d: "Soğuk algınlığı nedeniyle burnun tıkanmış olması; 'stuffy nose' kalıbıyla.", ex: "I've had a stuffy nose since Monday.", exTr: "Pazartesiden beri burnum tıkalı." }
    ]
  },
  "superficial": {
    senses: [
      { p: "adjective", tr: "yüzeysel, sığ", d: "Bir konuyu derinlemesine ele almayan ya da duygusal derinliği olmayan.", ex: "He only has a superficial knowledge of the subject.", exTr: "Konu hakkında yalnızca yüzeysel bir bilgisi var." },
      { p: "adjective", tr: "(tıp) yüzeyel", d: "Yara veya yapı için: derin dokulara uzanmayan, yüzeye yakın.", ex: "Luckily, the cuts on her arm were only superficial.", exTr: "Neyse ki kolundaki kesikler yalnızca yüzeyeldi." }
    ]
  },
  "supplement": {
    senses: [
      { p: "noun", tr: "takviye", d: "Beslenmeyi desteklemek için alınan vitamin veya mineral ürünü.", ex: "Many people take vitamin D supplements in winter.", exTr: "Birçok kişi kışın D vitamini takviyesi alıyor." },
      { p: "noun", tr: "ek, ilave", d: "Bir gazeteye veya kitaba eklenen ayrı bölüm.", ex: "The Sunday paper comes with a travel supplement.", exTr: "Pazar gazetesi bir seyahat ekiyle birlikte geliyor." },
      { p: "noun", tr: "ek ücret", d: "Ek bir hizmet ya da ayrıcalık için ödenen ilave para.", ex: "There is a supplement for a single room.", exTr: "Tek kişilik oda için ek ücret alınıyor." }
    ]
  },
  "tag": {
    senses: [
      { p: "noun", tr: "etiket", d: "Bir şeye takılan, üzerinde fiyat veya bilgi yazan küçük kart.", ex: "The tag on the shirt says it must be washed by hand.", exTr: "Gömleğin etiketinde elde yıkanması gerektiği yazıyor." },
      { p: "verb", tr: "(sosyal medyada) etiketlemek", d: "Bir fotoğrafta veya gönderide birinin adını işaretlemek.", ex: "My friend tagged me in a photo from the party.", exTr: "Arkadaşım beni partiden bir fotoğrafta etiketledi." },
      { p: "noun", tr: "ebelemece", d: "Bir çocuğun diğerlerini kovalayıp dokunarak ebe yaptığı oyun.", ex: "The children were playing tag in the garden.", exTr: "Çocuklar bahçede ebelemece oynuyordu." }
    ],
    note: "'Tag along' birinin peşine takılmak, onunla birlikte gelmek demektir."
  },
  "tailor": {
    senses: [
      { p: "noun", tr: "terzi", d: "Özellikle erkek giysilerini ölçüye göre diken veya düzelten kişi.", ex: "I took my suit to the tailor to shorten the sleeves.", exTr: "Kollarını kısaltmak için takım elbisemi terziye götürdüm." },
      { p: "verb", tr: "uyarlamak, kişiye özel hale getirmek", d: "Bir şeyi belli bir kişinin veya amacın ihtiyaçlarına göre düzenlemek.", ex: "The treatment is tailored to each patient's needs.", exTr: "Tedavi her hastanın ihtiyaçlarına göre düzenleniyor." }
    ],
    note: "'Tailor-made' ısmarlama, kişiye özel yapılmış demektir."
  },
  "tame": {
    senses: [
      { p: "adjective", tr: "evcil, uysal", d: "Hayvanlar için: insanlardan korkmayan, vahşi olmayan, alışık.", ex: "This bird is tame enough to sit on your finger.", exTr: "Bu kuş parmağına konacak kadar uysal." },
      { p: "adjective", tr: "sönük, yavan", d: "Beklenenden çok daha az heyecanlı veya etkili.", ex: "The ending of the film was rather tame.", exTr: "Filmin sonu oldukça sönüktü." },
      { p: "verb", tr: "evcilleştirmek, kontrol altına almak", d: "Vahşi bir hayvanı ya da güçlü bir şeyi denetim altına almak.", ex: "The government is trying to tame inflation.", exTr: "Hükümet enflasyonu kontrol altına almaya çalışıyor." }
    ]
  },
  "tan": {
    senses: [
      { p: "noun", tr: "bronz ten", d: "Güneşte kalınca derinin aldığı esmer renk.", ex: "She came back from holiday with a great tan.", exTr: "Tatilden güzelce bronzlaşmış olarak döndü." },
      { p: "verb", tr: "(deri) tabaklamak", d: "Hayvan postunu kimyasal işlemle dayanıklı deriye dönüştürmek.", ex: "Leather is made by tanning animal skins.", exTr: "Deri, hayvan postlarının tabaklanmasıyla elde edilir." }
    ]
  },
  "tolerate": {
    senses: [
      { p: "verb", tr: "katlanmak, hoş görmek", d: "Hoşa gitmeyen bir şeye itiraz etmeden izin vermek veya dayanmak.", ex: "I won't tolerate this kind of behavior in my class.", exTr: "Sınıfımda bu tür davranışlara göz yummam." },
      { p: "verb", tr: "(ilacı) tolere etmek", d: "Vücudun bir ilaca veya tedaviye ciddi yan etki göstermeden dayanabilmesi.", ex: "Some patients can't tolerate this antibiotic because of nausea.", exTr: "Bazı hastalar bulantı nedeniyle bu antibiyotiği tolere edemiyor." }
    ]
  },
  "torch": {
    senses: [
      { p: "noun", tr: "(İng.) el feneri", d: "Pille çalışan, elde taşınan küçük lamba; ABD'de 'flashlight' denir.", ex: "Take a torch in case the electricity goes off.", exTr: "Elektrik kesilirse diye yanına bir el feneri al." },
      { p: "noun", tr: "meşale", d: "Ucunda ateş yanan, elde taşınan sopa.", ex: "In the past, people lit torches to see in the dark.", exTr: "Eskiden insanlar karanlıkta görmek için meşale yakardı." }
    ],
    note: "'Torch' ABD'de genellikle meşale, İngiltere'de ise el feneri anlamında kullanılır."
  },
  "turbulence": {
    senses: [
      { p: "noun", tr: "türbülans", d: "Uçağın sarsılmasına yol açan düzensiz ve ani hava akımları.", ex: "Please fasten your seat belts; we're expecting some turbulence.", exTr: "Lütfen kemerlerinizi bağlayın; biraz türbülans bekliyoruz." },
      { p: "noun", tr: "çalkantı, karışıklık", d: "Siyasi veya ekonomik alanda yaşanan belirsizlik ve kargaşa.", ex: "The country is going through a period of political turbulence.", exTr: "Ülke siyasi bir çalkantı döneminden geçiyor." }
    ]
  },
  "untreated": {
    senses: [
      { p: "adjective", tr: "tedavi edilmemiş", d: "Bir hastalık veya yaralanma için: hiç tedavi uygulanmamış.", ex: "If left untreated, the infection can spread to the bone.", exTr: "Tedavi edilmezse enfeksiyon kemiğe yayılabilir." },
      { p: "adjective", tr: "arıtılmamış, işlenmemiş", d: "Kimyasal ya da başka bir işlemden geçirilmemiş su, ahşap vb.", ex: "Untreated sewage was flowing into the river.", exTr: "Arıtılmamış atık su nehre akıyordu." }
    ]
  },
  "upright": {
    senses: [
      { p: "adjective", tr: "dik", d: "Bir kişinin veya nesnenin dimdik, dikey durumda olması.", ex: "Keep your back upright when you sit at the desk.", exTr: "Masada otururken sırtını dik tut." },
      { p: "adjective", tr: "dürüst, namuslu", d: "Ahlaki değerlere bağlı, dürüst ve güvenilir davranan kişi için kullanılır.", ex: "He was known as an honest, upright citizen.", exTr: "Dürüst ve namuslu bir vatandaş olarak tanınırdı." }
    ]
  },
  "urge": {
    senses: [
      { p: "verb", tr: "ısrarla istemek, çağrıda bulunmak", d: "Birinin bir şeyi yapmasını güçlü biçimde tavsiye etmek veya istemek.", ex: "Doctors urge people to get the flu vaccine every year.", exTr: "Doktorlar insanları her yıl grip aşısı olmaya çağırıyor." },
      { p: "noun", tr: "dürtü, güçlü istek", d: "Bir şeyi yapmaya yönelik güçlü ve ani istek.", ex: "I had a sudden urge to eat chocolate.", exTr: "Aniden çikolata yeme isteği duydum." }
    ]
  },
  "usher": {
    senses: [
      { p: "noun", tr: "yer gösterici", d: "Sinemada, tiyatroda veya düğünde insanlara oturacakları yeri gösteren kişi.", ex: "The usher showed us to our seats.", exTr: "Yer gösterici bizi koltuklarımıza götürdü." },
      { p: "verb", tr: "buyur etmek, götürmek", d: "Birine eşlik ederek onu bir yere götürmek.", ex: "The secretary ushered me into the director's office.", exTr: "Sekreter beni müdürün odasına buyur etti." },
      { p: "phrasal verb", tr: "(usher in) başlatmak", d: "Yeni bir dönemin veya değişikliğin başlamasını sağlamak; 'usher in' kalıbıyla.", ex: "The internet ushered in a new age of communication.", exTr: "İnternet iletişimde yeni bir çağ başlattı." }
    ]
  },
  "vacant": {
    senses: [
      { p: "adjective", tr: "boş, kullanılmayan", d: "Kimsenin oturmadığı veya kullanmadığı yer, oda ya da koltuk.", ex: "Excuse me, is this seat vacant?", exTr: "Affedersiniz, bu koltuk boş mu?" },
      { p: "adjective", tr: "(kadro) açık, boş", d: "Bir görev veya pozisyon için: henüz doldurulmamış.", ex: "The position has been vacant for six months.", exTr: "Pozisyon altı aydır boş." },
      { p: "adjective", tr: "dalgın, boş (bakış)", d: "Bakış veya ifade için: düşünce ya da duygu göstermeyen.", ex: "He stared at me with a vacant expression.", exTr: "Bana boş bir ifadeyle baktı." }
    ],
    note: "Tuvalet kapılarında 'vacant' boş, 'engaged' (ABD'de 'occupied') dolu demektir."
  },
  "vein": {
    senses: [
      { p: "noun", tr: "toplardamar, ven", d: "Kanı dokulardan kalbe geri taşıyan damar; atardamara ise 'artery' denir.", ex: "Blood samples are usually taken from a vein in the arm.", exTr: "Kan örnekleri genellikle koldaki bir toplardamardan alınır." },
      { p: "noun", tr: "(maden) damar", d: "Kaya içinde ince bir şerit halinde uzanan maden tabakası.", ex: "The miners discovered a rich vein of gold.", exTr: "Madenciler zengin bir altın damarı buldu." },
      { p: "noun", tr: "üslup, hava, ton", d: "Bir konuşmanın veya yazının genel havası; 'in the same vein' kalıbıyla.", ex: "The rest of his speech continued in the same vein.", exTr: "Konuşmasının geri kalanı da aynı havada devam etti." }
    ],
    note: "Gündelik dilde 'vein' her tür damar için kullanılabilir, ama tıpta yalnızca toplardamar demektir."
  },
  "verse": {
    senses: [
      { p: "noun", tr: "kıta, kuplet", d: "Bir şarkıda veya şiirde nakarattan ayrı satır grubu.", ex: "The second verse of this song is my favourite.", exTr: "Bu şarkının en sevdiğim kıtası ikincisi." },
      { p: "noun", tr: "şiir, nazım", d: "Düzyazıdan farklı olarak ölçülü ve çoğunlukla uyaklı yazı biçimi.", ex: "The play is written entirely in verse.", exTr: "Oyun baştan sona şiir biçiminde yazılmıştır." },
      { p: "noun", tr: "(kutsal kitap) ayet", d: "İncil veya Kur'an gibi kutsal kitaplardaki numaralı kısa bölüm.", ex: "The priest read a verse from the Bible.", exTr: "Rahip İncil'den bir ayet okudu." }
    ]
  },
  "weary": {
    senses: [
      { p: "adjective", tr: "bitkin, yorgun", d: "Uzun süre çalışmaktan veya yolculuktan çok yorulmuş.", ex: "The weary travelers finally reached the hotel at midnight.", exTr: "Bitkin yolcular sonunda gece yarısı otele vardı." },
      { p: "adjective", tr: "bıkmış, usanmış", d: "Bir şeye uzun süre maruz kaldığı için ondan sıkılmış; 'weary of' kalıbıyla.", ex: "People are growing weary of the constant price rises.", exTr: "İnsanlar sürekli fiyat artışlarından bıkmaya başladı." }
    ],
    note: "'Weary' (yorgun) ile 'wary' (temkinli, ihtiyatlı) sık karıştırılır."
  },
  "whip": {
    senses: [
      { p: "noun", tr: "kamçı", d: "Hayvanları yönlendirmek için kullanılan, sapa bağlı uzun deri kayış.", ex: "The rider never used a whip on his horse.", exTr: "Binici atına hiç kamçı kullanmadı." },
      { p: "verb", tr: "(krema, yumurta) çırpmak", d: "Krema veya yumurta akını hızla çırparak köpürtmek.", ex: "Whip the egg whites until they form stiff peaks.", exTr: "Yumurta aklarını sert köpük olana kadar çırp." },
      { p: "verb", tr: "hızla çekip çıkarmak", d: "Bir şeyi ani ve hızlı bir hareketle çıkarmak; 'whip out' kalıbıyla.", ex: "She whipped out her phone and took a picture.", exTr: "Telefonunu hızla çıkarıp bir fotoğraf çekti." }
    ]
  },
  "wicked": {
    senses: [
      { p: "adjective", tr: "kötü, kötü kalpli", d: "Bilerek başkalarına zarar veren, ahlaken kötü.", ex: "The wicked witch put a spell on the princess.", exTr: "Kötü cadı prensese büyü yaptı." },
      { p: "adjective", tr: "muzip, yaramaz", d: "Biraz yaramazlık ya da hınzırlık içeren ama eğlenceli olan.", ex: "She has a wicked sense of humour.", exTr: "Muzip bir mizah anlayışı var." }
    ]
  },
  "wit": {
    senses: [
      { p: "noun", tr: "nükte, espri yeteneği", d: "Zekice, hazırcevap ve eğlenceli konuşabilme ya da yazabilme yeteneği.", ex: "His speeches are full of wit and humor.", exTr: "Konuşmaları nükte ve mizahla dolu." },
      { p: "noun", tr: "akıl, sağduyu", d: "Hızlı ve doğru düşünebilme yeteneği; genellikle çoğul 'wits' kullanılır.", ex: "You need to keep your wits about you in a big city.", exTr: "Büyük bir şehirde aklını başında tutman gerekir." }
    ],
    note: "'At my wits' end' çaresiz kalmış, ne yapacağını bilemez durumda demektir."
  },
  "worn-out": {
    senses: [
      { p: "adjective", tr: "eskimiş, yıpranmış", d: "Çok kullanıldığı için artık işe yaramayan.", ex: "It's time to throw away those worn-out shoes.", exTr: "O eskimiş ayakkabıları atmanın zamanı geldi." },
      { p: "adjective", tr: "bitkin, çok yorgun", d: "Fiziksel veya zihinsel olarak tamamen tükenmiş.", ex: "She came home with a worn-out look after the night shift.", exTr: "Nöbetten sonra eve yorgunluktan bitmiş bir halde geldi." }
    ]
  },
  "wreck": {
    senses: [
      { p: "noun", tr: "enkaz", d: "Kaza sonucu ağır hasar görmüş araç, gemi veya uçak.", ex: "The wreck of the plane was found in the mountains.", exTr: "Uçağın enkazı dağlarda bulundu." },
      { p: "verb", tr: "mahvetmek, yerle bir etmek", d: "Bir şeyi tamamen bozmak veya yok etmek.", ex: "The storm wrecked dozens of houses.", exTr: "Fırtına onlarca evi yerle bir etti." },
      { p: "noun", tr: "(kişi) perişan halde biri", d: "Çok yorgun, hasta veya sinirleri bozulmuş kişi; 'nervous wreck' kalıbıyla.", ex: "I was a nervous wreck before my exam.", exTr: "Sınavımdan önce sinirlerim harap olmuştu." }
    ]
  },
  "zoom": {
    senses: [
      { p: "verb", tr: "(görüntüyü) yakınlaştırmak", d: "Kamerada veya ekranda görüntüyü büyütmek; 'zoom out' ise uzaklaştırmaktır.", ex: "Zoom in on the photo to see her face clearly.", exTr: "Yüzünü net görmek için fotoğrafı yakınlaştır." },
      { p: "verb", tr: "hızla gitmek, vınlamak", d: "Yüksek hızla ve çoğunlukla gürültüyle bir yere gitmek.", ex: "A motorbike zoomed past us on the highway.", exTr: "Otoyolda bir motosiklet son hızla yanımızdan geçti." }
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
