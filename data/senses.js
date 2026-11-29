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
