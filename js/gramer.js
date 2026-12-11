/* VoxLearn — Gramer: konu verisi, gramer alanı ve pratikleri, deyimler, fiil çekimi ve edat arenaları. */
// ==================== 6. GRAMMAR & IRREGULAR VERBS MODULE ====================
const grammarTopicsData = {
  "A1": [
{
  "id": "a1-to-be",
  "title": "To be: am / is / are",
  "desc": "İngilizcede durum, kimlik, yaş, duygu ve konum bildiren temel 'olmak' yardımcı fiilidir. Cümlede esas hareket fiili bulunmadığında isim ve sıfatlarla kullanılır.",
  "usage": "Kim olduğumuzu, mesleğimizi, yaşımızı, nesnelerin durumunu veya nerede olduklarını anlatırken kullanılır.",
  "formula": "• I + am ('m) / am not\n• He / She / It + is ('s) / is not (isn't)\n• You / We / They + are ('re) / are not (aren't)\n• Soru: Am / Is / Are + Özne + ...?",
  "forms": {
    "positive": "I am a student. (Ben bir öğrenciyim.)",
    "negative": "She is not at home. (O evde değil.)",
    "question": "Are you ready? (Hazır mısın?)"
  },
  "examples": [
    {
      "en": "They are very tired today.",
      "tr": "Onlar bugün çok yorgun."
    },
    {
      "en": "The weather is cold outside.",
      "tr": "Dışarıda hava soğuk."
    },
    {
      "en": "We are from Turkey.",
      "tr": "Biz Türkiyeliyiz."
    }
  ],
  "mistake": {
    "wrong": "I am have 20 years old.",
    "correct": "I am 20 years old.",
    "note": "İngilizcede yaş söylerken 'have' değil, 'to be' fiili kullanılır."
  }
},
{
  "id": "a1-pronouns",
  "title": "Subject pronouns: I, you, he, she, it, we, they",
  "desc": "Cümlede eylemi gerçekleştiren veya durumu taşıyan öznenin yerine geçen temel kişi zamirleridir.",
  "usage": "Bir kişinin veya nesnenin adını sürekli tekrar etmemek ve cümlenin öznesini açıkça belirtmek için kullanılır.",
  "formula": "• Tekiller: I (ben), You (sen), He (o - erkek), She (o - kadın), It (o - cansız/hayvan)\n• Çoğullar: We (biz), You (siz), They (onlar)\n• Cümle dizilimi: Özne Zamiri + Fiil / Yüklem",
  "forms": {
    "positive": "She works in an office. (O bir ofiste çalışır.)",
    "negative": "We do not know him. (Biz onu tanımıyoruz.)",
    "question": "Do they live here? (Onlar burada mı yaşıyor?)"
  },
  "examples": [
    {
      "en": "He is my brother.",
      "tr": "O benim erkek kardeşim."
    },
    {
      "en": "It is a new car.",
      "tr": "O yeni bir araba."
    },
    {
      "en": "They speak English well.",
      "tr": "Onlar iyi İngilizce konuşur."
    }
  ],
  "mistake": {
    "wrong": "Me want to go home.",
    "correct": "I want to go home.",
    "note": "Özne konumunda nesne zamiri (me, him, us) değil, özne zamiri (I, he, we) kullanılır."
  }
},
{
  "id": "a1-present-simple",
  "title": "Present Simple",
  "desc": "Geniş zaman; rutinler, alışkanlıklar, genel geçer bilimsel doğrular ve kalıcı durumlar için kullanılan temel zamandır.",
  "usage": "Her gün tekrarlanan eylemleri, hobileri, doğa kanunlarını ve genel gerçekleri ifade ederken kullanılır.",
  "formula": "• I / You / We / They + V1 (yalın fiil)\n• He / She / It + V1 + (-s / -es / -ies)\n• Olumsuz: do not (don't) / does not (doesn't) + V1\n• Soru: Do / Does + Özne + V1?",
  "forms": {
    "positive": "He drinks coffee every morning. (O her sabah kahve içer.)",
    "negative": "I do not eat meat. (Ben et yemem.)",
    "question": "Do you speak German? (Almanca konuşur musun?)"
  },
  "examples": [
    {
      "en": "The sun rises in the east.",
      "tr": "Güneş doğudan doğar."
    },
    {
      "en": "She lives in London.",
      "tr": "O Londra'da yaşar."
    },
    {
      "en": "We start work at nine.",
      "tr": "Biz işe saat dokuzda başlarız."
    }
  ],
  "mistake": {
    "wrong": "He doesn't likes fish.",
    "correct": "He doesn't like fish.",
    "note": "'Does' veya 'doesn't' yardımcı fiili kullanıldığında ana fiile '-s' takısı eklenmez, fiil yalın kalır."
  }
},
{
  "id": "a1-present-continuous",
  "title": "Present Continuous",
  "desc": "Şimdiki zaman; konuşma anında gerçekleşen eylemleri ve geçici süreçleri anlatmak için kullanılır.",
  "usage": "'Şu anda', 'bu sıralar' gerçekleşmekte olan olayları veya kesinleşmiş yakın gelecek planlarını anlatırken kullanılır.",
  "formula": "• Özne + am / is / are + Fiil(-ing)\n• Olumsuz: am not / isn't / aren't + Fiil(-ing)\n• Soru: Am / Is / Are + Özne + Fiil(-ing)?",
  "forms": {
    "positive": "She is reading a book right now. (O şu anda bir kitap okuyor.)",
    "negative": "They aren't sleeping at the moment. (Onlar şu anda uyumuyorlar.)",
    "question": "Are you listening to me? (Beni dinliyor musun?)"
  },
  "examples": [
    {
      "en": "It is raining outside.",
      "tr": "Dışarıda yağmur yağıyor."
    },
    {
      "en": "I am studying for my exam today.",
      "tr": "Bugün sınavıma çalışıyorum."
    },
    {
      "en": "What are you doing here?",
      "tr": "Burada ne yapıyorsun?"
    }
  ],
  "mistake": {
    "wrong": "I am wanting a coffee right now.",
    "correct": "I want a coffee right now.",
    "note": "Want, like, know, need gibi duygu ve durum fiilleri (stative verbs) genellikle '-ing' eki almaz."
  }
},
{
  "id": "a1-articles",
  "title": "a / an / the",
  "desc": "İngilizcedeki artikeller (belirteçler). 'a/an' belirsiz tekil isimlerle, 'the' ise bilinen ve belirli isimlerle kullanılır.",
  "usage": "Sayılabilen tekil bir nesneden ilk defa genel olarak bahsederken 'a/an'; hem konuşanın hem dinleyenin bildiği belirli bir nesneden bahsederken 'the' kullanılır.",
  "formula": "• Ünsüz sesle başlayan tekil isimler: a (a car, a university)\n• Ünlü sesle başlayan tekil isimler: an (an apple, an hour)\n• Belirli / daha önce anılmış isimler: the (the book, the sky)",
  "forms": {
    "positive": "I bought a book yesterday; the book was cheap. (Dün bir kitap aldım; kitap ucuzdu.)",
    "negative": "She doesn't have an umbrella. (Onun şemsiyesi yok.)",
    "question": "Can you open the door? (Kapıyı açabilir misin?)"
  },
  "examples": [
    {
      "en": "He is an engineer.",
      "tr": "O bir mühendis."
    },
    {
      "en": "We need a new table.",
      "tr": "Yeni bir masaya ihtiyacımız var."
    },
    {
      "en": "The sun is very hot today.",
      "tr": "Güneş bugün çok sıcak."
    }
  ],
  "mistake": {
    "wrong": "She is teacher.",
    "correct": "She is a teacher.",
    "note": "İngilizcede tekil meslek isimlerinin önüne mutlaka 'a' veya 'an' getirilmelidir."
  }
},
{
  "id": "a1-plural-nouns",
  "title": "Singular and plural nouns",
  "desc": "Tekil ve çoğul isimler. Çoğu isim çoğul yapılırken sonuna '-s', '-es' veya '-ies' takısı alır; bazı isimler ise düzensiz değişir.",
  "usage": "Birden fazla nesne, kişi veya kavramdan söz ederken isimler çoğul hâle getirilir.",
  "formula": "• Genel çoğul: isim + -s (book -> books)\n• -s, -sh, -ch, -x ile bitenler: isim + -es (bus -> buses, box -> boxes)\n• Ünsüz + y ile bitenler: -y düşer, -ies gelir (city -> cities)\n• Düzensiz çoğullar: child -> children, man -> men, person -> people",
  "forms": {
    "positive": "There are three children in the garden. (Bahçede üç çocuk var.)",
    "negative": "I don't have many boxes. (Çok fazla kutum yok.)",
    "question": "How many cities did you visit? (Kaç şehir ziyaret ettin?)"
  },
  "examples": [
    {
      "en": "Two buses arrived together.",
      "tr": "İki otobüs birlikte geldi."
    },
    {
      "en": "Many people attended the meeting.",
      "tr": "Toplantıya birçok insan katıldı."
    },
    {
      "en": "She bought four apples.",
      "tr": "Dört elma satın aldı."
    }
  ],
  "mistake": {
    "wrong": "There are three childrens.",
    "correct": "There are three children.",
    "note": "'Child' kelimesinin çoğulu zaten 'children'dır; sonuna fazladan '-s' eklenmez."
  }
},
{
  "id": "a1-there-is-are",
  "title": "There is / There are",
  "desc": "Bir yerde bir şeyin 'var olduğunu' ya da 'mevcut bulunduğunu' ifade etmek için kullanılan kalıptır.",
  "usage": "Mekânda yer alan tekil ya da çoğul varlıkları ilk kez tanıtırken veya varlığını belirtirken kullanılır.",
  "formula": "• Tekil / Sayılamayan: There is (There's) / There is not (isn't) / Is there ...?\n• Çoğul: There are / There are not (aren't) / Are there ...?",
  "forms": {
    "positive": "There is a pharmacy near here. (Buralarda yakın bir eczane var.)",
    "negative": "There aren't any chairs in the room. (Odada hiç sandalye yok.)",
    "question": "Is there any water in the bottle? (Şişede hiç su var mı?)"
  },
  "examples": [
    {
      "en": "There are five students in the class.",
      "tr": "Sınıfta beş öğrenci var."
    },
    {
      "en": "There is a problem with my computer.",
      "tr": "Bilgisayarımla ilgili bir sorun var."
    },
    {
      "en": "Are there good restaurants nearby?",
      "tr": "Yakınlarda iyi restoranlar var mı?"
    }
  ],
  "mistake": {
    "wrong": "There is two cars in front of the house.",
    "correct": "There are two cars in front of the house.",
    "note": "Bahsedilen nesne çoğul olduğunda 'There is' değil 'There are' kullanılmalıdır."
  }
},
{
  "id": "a1-can-cant",
  "title": "Can / can’t",
  "desc": "Yetenek, izin veya imkân bildiren temel modal yardımcı fiildir. '-ebilmek / -abilmek' anlamına gelir.",
  "usage": "Bir şeyi yapabilme becerimizi, bir durumun mümkün olup olmadığını ya da kibarca izin isterken kullanılır.",
  "formula": "• Olumlu: Özne + can + V1 (yalın fiil)\n• Olumsuz: Özne + cannot (can't) + V1\n• Soru: Can + Özne + V1?\n• (Özneye göre değişmez; he/she/it için de 'can' kullanılır, -s takısı almaz)",
  "forms": {
    "positive": "She can speak three languages. (O üç dil konuşabilir.)",
    "negative": "I can't swim in deep water. (Derin suda yüzemem.)",
    "question": "Can you help me for a minute? (Bana bir dakika yardım edebilir misin?)"
  },
  "examples": [
    {
      "en": "He can drive a car very well.",
      "tr": "O çok iyi araba sürebilir."
    },
    {
      "en": "We can meet tomorrow afternoon.",
      "tr": "Yarın öğleden sonra buluşabiliriz."
    },
    {
      "en": "Birds can fly high.",
      "tr": "Kuşlar yüksekten uçabilir."
    }
  ],
  "mistake": {
    "wrong": "He cans swim. / He can to swim.",
    "correct": "He can swim.",
    "note": "'Can' sonuna '-s' takısı almaz ve ardından gelen fiil 'to' almadan yalın kullanılır."
  }
},
{
  "id": "a1-prepositions",
  "title": "Basic prepositions: in, on, at",
  "desc": "Zaman ve yer (konum) bildiren en temel edatlardır (-de / -da / üzerinde / içinde).",
  "usage": "Saatler, günler, aylar, yıllar ile belirli bina, yüzey ve kapalı alan konumlarını belirtirken kullanılır.",
  "formula": "• Zaman:\n  - at: kesin saatler (at 5:00), gece (at night), hafta sonu (at the weekend)\n  - on: günler (on Monday), tam tarihler (on 15th July)\n  - in: aylar (in May), yıllar (in 2024), mevsimler (in summer), günün dilimleri (in the morning)\n• Yer:\n  - at: belirli nokta/kurum (at school, at home, at the bus stop)\n  - on: yüzeyler (on the table, on the wall, on the 1st floor)\n  - in: kapalı alanlar, şehir/ülkeler (in the room, in Istanbul)",
  "forms": {
    "positive": "The meeting starts at 9:00 on Monday. (Toplantı pazartesi günü saat 9'da başlıyor.)",
    "negative": "She wasn't at home in the evening. (Akşam evde değildi.)",
    "question": "Is your phone on the table? (Telefonun masanın üzerinde mi?)"
  },
  "examples": [
    {
      "en": "I was born in 2002.",
      "tr": "2002 yılında doğdum."
    },
    {
      "en": "He works at a hospital.",
      "tr": "O bir hastanede çalışıyor."
    },
    {
      "en": "Leave your keys on the desk.",
      "tr": "Anahtarlarını masanın üstüne bırak."
    }
  ],
  "mistake": {
    "wrong": "See you in Monday.",
    "correct": "See you on Monday.",
    "note": "Haftanın günleri için 'in' değil, daima 'on' edatı kullanılır."
  }
}
  ],
  "A2": [
{
  "id": "a2-past-simple",
  "title": "Past Simple",
  "desc": "Geçmişte belirli bir zamanda gerçekleşmiş ve tamamen tamamlanmış olayları anlatan temel geçmiş zamandır (-di'li geçmiş zaman).",
  "usage": "Dün, geçen hafta, iki ay önce gibi geçmiş zaman zarflarıyla bitmiş eylemleri aktarırken kullanılır.",
  "formula": "• Düzenli Fiiller: Fiil + -ed (walk -> walked, live -> lived)\n• Düzensiz Fiiller: V2 hâli (go -> went, see -> saw)\n• Olumsuz: did not (didn't) + V1 (yalın fiil)\n• Soru: Did + Özne + V1?",
  "forms": {
    "positive": "We visited our grandparents last weekend. (Geçen hafta sonu büyükanne ve büyükbabamızı ziyaret ettik.)",
    "negative": "I didn't see him yesterday. (Onu dün görmedim.)",
    "question": "Did you finish the report? (Raporu bitirdin mi?)"
  },
  "examples": [
    {
      "en": "She lived in Paris for two years.",
      "tr": "İki yıl Paris'te yaşadı."
    },
    {
      "en": "They bought a new car last month.",
      "tr": "Geçen ay yeni bir araba satın aldılar."
    },
    {
      "en": "What time did you wake up?",
      "tr": "Saat kaçta uyandın?"
    }
  ],
  "mistake": {
    "wrong": "I didn't went to school yesterday.",
    "correct": "I didn't go to school yesterday.",
    "note": "'Didn't' veya 'Did' kullanıldığında fiil ikinci hâlinde kalamaz; mutlaka yalın hâle (V1) döner."
  }
},
{
  "id": "a2-irregular-verbs",
  "title": "Irregular verbs",
  "desc": "Geçmiş zamanda sonuna standart '-ed' takısı almayan, kökten değişen veya biçimi sabit kalan fiillerdir.",
  "usage": "Geçmiş zaman (Past Simple - V2) ve bitmiş zamanlar / edilgen yapılarda (Past Participle - V3) kullanılır.",
  "formula": "• V1 (Yalın) -> V2 (Past Simple) -> V3 (Past Participle)\n• Örnek: go -> went -> gone | take -> took -> taken | put -> put -> put\n• Not: Olumsuz ve soru cümlelerinde V1 kullanılır (didn't take).",
  "forms": {
    "positive": "He broke his leg during the match. (Maç sırasında bacağını kırdı.)",
    "negative": "We didn't break any rules. (Hiçbir kuralı bozmadık.)",
    "question": "Have you seen my keys? (Anahtarlarımı gördün mü?)"
  },
  "examples": [
    {
      "en": "She wrote an inspiring article.",
      "tr": "İlham verici bir makale yazdı."
    },
    {
      "en": "They came to the conference early.",
      "tr": "Konferansa erken geldiler."
    },
    {
      "en": "I took the morning flight.",
      "tr": "Sabah uçuşuna bindim."
    }
  ],
  "mistake": {
    "wrong": "She buyed a new winter coat.",
    "correct": "She bought a new winter coat.",
    "note": "'Buy' düzensiz bir fiildir; geçmiş zaman formu 'buyed' değil, 'bought'tur."
  }
},
{
"id": "b1-pc",
"title": "Past Continuous",
"desc": "Geçmişte belirli bir zamanda gerçekleşmekte ve devam etmekte olan eylemleri anlatır (-yordu).",
"usage": "Geçmişte bir eylem sürerken araya başka bir eylemin girmesini (When / While) veya aynı anda süren iki eylemi aktarırken kullanılır.",
"formula": "• I / He / She / It + was + V-ing\n• You / We / They + were + V-ing\n• Olumsuz: wasn't / weren't + V-ing\n• Soru: Was / Were + Özne + V-ing?",
"forms": {
  "positive": "I was reading a book when the phone rang. (Telefon çaldığında kitap okuyordum.)",
  "negative": "They weren't watching TV at 8 PM yesterday. (Dün akşam saat 8'de televizyon izlemiyorlardı.)",
  "question": "What were you doing when the accident happened? (Kaza olduğunda ne yapıyordun?)"
},
"examples": [
  {
    "en": "While she was cooking, she burned her hand.",
    "tr": "Yemek pişirirken elini yaktı."
  },
  {
    "en": "It was snowing heavily when we woke up.",
    "tr": "Uyandığımızda yoğun bir şekilde kar yağıyordu."
  },
  {
    "en": "We were walking in the park all afternoon.",
    "tr": "Bütün öğleden sonra parkta yürüyorduk."
  }
],
"mistake": {
  "wrong": "While I walked in the street, I saw an old friend.",
  "correct": "While I was walking in the street, I saw an old friend.",
  "note": "'While' bağlacı devam eden süreci bildirdiği için ardından Past Continuous (was/were + -ing) tercih edilir."
}
  },
{
  "id": "a2-future",
  "title": "Future: will ve be going to",
  "desc": "Geleceğe yönelik tahmin, karar ve planları ifade etmek için kullanılan iki temel gelecek zaman yapısıdır.",
  "usage": "• be going to: Önceden kararlaştırılmış niyet/planlar ve mevcut kanıtlara dayanan tahminler için.\n• will: Konuşma anında verilen ani kararlar, sözler, teklifler ve kişisel tahminler için.",
  "formula": "• will: Özne + will / won't + V1 | Will + Özne + V1?\n• be going to: Özne + am/is/are going to + V1 | Am/Is/Are + Özne + going to + V1?",
  "forms": {
    "positive": "Look at those clouds; it is going to rain. (Şu bulutlara bak; yağmur yağacak.)",
    "negative": "Don't worry, I won't tell anyone. (Endişelenme, kimseye söylemeyeceğim.)",
    "question": "Are you going to join us tonight? (Bu gece bize katılacak mısın?)"
  },
  "examples": [
    {
      "en": "I will answer the phone.",
      "tr": "Telefona ben bakarım."
    },
    {
      "en": "We are going to buy tickets tomorrow.",
      "tr": "Yarın bilet satın alacağız."
    },
    {
      "en": "I think you will pass the exam.",
      "tr": "Bence sınavı geçeceksin."
    }
  ],
  "mistake": {
    "wrong": "I will visit my doctor tomorrow at 10:00. (Randevu önceden alınmışsa)",
    "correct": "I am going to visit my doctor tomorrow at 10:00.",
    "note": "Önceden planlanmış, randevusu alınmış eylemlerde 'will' yerine 'be going to' kullanılır."
  }
},
{
"id": "b1-conditionals-0-1",
"title": "Zero & First Conditionals (Koşul Cümleleri)",
"desc": "Şart ve sonuç ilişkisi bildiren temel koşul cümleleridir. Zero genel doğruları, First ise gelecekteki olası sonuçları anlatır.",
"usage": "• Zero Conditional: Doğa kanunları, bilimsel gerçekler ve değişmeyen rutinler.\n• First Conditional: Gelecekte gerçekleşmesi muhtemel durumlar, sözler ve uyarılar.",
"formula": "• Zero: If + Present Simple, ... Present Simple\n• First: If + Present Simple, ... will + V1\n• (If yerine 'when' veya 'unless' (if not) de gelebilir)",
"forms": {
  "positive": "If you heat ice, it melts. (Buzu ısıtırsan erir.)",
  "negative": "If it rains tomorrow, we won't go out. (Yarın yağmur yağarsa dışarı çıkmayacağız.)",
  "question": "What will you do if you miss the train? (Treni kaçırırsan ne yapacaksın?)"
},
"examples": [
  {
    "en": "If you study hard, you will pass the exam.",
    "tr": "Sıkı çalışırsan sınavı geçeceksin."
  },
  {
    "en": "If you freeze water, it turns to ice.",
    "tr": "Suyu dondurursan buza dönüşür."
  },
  {
    "en": "Unless you hurry, we will be late.",
    "tr": "Acele etmezsen geç kalacağız."
  }
],
"mistake": {
  "wrong": "If it will rain tomorrow, I will stay home.",
  "correct": "If it rains tomorrow, I will stay home.",
  "note": "'If' koşul cümleciğinin içine asla 'will' gelmez; koşul tarafında Present Simple kullanılır."
}
  },
{
  "id": "a2-comparatives",
  "title": "Comparatives and superlatives",
  "desc": "İki unsuru birbiriyle kıyaslamak (daha ...) veya bir varlığı grubun en üstü/altı olarak nitelemek (en ...) için kullanılan sıfat yapılarıdır.",
  "usage": "Nesnelerin, kişilerin veya durumların niteliklerini birbiriyle karşılaştırırken kullanılır.",
  "formula": "• Comparative (Daha ...):\n  - Kısa sıfatlar: sıfat + -er + than (faster than)\n  - Uzun sıfatlar: more + sıfat + than (more expensive than)\n• Superlative (En ...):\n  - Kısa sıfatlar: the + sıfat + -est (the fastest)\n  - Uzun sıfatlar: the most + sıfat (the most expensive)\n• Düzensizler: good -> better -> the best | bad -> worse -> the worst",
  "forms": {
    "positive": "This car is cheaper than that one. (Bu araba şundan daha ucuz.)",
    "negative": "This street is not as crowded as downtown. (Bu sokak şehir merkezi kadar kalabalık değil.)",
    "question": "Who is the tallest player in the team? (Takımdaki en uzun oyuncu kim?)"
  },
  "examples": [
    {
      "en": "Health is more important than money.",
      "tr": "Sağlık paradan daha önemlidir."
    },
    {
      "en": "That was the best day of my trip.",
      "tr": "O gezimin en iyi günüydü."
    },
    {
      "en": "My brother is older than me.",
      "tr": "Erkek kardeşim benden daha büyük."
    }
  ],
  "mistake": {
    "wrong": "This phone is more cheaper.",
    "correct": "This phone is cheaper.",
    "note": "Tek heceli sıfatlarda hem 'more' hem '-er' birlikte kullanılmaz; sadece '-er' eklenir."
  }
},
{
  "id": "a2-countable-uncountable",
  "title": "Countable / uncountable nouns",
  "desc": "Sayılabilen (tane tane sayılabilen ve çoğulu olan) ve sayılamayan (kütle, sıvı, soyut kavram olup çoğulu olmayan) isimlerdir.",
  "usage": "Miktar belirtirken, tekil/çoğul fiil uyumu yaparken ve doğru belirteçleri seçerken gereklidir.",
  "formula": "• Countable (Sayılabilen): a car, three cars, many books (çoğul -s takısı alır, tekilde a/an alır)\n• Uncountable (Sayılamayan): water, money, information, advice, milk (çoğul -s almaz, a/an almaz, fiili daima tekildir: Milk is cold.)",
  "forms": {
    "positive": "I need some information about the program. (Program hakkında biraz bilgiye ihtiyacım var.)",
    "negative": "There isn't much milk in the fridge. (Buzdolabında pek süt yok.)",
    "question": "How many cups did you wash? (Kaç tane fincan yıkadın?)"
  },
  "examples": [
    {
      "en": "She gave me valuable advice.",
      "tr": "Bana değerli bir tavsiye verdi."
    },
    {
      "en": "We ordered two cups of coffee.",
      "tr": "İki fincan kahve sipariş ettik."
    },
    {
      "en": "Time passes very quickly.",
      "tr": "Zaman çok hızlı geçiyor."
    }
  ],
  "mistake": {
    "wrong": "She gave me good advices.",
    "correct": "She gave me good advice. (veya a piece of advice)",
    "note": "'Advice' sayılamaz bir isimdir; çoğul yapılamaz ve sonuna '-s' takısı alamaz."
  }
},
{
  "id": "a2-some-any-much-many",
  "title": "Some / any / much / many",
  "desc": "İsimlerin miktarını veya sayısını belirtmek için kullanılan miktar belirteçleridir (birkaç, biraz, hiç, çok).",
  "usage": "• some: Olumlu cümlelerde ve kibar ikram/rica sorularında.\n• any: Olumsuz cümlelerde ve genel bilgi sorularında.\n• many: Sayılabilen çoğul isimlerle (çoğunlukla soru ve olumsuzda).\n• much: Sayılamayan isimlerle (çoğunlukla soru ve olumsuzda).",
  "formula": "• some + çoğul / sayılamayan (some friends, some tea)\n• any + çoğul / sayılamayan (any friends, any tea)\n• many + çoğul isim (many chairs)\n• much + sayılamayan isim (much time)\n• a lot of: Hem sayılabilen hem sayılamayanla olumluda kullanılır.",
  "forms": {
    "positive": "We have some questions for the teacher. (Öğretmene birkaç sorumuz var.)",
    "negative": "I don't have any money with me. (Yanımda hiç para yok.)",
    "question": "How much does this laptop cost? (Bu dizüstü bilgisayar ne kadar?)"
  },
  "examples": [
    {
      "en": "Would you like some coffee?",
      "tr": "Biraz kahve ister misiniz?"
    },
    {
      "en": "There aren't many cars on the road.",
      "tr": "Yolda fazla araba yok."
    },
    {
      "en": "We didn't spend much time there.",
      "tr": "Orada fazla vakit harcamadık."
    }
  ],
  "mistake": {
    "wrong": "I don't have some brothers.",
    "correct": "I don't have any brothers.",
    "note": "Olumsuz cümlelerde 'hiç' anlamında 'some' değil 'any' kullanılır."
  }
},
{
  "id": "a2-should-must-have-to",
  "title": "Should / must / have to",
  "desc": "Tavsiye, gereklilik ve zorunluluk bildiren temel modal yapılardır.",
  "usage": "• should: Tavsiye ve öneri verirken ('-meli / -malı', iyi olur).\n• must: Konuşmacının içinden gelen güçlü kişisel zorunluluklar için.\n• have to: Dış koşullar, yasalar ve kurallardan kaynaklanan nesnel zorunluluklar için.\n• don't have to: Zorunda değilsin (serbestlik) | mustn't: Yasak (yapmamalısın).",
  "formula": "• Özne + should / shouldn't + V1 (yalın)\n• Özne + must / mustn't + V1 (yalın)\n• Özne + have to / has to + V1 (Olumsuz: don't have to / doesn't have to + V1)",
  "forms": {
    "positive": "You look tired; you should see a doctor. (Yorgun görünüyorsun; bir doktora görünmelisin.)",
    "negative": "You don't have to wake up early on Sundays. (Pazar günleri erken uyanmak zorunda değilsin.)",
    "question": "Do we have to wear a suit? (Takım elbise giymek zorunda mıyız?)"
  },
  "examples": [
    {
      "en": "You mustn't smoke inside the hospital.",
      "tr": "Hastane içinde sigara içmemelisin / içmek yasaktır."
    },
    {
      "en": "I have to finish this project today.",
      "tr": "Bu projeyi bugün bitirmek zorundayım."
    },
    {
      "en": "You should drink plenty of water.",
      "tr": "Bol su içmelisin."
    }
  ],
  "mistake": {
    "wrong": "You don't have to park here, it is forbidden.",
    "correct": "You mustn't park here, it is forbidden.",
    "note": "Yasak olan durumlar için 'don't have to' değil, 'mustn't' kullanılır. 'Don't have to' sadece mecburiyet olmadığını belirtir."
  }
},
{
  "id": "a2-present-perfect-intro",
  "title": "Present Perfect’e giriş",
  "desc": "Geçmişte gerçekleşmiş ancak kesin zamanı belirtilmemiş ya da etkisi şu ana yansıyan deneyim ve eylemleri aktaran zamandır.",
  "usage": "Hayat deneyimlerinden (ever/never), henüz tamamlanmış olaylardan (just/already/yet) ve sonucu şimdiyi etkileyen durumlardan söz ederken kullanılır.",
  "formula": "• I / You / We / They + have + V3 (Past Participle)\n• He / She / It + has + V3 (Past Participle)\n• Olumsuz: haven't / hasn't + V3\n• Soru: Have / Has + Özne + V3?",
  "forms": {
    "positive": "I have lost my passport; I can't board. (Pasaportumu kaybettim; uçağa binemiyorum.)",
    "negative": "She hasn't finished her project yet. (Projesini henüz bitirmedi.)",
    "question": "Have you ever visited Rome? (Hiç Roma'yı ziyaret ettin mi?)"
  },
  "examples": [
    {
      "en": "We have already seen that documentary.",
      "tr": "O belgeseli zaten izledik."
    },
    {
      "en": "He has just arrived at the office.",
      "tr": "Ofise henüz yeni vardı."
    },
    {
      "en": "Have you heard the good news?",
      "tr": "İyi haberi duydun mu?"
    }
  ],
  "mistake": {
    "wrong": "I have visited London last summer.",
    "correct": "I visited London last summer.",
    "note": "Cümlede 'yesterday, last summer, two years ago' gibi net bir geçmiş zaman ifadesi varsa Present Perfect değil, Past Simple kullanılır."
  }
}
  ],
  "B1": [
{
"id": "b1-ppc",
"title": "Present Perfect Continuous",
"desc": "Geçmişte başlayıp konuşma anına kadar kesintisiz devam eden veya henüz bitmiş olup etkisi/sonucu gözle görülür şekilde süren eylemleri vurgular.",
"usage": "Eylemin ne kadar süredir devam ettiğini (how long, for, since) ve az önce sonlanıp fiziksel izi kalan durumları anlatırken kullanılır.",
"formula": "• I / You / We / They + have been + V-ing\n• He / She / It + has been + V-ing\n• Olumsuz: haven't / hasn't been + V-ing\n• Soru: Have / Has + Özne + been + V-ing?",
"forms": {
  "positive": "I have been working here for three years. (Üç yıldır burada çalışıyorum.)",
  "negative": "She hasn't been sleeping well lately. (Son zamanlarda iyi uyuyamıyor.)",
  "question": "How long have you been waiting? (Ne kadar süredir bekliyorsun?)"
},
"examples": [
  {
    "en": "It has been raining since early morning.",
    "tr": "Sabahın erken saatlerinden beri yağmur yağıyor."
  },
  {
    "en": "His hands are dirty because he has been fixing the car.",
    "tr": "Elleri kirli çünkü arabayı tamir etmekteydi."
  },
  {
    "en": "We have been learning English for six months.",
    "tr": "Altı aydır İngilizce öğrenmekteyiz."
  }
],
"mistake": {
  "wrong": "I am working here since 2020.",
  "correct": "I have been working here since 2020.",
  "note": "'Since / for' ile geçmişten bugüne gelen süreçlerde şimdiki zaman değil, Present Perfect Continuous kullanılır."
}
  },
{
"id": "b1-modals-deduction",
"title": "Modals of Deduction (might, could, must, can't)",
"desc": "Şimdiki zamana veya genel duruma dair eldeki kanıtlara dayanarak mantıksal tahmin ve güçlü çıkarım yapma kipleridir.",
"usage": "• must: %95 eminlik (kesinlikle öyledir)\n• can't: %95 imkânsızlık (kesinlikle öyle olamaz)\n• might / could: %50 ihtimal (belki öyledir)",
"formula": "• Kesin çıkarım (+): Özne + must + V1 (yalın)\n• İmkânsız çıkarım (-): Özne + can't + V1 (yalın)\n• İhtimal: Özne + might / could + V1",
"forms": {
  "positive": "The lights are on; they must be home. (Işıklar yanıyor; evde olmalılar.)",
  "negative": "He is in hospital; he can't be at work. (O hastanede; işte olamaz.)",
  "question": "Where could my car keys be? (Araba anahtarlarım nerede olabilir?)"
},
"examples": [
  {
    "en": "She works 12 hours a day; she must be exhausted.",
    "tr": "Günde 12 saat çalışıyor; çok yorgun olmalı."
  },
  {
    "en": "That can't be John; he is currently in Germany.",
    "tr": "O John olamaz; o şu an Almanya'da."
  },
  {
    "en": "Take an umbrella; it might rain later.",
    "tr": "Yanına şemsiye al; daha sonra yağmur yağabilir."
  }
],
"mistake": {
  "wrong": "It mustn't be true, he is lying.",
  "correct": "It can't be true, he is lying.",
  "note": "'Öyle olamaz, imkânsız' çıkarımında 'mustn't' kullanılmaz; daima 'can't' kullanılır. 'Mustn't' sadece yasak bildirir."
}
  },
{
"id": "b1-passive-intro",
"title": "Passive Voice (Temel Edilgen Yapı)",
"desc": "Eylemi yapan kişinin değil, eylemden etkilenen nesnenin veya eylemin sonucunun ön planda olduğu cümle yapısıdır.",
"usage": "İşi yapan bilinmediğinde, önemsiz olduğunda veya nesneye vurgu yapılmak istendiğinde kullanılır.",
"formula": "• Geniş Zaman Edilgen: am / is / are + V3 (Past Participle)\n• Geçmiş Zaman Edilgen: was / were + V3\n• Yapanı belirtmek için cümlenin sonuna '+ by ...' eklenir.",
"forms": {
  "positive": "The room is cleaned every day. (Oda her gün temizlenir.)",
  "negative": "This bridge was not built in 1950. (Bu köprü 1950 yılında inşa edilmedi.)",
  "question": "Was the package delivered on time? (Paket zamanında teslim edildi mi?)"
},
"examples": [
  {
    "en": "Millions of emails are sent every minute.",
    "tr": "Her dakika milyonlarca e-posta gönderilir."
  },
  {
    "en": "Romeo and Juliet was written by Shakespeare.",
    "tr": "Romeo ve Juliet Shakespeare tarafından yazılmıştır."
  },
  {
    "en": "English is spoken all over the world.",
    "tr": "İngilizce tüm dünyada konuşulur."
  }
],
"mistake": {
  "wrong": "The car stolen yesterday night.",
  "correct": "The car was stolen yesterday night.",
  "note": "Edilgen çatıda 'to be' yardımcı fiili (was/were) asla atlanamaz; sadece V3 tek başına edilgen yapmaz."
}
  },
{
"id": "b1-relative-clauses",
"title": "Relative Clauses (who, which, that)",
"desc": "İki cümleyi birbirine bağlayarak bir insanı, nesneyi veya kavramı niteleyen sıfat yan cümlecikleridir (-en, -an, -dığı).",
"usage": "Bahsedilen kişinin veya nesnenin hangisi olduğunu netleştirmek ve ekstra detay vermek için kullanılır.",
"formula": "• İnsanlar için: who / that\n• Cansız nesne ve hayvanlar için: which / that\n• Sahiplik / Aidiyet için: whose\n• Yerler için: where",
"forms": {
  "positive": "The woman who lives next door is a doctor. (Yan komşumuz olan kadın bir doktordur.)",
  "negative": "I don't like movies which have violent scenes. (Şiddet sahneleri olan filmleri sevmem.)",
  "question": "Do you know the boy that won the race? (Yarışı kazanan çocuğu tanıyor musun?)"
},
"examples": [
  {
    "en": "This is the laptop which I bought yesterday.",
    "tr": "Bu dün satın aldığım dizüstü bilgisayardır."
  },
  {
    "en": "A pilot is a person who flies an airplane.",
    "tr": "Pilot uçak uçuran kişidir."
  },
  {
    "en": "That is the museum where we saw ancient statues.",
    "tr": "O antik heykelleri gördüğümüz müzedir."
  }
],
"mistake": {
  "wrong": "The teacher which helped me was very kind.",
  "correct": "The teacher who helped me was very kind.",
  "note": "İnsanları nitelerken 'which' değil; 'who' veya 'that' ilgi zamiri kullanılmalıdır."
}
  },
{
"id": "b1-used-to-would",
"title": "Used to / Would (Geçmiş Alışkanlıklar)",
"desc": "Geçmişte düzenli olarak yapılan fakat artık terk edilmiş olan eski alışkanlık ve durumları ifade eder (-erdi / -ardı).",
"usage": "• used to: Hem geçmiş eylemlerle (action) hem de durum fiilleriyle (live, be, have) kullanılır.\n• would: Sadece tekrarlanan eylemlerle kullanılır; durum fiilleriyle KULLANILMAZ.",
"formula": "• Olumlu: Özne + used to + V1 / Özne + would + V1\n• Olumsuz: didn't use to + V1\n• Soru: Did + Özne + use to + V1?",
"forms": {
  "positive": "I used to play basketball when I was a teenager. (Gençken basketbol oynardım.)",
  "negative": "She didn't use to like vegetables as a child. (Çocukken sebze sevmezdi.)",
  "question": "Did you use to live in a village? (Eskiden bir köyde mi yaşardın?)"
},
"examples": [
  {
    "en": "We used to live in a house with a large garden.",
    "tr": "Eskiden büyük bahçeli bir evde yaşardık."
  },
  {
    "en": "Every summer, my grandfather would take us fishing.",
    "tr": "Her yaz büyükbabam bizi balık tutmaya götürürdü."
  },
  {
    "en": "I didn't use to drink coffee, but now I love it.",
    "tr": "Eskiden kahve içmezdim ama şimdi çok seviyorum."
  }
],
"mistake": {
  "wrong": "I would live in London when I was ten.",
  "correct": "I used to live in London when I was ten.",
  "note": "'Live' bir durum fiilidir (stative verb); geçmiş durumları anlatırken 'would' kullanılamaz, 'used to' kullanılmalıdır."
}
  },
{
  "id": "b2-conditionals-2-3",
  "title": "Second & Third Conditionals (Hayali ve Geçmiş Koşullar)",
  "desc": "Gerçek dışı (hayali) şimdiki durumları (Type 2) ve geçmişte yaşanıp bitmiş, artık değiştirilemeyecek durumların pişmanlık/kritiğini (Type 3) anlatan koşul yapılarıdır.",
  "usage": "• Second Conditional (Type 2): Şu an gerçek olmayan, hayali varsayımlar ve tavsiyeler (If I were you...).\n• Third Conditional (Type 3): Geçmişte gerçekleşmemiş olayların hayali geçmiş sonuçları (eleştiri, pişmanlık).",
  "formula": "• Type 2 (Şimdi Hayali): If + Past Simple (V2 / were), ... would / could + V1\n• Type 3 (Geçmiş Pişmanlık): If + Past Perfect (had + V3), ... would / could have + V3",
  "forms": {
    "positive": "If I had more free time, I would learn Spanish. (Daha çok boş vaktim olsaydı İspanyolca öğrenirdim.)",
    "negative": "If she had studied harder, she wouldn't have failed the exam. (Daha sıkı çalışsaydı sınavdan kalmazdı.)",
    "question": "What would you do if you won the lottery? (Piyangoyu kazansaydın ne yapardın?)"
  },
  "examples": [
    {
      "en": "If I were you, I would accept that job offer immediately.",
      "tr": "Senin yerinde olsaydım o iş teklifini hemen kabul ederdim."
    },
    {
      "en": "If we had left home earlier, we would have caught the flight.",
      "tr": "Evden daha erken çıksaydık uçağa yetişirdik."
    },
    {
      "en": "She could have bought the car if she had saved enough money.",
      "tr": "Yeterince para biriktirseydi o arabayı satın alabilirdi."
    }
  ],
  "mistake": {
    "wrong": "If I would have known the truth, I would tell you.",
    "correct": "If I had known the truth, I would have told you.",
    "note": "'If' bağlı cümleciğinin içinde asla 'would' veya 'would have' kullanılmaz; geçmiş koşulda 'had + V3' kullanılır."
  }
}
  ],
  "B2": [
{
  "id": "b2-mixed-conditionals",
  "title": "Mixed Conditionals (Karma Koşul Cümleleri)",
  "desc": "Koşulun geçmişte, sonucun ise şu anda (veya koşulun genel/şimdi, sonucun geçmişte) olduğu hibrit koşul cümleleridir.",
  "usage": "• Geçmiş Koşul → Şimdiki Sonuç: Geçmişte yapılan/yapılmayan bir eylemin bugünkü devam eden etkisini vurgularken (now, today, currently).\n• Genel Koşul → Geçmiş Sonuç: Kişinin kalıcı bir özelliğinin geçmişteki bir olayı nasıl etkilediğini anlatırken.",
  "formula": "• Yaygın Kalıp (Type 3 + Type 2): If + Past Perfect (had + V3), ... would + V1 (now / today)\n• Ters Kalıp (Type 2 + Type 3): If + Past Simple (V2), ... would have + V3 (yesterday)",
  "forms": {
    "positive": "If I had taken that job, I would be a manager now. (O işi kabul etseydim şu an müdür olurdum.)",
    "negative": "If he hadn't wasted his fortune, he wouldn't be broke today. (Servetini harcamasaydı bugün beş parasız olmazdı.)",
    "question": "Would you be happier now if you had chosen another career? (Başka bir kariyer seçseydin şu an daha mutlu olur muydun?)"
  },
  "examples": [
    {
      "en": "If she had listened to my advice, she wouldn't be in trouble right now.",
      "tr": "Tavsiyemi dinlemiş olsaydı şu anda başı dertte olmazdı."
    },
    {
      "en": "If I weren't afraid of heights, I would have joined the parachute jump yesterday.",
      "tr": "Yükseklik korkum olmasaydı (genel) dün paraşüt atlayışına katılırdım."
    },
    {
      "en": "We wouldn't be lost now if we had checked the map before leaving.",
      "tr": "Çıkmadan önce haritaya baksaydık şu an kaybolmuş olmazdık."
    }
  ],
  "mistake": {
    "wrong": "If you had slept early last night, you wouldn't have been tired right now.",
    "correct": "If you had slept early last night, you wouldn't be tired right now.",
    "note": "Sonuç cümlesinde 'right now / today' gibi şimdiki zaman sinyali varsa 'would have V3' değil, 'would + V1' kullanılır."
  }
},
{
  "id": "b2-advanced-passives",
  "title": "Advanced Passives & Causatives (have / get something done)",
  "desc": "Bir işi bizzat yapmak yerine bir başkasına/uzmana yaptırma (Causative) ve akademik metinlerdeki kişisel olmayan (Impersonal Passive) edilgen yapılardır.",
  "usage": "• Causative (Ettirgen): Kuaför, tamirci, doktor gibi profesyonellere bir hizmet yaptırıldığında.\n• Impersonal Passive: 'It is said that... / He is believed to...' gibi akademik ve haber dili aktarımlarında.",
  "formula": "• Hizmet Yaptırma: have / get + Nesne (Something) + V3 (Past Participle)\n• Kişiyi İkna Etme: get + Kişi + TO V1 | have + Kişi + V1 (yalın)\n• Akademik Aktarım: It is claimed that... / Özne + is said to + V1 (veya to have V3)",
  "forms": {
    "positive": "I had my car serviced yesterday. (Dün arabamın bakımını yaptırdım.)",
    "negative": "We didn't have the roof repaired last winter. (Geçen kış çatıyı tamir ettirmedik.)",
    "question": "Where do you usually get your hair cut? (Saçını genellikle nerede kestirirsin?)"
  },
  "examples": [
    {
      "en": "She is having her eyes tested at the clinic right now.",
      "tr": "Şu anda klinikte gözlerini muayene ettiriyor."
    },
    {
      "en": "I finally got the technician to fix the wireless router.",
      "tr": "Sonunda teknisyene kablosuz modemi tamir ettirdim."
    },
    {
      "en": "The ancient manuscript is believed to have been written in the 12th century.",
      "tr": "Antik el yazmasının 12. yüzyılda yazıldığına inanılıyor."
    }
  ],
  "mistake": {
    "wrong": "I had the mechanic to repair my brakes.",
    "correct": "I had the mechanic repair my brakes. (veya I got the mechanic to repair...)",
    "note": "'Have someone DO something' kalıbında fiil yalın (V1) gelir; 'to' sadece 'get someone TO DO something' ile kullanılır."
  }
},
{
  "id": "b2-reported-speech",
  "title": "Reported Speech (Dolaylı Anlatım ve Zaman Kayması)",
  "desc": "Bir başkasının söylediği sözü, soruyu veya emri kendi cümlemizle dolaylı olarak aktarma yapısıdır.",
  "usage": "Aktarma fiili geçmiş zamanda (said, told, asked) olduğunda, içerideki cümlenin zamanı bir derece geçmişe kayar (backshift) ve zaman/yer zarfları dönüşür.",
  "formula": "• Zaman Kayması: Present → Past | Past / Present Perfect → Past Perfect (had V3) | will → would | can → could\n• Soru Aktarımı: asked + if / whether (veya Wh-) + Özne + Yüklem (Düz cümle sırası!)\n• Emir / Rica: told / asked + Kişi + (not) to V1",
  "forms": {
    "positive": "He said (that) he was working on a new project. (Yeni bir proje üzerinde çalıştığını söyledi.)",
    "negative": "The doctor told me not to skip breakfast. (Doktor bana kahvaltıyı atlamamamı söyledi.)",
    "question": "She asked me where I had parked the car. (Arabayı nereye park ettiğimi sordu.)"
  },
  "examples": [
    {
      "en": "Sarah told us that she had already submitted the report the previous day.",
      "tr": "Sarah bize raporu bir önceki gün çoktan teslim ettiğini söyledi."
    },
    {
      "en": "The interviewer asked whether I could speak another foreign language.",
      "tr": "Mülakatçı başka bir yabancı dil konuşup konuşamadığımı sordu."
    },
    {
      "en": "He promised that he would call me as soon as he arrived.",
      "tr": "Varır varmaz beni arayacağına söz verdi."
    }
  ],
  "mistake": {
    "wrong": "She asked me where was the nearest bank.",
    "correct": "She asked me where the nearest bank was.",
    "note": "Dolaylı sorularda (Reported Questions) soru kelimesinden sonra soru devrikliği (was the bank) yapılmaz; düz cümle dizilimi (Özne + Yüklem) kullanılır."
  }
},
{
  "id": "b2-wishes-regrets",
  "title": "Wishes and Regrets (I wish / If only / Would rather)",
  "desc": "Şimdiki zamana dair hoşnutsuzlukları, geçmişe dair pişmanlıkları ve bir başkasının davranışından duyulan rahatsızlığı anlatan yapılardır.",
  "usage": "• Şimdiki Dilek: Şu an gerçekte öyle olmayan bir durumun farklı olmasını dilemek.\n• Geçmiş Pişmanlık: Geçmişte yapılan/yapılmayan bir şey için 'keşke' demek.\n• Şikâyet / İstek: Karşı tarafın sinir bozucu bir alışkanlığını değiştirmesini istemek.",
  "formula": "• Şimdiki Dilek: I wish / If only + Past Simple (V2 / were)\n• Geçmiş Pişmanlık: I wish / If only + Past Perfect (had + V3)\n• Yakınma / Değişim İsteği: I wish + Özne (you/he/it) + would + V1",
  "forms": {
    "positive": "I wish I spoke fluent Italian. (Keşke akıcı İtalyanca konuşabilsem - şu an konuşamıyorum.)",
    "negative": "If only I hadn't eaten so much late at night! (Keşke gece geç saatte o kadar çok yemeseydim!)",
    "question": "Don't you wish you had started learning English earlier? (Keşke İngilizce öğrenmeye daha erken başlasaydım demiyor musun?)"
  },
  "examples": [
    {
      "en": "I wish I knew the answer to this complex equation.",
      "tr": "Keşke bu karmaşık denklemin cevabını bilseydim."
    },
    {
      "en": "If only we had booked our train tickets in advance!",
      "tr": "Keşke tren biletlerimizi önceden ayırtmış olsaydık!"
    },
    {
      "en": "I wish you would stop interrupting me while I am speaking.",
      "tr": "Keşke ben konuşurken sözümü kesmeyi bıraksan."
    }
  ],
  "mistake": {
    "wrong": "I wish I would have more time today.",
    "correct": "I wish I had more time today.",
    "note": "Kişinin kendisi (I / we) için 'I wish I would...' kullanılmaz; şimdiki dileklerde doğrudan Past Simple (I wish I had) kullanılır."
  }
},
{
  "id": "c1-past-modals",
  "title": "Advanced Modal Deductions & Regrets in the Past (Modal + have V3)",
  "desc": "Geçmişte yaşanmış olaylara dair eldeki kanıtlardan geriye dönük çıkarım yapma, eleştiri getirme veya gereksiz yapılmış eylemleri ifade etme kipleridir.",
  "usage": "• must have V3: Geçmişe dair %95 güçlü çıkarım (kesin öyle olmuştur).\n• can't / couldn't have V3: Geçmişe dair %95 imkânsızlık (öyle olmuş olamaz).\n• should have V3: Yapılması gerekirdi ama yapılmadı (pişmanlık/eleştiri).\n• needn't have V3: Yapılmasına gerek yoktu ama boşuna yapıldı.",
  "formula": "• Kesin Çıkarım: must have + V3 | İmkânsız: can't / couldn't have + V3\n• İhtimal: might / may / could have + V3\n• Eleştiri / Pişmanlık: should (not) have + V3 | ought to have + V3",
  "forms": {
    "positive": "The streets are wet; it must have rained heavily last night. (Sokaklar ıslak; dün gece şiddetli yağmur yağmış olmalı.)",
    "negative": "He can't have stolen the documents; he was abroad all week. (Belgeleri o çalmış olamaz; tüm hafta yurt dışındaydı.)",
    "question": "Could she have forgotten about our scheduled meeting? (Planlanmış toplantımızı unutmuş olabilir mi?)"
  },
  "examples": [
    {
      "en": "You should have backed up your files before updating the operating system.",
      "tr": "İşletim sistemini güncellemeden önce dosyalarını yedeklemeliydin (ama yedeklemedin)."
    },
    {
      "en": "We needn't have hurried to the airport; the flight was delayed by three hours.",
      "tr": "Havalimanına boşuna acele etmişiz; uçuş üç saat rötar yaptı."
    },
    {
      "en": "The ancient civilization might have collapsed due to prolonged drought.",
      "tr": "Antik uygarlık uzun süreli kuraklık nedeniyle çökmüş olabilir."
    }
  ],
  "mistake": {
    "wrong": "He mustn't have seen the warning sign yesterday.",
    "correct": "He can't (veya couldn't) have seen the warning sign yesterday.",
    "note": "Geçmişe dair olumsuz çıkarımda ('görmüş olamaz') asla 'mustn't have V3' kullanılmaz; daima 'can't have V3' veya 'couldn't have V3' kullanılır."
  }
},
{
  "id": "b2-gerunds-infinitives",
  "title": "Gerunds & Infinitives (İleri Kullanım ve Anlam Değiştiren Fiiller)",
  "desc": "Fiillerin isimleştirilerek '-ing' (Gerund) veya 'to + V1' (Infinitive) alması ve bazı fiillerin her iki yapıda farklı anlama gelmesidir.",
  "usage": "• Edatlardan (in, of, at, about, without, look forward to) sonra daima V-ing gelir.\n• Sıfatlardan (happy to, easy to, likely to) ve amaç bildiren ifadelerden sonra to + V1 gelir.\n• remember, forget, stop, regret, try fiilleri iki yapıda farklı anlam taşır.",
  "formula": "• remember / forget + V-ing: Geçmişte yapılan bir anıyı hatırlamak/unutmak\n• remember / forget + to V1: Yapılması gereken bir görevi hatırlamak/unutmak\n• stop + V-ing: Bir alışkanlığı tamamen bırakmak | stop + to V1: Başka bir şey yapmak için durmak",
  "forms": {
    "positive": "I clearly remember locking the front door. (Ön kapıyı kilitlediğimi net hatırlıyorum.)",
    "negative": "She regretted not applying for the scholarship. (Bursa başvurmadığına pişman oldu.)",
    "question": "Did you remember to send the contract to the client? (Müşteriye sözleşmeyi göndermeyi hatırladın mı?)"
  },
  "examples": [
    {
      "en": "We look forward to hearing from you regarding the proposal.",
      "tr": "Teklifle ilgili sizden haber almayı dört gözle bekliyoruz."
    },
    {
      "en": "He stopped smoking three years ago for his health.",
      "tr": "Sağlığı için üç yıl önce sigara içmeyi bıraktı."
    },
    {
      "en": "On the way home, we stopped to buy some fresh bread.",
      "tr": "Eve giderken biraz taze ekmek almak için durduk."
    }
  ],
  "mistake": {
    "wrong": "I am looking forward to meet you at the conference.",
    "correct": "I am looking forward to meeting you at the conference.",
    "note": "'Look forward to', 'be used to', 'object to' kalıplarındaki 'to' bir edattır (preposition); bu yüzden ardından yalın fiil değil V-ing gelir."
  }
}
  ],
  "C1": [
{
  "id": "c1-inversion",
  "title": "Inversion (Negatif Zarf Başlangıçlı Devrik Cümleler)",
  "desc": "Akademik ve edebi metinlerde vurguyu güçlendirmek amacıyla, olumsuz veya kısıtlayıcı zarfların cümle başına çekilip cümlenin soru formuna (Yardımcı Fiil + Özne) sokulmasıdır.",
  "usage": "Never, Seldom, Rarely, Little, Not only... but also, Hardly... when, No sooner... than, Only after, Under no circumstances gibi ifadeler cümle başına geldiğinde zorunlu olarak devrik yapı uygulanır.",
  "formula": "• Olumsuz Zarf + Yardımcı Fiil (do/does/did / have/had / can/should) + Özne + Ana Fiil\n• Hardly / Scarcely + had + Özne + V3 ... when + V2\n• No sooner + had + Özne + V3 ... than + V2",
  "forms": {
    "positive": "Never have I witnessed such a remarkable scientific breakthrough. (Böylesine olağanüstü bir bilimsel atılıma hiç şahit olmadım.)",
    "negative": "Under no circumstances should passengers unfasten their seatbelts. (Yolcular hiçbir koşulda emniyet kemerlerini çözmemelidir.)",
    "question": "Not only did the research confirm the hypothesis, but it also revealed new data. (Araştırma hipotezi doğrulamakla kalmadı, yeni veriler de ortaya koydu.)"
  },
  "examples": [
    {
      "en": "Seldom does a single policy resolve such a multifaceted economic crisis.",
      "tr": "Tek bir politika böylesine çok yönlü bir ekonomik krizi nadiren çözer."
    },
    {
      "en": "No sooner had the treaty been signed than tensions began to subside.",
      "tr": "Antlaşma imzalanır imzalanmaz gerilimler yatışmaya başladı."
    },
    {
      "en": "Little did the explorers realize what hazards awaited them ahead.",
      "tr": "Kaşifler ileride onları ne gibi tehlikelerin beklediğinin neredeyse hiç farkında değillerdi."
    }
  ],
  "mistake": {
    "wrong": "Not only she passed the exam, but she also got the highest score.",
    "correct": "Not only did she pass the exam, but she also got the highest score.",
    "note": "'Not only' cümle başına geldiğinde ilk cümlecik mutlaka soru sırasına (did she pass) girer; ikinci cümlecik ise düz kalır."
  }
},
{
  "id": "c1-cleft-sentences",
  "title": "Cleft Sentences (It-Cleft & What-Cleft Vurgu Cümleleri)",
  "desc": "Cümledeki belirli bir ögeyi (özne, nesne, zaman veya neden) spot ışığı altına alıp vurgulamak için cümlenin iki parçaya bölünmesidir.",
  "usage": "Essay ve akademik tartışmalarda yanlış bir varsayımı düzeltirken veya asıl önemli noktaya dikkat çekerken kullanılır.",
  "formula": "• It-Cleft: It + is / was + [Vurgulanan Öge] + that / who + [Geri Kalan Cümle]\n• Wh-Cleft (Pseudo-Cleft): What + Özne + Fiil + is / was + (to) V1 / İsim Cümleciği\n• All (that) + Özne + Fiil + is / was ...",
  "forms": {
    "positive": "It was the lack of funding that delayed the clinical trials. (Klinik deneyleri geciktiren şey finansman eksikliğiydi.)",
    "negative": "It wasn't the software that failed, but the power supply. (Arızalanan şey yazılım değil, güç kaynağıydı.)",
    "question": "What we urgently need is a comprehensive regulatory framework. (Acilen ihtiyaç duyduğumuz şey kapsamlı bir düzenleyici çerçevedir.)"
  },
  "examples": [
    {
      "en": "What distinguishes great leaders is their capacity for empathy under pressure.",
      "tr": "Büyük liderleri farklı kılan şey, baskı altındayken empati kurabilme kapasiteleridir."
    },
    {
      "en": "It was not until the late 20th century that neuroplasticity gained widespread acceptance.",
      "tr": "Nöroplastisitenin yaygın kabul görmesi ancak 20. yüzyılın sonlarında gerçekleşti."
    },
    {
      "en": "All the committee asked for was transparent empirical evidence.",
      "tr": "Komitenin istediği tek şey şeffaf ampirik kanıtlardı."
    }
  ],
  "mistake": {
    "wrong": "What we need are more time and patience.",
    "correct": "What we need is more time and patience.",
    "note": "'What + özne + fiil' ile başlayan vurgu cümlecikleri tekil bir kavram sayıldığı için ardından genellikle tekil yardımcı fiil (is/was) alır."
  }
},
{
  "id": "c1-subjunctive",
  "title": "Subjunctive Mood (Resmi Dilek ve Zorunluluk Kipi)",
  "desc": "Öneri, talep, ısrar ve hayati önem bildiren akademik fiil ve sıfatlardan sonra 'that' yan cümleciğindeki fiilin tüm öznelerle çekimsiz (yalın V1 veya 'be') kullanılmasıdır.",
  "usage": "suggest, recommend, insist, demand, urge, propose fiilleri ile essential, vital, imperative, crucial sıfatlarından sonra gelen 'that' cümleciklerinde kullanılır.",
  "formula": "• Fiil Kalıbı: suggest / insist / demand + that + Özne + (should) + V1 (yalın! -s veya -ed almaz)\n• Sıfat Kalıbı: It is imperative / vital / essential + that + Özne + V1 (veya be + V3)\n• Olumsuz Subjunctive: ... that + Özne + NOT + V1 (do/does/did kullanılmaz!)",
  "forms": {
    "positive": "The board recommended that the CEO resign immediately. (Kurul, CEO'nun derhal istifa etmesini tavsiye etti.)",
    "negative": "It is vital that confidential data not be shared externally. (Gizli verilerin dışarıyla paylaşılmaması hayati önem taşır.)",
    "question": "Did the judge insist that the witness testify in person? (Yargıç tanığın bizzat ifade vermesinde ısrar etti mi?)"
  },
  "examples": [
    {
      "en": "It is imperative that every researcher adhere to strict ethical standards.",
      "tr": "Her araştırmacının katı etik standartlara bağlı kalması zorunludur."
    },
    {
      "en": "The committee urged that the government allocate more resources to renewable energy.",
      "tr": "Komite, hükümetin yenilenebilir enerjiye daha fazla kaynak ayırması çağrısında bulundu."
    },
    {
      "en": "She insisted that her name not be included in the preliminary report.",
      "tr": "Adının ön rapora dahil edilmemesinde ısrar etti."
    }
  ],
  "mistake": {
    "wrong": "It is essential that he attends the briefing tomorrow.",
    "correct": "It is essential that he attend (veya should attend) the briefing tomorrow.",
    "note": "Subjunctive kalıbında özne tekil (he/she/it) olsa dahi fiil '-s' takısı almaz; yalın (attend) kullanılır."
  }
},
{
  "id": "c1-participle-clauses",
  "title": "Participle Clauses (-ing / V3 / Having V3 Kısaltmaları)",
  "desc": "Zarf ve sıfat yan tümcelerini bağlaç ve özne tekrarı olmadan kısaltarak akademik metinlere akıcılık ve yoğunluk kazandıran yapılardır.",
  "usage": "Ana cümle ile yan cümlenin öznesi AYNI olduğunda; neden (because), zaman (while/after) veya koşul (if) cümleciklerini kısaltmak için kullanılır.",
  "formula": "• Etken (Active - Eşzamanlı/Neden): V-ing ..., Özne + Yüklem (Seeing the danger, he stopped.)\n• Edilgen (Passive - Nesne etkileniyorsa): V3 (Past Participle) ..., Özne + Yüklem (Written in 1920, the book...)\n• Öncelik Vurgusu (Perfect Participle): Having + V3 (etken) / Having been + V3 (edilgen)",
  "forms": {
    "positive": "Having completed the experiment, the team published their findings. (Deneyi tamamlayan ekip bulgularını yayımladı.)",
    "negative": "Not wanting to wake the baby, she walked on tiptoe. (Bebeği uyandırmak istemediği için parmak ucunda yürüdü.)",
    "question": "Viewed from an economic perspective, is this policy sustainable? (Ekonomik açıdan bakıldığında bu politika sürdürülebilir mi?)"
  },
  "examples": [
    {
      "en": "Faced with unprecedented inflation, the central bank raised interest rates.",
      "tr": "Eşi görülmemiş bir enflasyonla karşı karşıya kalan merkez bankası faiz oranlarını artırdı."
    },
    {
      "en": "Having lived in Tokyo for a decade, he is fluent in Japanese.",
      "tr": "On yıl boyunca Tokyo'da yaşamış olduğu için Japoncayı akıcı konuşuyor."
    },
    {
      "en": "Built over two centuries ago, the bridge still withstands heavy traffic.",
      "tr": "İki yüzyıldan uzun süre önce inşa edilen köprü hâlâ yoğun trafiğe dayanıyor."
    }
  ],
  "mistake": {
    "wrong": "Walking down the street, the trees looked beautiful.",
    "correct": "Walking down the street, I saw that the trees looked beautiful.",
    "note": "Sarkan Ortaç Hatası (Dangling Participle): 'Walking' eylemini yapan ağaçlar olamaz! Kısaltma cümleciğinin öznesi, virgülden hemen sonra gelen ana özneyle aynı olmalıdır."
  }
}
  ]
};
const irregularVerbsData = [
  {
"v1": "arise",
"v2": "arose",
"v3": "arisen",
"tr": "ortaya çıkmak, baş göstermek",
"note": ""
  },
  {
"v1": "awake",
"v2": "awoke",
"v3": "awoken",
"tr": "uyanmak, uyandırmak",
"note": ""
  },
  {
"v1": "be",
"v2": "was / were",
"v3": "been",
"tr": "olmak",
"note": ""
  },
  {
"v1": "bear",
"v2": "bore",
"v3": "borne / born",
"tr": "katlanmak, taşımak, doğurmak",
"note": "Doğmak anlamında pasif: 'was born'"
  },
  {
"v1": "beat",
"v2": "beat",
"v3": "beaten",
"tr": "vurmak, yenmek, çarpmak",
"note": ""
  },
  {
"v1": "become",
"v2": "became",
"v3": "become",
"tr": "olmak, dönüşmek",
"note": ""
  },
  {
"v1": "begin",
"v2": "began",
"v3": "begun",
"tr": "başlamak",
"note": ""
  },
  {
"v1": "bend",
"v2": "bent",
"v3": "bent",
"tr": "bükmek, eğilmek",
"note": ""
  },
  {
"v1": "bet",
"v2": "bet",
"v3": "bet",
"tr": "bahse girmek",
"note": ""
  },
  {
"v1": "bid",
"v2": "bid",
"v3": "bid",
"tr": "fiyat teklif etmek",
"note": ""
  },
  {
"v1": "bind",
"v2": "bound",
"v3": "bound",
"tr": "bağlamak, ciltlemek",
"note": ""
  },
  {
"v1": "bite",
"v2": "bit",
"v3": "bitten",
"tr": "ısırmak",
"note": ""
  },
  {
"v1": "bleed",
"v2": "bled",
"v3": "bled",
"tr": "kanamak",
"note": ""
  },
  {
"v1": "blow",
"v2": "blew",
"v3": "blown",
"tr": "üflemek, esmek",
"note": ""
  },
  {
"v1": "break",
"v2": "broke",
"v3": "broken",
"tr": "kırmak, bozulmak",
"note": ""
  },
  {
"v1": "breed",
"v2": "bred",
"v3": "bred",
"tr": "yetiştirmek, üretmek (hayvan/bitki)",
"note": ""
  },
  {
"v1": "bring",
"v2": "brought",
"v3": "brought",
"tr": "getirmek",
"note": ""
  },
  {
"v1": "broadcast",
"v2": "broadcast",
"v3": "broadcast",
"tr": "yayınlamak (radyo/tv)",
"note": ""
  },
  {
"v1": "build",
"v2": "built",
"v3": "built",
"tr": "inşa etmek",
"note": ""
  },
  {
"v1": "burn",
"v2": "burnt / burned",
"v3": "burnt / burned",
"tr": "yanmak, yakmak",
"note": ""
  },
  {
"v1": "burst",
"v2": "burst",
"v3": "burst",
"tr": "patlamak, fırlamak",
"note": ""
  },
  {
"v1": "buy",
"v2": "bought",
"v3": "bought",
"tr": "satın almak",
"note": ""
  },
  {
"v1": "catch",
"v2": "caught",
"v3": "caught",
"tr": "yakalamak",
"note": ""
  },
  {
"v1": "choose",
"v2": "chose",
"v3": "chosen",
"tr": "seçmek",
"note": ""
  },
  {
"v1": "cling",
"v2": "clung",
"v3": "clung",
"tr": "yapışmak, tutunmak",
"note": ""
  },
  {
"v1": "come",
"v2": "came",
"v3": "come",
"tr": "gelmek",
"note": ""
  },
  {
"v1": "cost",
"v2": "cost",
"v3": "cost",
"tr": "mal olmak (fiyat)",
"note": ""
  },
  {
"v1": "creep",
"v2": "crept",
"v3": "crept",
"tr": "sessizce sokulmak, sürünmek",
"note": ""
  },
  {
"v1": "cut",
"v2": "cut",
"v3": "cut",
"tr": "kesmek",
"note": ""
  },
  {
"v1": "deal",
"v2": "dealt",
"v3": "dealt",
"tr": "ilgilenmek, dağıtmak, iş yapmak",
"note": "Deal with: başa çıkmak"
  },
  {
"v1": "dig",
"v2": "dug",
"v3": "dug",
"tr": "kazmak",
"note": ""
  },
  {
"v1": "do",
"v2": "did",
"v3": "done",
"tr": "yapmak",
"note": ""
  },
  {
"v1": "draw",
"v2": "drew",
"v3": "drawn",
"tr": "çizmek, çekmek",
"note": ""
  },
  {
"v1": "dream",
"v2": "dreamt / dreamed",
"v3": "dreamt / dreamed",
"tr": "rüya görmek, hayal etmek",
"note": ""
  },
  {
"v1": "drink",
"v2": "drank",
"v3": "drunk",
"tr": "içmek",
"note": ""
  },
  {
"v1": "drive",
"v2": "drove",
"v3": "driven",
"tr": "araba sürmek",
"note": ""
  },
  {
"v1": "eat",
"v2": "ate",
"v3": "eaten",
"tr": "yemek yemek",
"note": ""
  },
  {
"v1": "fall",
"v2": "fell",
"v3": "fallen",
"tr": "düşmek",
"note": ""
  },
  {
"v1": "feed",
"v2": "fed",
"v3": "fed",
"tr": "beslemek",
"note": ""
  },
  {
"v1": "feel",
"v2": "felt",
"v3": "felt",
"tr": "hissetmek",
"note": ""
  },
  {
"v1": "fight",
"v2": "fought",
"v3": "fought",
"tr": "dövüşmek, savaşmak",
"note": ""
  },
  {
"v1": "find",
"v2": "found",
"v3": "found",
"tr": "bulmak",
"note": ""
  },
  {
"v1": "flee",
"v2": "fled",
"v3": "fled",
"tr": "kaçmak, terk etmek",
"note": ""
  },
  {
"v1": "fly",
"v2": "flew",
"v3": "flown",
"tr": "uçmak",
"note": ""
  },
  {
"v1": "forbid",
"v2": "forbade",
"v3": "forbidden",
"tr": "yasaklamak",
"note": ""
  },
  {
"v1": "forget",
"v2": "forgot",
"v3": "forgotten",
"tr": "unutmak",
"note": ""
  },
  {
"v1": "forgive",
"v2": "forgave",
"v3": "forgiven",
"tr": "affetmek",
"note": ""
  },
  {
"v1": "freeze",
"v2": "froze",
"v3": "frozen",
"tr": "donmak, dondurmak",
"note": ""
  },
  {
"v1": "get",
"v2": "got",
"v3": "got / gotten",
"tr": "almak, edinmek, ulaşmak",
"note": ""
  },
  {
"v1": "give",
"v2": "gave",
"v3": "given",
"tr": "vermek",
"note": ""
  },
  {
"v1": "go",
"v2": "went",
"v3": "gone",
"tr": "gitmek",
"note": ""
  },
  {
"v1": "grind",
"v2": "ground",
"v3": "ground",
"tr": "öğütmek, bilemek",
"note": ""
  },
  {
"v1": "grow",
"v2": "grew",
"v3": "grown",
"tr": "büyümek, yetiştirmek",
"note": ""
  },
  {
"v1": "hang",
"v2": "hung",
"v3": "hung",
"tr": "asmak, sarkmak",
"note": "Not: İdam etmek anlamında düzenlidir ('hanged')."
  },
  {
"v1": "have",
"v2": "had",
"v3": "had",
"tr": "sahip olmak",
"note": ""
  },
  {
"v1": "hear",
"v2": "heard",
"v3": "heard",
"tr": "duymak",
"note": ""
  },
  {
"v1": "hide",
"v2": "hid",
"v3": "hidden",
"tr": "saklamak, gizlenmek",
"note": ""
  },
  {
"v1": "hit",
"v2": "hit",
"v3": "hit",
"tr": "vurmak, çarpmak",
"note": ""
  },
  {
"v1": "hold",
"v2": "held",
"v3": "held",
"tr": "tutmak, düzenlemek (toplantı)",
"note": ""
  },
  {
"v1": "hurt",
"v2": "hurt",
"v3": "hurt",
"tr": "acımak, incitmek",
"note": ""
  },
  {
"v1": "keep",
"v2": "kept",
"v3": "kept",
"tr": "tutmak, saklamak, sürdürmek",
"note": ""
  },
  {
"v1": "kneel",
"v2": "knelt / kneeled",
"v3": "knelt / kneeled",
"tr": "diz çökmek",
"note": ""
  },
  {
"v1": "know",
"v2": "knew",
"v3": "known",
"tr": "bilmek, tanımak",
"note": ""
  },
  {
"v1": "lay",
"v2": "laid",
"v3": "laid",
"tr": "sermek, koymak, yumurtlamak",
"note": ""
  },
  {
"v1": "lead",
"v2": "led",
"v3": "led",
"tr": "yol göstermek, liderlik etmek",
"note": ""
  },
  {
"v1": "lean",
"v2": "leant / leaned",
"v3": "leant / leaned",
"tr": "yaslanmak, eğilmek",
"note": ""
  },
  {
"v1": "leap",
"v2": "leapt / leaped",
"v3": "leapt / leaped",
"tr": "sıçramak, atlamak",
"note": ""
  },
  {
"v1": "learn",
"v2": "learnt / learned",
"v3": "learnt / learned",
"tr": "öğrenmek",
"note": ""
  },
  {
"v1": "leave",
"v2": "left",
"v3": "left",
"tr": "ayrılmak, bırakmak",
"note": ""
  },
  {
"v1": "lend",
"v2": "lent",
"v3": "lent",
"tr": "ödünç vermek",
"note": ""
  },
  {
"v1": "let",
"v2": "let",
"v3": "let",
"tr": "izin vermek",
"note": ""
  },
  {
"v1": "lie",
"v2": "lay",
"v3": "lain",
"tr": "uzanmak, yatmak",
"note": "Not: Yalan söylemek anlamında düzenlidir ('lied')."
  },
  {
"v1": "light",
"v2": "lit / lighted",
"v3": "lit / lighted",
"tr": "yakmak, aydınlatmak",
"note": ""
  },
  {
"v1": "lose",
"v2": "lost",
"v3": "lost",
"tr": "kaybetmek",
"note": ""
  },
  {
"v1": "make",
"v2": "made",
"v3": "made",
"tr": "yapmak, üretmek",
"note": ""
  },
  {
"v1": "mean",
"v2": "meant",
"v3": "meant",
"tr": "anlamına gelmek, kastetmek",
"note": ""
  },
  {
"v1": "meet",
"v2": "met",
"v3": "met",
"tr": "buluşmak, tanışmak",
"note": ""
  },
  {
"v1": "mistake",
"v2": "mistook",
"v3": "mistaken",
"tr": "yanılmak, karıştırmak",
"note": ""
  },
  {
"v1": "overcome",
"v2": "overcame",
"v3": "overcome",
"tr": "üstesinden gelmek, aşmak",
"note": ""
  },
  {
"v1": "pay",
"v2": "paid",
"v3": "paid",
"tr": "ödemek",
"note": ""
  },
  {
"v1": "prove",
"v2": "proved",
"v3": "proven / proved",
"tr": "kanıtlamak",
"note": ""
  },
  {
"v1": "put",
"v2": "put",
"v3": "put",
"tr": "koymak",
"note": ""
  },
  {
"v1": "quit",
"v2": "quit",
"v3": "quit",
"tr": "bırakmak, çıkmak (işten)",
"note": ""
  },
  {
"v1": "read",
"v2": "read",
"v3": "read",
"tr": "okumak",
"note": "Önemli: V2 ve V3 yazılışı aynıdır; telaffuzu /red/ sesiyledir."
  },
  {
"v1": "ride",
"v2": "rode",
"v3": "ridden",
"tr": "binmek (at/bisiklet/motor)",
"note": ""
  },
  {
"v1": "ring",
"v2": "rang",
"v3": "rung",
"tr": "çalmak (zil/telefon)",
"note": ""
  },
  {
"v1": "rise",
"v2": "rose",
"v3": "risen",
"tr": "yükselmek, doğmak (güneş)",
"note": ""
  },
  {
"v1": "run",
"v2": "ran",
"v3": "run",
"tr": "koşmak, işletmek",
"note": ""
  },
  {
"v1": "say",
"v2": "said",
"v3": "said",
"tr": "söylemek",
"note": ""
  },
  {
"v1": "see",
"v2": "saw",
"v3": "seen",
"tr": "görmek",
"note": ""
  },
  {
"v1": "seek",
"v2": "sought",
"v3": "sought",
"tr": "aramak, peşinde koşmak",
"note": ""
  },
  {
"v1": "sell",
"v2": "sold",
"v3": "sold",
"tr": "satmak",
"note": ""
  },
  {
"v1": "send",
"v2": "sent",
"v3": "sent",
"tr": "göndermek",
"note": ""
  },
  {
"v1": "set",
"v2": "set",
"v3": "set",
"tr": "kurmak, ayarlamak, batmak (güneş)",
"note": ""
  },
  {
"v1": "sew",
"v2": "sewed",
"v3": "sewn / sewed",
"tr": "dikiş dikmek",
"note": ""
  },
  {
"v1": "shake",
"v2": "shook",
"v3": "shaken",
"tr": "sallamak, sarsılmak",
"note": ""
  },
  {
"v1": "shine",
"v2": "shone",
"v3": "shone",
"tr": "parlamak, ışıldamak",
"note": ""
  },
  {
"v1": "shoot",
"v2": "shot",
"v3": "shot",
"tr": "ateş etmek, çekmek (film)",
"note": ""
  },
  {
"v1": "show",
"v2": "showed",
"v3": "shown",
"tr": "göstermek",
"note": ""
  },
  {
"v1": "shrink",
"v2": "shrank",
"v3": "shrunk",
"tr": "çekmek (kumaş), küçülmek",
"note": ""
  },
  {
"v1": "shut",
"v2": "shut",
"v3": "shut",
"tr": "kapatmak",
"note": ""
  },
  {
"v1": "sing",
"v2": "sang",
"v3": "sung",
"tr": "şarkı söylemek",
"note": ""
  },
  {
"v1": "sink",
"v2": "sank",
"v3": "sunk",
"tr": "batmak (suya)",
"note": ""
  },
  {
"v1": "sit",
"v2": "sat",
"v3": "sat",
"tr": "oturmak",
"note": ""
  },
  {
"v1": "sleep",
"v2": "slept",
"v3": "slept",
"tr": "uyumak",
"note": ""
  },
  {
"v1": "slide",
"v2": "slid",
"v3": "slid",
"tr": "kaymak, kaydırmak",
"note": ""
  },
  {
"v1": "smell",
"v2": "smelt / smelled",
"v3": "smelt / smelled",
"tr": "kokmak, koklamak",
"note": ""
  },
  {
"v1": "speak",
"v2": "spoke",
"v3": "spoken",
"tr": "konuşmak",
"note": ""
  },
  {
"v1": "speed",
"v2": "sped / speeded",
"v3": "sped / speeded",
"tr": "hızlanmak",
"note": ""
  },
  {
"v1": "spell",
"v2": "spelt / spelled",
"v3": "spelt / spelled",
"tr": "harf harf kodlamak/yazmak",
"note": ""
  },
  {
"v1": "spend",
"v2": "spent",
"v3": "spent",
"tr": "harcamak, geçirmek (vakit)",
"note": ""
  },
  {
"v1": "spill",
"v2": "spilt / spilled",
"v3": "spilt / spilled",
"tr": "dökmek, dökülmek (sıvı)",
"note": ""
  },
  {
"v1": "spin",
"v2": "spun",
"v3": "spun",
"tr": "dönmek, döndürmek",
"note": ""
  },
  {
"v1": "spit",
"v2": "spat",
"v3": "spat",
"tr": "tükürmek",
"note": ""
  },
  {
"v1": "split",
"v2": "split",
"v3": "split",
"tr": "bölmek, ayrılmak",
"note": ""
  },
  {
"v1": "spoil",
"v2": "spoilt / spoiled",
"v3": "spoilt / spoiled",
"tr": "bozulmak, şımartmak",
"note": ""
  },
  {
"v1": "spread",
"v2": "spread",
"v3": "spread",
"tr": "yaymak, yayılmak",
"note": ""
  },
  {
"v1": "spring",
"v2": "sprang",
"v3": "sprung",
"tr": "sıçramak, fırlamak",
"note": ""
  },
  {
"v1": "stand",
"v2": "stood",
"v3": "stood",
"tr": "ayakta durmak, katlanmak",
"note": ""
  },
  {
"v1": "steal",
"v2": "stole",
"v3": "stolen",
"tr": "çalmak (hırsızlık)",
"note": ""
  },
  {
"v1": "stick",
"v2": "stuck",
"v3": "stuck",
"tr": "yapışmak, saplamak",
"note": ""
  },
  {
"v1": "sting",
"v2": "stung",
"v3": "stung",
"tr": "sokmak (arı/böcek)",
"note": ""
  },
  {
"v1": "stink",
"v2": "stank",
"v3": "stunk",
"tr": "kötü kokmak",
"note": ""
  },
  {
"v1": "strike",
"v2": "struck",
"v3": "struck",
"tr": "çarpmak, vurmak, grev yapmak",
"note": ""
  },
  {
"v1": "swear",
"v2": "swore",
"v3": "sworn",
"tr": "yemin etmek, küfretmek",
"note": ""
  },
  {
"v1": "sweep",
"v2": "swept",
"v3": "swept",
"tr": "süpürmek",
"note": ""
  },
  {
"v1": "swim",
"v2": "swam",
"v3": "swum",
"tr": "yüzmek",
"note": ""
  },
  {
"v1": "swing",
"v2": "swung",
"v3": "swung",
"tr": "sallanmak",
"note": ""
  },
  {
"v1": "take",
"v2": "took",
"v3": "taken",
"tr": "almak, götürmek",
"note": ""
  },
  {
"v1": "teach",
"v2": "taught",
"v3": "taught",
"tr": "öğretmek",
"note": ""
  },
  {
"v1": "tear",
"v2": "tore",
"v3": "torn",
"tr": "yırtmak, koparmak",
"note": "Not: /tɛə(r)/ okunur; gözyaşı (tear /tɪə(r)/) ile karıştırılmamalıdır."
  },
  {
"v1": "tell",
"v2": "told",
"v3": "told",
"tr": "anlatmak, söylemek",
"note": ""
  },
  {
"v1": "think",
"v2": "thought",
"v3": "thought",
"tr": "düşünmek",
"note": ""
  },
  {
"v1": "throw",
"v2": "threw",
"v3": "thrown",
"tr": "fırlatmak, atmak",
"note": ""
  },
  {
"v1": "undergo",
"v2": "underwent",
"v3": "undergone",
"tr": "başına gelmek, maruz kalmak (ameliyat vb.)",
"note": ""
  },
  {
"v1": "understand",
"v2": "understood",
"v3": "understood",
"tr": "anlamak",
"note": ""
  },
  {
"v1": "undertake",
"v2": "undertook",
"v3": "undertaken",
"tr": "üstlenmek, girişmek",
"note": ""
  },
  {
"v1": "upset",
"v2": "upset",
"v3": "upset",
"tr": "üzmek, altüst etmek",
"note": ""
  },
  {
"v1": "wake",
"v2": "woke",
"v3": "woken",
"tr": "uyanmak, uyandırmak",
"note": ""
  },
  {
"v1": "wear",
"v2": "wore",
"v3": "worn",
"tr": "giymek, takmak",
"note": ""
  },
  {
"v1": "weave",
"v2": "wove",
"v3": "woven",
"tr": "dokumak, örmek",
"note": ""
  },
  {
"v1": "weep",
"v2": "wept",
"v3": "wept",
"tr": "ağlamak, sızlamak",
"note": ""
  },
  {
"v1": "win",
"v2": "won",
"v3": "won",
"tr": "kazanmak",
"note": ""
  },
  {
"v1": "wind",
"v2": "wound",
"v3": "wound",
"tr": "sarmak, kurmak (saat), dolanmak",
"note": "Not: Fiil hâli /waʊnd/ okunur; rüzgar (wind /wɪnd/) ile karıştırılmamalıdır."
  },
  {
"v1": "withdraw",
"v2": "withdrew",
"v3": "withdrawn",
"tr": "çekmek (para/asker), geri çekilmek",
"note": ""
  },
  {
"v1": "withhold",
"v2": "withheld",
"v3": "withheld",
"tr": "alıkoymak, esirgemek",
"note": ""
  },
  {
"v1": "withstand",
"v2": "withstood",
"v3": "withstood",
"tr": "dayanmak, direnmek",
"note": ""
  },
  {
"v1": "write",
"v2": "wrote",
"v3": "written",
"tr": "yazmak",
"note": ""
  }
];

// Gramer öğrenme alanı verisini (data/grammar.js) konu listesine ekle
(function mergeGrammarLearningData() {
  try {
    if (typeof GRAMMAR_NEW !== 'undefined') {
      Object.keys(GRAMMAR_NEW).forEach(lvl => {
        const list = grammarTopicsData[lvl] || (grammarTopicsData[lvl] = []);
        GRAMMAR_NEW[lvl].forEach(t => {
          if (list.some(x => x.id === t.id)) return;
          const topic = Object.assign({ isNew: true }, t);
          const at = t.sonra ? list.findIndex(x => x.id === t.sonra) : -1;
          if (at >= 0) list.splice(at + 1, 0, topic); else list.push(topic);
        });
      });
    }
    if (typeof GRAMMAR_PLUS !== 'undefined') {
      Object.keys(grammarTopicsData).forEach(lvl => grammarTopicsData[lvl].forEach(t => {
        if (GRAMMAR_PLUS[t.id]) Object.assign(t, GRAMMAR_PLUS[t.id]);
      }));
    }
  } catch (e) { console.warn('Gramer verisi eklenemedi:', e); }
})();

const grammarVersusData = [
  {
"id": "vs-past-present-perfect",
"title": "Past Simple vs. Present Perfect",
"badge": "En Çok Karışan",
"sideA": {
  "name": "Past Simple (V2)",
  "when": "Geçmişte belirli, net bir zamanda bitmiş eylemler.",
  "formula": "Özne + V2 (didn't + V1)",
  "signals": "yesterday, in 2018, two days ago, last month, when I was a child",
  "example": "I lost my key yesterday. (Dün kaybettim, geçmişte kaldı.)"
},
"sideB": {
  "name": "Present Perfect (have/has + V3)",
  "when": "Zamanı belirtilmemiş ya da sonucu şu ana yansıyan deneyimler.",
  "formula": "Özne + have/has + V3",
  "signals": "already, yet, just, ever, never, since, for, so far, recently",
  "example": "I have lost my key! (Anahtarımı kaybettim, şu an kapıda kaldım!)"
},
"keyTip": "Cümlede 'yesterday, ago, in 1999' gibi kesin bir geçmiş zaman noktası varsa Present Perfect ASLA kullanılamaz; sadece Past Simple kullanılır."
  },
  {
"id": "vs-will-going-to",
"title": "Will vs. Be Going To",
"badge": "Gelecek Zaman",
"sideA": {
  "name": "Will + V1",
  "when": "Konuşma anında verilen ani kararlar, teklifler, sözler ve kişisel tahminler.",
  "formula": "will + V1 / won't + V1",
  "signals": "I think, probably, I promise, suddenly, look, I'll help you",
  "example": "The doorbell is ringing. I will open it. (Kapı çalıyor; ben açarım - anlık karar.)"
},
"sideB": {
  "name": "Be Going To + V1",
  "when": "Önceden planlanmış, niyetine girilmiş eylemler veya eldeki açık kanıtlara dayalı tahminler.",
  "formula": "am/is/are + going to + V1",
  "signals": "plan, decided, look at those clouds, next week (bilet alınmışsa)",
  "example": "Look at those dark clouds; it is going to rain. (Bulutlar kanıt; yağmur yağacak.)"
},
"keyTip": "Gözünün önünde açık bir kanıt varsa (örneğin düşmek üzere olan bir vazo) veya önceden randevu/bilet alınmışsa 'be going to' tercih edilir."
  },
  {
"id": "vs-present-simple-continuous",
"title": "Present Simple vs. Present Continuous",
"badge": "Şimdiki / Geniş",
"sideA": {
  "name": "Present Simple",
  "when": "Rutinler, alışkanlıklar, genel geçer bilimsel doğrular ve değişmez kalıcı durumlar.",
  "formula": "V1 / V(-s) (don't / doesn't + V1)",
  "signals": "always, usually, often, every day, rarely, on Mondays",
  "example": "I live in Istanbul. (Kalıcı olarak İstanbul'da yaşıyorum.)"
},
"sideB": {
  "name": "Present Continuous",
  "when": "Şu anda, konuşma anında gerçekleşen veya bu sıralar süren geçici olaylar.",
  "formula": "am/is/are + V-ing",
  "signals": "now, right now, at the moment, these days, currently",
  "example": "I am staying at a hotel this week. (Bu hafta otelde kalıyorum - geçici durum.)"
},
"keyTip": "Duygu ve zihin fiilleri (want, like, know, understand, need) eylem değil durum bildirdiği için genellikle '-ing' takısı almaz."
  },
  {
"id": "vs-must-have-to-should",
"title": "Must vs. Have To vs. Should",
"badge": "Zorunluluklar",
"sideA": {
  "name": "Must / Have To",
  "when": "Zorunluluk. Must: konuşanın içinden gelen kişisel zorunluluk. Have To: dış kurallar, kanunlar ve mecburiyetler.",
  "formula": "must + V1 / have to + V1",
  "signals": "law, rule, urgent, mandatory, necessary",
  "example": "You have to wear a seatbelt by law. (Kanunen emniyet kemeri takmak zorundasın.)"
},
"sideB": {
  "name": "Should",
  "when": "Tavsiye, öğüt ve doğru olanı önerme. Mecburiyet yoktur; 'iyi olur' anlamındadır.",
  "formula": "should + V1 / shouldn't + V1",
  "signals": "ought to, advice, recommend, good idea",
  "example": "You look very tired; you should take a rest. (Çok yorgun görünüyorsun; dinlenmelisin.)"
},
"keyTip": "Olumsuzlarda anlam kökten değişir: 'Mustn't' = KESİNLİKLE YASAK! 'Don't have to' = ZORUNDA DEĞİLSİN (istersen yapabilirsin)."
  },
  {
"id": "vs-some-any-much-many",
"title": "Some / Any & Much / Many",
"badge": "Miktar Belirteçleri",
"sideA": {
  "name": "Some vs. Any",
  "when": "Some olumlu cümlelerde ve kibar ikram sorularında kullanılır. Any ise olumsuz cümlelerde ('hiç') ve genel sorularda kullanılır.",
  "formula": "some + çoğul/sayılamayan | any + çoğul/sayılamayan",
  "signals": "Would you like some...? / I don't have any...",
  "example": "Would you like some tea? / I don't have any money."
},
"sideB": {
  "name": "Much vs. Many",
  "when": "Many sadece sayılabilen çoğul isimlerle (books, cars); Much ise sadece sayılamayan kütle isimlerle (water, time, money) kullanılır.",
  "formula": "many + çoğul isim | much + sayılamayan isim",
  "signals": "how many cups...? / how much water...?",
  "example": "There aren't many cars. / We don't have much time."
},
"keyTip": "İngilizcede 'money' (para) ve 'time' (zaman) kelimeleri gramer olarak sayılamaz kabul edilir; bu nedenle 'how much money' denir."
  },
  {
"id": "vs-used-to-would",
"title": "Used to vs. Would",
"badge": "Geçmiş Alışkanlıklar",
"sideA": {
  "name": "Used to + V1",
  "when": "Geçmişteki hem eylemleri (action) hem de durumları (live, be, have, like) anlatmak için kullanılır.",
  "formula": "used to + V1 / didn't use to + V1",
  "signals": "past state, former habit, no longer true",
  "example": "I used to have long hair. (Eskiden uzun saçlarım vardı - durum.)"
},
"sideB": {
  "name": "Would + V1",
  "when": "SADECE geçmişte tekrarlanan eylemleri anlatmak için kullanılır; durum fiilleriyle KULLANILMAZ.",
  "formula": "would + V1 / wouldn't + V1",
  "signals": "nostalgic repeated actions, every summer",
  "example": "Every Sunday, we would play football. (Her pazar futbol oynardık - eylem.)"
},
"keyTip": "'I would live in Paris' veya 'I would have a dog' YANLIŞTIR; 'live' ve 'have' durum bildirdiği için sadece 'used to' kullanılabilir."
  },
  {
"id": "vs-make-do",
"title": "Make vs. Do",
"badge": "Kalıp Fiiller",
"sideA": {
  "name": "Make (Üretmek / Yaratmak)",
  "when": "Sıfırdan bir şey inşa etmek, üretmek, yemek hazırlamak veya sonuç doğurmak.",
  "formula": "make + isim",
  "signals": "make a cake, make a mistake, make a decision, make money, make friends, make an excuse",
  "example": "Don't worry, everyone makes mistakes. (Endişelenme, herkes hata yapar.)"
},
"sideB": {
  "name": "Do (İcra Etmek / Görev)",
  "when": "Görevler, sorumluluklar, egzersizler ve genel belirsiz aktiviteler.",
  "formula": "do + isim",
  "signals": "do homework, do business, do laundry, do the dishes, do exercise, do your best",
  "example": "I have to do my homework before dinner. (Akşamdan önce ödevimi yapmalıyım.)"
},
"keyTip": "Hata yapmak: 'make a mistake' • Karar vermek: 'make a decision' • Spor yapmak: 'do exercise' • Ödev yapmak: 'do homework'."
  },
  {
"id": "vs-say-tell",
"title": "Say vs. Tell",
"badge": "Aktarma Fiilleri",
"sideA": {
  "name": "Say (Söylemek)",
  "when": "Bir sözü veya cümleyi dile getirmek. Kime söylendiği belirtilmek zorunda değildir.",
  "formula": "say (that) ... / say TO someone",
  "signals": "He said hello. / She said that she was tired.",
  "example": "She said that she would arrive late. (Geç geleceğini söyledi.)"
},
"sideB": {
  "name": "Tell (Anlatmak / Birine Demek)",
  "when": "Bir bilgiyi doğrudan bir kişiye aktarmak. Ardından MUTLAKA dinleyen kişi (nesne zamiri) gelmelidir.",
  "formula": "tell + KİŞİ + (that) ...",
  "signals": "tell me, tell him, tell a story, tell the truth, tell a lie",
  "example": "She told ME that she would arrive late. (BANA geç geleceğini söyledi.)"
},
"keyTip": "'Tell' fiilinden sonra doğrudan kişi gelir (tell me, tell us). Asla 'tell to me' denmez! 'Say' kullanıldığında ise kişi zorunlu değildir."
  },
  {
"id": "vs-although-despite",
"title": "Although / Even Though vs. Despite / In Spite Of",
"badge": "Zıtlık Bağlaçları (B2)",
"sideA": {
  "name": "Although / Even though / Though",
  "when": "Ardından tam bir cümle (Özne + Yüklem) alarak '-e rağmen, -mesine karşın' anlamı katar.",
  "formula": "Although / Even though + Özne + Fiil, ...",
  "signals": "Although it rained, ... / Even though he was tired, ...",
  "example": "Although the traffic was heavy, we arrived on time. (Trafik yoğun olmasına rağmen zamanında vardık.)"
},
"sideB": {
  "name": "Despite / In spite of",
  "when": "Birer edat (preposition) grubudur; ardından tam cümle DEĞİL, sadece İsim (Noun) veya V-ing (Gerund) gelir.",
  "formula": "Despite / In spite of + İsim / V-ing (veya the fact that + Cümle)",
  "signals": "Despite the rain, ... / In spite of being tired, ...",
  "example": "Despite the heavy traffic, we arrived on time. (Yoğun trafiğe rağmen zamanında vardık.)"
},
"keyTip": "'Despite of' diye bir kullanım YOKTUR! ('Despite' tek başına kullanılır veya 'In spite of' denir). Tam cümle varsa 'Although', isim grubu varsa 'Despite' seçilir."
  },
  {
"id": "vs-so-such-that",
"title": "So ... that vs. Such ... that",
"badge": "Sonuç Kalıpları (B2)",
"sideA": {
  "name": "So + Sıfat / Zarf + that",
  "when": "Tek başına bir sıfatın veya zarfın derecesini abartarak ('o kadar ... ki') sonuç cümlesine bağlar.",
  "formula": "so + Sıfat / Zarf + that + Cümle (veya so many/much/few/little)",
  "signals": "so cold that, so quickly that, so many people that",
  "example": "The exam was so difficult that few students passed. (Sınav o kadar zordu ki çok az öğrenci geçti.)"
},
"sideB": {
  "name": "Such + (a/an) + Sıfat + İsim + that",
  "when": "Bir sıfat tamlamasını (Sıfat + İsim birlikte) vurgularken ('öyle bir ... ki') kullanılır.",
  "formula": "such + (a/an) + Sıfat + İsim + that + Cümle",
  "signals": "such a hard exam that, such good weather that",
  "example": "It was such a difficult exam that few students passed. (Öyle zor bir sınavdı ki çok az öğrenci geçti.)"
},
"keyTip": "Boşluktan sonra sadece sıfat varsa 'so difficult', sıfatın yanında isim de varsa 'such a difficult exam' kullanılır."
  },
  {
"id": "vs-rise-raise-arise",
"title": "Rise / Arise vs. Raise / Arouse",
"badge": "Geçişli & Geçişsiz Fiiller (C1)",
"sideA": {
  "name": "Rise (rose-risen) & Arise (arose-arisen)",
  "when": "Geçişsizdir (Intransitive); yanına NESNE ALMAZ. Kendi kendine yükselmek (rise) veya bir sorunun baş göstermesi (arise).",
  "formula": "Özne + rise / arise (Nesne Yok!)",
  "signals": "prices rise, the sun rises, problems arise, opportunities arise",
  "example": "Global temperatures are rising rapidly. (Küresel sıcaklıklar hızla yükseliyor.)"
},
"sideB": {
  "name": "Raise (raised) & Arouse (aroused)",
  "when": "Geçişlidir (Transitive); yanına MUTLAKA NESNE ALIR. Bir şeyi yükseltmek/artırmak (raise) veya şüphe/merak uyandırmak (arouse).",
  "formula": "Özne + raise / arouse + NESNE",
  "signals": "raise prices, raise taxes, raise your hand, arouse suspicion",
  "example": "The company decided to raise its prices. (Şirket fiyatlarını artırmaya karar verdi.)"
},
"keyTip": "Boşluktan hemen sonra bir isim/nesne varsa (prices, taxes, a question) 'raise'; nesne yoksa veya edat varsa 'rise / arise' seçilir."
  },
  {
"id": "vs-economic-economical-historic",
"title": "Economic / Economical & Historic / Historical",
"badge": "Akademik Sıfat İkizleri (C1)",
"sideA": {
  "name": "Economic & Historic",
  "when": "Economic: Ülke/dünya ekonomisi ve ticaretle ilgili. Historic: Tarihe geçen, çığır açan çok önemli olay.",
  "formula": "economic growth / crisis | historic victory / agreement",
  "signals": "economic policy, economic development, historic decision",
  "example": "The two nations signed a historic peace treaty. (İki ulus tarihi/çığır açan bir barış antlaşması imzaladı.)"
},
"sideB": {
  "name": "Economical & Historical",
  "when": "Economical: Tutumlu, tasarruflu, cep dostu (yakıt/para). Historical: Geçmiş tarih bilimiyle ilgili, tarihsel.",
  "formula": "economical car / method | historical documents / novel",
  "signals": "economical with fuel, historical records, historical museum",
  "example": "Hybrid cars are much more economical than old trucks. (Hibrit araçlar eski kamyonlardan çok daha tasarrufludur.)"
},
"keyTip": "Para/yakıt tasarrufu yapan şey 'economical'; ülke ekonomisiyle ilgili olan 'economic'tir."
  }
];
const spotMistakeData = [
  {
"id": 1,
"level": "A1",
"sentence": [
  "He",
  "doesn't",
  "likes",
  "drinking",
  "tea",
  "in",
  "the",
  "morning."
],
"wrongIndex": 2,
"correctWord": "like",
"explanation": "'doesn't' veya 'does' yardımcı fiili kullanıldığında ana fiile '-s' takısı eklenmez; fiil yalın (V1) hâlde kalmalıdır."
  },
  {
"id": 2,
"level": "A1",
"sentence": [
  "She",
  "is",
  "have",
  "twenty",
  "five",
  "years",
  "old."
],
"wrongIndex": 2,
"correctWord": "is (have kalkmalı)",
"explanation": "İngilizcede yaş söylerken 'have' fiili kullanılmaz; sadece 'to be' (am/is/are) kullanılır: 'She is 25 years old'."
  },
  {
"id": 3,
"level": "A1",
"sentence": [
  "There",
  "is",
  "three",
  "books",
  "on",
  "the",
  "desk."
],
"wrongIndex": 1,
"correctWord": "are",
"explanation": "Bahsedilen nesne çoğul ('three books') olduğunda 'There is' değil, 'There are' kullanılmalıdır."
  },
  {
"id": 4,
"level": "A1",
"sentence": [
  "She",
  "is",
  "a",
  "good",
  "student",
  "and",
  "works",
  "very",
  "hardly."
],
"wrongIndex": 8,
"correctWord": "hard",
"explanation": "'Hard' hem sıfat hem zarftır ('work hard'). 'Hardly' ise 'neredeyse hiç' anlamına gelen bambaşka bir kelimedir."
  },
  {
"id": 5,
"level": "A2",
"sentence": [
  "I",
  "didn't",
  "went",
  "to",
  "school",
  "yesterday",
  "because",
  "I",
  "was",
  "ill."
],
"wrongIndex": 2,
"correctWord": "go",
"explanation": "'didn't' yardımcı fiilinden sonra ana fiil geçmiş zaman (V2) şeklinde kalamaz; daima 1. hâline (go) döner."
  },
  {
"id": 6,
"level": "A2",
"sentence": [
  "This",
  "new",
  "smartphone",
  "is",
  "more",
  "cheaper",
  "than",
  "mine."
],
"wrongIndex": 4,
"correctWord": "cheaper (more silinmeli)",
"explanation": "Tek heceli sıfatlarda hem 'more' hem '-er' takısı birlikte kullanılmaz; sadece 'cheaper' denir."
  },
  {
"id": 7,
"level": "A2",
"sentence": [
  "You",
  "don't",
  "have",
  "to",
  "smoke",
  "inside",
  "the",
  "hospital."
],
"wrongIndex": 1,
"correctWord": "mustn't (veya cannot)",
"explanation": "Yasak olan durumlar için 'don't have to' (zorunda değilsin) değil; 'mustn't' (yasaktır, yapmamalısın) kullanılır."
  },
  {
"id": 8,
"level": "A2",
"sentence": [
  "She",
  "gave",
  "me",
  "very",
  "useful",
  "advices",
  "about",
  "my",
  "career."
],
"wrongIndex": 5,
"correctWord": "advice",
"explanation": "'Advice' (tavsiye) sayılamaz bir isimdir; sonuna çoğul eki '-s' alamaz."
  },
  {
"id": 9,
"level": "B1",
"sentence": [
  "If",
  "it",
  "will",
  "rain",
  "tomorrow,",
  "we",
  "will",
  "stay",
  "at",
  "home."
],
"wrongIndex": 2,
"correctWord": "rains (will kalkmalı)",
"explanation": "First conditional koşul cümlesinde 'If' yan cümleciğinin içine asla 'will' gelmez; Present Simple kullanılır: 'If it rains'."
  },
  {
"id": 10,
"level": "B1",
"sentence": [
  "I",
  "have",
  "been",
  "living",
  "in",
  "this",
  "city",
  "since",
  "five",
  "years."
],
"wrongIndex": 7,
"correctWord": "for",
"explanation": "Bir sürecin toplam süresini ('five years') belirtirken 'since' değil, 'for' edatı kullanılır. 'Since' başlangıç noktasıyla (since 2019) gelir."
  },
  {
"id": 11,
"level": "B1",
"sentence": [
  "The",
  "man",
  "which",
  "called",
  "you",
  "yesterday",
  "is",
  "my",
  "uncle."
],
"wrongIndex": 2,
"correctWord": "who (veya that)",
"explanation": "İnsanları niteleyen sıfat tümceciklerinde (Relative Clauses) cansız nesneler için kullanılan 'which' değil; 'who' veya 'that' zamiri kullanılır."
  },
  {
"id": 12,
"level": "B1",
"sentence": [
  "The",
  "police",
  "officer",
  "which",
  "stopped",
  "me",
  "was",
  "very",
  "polite."
],
"wrongIndex": 3,
"correctWord": "who (veya that)",
"explanation": "İnsanları nitelerken 'which' değil; 'who' veya 'that' ilgi zamiri kullanılmalıdır."
  }
];
const sentenceScrambleData = [
  {
"id": 1,
"level": "A1",
"tr": "O her sabah bir fincan kahve içer.",
"words": [
  "coffee",
  "every",
  "He",
  "drinks",
  "morning.",
  "a",
  "cup",
  "of"
],
"correct": "He drinks a cup of coffee every morning."
  },
  {
"id": 2,
"level": "A1",
"tr": "Masada üç tane yeni kitap var.",
"words": [
  "the",
  "three",
  "There",
  "new",
  "on",
  "books",
  "are",
  "table."
],
"correct": "There are three new books on the table."
  },
  {
"id": 3,
"level": "A1",
"tr": "O şu anda kütüphanede ders çalışıyor.",
"words": [
  "is",
  "the",
  "She",
  "at",
  "studying",
  "library",
  "right",
  "now."
],
"correct": "She is studying at the library right now."
  },
  {
"id": 4,
"level": "A2",
"tr": "Dün akşam onu konserde görmedim.",
"words": [
  "at",
  "I",
  "didn't",
  "him",
  "see",
  "the",
  "concert",
  "yesterday."
],
"correct": "I didn't see him at the concert yesterday."
  },
  {
"id": 5,
"level": "A2",
"tr": "Şu bulutlara bak, yağmur yağacak.",
"words": [
  "rain.",
  "Look",
  "to",
  "clouds,",
  "at",
  "those",
  "it",
  "going",
  "is"
],
"correct": "Look at those clouds, it is going to rain."
  },
  {
"id": 6,
"level": "A2",
"tr": "Bu araba diğerinden çok daha pahalı.",
"words": [
  "than",
  "more",
  "is",
  "the",
  "expensive",
  "This",
  "car",
  "other",
  "one."
],
"correct": "This car is more expensive than the other one."
  },
  {
"id": 7,
"level": "B1",
"tr": "Sabahtan beri aralıksız yağmur yağıyor.",
"words": [
  "raining",
  "since",
  "It",
  "morning.",
  "has",
  "been"
],
"correct": "It has been raining since morning."
  },
  {
"id": 8,
"level": "B1",
"tr": "Telefon çaldığında ben televizyon izliyordum.",
"words": [
  "rang.",
  "the",
  "was",
  "watching",
  "phone",
  "I",
  "TV",
  "when"
],
"correct": "I was watching TV when the phone rang."
  },
  {
"id": 9,
"level": "B1",
"tr": "Eğer yarın erken gelirsen, birlikte kahvaltı yapabiliriz.",
"words": [
  "early",
  "tomorrow,",
  "If",
  "we",
  "can",
  "come",
  "you",
  "breakfast.",
  "have"
],
"correct": "If you come early tomorrow, we can have breakfast."
  },
  {
"id": 10,
"level": "B1",
"tr": "Bu mektup geçen hafta müdür tarafından yazıldı.",
"words": [
  "was",
  "by",
  "week.",
  "written",
  "This",
  "letter",
  "the",
  "manager",
  "last"
],
"correct": "This letter was written by the manager last week."
  }
];
const tenseTimelineData = [
  {
"id": "past-simple",
"period": "Geçmiş",
"name": "Past Simple",
"formula": "V2 / didn't + V1",
"signals": "yesterday, ago, in 1990, last night",
"usage": "Geçmişte belirli zamanda tamamlanmış eylemler.",
"example": "I visited London last summer."
  },
  {
"id": "past-continuous",
"period": "Geçmiş",
"name": "Past Continuous",
"formula": "was/were + V-ing",
"signals": "while, as, at 8 PM yesterday, when",
"usage": "Geçmişte belirli bir anda devam etmekte olan eylemler.",
"example": "I was sleeping when the phone rang."
  },
  {
"id": "past-perfect",
"period": "Geçmiş",
"name": "Past Perfect",
"formula": "had + V3",
"signals": "by the time, before, after, already",
"usage": "Geçmişteki iki olaydan daha önce gerçekleşeni.",
"example": "The train had left before we arrived."
  },
  {
"id": "present-simple",
"period": "Şimdiki / Geniş",
"name": "Present Simple",
"formula": "V1 / V(-s) (don't/doesn't)",
"signals": "always, usually, every day, often",
"usage": "Rutinler, alışkanlıklar ve doğa kanunları.",
"example": "She speaks three languages fluently."
  },
  {
"id": "present-continuous",
"period": "Şimdiki / Geniş",
"name": "Present Continuous",
"formula": "am/is/are + V-ing",
"signals": "now, right now, at the moment, currently",
"usage": "Konuşma anında süren ve geçici durumlar.",
"example": "They are building a new hospital here."
  },
  {
"id": "present-perfect",
"period": "Şimdiki / Geniş",
"name": "Present Perfect",
"formula": "have/has + V3",
"signals": "already, yet, ever, never, since, for",
"usage": "Zamanı belirtilmemiş ya da etkisi şu ana yansıyan deneyimler.",
"example": "I have lived in this city for five years."
  },
  {
"id": "future-will",
"period": "Gelecek",
"name": "Future Simple (Will)",
"formula": "will + V1",
"signals": "I think, probably, tomorrow, suddenly",
"usage": "Konuşma anında verilen ani kararlar ve sözler.",
"example": "Don't worry, I will help you with that."
  },
  {
"id": "future-going-to",
"period": "Gelecek",
"name": "Future (Be Going To)",
"formula": "am/is/are going to + V1",
"signals": "planned, decided, look at that",
"usage": "Önceden planlanmış niyetler veya kanıta dayalı tahminler.",
"example": "We are going to buy a new car next week."
  },
  {
"id": "future-continuous",
"period": "Gelecek",
"name": "Future Continuous",
"formula": "will be + V-ing",
"signals": "this time tomorrow, at 10 AM next Monday",
"usage": "Gelecekte belirli bir anda gerçekleşmekte olacak eylemler.",
"example": "This time tomorrow, I will be flying to Paris."
  }
];



function escapeHtmlAttr(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

let grammarActiveLevel = 'A1';
let grammarActiveSubTab = 'topics';
let grammarExpandedTopics = new Set(); // All topics collapsed by default


// ==================== 100+ HIGH-FREQUENCY ENGLISH IDIOMS & EXPRESSIONS ====================

let idiomMode = 'library'; // 'library' | 'quiz'
let idiomActiveFilter = 'all';
let idiomSearchQuery = '';
let expandedIdiomIds = new Set();
let idiomQuizScore = 0;
let idiomQuizStreak = 0;
let idiomQuizAnswered = false;
let idiomQuizCurrentItem = null;

function setIdiomMode(mode) {
  idiomMode = mode;
  const libView = document.getElementById('idiomLibraryView');
  const quizView = document.getElementById('idiomQuizView');
  const btnLib = document.getElementById('idiomModeBtnLibrary');
  const btnQuiz = document.getElementById('idiomModeBtnQuiz');

  if (mode === 'library') {
    if (libView) libView.classList.remove('hidden');
    if (quizView) quizView.classList.add('hidden');
    if (btnLib) btnLib.className = 'px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#FDF4E7] text-[#945610] border border-[#EDD0A5] shadow-sm transition';
    if (btnQuiz) btnQuiz.className = 'px-3.5 py-1.5 rounded-xl text-xs font-medium text-[#687885] hover:text-[#142330] transition';
    renderIdiomLibrary();
  } else {
    if (libView) libView.classList.add('hidden');
    if (quizView) quizView.classList.remove('hidden');
    if (btnQuiz) btnQuiz.className = 'px-3.5 py-1.5 rounded-xl text-xs font-bold bg-[#FDF4E7] text-[#945610] border border-[#EDD0A5] shadow-sm transition';
    if (btnLib) btnLib.className = 'px-3.5 py-1.5 rounded-xl text-xs font-medium text-[#687885] hover:text-[#142330] transition';
    loadNextIdiomQuizQuestion();
  }
}

function getFilteredIdioms() {
  let list = IDIOMS_DATA;
  if (idiomActiveFilter !== 'all') {
    list = list.filter(x => x.group === idiomActiveFilter);
  }
  if (idiomSearchQuery && idiomSearchQuery.trim()) {
    const q = idiomSearchQuery.toLowerCase().trim();
    list = list.filter(x => 
      (x.idiom && x.idiom.toLowerCase().includes(q)) ||
      (x.literal && x.literal.toLowerCase().includes(q)) ||
      (x.meaning && x.meaning.toLowerCase().includes(q)) ||
      (x.origin && x.origin.toLowerCase().includes(q)) ||
      (x.example && x.example.toLowerCase().includes(q)) ||
      (x.exampleTr && x.exampleTr.toLowerCase().includes(q)) ||
      (x.category && x.category.toLowerCase().includes(q))
    );
  }
  return list;
}

function toggleIdiomDetail(id) {
  if (expandedIdiomIds.has(id)) {
    expandedIdiomIds.delete(id);
  } else {
    expandedIdiomIds.add(id);
  }
  const drawer = document.getElementById('idiomDrawer-' + id);
  const chev = document.getElementById('idiomChev-' + id);
  if (drawer) {
    drawer.classList.toggle('hidden', !expandedIdiomIds.has(id));
  }
  if (chev) {
    chev.innerText = expandedIdiomIds.has(id) ? '▴' : '▾';
  }
  triggerHaptic('tap');
}

function practiceThisIdiom(id) {
  const target = IDIOMS_DATA.find(x => x.id === id);
  if (!target) return;
  setIdiomMode('quiz');
  loadNextIdiomQuizQuestion(target);
}

function handleIdiomSearchInput(val) {
  idiomSearchQuery = val;
  const clearBtn = document.getElementById('idiomSearchClearBtn');
  if (clearBtn) {
    clearBtn.classList.toggle('hidden', !val.trim());
  }
  renderIdiomLibrary();
}

function clearIdiomSearch() {
  const inp = document.getElementById('idiomSearchInput');
  if (inp) {
    inp.value = '';
    inp.focus();
  }
  idiomSearchQuery = '';
  const clearBtn = document.getElementById('idiomSearchClearBtn');
  if (clearBtn) clearBtn.classList.add('hidden');
  renderIdiomLibrary();
}

function renderIdiomLibrary() {
  const grid = document.getElementById('idiomLibraryGrid');
  const countEl = document.getElementById('idiomResultCount');
  if (!grid) return;

  const pool = getFilteredIdioms();
  if (countEl) {
    countEl.innerText = pool.length + ' Deyim';
  }

  if (pool.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full vx-empty bg-[#F7F6F2] border border-[#DFDBD2] rounded-2xl">
        <span class="vx-ic vx-ic-search" aria-hidden="true"></span>
        <p class="vx-empty__title">Eşleşen deyim yok</p>
        <p class="vx-empty__text">"${escapeHtmlAttr(idiomSearchQuery)}" aramasına uygun kayıt bulunamadı.</p>
        <button onclick="clearIdiomSearch()" class="vx-btn vx-btn-secondary">
          Aramayı Temizle
        </button>
      </div>
    `;
    return;
  }

  grid.innerHTML = pool.map(item => {
    const isExpanded = expandedIdiomIds.has(item.id);
    return `
      <div class="idiom-card p-4 sm:p-5 rounded-2xl bg-white hover:bg-[#F7F6F2] border border-[#DFDBD2] hover:border-[#EDD0A5] transition-all shadow-sm space-y-3 cursor-pointer group select-none" onclick="toggleIdiomDetail(${item.id})">
        <!-- Üst Sıra: Kategori Rozeti & Hızlı Ses -->
        <div class="flex items-center justify-between text-xs pb-1.5 border-b border-[#ECE9E1]">
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-0.5 rounded-full bg-[#FDF4E7] text-[#945610] border border-[#EDD0A5] text-[10px] font-bold tracking-wider">${item.category}</span>
            <span class="text-[#687885] font-mono text-[11px]">#${item.id}</span>
          </div>
          <button type="button" onclick="event.stopPropagation(); speakText('${escapeHtmlAttr(item.idiom)}')" title="Sesli Dinle" class="p-1.5 rounded-lg bg-[#F7F6F2] hover:bg-[#0F4550]/20 text-[#945610] transition active:scale-95" aria-label="Sesli Dinle">
            <span class="vx-ic vx-ic-speaker" aria-hidden="true"></span>
          </button>
        </div>

        <!-- Deyim Başlığı & Harfi Harfine Çeviri -->
        <div>
          <h3 class="font-serif-hero text-lg sm:text-xl font-bold text-[#142330] group-hover:text-[#945610] transition tracking-wide flex items-center justify-between">
            <span>${escapeHtmlAttr(item.idiom)}</span>
            <span id="idiomChev-${item.id}" class="text-xs text-[#945610] font-sans font-normal transition-transform">${isExpanded ? '▴' : '▾'}</span>
          </h3>
          <div class="text-[11px] sm:text-xs text-[#687885] italic mt-0.5">
            Harfi harfine: "${escapeHtmlAttr(item.literal)}"
          </div>
        </div>

        <!-- Kısa Anlam (Girmeden de görünen) -->
        <div class="p-2.5 rounded-xl bg-[#EAF5F0] border border-[#B5DEC9] text-xs text-[#1B6B4A] leading-snug">
          <strong class="text-[#1B6B4A]">Anlamı:</strong> ${escapeHtmlAttr(item.meaning)}
        </div>

        <!-- Cümle İçi Kullanım (Girmeden de görünen) -->
        <div class="p-2.5 rounded-xl bg-[#F7F6F2] border border-[#ECE9E1] text-xs space-y-0.5">
          <div class="text-[#142330] italic font-medium leading-relaxed">"${escapeHtmlAttr(item.example)}"</div>
          <div class="text-[#687885] text-[11px]">(${escapeHtmlAttr(item.exampleTr)})</div>
        </div>

        <!-- Açılır Ayrıntı & Tarihi Kök Hikayesi Çekmecesi -->
        <div id="idiomDrawer-${item.id}" class="${isExpanded ? '' : 'hidden'} pt-2 border-t border-[#DFDBD2] space-y-2.5 text-xs">
          <div class="p-3 rounded-xl bg-[#FDF4E7] border border-[#EDD0A5] text-[#945610] leading-relaxed space-y-1">
            <div class="font-bold text-[#945610] flex items-center gap-1.5">
              <span></span> <span>Tarihi Kök Hikayesi:</span>
            </div>
            <p class="text-[#465866] text-xs leading-relaxed">${escapeHtmlAttr(item.origin)}</p>
          </div>
          <div class="flex items-center justify-between text-[11px] text-[#687885] pt-1 font-mono">
            <span class="text-[#687885]">Tıklayarak ayrıntıyı kapatabilirsiniz</span>
            <button type="button" onclick="event.stopPropagation(); practiceThisIdiom(${item.id})" class="px-3 py-1.5 rounded-xl bg-[#FDF4E7] hover:bg-[#FDF4E7] text-[#945610] border border-[#EDD0A5] transition font-sans font-medium flex items-center gap-1.5 active:scale-95">
              <span></span> <span>Bu Deyimle Test Çöz</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function filterIdiomsByCategory(cat) {
  idiomActiveFilter = cat;
  ['all', 'cesaret', 'zaman', 'iletisim', 'para', 'şans'].forEach(c => {
    const btn = document.getElementById('idiomFilter-' + c);
    if (btn) {
      if (c === cat) {
        btn.className = 'px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#FDF4E7] text-[#945610] border border-[#EDD0A5] shadow-sm transition';
      } else {
        btn.className = 'px-2.5 py-1 rounded-lg text-xs font-medium text-[#687885] hover:text-[#142330] bg-[#F7F6F2] border border-[#DFDBD2] transition';
      }
    }
  });
  if (idiomMode === 'quiz') {
    loadNextIdiomQuizQuestion();
  } else {
    renderIdiomLibrary();
  }
}

// --- IDIOM QUIZ MODE ---
function loadNextIdiomQuizQuestion(specificItem = null) {
  idiomQuizAnswered = false;
  const nextBtn = document.getElementById('idiomQuizNextBtn');
  const fbBox = document.getElementById('idiomQuizFbBox');
  if (nextBtn) nextBtn.classList.add('hidden');
  if (fbBox) fbBox.classList.add('hidden');

  if (specificItem) {
    idiomQuizCurrentItem = specificItem;
  } else {
    const pool = getFilteredIdioms();
    idiomQuizCurrentItem = pool[Math.floor(Math.random() * pool.length)];
  }
  if (!idiomQuizCurrentItem) return;

  const pIdiom = document.getElementById('idiomQuizPromptIdiom');
  const pLit = document.getElementById('idiomQuizPromptLiteral');
  const sScore = document.getElementById('idiomQuizScore');
  const sStreak = document.getElementById('idiomQuizStreak');

  if (pIdiom) pIdiom.innerText = idiomQuizCurrentItem.idiom;
  if (pLit) pLit.innerText = '(Harfi harfine: "' + idiomQuizCurrentItem.literal + '")';
  if (sScore) sScore.innerText = idiomQuizScore;
  if (sStreak) sStreak.innerText = idiomQuizStreak;

  // Generate 4 options: correct meaning + 3 distractors
  const correctMeaning = idiomQuizCurrentItem.meaning;
  const otherMeanings = IDIOMS_DATA.filter(x => x.id !== idiomQuizCurrentItem.id).map(x => x.meaning).sort(() => Math.random() - 0.5).slice(0, 3);
  const options = [correctMeaning, ...otherMeanings].sort(() => Math.random() - 0.5);

  const grid = document.getElementById('idiomQuizOptionsGrid');
  if (grid) {
    grid.innerHTML = options.map((opt, idx) => `
      <button onclick="handleIdiomQuizAnswer(this, this.dataset.text)" data-text="${escapeHtmlAttr(opt)}"
              class="p-3 sm:p-4 rounded-xl bg-[#F7F6F2] hover:bg-[#ECE9E1] border border-[#DFDBD2] hover:border-[#EDD0A5] text-left text-xs sm:text-sm text-[#142330] hover:text-[#142330] transition leading-snug">
        <span class="font-bold font-mono text-[#945610] mr-1.5">${['A', 'B', 'C', 'D'][idx]}.</span> ${escapeHtmlAttr(opt)}
      </button>
    `).join('');
  }
}

function handleIdiomQuizAnswer(btn, chosenText) {
  if (idiomQuizAnswered || !idiomQuizCurrentItem) return;
  idiomQuizAnswered = true;

  const isCorrect = (chosenText === idiomQuizCurrentItem.meaning);
  const fbBox = document.getElementById('idiomQuizFbBox');
  const fbStatus = document.getElementById('idiomQuizFbStatus');
  const fbEx = document.getElementById('idiomQuizFbEx');
  const nextBtn = document.getElementById('idiomQuizNextBtn');

  // Disable all option buttons and highlight correct answer if wrong
  const allOptBtns = document.querySelectorAll('#idiomQuizOptionsGrid button');
  allOptBtns.forEach(b => {
    b.disabled = true;
    if (b.dataset.text === idiomQuizCurrentItem.meaning && !isCorrect) {
      b.classList.remove('bg-[#F7F6F2]', 'border-[#DFDBD2]');
      b.classList.add('bg-[#EAF5F0]', 'border-[#1B6B4A]/80', 'text-[#1B6B4A]');
    }
  });

  if (isCorrect) {
    idiomQuizScore += 10;
    idiomQuizStreak++;
    btn.classList.remove('bg-[#F7F6F2]', 'border-[#DFDBD2]');
    btn.classList.add('bg-[#EAF5F0]', 'border-[#1B6B4A]', 'text-[#1B6B4A]');
    if (fbStatus) fbStatus.innerHTML = '<span class="text-[#1B6B4A]">Harika! Doğru Anlam!</span>';
    triggerHaptic('success');
    updateHeatStreak(true);
  } else {
    idiomQuizStreak = 0;
    btn.classList.remove('bg-[#F7F6F2]', 'border-[#DFDBD2]');
    btn.classList.add('bg-[#E5F0F2]', 'border-[#165B68]', 'text-[#9E3F2E]');
    if (fbStatus) fbStatus.innerHTML = '<span class="text-[#B03535]">Doğru Cevap:</span> <strong class="text-[#142330]">' + escapeHtmlAttr(idiomQuizCurrentItem.meaning) + '</strong>';
    triggerHaptic('error');
    updateHeatStreak(false);

    if (typeof addMistakeToVault === 'function') {
      addMistakeToVault({
        type: 'idiom',
        word: idiomQuizCurrentItem.idiom,
        prompt: `${idiomQuizCurrentItem.idiom} ("${idiomQuizCurrentItem.literal}") deyiminin anlamı nedir?`,
        options: Array.from(allOptBtns).map(b => b.dataset.text),
        answer: idiomQuizCurrentItem.meaning,
        explanation: `Hikaye: ${idiomQuizCurrentItem.origin} | Örnek: "${idiomQuizCurrentItem.example}"`
      });
    }
  }

  if (fbEx) {
    fbEx.innerHTML = `
      <div class="mt-1.5 pt-1.5 border-t border-[#DFDBD2] text-xs text-[#465866]">
        <span class="text-[#945610] font-semibold">Örnek:</span> "${escapeHtmlAttr(idiomQuizCurrentItem.example)}"<br>
        <span class="text-[#687885] italic">(${escapeHtmlAttr(idiomQuizCurrentItem.exampleTr)})</span>
      </div>
      <div class="mt-1 text-[11px] text-[#945610]">
        <span class="font-bold">Kök Hikayesi:</span> ${escapeHtmlAttr(idiomQuizCurrentItem.origin)}
      </div>
    `;
  }

  const sScore = document.getElementById('idiomQuizScore');
  const sStreak = document.getElementById('idiomQuizStreak');
  if (sScore) sScore.innerText = idiomQuizScore;
  if (sStreak) sStreak.innerText = idiomQuizStreak;

  if (fbBox) fbBox.classList.remove('hidden');
  if (nextBtn) nextBtn.classList.remove('hidden');
}

// Kategori düğmelerinin etiketleri ve sayıları veriden hesaplanır
function updateIdiomFilterCounts() {
  const labels = { all: 'Tümü', cesaret: 'Cesaret & Risk', zaman: 'Zaman & Karar', iletisim: 'İletişim & İlişkiler', para: 'İş & Para', 'şans': 'Duygu & Hayat' };
  Object.keys(labels).forEach(g => {
    const btn = document.getElementById('idiomFilter-' + g);
    if (!btn) return;
    const n = g === 'all' ? IDIOMS_DATA.length : IDIOMS_DATA.filter(x => x.group === g).length;
    btn.textContent = `${labels[g]} (${n})`;
  });
}

function initIdiomsArena() {
  updateIdiomFilterCounts();
  setIdiomMode('library');
  renderIdiomLibrary();
}

function openCollocFromMenu() { selectMode('phrasal'); }
function openIdiomsFromMenu() { selectMode('idioms'); }

function renderGrammarView() {
  setGrammarSubTab(grammarActiveSubTab);
}

    // ==================== GRAMMAR SUB-TABS & INTERACTIVE MODES ====================
let spotterIndex = 0;
let spotterScore = 0;
let spotterResolved = false;

let scrambleIndex = 0;
let scrambleScore = 0;
let scramblePlacedTokens = [];
let scrambleSlots = [];
let scrambleSlotStatus = [];
let scrambleAvailableTokens = [];
let scrambleChecked = false;

let currentTimelineFilter = 'all';

function setGrammarSubTab(subTab) {
  if (subTab === 'colloc') { selectMode('phrasal'); return; }
  if (subTab === 'idioms') { selectMode('idioms'); return; }
  grammarActiveSubTab = subTab;
  if (typeof updateActiveModeButton === 'function') updateActiveModeButton('grammar');
  const subTabs = ['topics', 'verbforms', 'versus', 'spotter', 'scramble', 'timeline', 'listen', 'irregulars'];
  const sectionMap = {
    topics: 'grammarTopicsSection',
    verbforms: 'grammarVerbFormsSection',
    versus: 'grammarVersusSection',
    spotter: 'grammarSpotterSection',
    scramble: 'grammarScrambleSection',
    timeline: 'grammarTimelineSection',
    listen: 'grammarListenSection',
    irregulars: 'grammarIrregularsSection'
  };

  // Hide all sub-sections & reset button classes
  subTabs.forEach(tab => {
    const sectionId = sectionMap[tab] || 'grammarTopicsSection';
    const btnId = 'gSubTab-' + tab;
    const sec = document.getElementById(sectionId);
    const btn = document.getElementById(btnId);
    if (sec) sec.classList.add('hidden');
    if (btn) btn.className = 'px-3 py-1.5 rounded-lg text-[#687885] hover:text-[#142330] transition shrink-0';
  });

  // Activate selected sub-section & button
  const activeSecId = sectionMap[subTab] || 'grammarTopicsSection';
  const activeBtnId = 'gSubTab-' + subTab;
  const activeSec = document.getElementById(activeSecId);
  const activeBtn = document.getElementById(activeBtnId);
  if (activeSec) activeSec.classList.remove('hidden');
  if (activeBtn) activeBtn.className = 'px-3 py-1.5 rounded-lg bg-[#165B68] text-white border border-[#165B68] font-medium transition shrink-0 shadow-sm';

  // Trigger sub-tab renderer
  if (subTab === 'topics') { if (grammarMixOpen) renderGrammarMix(); else renderGrammarTopics(); }
  else if (subTab === 'verbforms') startVerbFormsTest();
  else if (subTab === 'versus') renderGrammarVersus();
  else if (subTab === 'spotter') startSpotterGame();
  else if (subTab === 'scramble') startScrambleGame();
  else if (subTab === 'timeline') renderTimeline(currentTimelineFilter);
  else if (subTab === 'irregulars') renderIrregularVerbs(irregularVerbsData);
  else if (subTab === 'listen') { if (!listenOrder.length) startGrammarListen(); else renderGrammarListen(); }
}

// ---------- 1. KARIŞAN YAPILAR (GRAMMAR VERSUS) ----------
function renderGrammarVersus() {
  const container = document.getElementById('grammarVersusList');
  if (!container) return;

  container.innerHTML = grammarVersusData.map((item, idx) => `
    <div class="rounded-2xl border border-[#DFDBD2] bg-white shadow-sm overflow-hidden">
      <!-- Card Header -->
      <div class="p-4 sm:p-4.5 bg-[#F7F6F2] border-b border-[#DFDBD2] flex items-center justify-between gap-3 flex-wrap">
        <div class="flex items-center gap-2.5">
          <span class="w-6 h-6 rounded-md bg-[#E5F0F2] border border-[#BBD6DC] text-[#9E3F2E] flex items-center justify-center font-mono text-xs font-semibold">${idx + 1}</span>
          <h3 class="font-serif-hero text-base sm:text-lg font-semibold text-[#142330] tracking-wide">${item.title}</h3>
        </div>
        <span class="text-[10px] font-mono uppercase tracking-wider text-[#945610] bg-[#FDF4E7] px-2.5 py-0.5 rounded-full border border-amber-400/20">${item.badge}</span>
      </div>

      <!-- Comparison Grid -->
      <div class="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
        <!-- Side A -->
        <div class="p-4 rounded-xl bg-[#F7F6F2] border border-[#BBD6DC] space-y-2.5">
          <div class="flex items-center justify-between">
            <span class="font-bold text-[#165B68] font-mono text-sm sm:text-base">${item.sideA.name}</span>
            <span class="text-[10px] font-mono text-[#165B68] uppercase">Biçim A</span>
          </div>
          <p class="text-[#465866] text-xs leading-relaxed">${item.sideA.when}</p>
          <div class="p-2 rounded bg-[#F7F6F2] border border-[#DFDBD2] font-mono text-xs text-[#165B68]">
            ${item.sideA.formula}
          </div>
          <div class="text-[11px] text-[#687885]">
            <strong class="text-[#465866] font-mono">Sinyaller:</strong> ${item.sideA.signals}
          </div>
          <div class="p-2.5 rounded-lg bg-[#E5F0F2] border border-[#BBD6DC] text-xs text-[#142330] flex items-center justify-between gap-2">
            <span>${item.sideA.example}</span>
            <button onclick="speakText(this.dataset.sentence)" data-sentence="${escapeHtmlAttr(item.sideA.example.split('(')[0].trim())}" title="Dinle" class="text-xs text-[#687885] hover:text-[#142330] transition shrink-0 p-1" aria-label="Dinle"><span class="vx-ic vx-ic-speaker" aria-hidden="true"></span></button>
          </div>
        </div>

        <!-- Side B -->
        <div class="p-4 rounded-xl bg-[#F7F6F2] border border-[#E8C2B9] space-y-2.5">
          <div class="flex items-center justify-between">
            <span class="font-bold text-[#9E3F2E] font-mono text-sm sm:text-base">${item.sideB.name}</span>
            <span class="text-[10px] font-mono text-[#9E3F2E] uppercase">Biçim B</span>
          </div>
          <p class="text-[#465866] text-xs leading-relaxed">${item.sideB.when}</p>
          <div class="p-2 rounded bg-[#F7F6F2] border border-[#DFDBD2] font-mono text-xs text-[#9E3F2E]">
            ${item.sideB.formula}
          </div>
          <div class="text-[11px] text-[#687885]">
            <strong class="text-[#465866] font-mono">Sinyaller:</strong> ${item.sideB.signals}
          </div>
          <div class="p-2.5 rounded-lg bg-[#FAEEEC] border border-[#E8C2B9] text-xs text-[#142330] flex items-center justify-between gap-2">
            <span>${item.sideB.example}</span>
            <button onclick="speakText(this.dataset.sentence)" data-sentence="${escapeHtmlAttr(item.sideB.example.split('(')[0].trim())}" title="Dinle" class="text-xs text-[#687885] hover:text-[#142330] transition shrink-0 p-1" aria-label="Dinle"><span class="vx-ic vx-ic-speaker" aria-hidden="true"></span></button>
          </div>
        </div>
      </div>

      <!-- Key Distinction Tip Banner -->
      <div class="px-4 pb-4 sm:px-5 sm:pb-5">
        <div class="p-3 rounded-xl bg-[#FDF4E7] border border-[#EDD0A5] text-xs text-[#945610] flex items-start gap-2.5 leading-relaxed">
          <span class="text-sm shrink-0"></span>
          <div><strong class="font-semibold text-[#945610]">Püf Noktası:</strong> ${item.keyTip}</div>
        </div>
      </div>
    </div>
  `).join('');
}

// ---------- 2. HATA AVCISI (SPOT THE MISTAKE) ----------
function startSpotterGame() {
  spotterIndex = 0;
  spotterScore = 0;
  renderSpotterQuestion();
}

function renderSpotterQuestion() {
  spotterResolved = false;
  const q = spotMistakeData[spotterIndex];
  if (!q) return;

  const currentQEl = document.getElementById('spotterCurrentQ');
  const totalQEl = document.getElementById('spotterTotalQ');
  const lvlEl = document.getElementById('spotterLvlBadge');
  const scoreEl = document.getElementById('spotterScoreCount');
  const feedbackBox = document.getElementById('spotterFeedbackBox');
  const nextBtn = document.getElementById('spotterNextBtn');
  const tokensContainer = document.getElementById('spotterSentenceTokens');

  if (currentQEl) currentQEl.innerText = spotterIndex + 1;
  if (totalQEl) totalQEl.innerText = spotMistakeData.length;
  if (lvlEl) lvlEl.innerText = q.level;
  if (scoreEl) scoreEl.innerText = spotterScore;
  if (feedbackBox) {
    feedbackBox.classList.add('hidden');
    feedbackBox.innerHTML = '';
  }
  if (nextBtn) nextBtn.classList.add('hidden');

  if (tokensContainer) {
    tokensContainer.innerHTML = q.sentence.map((token, idx) => `
      <button onclick="handleSpotterWordClick(${idx})" id="spotter-token-${idx}"
              class="px-2.5 py-1.5 rounded-xl bg-[#F7F6F2] hover:bg-[#0F4550]/20 border border-[#DFDBD2] hover:border-[#BBD6DC] text-[#142330] hover:text-[#142330] transition text-sm sm:text-base active:scale-95">
        ${token}
      </button>
    `).join('');
  }
}

function handleSpotterWordClick(idx) {
  if (spotterResolved) return;
  const q = spotMistakeData[spotterIndex];
  if (!q) return;

  const tokenBtn = document.getElementById('spotter-token-' + idx);
  const feedbackBox = document.getElementById('spotterFeedbackBox');
  const nextBtn = document.getElementById('spotterNextBtn');

  if (idx === q.wrongIndex) {
    // Correct error spotted!
    spotterResolved = true;
    spotterScore++;
    const scoreEl = document.getElementById('spotterScoreCount');
    if (scoreEl) scoreEl.innerText = spotterScore;

    if (tokenBtn) {
      tokenBtn.className = 'px-2.5 py-1.5 rounded-xl vx-ans-ok font-bold text-sm sm:text-base';
    }

    if (feedbackBox) {
      feedbackBox.className = 'p-4 rounded-xl bg-[#EAF5F0] border border-[#B5DEC9] text-xs sm:text-sm space-y-1.5 text-left';
      feedbackBox.innerHTML = `
        <div class="text-[#1B6B4A] font-bold flex items-center gap-1.5 text-sm">
          <span>Harika tespit! Hatalı kelimeyi buldun.</span>
        </div>
        <div class="flex items-center gap-2 text-xs">
          <span class="text-[#B03535] font-mono line-through">${q.sentence[idx]}</span>
          <span class="text-[#687885]"><span class="vx-ic vx-ic-arrow" aria-hidden="true"></span></span>
          <span class="text-[#1B6B4A] font-mono font-bold">${q.correctWord}</span>
        </div>
        <p class="text-[#465866] text-xs leading-relaxed pt-1">${q.explanation}</p>
        ${(typeof GRAMMAR_EXERCISE_LINKS !== 'undefined' && GRAMMAR_EXERCISE_LINKS.sp[q.id]) ? `<div class="pt-1">${grammarLinkChip(GRAMMAR_EXERCISE_LINKS.sp[q.id])}</div>` : ''}
      `;
      feedbackBox.classList.remove('hidden');
    }

    if (nextBtn) nextBtn.classList.remove('hidden');
  } else {
    // Wrong choice
    if (tokenBtn) {
      tokenBtn.className = 'px-2.5 py-1.5 rounded-xl bg-[#E5F0F2] border border-[#165B68] text-[#9E3F2E] text-sm sm:text-base transition';
      setTimeout(() => {
        if (!spotterResolved) {
          tokenBtn.className = 'px-2.5 py-1.5 rounded-xl bg-[#F7F6F2] hover:bg-[#0F4550]/20 border border-[#DFDBD2] hover:border-[#BBD6DC] text-[#142330] hover:text-[#142330] transition text-sm sm:text-base';
        }
      }, 700);
    }

    if (feedbackBox) {
      feedbackBox.className = 'p-3 rounded-xl bg-[#F7F6F2] border border-[#E8C2B9] text-xs text-[#9E3F2E] text-left';
      feedbackBox.innerHTML = `<span>'<strong>${q.sentence[idx]}</strong>' kelimesinde bir hata yok. Cümledeki zaman uyumuna veya yardımcı fiillere dikkat et!</span>`;
      feedbackBox.classList.remove('hidden');
    }
  }
}

function nextSpotterQuestion() {
  if (spotterIndex < spotMistakeData.length - 1) {
    spotterIndex++;
    renderSpotterQuestion();
  } else {
    const feedbackBox = document.getElementById('spotterFeedbackBox');
    if (feedbackBox) {
      feedbackBox.className = 'p-5 rounded-xl bg-[#EAF5F0] border border-[#B5DEC9] text-center space-y-2';
      feedbackBox.innerHTML = `
        <h4 class="font-serif-hero text-xl text-[#1B6B4A] font-semibold">Tüm Hata Avı Tamamlandı!</h4>
        <p class="text-xs text-[#465866]">Skorun: <strong>${spotterScore} / ${spotMistakeData.length}</strong> doğru tespit.</p>
        <button onclick="startSpotterGame()" class="mt-2 px-4 py-2 rounded-lg bg-[#1B6B4A] hover:bg-[#145339] text-white text-xs font-medium transition">
          Baştan Başla
        </button>
      `;
      feedbackBox.classList.remove('hidden');
    }
    const nextBtn = document.getElementById('spotterNextBtn');
    if (nextBtn) nextBtn.classList.add('hidden');
  }
}

// ---------- 3. CÜMLE KURMA (SENTENCE SCRAMBLE) ----------
function startScrambleGame() {
  scrambleIndex = 0;
  scrambleScore = 0;
  renderScrambleQuestion();
}

function renderScrambleQuestion() {
  scrambleChecked = false;
  const q = sentenceScrambleData[scrambleIndex];
  if (!q) return;

  const correctWords = q.correct.trim().split(/\s+/);
  const N = correctWords.length;
  scrambleSlots = new Array(N).fill(null);
  scrambleSlotStatus = new Array(N).fill('neutral');
  scrambleAvailableTokens = shuffleArray([...q.words]);

  const curEl = document.getElementById('scrambleCurrentQ');
  const totEl = document.getElementById('scrambleTotalQ');
  const lvlEl = document.getElementById('scrambleLvlBadge');
  const scoreEl = document.getElementById('scrambleScoreCount');
  const targetTrEl = document.getElementById('scrambleTargetTr');
  const feedbackBox = document.getElementById('scrambleFeedbackBox');
  const checkBtn = document.getElementById('scrambleCheckBtn');
  const nextBtn = document.getElementById('scrambleNextBtn');

  if (curEl) curEl.innerText = scrambleIndex + 1;
  if (totEl) totEl.innerText = sentenceScrambleData.length;
  if (lvlEl) lvlEl.innerText = q.level;
  if (scoreEl) scoreEl.innerText = scrambleScore;
  if (targetTrEl) targetTrEl.innerText = q.tr;
  if (feedbackBox) {
    feedbackBox.classList.add('hidden');
    feedbackBox.innerHTML = '';
  }
  if (checkBtn) checkBtn.classList.remove('hidden');
  if (nextBtn) nextBtn.classList.add('hidden');

  renderScrambleContainers();
}

function renderScrambleContainers() {
  const placedContainer = document.getElementById('scramblePlacedContainer');
  const availContainer = document.getElementById('scrambleAvailableContainer');

  if (placedContainer) {
    placedContainer.innerHTML = scrambleSlots.map((w, idx) => {
      const status = scrambleSlotStatus[idx];
      if (w === null) {
        return `
          <div class="h-11 min-w-[56px] px-3 py-1.5 rounded-xl border-2 border-dashed border-[#C5BFB3] bg-[#F7F6F2] flex items-center justify-center text-xs font-mono text-[#687885] select-none shadow-inner">
            <span>[ ${idx + 1} ]</span>
          </div>
        `;
      }

      if (status === 'correct') {
        return `
          <div class="h-11 px-3.5 py-1.5 rounded-xl border border-[#1B6B4A] bg-[#EAF5F0] text-[#1B6B4A] font-medium text-xs sm:text-sm flex items-center gap-1.5 shadow-md shadow-emerald-950/50 select-none">
            <span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/30 text-[#1B6B4A] font-bold">${idx + 1}</span>
            <span>${escapeHtmlAttr(w)}</span>
            <span class="text-xs"><span class="vx-ic vx-ic-lock" aria-hidden="true"></span></span>
          </div>
        `;
      }

      if (status === 'wrong') {
        return `
          <button type="button" onclick="handleScrambleSlotClick(${idx})" class="h-11 px-3.5 py-1.5 rounded-xl border-2 border-[#165B68] bg-[#E5F0F2] text-[#9E3F2E] font-medium text-xs sm:text-sm flex items-center gap-1.5 shadow-md shadow-rose-950/50 active:scale-95 transition hover:bg-[#165B68] text-white animate-pulse">
            <span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#C45742]/40 text-[#142330] font-bold">${idx + 1}</span>
            <span>${escapeHtmlAttr(w)}</span>
            <span class="text-[10px] opacity-80"><span class="vx-ic vx-ic-close" aria-hidden="true"></span></span>
          </button>
        `;
      }

      return `
        <button type="button" onclick="handleScrambleSlotClick(${idx})" class="h-11 px-3.5 py-1.5 rounded-xl bg-[#165B68] text-white border border-[#165B68] font-medium text-xs sm:text-sm transition hover:bg-[#0F4550] shadow-sm flex items-center gap-1.5 active:scale-95">
          <span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#F7F6F2] text-[#9E3F2E] font-bold">${idx + 1}</span>
          <span>${escapeHtmlAttr(w)}</span>
          <span class="text-[10px] text-[#9E3F2E] opacity-60"><span class="vx-ic vx-ic-close" aria-hidden="true"></span></span>
        </button>
      `;
    }).join('');
  }

  if (availContainer) {
    if (scrambleAvailableTokens.length === 0) {
      availContainer.innerHTML = `<span class="text-xs text-[#687885] italic py-2">Tüm kelimeler yuvalara yerleştirildi. "Kontrol Et" butonuna basarak dizilimi test edin.</span>`;
    } else {
      availContainer.innerHTML = scrambleAvailableTokens.map((w, idx) => `
        <button type="button" onclick="handleScrambleAvailableClick(${idx})"
                class="px-3.5 py-2 rounded-xl bg-[#ECE9E1] hover:bg-[#E3DFD5] border border-[#DFDBD2] hover:border-rose-400 text-[#142330] hover:text-[#142330] font-medium text-xs sm:text-sm transition active:scale-95 shadow-sm">
          ${escapeHtmlAttr(w)}
        </button>
      `).join('');
    }
  }
}

function handleScrambleAvailableClick(idx) {
  if (scrambleChecked) return;
  const emptySlotIdx = scrambleSlots.indexOf(null);
  if (emptySlotIdx === -1) return;

  const word = scrambleAvailableTokens.splice(idx, 1)[0];
  scrambleSlots[emptySlotIdx] = word;
  scrambleSlotStatus[emptySlotIdx] = 'neutral';
  playAudioTone('click');
  triggerHaptic('tap');
  renderScrambleContainers();
}

function handleScrambleSlotClick(idx) {
  if (scrambleChecked) return;
  if (scrambleSlotStatus[idx] === 'correct') return; // Doğrulanmış kelimeler kilitlidir

  const word = scrambleSlots[idx];
  if (!word) return;

  scrambleSlots[idx] = null;
  scrambleSlotStatus[idx] = 'neutral';
  scrambleAvailableTokens.push(word);
  playAudioTone('click');
  triggerHaptic('tap');
  renderScrambleContainers();
}

function resetScrambleSentence() {
  const q = sentenceScrambleData[scrambleIndex];
  if (!q) return;
  scrambleChecked = false;
  const correctWords = q.correct.trim().split(/\s+/);
  scrambleSlots = new Array(correctWords.length).fill(null);
  scrambleSlotStatus = new Array(correctWords.length).fill('neutral');
  scrambleAvailableTokens = shuffleArray([...q.words]);
  const feedbackBox = document.getElementById('scrambleFeedbackBox');
  if (feedbackBox) feedbackBox.classList.add('hidden');
  playAudioTone('click');
  renderScrambleContainers();
}

function checkScrambleSentence() {
  const q = sentenceScrambleData[scrambleIndex];
  if (!q) return;

  const feedbackBox = document.getElementById('scrambleFeedbackBox');
  const checkBtn = document.getElementById('scrambleCheckBtn');
  const nextBtn = document.getElementById('scrambleNextBtn');

  if (scrambleSlots.some(s => s === null)) {
    if (feedbackBox) {
      feedbackBox.className = 'p-3 rounded-xl bg-[#FDF4E7] border border-[#EDD0A5] text-xs text-[#945610] text-left';
      feedbackBox.innerHTML = `<span>Lütfen cümlenin tüm kelimelerini numaralı yuvalara yerleştirin.</span>`;
      feedbackBox.classList.remove('hidden');
    }
    playAudioTone('error');
    triggerHaptic('warning');
    return;
  }

  const correctWords = q.correct.trim().split(/\s+/);
  let allCorrect = true;
  let wrongIndices = [];

  for (let i = 0; i < correctWords.length; i++) {
    if (scrambleSlots[i].toLowerCase() === correctWords[i].toLowerCase()) {
      scrambleSlotStatus[i] = 'correct';
    } else {
      scrambleSlotStatus[i] = 'wrong';
      allCorrect = false;
      wrongIndices.push(i);
    }
  }

  renderScrambleContainers();

  if (allCorrect) {
    scrambleChecked = true;
    scrambleScore++;
    const scoreEl = document.getElementById('scrambleScoreCount');
    if (scoreEl) scoreEl.innerText = scrambleScore;

    playAudioTone('success');
    triggerHaptic('success');
    triggerConfetti();

    if (feedbackBox) {
      feedbackBox.className = 'p-4 rounded-xl bg-[#EAF5F0] border border-[#B5DEC9] text-xs sm:text-sm space-y-1.5 text-left';
      feedbackBox.innerHTML = `
        <div class="text-[#1B6B4A] font-bold flex items-center justify-between">
          <span>Tebrikler! Numaralı tüm yuvalar doğru ve kilitlendi.</span>
          <button onclick="speakText(this.dataset.sentence)" data-sentence="${escapeHtmlAttr(q.correct)}" class="p-1 text-[#465866] hover:text-[#142330] transition" title="Cümleyi Dinle" aria-label="Cümleyi Dinle"><span class="vx-ic vx-ic-speaker" aria-hidden="true"></span></button>
        </div>
        <div class="text-[#142330] font-medium text-sm sm:text-base tracking-wide font-serif-hero">${escapeHtmlAttr(q.correct)}</div>
      `;
      feedbackBox.classList.remove('hidden');
    }

    if (checkBtn) checkBtn.classList.add('hidden');
    if (nextBtn) nextBtn.classList.remove('hidden');
  } else {
    playAudioTone('error');
    triggerHaptic('error');

    let hintMsg = "Kırmızı yanan yuvalardaki kelimelere dokunarak yerlerini değiştirebilirsiniz.";
    if (wrongIndices.includes(0)) {
      hintMsg = "Cümlenin öznesi veya başlangıç kalıbı (1. yuva) hatalı! Doğru başlangıç ögesini yerleştirin.";
    } else if (wrongIndices.includes(correctWords.length - 1)) {
      hintMsg = "Cümle sonundaki zaman zarfı, edat veya nesne ögesinin konumu hatalı!";
    } else {
      hintMsg = "Özne yerinde, ancak yardımcı fiil veya fiil tümleci diziliminde hata var.";
    }

    if (feedbackBox) {
      feedbackBox.className = 'p-3.5 rounded-xl bg-[#E5F0F2] border border-[#BBD6DC] text-xs text-[#9E3F2E] text-left space-y-1';
      feedbackBox.innerHTML = `
        <div class="font-bold flex items-center gap-1.5 text-[#9E3F2E]">
          <span class="vx-ic vx-ic-x-circle" aria-hidden="true"></span> <span>${wrongIndices.length} adet kelimenin yeri hatalı (Kırmızı ile işaretlendi).</span>
        </div>
        <p class="text-[11px] text-[#465866] leading-relaxed">${hintMsg}</p>
        <div class="text-[10px] text-[#9E3F2E] font-mono">İpucu: Yeşil yanan doğru kelimeleriniz kilitlendi; sadece kırmızı yuvalara tıklayıp düzeltin.</div>
      `;
      feedbackBox.classList.remove('hidden');
    }
  }
}

function nextScrambleQuestion() {
  if (scrambleIndex < sentenceScrambleData.length - 1) {
    scrambleIndex++;
    renderScrambleQuestion();
  } else {
    const feedbackBox = document.getElementById('scrambleFeedbackBox');
    if (feedbackBox) {
      feedbackBox.className = 'p-5 rounded-xl bg-[#EAF5F0] border border-[#B5DEC9] text-center space-y-2';
      feedbackBox.innerHTML = `
        <h4 class="font-serif-hero text-xl text-[#1B6B4A] font-semibold">Tüm Cümleler Kuruldu!</h4>
        <p class="text-xs text-[#465866]">Skorun: <strong>${scrambleScore} / ${sentenceScrambleData.length}</strong> doğru cümle.</p>
        <button onclick="startScrambleGame()" class="mt-2 px-4 py-2 rounded-lg bg-[#1B6B4A] hover:bg-[#145339] text-white text-xs font-medium transition">
          Baştan Başla
        </button>
      `;
      feedbackBox.classList.remove('hidden');
    }
  }
}

// ---------- 4. ZAMAN ÇİZELGESİ (TENSE TIMELINE) ----------
function filterTimelinePeriod(period) {
  currentTimelineFilter = period;
  ['all', 'past', 'present', 'future'].forEach(p => {
    const btn = document.getElementById('tlBtn-' + p);
    if (!btn) return;
    const isActive = (p === 'all' && period === 'all') ||
                     (p === 'past' && period === 'Geçmiş') ||
                     (p === 'present' && period === 'Şimdiki / Geniş') ||
                     (p === 'future' && period === 'Gelecek');
    btn.className = isActive ? 'px-2.5 py-1 rounded-lg bg-[#165B68] text-white transition font-medium' :
                               'px-2.5 py-1 rounded-lg text-[#687885] hover:text-[#142330] transition';
  });
  renderTimeline(period);
}

function renderTimeline(period) {
  const grid = document.getElementById('grammarTimelineGrid');
  if (!grid) return;

  const list = (period === 'all') ? tenseTimelineData :
               tenseTimelineData.filter(t => t.period === period);

  grid.innerHTML = list.map(item => `
    <div class="p-4 sm:p-4.5 rounded-2xl bg-white border border-[#DFDBD2] shadow-xs space-y-3 flex flex-col justify-between">
      <div class="space-y-2">
        <div class="flex items-center justify-between">
          <span class="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-[#ECE9E1] border border-[#DFDBD2] text-[#465866]">${item.period}</span>
          <button onclick="speakText(this.dataset.sentence)" data-sentence="${escapeHtmlAttr(item.example)}" title="Örneği Dinle" class="text-xs text-[#687885] hover:text-[#142330] transition p-1" aria-label="Örneği Dinle"><span class="vx-ic vx-ic-speaker" aria-hidden="true"></span></button>
        </div>
        <h4 class="font-serif-hero text-base font-semibold text-[#142330]">${item.name}</h4>
        <div class="p-2 rounded-lg bg-[#F7F6F2] border border-[#E8C2B9] font-mono text-xs text-[#9E3F2E]">
          ${item.formula}
        </div>
        <p class="text-xs text-[#687885] leading-relaxed">${item.usage}</p>
      </div>

      <div class="space-y-1.5 pt-2 border-t border-[#ECE9E1]">
        <div class="text-[10px] font-mono text-[#687885]">
          <strong class="text-[#465866]">Sinyaller:</strong> ${item.signals}
        </div>
        <div class="p-2 rounded bg-[#F7F6F2] border border-white/[0.03] text-xs text-[#142330] italic font-serif-hero">
          "${item.example}"
        </div>
      </div>
    </div>
  `).join('');
}

// ==================== GRAMER ÖĞRENME ALANI (liste + ders sayfası + mini test) ====================
const STORAGE_GRAMMAR_PROGRESS_KEY = 'voxlearn_grammar_progress_v1';
const STORAGE_GRAMMAR_LAST_KEY = 'voxlearn_grammar_last_v1';
let grammarSearchQuery = '';
let grammarOpenLessonId = null;
let grammarHideTr = false;
let grammarQuizState = {};      // { [index]: seçilen seçenek }
let grammarLessonPopSkip = false;

function gEsc(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function getGrammarProgress() {
  try { return JSON.parse(localStorage.getItem(STORAGE_GRAMMAR_PROGRESS_KEY) || '{}') || {}; } catch (e) { return {}; }
}
function saveGrammarProgress(p) {
  try { localStorage.setItem(STORAGE_GRAMMAR_PROGRESS_KEY, JSON.stringify(p)); } catch (e) {}
}
function findGrammarTopic(id) {
  for (const lvl of ['A1', 'A2', 'B1', 'B2', 'C1']) {
    const list = grammarTopicsData[lvl] || [];
    const idx = list.findIndex(t => t.id === id);
    if (idx >= 0) return { topic: list[idx], lvl, idx, list };
  }
  return null;
}

function setGrammarLevel(lvl) {
  grammarActiveLevel = lvl;
  const badge = document.getElementById('grammarLevelBadge');
  if (badge) badge.innerText = lvl;
  ['A1', 'A2', 'B1', 'B2', 'C1'].forEach(l => {
    const btn = document.getElementById('gLvl-' + l);
    if (btn) {
      btn.className = l === lvl
        ? 'px-3 py-1.5 rounded-lg bg-[#165B68] text-white border border-[#165B68] font-medium transition flex items-center gap-1.5 shadow-sm'
        : 'px-3 py-1.5 rounded-lg bg-[#F7F6F2] text-[#687885] hover:text-[#142330] border border-[#DFDBD2] transition flex items-center gap-1.5';
    }
  });
  grammarExpandedTopics = new Set();
  renderGrammarTopics();
}

// Eski çağrılarla uyum: konuya tıklamak artık ders sayfasını açar
function toggleGrammarTopic(id) { openGrammarLesson(id); }

function setGrammarSearch(q) {
  grammarSearchQuery = q || '';
  renderGrammarTopicList();
}

function renderGrammarTopics() {
  if (grammarOpenLessonId) { renderGrammarLesson(); return; }
  const listView = document.getElementById('grammarListView');
  const lessonView = document.getElementById('grammarLessonView');
  if (listView) listView.classList.remove('hidden');
  if (lessonView) lessonView.classList.add('hidden');
  const mixView = document.getElementById('grammarMixView');
  if (mixView) mixView.classList.add('hidden');
  renderGrammarLearnHead();
  renderGrammarTopicList();
}

function renderGrammarLearnHead() {
  const head = document.getElementById('grammarLearnHead');
  if (!head) return;
  const levels = ['A1', 'A2', 'B1', 'B2', 'C1'];
  const lvlStats = levels.map(l => ({ l, total: (grammarTopicsData[l] || []).length }));
  let last = null;
  try { last = localStorage.getItem(STORAGE_GRAMMAR_LAST_KEY); } catch (e) {}
  const lastInfo = last ? findGrammarTopic(last) : null;
  const activeInput = document.activeElement && document.activeElement.id === 'grammarSearchInput';

  head.innerHTML = `
    <div class="rounded-2xl border border-[#DFDBD2] bg-[#F7F6F2] p-3.5 sm:p-4 space-y-3">
      <div class="text-[13px] text-[#465866] leading-relaxed">Bir konuya gir: kuralı oku, örnekleri dinle, mini testi çöz, sonra <b class="text-[#142330]">Üret</b> bölümünde kendin yaz. Unuttuğunda dönüp bak; ilerleme tutulmaz.</div>
      <div class="grid grid-cols-5 gap-1.5">
        ${lvlStats.map(s => `
          <button type="button" onclick="setGrammarLevel('${s.l}')" class="text-center rounded-xl px-2 py-2 border ${s.l === grammarActiveLevel ? 'border-[#BBD6DC] bg-[#E5F0F2]' : 'border-[#DFDBD2] bg-[#F7F6F2]'}">
            <div class="text-sm font-mono text-[#142330] font-semibold">${s.l}</div>
            <div class="text-[11px] text-[#687885]">${s.total} konu</div>
          </button>`).join('')}
      </div>
      ${lastInfo ? `
        <button type="button" onclick="openGrammarLesson('${lastInfo.topic.id}')" class="w-full flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 bg-[#E5F0F2] border border-[#BBD6DC] text-left">
          <span class="min-w-0"><span class="block text-[11px] font-mono uppercase tracking-wider text-[#9E3F2E]">Son baktığın · ${lastInfo.lvl}</span><span class="block text-sm text-[#142330] font-medium truncate">${gEsc(lastInfo.topic.title)}</span></span>
          <span class="text-[#9E3F2E] shrink-0 text-sm">Aç →</span>
        </button>` : ''}
      <button type="button" onclick="openGrammarMix()" class="w-full flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 bg-[#FDF4E7] border border-[#EDD0A5] text-[#945610] text-sm font-medium">Karışık tekrar</button>
      <div class="relative">
        <input id="grammarSearchInput" type="search" value="${escapeHtmlAttr(grammarSearchQuery)}" oninput="setGrammarSearch(this.value)" placeholder="Konu ara: since, passive, koşul, -mişti…" class="w-full rounded-xl bg-[#F7F6F2] border border-[#DFDBD2] px-3.5 py-2.5 text-sm text-[#142330] placeholder-[#687885] focus:outline-none focus:border-[#BBD6DC]">
      </div>
    </div>`;
  if (activeInput) {
    const inp = document.getElementById('grammarSearchInput');
    if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
  }
}

function grammarTopicMatches(t, q) {
  const hay = [t.title, t.desc, t.usage, t.ozet, t.tr, (t.sinyal || []).join(' '), t.formula].join(' ').toLocaleLowerCase('tr');
  return q.split(/\s+/).filter(Boolean).every(w => hay.includes(w));
}

function renderGrammarTopicList() {
  const container = document.getElementById('grammarTopicsList');
  const countEl = document.getElementById('grammarTopicCount');
  if (!container) return;
  const q = grammarSearchQuery.trim().toLocaleLowerCase('tr');
  let items;
  if (q) {
    items = [];
    ['A1', 'A2', 'B1', 'B2', 'C1'].forEach(l => (grammarTopicsData[l] || []).forEach((t, i) => {
      if (grammarTopicMatches(t, q)) items.push({ t, l, i });
    }));
    if (countEl) countEl.innerText = items.length + ' sonuç (tüm seviyeler)';
  } else {
    items = (grammarTopicsData[grammarActiveLevel] || []).map((t, i) => ({ t, l: grammarActiveLevel, i }));
    if (countEl) countEl.innerText = items.length + ' konu';
  }
  if (!items.length) {
    container.innerHTML = `<div class="vx-empty rounded-2xl border border-[#DFDBD2]"><span class="vx-ic vx-ic-search" aria-hidden="true"></span><p class="vx-empty__title">Eşleşen konu yok</p><p class="vx-empty__text">Konunun Türkçe ya da İngilizce adının bir kısmını yazmayı dene.</p></div>`;
    return;
  }
  container.innerHTML = `<div class="bg-white border border-[#DFDBD2] rounded-2xl divide-y divide-[#ECE9E1] overflow-hidden">` + items.map(({ t, l, i }) => {
    const nQ = (t.test || []).length;
    return `
      <button type="button" id="${t.id}" onclick="openGrammarLesson('${t.id}')" class="w-full text-left bg-white hover:bg-[#F7F6F2] transition p-4 sm:px-5 flex items-start gap-3.5">
        <span class="w-8 h-8 rounded-lg bg-[#ECE9E1] border border-[#DFDBD2] text-[#687885] flex items-center justify-center font-mono text-xs font-semibold shrink-0">${i + 1}</span>
        <span class="min-w-0 flex-1">
          <span class="flex items-start justify-between gap-2">
            <span class="text-[15px] sm:text-base font-semibold text-[#142330] leading-snug">${gEsc(t.title)}</span>
            ${q ? `<span class="text-[11px] font-mono text-[#9E3F2E] px-1.5 py-0.5 rounded bg-[#E5F0F2] border border-[#E8C2B9] shrink-0">${l}</span>` : ''}
          </span>
          <span class="block text-[13px] text-[#687885] leading-relaxed mt-1 line-clamp-2">${gEsc(t.ozet || t.desc)}</span>
          <span class="flex flex-wrap items-center gap-1.5 mt-2">
          </span>
        </span>
        <span class="text-[#687885] text-lg leading-none shrink-0 mt-1">›</span>
      </button>`;
  }).join('') + `</div>`;
}

function openGrammarLesson(id, fromPop) {
  const info = findGrammarTopic(id);
  if (!info) return;
  if (info.lvl !== grammarActiveLevel) setGrammarLevelSilently(info.lvl);
  const wasOpen = !!grammarOpenLessonId;
  grammarOpenLessonId = id;
  grammarQuizState = {};
  grammarProduceState = {};
  grammarOwnState = { val: '', sonuc: null };
  grammarMixOpen = false;
  const mixV = document.getElementById('grammarMixView');
  if (mixV) mixV.classList.add('hidden');
  grammarExpandedTopics = new Set([id]);
  try { localStorage.setItem(STORAGE_GRAMMAR_LAST_KEY, id); } catch (e) {}
  const prog = getGrammarProgress();
  prog[id] = Object.assign({}, prog[id], { seen: Date.now() });
  saveGrammarProgress(prog);
  // Telefonun geri tuşu dersi kapatıp listeye dönsün
  if (!fromPop) {
    try {
      if (!wasOpen) history.pushState({ voxGrammar: id }, '');
      else history.replaceState({ voxGrammar: id }, '');
    } catch (e) {}
  }
  renderGrammarLesson();
  const lv = document.getElementById('grammarLessonView');
  if (lv) { const off = vxStickyTopOffset() + 12; window.scrollTo({ top: Math.max(0, lv.getBoundingClientRect().top + window.scrollY - off), behavior: 'auto' }); }
  if (typeof triggerHaptic === 'function') triggerHaptic('tap');
}

function setGrammarLevelSilently(lvl) {
  grammarActiveLevel = lvl;
  const badge = document.getElementById('grammarLevelBadge');
  if (badge) badge.innerText = lvl;
  ['A1', 'A2', 'B1', 'B2', 'C1'].forEach(l => {
    const btn = document.getElementById('gLvl-' + l);
    if (btn) btn.className = l === lvl
      ? 'px-3 py-1.5 rounded-lg bg-[#165B68] text-white border border-[#165B68] font-medium transition flex items-center gap-1.5 shadow-sm'
      : 'px-3 py-1.5 rounded-lg bg-[#F7F6F2] text-[#687885] hover:text-[#142330] border border-[#DFDBD2] transition flex items-center gap-1.5';
  });
}

function closeGrammarLesson(fromPop) {
  const id = grammarOpenLessonId;
  grammarOpenLessonId = null;
  grammarExpandedTopics = new Set();
  if (!fromPop) {
    try {
      if (history.state && history.state.voxGrammar) { grammarLessonPopSkip = true; history.back(); }
    } catch (e) {}
  }
  renderGrammarTopics();
  if (id) setTimeout(() => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ block: 'center' });
  }, 30);
}

window.addEventListener('popstate', (e) => {
  if (grammarLessonPopSkip) { grammarLessonPopSkip = false; return; }
  const st = e.state || {};
  const peekM = document.getElementById('grammarPeekModal');
  if (peekM && !peekM.classList.contains('hidden') && !st.voxPeek) { closeGrammarPeek(true); return; }
  if (typeof grammarMixOpen !== 'undefined' && grammarMixOpen && !st.voxGrammarMix) { closeGrammarMix(true); return; }
  if (st.voxGrammar && st.voxGrammar !== grammarOpenLessonId) {
    openGrammarLesson(st.voxGrammar, true);
  } else if (!st.voxGrammar && grammarOpenLessonId) {
    closeGrammarLesson(true);
  }
});

function toggleGrammarHideTr() {
  grammarHideTr = !grammarHideTr;
  renderGrammarLesson(true);
}

function revealGrammarTr(el) {
  if (el) el.classList.toggle('g-tr-hidden');
}

function answerGrammarQuiz(qi, oi) {
  const info = findGrammarTopic(grammarOpenLessonId);
  if (!info || grammarQuizState[qi] != null) return;
  grammarQuizState[qi] = oi;
  const t = info.topic;
  const total = (t.test || []).length;
  const answered = Object.keys(grammarQuizState).length;
  const correct = (t.test || []).filter((q, i) => grammarQuizState[i] === q.c).length;
  if (typeof triggerHaptic === 'function') triggerHaptic(t.test[qi].c === oi ? 'success' : 'error');
  renderGrammarQuiz();
}

function resetGrammarQuiz() {
  grammarQuizState = {};
  renderGrammarQuiz();
}

function grammarScrollTo(anchor) {
  const el = document.getElementById(anchor);
  const bar = document.getElementById('gLessonBar');
  const off = bar ? bar.getBoundingClientRect().height + (parseFloat(bar.style.top) || 0) + 12 : 120;
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - off, behavior: 'smooth' });
}

function renderGrammarQuiz() {
  const box = document.getElementById('gQuizBox');
  const info = findGrammarTopic(grammarOpenLessonId);
  if (!box || !info) return;
  const t = info.topic;
  const qs = t.test || [];
  const answered = Object.keys(grammarQuizState).length;
  const correct = qs.filter((q, i) => grammarQuizState[i] === q.c).length;
  box.innerHTML = qs.map((q, qi) => {
    const sel = grammarQuizState[qi];
    const done = sel != null;
    const filled = done ? gEsc(q.s).replace('___', `<span class="px-1 rounded ${sel === q.c ? 'bg-[#EAF5F0] text-[#1B6B4A]' : 'bg-[#EAF5F0] text-[#1B6B4A]'} font-semibold">${gEsc(q.o[q.c])}</span>`)
      : gEsc(q.s).replace('___', '<span class="inline-block min-w-[3.5rem] border-b-2 border-[#165B68] mx-0.5">&nbsp;</span>');
    return `
      <div class="rounded-xl border ${done ? (sel === q.c ? 'border-[#B5DEC9]' : 'border-[#BBD6DC]') : 'border-[#DFDBD2]'} bg-[#F7F6F2] p-3 sm:p-3.5 space-y-2.5">
        <div class="text-[15px] text-[#142330] leading-relaxed"><span class="font-mono text-xs text-[#687885] mr-1">${qi + 1}.</span> ${filled}</div>
        <div class="flex flex-wrap gap-2">
          ${q.o.map((o, oi) => {
            let cls = 'bg-[#ECE9E1] border-[#DFDBD2] text-[#142330]';
            if (done && oi === q.c) cls = 'bg-[#EAF5F0] border-[#B5DEC9] text-[#1B6B4A]';
            else if (done && oi === sel) cls = 'bg-[#FAEEEC] border-[#BBD6DC] text-[#9E3F2E] line-through';
            else if (done) cls = 'bg-[#F7F6F2] border-[#ECE9E1] text-[#687885]';
            return `<button type="button" ${done ? 'disabled' : ''} onclick="answerGrammarQuiz(${qi}, ${oi})" class="px-3 py-2 min-h-[40px] rounded-lg border text-sm text-left ${cls}">${gEsc(o)}</button>`;
          }).join('')}
        </div>
        ${done ? `<div class="text-[13px] leading-relaxed ${sel === q.c ? 'text-[#1B6B4A]' : 'text-[#9E3F2E]'}">${sel === q.c ? '✓ Doğru.' : '✗ Doğrusu: ' + gEsc(q.o[q.c]) + '.'} <span class="text-[#465866]">${gEsc(q.n)}</span></div>` : ''}
      </div>`;
  }).join('') + (answered === qs.length && qs.length ? `
    <div class="rounded-xl p-3.5 border ${correct === qs.length ? 'border-[#B5DEC9] bg-[#EAF5F0]' : 'border-[#EDD0A5] bg-[#FDF4E7]'} flex flex-wrap items-center justify-between gap-2">
      <div class="text-sm text-[#142330]"><b>${correct}/${qs.length}</b> doğru. ${correct === qs.length ? 'Hepsi doğru.' : 'Yanlışların açıklamasını oku; istediğin zaman tekrar çöz.'}</div>
      <div class="flex gap-2">
        <button type="button" onclick="resetGrammarQuiz()" class="px-3 py-2 rounded-lg border border-[#DFDBD2] bg-[#ECE9E1] text-sm text-[#142330]">Tekrar çöz</button>
      </div>
    </div>` : '');
}

function renderGrammarLesson(keepScroll) {
  const listView = document.getElementById('grammarListView');
  const view = document.getElementById('grammarLessonView');
  const info = findGrammarTopic(grammarOpenLessonId);
  if (!view || !info) { grammarOpenLessonId = null; renderGrammarTopics(); return; }
  if (listView) listView.classList.add('hidden');
  view.classList.remove('hidden');
  const { topic: t, lvl, idx, list } = info;
  const prev = list[idx - 1], next = list[idx + 1];
  const mistakes = [t.mistake].concat(t.hatalar || []).filter(Boolean).map(m => m.wrong ? { y: m.wrong, d: m.correct, n: m.note } : m);
  const H = (anchor, num, title, color) => `<h3 id="${anchor}" class="flex items-center gap-2 text-[13px] font-mono uppercase tracking-wider ${color || 'text-[#9E3F2E]'} font-semibold scroll-mt-28"><span class="w-6 h-6 rounded-md bg-[#ECE9E1] border border-[#DFDBD2] flex items-center justify-center text-[11px] text-[#142330]">${num}</span>${title}</h3>`;
  const card = 'rounded-2xl border border-[#DFDBD2] bg-white p-4 sm:p-5 space-y-3';
  const y = keepScroll ? window.scrollY : null;

  view.innerHTML = `
    <div class="space-y-4 text-[15px] leading-relaxed text-[#142330]">
      <!-- Üst çubuk: geri + gezinme -->
      <div id="gLessonBar" class="sticky z-30 -mx-1 px-1 py-2 bg-[#F7F6F2] border-b border-[#DFDBD2]" style="top: ${vxStickyTopOffset()}px">
        <div class="flex items-center gap-2">
          <button type="button" onclick="closeGrammarLesson()" class="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-xl bg-[#ECE9E1] border border-[#DFDBD2] text-sm text-[#142330] font-medium">← Konular</button>
          <div class="min-w-0 flex-1">
            <div class="text-[11px] font-mono text-[#687885]">${lvl} · ${idx + 1}/${list.length}</div>
            <div class="text-sm font-semibold text-[#142330] truncate">${gEsc(t.title)}</div>
          </div>
        </div>
        <div class="flex gap-1.5 overflow-x-auto scrollbar-none mt-2 text-xs">
          ${[['g-ozet', 'Özet'], ['g-kural', 'Kural'], ['g-tr', 'Türkçe farkı'], ['g-ornek', 'Örnekler'], ['g-incelik', 'İncelikler'], ['g-hata', 'Hatalar'], ['g-test', 'Test'], ['g-uret', 'Üret']]
            .map(([a, n]) => `<button type="button" onclick="grammarScrollTo('${a}')" class="shrink-0 px-2.5 py-1.5 rounded-lg bg-[#F7F6F2] border border-[#DFDBD2] text-[#465866]">${n}</button>`).join('')}
        </div>
      </div>

      <!-- Başlık + özet -->
      <div id="g-ozet" class="rounded-2xl border border-[#BBD6DC] bg-[#F7F6F2] p-4 sm:p-5 space-y-2 scroll-mt-28">
        ${t.ozet ? `<p class="text-base sm:text-lg text-[#142330] leading-relaxed"><span class="text-[#9E3F2E] font-semibold">Ana fikir:</span> ${gEsc(t.ozet)}</p>` : ''}
        ${t.ozet ? '' : `<p class="text-[#465866]">${gEsc(t.desc)}</p>`}
      </div>

      <!-- 1. Ne zaman -->
      <div class="${card}">
        ${H('g-ne-zaman', 1, 'Ne zaman kullanılır?', 'text-[#945610]')}
        <div class="text-[#142330]">${gEsc(t.usage).replace(/\n/g, '<br>')}</div>
        ${(t.sinyal || []).length ? `
          <div class="pt-1">
            <div class="flex flex-wrap gap-1.5">${t.sinyal.map(s => `<span class="px-2 py-1 rounded-lg bg-[#FDF4E7] border border-[#EDD0A5] text-[#945610] text-[13px]">${gEsc(s)}</span>`).join('')}</div>
          </div>` : ''}
      </div>

      <!-- 2. Kural -->
      <div class="${card}">
        ${H('g-kural', 2, 'Kural / yapı')}
        <pre class="font-mono text-[13px] sm:text-sm text-[#142330] whitespace-pre-wrap leading-relaxed bg-[#F7F6F2] border border-[#E8C2B9] rounded-xl p-3 overflow-x-auto">${gEsc(t.formula)}</pre>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
          <div class="p-2.5 rounded-lg bg-[#EAF5F0] border border-[#B5DEC9]"><div class="text-[#1B6B4A] font-semibold text-[11px] font-mono uppercase">(+) Olumlu</div><div class="text-[#142330] mt-0.5">${gEsc(t.forms.positive)}</div></div>
          <div class="p-2.5 rounded-lg bg-[#FAEEEC] border border-[#E8C2B9]"><div class="text-[#B03535] font-semibold text-[11px] font-mono uppercase">(−) Olumsuz</div><div class="text-[#142330] mt-0.5">${gEsc(t.forms.negative)}</div></div>
          <div class="p-2.5 rounded-lg bg-[#E5F0F2] border border-[#BBD6DC]"><div class="text-[#165B68] font-semibold text-[11px] font-mono uppercase">(?) Soru</div><div class="text-[#142330] mt-0.5">${gEsc(t.forms.question)}</div></div>
        </div>
      </div>

      <!-- 3. Türkçe ile farkı -->
      ${t.tr ? `
      <div class="${card}">
        ${H('g-tr', 3, 'Türkçe ile farkı', 'text-[#165B68]')}
        <p>${gEsc(t.tr)}</p>
      </div>` : ''}

      <!-- 4. Örnekler -->
      <div class="${card}">
        <div class="flex items-center justify-between gap-2">
          ${H('g-ornek', 4, 'Örnek cümleler', 'text-[#1B6B4A]')}
          <button type="button" onclick="toggleGrammarHideTr()" class="shrink-0 px-2.5 py-1.5 rounded-lg border text-xs ${grammarHideTr ? 'border-[#B5DEC9] bg-[#EAF5F0] text-[#1B6B4A]' : 'border-[#DFDBD2] bg-[#ECE9E1] text-[#465866]'}">${grammarHideTr ? 'Türkçe gizli' : 'Türkçeyi gizle'}</button>
        </div>
        <div class="space-y-2">
          ${t.examples.map(ex => `
            <div class="p-3 rounded-xl bg-[#F7F6F2] border border-[#ECE9E1] flex items-start justify-between gap-3">
              <div class="min-w-0">
                <div class="font-medium text-[#142330]">${gEsc(ex.en)}</div>
                <div onclick="revealGrammarTr(this)" class="text-[#687885] text-sm mt-0.5 ${grammarHideTr ? 'g-tr-hidden' : ''}">${gEsc(ex.tr)}</div>
              </div>
              <button type="button" onclick="speakText(this.dataset.sentence)" data-sentence="${escapeHtmlAttr(ex.en)}" aria-label="Dinle" class="w-10 h-10 rounded-lg bg-[#ECE9E1] border border-[#DFDBD2] text-[#142330] shrink-0 flex items-center justify-center"><span class="vx-ic vx-ic-speaker" aria-hidden="true"></span></button>
            </div>`).join('')}
        </div>
      </div>

      <!-- 5. İncelikler -->
      ${(t.incelik || []).length ? `
      <div class="${card}">
        ${H('g-incelik', 5, 'İncelikler', 'text-[#4B3F72]')}
        <ul class="space-y-2">${t.incelik.map(x => `<li class="flex gap-2"><span class="text-[#4B3F72] shrink-0">•</span><span>${gEsc(x)}</span></li>`).join('')}</ul>
      </div>` : ''}

      <!-- 6. Sık hatalar -->
      <div class="${card}">
        ${H('g-hata', 6, 'Sık yapılan hatalar')}
        <div class="space-y-2.5">
          ${mistakes.map(m => `
            <div class="rounded-xl border border-[#DFDBD2] bg-[#F7F6F2] p-3 space-y-1.5">
              <div class="text-[#9E3F2E]"><span class="font-bold">✗</span> <span class="line-through decoration-rose-400/60">${gEsc(m.y)}</span></div>
              <div class="text-[#1B6B4A]"><span class="font-bold">✓</span> ${gEsc(m.d)}</div>
              <div class="text-[13px] text-[#687885]">${gEsc(m.n)}</div>
            </div>`).join('')}
        </div>
      </div>

      <!-- 7. Mini test -->
      ${(t.test || []).length ? `
      <div class="${card}">
        <div class="flex items-center justify-between gap-2">
          ${H('g-test', 7, 'Mini test', 'text-[#945610]')}
        </div>
        <div id="gQuizBox" class="space-y-2.5"></div>
      </div>` : ''}

      <!-- 8. Üret: çeviri + kendi cümlen -->
      ${(typeof GRAMMAR_PRODUCE !== 'undefined' && GRAMMAR_PRODUCE[t.id]) ? `
      <div class="${card}">
        ${H('g-uret', 8, 'Üret', 'text-[#1B6B4A]')}
        <div id="gProduceBox" class="space-y-3"></div>
      </div>` : ''}

      <!-- İlgili + önceki/sonraki -->
      <div class="${card}">
        ${(t.ilgili || []).length ? `
          <div>
            <div class="text-xs text-[#687885] mb-1.5">İlgili konular</div>
            <div class="flex flex-wrap gap-1.5">${t.ilgili.map(r => { const ri = findGrammarTopic(r); return ri ? `<button type="button" onclick="openGrammarLesson('${r}')" class="px-2.5 py-1.5 rounded-lg bg-[#F7F6F2] border border-[#DFDBD2] text-[13px] text-[#142330]"><span class="font-mono text-[10px] text-[#9E3F2E] mr-1">${ri.lvl}</span>${gEsc(ri.topic.title)}</button>` : ''; }).join('')}</div>
          </div>` : ''}
        <div class="grid grid-cols-2 gap-2 pt-1">
          ${prev ? `<button type="button" onclick="openGrammarLesson('${prev.id}')" class="text-left p-3 rounded-xl bg-[#F7F6F2] border border-[#DFDBD2]"><div class="text-[11px] text-[#687885]">← Önceki</div><div class="text-[13px] text-[#142330] line-clamp-2">${gEsc(prev.title)}</div></button>` : '<div></div>'}
          ${next ? `<button type="button" onclick="openGrammarLesson('${next.id}')" class="text-right p-3 rounded-xl bg-[#F7F6F2] border border-[#DFDBD2]"><div class="text-[11px] text-[#687885]">Sonraki →</div><div class="text-[13px] text-[#142330] line-clamp-2">${gEsc(next.title)}</div></button>` : `<button type="button" onclick="closeGrammarLesson()" class="text-right p-3 rounded-xl bg-[#F7F6F2] border border-[#DFDBD2]"><div class="text-[11px] text-[#687885]">Seviye bitti</div><div class="text-[13px] text-[#142330]">Konu listesine dön</div></button>`}
        </div>
      </div>
    </div>`;
  renderGrammarQuiz();
  renderGrammarProduce();
  if (y != null) window.scrollTo(0, y);
}

// ==================== GRAMER KONTROL MOTORU (üretim, gözlük, ortak) ====================
let __gramForms = null;
function grammarVerbForms() {
  if (__gramForms) return __gramForms;
  const v2 = new Set(), v3 = new Set(), v1 = new Set();
  const list = (typeof irregularVerbsData !== 'undefined' && Array.isArray(irregularVerbsData)) ? irregularVerbsData : [];
  list.forEach(it => {
    const a = String(it.v1 || '').toLowerCase().split(/\s*\/\s*/);
    const b = String(it.v2 || '').toLowerCase().split(/\s*\/\s*/);
    const c = String(it.v3 || '').toLowerCase().split(/\s*\/\s*/);
    a.forEach(x => x && v1.add(x.trim()));
    b.forEach(x => x && v2.add(x.trim()));
    c.forEach(x => x && v3.add(x.trim()));
  });
  const clean = s => [...s].filter(w => /^[a-z]+$/.test(w));
  const ambiguous = new Set(['lay', 'saw', 'found', 'fell', 'wound', 'bore', 'ground', 'rose', 'left', 'lit', 'bit', 'felt', 'meant', 'read', 'set', 'let', 'put', 'cut', 'hit', 'cost', 'shut', 'hurt', 'quit', 'spread', 'bet', 'burst', 'cast', 'fit', 'split', 'upset', 'broadcast', 'forecast', 'beat', 'become', 'come', 'run', 'overcome', 'outrun', 'was', 'were', 'been', 'be']);
  const v2only = clean(v2).filter(w => !v1.has(w) && !v3.has(w) && !ambiguous.has(w));
  const v3only = clean(v3).filter(w => !v1.has(w) && !v2.has(w) && !ambiguous.has(w));
  const alt = arr => arr.sort((x, y) => y.length - x.length).join('|');
  __gramForms = {
    V3: `(?:\\w+ed|${alt(clean(v3))})`,
    V2: `(?:\\w+ed|${alt(clean(v2))})`,
    VING: `(?:\\w+ing)`,
    V2only: `(?:${alt(v2only) || 'zzzz'})`,
    V3only: `(?:${alt(v3only) || 'zzzz'})`
  };
  return __gramForms;
}

const __gramReCache = {};
function grammarRe(src, flags) {
  const key = flags + '|' + src;
  if (key in __gramReCache) return __gramReCache[key];
  const f = grammarVerbForms();
  const full = String(src).replace(/\{(V3only|V2only|V3|V2|VING)\}/g, (_, k) => f[k]);
  let re = null;
  try { re = new RegExp(full, flags); } catch (e) { re = null; }
  __gramReCache[key] = re;
  return re;
}

function grammarSplitSentences(text) {
  return String(text || '').replace(/\s+/g, ' ').trim()
    .split(/(?<=[.!?])\s+(?=["“‘(]?[A-Z0-9])/)
    .map(s => s.trim()).filter(Boolean);
}

function grammarNormalize(text) {
  return ' ' + String(text || '').toLowerCase()
    .replace(/[’‘`´]/g, "'").replace(/[“”]/g, '"')
    .replace(/\bwon't\b/g, 'will not').replace(/\bcan't\b/g, 'cannot').replace(/\bcannot\b/g, 'can not')
    .replace(/\bshan't\b/g, 'shall not').replace(/n't\b/g, ' not')
    .replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will')
    .replace(/'d\b/g, ' d').replace(/'s\b/g, ' s')
    .replace(/\bneighbour/g, 'neighbor').replace(/\b(realise|realised)\b/g, m => m.replace('s', 'z'))
    .replace(/\be-mail\b/g, 'email')
    .replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim() + ' ';
}

// Tek cümle/metin üzerinde genel hata kurallarını çalıştırır
function grammarFindErrors(text) {
  const out = [];
  const seen = new Set();
  const rules = (typeof GRAMMAR_ERROR_RULES !== 'undefined') ? GRAMMAR_ERROR_RULES : [];
  grammarSplitSentences(text).forEach(sent => {
    rules.forEach((r, ri) => {
      const re = grammarRe(r.re, 'i');
      if (!re) return;
      const m = sent.match(re);
      if (!m) return;
      if (r.disla) { const d = grammarRe(r.disla, 'i'); if (d && d.test(m[0])) return; }
      const k = ri + '|' + m[0].toLowerCase();
      if (seen.has(k)) return;
      seen.add(k);
      out.push({ parca: m[0].trim(), mesaj: r.mesaj, konu: r.konu });
    });
  });
  return out;
}

// Konunun hedef yapısı cümlede var mı?
function grammarFindTarget(topicId, text) {
  const p = (typeof GRAMMAR_PRODUCE !== 'undefined') ? GRAMMAR_PRODUCE[topicId] : null;
  if (!p || !p.hedef) return { var: true, bulunan: null, ad: '' };
  const sents = grammarSplitSentences(text);
  for (const h of p.hedef) {
    const re = grammarRe(h.re, 'i');
    if (!re) continue;
    for (const s of sents) {
      const m = s.match(re);
      if (m) return { var: true, bulunan: m[0].trim(), ad: h.ad };
    }
  }
  return { var: false, bulunan: null, ad: p.hedef.map(h => h.ad).join(' ya da ') };
}

// Kullanıcı çevirisini kabul edilen cevaplarla karşılaştırır
function grammarCompareTranslation(user, accepted) {
  const nu = grammarNormalize(user);
  const list = (accepted || []).map(a => ({ raw: a, n: grammarNormalize(a) }));
  if (list.some(a => a.n === nu)) return { tam: true, en_yakin: list.find(a => a.n === nu).raw, fark: [] };
  const uw = nu.trim().split(' ');
  let best = null;
  list.forEach(a => {
    const aw = a.n.trim().split(' ');
    const d = grammarWordDiff(uw, aw);
    if (!best || d.cost < best.cost) best = { raw: a.raw, cost: d.cost, ops: d.ops };
  });
  return { tam: false, en_yakin: best ? best.raw : (accepted || [])[0], fark: best ? best.ops : [], cost: best ? best.cost : 99 };
}

// Kelime düzeyinde fark (Levenshtein + işlem listesi)
function grammarWordDiff(a, b) {
  const n = a.length, m = b.length;
  const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = 0; i <= n; i++) dp[i][0] = i;
  for (let j = 0; j <= m; j++) dp[0][j] = j;
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
    dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  }
  const ops = [];
  let i = n, j = m;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && a[i - 1] === b[j - 1] && dp[i][j] === dp[i - 1][j - 1]) { ops.unshift({ t: '=', w: b[j - 1] }); i--; j--; }
    else if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + 1) { ops.unshift({ t: '~', w: b[j - 1], u: a[i - 1] }); i--; j--; }
    else if (j > 0 && dp[i][j] === dp[i][j - 1] + 1) { ops.unshift({ t: '+', w: b[j - 1] }); j--; }
    else { ops.unshift({ t: '-', u: a[i - 1] }); i--; }
  }
  return { cost: dp[n][m], ops };
}

// Okuma metninde yapıları bulur → [{ s, e, konu, ad, renk }]
function grammarDetectSpans(text) {
  const rules = (typeof GRAMMAR_DETECT !== 'undefined') ? GRAMMAR_DETECT : [];
  const spans = [];
  const taken = new Uint8Array(text.length + 1);
  const sentenceAt = (i) => {
    let a = i, b = i;
    while (a > 0 && !/[.!?]/.test(text[a - 1])) a--;
    while (b < text.length && !/[.!?]/.test(text[b])) b++;
    return text.slice(a, b + 1);
  };
  rules.forEach(r => {
    const re = grammarRe(r.re, 'g');
    if (!re) return;
    const dis = r.disla ? grammarRe(r.disla, 'i') : null;
    const sart = r.sart ? grammarRe(r.sart, 'i') : null;
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(text))) {
      if (!m[0]) { re.lastIndex++; continue; }
      const s = m.index, e = s + m[0].length;
      let free = true;
      for (let i = s; i < e; i++) if (taken[i]) { free = false; break; }
      if (!free) continue;
      if (dis && dis.test(m[0])) continue;
      if (sart && !sart.test(m[0])) continue;
      let konu = r.konu, ad = r.ad;
      if (r.tipSec) {
        const sent = sentenceAt(s);
        const before = text.slice(Math.max(0, s - 25), s).toLowerCase();
        if (/\b(ask|asked|asks|wonder|wondered|know|knew|see|check|checked|decide|decided|sure)\s*$/.test(before)) { konu = 'b2-noun-clauses'; ad = 'İsim cümleciği (if = -ip -mediği)'; }
        else if (grammarRe(String.raw`\b(would|could|might|'d)\s+(not\s+)?have\s+{V3}|\bhad\s+{V3}`, 'i').test(sent)) { konu = 'b2-conditionals-2-3'; ad = 'Koşul (Type 3 / karma)'; }
        else if (/\b(would|could|might)\b/i.test(sent)) { konu = 'b2-conditionals-2-3'; ad = 'Koşul (Type 2)'; }
        else { ad = 'Koşul (Type 0 / 1)'; }
      }
      for (let i = s; i < e; i++) taken[i] = 1;
      spans.push({ s, e, konu, ad, renk: r.renk || 'sky' });
    }
  });
  return spans.sort((a, b) => a.s - b.s);
}

// ==================== KURAL ÖNİZLEME PENCERESİ (her yerden konuya kısa bakış) ====================
function grammarLinkChip(topicId, label) {
  const info = (typeof findGrammarTopic === 'function') ? findGrammarTopic(topicId) : null;
  if (!info) return '';
  return `<button type="button" onclick="event.stopPropagation(); openGrammarPeek('${topicId}')" class="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#E5F0F2] border border-sky-500/30 text-[#165B68] text-xs font-medium hover:bg-[#E5F0F2] transition"><span><span class="vx-ic vx-ic-book" aria-hidden="true"></span></span><span>${label || 'Kural'}: ${gEsc(info.topic.title)}</span><span class="text-[#165B68]">›</span></button>`;
}

function openGrammarPeek(topicId, phrase) {
  const info = findGrammarTopic(topicId);
  const modal = document.getElementById('grammarPeekModal');
  const box = document.getElementById('grammarPeekContent');
  if (!info || !modal || !box) return;
  const t = info.topic;
  const ex = (t.examples || [])[0];
  box.innerHTML = `
    <div class="flex items-start justify-between gap-3">
      <div class="min-w-0">
        <div class="text-[11px] font-mono text-[#9E3F2E]">${info.lvl} · Gramer</div>
        <h3 class="font-serif-hero text-xl sm:text-2xl text-[#142330] leading-tight">${gEsc(t.title)}</h3>
      </div>
      <button type="button" onclick="closeGrammarPeek()" aria-label="Kapat" class="shrink-0 w-10 h-10 rounded-xl bg-[#ECE9E1] border border-[#DFDBD2] text-[#142330] text-lg"><span class="vx-ic vx-ic-close" aria-hidden="true"></span></button>
    </div>
    ${phrase ? `<div class="text-sm text-[#465866]">Metindeki ifade: <span class="px-1.5 py-0.5 rounded bg-[#FDF4E7] text-[#945610] font-medium">${gEsc(phrase)}</span></div>` : ''}
    ${t.ozet ? `<p class="text-[15px] text-[#142330] leading-relaxed"><span class="text-[#9E3F2E] font-semibold">Ana fikir:</span> ${gEsc(t.ozet)}</p>` : ''}
    <pre class="font-mono text-[13px] text-[#142330] whitespace-pre-wrap leading-relaxed bg-[#F7F6F2] border border-[#E8C2B9] rounded-xl p-3 max-h-48 overflow-y-auto">${gEsc(t.formula)}</pre>
    ${ex ? `<div class="p-3 rounded-xl bg-[#F7F6F2] border border-[#DFDBD2]"><div class="text-[#142330]">${gEsc(ex.en)}</div><div class="text-sm text-[#687885]">${gEsc(ex.tr)}</div></div>` : ''}
    ${t.mistake ? `<div class="text-sm"><span class="text-[#9E3F2E]">✗ ${gEsc(t.mistake.wrong)}</span><br><span class="text-[#1B6B4A]">✓ ${gEsc(t.mistake.correct)}</span></div>` : ''}
    <button type="button" onclick="closeGrammarPeek(); jumpToGrammarTopic('${t.id}', '${info.lvl}')" class="w-full px-4 py-3 rounded-xl btn-primary-glow text-sm font-semibold">Dersin tamamını aç →</button>`;
  const wasHidden = modal.classList.contains('hidden');
  modal.classList.remove('hidden');
  box.scrollTop = 0;
  if (wasHidden) { try { history.pushState({ voxPeek: 1 }, ''); } catch (e) {} }
  if (typeof triggerHaptic === 'function') triggerHaptic('tap');
}

function closeGrammarPeek(fromPop) {
  const modal = document.getElementById('grammarPeekModal');
  if (!modal || modal.classList.contains('hidden')) return;
  modal.classList.add('hidden');
  if (!fromPop) { try { if (history.state && history.state.voxPeek) { grammarLessonPopSkip = true; history.back(); } } catch (e) {} }
}

// ==================== KARIŞIK TEKRAR (tüm konuların mini testlerinden) ====================
let grammarMixLevels = null;      // Set
let grammarMixCount = 10;
let grammarMixQuestions = [];
let grammarMixAnswers = {};
let grammarMixOpen = false;

function openGrammarMix() {
  if (!grammarMixLevels) grammarMixLevels = new Set([grammarActiveLevel]);
  if (grammarOpenLessonId) closeGrammarLesson();
  grammarMixOpen = true;
  try { if (!(history.state && history.state.voxGrammarMix)) history.pushState({ voxGrammarMix: 1 }, ''); } catch (e) {}
  buildGrammarMixQuestions();
  renderGrammarMix();
  const v = document.getElementById('grammarMixView');
  if (v) { const off = vxStickyTopOffset() + 12; window.scrollTo({ top: Math.max(0, v.getBoundingClientRect().top + window.scrollY - off) }); }
}

function closeGrammarMix(fromPop) {
  grammarMixOpen = false;
  if (!fromPop) { try { if (history.state && history.state.voxGrammarMix) { grammarLessonPopSkip = true; history.back(); } } catch (e) {} }
  const v = document.getElementById('grammarMixView');
  if (v) v.classList.add('hidden');
  const l = document.getElementById('grammarListView');
  if (l) l.classList.remove('hidden');
  renderGrammarTopics();
}

function toggleGrammarMixLevel(l) {
  if (!grammarMixLevels) grammarMixLevels = new Set();
  if (grammarMixLevels.has(l)) { if (grammarMixLevels.size > 1) grammarMixLevels.delete(l); }
  else grammarMixLevels.add(l);
  buildGrammarMixQuestions();
  renderGrammarMix();
}

function setGrammarMixCount(n) {
  grammarMixCount = n;
  buildGrammarMixQuestions();
  renderGrammarMix();
}

function buildGrammarMixQuestions() {
  const pool = [];
  ['A1', 'A2', 'B1', 'B2', 'C1'].forEach(l => {
    if (!grammarMixLevels.has(l)) return;
    (grammarTopicsData[l] || []).forEach(t => (t.test || []).forEach(q => pool.push({ q, t, lvl: l })));
  });
  const sh = (typeof shuffleArray === 'function') ? shuffleArray : (a => a.slice().sort(() => Math.random() - 0.5));
  // Aynı konudan art arda soru gelmesin diye konulara dağıt
  const byTopic = {};
  sh(pool).forEach(x => { (byTopic[x.t.id] = byTopic[x.t.id] || []).push(x); });
  const order = sh(Object.keys(byTopic));
  const picked = [];
  let round = 0;
  while (picked.length < grammarMixCount && order.some(k => byTopic[k].length > round)) {
    order.forEach(k => { if (picked.length < grammarMixCount && byTopic[k][round]) picked.push(byTopic[k][round]); });
    round++;
  }
  grammarMixQuestions = picked.map(x => {
    const idx = x.q.o.map((_, i) => i);
    const perm = sh(idx);
    return { s: x.q.s, o: perm.map(i => x.q.o[i]), c: perm.indexOf(x.q.c), n: x.q.n, t: x.t, lvl: x.lvl };
  });
  grammarMixAnswers = {};
}

function answerGrammarMix(qi, oi) {
  if (grammarMixAnswers[qi] != null) return;
  grammarMixAnswers[qi] = oi;
  if (typeof triggerHaptic === 'function') triggerHaptic(grammarMixQuestions[qi].c === oi ? 'success' : 'error');
  renderGrammarMix(true);
}

function renderGrammarMix(keepScroll) {
  const view = document.getElementById('grammarMixView');
  const list = document.getElementById('grammarListView');
  const lesson = document.getElementById('grammarLessonView');
  if (!view) return;
  if (list) list.classList.add('hidden');
  if (lesson) lesson.classList.add('hidden');
  view.classList.remove('hidden');
  const y = keepScroll ? window.scrollY : null;
  const qs = grammarMixQuestions;
  const answered = Object.keys(grammarMixAnswers).length;
  const correct = qs.filter((q, i) => grammarMixAnswers[i] === q.c).length;
  const wrongTopics = [];
  qs.forEach((q, i) => { if (grammarMixAnswers[i] != null && grammarMixAnswers[i] !== q.c && !wrongTopics.includes(q.t.id)) wrongTopics.push(q.t.id); });
  view.innerHTML = `
    <div class="space-y-4 text-[15px] text-[#142330]">
      <div class="flex items-center gap-2">
        <button type="button" onclick="closeGrammarMix()" class="shrink-0 inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-xl bg-[#ECE9E1] border border-[#DFDBD2] text-sm text-[#142330] font-medium">← Konular</button>
        <div class="min-w-0">
          <div class="text-base font-semibold text-[#142330]">Karışık tekrar</div>
          <div class="text-xs text-[#687885]">Farklı konulardan sorular; "hangi yapı?" ayrımını çalıştırır.</div>
        </div>
      </div>
      <div class="rounded-2xl border border-[#DFDBD2] bg-[#F7F6F2] p-3.5 space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-1.5">${['A1', 'A2', 'B1', 'B2', 'C1'].map(l => `<button type="button" onclick="toggleGrammarMixLevel('${l}')" class="px-3 py-1.5 rounded-lg border text-sm font-mono ${grammarMixLevels.has(l) ? 'border-[#165B68] bg-[#165B68] text-white' : 'border-[#DFDBD2] bg-white text-[#465866]'}">${l}</button>`).join('')}</div>
          <div class="flex flex-wrap items-center gap-1.5">${[5, 10, 20].map(n => `<button type="button" onclick="setGrammarMixCount(${n})" class="px-3 py-1.5 rounded-lg border text-sm ${grammarMixCount === n ? 'border-[#EDD0A5] bg-[#FDF4E7] text-[#945610] font-semibold' : 'border-[#DFDBD2] bg-white text-[#465866]'}">${n} soru</button>`).join('')}</div>
        </div>
      </div>
      <div class="space-y-2.5">
        ${qs.map((q, qi) => {
          const sel = grammarMixAnswers[qi];
          const done = sel != null;
          const filled = done
            ? gEsc(q.s).replace('___', `<span class="px-1 rounded bg-[#EAF5F0] text-[#1B6B4A] font-semibold">${gEsc(q.o[q.c])}</span>`)
            : gEsc(q.s).replace('___', '<span class="inline-block min-w-[3.5rem] border-b-2 border-[#165B68] mx-0.5">&nbsp;</span>');
          return `
            <div class="rounded-xl border ${done ? (sel === q.c ? 'border-[#B5DEC9]' : 'border-[#BBD6DC]') : 'border-[#DFDBD2]'} bg-[#F7F6F2] p-3 sm:p-3.5 space-y-2.5">
              <div class="text-[15px] text-[#142330] leading-relaxed"><span class="font-mono text-xs text-[#687885] mr-1">${qi + 1}.</span> ${filled}</div>
              <div class="flex flex-wrap gap-2">
                ${q.o.map((o, oi) => {
                  let cls = 'bg-[#ECE9E1] border-[#DFDBD2] text-[#142330]';
                  if (done && oi === q.c) cls = 'bg-[#EAF5F0] border-[#B5DEC9] text-[#1B6B4A]';
                  else if (done && oi === sel) cls = 'bg-[#FAEEEC] border-[#BBD6DC] text-[#9E3F2E] line-through';
                  else if (done) cls = 'bg-[#F7F6F2] border-[#ECE9E1] text-[#687885]';
                  return `<button type="button" ${done ? 'disabled' : ''} onclick="answerGrammarMix(${qi}, ${oi})" class="px-3 py-2 min-h-[40px] rounded-lg border text-sm text-left ${cls}">${gEsc(o)}</button>`;
                }).join('')}
              </div>
              ${done ? `
                <div class="text-[13px] leading-relaxed ${sel === q.c ? 'text-[#1B6B4A]' : 'text-[#9E3F2E]'}">${sel === q.c ? '✓ Doğru.' : '✗ Doğrusu: ' + gEsc(q.o[q.c]) + '.'} <span class="text-[#465866]">${gEsc(q.n)}</span></div>
                <div>${grammarLinkChip(q.t.id, q.lvl)}</div>` : ''}
            </div>`;
        }).join('')}
      </div>
      ${answered === qs.length && qs.length ? `
        <div class="rounded-xl p-3.5 border ${correct === qs.length ? 'border-[#B5DEC9] bg-[#EAF5F0]' : 'border-[#EDD0A5] bg-[#FDF4E7]'} space-y-2.5">
          <div class="text-sm text-[#142330]"><b>${correct}/${qs.length}</b> doğru.</div>
          ${wrongTopics.length ? `<div class="text-xs text-[#465866]">Göz atmaya değer konular:</div><div class="flex flex-wrap gap-1.5">${wrongTopics.map(id => grammarLinkChip(id, findGrammarTopic(id).lvl)).join('')}</div>` : ''}
          <button type="button" onclick="buildGrammarMixQuestions(); renderGrammarMix(); window.scrollTo({ top: document.getElementById('grammarMixView').getBoundingClientRect().top + window.scrollY - 70 })" class="px-4 py-2.5 rounded-xl btn-primary-glow text-sm font-semibold">Yeni karışık set</button>
        </div>` : ''}
    </div>`;
  if (y != null) window.scrollTo(0, y);
}

// ==================== DERSTE ÜRETİM: TÜRKÇEDEN ÇEVİR + KENDİ CÜMLEN ====================
let grammarProduceState = {};   // { [i]: { val, sonuc } }
let grammarOwnState = { val: '', sonuc: null };

function renderGrammarProduce() {
  const box = document.getElementById('gProduceBox');
  const t = grammarOpenLessonId;
  if (!box || !t) return;
  const p = (typeof GRAMMAR_PRODUCE !== 'undefined') ? GRAMMAR_PRODUCE[t] : null;
  if (!p) { box.innerHTML = ''; return; }
  box.innerHTML = `
    <div class="space-y-2.5">
      <div class="text-sm font-semibold text-[#142330]">A) Türkçeden çevir</div>
      <div class="text-xs text-[#687885]">İngilizcesini yaz, Kontrol'e bas.</div>
      ${p.ceviri.map((c, i) => {
        const st = grammarProduceState[i] || {};
        const r = st.sonuc;
        return `
          <div class="rounded-xl border border-[#DFDBD2] bg-[#F7F6F2] p-3 space-y-2">
            <div class="text-[15px] text-[#142330]"><span class="font-mono text-xs text-[#687885] mr-1">${i + 1}.</span>${gEsc(c.tr)}</div>
            <div class="flex gap-2">
              <input id="gTrIn-${i}" type="text" autocomplete="off" autocapitalize="sentences" spellcheck="false" value="${escapeHtmlAttr(st.val || '')}" onkeydown="if(event.key==='Enter'){event.preventDefault();checkGrammarTranslation(${i});}" placeholder="İngilizcesini yaz…" class="flex-1 min-w-0 rounded-lg bg-[#F7F6F2] border border-[#DFDBD2] focus:border-[#BBD6DC] px-3 py-2 text-[15px] text-[#142330] outline-none">
              <button type="button" onclick="checkGrammarTranslation(${i})" class="shrink-0 px-3 py-2 rounded-lg bg-[#165B68] text-white border border-[#BBD6DC] text-sm text-white">Kontrol</button>
            </div>
            ${r ? grammarProduceResultHtml(r, c) : `<button type="button" onclick="revealGrammarTranslation(${i})" class="text-xs text-[#687885] underline decoration-dotted">Cevabı göster</button>`}
          </div>`;
      }).join('')}
    </div>
    <div class="space-y-2.5 pt-2">
      <div class="text-sm font-semibold text-[#142330]">B) Kendi cümleni yaz</div>
      <div class="text-xs text-[#687885]">Bu yapıyla kendi hayatından bir cümle kur; yapı ve yaygın hatalar kontrol edilir.</div>
      
      <textarea id="gOwnIn" rows="2" autocapitalize="sentences" spellcheck="false" placeholder="Örn. ${escapeHtmlAttr(((findGrammarTopic(t) || {}).topic || {}).examples ? findGrammarTopic(t).topic.examples[0].en : '')}" class="w-full rounded-lg bg-[#F7F6F2] border border-[#DFDBD2] focus:border-[#BBD6DC] px-3 py-2 text-[15px] text-[#142330] outline-none leading-relaxed">${gEsc(grammarOwnState.val || '')}</textarea>
      <div class="flex gap-2">
        <button type="button" onclick="checkGrammarOwn()" class="px-4 py-2 rounded-lg bg-[#165B68] text-white border border-[#BBD6DC] text-sm text-white">Kontrol et</button>
        <button type="button" onclick="speakText(document.getElementById('gOwnIn').value)" class="px-3 py-2 rounded-lg bg-[#ECE9E1] border border-[#DFDBD2] text-sm text-[#142330]">Dinle</button>
      </div>
      ${grammarOwnState.sonuc ? grammarOwnResultHtml(grammarOwnState.sonuc) : ''}
    </div>`;
}

function grammarDiffHtml(ops) {
  return ops.map(o => {
    if (o.t === '=') return `<span>${gEsc(o.w)}</span>`;
    if (o.t === '+') return `<span class="px-1 rounded bg-[#EAF5F0] text-[#1B6B4A]" title="eksik">${gEsc(o.w)}</span>`;
    if (o.t === '~') return `<span class="px-1 rounded bg-[#FDF4E7] text-[#945610]" title="senin: ${escapeHtmlAttr(o.u)}">${gEsc(o.w)}</span>`;
    return `<span class="px-1 rounded bg-[#E5F0F2] text-[#9E3F2E] line-through" title="fazla">${gEsc(o.u)}</span>`;
  }).join(' ');
}

function grammarProduceResultHtml(r, c) {
  if (r.goster) {
    return `<div class="text-sm text-[#465866]">Örnek cevap: <span class="text-[#142330]">${gEsc(c.en[0])}</span> <button type="button" onclick="speakText(this.dataset.s)" data-s="${escapeHtmlAttr(c.en[0])}" class="ml-1" aria-label="Dinle"><span class="vx-ic vx-ic-speaker" aria-hidden="true"></span></button>${c.en.length > 1 ? `<div class="text-xs text-[#687885] mt-1">Diğer kabul edilenler: ${c.en.slice(1, 4).map(gEsc).join(' · ')}</div>` : ''}</div>`;
  }
  const errs = r.hatalar || [];
  return `
    <div class="space-y-1.5 text-sm">
      ${r.tam
        ? `<div class="text-[#1B6B4A]">✓ Doğru: <span class="text-[#142330]">${gEsc(r.en_yakin)}</span></div>`
        : `<div class="text-[#945610]">Tam eşleşmedi. En yakın örnek cevap: <span class="text-[#142330]">${gEsc(r.en_yakin)}</span></div>
           <div class="p-2 rounded-lg bg-[#F7F6F2] border border-[#DFDBD2] leading-relaxed">${grammarDiffHtml(r.fark)}</div>
           <div class="text-[11px] text-[#687885]">yeşil eksik · sarı farklı · kırmızı fazla</div>`}
      ${errs.length ? `<div class="space-y-1">${errs.map(e => `<div class="text-[#9E3F2E]"><span class="vx-ic vx-ic-alert" aria-hidden="true"></span> <span class="font-medium">“${gEsc(e.parca)}”</span> — ${gEsc(e.mesaj)}</div>`).join('')}</div>` : ''}
      <button type="button" onclick="speakText(this.dataset.s)" data-s="${escapeHtmlAttr(r.en_yakin)}" class="text-xs text-[#165B68]">Örneği dinle</button>
    </div>`;
}

function checkGrammarTranslation(i) {
  const p = GRAMMAR_PRODUCE[grammarOpenLessonId];
  const inp = document.getElementById('gTrIn-' + i);
  if (!p || !inp) return;
  const val = inp.value.trim();
  if (!val) { inp.focus(); return; }
  const c = p.ceviri[i];
  const cmp = grammarCompareTranslation(val, c.en);
  cmp.hatalar = grammarFindErrors(val);
  grammarProduceState[i] = { val, sonuc: cmp };
  if (typeof triggerHaptic === 'function') triggerHaptic(cmp.tam && !cmp.hatalar.length ? 'success' : 'tap');
  const y = window.scrollY;
  renderGrammarProduce();
  window.scrollTo(0, y);
}

function revealGrammarTranslation(i) {
  const inp = document.getElementById('gTrIn-' + i);
  grammarProduceState[i] = { val: inp ? inp.value : '', sonuc: { goster: true } };
  const y = window.scrollY;
  renderGrammarProduce();
  window.scrollTo(0, y);
}

function grammarOwnResultHtml(r) {
  return `
    <div class="rounded-xl border ${r.hedef.var && !r.hatalar.length ? 'border-[#B5DEC9] bg-[#EAF5F0]' : 'border-[#EDD0A5] bg-[#FDF4E7]'} p-3 space-y-1.5 text-sm">
      ${r.hedef.var
        ? `<div class="text-[#1B6B4A]">✓ Hedef yapı bulundu${r.hedef.bulunan ? `: <span class="text-[#142330] font-medium">“${gEsc(r.hedef.bulunan)}”</span>` : ''}</div>`
        : `<div class="text-[#945610]"><span class="vx-ic vx-ic-alert" aria-hidden="true"></span> Bu konunun yapısı cümlede doğru biçimde bulunamadı. Aranan: <span class="text-[#142330]">${gEsc(r.hedef.ad)}</span></div>`}
      ${r.hatalar.length
        ? r.hatalar.map(e => `<div class="text-[#9E3F2E]"><span class="vx-ic vx-ic-alert" aria-hidden="true"></span> <span class="font-medium">“${gEsc(e.parca)}”</span> — ${gEsc(e.mesaj)} ${e.konu && e.konu !== grammarOpenLessonId ? grammarLinkChip(e.konu, 'Kural') : ''}</div>`).join('')
        : `<div class="text-[#465866]">Yaygın hata bulunmadı (kontrol her hatayı yakalamaz).</div>`}
    </div>`;
}

function checkGrammarOwn() {
  const inp = document.getElementById('gOwnIn');
  if (!inp) return;
  const val = inp.value.trim();
  if (!val) { inp.focus(); return; }
  grammarOwnState = { val, sonuc: { hedef: grammarFindTarget(grammarOpenLessonId, val), hatalar: grammarFindErrors(val) } };
  const y = window.scrollY;
  renderGrammarProduce();
  window.scrollTo(0, y);
}

// ==================== OKUMA LABI: GRAMER GÖZLÜĞÜ ====================
let readingGrammarLens = false;
const GRAMMAR_LENS_COLORS = {
  sky: 'bg-[#E5F0F2] border-b-2 border-[#165B68] text-[#142330]',
  amber: 'bg-[#FDF4E7] border-b-2 border-[#B46914] text-[#142330]',
  purple: 'bg-[#EEF0FA] border-b-2 border-[#4B5694] text-[#142330]',
  emerald: 'bg-[#EAF5F0] border-b-2 border-[#1B6B4A] text-[#142330]',
  rose: 'bg-[#FAEEEC] border-b-2 border-[#C45742] text-[#142330]',
  cyan: 'bg-[#E5F0F2] border-b-2 border-[#165B68] text-[#142330]'
};
const GRAMMAR_LENS_DOT = { sky: 'bg-sky-400', amber: 'bg-amber-400', purple: 'bg-purple-400', emerald: 'bg-emerald-400', rose: 'bg-[#C45742]', cyan: 'bg-cyan-400' };

function toggleReadingGrammarLens() {
  readingGrammarLens = !readingGrammarLens;
  renderReadingGrammarLens();
}

function renderReadingGrammarLens() {
  const btn = document.getElementById('btnGrammarLens');
  const words = document.getElementById('readingRenderedContainer');
  const lens = document.getElementById('readingGrammarLensBox');
  if (btn) btn.className = readingGrammarLens
    ? 'px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5 transition bg-[#E5F0F2] border border-[#BBD6DC] text-[#165B68]'
    : 'px-3 py-1.5 rounded-xl btn-glass-subtle text-xs flex items-center gap-1.5 transition text-[#465866] hover:text-[#142330]';
  if (!words || !lens) return;
  words.classList.toggle('hidden', readingGrammarLens);
  lens.classList.toggle('hidden', !readingGrammarLens);
  if (!readingGrammarLens) return;
  const text = currentReadingRawText || '';
  const spans = grammarDetectSpans(text);
  const legend = {};
  let html = '', pos = 0;
  spans.forEach((sp, i) => {
    html += gEsc(text.slice(pos, sp.s));
    const ph = text.slice(sp.s, sp.e);
    html += `<span role="button" tabindex="0" onclick="openGrammarPeek('${sp.konu}', this.dataset.p)" data-p="${escapeHtmlAttr(ph)}" title="${escapeHtmlAttr(sp.ad)}" class="cursor-pointer rounded-sm px-0.5 ${GRAMMAR_LENS_COLORS[sp.renk] || GRAMMAR_LENS_COLORS.sky}">${gEsc(ph)}</span>`;
    pos = sp.e;
    const k = sp.ad;
    legend[k] = legend[k] || { n: 0, renk: sp.renk, konu: sp.konu };
    legend[k].n++;
  });
  html += gEsc(text.slice(pos));
  const paras = html.split(/\n\s*\n/).map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('');
  const items = Object.entries(legend).sort((a, b) => b[1].n - a[1].n);
  lens.innerHTML = `
    <div class="p-3 rounded-xl bg-[#F7F6F2] border border-[#BBD6DC] space-y-2 font-sans">
      <div class="text-xs text-[#687885]">Dokun → kural. Otomatik tespit; nadiren yanılabilir.</div>
      ${items.length ? `<div class="flex flex-wrap gap-1.5">${items.map(([ad, v]) => `<button type="button" onclick="openGrammarPeek('${v.konu}')" class="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[#F7F6F2] border border-[#DFDBD2] text-[12px] text-[#142330]"><span class="w-2 h-2 rounded-full ${GRAMMAR_LENS_DOT[v.renk] || 'bg-sky-400'}"></span>${gEsc(ad)} <span class="text-[#687885] font-mono">${v.n}</span></button>`).join('')}</div>` : '<div class="text-xs text-[#687885]">Bu metinde işaretlenecek B1 üstü yapı bulunamadı. Daha ileri seviye bir metin seçmeyi dene.</div>'}
    </div>
    <div class="font-serif text-[16px] sm:text-[17px] text-[#142330] leading-[2.1] tracking-wide space-y-4 pt-3">${paras}</div>`;
}

// ==================== DİNLE-AYIRT (kulakta karışan yapılar) ====================
let listenOrder = [];
let listenIdx = 0;
let listenTarget = null;     // 'a' | 'b'
let listenPicked = null;
let listenScore = { d: 0, t: 0 };

function startGrammarListen() {
  const sh = (typeof shuffleArray === 'function') ? shuffleArray : (a => a.slice().sort(() => Math.random() - 0.5));
  listenOrder = sh((typeof GRAMMAR_LISTEN !== 'undefined' ? GRAMMAR_LISTEN : []).map((_, i) => i));
  listenIdx = 0;
  listenScore = { d: 0, t: 0 };
  nextGrammarListen(true);
}

function nextGrammarListen(first) {
  if (!first) listenIdx = (listenIdx + 1) % Math.max(1, listenOrder.length);
  listenTarget = Math.random() < 0.5 ? 'a' : 'b';
  listenPicked = null;
  renderGrammarListen();
  setTimeout(() => playGrammarListen(), 250);
}

function currentListenItem() { return GRAMMAR_LISTEN[listenOrder[listenIdx]]; }

function playGrammarListen(slow) {
  const it = currentListenItem();
  if (!it) return;
  speakText(it[listenTarget], slow ? 0.62 : 0.9);
}

function pickGrammarListen(side) {
  if (listenPicked) return;
  listenPicked = side;
  listenScore.t++;
  if (side === listenTarget) listenScore.d++;
  if (typeof triggerHaptic === 'function') triggerHaptic(side === listenTarget ? 'success' : 'error');
  renderGrammarListen();
}

function renderGrammarListen() {
  const box = document.getElementById('grammarListenBox');
  const it = currentListenItem();
  if (!box || !it) return;
  const done = !!listenPicked;
  const opt = side => {
    let cls = 'bg-[#F7F6F2] border-[#DFDBD2] text-[#142330]';
    if (done && side === listenTarget) cls = 'bg-[#EAF5F0] border-[#B5DEC9] text-[#1B6B4A]';
    else if (done && side === listenPicked) cls = 'bg-[#FAEEEC] border-[#BBD6DC] text-[#9E3F2E]';
    else if (done) cls = 'bg-[#F7F6F2] border-[#ECE9E1] text-[#687885]';
    return `<button type="button" ${done ? '' : `onclick="pickGrammarListen('${side}')"`} class="w-full text-left p-4 rounded-xl border text-base sm:text-lg ${cls}">
      <span class="font-mono text-xs text-[#687885] mr-2">${side.toUpperCase()}</span>${gEsc(it[side])}
      ${done ? `<span onclick="event.stopPropagation(); speakText(this.dataset.s, 0.85)" data-s="${escapeHtmlAttr(it[side])}" class="float-right text-sm"><span class="vx-ic vx-ic-speaker" aria-hidden="true"></span></span>` : ''}
    </button>`;
  };
  box.innerHTML = `
    <div class="space-y-4">
      <div class="flex items-center justify-between text-xs font-mono text-[#687885]">
        <span>${listenIdx + 1} / ${listenOrder.length}</span>
        <span>Bu turda: ${listenScore.d}/${listenScore.t}</span>
      </div>
      <div class="text-center space-y-3">
        <div class="text-sm text-[#465866]">Cümleyi dinle; hangisini duydun?</div>
        <div class="flex items-center justify-center gap-2">
          <button type="button" onclick="playGrammarListen()" class="px-5 py-3 rounded-xl btn-primary-glow text-base font-semibold">Dinle</button>
          <button type="button" onclick="playGrammarListen(true)" class="px-4 py-3 rounded-xl bg-[#ECE9E1] border border-[#DFDBD2] text-sm text-[#142330]">Yavaş</button>
        </div>
      </div>
      <div class="space-y-2">${opt('a')}${opt('b')}</div>
      ${done ? `
        <div class="rounded-xl p-3.5 border ${listenPicked === listenTarget ? 'border-[#B5DEC9] bg-[#EAF5F0]' : 'border-[#BBD6DC] bg-[#FAEEEC]'} space-y-2">
          <div class="text-sm ${listenPicked === listenTarget ? 'text-[#1B6B4A]' : 'text-[#9E3F2E]'}">${listenPicked === listenTarget ? '✓ Doğru duydun.' : '✗ Duyulan: ' + gEsc(it[listenTarget])}</div>
          <div class="text-sm text-[#142330] leading-relaxed">${gEsc(it.not)}</div>
          <div>${grammarLinkChip(it.konu)}</div>
        </div>
        <button type="button" onclick="nextGrammarListen()" class="w-full px-4 py-3 rounded-xl bg-[#ECE9E1] border border-[#DFDBD2] text-sm text-[#142330] font-medium">Sonraki →</button>` : ''}
    </div>`;
}

// ==================== KELİME KARTI: KALIP + CÜMLE MODU ====================
var STORAGE_FC_CLOZE_KEY = 'voxlearn_fc_cloze_mode_v1';
var isFcClozeMode = false;
try { isFcClozeMode = localStorage.getItem(STORAGE_FC_CLOZE_KEY) === '1'; } catch (e) {}

function wordPatternFor(card) {
  if (!card || typeof WORD_PATTERNS === 'undefined') return '';
  const w = String(card.w || '').toLowerCase().trim();
  return WORD_PATTERNS[w] || '';
}

function toggleFcClozeMode() {
  isFcClozeMode = !isFcClozeMode;
  try { localStorage.setItem(STORAGE_FC_CLOZE_KEY, isFcClozeMode ? '1' : '0'); } catch (e) {}
  updateFcClozeModeUI();
  renderFlashcard();
}

function updateFcClozeModeUI() {
  const btn = document.getElementById('btnClozeMode');
  const lbl = document.getElementById('clozeModeLabel');
  if (btn) btn.className = isFcClozeMode
    ? 'py-1.5 px-2.5 rounded-lg font-mono text-[11px] transition bg-[#EAF5F0] border border-[#B5DEC9] text-[#1B6B4A] flex items-center justify-center gap-1.5 shrink-0 shadow-sm active:scale-95 cursor-pointer'
    : 'py-1.5 px-2.5 rounded-lg font-mono text-[11px] transition bg-[#F7F6F2] hover:bg-[#ECE9E1] text-[#465866] border border-[#DFDBD2] flex items-center justify-center gap-1.5 shrink-0 active:scale-95 cursor-pointer';
  if (lbl) lbl.innerText = isFcClozeMode ? 'Cümle: Açık' : 'Cümle Modu';
}

// renderFlashcard sonrası çağrılır: Cümle modu ön yüzü + arka yüz kalıp satırı
function applyFcLearningExtras(card) {
  const patEl = document.getElementById('fcPattern');
  const pat = wordPatternFor(card);
  if (patEl) {
    patEl.innerHTML = pat ? `<span class="text-[10px] font-mono uppercase tracking-widest text-[#1B6B4A] mr-1.5">Kalıp</span><span class="text-[#142330]">${gEsc(pat)}</span>` : '';
    patEl.classList.toggle('hidden', !pat);
  }
  if (!isFcClozeMode || isFcSpellMode || !card) return;
  const sent = card.cloze_sent && card.cloze_sent.includes('___') ? card.cloze_sent : null;
  if (!sent) return;
  const wordEl = document.getElementById('fcWord');
  const ipaEl = document.getElementById('fcIpa');
  const posEl = document.getElementById('fcPos');
  const hint = document.getElementById('fcBottomHint');
  if (wordEl) {
    wordEl.innerHTML = gEsc(sent).replace('___', '<span class="inline-block min-w-[4.5rem] border-b-2 border-emerald-400/70 mx-1">&nbsp;</span>');
    wordEl.className = 'fc-word-heading text-2xl sm:text-3xl font-medium text-[#142330] leading-snug tracking-tight select-text';
  }
  if (ipaEl) {
    ipaEl.innerText = isReverseMode ? `İpucu: ${card.tr}` : `${(card.pos || '')}${card.lvl ? ' · ' + card.lvl : ''}`;
    ipaEl.className = 'text-[#1B6B4A] font-sans text-sm font-normal';
  }
  if (posEl) posEl.innerText = 'Boşluğa hangi kelime gelir?';
  if (hint) hint.innerText = 'Cevabı göster';
  const trEl = document.getElementById('fcTr');
  if (trEl && !isReverseMode) {
    trEl.innerHTML = `<span class="text-[#142330] fc-word-heading font-bold text-3xl sm:text-4xl">${gEsc(card.cloze_word || card.w)}</span><span class="block text-[#465866] text-lg font-medium mt-1">${gEsc(card.tr)}</span>`;
  }
}

// Kayıtlı Cümle modunun düğme görünümünü uygula. Kart açılışta baslat.js'te çizilir ve bu bayrağı zaten görür;
// buradaki yeniden çizim yalnızca kart daha önce çizilmişse (currentBatchWords doluysa) devreye girer.
try {
  updateFcClozeModeUI();
  if (isFcClozeMode && typeof renderFlashcard === 'function' && typeof currentBatchWords !== 'undefined' && currentBatchWords.length) renderFlashcard();
} catch (e) {}

// ---------- 5. SÖZLÜK & KARTLARDAN GRAMERE KÖPRÜ (JUMP TO TOPIC) ----------
function jumpToGrammarTopic(topicId, lvl) {
  switchTab('grammar');
  setGrammarSubTab('topics');
  if (lvl) setGrammarLevelSilently(lvl);
  if (topicId && findGrammarTopic(topicId)) openGrammarLesson(topicId);
  else renderGrammarTopics();
}

function renderIrregularVerbs(list) {
  const tbody = document.getElementById('irregularVerbsTableBody');
  const countEl = document.getElementById('irrVerbCount');
  if (!tbody) return;

  if (countEl) countEl.innerText = list.length;

  if (list.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5">
          <div class="vx-empty"><span class="vx-ic vx-ic-search" aria-hidden="true"></span><p class="vx-empty__title">Eşleşen fiil yok</p><p class="vx-empty__text">Aramayı kısaltmayı ya da fiilin yalın hâlini yazmayı dene.</p></div>
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = list.map((item, idx) => {
    const isRead = item.v1 === 'read';
    return `
      <tr class="hover:bg-[#F7F6F2] transition group ${isRead ? 'bg-[#F7F6F2]' : ''}">
        <td class="py-3 px-3.5 sm:px-4 font-mono text-[11px] text-[#687885]">${idx + 1}</td>
        <td class="py-3 px-3.5 sm:px-4">
          <div class="flex items-center gap-2">
            <span class="font-bold text-[#142330] tracking-wide">${item.v1}</span>
            <button onclick="speakText(this.dataset.word)" data-word="${escapeHtmlAttr(item.v1)}" title="Dinle" class="text-xs text-[#687885] hover:text-[#142330] transition opacity-60 group-hover:opacity-100" aria-label="Dinle">
              <span class="vx-ic vx-ic-speaker" aria-hidden="true"></span>
            </button>
          </div>
        </td>
        <td class="py-3 px-3.5 sm:px-4 font-mono text-[#9E3F2E]">${item.v2}</td>
        <td class="py-3 px-3.5 sm:px-4 font-mono text-[#945610]">${item.v3}</td>
        <td class="py-3 px-3.5 sm:px-4 text-[#465866]">
          <div>${item.tr}</div>
          ${item.note ? `<div class="text-[10px] text-[#9E3F2E] font-mono mt-0.5">${item.note}</div>` : ''}
        </td>
      </tr>
    `;
  }).join('');
}

function filterIrregularVerbs() {
  const input = document.getElementById('irrSearchInput');
  if (!input) return;
  const rawQuery = input.value.trim();

  if (!rawQuery) {
    renderIrregularVerbs(irregularVerbsData);
    return;
  }

  const queryTr = rawQuery.toLocaleLowerCase('tr-TR');
  const queryEn = rawQuery.toLowerCase();

  const filtered = irregularVerbsData.filter(item => {
    const trMatch = item.tr && item.tr.toLocaleLowerCase('tr-TR').includes(queryTr);
    const v1Match = (item.v1 && item.v1.toLowerCase().includes(queryEn)) || (item.v1 && item.v1.toLocaleLowerCase('tr-TR').includes(queryTr));
    const v2Match = (item.v2 && item.v2.toLowerCase().includes(queryEn)) || (item.v2 && item.v2.toLocaleLowerCase('tr-TR').includes(queryTr));
    const v3Match = (item.v3 && item.v3.toLowerCase().includes(queryEn)) || (item.v3 && item.v3.toLocaleLowerCase('tr-TR').includes(queryTr));
    return trMatch || v1Match || v2Match || v3Match;
  });

  renderIrregularVerbs(filtered);
}

  
// ==================== 17. PREPOSITION & COLLOCATION ARENA ====================
// ==================== 18b. VERB FORMS & TENSES ARENA ENGINE ====================
const verbFormsQuestionsData = [
  {
"id": "vf_01",
"lvl": "A1",
"cat": "Zaman Uyumları",
"baseVerb": "visit",
"prompt": "Last summer, our family _____ (visit) our grandparents in the countryside.",
"options": [
  "visits",
  "visited",
  "is visiting",
  "has visited"
],
"answer": "visited",
"ruleTip": "Geçmişte belirli ve tamamlanmış bir zaman zarfı (<strong>'Last summer'</strong>) kullanıldığı için cümle <strong>Past Simple (V2: visited)</strong> gerektirir.",
"tr": "Geçen yaz ailemiz kırsaldaki büyükanne ve büyükbabamızı ziyaret etti."
  },
  {
"id": "vf_02",
"lvl": "A1",
"cat": "Zaman Uyumları",
"baseVerb": "sleep",
"prompt": "Be quiet! The baby _____ (sleep) in the next room right now.",
"options": [
  "sleeps",
  "is sleeping",
  "slept",
  "has slept"
],
"answer": "is sleeping",
"ruleTip": "Şu an gerçekleşen eylemler ve dikkat çeken ifadelerden (<strong>'Be quiet!', 'right now'</strong>) sonra <strong>Present Continuous (is sleeping)</strong> kullanılır.",
"tr": "Sessiz ol! Bebek şu anda yan odada uyuyor."
  },
  {
"id": "vf_03",
"lvl": "A2",
"cat": "Zaman Uyumları",
"baseVerb": "cook / arrive",
"prompt": "While my mother _____ (cook) dinner yesterday evening, my uncle arrived.",
"options": [
  "cooked",
  "was cooking",
  "is cooking",
  "has cooked"
],
"answer": "was cooking",
"ruleTip": "<strong>'While'</strong> bağlacı geçmişte arka planda devam eden uzun eylemi (<strong>Past Continuous: was cooking</strong>), kesen ani eylemi ise Past Simple (arrived) ile anlatır.",
"tr": "Dün akşam annem akşam yemeği pişirirken amcam geldi."
  },
  {
"id": "vf_04",
"lvl": "A2",
"cat": "Gerund & Infinitive",
"baseVerb": "play",
"prompt": "My younger brother really enjoys _____ (play) chess on the weekends.",
"options": [
  "to play",
  "playing",
  "played",
  "play"
],
"answer": "playing",
"ruleTip": "<strong>'Enjoy'</strong> fiili kendisinden sonra daima <strong>Gerund (-ing)</strong> alır: 'enjoy playing'.",
"tr": "Küçük erkek kardeşim hafta sonları satranç oynamaktan gerçekten keyif alır."
  },
  {
"id": "vf_05",
"lvl": "A2",
"cat": "Gerund & Infinitive",
"baseVerb": "buy",
"prompt": "They decided _____ (buy) an electric car to save on fuel costs.",
"options": [
  "buying",
  "to buy",
  "bought",
  "buy"
],
"answer": "to buy",
"ruleTip": "<strong>'Decide'</strong> karar bildiren bir fiil olduğu için kendisinden sonra <strong>to-infinitive</strong> alır: 'decide to buy'.",
"tr": "Yakıt masraflarından tasarruf etmek için elektrikli bir araba almaya karar verdiler."
  },
  {
"id": "vf_06",
"lvl": "A2",
"cat": "Koşul & Dilek",
"baseVerb": "rain",
"prompt": "If it _____ (rain) tomorrow, we will stay indoors and watch movies.",
"options": [
  "rains",
  "will rain",
  "rained",
  "is raining"
],
"answer": "rains",
"ruleTip": "Geleceğe dair Type 1 Conditional şart cümleciğinde (If clause) 'will' kullanılmaz; ana cümle 'will' alırken şart cümlesi <strong>Present Simple (rains)</strong> olur.",
"tr": "Yarın yağmur yağarsa, evde kalıp film izleyeceğiz."
  },
  {
"id": "vf_07",
"lvl": "A2",
"cat": "Edilgen & Ettirgen",
"baseVerb": "build",
"prompt": "This famous historical bridge _____ (build) in 1895.",
"options": [
  "is built",
  "was built",
  "built",
  "has built"
],
"answer": "was built",
"ruleTip": "Köprü kendi kendini inşa edemez (nesne/özne uyumu) ve geçmişte net bir yıl (<strong>'in 1895'</strong>) belirtilmiştir. Bu nedenle <strong>Past Simple Passive (was built)</strong> gerekir.",
"tr": "Bu ünlü tarihi köprü 1895 yılında inşa edildi."
  },
  {
"id": "vf_08",
"lvl": "A2",
"cat": "Zaman Uyumları",
"baseVerb": "lose",
"prompt": "I can't open the door because I _____ (lose) my front door key.",
"options": [
  "lost",
  "have lost",
  "was losing",
  "am losing"
],
"answer": "have lost",
"ruleTip": "Geçmişte olan bir eylemin sonucu şu an devam ediyorsa ('anahtarı açamıyorum') <strong>Present Perfect (have lost)</strong> kullanılır.",
"tr": "Kapıyı açamıyorum çünkü giriş kapımın anahtarını kaybettim."
  },
  {
"id": "vf_09",
"lvl": "A2",
"cat": "Modallar & Çıkarımlar",
"baseVerb": "study",
"prompt": "You _____ (study) harder if you want to pass tomorrow's biology exam.",
"options": [
  "should study",
  "must have studied",
  "could study",
  "studied"
],
"answer": "should study",
"ruleTip": "Şimdiki zamanda tavsiye bildirmek için <strong>'should + V1' (should study)</strong> kullanılır.",
"tr": "Yarınki biyoloji sınavını geçmek istiyorsan daha sıkı çalışmalısın."
  },
  {
"id": "vf_10",
"lvl": "A2",
"cat": "Gerund & Infinitive",
"baseVerb": "swim",
"prompt": "She is very good at _____ (swim) long distances in open water.",
"options": [
  "to swim",
  "swimming",
  "swim",
  "swam"
],
"answer": "swimming",
"ruleTip": "Tüm edatlardan (preposition: <strong>'at, in, on, of, for'</strong> vb.) sonra gelen fiiller daima <strong>-ing (Gerund: swimming)</strong> alır.",
"tr": "Açık suda uzun mesafeler yüzmede çok iyidir."
  },
  {
"id": "vf_11",
"lvl": "B1",
"cat": "Zaman Uyumları",
"baseVerb": "live",
"prompt": "Mr. Henderson _____ (live) in this small seaside town since 2012.",
"options": [
  "lives",
  "lived",
  "has lived",
  "is living"
],
"answer": "has lived",
"ruleTip": "Geçmişten günümüze devam eden süreçleri belirten <strong>'since + başlangıç noktası'</strong> ifadesi <strong>Present Perfect (has lived)</strong> gerektirir.",
"tr": "Bay Henderson 2012'den beri bu küçük sahil kasabasında yaşamaktadır."
  },
  {
"id": "vf_12",
"lvl": "B1",
"cat": "Zaman Uyumları",
"baseVerb": "already / leave",
"prompt": "When we reached the platform, the express train _____ (already / leave).",
"options": [
  "already left",
  "had already left",
  "has already left",
  "was already leaving"
],
"answer": "had already left",
"ruleTip": "Geçmişteki bir andan ('when we reached') daha önce gerçekleşip tamamlanmış eylemler için <strong>Past Perfect (had already left)</strong> kullanılır.",
"tr": "Biz perona vardığımızda ekspres tren çoktan kalkmıştı."
  },
  {
"id": "vf_13",
"lvl": "B1",
"cat": "Gerund & Infinitive",
"baseVerb": "lock",
"prompt": "Did you remember _____ (lock) the front gate before leaving home?",
"options": [
  "locking",
  "to lock",
  "lock",
  "locked"
],
"answer": "to lock",
"ruleTip": "<strong>'Remember to do'</strong> yapılması gereken bir görevi/eylemi hatırlamaktır. <strong>'Remember doing'</strong> ise geçmişte yapılmış bir anıyı hatırlamaktır. Burada bir görev sorgulandığından <strong>to lock</strong> doğrudur.",
"tr": "Evden çıkmadan önce bahçe kapısını kilitlemeyi hatırladın mı?"
  },
  {
"id": "vf_14",
"lvl": "B1",
"cat": "Gerund & Infinitive",
"baseVerb": "see",
"prompt": "I vividly remember _____ (see) the Eiffel Tower for the very first time as a child.",
"options": [
  "to see",
  "seeing",
  "see",
  "saw"
],
"answer": "seeing",
"ruleTip": "Geçmişte yaşanmış bir anıyı / deneyimi zihinde canlandırarak hatırlamak <strong>'remember + Gerund (-ing)' (seeing)</strong> gerektirir.",
"tr": "Çocukken Eyfel Kulesi'ni ilk kez görüşümü canlı bir şekilde hatırlıyorum."
  },
  {
"id": "vf_15",
"lvl": "B1",
"cat": "Gerund & Infinitive",
"baseVerb": "smoke",
"prompt": "The doctor advised him that he must stop _____ (smoke) immediately.",
"options": [
  "to smoke",
  "smoking",
  "smoke",
  "smoked"
],
"answer": "smoking",
"ruleTip": "Bir alışkanlığı tamamen bırakmak <strong>'stop + Gerund' (stop smoking)</strong> ile ifade edilir. 'Stop to smoke' başka bir işi bırakıp sigara içmek anlamına gelir.",
"tr": "Doktor ona sigara içmeyi derhal bırakması gerektiğini tavsiye etti."
  },
  {
"id": "vf_16",
"lvl": "B1",
"cat": "Koşul & Dilek",
"baseVerb": "have",
"prompt": "If I _____ (have) enough money right now, I would travel around South America.",
"options": [
  "have",
  "had",
  "would have",
  "had had"
],
"answer": "had",
"ruleTip": "Şu anki gerçek dışı / hayali durumları anlatan <strong>Type 2 Conditional</strong> yapısında 'If' cümlesi <strong>Past Simple (had)</strong>, ana cümle ise 'would + V1' alır.",
"tr": "Şu anda yeterli param olsaydı, Güney Amerika'yı baştan başa gezerdim."
  },
  {
"id": "vf_17",
"lvl": "B1",
"cat": "Edilgen & Ettirgen",
"baseVerb": "paint",
"prompt": "Our living room _____ (paint) right now, so there is furniture all over the hallway.",
"options": [
  "is painted",
  "is being painted",
  "was painted",
  "has painted"
],
"answer": "is being painted",
"ruleTip": "Şu an devam eden ('right now') edilgen bir eylem için <strong>Present Continuous Passive (am/is/are + being + V3: is being painted)</strong> kullanılır.",
"tr": "Oturma odamız şu anda boyanıyor, bu yüzden koridorun her yeri eşyalarla dolu."
  },
  {
"id": "vf_18",
"lvl": "B1",
"cat": "Modallar & Çıkarımlar",
"baseVerb": "tell",
"prompt": "You _____ (tell) me the meeting was canceled; I waited at the office for two hours!",
"options": [
  "must tell",
  "should have told",
  "could tell",
  "can't have told"
],
"answer": "should have told",
"ruleTip": "Geçmişe dair yapılması gereken ama yapılmamış bir eylem ve pişmanlık/eleştiri için <strong>'should have + V3' (should have told)</strong> kullanılır.",
"tr": "Toplantının iptal edildiğini bana söylemeliydin; ofiste iki saat boyunca boşuna bekledim!"
  },
  {
"id": "vf_19",
"lvl": "B1",
"cat": "Gerund & Infinitive",
"baseVerb": "avoid / make",
"prompt": "Careful drivers always avoid _____ (make) sudden lane changes in heavy traffic.",
"options": [
  "to make",
  "making",
  "make",
  "made"
],
"answer": "making",
"ruleTip": "<strong>'Avoid' (kaçınmak)</strong> fiili kural olarak ardından daima <strong>Gerund (-ing)</strong> alır: 'avoid making'.",
"tr": "Dikkatli sürücüler yoğun trafikte ani şerit değişiklikleri yapmaktan her zaman kaçınırlar."
  },
  {
"id": "vf_20",
"lvl": "B1",
"cat": "Zaman Uyumları",
"baseVerb": "work",
"prompt": "She was exhausted because she _____ (work) in the garden all morning.",
"options": [
  "has worked",
  "had been working",
  "is working",
  "works"
],
"answer": "had been working",
"ruleTip": "Geçmişteki bir durumun ('she was exhausted') geçmişte devam etmiş sebebini / sürecini vurgulamak için <strong>Past Perfect Continuous (had been working)</strong> kullanılır.",
"tr": "Tüm sabah boyunca bahçede çalıştığı için çok yorulmuştu."
  },
  {
"id": "vf_21",
"lvl": "B1",
"cat": "Edilgen & Ettirgen",
"baseVerb": "repair",
"prompt": "I don't know how to fix brakes, so I am going to have my bicycle _____ (repair) at the shop.",
"options": [
  "repairing",
  "repaired",
  "to repair",
  "repair"
],
"answer": "repaired",
"ruleTip": "Ettirgen yapı olan <strong>'have something done'</strong> kalıbında nesneden sonra <strong>V3 (Past Participle: repaired)</strong> kullanılır.",
"tr": "Frenleri nasıl tamir edeceğimi bilmiyorum, bu yüzden bisikletimi dükkanda tamir ettireceğim."
  },
  {
"id": "vf_22",
"lvl": "B1",
"cat": "Gerund & Infinitive",
"baseVerb": "see",
"prompt": "We are all looking forward to _____ (see) our old classmates at the reunion.",
"options": [
  "see",
  "seeing",
  "saw",
  "be seen"
],
"answer": "seeing",
"ruleTip": "<strong>'Look forward to'</strong> kalıbındaki 'to' bir edattır (preposition). Edatlardan sonra fiil daima <strong>-ing (seeing)</strong> alır.",
"tr": "Hepimiz buluşmada eski sınıf arkadaşlarımızı görmeyi dört gözle bekliyoruz."
  },
  {
"id": "vf_23",
"lvl": "B1",
"cat": "Zaman Uyumları",
"baseVerb": "finish",
"prompt": "By ten o'clock tonight, the chef _____ (prepare) all the desserts for tomorrow's banquet.",
"options": [
  "will prepare",
  "will have prepared",
  "prepares",
  "is preparing"
],
"answer": "will have prepared",
"ruleTip": "Gelecekteki belirli bir sınıra kadar tamamlanmış olacak eylemler için (<strong>'By + gelecek zaman'</strong>) <strong>Future Perfect (will have prepared)</strong> kullanılır.",
"tr": "Bu gece saat ona kadar şef, yarınki ziyafetin tüm tatlılarını hazırlamış olacak."
  },
  {
"id": "vf_24",
"lvl": "B1",
"cat": "Koşul & Dilek",
"baseVerb": "study",
"prompt": "If she _____ (study) harder last semester, she would have passed the scholarship exam.",
"options": [
  "studied",
  "had studied",
  "studies",
  "would study"
],
"answer": "had studied",
"ruleTip": "Geçmişe dair pişmanlık ve şartları anlatan <strong>Type 3 Conditional</strong> yapısında 'If' cümleciği <strong>Past Perfect (had studied)</strong> alır.",
"tr": "Geçen dönem daha sıkı çalışmış olsaydı, burs sınavını geçerdi."
  },
  {
"id": "vf_25",
"lvl": "B1",
"cat": "Modallar & Çıkarımlar",
"baseVerb": "be",
"prompt": "Look at the lights on in his apartment; Arthur _____ (be) at home.",
"options": [
  "must be",
  "can't be",
  "should have been",
  "would be"
],
"answer": "must be",
"ruleTip": "Mevcut güçlü bir kanıta dayanarak şimdiki zamana dair kesin çıkarım yapmak için <strong>'must + V1' (must be)</strong> kullanılır.",
"tr": "Dairesindeki ışıklara bak; Arthur kesinlikle evde olmalı."
  },
  {
"id": "vf_26",
"lvl": "B2",
"cat": "Zaman Uyumları",
"baseVerb": "wait",
"prompt": "By the time the rescue team arrived, the injured hikers _____ (wait) in the freezing cold for twelve hours.",
"options": [
  "were waiting",
  "had been waiting",
  "have waited",
  "would wait"
],
"answer": "had been waiting",
"ruleTip": "<strong>'By the time + Past Simple'</strong> geçmişteki bir sınıra kadar devam etmiş süreci belirttiği için <strong>Past Perfect Continuous ('had been waiting')</strong> gerektirir.",
"tr": "Kurtarma ekibi vardığında, yaralı dağcılar dondurucu soğukta on iki saatten beri beklemekteydi."
  },
  {
"id": "vf_27",
"lvl": "B2",
"cat": "Gerund & Infinitive",
"baseVerb": "admit / leak",
"prompt": "The former employee finally admitted _____ (leak) the confidential documents to the press.",
"options": [
  "to leak",
  "leaking",
  "to have leaked",
  "leaked"
],
"answer": "leaking",
"ruleTip": "<strong>'Admit' (itiraf etmek)</strong> fiili kural olarak doğrudan <strong>Gerund (-ing: leaking / having leaked)</strong> alır.",
"tr": "Eski çalışan sonunda gizli belgeleri basına sızdırdığını itiraf etti."
  },
  {
"id": "vf_28",
"lvl": "B2",
"cat": "Modallar & Çıkarımlar",
"baseVerb": "commit",
"prompt": "The suspect _____ (commit) the burglary because security cameras proved he was in another city.",
"options": [
  "must have committed",
  "couldn't have committed",
  "shouldn't commit",
  "might commit"
],
"answer": "couldn't have committed",
"ruleTip": "Geçmişe dair güçlü bir imkansızlık çıkarımı yapmak için <strong>'couldn't have + V3' (couldn't have committed)</strong> kullanılır.",
"tr": "Şüphelinin soygunu işlemiş olması imkansız; çünkü güvenlik kameraları onun başka bir şehirde olduğunu kanıtladı."
  },
  {
"id": "vf_29",
"lvl": "B2",
"cat": "Koşul & Dilek",
"baseVerb": "take",
"prompt": "If you _____ (take) my advice yesterday, we wouldn't be in this difficult situation now.",
"options": [
  "took",
  "had taken",
  "would take",
  "have taken"
],
"answer": "had taken",
"ruleTip": "Geçmişteki bir eylemin (yesterday) şimdiki sonucunu (now) bağlayan <strong>Mixed Conditional</strong> kalıbında If cümlesi <strong>Past Perfect ('had taken')</strong> gerektirir.",
"tr": "Dün tavsiyemi dinlemiş olsaydın, şu an bu zor durumda olmazdık."
  },
  {
"id": "vf_30",
"lvl": "B2",
"cat": "Edilgen & Ettirgen",
"baseVerb": "believe / destroy",
"prompt": "The ancient temple is believed _____ (destroy) by a colossal volcanic eruption in 400 BC.",
"options": [
  "to destroy",
  "to have been destroyed",
  "destroying",
  "being destroyed"
],
"answer": "to have been destroyed",
"ruleTip": "Günümüzdeki bir inanışın geçmişte yaşanmış edilgen bir olaya atfı için <strong>Perfect Passive Infinitive ('to have been destroyed')</strong> kullanılır.",
"tr": "Antik tapınağın M.Ö. 400 yılında devasa bir volkanik patlama ile yok edildiğine inanılmaktadır."
  },
  {
"id": "vf_31",
"lvl": "B2",
"cat": "Gerund & Infinitive",
"baseVerb": "regret / inform",
"prompt": "We regret _____ (inform) you that your loan application has been declined.",
"options": [
  "informing",
  "to inform",
  "informed",
  "having informed"
],
"answer": "to inform",
"ruleTip": "Resmi bir dille üzücü bir haber vermek için <strong>'regret to inform / say'</strong> kalıbı (infinitive) kullanılır. 'Regret -ing' ise geçmişte yapılan bir şeyden pişman olmaktır.",
"tr": "Kredi başvurunuzun reddedildiğini bildirmekten üzüntü duyarız."
  },
  {
"id": "vf_32",
"lvl": "B2",
"cat": "Gerund & Infinitive",
"baseVerb": "object to / pay",
"prompt": "Several citizens strongly objected to _____ (pay) additional municipal taxes for road maintenance.",
"options": [
  "pay",
  "paying",
  "paid",
  "to pay"
],
"answer": "paying",
"ruleTip": "<strong>'Object to' (itiraz etmek)</strong> kalıbındaki 'to' bir edat olduğu için ardından <strong>Gerund (-ing: paying)</strong> gelir.",
"tr": "Birçok vatandaş yol bakımı için ek belediye vergisi ödemeye şiddetle itiraz etti."
  },
  {
"id": "vf_33",
"lvl": "B2",
"cat": "Edilgen & Ettirgen",
"baseVerb": "get / sign",
"prompt": "She managed to get the director _____ (sign) the contract before he left for Tokyo.",
"options": [
  "sign",
  "to sign",
  "signed",
  "signing"
],
"answer": "to sign",
"ruleTip": "Ettirgen yapılarda <strong>'get someone to do something'</strong> kuralı geçerlidir; kişiden sonra <strong>to-infinitive (to sign)</strong> gelir.",
"tr": "Tokyo'ya gitmeden önce müdüre sözleşmeyi imzalatmayı başardı."
  },
  {
"id": "vf_34",
"lvl": "B2",
"cat": "Edilgen & Ettirgen",
"baseVerb": "make / apologize",
"prompt": "The strict teacher made the mischievous student _____ (apologize) in front of the whole class.",
"options": [
  "to apologize",
  "apologize",
  "apologizing",
  "apologized"
],
"answer": "apologize",
"ruleTip": "<strong>'Make someone do something'</strong> ettirgen kalıbında fiil yalın halde (<strong>bare infinitive: apologize</strong>) kullanılır.",
"tr": "Sert öğretmen, yaramaz öğrenciye bütün sınıfın önünde özür diletti."
  },
  {
"id": "vf_35",
"lvl": "B2",
"cat": "Modallar & Çıkarımlar",
"baseVerb": "needn't / buy",
"prompt": "You _____ (buy) so much fresh bread; we already had two loaves in the pantry!",
"options": [
  "didn't need to buy",
  "needn't have bought",
  "mustn't buy",
  "couldn't buy"
],
"answer": "needn't have bought",
"ruleTip": "Geçmişte yapılmasına gerek olmadığı halde boş yere yapılan bir eylem için <strong>'needn't have + V3' (needn't have bought)</strong> kullanılır.",
"tr": "Bu kadar çok taze ekmek almana gerek yoktu; kilerde zaten iki somunumuz vardı!"
  },
  {
"id": "vf_36",
"lvl": "B2",
"cat": "Koşul & Dilek",
"baseVerb": "wish / study",
"prompt": "I wish I _____ (study) computer science instead of law when I was at university.",
"options": [
  "studied",
  "had studied",
  "would study",
  "study"
],
"answer": "had studied",
"ruleTip": "Geçmişe dair dilek ve pişmanlıklarda (<strong>'wish + geçmiş zaman'</strong>) daima <strong>Past Perfect (had studied)</strong> kullanılır.",
"tr": "Keşke üniversitedeyken hukuk yerine bilgisayar mühendisliği okumuş olsaydım."
  },
  {
"id": "vf_37",
"lvl": "B2",
"cat": "Kısaltmalar (Participles)",
"baseVerb": "graduate",
"prompt": "_____ (graduate) from Harvard Law School, Amanda joined a prestigious international firm.",
"options": [
  "Having graduated",
  "Graduated",
  "To graduate",
  "Graduating"
],
"answer": "Having graduated",
"ruleTip": "Cümle başında, ana eylemden daha önce tamamlanmış bir eylemi bağlaçsız kısaltmak için <strong>Perfect Participle ('Having + V3': Having graduated)</strong> kullanılır.",
"tr": "Harvard Hukuk Fakültesi'nden mezun olduktan sonra Amanda saygın bir uluslararası şirkete katıldı."
  },
  {
"id": "vf_38",
"lvl": "B2",
"cat": "Subjunctive",
"baseVerb": "rather / go",
"prompt": "I would rather you _____ (not go) out alone so late at night.",
"options": [
  "don't go",
  "didn't go",
  "not go",
  "won't go"
],
"answer": "didn't go",
"ruleTip": "<strong>'Would rather + Özne'</strong> yapısı şimdiki/genel zaman tercihi belirtirken <strong>Past Simple (didn't go)</strong> alır.",
"tr": "Gece bu kadar geç saatte dışarı tek başına çıkmamanı tercih ederim."
  },
  {
"id": "vf_39",
"lvl": "B2",
"cat": "Zaman Uyumları",
"baseVerb": "graduate",
"prompt": "By this time next year, my daughter _____ (graduate) from medical school.",
"options": [
  "will graduate",
  "will have graduated",
  "graduates",
  "is graduating"
],
"answer": "will have graduated",
"ruleTip": "Gelecekteki belirli bir zamana kadar eylemin tamamlanacağını belirten <strong>'By this time next year'</strong> ifadesi <strong>Future Perfect (will have graduated)</strong> gerektirir.",
"tr": "Gelecek yıl bu zamanlar kızım tıp fakültesinden mezun olmuş olacak."
  },
  {
"id": "vf_40",
"lvl": "B2",
"cat": "Gerund & Infinitive",
"baseVerb": "resist",
"prompt": "Despite being on a strict diet, she couldn't resist _____ (eat) a slice of chocolate cake.",
"options": [
  "to eat",
  "eating",
  "eat",
  "eaten"
],
"answer": "eating",
"ruleTip": "<strong>'Can't resist' (kendini alamamak / direnememek)</strong> ifadesi ardından daima <strong>Gerund (-ing: eating)</strong> alır.",
"tr": "Sıkı bir diyette olmasına rağmen, bir dilim çikolatalı pasta yemekten kendini alamadı."
  },
  {
"id": "vf_41",
"lvl": "C1",
"cat": "Koşul & Dilek",
"baseVerb": "realize",
"prompt": "Had the engineers _____ (realize) the structural flaw earlier, the catastrophe would have been prevented.",
"options": [
  "realize",
  "realized",
  "been realized",
  "realizing"
],
"answer": "realized",
"ruleTip": "Type 3 devrik şart cümlesinde <strong>'Had + Özne + V3' (Had the engineers realized)</strong> kalıbı kullanılır; 'If the engineers had realized' ile eş anlamlıdır.",
"tr": "Mühendisler yapısal kusuru daha önce fark etmiş olsalardı felaket önlenebilirdi."
  },
  {
"id": "vf_42",
"lvl": "C1",
"cat": "Koşul & Dilek",
"baseVerb": "resign",
"prompt": "Were the prime minister _____ (resign) unexpectedly, the entire cabinet would dissolve.",
"options": [
  "resigning",
  "to resign",
  "resigned",
  "resigns"
],
"answer": "to resign",
"ruleTip": "Type 2 devrik şart cümlesinde fiil içeren durumlarda <strong>'Were + Özne + to-Infinitive' (Were the prime minister to resign)</strong> yapısı kullanılır.",
"tr": "Başbakan beklenmedik bir şekilde istifa edecek olursa, tüm kabine dağılır."
  },
  {
"id": "vf_43",
"lvl": "C1",
"cat": "Subjunctive",
"baseVerb": "comply",
"prompt": "It is imperative that every laboratory employee _____ (comply) with international biosafety regulations.",
"options": [
  "complies",
  "comply",
  "complied",
  "will comply"
],
"answer": "comply",
"ruleTip": "Gereklilik bildiren sıfatlardan (imperative, essential, crucial) sonraki 'that' cümlesinde <strong>Subjunctive (yalın fiil / bare infinitive: comply)</strong> kullanılır.",
"tr": "Her laboratuvar çalışanının uluslararası biyogüvenlik yönetmeliklerine uyması zorunludur."
  },
  {
"id": "vf_44",
"lvl": "C1",
"cat": "Kısaltmalar (Participles)",
"baseVerb": "warn",
"prompt": "_____ (warn) repeatedly about the impending storm, the expedition team chose to proceed nonetheless.",
"options": [
  "Warning",
  "Having been warned",
  "Warned",
  "To have warned"
],
"answer": "Having been warned",
"ruleTip": "Özneden önce gerçekleşmiş ve edilgen olan bir durumu nitelemek için <strong>Perfect Passive Participle ('Having been warned')</strong> kullanılır.",
"tr": "Yaklaşan fırtına konusunda defalarca uyarılmış olmalarına rağmen, keşif ekibi yine de yola devam etmeyi seçti."
  },
  {
"id": "vf_45",
"lvl": "C1",
"cat": "Subjunctive",
"baseVerb": "leave",
"prompt": "It is high time governments _____ (take) decisive measures against industrial deforestation.",
"options": [
  "take",
  "took",
  "had taken",
  "would take"
],
"answer": "took",
"ruleTip": "<strong>'It is high time + Özne'</strong> yapısı gecikmiş bir eylemi vurgular ve kural olarak daima <strong>Past Simple (took)</strong> gerektirir.",
"tr": "Hükümetlerin endüstriyel ormansızlaşmaya karşı kararlı adımlar atmasının vakti çoktan geldi de geçiyor."
  },
  {
"id": "vf_46",
"lvl": "C1",
"cat": "Edilgen & Ettirgen",
"baseVerb": "rumor / flee",
"prompt": "The deposed monarch is rumored _____ (flee) the country with substantial state treasures.",
"options": [
  "to flee",
  "to have fled",
  "fleeing",
  "having fled"
],
"answer": "to have fled",
"ruleTip": "Hakkında şu an dedikodu yapılan kişinin geçmişteki eylemini nitelemek için <strong>Perfect Active Infinitive ('to have fled')</strong> kullanılır.",
"tr": "Devrilen hükümdarın önemli devlet hazineleriyle birlikte ülkeden kaçtığı söyleniyor."
  },
  {
"id": "vf_47",
"lvl": "C1",
"cat": "Zaman Uyumları",
"baseVerb": "scarcely / step",
"prompt": "Scarcely _____ (he / step) out of the terminal when the torrential rain poured down.",
"options": [
  "he stepped",
  "had he stepped",
  "did he step",
  "he had stepped"
],
"answer": "had he stepped",
"ruleTip": "Cümle başında <strong>'Scarcely / Hardly ... when'</strong> veya 'No sooner ... than' zarfları yer aldığında cümle devrik Past Perfect (<strong>had + özne + V3: had he stepped</strong>) gerektirir.",
"tr": "Terminalden henüz adımını atmıştı ki bardaktan boşanırcasına yağmur bastırdı."
  },
  {
"id": "vf_48",
"lvl": "C1",
"cat": "Gerund & Infinitive",
"baseVerb": "blame",
"prompt": "The senator vehemently denied _____ (have) any involvement in the offshore tax scandal.",
"options": [
  "to have",
  "having",
  "have",
  "had"
],
"answer": "having",
"ruleTip": "<strong>'Deny'</strong> fiilinden sonra bir durum veya eylemi reddetmek için <strong>Gerund (-ing: having)</strong> kullanılır.",
"tr": "Senatör, kıyı ötesi vergi skandalıyla herhangi bir bağlantısı olduğunu şiddetle reddetti."
  },
  {
"id": "vf_49",
"lvl": "C1",
"cat": "Subjunctive",
"baseVerb": "propose",
"prompt": "The board of directors proposed that a neutral auditor _____ (appoint) without delay.",
"options": [
  "is appointed",
  "be appointed",
  "was appointed",
  "appointed"
],
"answer": "be appointed",
"ruleTip": "Öneri bildiren 'propose that' cümlesinde edilgen yapı için <strong>Subjunctive 'be + V3' (be appointed)</strong> kullanılır.",
"tr": "Yönetim kurulu, gecikmeksizin tarafsız bir denetçinin atanmasını teklif etti."
  },
  {
"id": "vf_50",
"lvl": "C1",
"cat": "Modallar & Çıkarımlar",
"baseVerb": "anticipate",
"prompt": "Given his profound expertise, he might reasonably _____ (anticipate) the volatility of the crypto market.",
"options": [
  "anticipate",
  "have anticipated",
  "be anticipating",
  "anticipated"
],
"answer": "have anticipated",
"ruleTip": "Geçmişe dönük makul bir olasılık veya beklenti çıkarımı için <strong>'might have + V3' (might have anticipated)</strong> kullanılır.",
"tr": "Derin uzmanlığı göz önüne alındığında, kripto piyasasının dalgalanmasını makul bir şekilde öngörmüş olabilirdi."
  },
  {
"id": "vf_51",
"lvl": "B2",
"cat": "Zaman Uyumları",
"baseVerb": "sail",
"prompt": "By next Friday, the transatlantic cargo vessel _____ (sail) for eighteen consecutive days.",
"options": [
  "will sail",
  "will have been sailing",
  "is sailing",
  "has sailed"
],
"answer": "will have been sailing",
"ruleTip": "Gelecekteki belirli bir tarihe kadar eylemin devam etmekte olacağı süreci vurgulamak için <strong>Future Perfect Continuous ('will have been sailing')</strong> kullanılır.",
"tr": "Gelecek cumaya kadar transatlantik kargo gemisi aralıksız on sekiz gündür seyir halinde olmuş olacak."
  },
  {
"id": "vf_52",
"lvl": "B1",
"cat": "Gerund & Infinitive",
"baseVerb": "try / open",
"prompt": "The key won't turn. Why don't you try _____ (spray) some lubricant into the lock?",
"options": [
  "to spray",
  "spraying",
  "spray",
  "sprayed"
],
"answer": "spraying",
"ruleTip": "Bir sorunu çözmek için deneme amaçlı bir yöntem uygulamak <strong>'try + Gerund' (try spraying)</strong> ile ifade edilir. 'Try to do' ise güçlük içeren bir şeyi başarmaya çabalamaktır.",
"tr": "Anahtar dönmüyor. Kilidin içine biraz yağlayıcı sıkmayı denesene?"
  },
  {
"id": "vf_53",
"lvl": "B2",
"cat": "Gerund & Infinitive",
"baseVerb": "try / reach",
"prompt": "She was breathless because she had been trying _____ (reach) the summit before dusk.",
"options": [
  "reaching",
  "to reach",
  "reach",
  "reached"
],
"answer": "to reach",
"ruleTip": "Zorlu bir amaca ulaşmak için fiziksel/zihinsel çaba sarf etmek <strong>'try + to-infinitive' (try to reach)</strong> gerektirir.",
"tr": "Nefes nefeseydi çünkü alacakaranlıktan önce zirveye ulaşmaya çabalıyordu."
  },
  {
"id": "vf_54",
"lvl": "A2",
"cat": "Zaman Uyumları",
"baseVerb": "rain",
"prompt": "Take an umbrella with you; it looks like it _____ (rain) any minute.",
"options": [
  "is going to rain",
  "rained",
  "has rained",
  "was raining"
],
"answer": "is going to rain",
"ruleTip": "Gözle görülür belirgin bir kanıta ('it looks like') dayalı yakın gelecek tahminlerinde <strong>'be going to' (is going to rain)</strong> kullanılır.",
"tr": "Yanına bir şemsiye al; her an yağmur yağacak gibi görünüyor."
  },
  {
"id": "vf_55",
"lvl": "B2",
"cat": "Edilgen & Ettirgen",
"baseVerb": "renovate",
"prompt": "The historic opera house _____ (currently / renovate) by a team of heritage specialists.",
"options": [
  "is currently renovated",
  "is currently being renovated",
  "was currently renovated",
  "has currently renovated"
],
"answer": "is currently being renovated",
"ruleTip": "Şu anda devam etmekte olan edilgen bir restorasyon süreci için <strong>Present Continuous Passive (is currently being renovated)</strong> kullanılır.",
"tr": "Tarihi opera binası şu anda bir miras uzmanları ekibi tarafından restore edilmektedir."
  },
  {
"id": "vf_56",
"lvl": "C1",
"cat": "Koşul & Dilek",
"baseVerb": "require",
"prompt": "Should anyone _____ (require) further clarification regarding the syllabus, please consult the advisor.",
"options": [
  "requires",
  "require",
  "required",
  "will require"
],
"answer": "require",
"ruleTip": "Type 1 devrik şart cümlesinde (<strong>'Should + Özne + V1'</strong>) fiil daima yalın halde (<strong>require</strong>) kalır; 3. tekil şahıs takısı almaz.",
"tr": "Müfredatla ilgili daha fazla açıklamaya ihtiyaç duyan olursa, lütfen danışmana başvursun."
  },
  {
"id": "vf_57",
"lvl": "B1",
"cat": "Modallar & Çıkarımlar",
"baseVerb": "leave",
"prompt": "His coat is still on the rack, so he _____ (cannot / leave) the office yet.",
"options": [
  "must leave",
  "cannot have left",
  "should have left",
  "might leave"
],
"answer": "cannot have left",
"ruleTip": "Paltonun hala askıda olması kanıtına dayanarak geçmişe dönük kesin imkansızlık çıkarımı: <strong>'cannot have + V3' (cannot have left)</strong>.",
"tr": "Paltosu hala askılıkta, bu yüzden ofisten henüz ayrılmış olması imkansız."
  },
  {
"id": "vf_58",
"lvl": "B2",
"cat": "Subjunctive",
"baseVerb": "demand",
"prompt": "The human rights committee demanded that the detained journalist _____ (release) immediately.",
"options": [
  "is released",
  "be released",
  "was released",
  "releases"
],
"answer": "be released",
"ruleTip": "Talep bildiren 'demand that' yapısından sonra pasif subjunctive kalıbı <strong>'be + V3' (be released)</strong> olarak kullanılır.",
"tr": "İnsan hakları komitesi, gözaltındaki gazetecinin derhal serbest bırakılmasını talep etti."
  },
  {
"id": "vf_59",
"lvl": "B1",
"cat": "Zaman Uyumları",
"baseVerb": "wait",
"prompt": "How long _____ (you / wait) for the bus before it finally showed up?",
"options": [
  "have you waited",
  "had you been waiting",
  "did you wait",
  "were you waiting"
],
"answer": "had you been waiting",
"ruleTip": "Geçmişte başka bir eyleme kadar ('before it showed up') devam etmiş olan süreci sorgulamak için <strong>Past Perfect Continuous ('had you been waiting')</strong> kullanılır.",
"tr": "Otobüs nihayet gelmeden önce ne kadar süredir beklemekteydin?"
  },
  {
"id": "vf_60",
"lvl": "C1",
"cat": "Kısaltmalar (Participles)",
"baseVerb": "shock",
"prompt": "_____ (shock) by the sudden announcement, the employees stared in complete silence.",
"options": [
  "Shocking",
  "Shocked",
  "Having shocked",
  "To shock"
],
"answer": "Shocked",
"ruleTip": "Öznenin etkilendiği duygusal/edilgen durumu cümle başında kısaltmak için <strong>Past Participle (V3: Shocked)</strong> kullanılır.",
"tr": "Ani duyuru karşısında şok olan çalışanlar tam bir sessizlik içinde bakakaldılar."
  },
  {
"id": "vf_61",
"lvl": "B2",
"cat": "Gerund & Infinitive",
"baseVerb": "confess / forge",
"prompt": "Under intense cross-examination, the accountant confessed to _____ (forge) the financial statements.",
"options": [
  "forge",
  "forging",
  "have forged",
  "to forge"
],
"answer": "forging",
"ruleTip": "<strong>'Confess to' (itiraf etmek)</strong> kalıbındaki 'to' bir edat olduğu için ardından <strong>Gerund (-ing: forging)</strong> gelir.",
"tr": "Yoğun çapraz sorgu altında muhasebeci mali tabloları tahrif ettiğini itiraf etti."
  },
  {
"id": "vf_62",
"lvl": "B2",
"cat": "Koşul & Dilek",
"baseVerb": "help",
"prompt": "Without your financial backing, our startup _____ (never / survive) the pandemic.",
"options": [
  "never survived",
  "would never have survived",
  "will never survive",
  "never survives"
],
"answer": "would never have survived",
"ruleTip": "'Without' kalıbı geçmişe dönük gizli bir Type 3 şartı ifade eder ve ana cümlede <strong>'would have + V3' (would never have survived)</strong> gerektirir.",
"tr": "Senin finansal desteğin olmasaydı, girişimimiz pandemiyi asla atlatamazdı."
  },
  {
"id": "vf_63",
"lvl": "C1",
"cat": "Subjunctive",
"baseVerb": "insist",
"prompt": "The union representatives insisted that wages _____ (adjust) to reflect the inflation rate.",
"options": [
  "are adjusted",
  "be adjusted",
  "were adjusted",
  "adjusted"
],
"answer": "be adjusted",
"ruleTip": "Şart koşma ve ısrar fiili olan 'insist that' yapısından sonra pasif subjunctive kalıbı <strong>'be + V3' (be adjusted)</strong> kullanılır.",
"tr": "Sendika temsilcileri, ücretlerin enflasyon oranını yansıtacak şekilde ayarlanmasında ısrar etti."
  },
  {
"id": "vf_64",
"lvl": "A2",
"cat": "Zaman Uyumları",
"baseVerb": "see",
"prompt": "I haven't seen Emily _____ (since) she moved to Manchester.",
"options": [
  "for",
  "since",
  "during",
  "while"
],
"answer": "since",
"ruleTip": "Geçmişte eylemin başladığı kesin zaman noktasını veya geçmiş zaman cümlesini bağlamak için <strong>'since'</strong> kullanılır.",
"tr": "Manchester'a taşındığından beri Emily'yi görmedim."
  },
  {
"id": "vf_65",
"lvl": "B1",
"cat": "Gerund & Infinitive",
"baseVerb": "waste / argue",
"prompt": "It is completely pointless _____ (waste) time arguing over trivial matters.",
"options": [
  "wasting",
  "to waste",
  "waste",
  "wasted"
],
"answer": "to waste",
"ruleTip": "<strong>'It is + sıfat'</strong> kalıplarından sonra (pointless, difficult, easy, important) <strong>to-infinitive (to waste)</strong> kullanılır.",
"tr": "Önemsiz meseleler üzerinde tartışarak vakit kaybetmek tamamen anlamsızdır."
  },
  {
"id": "vf_66",
"lvl": "B2",
"cat": "Edilgen & Ettirgen",
"baseVerb": "expect",
"prompt": "All attendees are expected _____ (arrive) at least fifteen minutes prior to the keynote address.",
"options": [
  "arriving",
  "to arrive",
  "arrive",
  "arrived"
],
"answer": "to arrive",
"ruleTip": "Edilgen fiillerden (be expected, be required, be allowed) sonra gelen fiiller <strong>to-infinitive (to arrive)</strong> kalıbında olur.",
"tr": "Tüm katılımcıların açılış konuşmasından en az on beş dakika önce gelmeleri beklenmektedir."
  },
  {
"id": "vf_67",
"lvl": "C1",
"cat": "Kısaltmalar (Participles)",
"baseVerb": "know",
"prompt": "Not _____ (know) how to handle the sophisticated equipment, the intern asked for assistance.",
"options": [
  "knowing",
  "known",
  "to know",
  "having known"
],
"answer": "knowing",
"ruleTip": "Gerekçe bildiren cümlelerin ('Because he did not know...') olumsuz etken kısaltması <strong>'Not knowing'</strong> şeklinde yapılır.",
"tr": "Gelişmiş ekipmanı nasıl kullanacağını bilmediği için stajyer yardım istedi."
  },
  {
"id": "vf_68",
"lvl": "B2",
"cat": "Modallar & Çıkarımlar",
"baseVerb": "call",
"prompt": "Why didn't you answer my messages? You could _____ (call) me when you landed!",
"options": [
  "call",
  "have called",
  "be calling",
  "called"
],
"answer": "have called",
"ruleTip": "Geçmişte mümkün olan ama yapılmamış bir eylem için sitem/eleştiri: <strong>'could have + V3' (could have called)</strong>.",
"tr": "Mesajlarıma neden cevap vermedin? Uçağın indiğinde beni arayabilirdin!"
  },
  {
"id": "vf_69",
"lvl": "C1",
"cat": "Koşul & Dilek",
"baseVerb": "tell",
"prompt": "I would rather you _____ (tell) me the whole truth before I signed that partnership contract.",
"options": [
  "told",
  "had told",
  "tell",
  "have told"
],
"answer": "had told",
"ruleTip": "<strong>'Would rather + Özne'</strong> yapısı geçmişe dair bir pişmanlık/tercih belirttiğinde <strong>Past Perfect (had told)</strong> alır.",
"tr": "O ortaklık sözleşmesini imzalamadan önce bana bütün gerçeği söylemiş olmanı dilerdim."
  },
  {
"id": "vf_70",
"lvl": "B1",
"cat": "Zaman Uyumları",
"baseVerb": "hear",
"prompt": "As soon as she _____ (hear) the siren, she pulled her vehicle over to the shoulder.",
"options": [
  "heard",
  "had heard",
  "was hearing",
  "hears"
],
"answer": "heard",
"ruleTip": "<strong>'As soon as'</strong> peş peşe gerçekleşen iki ani geçmiş eylemi birbirine bağlarken her iki tarafta da <strong>Past Simple (heard ... pulled over)</strong> kullanılır.",
"tr": "Siren sesini duyar duymaz aracını emniyet şeridine çekti."
  }
];

let activeVfLevel = 'ALL';
let activeVfCategory = 'ALL';
let vfActiveQuestions = [];
let vfCurrentIndex = 0;
let vfCorrect = 0;
let vfWrong = 0;
let vfStreak = 0;
let vfAnswered = false;

function setVerbFormsLevel(lvl) {
  activeVfLevel = lvl;
  ['ALL', 'A1-A2', 'B1', 'B2', 'C1'].forEach(l => {
    const btn = document.getElementById('vfLvl-' + l);
    if (!btn) return;
    if (l === lvl) {
      btn.className = 'px-2.5 py-1 rounded-lg bg-[#165B68] text-white border border-[#165B68] font-medium transition shrink-0';
    } else {
      btn.className = 'px-2.5 py-1 rounded-lg bg-[#F7F6F2] text-[#687885] hover:text-[#142330] border border-[#DFDBD2] transition shrink-0';
    }
  });
  restartVerbFormsTest();
}

function setVerbFormsCategory(cat) {
  activeVfCategory = cat;
  restartVerbFormsTest();
}

function getFilteredVerbFormsPool() {
  return verbFormsQuestionsData.filter(q => {
    if (activeVfLevel === 'A1-A2' && !(q.lvl === 'A1' || q.lvl === 'A2')) return false;
    if (activeVfLevel === 'B1' && q.lvl !== 'B1') return false;
    if (activeVfLevel === 'B2' && q.lvl !== 'B2') return false;
    if (activeVfLevel === 'C1' && q.lvl !== 'C1') return false;

    if (activeVfCategory !== 'ALL' && q.cat !== activeVfCategory) return false;
    return true;
  });
}

function restartVerbFormsTest() {
  startVerbFormsTest();
}

function startVerbFormsTest() {
  const compBox = document.getElementById('vfCompleteBox');
  const cardBox = document.getElementById('grammarVerbFormsCard');
  if (compBox) compBox.classList.add('hidden');
  if (cardBox) cardBox.classList.remove('hidden');

  const pool = getFilteredVerbFormsPool();
  const count = Math.min(15, pool.length > 0 ? pool.length : 15);
  if (pool.length === 0) {
    vfActiveQuestions = shuffleArray([...verbFormsQuestionsData]).slice(0, count);
  } else {
    vfActiveQuestions = shuffleArray([...pool]).slice(0, count);
  }

  vfCurrentIndex = 0;
  vfCorrect = 0;
  vfWrong = 0;
  vfStreak = 0;
  renderVerbFormQuestion();
}

function renderVerbFormQuestion() {
  if (vfCurrentIndex >= vfActiveQuestions.length) {
    showVerbFormsComplete();
    return;
  }

  vfAnswered = false;
  const q = vfActiveQuestions[vfCurrentIndex];
  if (!q) return;

  const nextBtn = document.getElementById('vfNextBtn');
  const fbBox = document.getElementById('vfFeedbackBox');
  if (nextBtn) nextBtn.classList.add('hidden');
  if (fbBox) fbBox.classList.add('hidden');

  const lvlBadge = document.getElementById('vfLvlBadge');
  const catBadge = document.getElementById('vfCatBadge');
  const baseBadge = document.getElementById('vfBaseVerbBadge');
  const curQ = document.getElementById('vfCurrentQ');
  const totQ = document.getElementById('vfTotalQ');
  const streak = document.getElementById('vfStreakCount');

  if (lvlBadge) lvlBadge.innerText = q.lvl;
  if (catBadge) catBadge.innerText = q.cat;
  if (baseBadge) baseBadge.innerText = `Kök: ${q.baseVerb}`;
  if (curQ) curQ.innerText = vfCurrentIndex + 1;
  if (totQ) totQ.innerText = vfActiveQuestions.length;
  if (streak) streak.innerText = vfStreak;

  const promptEl = document.getElementById('vfPromptSentence');
  if (promptEl) {
    const formattedPrompt = q.prompt.replace(
      '_____',
      `<span id="vfBlankSpan" class="px-3 py-1 rounded-xl bg-[#E5F0F2] border border-[#BBD6DC] text-[#9E3F2E] font-mono font-bold inline-block shadow-inner mx-1">______</span>`
    );
    promptEl.innerHTML = formattedPrompt;
  }

  const grid = document.getElementById('vfOptionsGrid');
  if (grid) {
    const letters = ['A', 'B', 'C', 'D'];
    grid.innerHTML = q.options.map((opt, idx) => `
      <button onclick="handleVerbFormAnswer(${idx})" id="vfOptBtn-${idx}" class="vf-opt-btn p-4 rounded-2xl border border-[#DFDBD2] bg-[#F7F6F2] hover:bg-[#ECE9E1] hover:border-[#BBD6DC] text-left text-xs sm:text-sm font-medium text-[#142330] transition active:scale-95 shadow-sm flex items-center gap-3">
        <span class="w-7 h-7 rounded-lg bg-[#F7F6F2] border border-[#DFDBD2] text-[#465866] flex items-center justify-center font-mono font-bold text-xs shrink-0">${letters[idx]}</span>
        <span class="text-[#142330] font-sans font-medium tracking-wide">${escapeHtmlAttr(opt)}</span>
      </button>
    `).join('');
  }
}

function handleVerbFormAnswer(optIdx) {
  if (vfAnswered) return;
  vfAnswered = true;

  const q = vfActiveQuestions[vfCurrentIndex];
  if (!q) return;

  const chosen = q.options[optIdx];
  const isCorrect = chosen.trim().toLowerCase() === q.answer.trim().toLowerCase();

  document.querySelectorAll('.vf-opt-btn').forEach((btn, idx) => {
    btn.disabled = true;
    if (q.options[idx].trim().toLowerCase() === q.answer.trim().toLowerCase()) {
      btn.className = 'vf-opt-btn p-4 rounded-2xl border-2 border-[#1B6B4A] bg-[#EAF5F0] text-[#142330] font-medium text-xs sm:text-sm shadow-md flex items-center gap-3 anim-correct-pop';
    } else if (idx === optIdx && !isCorrect) {
      btn.className = 'vf-opt-btn p-4 rounded-2xl border-2 border-[#165B68] bg-[#E5F0F2] text-[#142330] font-medium text-xs sm:text-sm shadow-md flex items-center gap-3 anim-shake';
    } else {
      btn.className = 'vf-opt-btn p-4 rounded-2xl border border-[#ECE9E1] bg-[#F7F6F2] text-[#687885] text-xs sm:text-sm flex items-center gap-3 opacity-60';
    }
  });

  const blankSpan = document.getElementById('vfBlankSpan');
  if (blankSpan) {
    if (isCorrect) {
      blankSpan.className = 'px-3 py-1 rounded-xl vx-ans-ok font-bold inline-block mx-1';
      blankSpan.innerText = q.answer;
    } else {
      blankSpan.className = 'px-3 py-1 rounded-xl vx-ans-bad font-bold inline-block mx-1';
      blankSpan.innerText = q.answer;
    }
  }

  const fbBox = document.getElementById('vfFeedbackBox');
  const fbStatus = document.getElementById('vfFeedbackStatus');
  const trBox = document.getElementById('vfTranslationBox');
  const ruleTip = document.getElementById('vfRuleTip');
  const vaultBtn = document.getElementById('vfVaultBadgeBtn');

  if (isCorrect) {
    vfCorrect++;
    vfStreak++;
    triggerHaptic('success');
    updateHeatStreak(true);

    if (fbStatus) {
      fbStatus.className = 'font-bold text-sm text-[#1B6B4A] flex items-center gap-2';
      fbStatus.innerHTML = `<span>Harika! Doğru Seçim:</span> <strong class="font-mono text-[#1B6B4A]">"${q.answer}"</strong>`;
    }
    if (fbBox) {
      fbBox.className = 'p-5 rounded-2xl border border-[#B5DEC9] bg-[#EAF5F0] text-left text-xs sm:text-sm space-y-3 transition-all';
      fbBox.classList.remove('hidden');
    }
    if (vaultBtn) vaultBtn.classList.add('hidden');
  } else {
    vfWrong++;
    vfStreak = 0;
    triggerHaptic('error');
    updateHeatStreak(false);

    if (fbStatus) {
      fbStatus.className = 'font-bold text-sm text-[#B03535] flex items-center gap-2';
      fbStatus.innerHTML = `<span>Yanlış Cevap.</span> Doğrusu: <strong class="font-mono text-[#142330] bg-[#E5F0F2] px-2 py-0.5 rounded border border-[#BBD6DC]">"${q.answer}"</strong>`;
    }
    if (fbBox) {
      fbBox.className = 'p-5 rounded-2xl border border-[#BBD6DC] bg-[#F7F6F2] text-left text-xs sm:text-sm space-y-3 transition-all';
      fbBox.classList.remove('hidden');
    }

    // Otomatik Hata Kasasına ekle
    addMistakeToVault({
      type: 'grammar',
      word: q.baseVerb || q.answer,
      prompt: q.prompt,
      options: q.options,
      answer: q.answer,
      explanation: q.ruleTip
    });

    if (vaultBtn) {
      vaultBtn.classList.remove('hidden');
      vaultBtn.innerText = 'Hata Kasasına Eklendi';
    }
  }

  if (trBox) trBox.innerText = `"${q.tr}"`;
  if (ruleTip) {
    const vfTopic = (typeof GRAMMAR_EXERCISE_LINKS !== 'undefined') ? GRAMMAR_EXERCISE_LINKS.vf[q.id] : null;
    ruleTip.innerHTML = q.ruleTip + (vfTopic ? `<div class="pt-2">${grammarLinkChip(vfTopic)}</div>` : '');
  }

  const streakEl = document.getElementById('vfStreakCount');
  if (streakEl) streakEl.innerText = vfStreak;

  logHeatmapActivity(1);

  const nextBtn = document.getElementById('vfNextBtn');
  if (nextBtn) nextBtn.classList.remove('hidden');
}

function nextVerbFormQuestion() {
  vfCurrentIndex++;
  renderVerbFormQuestion();
}

function speakVerbFormSentence() {
  const q = vfActiveQuestions[vfCurrentIndex];
  if (!q) return;
  const textToSpeak = vfAnswered ? q.prompt.replace('_____', q.answer) : q.prompt.replace('_____', 'blank');
  speakText(textToSpeak, 0.90);
}

function showVerbFormsComplete() {
  const cardBox = document.getElementById('grammarVerbFormsCard');
  const compBox = document.getElementById('vfCompleteBox');
  if (cardBox) cardBox.classList.add('hidden');
  if (compBox) compBox.classList.remove('hidden');

  const total = vfActiveQuestions.length;
  const pct = Math.round((vfCorrect / (total || 1)) * 100);
  const summaryEl = document.getElementById('vfCompleteSummary');
  if (summaryEl) {
    summaryEl.innerHTML = `<strong>${total}</strong> soruda <strong>${vfCorrect}</strong> doğru, <strong>${vfWrong}</strong> yanlış (%${pct} Başarı).`;
  }

  if (pct >= 80) triggerConfetti();
}

function addCurrentVerbMistakeToVault() {
  const q = vfActiveQuestions[vfCurrentIndex];
  if (!q) return;
  addMistakeToVault({
    type: 'grammar',
    word: q.baseVerb || q.answer,
    prompt: q.prompt,
    options: q.options,
    answer: q.answer,
    explanation: q.ruleTip
  });
  const vaultBtn = document.getElementById('vfVaultBadgeBtn');
  if (vaultBtn) vaultBtn.innerText = 'Kasada Kayıtlı';
  showFloatingToast('Soru Hata Kasasına eklendi.');
}

const prepositionArenaData = [
  {
"item": "rely",
"prep": "on",
"type": "prep",
"tr": "güvenmek, bel bağlamak",
"ex": "Modern businesses rely heavily on automated algorithms."
  },
  {
"item": "comply",
"prep": "with",
"type": "prep",
"tr": "uymak, riayet etmek",
"ex": "All institutions must comply with environmental regulations."
  },
  {
"item": "prevent someone",
"prep": "from",
"type": "prep",
"tr": "birinin bir şey yapmasını önlemek",
"ex": "Strict laws prevent companies from exploiting workers."
  },
  {
"item": "account",
"prep": "for",
"type": "prep",
"tr": "oluşturmak, açıklamak",
"ex": "Renewable energy accounts for nearly thirty percent of total output."
  },
  {
"item": "deprive someone",
"prep": "of",
"type": "prep",
"tr": "birini bir şeyden mahrum bırakmak",
"ex": "Sleep deprivation deprives the brain of essential restorative cycles."
  },
  {
"item": "contribute",
"prep": "to",
"type": "prep",
"tr": "katkıda bulunmak, neden olmak",
"ex": "Heavy vehicle emissions contribute to urban atmospheric pollution."
  },
  {
"item": "abstain",
"prep": "from",
"type": "prep",
"tr": "kaçınmak, çekinmek, uzak durmak",
"ex": "Citizens chose to abstain from voting in the controversial referendum."
  },
  {
"item": "cope",
"prep": "with",
"type": "prep",
"tr": "başa çıkmak, üstesinden gelmek",
"ex": "Hospitals struggled to cope with the surge of seasonal influenza patients."
  },
  {
"item": "insist",
"prep": "on",
"type": "prep",
"tr": "ısrar etmek, diretmek",
"ex": "The professor insisted on submitting the thesis before midnight."
  },
  {
"item": "succeed",
"prep": "in",
"type": "prep",
"tr": "başarmak, muvaffak olmak",
"ex": "Scientists succeeded in decoding the entire biological genome."
  },
  {
"item": "specialize",
"prep": "in",
"type": "prep",
"tr": "uzmanlaşmak, branşlaşmak",
"ex": "Dr. Aris specializes in pediatric neurology and neurodevelopment."
  },
  {
"item": "object",
"prep": "to",
"type": "prep",
"tr": "itiraz etmek, karşı çıkmak",
"ex": "Local residents strongly objected to constructing the new highway."
  },
  {
"item": "accuse someone",
"prep": "of",
"type": "prep",
"tr": "birini bir şeyle suçlamak",
"ex": "The prosecutor accused the executive of financial embezzlement."
  },
  {
"item": "blame someone",
"prep": "for",
"type": "prep",
"tr": "birini bir şeyden dolayı suçlamak",
"ex": "Critics blamed the mayor for mishandling municipal funds."
  },
  {
"item": "concentrate",
"prep": "on",
"type": "prep",
"tr": "odaklanmak, yoğunlaşmak",
"ex": "Students must concentrate on mastering fundamentals first."
  },
  {
"item": "depend",
"prep": "on",
"type": "prep",
"tr": "bağlı olmak, güvenmek",
"ex": "Economic prosperity depends on continuous technological innovation."
  },
  {
"item": "differ",
"prep": "from",
"type": "prep",
"tr": "farklı olmak, ayrılmak",
"ex": "Human communication differs radically from animal vocalization."
  },
  {
"item": "interfere",
"prep": "with",
"type": "prep",
"tr": "müdahale etmek, engellemek",
"ex": "Loud background noise interferes with cognitive concentration."
  },
  {
"item": "invest",
"prep": "in",
"type": "prep",
"tr": "yatırım yapmak",
"ex": "Governments must invest in sustainable public transport."
  },
  {
"item": "participate",
"prep": "in",
"type": "prep",
"tr": "katılmak, iştirak etmek",
"ex": "Hundreds of delegates participated in the global symposium."
  },
  {
"item": "refrain",
"prep": "from",
"type": "prep",
"tr": "sakınmak, yapmaktan kaçınmak",
"ex": "Please refrain from smoking inside airport terminal halls."
  },
  {
"item": "stem",
"prep": "from",
"type": "prep",
"tr": "-den kaynaklanmak, ileri gelmek",
"ex": "Most social conflicts stem from systemic socioeconomic inequality."
  },
  {
"item": "subscribe",
"prep": "to",
"type": "prep",
"tr": "abone olmak; görüşü benimsemek",
"ex": "Many economists do not subscribe to that outdated market theory."
  },
  {
"item": "substitute something",
"prep": "for",
"type": "prep",
"tr": "bir şeyi başka bir şeyin yerine koymak",
"ex": "You can substitute almond milk for dairy milk in this recipe."
  },
  {
"item": "abide",
"prep": "by",
"type": "prep",
"tr": "uymak, bağlı kalmak (kurala)",
"ex": "Athletes are obliged to abide by anti-doping regulations."
  },
  {
"item": "adhere",
"prep": "to",
"type": "prep",
"tr": "bağlı kalmak, sadık olmak",
"ex": "Engineers must strictly adhere to safety inspection guidelines."
  },
  {
"item": "approve",
"prep": "of",
"type": "prep",
"tr": "onaylamak, uygun bulmak",
"ex": "The committee did not approve of the proposed budget allocation."
  },
  {
"item": "belong",
"prep": "to",
"type": "prep",
"tr": "ait olmak",
"ex": "These ancient artifacts belong to the national archaeological museum."
  },
  {
"item": "care",
"prep": "for",
"type": "prep",
"tr": "bakmak, ilgilenmek; sevmek",
"ex": "Volunteers stepped forward to care for injured wildlife."
  },
  {
"item": "congratulate someone",
"prep": "on",
"type": "prep",
"tr": "birini bir şeyden ötürü tebrik etmek",
"ex": "Colleagues congratulated her on publishing her groundbreaking paper."
  },
  {
"item": "consist",
"prep": "of",
"type": "prep",
"tr": "-den meydana gelmek, oluşmak",
"ex": "The executive council consists of twelve elected representatives."
  },
  {
"item": "cure someone",
"prep": "of",
"type": "prep",
"tr": "birini bir hastalıktan kurtarmak/iyileştirmek",
"ex": "New antibiotic therapies cured the patient of the persistent infection."
  },
  {
"item": "distinguish",
"prep": "from",
"type": "prep",
"tr": "ayırt etmek",
"ex": "It can be difficult to distinguish fact from fabricated rumor."
  },
  {
"item": "exempt someone",
"prep": "from",
"type": "prep",
"tr": "birini muaf tutmak",
"ex": "Charitable organizations are exempt from corporate property taxes."
  },
  {
"item": "glance",
"prep": "at",
"type": "prep",
"tr": "göz atmak",
"ex": "He glanced at his wristwatch during the lengthy conference."
  },
  {
"item": "hint",
"prep": "at",
"type": "prep",
"tr": "ima etmek, çıtlatmak",
"ex": "The minister hinted at forthcoming tax reductions next fiscal year."
  },
  {
"item": "inquire",
"prep": "about",
"type": "prep",
"tr": "hakkında bilgi sormak/soruşturmak",
"ex": "Prospective buyers inquired about the building's structural integrity."
  },
  {
"item": "opt",
"prep": "for",
"type": "prep",
"tr": "tercih etmek, -de karar kılmak",
"ex": "Commuters opted for bicycles instead of crowded subway trains."
  },
  {
"item": "praise someone",
"prep": "for",
"type": "prep",
"tr": "birini bir şeyden dolayı övmek",
"ex": "The captain was praised for his calm courage during the storm."
  },
  {
"item": "recover",
"prep": "from",
"type": "prep",
"tr": "iyileşmek, toparlanmak (hastalıktan)",
"ex": "The economy took three years to recover from the banking collapse."
  },
  {
"item": "remind someone",
"prep": "of",
"type": "prep",
"tr": "birine bir şeyi hatırlatmak/çağrıştırmak",
"ex": "The scent of wild lavender reminded him of his Mediterranean childhood."
  },
  {
"item": "respond",
"prep": "to",
"type": "prep",
"tr": "yanıt vermek, karşılık vermek",
"ex": "The company failed to respond to consumer privacy concerns."
  },
  {
"item": "stare",
"prep": "at",
"type": "prep",
"tr": "dik dik bakmak",
"ex": "The audience stared at the screen in complete disbelief."
  },
  {
"item": "surrender",
"prep": "to",
"type": "prep",
"tr": "teslim olmak, boyun eğmek",
"ex": "The rebel faction surrendered to governmental security forces."
  },
  {
"item": "warn someone",
"prep": "about",
"type": "prep",
"tr": "birini bir tehlike konusunda uyarmak",
"ex": "Meteorologists warned residents about the impending hurricane."
  },
  {
"item": "capable",
"prep": "of",
"type": "prep",
"tr": "yapabilir, muktedir",
"ex": "Modern drones are capable of flying in extreme weather conditions."
  },
  {
"item": "fond",
"prep": "of",
"type": "prep",
"tr": "düşkün olmak, çok sevmek",
"ex": "My grandmother was exceptionally fond of classical chamber music."
  },
  {
"item": "keen",
"prep": "on",
"type": "prep",
"tr": "hevesli, meraklı",
"ex": "The young scientist was extremely keen on marine conservation."
  },
  {
"item": "immune",
"prep": "to",
"type": "prep",
"tr": "bağışık olmak, etkilenmemek",
"ex": "Nobody is completely immune to psychological burnout."
  },
  {
"item": "prior",
"prep": "to",
"type": "prep",
"tr": "-den önce, öncesinde",
"ex": "Candidates must submit all credentials prior to the formal interview."
  },
  {
"item": "look forward",
"prep": "to",
"type": "phrasal",
"tr": "dört gözle beklemek",
"ex": "We look forward to receiving your constructive feedback."
  },
  {
"item": "bring",
"prep": "about",
"type": "phrasal",
"tr": "sebep olmak, yol açmak",
"ex": "Technological breakthroughs brought about dramatic social changes."
  },
  {
"item": "turn",
"prep": "down",
"type": "phrasal",
"tr": "reddetmek, geri çevirmek",
"ex": "She turned down the prestigious scholarship to launch her own startup."
  },
  {
"item": "put",
"prep": "off",
"type": "phrasal",
"tr": "ertelemek",
"ex": "Never put off until tomorrow what you can accomplish today."
  },
  {
"item": "give",
"prep": "up",
"type": "phrasal",
"tr": "pes etmek, vazgeçmek, bırakmak",
"ex": "Despite severe setbacks, researchers refused to give up."
  },
  {
"item": "give",
"prep": "in",
"type": "phrasal",
"tr": "pes etmek, boyun eğmek",
"ex": "The government refused to give in to terrorists' demands."
  },
  {
"item": "run out",
"prep": "of",
"type": "phrasal",
"tr": "tükenmek, bitmek (zaman/para/kaynak)",
"ex": "The expedition ran out of drinking water after five days."
  },
  {
"item": "call",
"prep": "off",
"type": "phrasal",
"tr": "iptal etmek",
"ex": "Organizers had to call off the outdoor festival due to heavy storms."
  },
  {
"item": "carry",
"prep": "out",
"type": "phrasal",
"tr": "yürütmek, gerçekleştirmek (araştırma/deney)",
"ex": "Scientists carried out a controlled clinical trial on three hundred patients."
  },
  {
"item": "look",
"prep": "into",
"type": "phrasal",
"tr": "incelemek, araştırmak",
"ex": "The independent committee will look into the causes of the train derailment."
  },
  {
"item": "come",
"prep": "across",
"type": "phrasal",
"tr": "rastlamak, tesadüfen karşılaşmak",
"ex": "While cataloging archives, she came across an unpublished historic manuscript."
  },
  {
"item": "break",
"prep": "down",
"type": "phrasal",
"tr": "arızalanmak, bozulmak; yıkılmak (psikolojik)",
"ex": "The old delivery truck broke down in the middle of morning traffic."
  },
  {
"item": "break",
"prep": "out",
"type": "phrasal",
"tr": "patlak vermek (savaş/yangın/salgın)",
"ex": "A devastating fire broke out in the chemical storage warehouse."
  },
  {
"item": "figure",
"prep": "out",
"type": "phrasal",
"tr": "çözmek, anlamak, halletmek",
"ex": "Engineers worked around the clock to figure out the software glitch."
  },
  {
"item": "find",
"prep": "out",
"type": "phrasal",
"tr": "öğrenmek, keşfetmek",
"ex": "He was surprised to find out that the company was already sold."
  },
  {
"item": "get along",
"prep": "with",
"type": "phrasal",
"tr": "biriyle iyi geçinmek, anlaşmak",
"ex": "It is essential that team members get along with one another."
  },
  {
"item": "keep up",
"prep": "with",
"type": "phrasal",
"tr": "ayak uydurmak, hızına yetişmek",
"ex": "Traditional publishers struggled to keep up with rapid digital trends."
  },
  {
"item": "make",
"prep": "up",
"type": "phrasal",
"tr": "oluşturmak; telafi etmek; uydurmak",
"ex": "Women make up over sixty percent of the university medical faculty."
  },
  {
"item": "pass",
"prep": "away",
"type": "phrasal",
"tr": "vefat etmek, hayatını kaybetmek",
"ex": "The legendary Nobel laureate passed away peacefully in his sleep."
  },
  {
"item": "pass",
"prep": "out",
"type": "phrasal",
"tr": "bayılmak, kendinden geçmek",
"ex": "Due to intense heat and dehydration, two runners passed out."
  },
  {
"item": "point",
"prep": "out",
"type": "phrasal",
"tr": "işaret etmek, dikkat çekmek",
"ex": "The report pointed out several vulnerabilities in the banking network."
  },
  {
"item": "pull",
"prep": "through",
"type": "phrasal",
"tr": "iyileşmek, ağır bir badireyi atlatmak",
"ex": "Thanks to prompt surgery, the injured firefighter pulled through."
  },
  {
"item": "run",
"prep": "into",
"type": "phrasal",
"tr": "karşılaşmak; toslamak",
"ex": "I ran into my former high school teacher at the grocery store."
  },
  {
"item": "set",
"prep": "up",
"type": "phrasal",
"tr": "kurmak, tesis etmek (şirket/sistem)",
"ex": "Entrepreneurs set up a nonprofit foundation to protect local wetlands."
  },
  {
"item": "stand",
"prep": "out",
"type": "phrasal",
"tr": "göze çarpmak, öne çıkmak, dikkat çekmek",
"ex": "Her exceptional leadership qualities made her stand out among candidates."
  },
  {
"item": "take",
"prep": "after",
"type": "phrasal",
"tr": "çekmek (aile büyüğüne benzemek)",
"ex": "In both temper and musical talent, he takes after his grandfather."
  },
  {
"item": "take",
"prep": "off",
"type": "phrasal",
"tr": "havalanmak (uçak); hızla popüler olmak; çıkarmak",
"ex": "Her online retail business suddenly took off during the lockdown."
  },
  {
"item": "take",
"prep": "over",
"type": "phrasal",
"tr": "devralmak, kontrolü ele geçirmek",
"ex": "A multinational conglomerate took over the family-owned enterprise."
  },
  {
"item": "turn",
"prep": "up",
"type": "phrasal",
"tr": "çıkagelmek, ortaya çıkmak; sesini açmak",
"ex": "The missing passport unexpectedly turned up in an old coat pocket."
  },
  {
"item": "work",
"prep": "out",
"type": "phrasal",
"tr": "egzersiz yapmak; işe yaramak, çözüme kavuşmak",
"ex": "Things did not work out as planned, but we adapted successfully."
  },
  {
"item": "wear",
"prep": "out",
"type": "phrasal",
"tr": "eskimek, yıpranmak; bitap düşürmek",
"ex": "Running on rough mountain trails quickly wore out his sneakers."
  },
  {
"item": "catch up",
"prep": "with",
"type": "phrasal",
"tr": "yakalamak, aradaki farkı kapatmak",
"ex": "After two weeks of sick leave, she studied hard to catch up with her peers."
  },
  {
"item": "drop out",
"prep": "of",
"type": "phrasal",
"tr": "bırakmak, yarıda terk etmek (okul/yarış)",
"ex": "He dropped out of university to pursue a career in software development."
  },
  {
"item": "look up",
"prep": "to",
"type": "phrasal",
"tr": "hayranlık duymak, örnek almak",
"ex": "Young apprentice athletes look up to seasoned Olympic champions."
  },
  {
"item": "look down",
"prep": "on",
"type": "phrasal",
"tr": "hor görmek, tepeden bakmak",
"ex": "You should never look down on people who are striving to improve."
  },
  {
"item": "fall",
"prep": "behind",
"type": "phrasal",
"tr": "geride kalmak, geri düşmek",
"ex": "Without continuous investment, domestic manufacturers will fall behind."
  },
  {
"item": "get rid",
"prep": "of",
"type": "phrasal",
"tr": "kurtulmak, elden çıkarmak",
"ex": "The city council implemented green initiatives to get rid of plastic waste."
  },
  {
"item": "hold",
"prep": "on",
"type": "phrasal",
"tr": "beklemek (telefonda); sıkı tutunmak",
"ex": "Please hold on while I transfer your call to the technical department."
  },
  {
"item": "back",
"prep": "up",
"type": "phrasal",
"tr": "desteklemek; yedeklemek (veri)",
"ex": "Empirical laboratory findings fully back up the researcher's theory."
  },
  {
"item": "blow",
"prep": "up",
"type": "phrasal",
"tr": "havaya uçurmak/uçmak; öfkeyle parlamak",
"ex": "Tensions escalated until the diplomat blew up during negotiations."
  },
  {
"item": "cut down",
"prep": "on",
"type": "phrasal",
"tr": "kısmak, azaltmak (tüketim/harcama)",
"ex": "Doctors advised him to cut down on saturated fats and refined sugars."
  },
  {
"item": "do away",
"prep": "with",
"type": "phrasal",
"tr": "yürürlükten kaldırmak, son vermek",
"ex": "The government decided to do away with the mandatory paper certificates."
  },
  {
"item": "end",
"prep": "up",
"type": "phrasal",
"tr": "kendini bir durumda bulmak, sonlanmak",
"ex": "If you don't save money now, you may end up in severe debt later."
  },
  {
"item": "face up",
"prep": "to",
"type": "phrasal",
"tr": "yüzleşmek, cesaretle kabullenmek",
"ex": "Leaders must face up to the harsh realities of climate transition."
  },
  {
"item": "get",
"prep": "over",
"type": "phrasal",
"tr": "atlatmak, üstesinden gelmek (hastalık/şok)",
"ex": "It took several months for the patient to get over the viral infection."
  },
  {
"item": "hold",
"prep": "back",
"type": "phrasal",
"tr": "alıkoymak, tutmak, dizginlemek",
"ex": "Fear of failure should never hold you back from taking calculated risks."
  },
  {
"item": "let",
"prep": "down",
"type": "phrasal",
"tr": "hayal kırıklığına uğratmak",
"ex": "The captain promised that his crew would not let the community down."
  },
  {
"item": "rely",
"prep": "upon",
"type": "phrasal",
"tr": "güvenmek, bel bağlamak (resmi)",
"ex": "Judicial verdicts rely upon verifiable and uncontaminated physical evidence."
  },
  {
"item": "settle",
"prep": "down",
"type": "phrasal",
"tr": "durulmak, yerleşik hayata geçmek, sakinleşmek",
"ex": "After years of traveling the world, she settled down in a quiet seaside cottage."
  },
  {
"item": "turn",
"prep": "out",
"type": "phrasal",
"tr": "sonuçlanmak, olduğu ortaya çıkmak",
"ex": "What initially seemed like a total disaster turned out to be a blessing."
  }
];

let collocCurrentIndex = 0;
let collocStreak = 0;
let collocScore = 0;
let collocAnswered = false;


let currentCollocFilter = 'all'; // 'all', 'prep', 'phrasal'

function filterCollocArena(filterType) {
  currentCollocFilter = filterType;
  ['all', 'prep', 'phrasal'].forEach(t => {
    const btn = document.getElementById('collocFilter-' + t);
    if (btn) {
      if (t === filterType) {
        btn.className = 'px-3 py-1 rounded-xl text-xs font-semibold bg-[#165B68] text-white border border-[#165B68] shadow-sm';
      } else {
        btn.className = 'px-3 py-1 rounded-xl text-xs font-medium bg-[#F7F6F2] hover:bg-[#ECE9E1] text-[#687885] border border-[#DFDBD2]';
      }
    }
  });
  // Pick question matching filter
  const pool = prepositionArenaData.filter(x => filterType === 'all' || x.type === filterType);
  collocCurrentIndex = prepositionArenaData.indexOf(pool[Math.floor(Math.random() * pool.length)]);
  renderCollocQuestion();
}

function getFilteredCollocPool() {
  if (typeof currentCollocFilter === 'undefined' || currentCollocFilter === 'all') {
    return prepositionArenaData;
  }
  const pool = prepositionArenaData.filter(x => x.type === currentCollocFilter);
  return pool.length > 0 ? pool : prepositionArenaData;
}

function speakCollocPrompt() {
  const q = prepositionArenaData[collocCurrentIndex];
  if (!q) return;
  if (collocAnswered) {
    speakText(`${q.item} ${q.prep}. ${q.ex}`);
  } else {
    speakText(q.item);
  }
}

function initCollocArena() {
  const pool = getFilteredCollocPool();
  const picked = pool[Math.floor(Math.random() * pool.length)];
  collocCurrentIndex = prepositionArenaData.indexOf(picked);
  if (collocCurrentIndex < 0) collocCurrentIndex = 0;
  collocStreak = 0;
  collocScore = 0;
  renderCollocQuestion();
}

function renderCollocQuestion() {
  collocAnswered = false;
  const nextBtn = document.getElementById('collocNextBtn');
  const fbBox = document.getElementById('collocFeedbackBox');
  if (nextBtn) nextBtn.classList.add('hidden');
  if (fbBox) fbBox.classList.add('hidden');

  const q = prepositionArenaData[collocCurrentIndex];
  if (!q) return;

  const pWord = document.getElementById('collocPromptWord');
  const pTr = document.getElementById('collocPromptTr');
  const sCount = document.getElementById('collocStreakCount');
  const scCount = document.getElementById('collocScoreCount');

  if (pWord) pWord.innerHTML = `${escapeHtmlAttr(q.item)} <span class="text-[#B03535] font-bold">____</span>`;
  if (pTr) pTr.innerText = `(${q.tr})`;
  if (sCount) sCount.innerText = collocStreak;
  if (scCount) scCount.innerText = collocScore;

  let activeCollocPool = prepositionArenaData;
  if (typeof currentCollocFilter !== 'undefined' && currentCollocFilter !== 'all') {
    activeCollocPool = prepositionArenaData.filter(x => x.type === currentCollocFilter);
    if (activeCollocPool.length === 0) activeCollocPool = prepositionArenaData;
  }

  const allPrepsList = q.type === 'phrasal' 
    ? ["up", "out", "off", "down", "away", "over", "into", "through", "on", "in", "after", "back"]
    : ["on", "in", "at", "for", "with", "from", "of", "to", "about", "by"];
  
  const correct = q.prep;
  const distractors = allPrepsList.filter(p => p !== correct).sort(() => Math.random() - 0.5).slice(0, 3);
  const options = [correct, ...distractors].sort(() => Math.random() - 0.5);

  const grid = document.getElementById('collocOptionsGrid');
  if (grid) {
    grid.innerHTML = options.map(opt => `
      <button onclick="handleCollocAnswer('${opt}')" class="colloc-opt-btn p-3.5 rounded-xl border border-[#DFDBD2] bg-[#F7F6F2] hover:bg-[#ECE9E1] text-[#142330] font-mono font-bold text-sm transition active:scale-95 shadow-sm">
        ${opt}
      </button>
    `).join('');
  }
}

function handleCollocAnswer(selected) {
  if (collocAnswered) return;
  collocAnswered = true;

  const q = prepositionArenaData[collocCurrentIndex];
  const isCorrect = selected === q.prep;

  const buttons = document.querySelectorAll('.colloc-opt-btn');
  buttons.forEach(btn => {
    btn.disabled = true;
    if (btn.innerText.trim() === q.prep) {
      btn.className = 'colloc-opt-btn p-3.5 rounded-xl bg-[#EAF5F0] border-2 border-[#1B6B4A] text-[#1B6B4A] font-mono font-bold text-sm shadow-md';
    } else if (btn.innerText.trim() === selected && !isCorrect) {
      btn.className = 'colloc-opt-btn p-3.5 rounded-xl bg-[#C45742]/25 border-2 border-[#165B68] text-[#9E3F2E] font-mono font-bold text-sm line-through';
    }
  });

  const fbBox = document.getElementById('collocFeedbackBox');
  const fbStatus = document.getElementById('collocFeedbackStatus');
  const fbEx = document.getElementById('collocFeedbackEx');

  if (isCorrect) {
    collocScore++;
    collocStreak++;
    if (fbBox) fbBox.className = 'p-4 rounded-xl text-left text-xs leading-relaxed bg-[#EAF5F0] border border-[#B5DEC9] text-[#1B6B4A]';
    if (fbStatus) fbStatus.innerHTML = `Doğru! <strong>${q.item} ${q.prep}</strong> (${q.tr})`;
    updateHeatStreak(true);
  } else {
    collocStreak = 0;
    if (fbBox) fbBox.className = 'p-4 rounded-xl text-left text-xs leading-relaxed bg-[#E5F0F2] border border-[#BBD6DC] text-[#9E3F2E]';
    if (fbStatus) fbStatus.innerHTML = `Yanlış. Doğru kalıp: <strong>${q.item} ${q.prep}</strong> (${q.tr})`;
    updateHeatStreak(false);

    addMistakeToVault({
      type: 'colloc',
      word: `${q.item} ${q.prep}`,
      prompt: `${q.item} ____ edatı nedir? (${q.tr})`,
      options: Array.from(buttons).map(b => b.innerText.trim()),
      answer: q.prep,
      explanation: `Örnek: "${q.ex}"`
    });
  }

  if (fbEx) fbEx.innerText = `Örnek: "${q.ex}"`;
  if (fbBox) fbBox.classList.remove('hidden');

  const sCount = document.getElementById('collocStreakCount');
  const scCount = document.getElementById('collocScoreCount');
  const nextBtn = document.getElementById('collocNextBtn');
  if (sCount) sCount.innerText = collocStreak;
  if (scCount) scCount.innerText = collocScore;
  if (nextBtn) nextBtn.classList.remove('hidden');
}

function nextCollocQuestion() {
  const pool = getFilteredCollocPool();
  const curItem = prepositionArenaData[collocCurrentIndex];
  const curInPool = pool.indexOf(curItem);
  const nextItem = pool[(curInPool + 1) % pool.length];
  collocCurrentIndex = prepositionArenaData.indexOf(nextItem);
  if (collocCurrentIndex < 0) collocCurrentIndex = 0;
  renderCollocQuestion();
}

function resetCollocArena() {
  initCollocArena();
}
