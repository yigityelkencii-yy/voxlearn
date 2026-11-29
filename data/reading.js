/* VoxLearn - Okuma Laboratuvarı metinleri (READING_PRESETS).
 * index.html'deki readingPresets bu diziyi kullanır; seviye sırasıyla (A1 → C1) tutulur.
 * Her soru: 4 şık (A-D), answer = doğru şıkkın harfi, explanation = Türkçe gerekçe.
 * Açıklamada şık harfi yazma (şık yerleri değişebilir); metinden kanıt cümlesi alıntıla.
 * Doğru şıklar A-D arasında dengeli dağıtılmalı. Değişiklikten sonra: python3 tools/content.py check
 */
const READING_PRESETS = [
  {
    "id": "a1-daily-routine",
    "level": "A1",
    "shortTitle": "A1 • Günlük Rutin & Alışkanlıklar",
    "levelBadge": "A1 • Başlangıç Seviyesi (Beginner)",
    "title": "A Simple Daily Routine",
    "text": "Every morning, Alex wakes up early at seven o'clock. He drinks a fresh glass of water and eats a warm breakfast with bread, eggs, and hot tea. After breakfast, he walks to the central park near his house. The birds sing in the tall green trees, and the morning air is clean and quiet. Alex works at a small bookstore in the city center. He loves reading interesting novels and helping friendly customers find good books. In the evening, he cooks dinner with his family, listens to calm music, and sleeps peacefully.",
    "questions": [
      {
        "id": 1,
        "prompt": "What time does Alex wake up every morning?",
        "options": [
          {
            "key": "A",
            "text": "At seven o'clock."
          },
          {
            "key": "B",
            "text": "At nine o'clock."
          },
          {
            "key": "C",
            "text": "At midday."
          },
          {
            "key": "D",
            "text": "At five in the morning."
          }
        ],
        "answer": "A",
        "explanation": "Metnin ilk cümlesinde 'Alex wakes up early at seven o'clock' ifadesi yer almaktadır."
      },
      {
        "id": 2,
        "prompt": "Where does Alex work in the city center?",
        "options": [
          {
            "key": "A",
            "text": "At a busy restaurant."
          },
          {
            "key": "B",
            "text": "At a small bookstore."
          },
          {
            "key": "C",
            "text": "In a computer repair shop."
          },
          {
            "key": "D",
            "text": "At a train station."
          }
        ],
        "answer": "B",
        "explanation": "'Alex works at a small bookstore in the city center' cümlesi doğru cevabı doğrular."
      },
      {
        "id": 3,
        "prompt": "In the passage, the word 'peacefully' is closest in meaning to:",
        "options": [
          {
            "key": "A",
            "text": "with anxiety and stress"
          },
          {
            "key": "B",
            "text": "hurriedly"
          },
          {
            "key": "C",
            "text": "noisily"
          },
          {
            "key": "D",
            "text": "calmly and quietly"
          }
        ],
        "answer": "D",
        "explanation": "'Peacefully' kelimesi 'huzurla, sakince ve sessizce' (calmly and quietly) anlamına gelir."
      }
    ]
  },
  {
    "id": "a1-cafe-order",
    "level": "A1",
    "shortTitle": "A1 • Kafede Sipariş & Yeme İçme",
    "levelBadge": "A1 • Başlangıç Seviyesi (Beginner)",
    "title": "An Afternoon at the Cozy Cafe",
    "text": "Sara visits a cozy coffee shop on a rainy afternoon. The cafe smells like fresh roasted coffee and sweet vanilla cake. The friendly waiter smiles and asks for her order. Sara orders a warm cappuccino and a slice of delicious chocolate cake. She sits next to the large glass window and watches people walk with colorful umbrellas. She opens her notebook and writes down her thoughts about her new English class. Spending quiet time at the cafe makes her feel happy and relaxed.",
    "questions": [
      {
        "id": 1,
        "prompt": "What did Sara order at the cozy coffee shop?",
        "options": [
          {
            "key": "A",
            "text": "A cold lemonade and salad."
          },
          {
            "key": "B",
            "text": "An iced tea and fruit tart."
          },
          {
            "key": "C",
            "text": "A warm cappuccino and chocolate cake."
          },
          {
            "key": "D",
            "text": "A cup of green tea and biscuits."
          }
        ],
        "answer": "C",
        "explanation": "'Sara orders a warm cappuccino and a slice of delicious chocolate cake' cümlesi doğru cevabı verir."
      },
      {
        "id": 2,
        "prompt": "What does Sara do while sitting by the large glass window?",
        "options": [
          {
            "key": "A",
            "text": "She watches movies on her laptop."
          },
          {
            "key": "B",
            "text": "She writes notes about her English class."
          },
          {
            "key": "C",
            "text": "She speaks loudly on her mobile phone."
          },
          {
            "key": "D",
            "text": "She sells colorful umbrellas."
          }
        ],
        "answer": "B",
        "explanation": "'She opens her notebook and writes down her thoughts about her new English class' ifadesi doğru cevabı doğrular."
      }
    ]
  },
  {
    "id": "a1-family-city",
    "level": "A1",
    "shortTitle": "A1 • Memleket, Aile & Hobiler",
    "levelBadge": "A1 • Başlangıç Seviyesi (Beginner)",
    "title": "My Hometown and Family Life",
    "text": "My hometown is a beautiful coastal town surrounded by green hills and the blue sea. The streets are clean, and neighbors always greet each other with warm smiles. My father is a caring high school teacher, and my mother works as a nurse at the local clinic. My younger brother loves playing football on the grass field every weekend. In our free time, we ride our bicycles along the seaside and enjoy the fresh ocean breeze. Life in our small town is peaceful and simple.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is the occupation of the narrator's mother?",
        "options": [
          {
            "key": "A",
            "text": "She is a nurse at the local clinic."
          },
          {
            "key": "B",
            "text": "She is a high school teacher."
          },
          {
            "key": "C",
            "text": "She is a professional athlete."
          },
          {
            "key": "D",
            "text": "She owns a seaside restaurant."
          }
        ],
        "answer": "A",
        "explanation": "'My mother works as a nurse at the local clinic' cümlesi doğru cevabı verir."
      },
      {
        "id": 2,
        "prompt": "How does the family spend their free time on weekends?",
        "options": [
          {
            "key": "A",
            "text": "Traveling to distant foreign countries."
          },
          {
            "key": "B",
            "text": "Shopping in crowded indoor malls."
          },
          {
            "key": "C",
            "text": "Riding bicycles along the seaside."
          },
          {
            "key": "D",
            "text": "Working overtime in the office."
          }
        ],
        "answer": "C",
        "explanation": "'In our free time, we ride our bicycles along the seaside' cümlesi doğru cevabı verir."
      }
    ]
  },
  {
    "id": "a1-weekend-trip",
    "level": "A1",
    "shortTitle": "A1 • Hafta Sonu Sahil Gezisi",
    "levelBadge": "A1 • Başlangıç Seviyesi (Beginner)",
    "title": "A Weekend Trip to the Seaside",
    "text": "Last Saturday, David and his friends took an early train to the seaside. The train journey took one hour through sunny fields. When they arrived, the golden beach was warm and bright. They walked barefoot on the soft sand, collected white seashells, and swam in the cool blue water. For lunch, they ate fresh grilled fish and drank cold orange juice at a wooden seaside restaurant. Before returning home in the evening, they watched the red sun set over the horizon.",
    "questions": [
      {
        "id": 1,
        "prompt": "How did David and his friends travel to the seaside?",
        "options": [
          {
            "key": "A",
            "text": "They drove a private car."
          },
          {
            "key": "B",
            "text": "They rode motorbikes."
          },
          {
            "key": "C",
            "text": "They walked all the way."
          },
          {
            "key": "D",
            "text": "They took an early train."
          }
        ],
        "answer": "D",
        "explanation": "'David and his friends took an early train to the seaside' cümlesi doğru cevabı verir."
      },
      {
        "id": 2,
        "prompt": "What did they eat for lunch at the wooden seaside restaurant?",
        "options": [
          {
            "key": "A",
            "text": "Fast food hamburgers and chips."
          },
          {
            "key": "B",
            "text": "Fresh grilled fish and cold orange juice."
          },
          {
            "key": "C",
            "text": "Pasta with tomato sauce."
          },
          {
            "key": "D",
            "text": "Cheese sandwiches and coffee."
          }
        ],
        "answer": "B",
        "explanation": "'For lunch, they ate fresh grilled fish and drank cold orange juice' ifadesi doğru cevabı doğrular."
      }
    ]
  },
  {
    "id": "a1-new-neighbour",
    "level": "A1",
    "shortTitle": "A1 • Yeni Komşum",
    "levelBadge": "A1 • Başlangıç Seviyesi (Beginner)",
    "title": "My New Neighbour",
    "text": "My name is Elif. I live in a small flat on the third floor. Last month, a new neighbour moved into the flat next to mine. His name is Tom, and he is from Canada. Tom is a music teacher at a primary school near our street. He has a brown dog called Max. Every evening at six, Tom and Max go for a walk in the park. Tom is learning Turkish, so we sometimes practise together. He teaches me English words, and I teach him Turkish words. On Sundays, we drink tea on my balcony and talk about our countries. I am happy to have a friendly neighbour.",
    "questions": [
      {
        "id": 1,
        "prompt": "Where is Tom from?",
        "options": [
          {
            "key": "A",
            "text": "He is from Canada."
          },
          {
            "key": "B",
            "text": "He is from Turkey."
          },
          {
            "key": "C",
            "text": "He is from England."
          },
          {
            "key": "D",
            "text": "He is from Australia."
          }
        ],
        "answer": "A",
        "explanation": "Metinde 'His name is Tom, and he is from Canada' cümlesi geçiyor."
      },
      {
        "id": 2,
        "prompt": "What do Tom and Max do every evening at six?",
        "options": [
          {
            "key": "A",
            "text": "They teach music at a school."
          },
          {
            "key": "B",
            "text": "They drink tea on the balcony."
          },
          {
            "key": "C",
            "text": "They go for a walk in the park."
          },
          {
            "key": "D",
            "text": "They visit Elif's family."
          }
        ],
        "answer": "C",
        "explanation": "'Every evening at six, Tom and Max go for a walk in the park' cümlesi bunu açıkça söylüyor. Balkonda çay içmek ise pazar günleri yapılıyor."
      },
      {
        "id": 3,
        "prompt": "How do Elif and Tom help each other?",
        "options": [
          {
            "key": "A",
            "text": "They clean their flats together."
          },
          {
            "key": "B",
            "text": "They teach each other words from their languages."
          },
          {
            "key": "C",
            "text": "They take Max to school every day."
          },
          {
            "key": "D",
            "text": "They play music in the park."
          }
        ],
        "answer": "B",
        "explanation": "'He teaches me English words, and I teach him Turkish words' cümlesi birbirlerine kelime öğrettiklerini gösteriyor."
      }
    ]
  },
  {
    "id": "a1-saturday-market",
    "level": "A1",
    "shortTitle": "A1 • Cumartesi Pazarı",
    "levelBadge": "A1 • Başlangıç Seviyesi (Beginner)",
    "title": "Saturday at the Market",
    "text": "Every Saturday morning, Mehmet goes to the open market with his grandmother. The market is near the river, and it is very busy. People sell fresh fruit, vegetables, cheese, olives and bread. Mehmet's grandmother always buys tomatoes, cucumbers and white cheese. She likes to talk with the sellers because she knows them well. Mehmet carries the bags. Sometimes the bags are very heavy, but he does not mind. At the end, his grandmother buys him a big bunch of grapes. They walk home together and make a big breakfast for the whole family. Mehmet loves Saturdays because the market is colourful, noisy and fun.",
    "questions": [
      {
        "id": 1,
        "prompt": "Who does Mehmet go to the market with?",
        "options": [
          {
            "key": "A",
            "text": "His teacher."
          },
          {
            "key": "B",
            "text": "His little sister."
          },
          {
            "key": "C",
            "text": "His grandmother."
          },
          {
            "key": "D",
            "text": "His best friend."
          }
        ],
        "answer": "C",
        "explanation": "İlk cümle: 'Mehmet goes to the open market with his grandmother.'"
      },
      {
        "id": 2,
        "prompt": "What is Mehmet's job at the market?",
        "options": [
          {
            "key": "A",
            "text": "He sells olives and bread."
          },
          {
            "key": "B",
            "text": "He carries the bags."
          },
          {
            "key": "C",
            "text": "He talks with the sellers."
          },
          {
            "key": "D",
            "text": "He chooses the tomatoes."
          }
        ],
        "answer": "B",
        "explanation": "'Mehmet carries the bags' cümlesi geçiyor. Satıcılarla konuşan ve domates alan kişi ise büyükannesi."
      },
      {
        "id": 3,
        "prompt": "Why does Mehmet love Saturdays?",
        "options": [
          {
            "key": "A",
            "text": "Because the bags are always light."
          },
          {
            "key": "B",
            "text": "Because he sells his own grapes."
          },
          {
            "key": "C",
            "text": "Because he does not eat breakfast."
          },
          {
            "key": "D",
            "text": "Because the market is colourful, noisy and fun."
          }
        ],
        "answer": "D",
        "explanation": "Son cümle: 'Mehmet loves Saturdays because the market is colourful, noisy and fun.'"
      }
    ]
  },
  {
    "id": "a1-favourite-season",
    "level": "A1",
    "shortTitle": "A1 • En Sevdiğim Mevsim",
    "levelBadge": "A1 • Başlangıç Seviyesi (Beginner)",
    "title": "My Favourite Season",
    "text": "My favourite season is autumn. In autumn, the weather is not too hot and not too cold. The leaves on the trees turn yellow, orange and red, and they fall on the ground. I like walking in the park and listening to the sound of the dry leaves under my feet. Autumn is also the start of the school year, so I meet my friends again after the long summer holiday. My mother makes hot soup almost every evening, and we eat roasted chestnuts on the street. Sometimes it rains, but I do not mind. I wear my warm jacket and take my blue umbrella. For me, autumn is calm and beautiful.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is the writer's favourite season?",
        "options": [
          {
            "key": "A",
            "text": "Summer."
          },
          {
            "key": "B",
            "text": "Winter."
          },
          {
            "key": "C",
            "text": "Spring."
          },
          {
            "key": "D",
            "text": "Autumn."
          }
        ],
        "answer": "D",
        "explanation": "İlk cümle: 'My favourite season is autumn.'"
      },
      {
        "id": 2,
        "prompt": "What colour do the leaves turn in autumn?",
        "options": [
          {
            "key": "A",
            "text": "White and grey."
          },
          {
            "key": "B",
            "text": "Blue and purple."
          },
          {
            "key": "C",
            "text": "Yellow, orange and red."
          },
          {
            "key": "D",
            "text": "Dark green."
          }
        ],
        "answer": "C",
        "explanation": "'The leaves on the trees turn yellow, orange and red' cümlesi geçiyor."
      },
      {
        "id": 3,
        "prompt": "What does the writer do when it rains?",
        "options": [
          {
            "key": "A",
            "text": "Stays at home all day."
          },
          {
            "key": "B",
            "text": "Wears a warm jacket and takes an umbrella."
          },
          {
            "key": "C",
            "text": "Goes swimming in the sea."
          },
          {
            "key": "D",
            "text": "Cooks soup for the family."
          }
        ],
        "answer": "B",
        "explanation": "'I wear my warm jacket and take my blue umbrella' cümlesi bunu söylüyor. Çorbayı annesi yapıyor."
      }
    ]
  },
  {
    "id": "a1-doctor-visit",
    "level": "A1",
    "shortTitle": "A1 • Doktor Ziyareti",
    "levelBadge": "A1 • Başlangıç Seviyesi (Beginner)",
    "title": "A Visit to the Doctor",
    "text": "Yesterday morning, Ayşe woke up with a headache and a sore throat. She also felt very tired, so she did not go to school. Her father called the doctor and made an appointment for eleven o'clock. At the clinic, Ayşe waited for twenty minutes. Then the doctor checked her throat and took her temperature. She had a small fever. The doctor said, 'You have a cold. It is not serious. Drink a lot of water, eat some soup and rest for two or three days.' He also gave her some medicine for the headache. Ayşe went home and slept all afternoon. Today she feels a little better, and she wants to go back to school on Monday.",
    "questions": [
      {
        "id": 1,
        "prompt": "Why did Ayşe not go to school yesterday?",
        "options": [
          {
            "key": "A",
            "text": "It was a holiday."
          },
          {
            "key": "B",
            "text": "She missed the bus."
          },
          {
            "key": "C",
            "text": "She was ill and felt very tired."
          },
          {
            "key": "D",
            "text": "Her school was closed."
          }
        ],
        "answer": "C",
        "explanation": "Baş ağrısı, boğaz ağrısı ve yorgunluk yüzünden okula gitmedi: 'She also felt very tired, so she did not go to school.'"
      },
      {
        "id": 2,
        "prompt": "What did the doctor say about Ayşe's illness?",
        "options": [
          {
            "key": "A",
            "text": "She must stay in hospital."
          },
          {
            "key": "B",
            "text": "She needs an operation."
          },
          {
            "key": "C",
            "text": "She can go to school tomorrow."
          },
          {
            "key": "D",
            "text": "It is a cold and it is not serious."
          }
        ],
        "answer": "D",
        "explanation": "Doktor 'You have a cold. It is not serious.' diyor."
      },
      {
        "id": 3,
        "prompt": "When does Ayşe want to go back to school?",
        "options": [
          {
            "key": "A",
            "text": "On Monday."
          },
          {
            "key": "B",
            "text": "This afternoon."
          },
          {
            "key": "C",
            "text": "Next month."
          },
          {
            "key": "D",
            "text": "In two weeks."
          }
        ],
        "answer": "A",
        "explanation": "Son cümle: 'she wants to go back to school on Monday.'"
      }
    ]
  },
  {
    "id": "a2-vacation-plan",
    "level": "A2",
    "shortTitle": "A2 • Tatil Planı & Ulaşım",
    "levelBadge": "A2 • Temel Seviye (Elementary)",
    "title": "Planning an Unforgettable Vacation",
    "text": "Planning a journey requires good preparation and smart choices. Before traveling to a foreign country, you should check flight tickets, reserve a comfortable hotel, and pack suitable clothing for the local weather. Emily wants to explore traditional historic villages and taste famous local dishes. She uses a mobile map on her phone to organize daily sightseeing routes. Traveling allows us to meet different people, learn new traditions, and gain valuable life experiences outside our daily comfort zone.",
    "questions": [
      {
        "id": 1,
        "prompt": "According to the passage, what should you do before traveling abroad?",
        "options": [
          {
            "key": "A",
            "text": "Sell your personal belongings."
          },
          {
            "key": "B",
            "text": "Avoid using mobile digital navigation maps."
          },
          {
            "key": "C",
            "text": "Spend all your savings on luxury souvenirs."
          },
          {
            "key": "D",
            "text": "Check flights, book a hotel, and pack suitable clothes."
          }
        ],
        "answer": "D",
        "explanation": "Metinde seyahat öncesi bilet kontrolü, otel rezervasyonu ve mevsime uygun giysi hazırlığı tavsiye edilmiştir."
      },
      {
        "id": 2,
        "prompt": "Why does Emily consider traveling valuable?",
        "options": [
          {
            "key": "A",
            "text": "It guarantees permanent employment in foreign countries."
          },
          {
            "key": "B",
            "text": "It allows people to avoid everyday responsibilities forever."
          },
          {
            "key": "C",
            "text": "It enables meeting diverse cultures and learning outside comfort zones."
          },
          {
            "key": "D",
            "text": "It eliminates the need to speak foreign languages."
          }
        ],
        "answer": "C",
        "explanation": "'Traveling allows us to meet different people, learn new traditions, and gain valuable life experiences' cümlesi doğru cevabı verir."
      }
    ]
  },
  {
    "id": "a2-healthy-lifestyle",
    "level": "A2",
    "shortTitle": "A2 • Sağlıklı Yaşam & Egzersiz",
    "levelBadge": "A2 • Temel Seviye (Elementary)",
    "title": "Healthy Living and Everyday Balance",
    "text": "Maintaining a healthy lifestyle is easier than many people think. Doctors emphasize that drinking plenty of water, getting eight hours of sleep, and walking briskly for thirty minutes every day protects heart health. Eating balanced meals rich in green vegetables, fresh fruits, and whole grains provides steady physical energy throughout the day. Instead of spending long hours watching television, engaging in outdoor hobbies like cycling or gardening refreshes both the body and the mind.",
    "questions": [
      {
        "id": 1,
        "prompt": "What simple daily habit is recommended by doctors to protect heart health?",
        "options": [
          {
            "key": "A",
            "text": "Walking briskly for thirty minutes every day."
          },
          {
            "key": "B",
            "text": "Watching television for several hours."
          },
          {
            "key": "C",
            "text": "Drinking only caffeinated energy beverages."
          },
          {
            "key": "D",
            "text": "Sleeping fewer than four hours each night."
          }
        ],
        "answer": "A",
        "explanation": "'walking briskly for thirty minutes every day protects heart health' ifadesi doğru cevabı verir."
      },
      {
        "id": 2,
        "prompt": "In the text, the word 'refreshes' is closest in meaning to:",
        "options": [
          {
            "key": "A",
            "text": "revitalizes and restores energy"
          },
          {
            "key": "B",
            "text": "exhausts and tires out"
          },
          {
            "key": "C",
            "text": "freezes completely"
          },
          {
            "key": "D",
            "text": "cancels"
          }
        ],
        "answer": "A",
        "explanation": "'Refreshes' fiili 'zindeleştirir, canlandırır, yeniler' (revitalizes, restores) anlamındadır."
      }
    ]
  },
  {
    "id": "a2-art-museum",
    "level": "A2",
    "shortTitle": "A2 • Modern Sanat Müzesi Gezisi",
    "levelBadge": "A2 • Temel Seviye (Elementary)",
    "title": "A Day at the Modern Art Museum",
    "text": "Yesterday, a group of international students visited the city's modern art museum. An experienced museum guide explained the historical background of famous paintings and abstract sculptures. Many artworks expressed deep human feelings about nature, freedom, and technology. The students admired how painters used contrasting colors and lighting to create unique emotional effects. In the gift shop, they purchased artistic postcards to send to their families before sharing their favorite impressions over lunch.",
    "questions": [
      {
        "id": 1,
        "prompt": "How did the international students learn about the artworks?",
        "options": [
          {
            "key": "A",
            "text": "They read lengthy encyclopedia volumes in the library."
          },
          {
            "key": "B",
            "text": "They painted their own canvases during the tour."
          },
          {
            "key": "C",
            "text": "They listened to a radio broadcast on the train."
          },
          {
            "key": "D",
            "text": "An experienced guide explained their historical background."
          }
        ],
        "answer": "D",
        "explanation": "'An experienced museum guide explained the historical background of famous paintings' cümlesi doğru cevabı doğrular."
      },
      {
        "id": 2,
        "prompt": "What did the paintings express according to the text?",
        "options": [
          {
            "key": "A",
            "text": "Solely commercial advertising messages."
          },
          {
            "key": "B",
            "text": "Deep human feelings about nature, freedom, and technology."
          },
          {
            "key": "C",
            "text": "Technical instructions for building factories."
          },
          {
            "key": "D",
            "text": "Mathematical equations and geometric formulas."
          }
        ],
        "answer": "B",
        "explanation": "'Many artworks expressed deep human feelings about nature, freedom, and technology' cümlesi doğru cevabı verir."
      }
    ]
  },
  {
    "id": "a2-remote-work",
    "level": "A2",
    "shortTitle": "A2 • Evden Çalışma & Teknoloji",
    "levelBadge": "A2 • Temel Seviye (Elementary)",
    "title": "Working from Home and Digital Life",
    "text": "Over the past few years, remote work has become very popular across the world. Employees can attend video conferences, communicate with colleagues through messaging software, and complete complex projects from their home desks. While remote work saves valuable commuting time, it also requires self-discipline and effective time management. Taking regular eye breaks from bright computer screens and going for short outdoor walks helps prevent mental fatigue and improves daily productivity.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is one key requirement for working effectively from home?",
        "options": [
          {
            "key": "A",
            "text": "Working eighteen hours without taking any pauses."
          },
          {
            "key": "B",
            "text": "Traveling abroad every week for conferences."
          },
          {
            "key": "C",
            "text": "Self-discipline and effective time management."
          },
          {
            "key": "D",
            "text": "Avoiding communication with all colleagues."
          }
        ],
        "answer": "C",
        "explanation": "'it also requires self-discipline and effective time management' ifadesi doğru cevabı doğrular."
      },
      {
        "id": 2,
        "prompt": "Why are regular eye breaks and short outdoor walks suggested?",
        "options": [
          {
            "key": "A",
            "text": "To extend working hours well into the night."
          },
          {
            "key": "B",
            "text": "To replace healthy dietary nutrition."
          },
          {
            "key": "C",
            "text": "To avoid completing scheduled daily projects."
          },
          {
            "key": "D",
            "text": "To prevent mental fatigue and boost productivity."
          }
        ],
        "answer": "D",
        "explanation": "'helps prevent mental fatigue and improves daily productivity' cümlesi doğru cevabı verir."
      }
    ]
  },
  {
    "id": "a2-part-time-job",
    "level": "A2",
    "shortTitle": "A2 • İlk Yarı Zamanlı İş",
    "levelBadge": "A2 • Temel Seviye (Elementary)",
    "title": "My First Part-Time Job",
    "text": "Last summer, Deniz got her first part-time job at a small café near the university. She worked there three days a week, from nine in the morning until two in the afternoon. At first, the job was difficult. She had to remember many different orders, and some customers were impatient. On her second day, she dropped a tray of glasses and felt terrible. However, the manager, Mr Aydın, was very kind. He told her that everyone makes mistakes when they start a new job. After a few weeks, Deniz became faster and more confident. She also improved her English, because many tourists visited the café. With the money she earned, she bought a new laptop for her studies. Now she says that the job taught her to be patient and responsible.",
    "questions": [
      {
        "id": 1,
        "prompt": "What happened on Deniz's second day at work?",
        "options": [
          {
            "key": "A",
            "text": "She dropped a tray of glasses."
          },
          {
            "key": "B",
            "text": "She arrived late."
          },
          {
            "key": "C",
            "text": "She lost her job."
          },
          {
            "key": "D",
            "text": "She met a famous tourist."
          }
        ],
        "answer": "A",
        "explanation": "'On her second day, she dropped a tray of glasses and felt terrible' cümlesi geçiyor."
      },
      {
        "id": 2,
        "prompt": "How did the manager react to her mistake?",
        "options": [
          {
            "key": "A",
            "text": "He shouted at her in front of the customers."
          },
          {
            "key": "B",
            "text": "He was kind and said that mistakes are normal at first."
          },
          {
            "key": "C",
            "text": "He asked her to pay for the glasses."
          },
          {
            "key": "D",
            "text": "He told her to stay at home for a week."
          }
        ],
        "answer": "B",
        "explanation": "Müdür 'very kind' olarak tanımlanıyor ve 'everyone makes mistakes when they start a new job' diyor."
      },
      {
        "id": 3,
        "prompt": "In the text, the word 'impatient' means:",
        "options": [
          {
            "key": "A",
            "text": "not willing to wait calmly"
          },
          {
            "key": "B",
            "text": "very polite and friendly"
          },
          {
            "key": "C",
            "text": "extremely hungry"
          },
          {
            "key": "D",
            "text": "quiet and shy"
          }
        ],
        "answer": "A",
        "explanation": "'Impatient' sabırsız demektir; beklemeye tahammülü olmayan kişi. Sabırlı ise 'patient'."
      },
      {
        "id": 4,
        "prompt": "What did Deniz buy with the money she earned?",
        "options": [
          {
            "key": "A",
            "text": "A plane ticket to Canada."
          },
          {
            "key": "B",
            "text": "New clothes for work."
          },
          {
            "key": "C",
            "text": "A bicycle."
          },
          {
            "key": "D",
            "text": "A new laptop for her studies."
          }
        ],
        "answer": "D",
        "explanation": "'With the money she earned, she bought a new laptop for her studies' cümlesi cevabı veriyor."
      }
    ]
  },
  {
    "id": "a2-why-sleep",
    "level": "A2",
    "shortTitle": "A2 • Uyku Neden Önemli?",
    "levelBadge": "A2 • Temel Seviye (Elementary)",
    "title": "Why Do We Need Sleep?",
    "text": "Most adults need between seven and nine hours of sleep every night, and teenagers need even more. But why is sleep so important? While we sleep, our body repairs itself and our brain organises the information we learned during the day. This is why students often remember new words better after a good night's sleep. When people do not sleep enough, they find it hard to concentrate, and they can feel angry or sad more easily. There are some simple ways to sleep better. First, try to go to bed and wake up at the same time every day, even at the weekend. Second, avoid coffee and tea in the evening. Finally, put your phone away at least thirty minutes before bed, because the bright screen can keep your brain awake.",
    "questions": [
      {
        "id": 1,
        "prompt": "How much sleep do most adults need?",
        "options": [
          {
            "key": "A",
            "text": "Less than five hours."
          },
          {
            "key": "B",
            "text": "Exactly ten hours."
          },
          {
            "key": "C",
            "text": "Between seven and nine hours."
          },
          {
            "key": "D",
            "text": "About twelve hours."
          }
        ],
        "answer": "C",
        "explanation": "İlk cümle: 'Most adults need between seven and nine hours of sleep every night.'"
      },
      {
        "id": 2,
        "prompt": "What does the brain do while we sleep?",
        "options": [
          {
            "key": "A",
            "text": "It stops working completely."
          },
          {
            "key": "B",
            "text": "It forgets all the new words."
          },
          {
            "key": "C",
            "text": "It organises the information we learned during the day."
          },
          {
            "key": "D",
            "text": "It makes us feel angry."
          }
        ],
        "answer": "C",
        "explanation": "'Our brain organises the information we learned during the day' cümlesi bunu söylüyor."
      },
      {
        "id": 3,
        "prompt": "Which of these is NOT advice from the text?",
        "options": [
          {
            "key": "A",
            "text": "Go to bed at the same time every day."
          },
          {
            "key": "B",
            "text": "Drink coffee in the evening to relax."
          },
          {
            "key": "C",
            "text": "Avoid tea in the evening."
          },
          {
            "key": "D",
            "text": "Put your phone away before bed."
          }
        ],
        "answer": "B",
        "explanation": "Metin akşam kahve ve çaydan kaçınmayı öneriyor ('avoid coffee and tea in the evening'). Akşam kahve içmek bir tavsiye değil."
      },
      {
        "id": 4,
        "prompt": "In the text, the word 'concentrate' is closest in meaning to:",
        "options": [
          {
            "key": "A",
            "text": "fall asleep"
          },
          {
            "key": "B",
            "text": "feel angry"
          },
          {
            "key": "C",
            "text": "wake up early"
          },
          {
            "key": "D",
            "text": "focus your attention"
          }
        ],
        "answer": "D",
        "explanation": "'Concentrate' dikkatini bir şeye vermek, odaklanmak demektir."
      }
    ]
  },
  {
    "id": "a2-dormitory-life",
    "level": "A2",
    "shortTitle": "A2 • Yurt Hayatı",
    "levelBadge": "A2 • Temel Seviye (Elementary)",
    "title": "Life in a Student Dormitory",
    "text": "When Burak started university in Eskişehir, he moved into a student dormitory. At first, he was nervous because he had never lived away from his family before. He shares a room with two other students: Kerem, who studies engineering, and Ali, who studies medicine. The room is not very big, but each student has a bed, a desk and a wardrobe. The dormitory has a kitchen on every floor, a laundry room and a quiet study hall that is open twenty-four hours a day. There are also some rules. For example, students must keep the kitchen clean, and guests must leave before ten in the evening. Living with other people is not always easy. Sometimes Ali studies late at night with the light on, and Burak cannot sleep. However, they talk about their problems and find solutions together. Now Burak says that dormitory life has made him more independent.",
    "questions": [
      {
        "id": 1,
        "prompt": "Why was Burak nervous at first?",
        "options": [
          {
            "key": "A",
            "text": "He did not like his roommates."
          },
          {
            "key": "B",
            "text": "He had never lived away from his family before."
          },
          {
            "key": "C",
            "text": "The dormitory was very far from the university."
          },
          {
            "key": "D",
            "text": "He could not find a room."
          }
        ],
        "answer": "B",
        "explanation": "'He was nervous because he had never lived away from his family before' cümlesi nedeni veriyor."
      },
      {
        "id": 2,
        "prompt": "Which of these is a rule in the dormitory?",
        "options": [
          {
            "key": "A",
            "text": "Students cannot use the kitchen."
          },
          {
            "key": "B",
            "text": "Guests must leave before ten in the evening."
          },
          {
            "key": "C",
            "text": "The study hall closes at six."
          },
          {
            "key": "D",
            "text": "Students must study medicine."
          }
        ],
        "answer": "B",
        "explanation": "Metinde iki kural geçiyor: mutfağı temiz tutmak ve misafirlerin akşam onda ayrılması."
      },
      {
        "id": 3,
        "prompt": "What problem does Burak sometimes have with Ali?",
        "options": [
          {
            "key": "A",
            "text": "Ali studies late with the light on, so Burak cannot sleep."
          },
          {
            "key": "B",
            "text": "Ali never cleans the kitchen."
          },
          {
            "key": "C",
            "text": "Ali brings too many guests."
          },
          {
            "key": "D",
            "text": "Ali takes Burak's desk."
          }
        ],
        "answer": "A",
        "explanation": "'Sometimes Ali studies late at night with the light on, and Burak cannot sleep' cümlesi sorunu anlatıyor."
      },
      {
        "id": 4,
        "prompt": "In the text, the word 'independent' means:",
        "options": [
          {
            "key": "A",
            "text": "very lonely and sad"
          },
          {
            "key": "B",
            "text": "afraid of new places"
          },
          {
            "key": "C",
            "text": "always late"
          },
          {
            "key": "D",
            "text": "able to do things without help from others"
          }
        ],
        "answer": "D",
        "explanation": "'Independent' başkasına bağlı olmadan kendi işini yapabilen, bağımsız demektir."
      }
    ]
  },
  {
    "id": "a2-making-menemen",
    "level": "A2",
    "shortTitle": "A2 • Menemen Tarifi",
    "levelBadge": "A2 • Temel Seviye (Elementary)",
    "title": "How to Make Menemen",
    "text": "Menemen is a popular Turkish breakfast dish made with eggs, tomatoes and green peppers. It is quick, cheap and delicious, so many students love it. First, wash two green peppers and cut them into small pieces. Then, heat a little olive oil in a pan and cook the peppers for about three minutes. Next, peel and chop three ripe tomatoes and add them to the pan. Cook everything for five more minutes, until the tomatoes become soft. After that, break three eggs into the pan and stir them gently. Add a little salt and black pepper. Some people also add onions, but this is a famous discussion in Turkey: many people say that real menemen has no onions! When the eggs are cooked, your menemen is ready. Serve it hot with fresh bread.",
    "questions": [
      {
        "id": 1,
        "prompt": "What are the main ingredients of menemen?",
        "options": [
          {
            "key": "A",
            "text": "Rice, chicken and onions."
          },
          {
            "key": "B",
            "text": "Potatoes, cheese and milk."
          },
          {
            "key": "C",
            "text": "Eggs, tomatoes and green peppers."
          },
          {
            "key": "D",
            "text": "Pasta, garlic and mushrooms."
          }
        ],
        "answer": "C",
        "explanation": "İlk cümle: 'made with eggs, tomatoes and green peppers.'"
      },
      {
        "id": 2,
        "prompt": "What should you do after you add the tomatoes?",
        "options": [
          {
            "key": "A",
            "text": "Wash the peppers."
          },
          {
            "key": "B",
            "text": "Serve it with bread immediately."
          },
          {
            "key": "C",
            "text": "Put the pan in the fridge."
          },
          {
            "key": "D",
            "text": "Cook everything for five more minutes."
          }
        ],
        "answer": "D",
        "explanation": "Domatesler eklendikten sonra: 'Cook everything for five more minutes, until the tomatoes become soft.'"
      },
      {
        "id": 3,
        "prompt": "Why does the text mention onions?",
        "options": [
          {
            "key": "A",
            "text": "Because people in Turkey often disagree about adding them."
          },
          {
            "key": "B",
            "text": "Because onions are the most important ingredient."
          },
          {
            "key": "C",
            "text": "Because onions make the dish cheaper."
          },
          {
            "key": "D",
            "text": "Because you must cook onions first."
          }
        ],
        "answer": "A",
        "explanation": "Metin soğanın ünlü bir tartışma konusu olduğunu söylüyor: 'this is a famous discussion in Turkey.'"
      },
      {
        "id": 4,
        "prompt": "In the text, the word 'ripe' describes tomatoes that are:",
        "options": [
          {
            "key": "A",
            "text": "very small"
          },
          {
            "key": "B",
            "text": "ready to eat"
          },
          {
            "key": "C",
            "text": "green and hard"
          },
          {
            "key": "D",
            "text": "frozen"
          }
        ],
        "answer": "B",
        "explanation": "'Ripe' olgun, yenmeye hazır demektir; olgun domates yumuşak ve kırmızıdır."
      }
    ]
  },
  {
    "id": "b1-habits",
    "level": "B1",
    "shortTitle": "B1 • Alışkanlıklar & Nöroplastisite",
    "levelBadge": "B1 • Orta Seviye (Intermediate)",
    "title": "Daily Habits and Neuroplasticity",
    "text": "Human behavior is largely driven by small, repetitive habits that shape our daily routines. When we perform an action consistently, our brain forms neural pathways that make the task automatic over time. Neuroscientists describe this adaptability as neuroplasticity. Developing a productive mindset begins with manageable steps rather than dramatic changes. For example, reading ten pages of a book every morning or practicing vocabulary for fifteen minutes can yield remarkable long-term results. By understanding how environmental cues trigger our habits, we can intentionally replace unproductive tendencies with constructive practices that foster personal growth and mental resilience.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is the primary purpose of the passage?",
        "options": [
          {
            "key": "A",
            "text": "To argue that only dramatic life changes can lead to psychological improvement."
          },
          {
            "key": "B",
            "text": "To explain how small consistent habits gradually shape automatic behaviors through neuroplasticity."
          },
          {
            "key": "C",
            "text": "To criticize modern society for lacking daily routines."
          },
          {
            "key": "D",
            "text": "To prove that reading books is the only way to build mental resilience."
          }
        ],
        "answer": "B",
        "explanation": "Metnin ana fikri, küçük ve düzenli alışkanlıkların nöroplastisite sayesinde beyinde otomatik yollar oluşturarak uzun vadeli başarı ve zihinsel direnç sağladığıdır."
      },
      {
        "id": 2,
        "prompt": "According to the text, how does the brain make tasks automatic?",
        "options": [
          {
            "key": "A",
            "text": "By eliminating all emotional reactions."
          },
          {
            "key": "B",
            "text": "By forcing individuals to take dramatic risks."
          },
          {
            "key": "C",
            "text": "By forming neural pathways through consistent repetition."
          },
          {
            "key": "D",
            "text": "By avoiding any environmental cues."
          }
        ],
        "answer": "C",
        "explanation": "'When we perform an action consistently, our brain forms neural pathways that make the task automatic over time' cümlesi doğru cevabı doğrudan kanıtlar."
      },
      {
        "id": 3,
        "prompt": "In the text, the word 'yield' is closest in meaning to:",
        "options": [
          {
            "key": "A",
            "text": "produce or generate"
          },
          {
            "key": "B",
            "text": "surrender"
          },
          {
            "key": "C",
            "text": "postpone"
          },
          {
            "key": "D",
            "text": "forbid"
          }
        ],
        "answer": "A",
        "explanation": "'yield remarkable long-term results' ifadesinde 'yield', dikkate değer sonuçlar 'üretmek / ortaya çıkarmak' (produce, generate) anlamındadır."
      },
      {
        "id": 4,
        "prompt": "What can be inferred about changing unproductive tendencies?",
        "options": [
          {
            "key": "A",
            "text": "It is biologically impossible once habits are formed."
          },
          {
            "key": "B",
            "text": "It happens overnight without conscious intention."
          },
          {
            "key": "C",
            "text": "It requires understanding the environmental triggers that initiate them."
          },
          {
            "key": "D",
            "text": "It only works if you change your physical location."
          }
        ],
        "answer": "C",
        "explanation": "Son cümlede 'By understanding how environmental cues trigger our habits, we can intentionally replace unproductive tendencies' denilerek çevresel tetikleyicileri anlamanın önemi vurgulanmıştır."
      }
    ]
  },
  {
    "id": "b1-social-media",
    "level": "B1",
    "shortTitle": "B1 • Sosyal Medya & İletişim",
    "levelBadge": "B1 • Orta Seviye (Intermediate)",
    "title": "The Psychology of Social Media Connectivity",
    "text": "Digital platforms have fundamentally transformed interpersonal communication across the globe. While social media enables instant connectivity with friends and family, psychologists caution against excessive usage. Research indicates that frequent passive scrolling often fosters social comparison, leading to feelings of inadequacy and anxiety. Conversely, when people utilize digital tools actively to share creative ideas or maintain supportive relationships, these platforms can enhance subjective well-being. Therefore, the psychological impact of digital technology depends not solely on screen time, but on the qualitative nature of online interactions.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is the author's main argument regarding social media?",
        "options": [
          {
            "key": "A",
            "text": "Social media should be universally banned due to psychological harm."
          },
          {
            "key": "B",
            "text": "The psychological effect depends on how actively and meaningfully it is used."
          },
          {
            "key": "C",
            "text": "Passive scrolling is the most beneficial way to use digital platforms."
          },
          {
            "key": "D",
            "text": "Digital technology has not changed human communication in any meaningful way."
          }
        ],
        "answer": "B",
        "explanation": "Yazar son cümlede etkinin sadece ekran süresine değil, çevrimiçi etkileşimlerin niteliğine ve nasıl kullanıldığına bağlı olduğunu net bir şekilde belirtmektedir."
      },
      {
        "id": 2,
        "prompt": "According to the passage, what negative consequence is associated with passive scrolling?",
        "options": [
          {
            "key": "A",
            "text": "Social comparison and feelings of inadequacy."
          },
          {
            "key": "B",
            "text": "Permanent memory loss."
          },
          {
            "key": "C",
            "text": "Immediate financial hardship."
          },
          {
            "key": "D",
            "text": "A complete decline in verbal skills."
          }
        ],
        "answer": "A",
        "explanation": "'frequent passive scrolling often fosters social comparison, leading to feelings of inadequacy and anxiety' ifadesi doğru cevabı doğrular."
      },
      {
        "id": 3,
        "prompt": "In the text, the word 'foster' is closest in meaning to:",
        "options": [
          {
            "key": "A",
            "text": "prevent or eliminate"
          },
          {
            "key": "B",
            "text": "criticize harshly"
          },
          {
            "key": "C",
            "text": "measure precisely"
          },
          {
            "key": "D",
            "text": "encourage or promote"
          }
        ],
        "answer": "D",
        "explanation": "'foster social comparison' ifadesinde foster, kıyaslamayı 'teşvik etmek, beslemek, ortaya çıkarmak' (encourage / promote) anlamındadır."
      },
      {
        "id": 4,
        "prompt": "Which scenario best illustrates positive social media use as described in the text?",
        "options": [
          {
            "key": "A",
            "text": "Using online communities to share creative work and support peers."
          },
          {
            "key": "B",
            "text": "Silently viewing hundreds of photos of unknown influencers."
          },
          {
            "key": "C",
            "text": "Checking notifications continuously during late night hours."
          },
          {
            "key": "D",
            "text": "Measuring self-worth by the number of likes received."
          }
        ],
        "answer": "A",
        "explanation": "Metinde 'when people utilize digital tools actively to share creative ideas or maintain supportive relationships, these platforms can enhance subjective well-being' denilmektedir."
      }
    ]
  },
  {
    "id": "b1-sustainable-travel",
    "level": "B1",
    "shortTitle": "B1 • Sürdürülebilir Seyahat",
    "levelBadge": "B1 • Orta Seviye (Intermediate)",
    "title": "Sustainable Travel and Cultural Awareness",
    "text": "In recent decades, global tourism has expanded at an unprecedented rate, providing economic opportunities to remote communities. However, mass tourism also creates severe ecological pressure, including waste accumulation and habitat degradation. In response, modern travelers are embracing sustainable tourism principles. Responsible travelers prioritize local businesses, respect regional customs, and minimize carbon footprints by utilizing public transit. By shifting the objective from superficial sightseeing to genuine cultural immersion, tourism can become a constructive force that protects heritage while fostering mutual respect between diverse cultures.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is the main topic of the passage?",
        "options": [
          {
            "key": "A",
            "text": "Why international flights should be prohibited globally."
          },
          {
            "key": "B",
            "text": "The balance between tourism benefits and the necessity of sustainable travel practices."
          },
          {
            "key": "C",
            "text": "The economic dominance of luxury hotel chains in remote villages."
          },
          {
            "key": "D",
            "text": "Historical travel routes used in ancient civilizations."
          }
        ],
        "answer": "B",
        "explanation": "Metin, turizmin getirdiği ekonomik fırsatlar ile çevresel baskıları ele alıp sürdürülebilir ve kültürel açıdan sorumlu seyahatin önemini açıklamaktadır."
      },
      {
        "id": 2,
        "prompt": "According to the passage, sustainable travelers do all of the following EXCEPT:",
        "options": [
          {
            "key": "A",
            "text": "Support local economies and businesses."
          },
          {
            "key": "B",
            "text": "Respect local heritage and regional customs."
          },
          {
            "key": "C",
            "text": "Prioritize private luxury jets over public transit."
          },
          {
            "key": "D",
            "text": "Seek meaningful cultural immersion."
          }
        ],
        "answer": "C",
        "explanation": "Metinde sorumlu gezginlerin 'minimizing carbon footprints by utilizing public transit' yaptığı belirtilir; özel jetleri tercih etmeleri bu ilkeye zıttır."
      },
      {
        "id": 3,
        "prompt": "In the text, the word 'unprecedented' means:",
        "options": [
          {
            "key": "A",
            "text": "extremely disappointing"
          },
          {
            "key": "B",
            "text": "slow and unnoticeable"
          },
          {
            "key": "C",
            "text": "temporary and harmless"
          },
          {
            "key": "D",
            "text": "never experienced or seen before"
          }
        ],
        "answer": "D",
        "explanation": "'unprecedented rate' ifadesi, tarihte daha önce görülmemiş / benzeri yaşanmamış (never seen before) bir hızı ifade eder."
      },
      {
        "id": 4,
        "prompt": "It can be inferred from the passage that superficial sightseeing:",
        "options": [
          {
            "key": "A",
            "text": "Provides deeper satisfaction than cultural immersion."
          },
          {
            "key": "B",
            "text": "Does not contribute as positively to preserving cultural heritage."
          },
          {
            "key": "C",
            "text": "Is legally forbidden in most developed nations."
          },
          {
            "key": "D",
            "text": "Requires extensive knowledge of foreign languages."
          }
        ],
        "answer": "B",
        "explanation": "Yazar yüzeysel geziler yerine gerçek kültürel bağ kurmanın mirası koruyacağını vurguladığı için yüzeysel gezilerin mirasa aynı olumlu katkıyı sağlamadığı çıkarılır."
      }
    ]
  },
  {
    "id": "b1-nutrition-sleep",
    "level": "B1",
    "shortTitle": "B1 • Beslenme & Akademik Odak",
    "levelBadge": "B1 • Orta Seviye (Intermediate)",
    "title": "Nutrition, Sleep and Academic Focus",
    "text": "Academic success requires more than rigorous study schedules; physiological health plays a pivotal role in cognitive performance. Numerous clinical trials demonstrate that sleep deprivation impairs memory consolidation, reasoning capacity, and emotional balance. Similarly, nutritional intake directly influences neurotransmitter synthesis. A balanced diet rich in omega-3 fatty acids, complex carbohydrates, and essential micronutrients enhances mental stamina during demanding study periods. Students who maintain consistent sleep cycles and nourishing dietary habits consistently outperform those who sacrifice physical well-being for frantic, late-night cramming sessions.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is the central focus of the text?",
        "options": [
          {
            "key": "A",
            "text": "The biological mechanisms of sleep deprivation in animals."
          },
          {
            "key": "B",
            "text": "A comparison between different university grading systems."
          },
          {
            "key": "C",
            "text": "Techniques for studying 14 hours continuously without fatigue."
          },
          {
            "key": "D",
            "text": "The critical contribution of sleep and nutrition to cognitive and academic performance."
          }
        ],
        "answer": "D",
        "explanation": "Metin, uyku ve doğru beslenmenin öğrencilerin bilişsel kapasitesi ve akademik performansı üzerindeki belirleyici rolünü anlatmaktadır."
      },
      {
        "id": 2,
        "prompt": "What does sleep deprivation negatively affect according to the text?",
        "options": [
          {
            "key": "A",
            "text": "Memory consolidation, reasoning, and emotional balance."
          },
          {
            "key": "B",
            "text": "Only physical muscle growth."
          },
          {
            "key": "C",
            "text": "The ability to speak foreign languages fluently."
          },
          {
            "key": "D",
            "text": "Metabolic digestion during morning hours exclusively."
          }
        ],
        "answer": "A",
        "explanation": "'sleep deprivation impairs memory consolidation, reasoning capacity, and emotional balance' cümlesi açıkça doğru cevabı vermektedir."
      },
      {
        "id": 3,
        "prompt": "The word 'pivotal' in the first sentence is closest in meaning to:",
        "options": [
          {
            "key": "A",
            "text": "unnecessary"
          },
          {
            "key": "B",
            "text": "hazardous"
          },
          {
            "key": "C",
            "text": "crucial or essential"
          },
          {
            "key": "D",
            "text": "unpredictable"
          }
        ],
        "answer": "C",
        "explanation": "'pivotal role' ifadesi kilit / hayati / çok önemli rol (crucial, essential) demektir."
      },
      {
        "id": 4,
        "prompt": "The author contrasts disciplined lifestyle habits with which practice?",
        "options": [
          {
            "key": "A",
            "text": "Regular physical aerobic workouts."
          },
          {
            "key": "B",
            "text": "Frantic late-night study sessions at the expense of sleep."
          },
          {
            "key": "C",
            "text": "Collaborative group project discussions."
          },
          {
            "key": "D",
            "text": "Daily meditation and mindfulness routines."
          }
        ],
        "answer": "B",
        "explanation": "Son cümlede düzenli uyuyan öğrenciler ile uykuyu feda ederek telaşla sabahlara kadar ders çalışan ('frantic late-night cramming') öğrenciler kıyaslanmaktadır."
      }
    ]
  },
  {
    "id": "b1-procrastination",
    "level": "B1",
    "shortTitle": "B1 • Erteleme Psikolojisi",
    "levelBadge": "B1 • Orta Seviye (Intermediate)",
    "title": "Why We Procrastinate",
    "text": "Almost everyone has delayed an important task at some point, choosing to watch one more video instead of starting an essay. This habit, called procrastination, is often seen as a sign of laziness. However, psychologists argue that it is usually a problem of managing emotions rather than managing time. When a task makes us feel anxious, bored or unsure of our abilities, our brain looks for something more pleasant to do right now. The relief we feel is real, but it only lasts a short time, and the stress returns even stronger as the deadline approaches. Researchers suggest several strategies that can help. One of the most effective is to break a large task into very small steps, such as 'write the first sentence' instead of 'write the essay'. Another is to remove distractions, for example by leaving your phone in another room. It also helps to be kind to yourself: one study found that students who forgave themselves for procrastinating before one exam procrastinated less before the next one. In other words, guilt does not make us more productive; understanding does.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is the main idea of the passage?",
        "options": [
          {
            "key": "A",
            "text": "Procrastination is mainly about emotions, and there are practical ways to reduce it."
          },
          {
            "key": "B",
            "text": "Procrastination is a clear sign that a person is lazy."
          },
          {
            "key": "C",
            "text": "Students should never use their phones while studying."
          },
          {
            "key": "D",
            "text": "Deadlines are the main cause of anxiety at university."
          }
        ],
        "answer": "A",
        "explanation": "Metin, ertelemenin tembellikten çok duyguları yönetmeyle ilgili olduğunu ('a problem of managing emotions') anlatıyor ve ardından çözüm yolları sunuyor."
      },
      {
        "id": 2,
        "prompt": "According to psychologists, why do people delay tasks?",
        "options": [
          {
            "key": "A",
            "text": "They do not know how to use a calendar."
          },
          {
            "key": "B",
            "text": "They have too much free time."
          },
          {
            "key": "C",
            "text": "Their teachers give unclear deadlines."
          },
          {
            "key": "D",
            "text": "The task creates unpleasant feelings, and the brain looks for quick relief."
          }
        ],
        "answer": "D",
        "explanation": "'When a task makes us feel anxious, bored or unsure of our abilities, our brain looks for something more pleasant to do right now' cümlesi bunu açıklıyor."
      },
      {
        "id": 3,
        "prompt": "Which strategy is mentioned in the text?",
        "options": [
          {
            "key": "A",
            "text": "Working only late at night."
          },
          {
            "key": "B",
            "text": "Dividing a big task into very small steps."
          },
          {
            "key": "C",
            "text": "Doing several tasks at the same time."
          },
          {
            "key": "D",
            "text": "Waiting until you feel motivated."
          }
        ],
        "answer": "B",
        "explanation": "'Break a large task into very small steps' önerisi metinde en etkili stratejilerden biri olarak geçiyor."
      },
      {
        "id": 4,
        "prompt": "What did the study about self-forgiveness find?",
        "options": [
          {
            "key": "A",
            "text": "Students who forgave themselves procrastinated less before the next exam."
          },
          {
            "key": "B",
            "text": "Students who felt guilty studied much harder."
          },
          {
            "key": "C",
            "text": "Forgiving yourself makes you lazier."
          },
          {
            "key": "D",
            "text": "Students forgot about their exams more often."
          }
        ],
        "answer": "A",
        "explanation": "'Students who forgave themselves for procrastinating before one exam procrastinated less before the next one' cümlesi bulguyu veriyor."
      },
      {
        "id": 5,
        "prompt": "In the text, the word 'relief' is closest in meaning to:",
        "options": [
          {
            "key": "A",
            "text": "a strong feeling of fear"
          },
          {
            "key": "B",
            "text": "a short lunch break"
          },
          {
            "key": "C",
            "text": "a feeling of comfort when stress goes away"
          },
          {
            "key": "D",
            "text": "a reward from a teacher"
          }
        ],
        "answer": "C",
        "explanation": "'Relief' stres ya da sıkıntı geçtiğinde hissedilen rahatlamadır."
      }
    ]
  },
  {
    "id": "b1-bees-pollination",
    "level": "B1",
    "shortTitle": "B1 • Arılar & Tozlaşma",
    "levelBadge": "B1 • Orta Seviye (Intermediate)",
    "title": "Bees and the Food on Our Plates",
    "text": "When we think about farming, we usually imagine tractors, fields and farmers. Yet some of the most important agricultural workers are tiny insects. Bees, along with butterflies, birds and other animals, carry pollen from one flower to another. This process, called pollination, allows many plants to produce fruits and seeds. Apples, almonds, cherries and blueberries are just a few of the crops that depend heavily on it. Without pollinators, many of these foods would become rare and expensive. Unfortunately, bee populations in many parts of the world have been declining. Scientists point to several causes, including the loss of wild flowers, the use of certain pesticides, diseases and climate change. Because these factors often act together, there is no single, simple solution. Nevertheless, ordinary people can help. Planting a variety of flowers on a balcony or in a garden provides food for bees from spring to autumn. Avoiding unnecessary chemicals in the garden also makes a difference. Some cities have even created 'bee corridors': lines of parks and green roofs that allow pollinators to travel safely through urban areas.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is pollination?",
        "options": [
          {
            "key": "A",
            "text": "Carrying pollen between flowers so that plants can produce fruits and seeds."
          },
          {
            "key": "B",
            "text": "A method of protecting crops from insects."
          },
          {
            "key": "C",
            "text": "A type of pesticide used by farmers."
          },
          {
            "key": "D",
            "text": "A way of growing plants without soil."
          }
        ],
        "answer": "A",
        "explanation": "Metin tozlaşmayı polenin bir çiçekten diğerine taşınması ve bitkilerin meyve ile tohum üretmesini sağlayan süreç olarak tanımlıyor."
      },
      {
        "id": 2,
        "prompt": "Which of the following is NOT mentioned as a cause of bee decline?",
        "options": [
          {
            "key": "A",
            "text": "The loss of wild flowers."
          },
          {
            "key": "B",
            "text": "Too many beekeepers in cities."
          },
          {
            "key": "C",
            "text": "Certain pesticides."
          },
          {
            "key": "D",
            "text": "Climate change."
          }
        ],
        "answer": "B",
        "explanation": "Metinde sayılan nedenler: yaban çiçeklerinin kaybı, bazı pestisitler, hastalıklar ve iklim değişikliği. Şehirlerdeki arıcı sayısından söz edilmiyor."
      },
      {
        "id": 3,
        "prompt": "Why does the author say there is 'no single, simple solution'?",
        "options": [
          {
            "key": "A",
            "text": "Because scientists are not interested in bees."
          },
          {
            "key": "B",
            "text": "Because bees are not important for food."
          },
          {
            "key": "C",
            "text": "Because several causes often act together."
          },
          {
            "key": "D",
            "text": "Because pesticides have been banned everywhere."
          }
        ],
        "answer": "C",
        "explanation": "'Because these factors often act together, there is no single, simple solution' cümlesi gerekçeyi doğrudan veriyor."
      },
      {
        "id": 4,
        "prompt": "What is a 'bee corridor'?",
        "options": [
          {
            "key": "A",
            "text": "A special street where honey is sold."
          },
          {
            "key": "B",
            "text": "A laboratory where bees are studied."
          },
          {
            "key": "C",
            "text": "A farm that grows only flowers."
          },
          {
            "key": "D",
            "text": "A line of green spaces that lets pollinators move safely through a city."
          }
        ],
        "answer": "D",
        "explanation": "Metin bunu 'lines of parks and green roofs that allow pollinators to travel safely through urban areas' olarak tanımlıyor."
      },
      {
        "id": 5,
        "prompt": "In the text, the word 'declining' is closest in meaning to:",
        "options": [
          {
            "key": "A",
            "text": "increasing quickly"
          },
          {
            "key": "B",
            "text": "decreasing"
          },
          {
            "key": "C",
            "text": "moving to cities"
          },
          {
            "key": "D",
            "text": "becoming dangerous"
          }
        ],
        "answer": "B",
        "explanation": "'Decline' azalmak, gerilemek demektir; arı nüfusu azalıyor."
      }
    ]
  },
  {
    "id": "b1-spaced-repetition",
    "level": "B1",
    "shortTitle": "B1 • Aralıklı Tekrar",
    "levelBadge": "B1 • Orta Seviye (Intermediate)",
    "title": "Remembering New Words: The Power of Spaced Repetition",
    "text": "Most language learners know the frustration of studying a list of words in the evening and forgetting half of them by the next morning. This is not a sign of a poor memory; it is simply how human memory works. In the 1880s, the German psychologist Hermann Ebbinghaus tested his own memory and found that we forget new information very quickly unless we review it. He described this pattern as the 'forgetting curve'. The good news is that each time we successfully recall a piece of information, it is forgotten more slowly. This is the idea behind spaced repetition: instead of studying a word ten times in one evening, you review it several times over longer and longer intervals, for example after one day, three days, a week and a month. Many studies have shown that spacing out reviews leads to better long-term memory than 'cramming', or studying everything at once. Testing yourself is also more effective than simply rereading. When you try to remember a meaning before you look at the answer, your brain works harder, and the memory becomes stronger. Digital flashcard apps use these principles to decide which words you should review each day.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is the main idea of the passage?",
        "options": [
          {
            "key": "A",
            "text": "People with poor memories cannot learn languages."
          },
          {
            "key": "B",
            "text": "Studying for many hours in one evening is the best method."
          },
          {
            "key": "C",
            "text": "Reviewing information at increasing intervals helps us remember it longer."
          },
          {
            "key": "D",
            "text": "Ebbinghaus invented the first flashcard app."
          }
        ],
        "answer": "C",
        "explanation": "Metin unutma eğrisini anlatıp aralıklı tekrarın uzun süreli hafızayı nasıl güçlendirdiğini açıklıyor."
      },
      {
        "id": 2,
        "prompt": "What did Ebbinghaus discover?",
        "options": [
          {
            "key": "A",
            "text": "Adults remember more than children."
          },
          {
            "key": "B",
            "text": "Languages are easier to learn in the evening."
          },
          {
            "key": "C",
            "text": "We forget new information quickly unless we review it."
          },
          {
            "key": "D",
            "text": "Rereading is better than testing yourself."
          }
        ],
        "answer": "C",
        "explanation": "'Found that we forget new information very quickly unless we review it' cümlesi bulguyu veriyor."
      },
      {
        "id": 3,
        "prompt": "Which review plan best follows the idea of spaced repetition?",
        "options": [
          {
            "key": "A",
            "text": "Reviewing a word ten times in one evening."
          },
          {
            "key": "B",
            "text": "Reviewing all the words only on the day of the exam."
          },
          {
            "key": "C",
            "text": "Never reviewing a word after you learn it."
          },
          {
            "key": "D",
            "text": "Reviewing a word after one day, three days, a week and a month."
          }
        ],
        "answer": "D",
        "explanation": "Metin aralıkların giderek uzamasını öneriyor ve örnek olarak 'after one day, three days, a week and a month' veriyor."
      },
      {
        "id": 4,
        "prompt": "Why is testing yourself more effective than rereading?",
        "options": [
          {
            "key": "A",
            "text": "Testing takes less time than reading."
          },
          {
            "key": "B",
            "text": "Trying to recall the meaning makes the brain work harder and strengthens memory."
          },
          {
            "key": "C",
            "text": "Rereading is not allowed in most apps."
          },
          {
            "key": "D",
            "text": "Tests are always easier than reading."
          }
        ],
        "answer": "B",
        "explanation": "'When you try to remember a meaning before you look at the answer, your brain works harder, and the memory becomes stronger' cümlesi gerekçeyi veriyor."
      },
      {
        "id": 5,
        "prompt": "In the text, the word 'cramming' means:",
        "options": [
          {
            "key": "A",
            "text": "studying a lot of information in a short time just before you need it"
          },
          {
            "key": "B",
            "text": "taking regular breaks while studying"
          },
          {
            "key": "C",
            "text": "studying with a group of friends"
          },
          {
            "key": "D",
            "text": "reading only easy texts"
          }
        ],
        "answer": "A",
        "explanation": "Metin 'cramming'i 'studying everything at once' (her şeyi bir kerede çalışmak) olarak açıklıyor; Türkçede 'son dakika ezberi'ne karşılık gelir."
      }
    ]
  },
  {
    "id": "b1-volunteering",
    "level": "B1",
    "shortTitle": "B1 • Gönüllülük",
    "levelBadge": "B1 • Orta Seviye (Intermediate)",
    "title": "Why Volunteer?",
    "text": "Every year, millions of people around the world give their time to help others without being paid. Some volunteers teach children to read, while others clean beaches, work in animal shelters or help older people with their shopping. Although the main aim of volunteering is to help the community, research suggests that volunteers themselves also benefit in many ways. First, volunteering can improve mental health. Helping others often gives people a sense of purpose and reduces feelings of loneliness, especially for those who have recently moved to a new city or retired from work. Second, it is an excellent way to develop practical skills. A university student who volunteers at a festival, for example, may learn how to solve problems, communicate with different people and work under pressure. Employers often value this kind of experience. Finally, volunteering helps people build new friendships with others who share their interests. However, experts advise choosing an activity that matches your schedule and abilities. If you take on too much, volunteering can become stressful rather than rewarding.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is the main point of the passage?",
        "options": [
          {
            "key": "A",
            "text": "Volunteering helps the community and also benefits the volunteers."
          },
          {
            "key": "B",
            "text": "Volunteers should always be paid for their work."
          },
          {
            "key": "C",
            "text": "Only retired people should volunteer."
          },
          {
            "key": "D",
            "text": "Volunteering is mainly useful for finding a job."
          }
        ],
        "answer": "A",
        "explanation": "Metin gönüllülüğün topluma yardımının yanında gönüllülere de sağladığı faydaları sıralıyor."
      },
      {
        "id": 2,
        "prompt": "According to the text, how can volunteering improve mental health?",
        "options": [
          {
            "key": "A",
            "text": "It helps people earn extra money."
          },
          {
            "key": "B",
            "text": "It allows people to sleep longer."
          },
          {
            "key": "C",
            "text": "It stops people from working too hard."
          },
          {
            "key": "D",
            "text": "It gives people a sense of purpose and reduces loneliness."
          }
        ],
        "answer": "D",
        "explanation": "'Helping others often gives people a sense of purpose and reduces feelings of loneliness' cümlesi bunu söylüyor."
      },
      {
        "id": 3,
        "prompt": "Why does the writer mention a university student at a festival?",
        "options": [
          {
            "key": "A",
            "text": "To show that festivals are often stressful."
          },
          {
            "key": "B",
            "text": "To show how volunteering can develop practical skills."
          },
          {
            "key": "C",
            "text": "To explain why students have little free time."
          },
          {
            "key": "D",
            "text": "To criticise employers who ignore experience."
          }
        ],
        "answer": "B",
        "explanation": "Örnek, gönüllülüğün problem çözme ve iletişim gibi pratik beceriler kazandırdığını göstermek için veriliyor."
      },
      {
        "id": 4,
        "prompt": "What advice do experts give?",
        "options": [
          {
            "key": "A",
            "text": "Volunteer in as many places as possible."
          },
          {
            "key": "B",
            "text": "Only volunteer during summer holidays."
          },
          {
            "key": "C",
            "text": "Choose an activity that matches your schedule and abilities."
          },
          {
            "key": "D",
            "text": "Avoid volunteering with people you do not know."
          }
        ],
        "answer": "C",
        "explanation": "'Experts advise choosing an activity that matches your schedule and abilities' cümlesi tavsiyeyi veriyor."
      },
      {
        "id": 5,
        "prompt": "In the last sentence, 'rewarding' means:",
        "options": [
          {
            "key": "A",
            "text": "very expensive"
          },
          {
            "key": "B",
            "text": "extremely tiring"
          },
          {
            "key": "C",
            "text": "giving satisfaction"
          },
          {
            "key": "D",
            "text": "boring and slow"
          }
        ],
        "answer": "C",
        "explanation": "'Rewarding' tatmin edici, insana iyi hissettiren demektir; burada 'stressful'ın karşıtı olarak kullanılmış."
      }
    ]
  },
  {
    "id": "b2-ai-ethics",
    "level": "B2",
    "shortTitle": "B2 • Yapay Zeka & Algoritmik Etik",
    "levelBadge": "B2 • Yetkin (Upper-Intermediate)",
    "title": "Artificial Intelligence and Algorithmic Ethics",
    "text": "The rapid proliferation of artificial intelligence in healthcare, judicial sentencing, and hiring has triggered intense academic debate. While algorithmic systems can process vast data volumes with unprecedented speed, they frequently mirror and amplify systemic biases embedded in historical training datasets. For instance, predictive policing tools have been shown to disproportionately target marginalized communities, exacerbating existing societal inequalities. To prevent autonomous algorithms from undermining democratic values, computer scientists and policymakers must collaborate on transparent audit frameworks. Ethical AI governance requires algorithmic accountability, verifiable fairness metrics, and robust human oversight.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is the primary concern raised by the author regarding AI systems?",
        "options": [
          {
            "key": "A",
            "text": "They operate too slowly to be useful in modern healthcare."
          },
          {
            "key": "B",
            "text": "They are entirely too expensive for public institutions to deploy."
          },
          {
            "key": "C",
            "text": "They will inevitably eliminate all human employment within a decade."
          },
          {
            "key": "D",
            "text": "They may reproduce and amplify historical biases, worsening societal inequalities."
          }
        ],
        "answer": "D",
        "explanation": "Yazar yapay zekanın tarihsel verilerdeki önyargıları kopyalayıp büyüterek toplumsal eşitsizlikleri derinleştirmesi riskine odaklanmaktadır."
      },
      {
        "id": 2,
        "prompt": "According to the passage, predictive policing tools provide an example of:",
        "options": [
          {
            "key": "A",
            "text": "Flawless objective decision-making in legal affairs."
          },
          {
            "key": "B",
            "text": "A system that requires zero human supervision."
          },
          {
            "key": "C",
            "text": "Algorithms that disproportionately impact marginalized groups."
          },
          {
            "key": "D",
            "text": "An obsolete method no longer in practical use."
          }
        ],
        "answer": "C",
        "explanation": "'predictive policing tools have been shown to disproportionately target marginalized communities' ifadesi doğru cevabı doğrular."
      },
      {
        "id": 3,
        "prompt": "In the text, the word 'exacerbating' is closest in meaning to:",
        "options": [
          {
            "key": "A",
            "text": "worsening or aggravating"
          },
          {
            "key": "B",
            "text": "resolving smoothly"
          },
          {
            "key": "C",
            "text": "analyzing statistically"
          },
          {
            "key": "D",
            "text": "concealing carefully"
          }
        ],
        "answer": "A",
        "explanation": "'exacerbating existing societal inequalities' ifadesinde 'exacerbate', var olan sorunları daha da 'kötüleştirmek / alevlendirmek' (worsen / aggravate) demektir."
      },
      {
        "id": 4,
        "prompt": "What is proposed as an essential solution for ethical AI governance?",
        "options": [
          {
            "key": "A",
            "text": "Allowing tech companies to self-regulate without government involvement."
          },
          {
            "key": "B",
            "text": "Completely halting software engineering education worldwide."
          },
          {
            "key": "C",
            "text": "Restricting computers from processing historical datasets altogether."
          },
          {
            "key": "D",
            "text": "Establishing transparent audit frameworks, verifiable metrics, and human oversight."
          }
        ],
        "answer": "D",
        "explanation": "Son cümlede 'Ethical AI governance requires algorithmic accountability, verifiable fairness metrics, and robust human oversight' çözümü sunulmaktadır."
      }
    ]
  },
  {
    "id": "b2-global-supply-chains",
    "level": "B2",
    "shortTitle": "B2 • Küresel Tedarik & Ekonomi",
    "levelBadge": "B2 • Yetkin (Upper-Intermediate)",
    "title": "Global Supply Chains and Modern Economics",
    "text": "Contemporary globalization relies heavily on just-in-time manufacturing networks that cross international borders. While this streamlined model minimizes storage expenditure and accelerates production turnover, it introduces significant vulnerability to macroeconomic shocks. Recent geopolitical crises and extreme weather disruptions revealed that localized bottlenecks can trigger widespread shortages of vital commodities, ranging from microchips to pharmaceuticals. Consequently, prominent multinational enterprises are reconsidering lean inventories in favor of resilient supply chains, embracing strategic nearshoring and redundant sourcing to protect against future turbulence.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is the central focus of the passage?",
        "options": [
          {
            "key": "A",
            "text": "The decline of maritime shipping in developing regions."
          },
          {
            "key": "B",
            "text": "The vulnerabilities of just-in-time manufacturing and the strategic shift toward resilient supply chains."
          },
          {
            "key": "C",
            "text": "The complete failure of all global trade agreements."
          },
          {
            "key": "D",
            "text": "The history of pharmaceutical production in the twentieth century."
          }
        ],
        "answer": "B",
        "explanation": "Metin, 'tam zamanında' (just-in-time) üretim modelinin kırılganlıklarını ve şirketlerin daha dirençli tedarik zincirlerine yönelmesini açıklamaktadır."
      },
      {
        "id": 2,
        "prompt": "According to the text, what is one major advantage of just-in-time manufacturing?",
        "options": [
          {
            "key": "A",
            "text": "It guarantees complete immunity from geopolitical disruptions."
          },
          {
            "key": "B",
            "text": "It eliminates the need for foreign imports entirely."
          },
          {
            "key": "C",
            "text": "It minimizes storage costs and accelerates production cycles."
          },
          {
            "key": "D",
            "text": "It requires zero computer technology."
          }
        ],
        "answer": "C",
        "explanation": "'this streamlined model minimizes storage expenditure and accelerates production turnover' cümlesi depolama masraflarını düşürdüğünü belirtir."
      },
      {
        "id": 3,
        "prompt": "The word 'resilient' in the final sentence is closest in meaning to:",
        "options": [
          {
            "key": "A",
            "text": "adaptable and capable of recovering"
          },
          {
            "key": "B",
            "text": "fragile and sensitive"
          },
          {
            "key": "C",
            "text": "outdated and neglected"
          },
          {
            "key": "D",
            "text": "overly expensive"
          }
        ],
        "answer": "A",
        "explanation": "'resilient supply chains', krizlere karşı dayanıklı, uyum sağlayabilen ve kendini toparlayabilen (adaptable, durable) zincirler anlamına gelir."
      },
      {
        "id": 4,
        "prompt": "How are companies responding to recent supply chain disruptions?",
        "options": [
          {
            "key": "A",
            "text": "By eliminating quality control checks entirely."
          },
          {
            "key": "B",
            "text": "By adopting nearshoring and redundant sourcing strategies."
          },
          {
            "key": "C",
            "text": "By halting all international commerce permanently."
          },
          {
            "key": "D",
            "text": "By relying solely on single, remote suppliers."
          }
        ],
        "answer": "B",
        "explanation": "'embracing strategic nearshoring and redundant sourcing to protect against future turbulence' ifadesi doğru cevabı kanıtlar."
      }
    ]
  },
  {
    "id": "b2-biotech-innovations",
    "level": "B2",
    "shortTitle": "B2 • Biyoteknoloji & Genetik",
    "levelBadge": "B2 • Yetkin (Upper-Intermediate)",
    "title": "Biotechnology and Genetic Innovations",
    "text": "The advent of gene-editing technologies, most notably CRISPR-Cas9, has revolutionized biomedical research. Scientists can now alter specific DNA sequences with unprecedented accuracy, unlocking potential therapies for hereditary conditions that were once deemed incurable. Beyond human medicine, agricultural biotechnology employs genetic modification to produce drought-resistant crops capable of withstanding climate volatility. Nonetheless, these profound capabilities evoke substantial ethical dilemmas. Concerns regarding unintended genetic mutations, ecological disruption, and socio-economic disparities in healthcare access necessitate rigorous international regulatory oversight before widespread clinical applications proceed.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is the primary theme of the text?",
        "options": [
          {
            "key": "A",
            "text": "The total failure of biotechnology to cure any hereditary illnesses."
          },
          {
            "key": "B",
            "text": "Why agricultural genetic modification should be universally prohibited."
          },
          {
            "key": "C",
            "text": "The revolutionary potential of genetic editing alongside the ethical dilemmas it creates."
          },
          {
            "key": "D",
            "text": "The historical development of antibiotics in the 1940s."
          }
        ],
        "answer": "C",
        "explanation": "Metin, CRISPR teknolojisinin tıptaki ve tarımdaki devrimsel kazanımları ile beraberinde getirdiği etik ve güvenlik tartışmalarını ele alır."
      },
      {
        "id": 2,
        "prompt": "According to the passage, how is biotechnology applied in agriculture?",
        "options": [
          {
            "key": "A",
            "text": "By creating crops that can endure droughts and climate fluctuations."
          },
          {
            "key": "B",
            "text": "By replacing all organic farming with synthetic chemicals."
          },
          {
            "key": "C",
            "text": "By forcing plants to grow without sunlight."
          },
          {
            "key": "D",
            "text": "By eradicating all insect species worldwide."
          }
        ],
        "answer": "A",
        "explanation": "'agricultural biotechnology employs genetic modification to produce drought-resistant crops capable of withstanding climate volatility' ifadesi doğru cevabı açıkça belirtir."
      },
      {
        "id": 3,
        "prompt": "In the text, the word 'unprecedented' accuracy suggests that:",
        "options": [
          {
            "key": "A",
            "text": "The precision was highly questionable and unreliable."
          },
          {
            "key": "B",
            "text": "The results were identical to previous centuries."
          },
          {
            "key": "C",
            "text": "The procedure caused catastrophic errors."
          },
          {
            "key": "D",
            "text": "The accuracy had never been achieved at this level before."
          }
        ],
        "answer": "D",
        "explanation": "'unprecedented accuracy', daha önce hiç bu hassasiyet düzeyine ulaşılamamış olduğunu belirtir."
      },
      {
        "id": 4,
        "prompt": "What does the author conclude regarding gene-editing applications?",
        "options": [
          {
            "key": "A",
            "text": "They should be deployed immediately without any testing."
          },
          {
            "key": "B",
            "text": "They require strict international regulatory oversight to address safety and equity."
          },
          {
            "key": "C",
            "text": "They are strictly reserved for cosmetic enhancements."
          },
          {
            "key": "D",
            "text": "They will replace conventional doctors entirely."
          }
        ],
        "answer": "B",
        "explanation": "Son cümlede 'necessitate rigorous international regulatory oversight before widespread clinical applications proceed' denilmektedir."
      }
    ]
  },
  {
    "id": "b2-space-colonization",
    "level": "B2",
    "shortTitle": "B2 • Uzay Keşfi & Kolonileşme",
    "levelBadge": "B2 • Yetkin (Upper-Intermediate)",
    "title": "Space Exploration and Colonization Dilemmas",
    "text": "The prospect of establishing permanent human settlements on the Moon and Mars has shifted from science fiction to plausible engineering reality. Private aerospace corporations and international coalitions are investing billions into reusable launch vehicles and life-support architectures. Proponents argue that multi-planetary presence offers an insurance policy against existential catastrophes on Earth, while catalyzing breakthroughs in energy conservation. Conversely, critics contend that allocating exorbitant capital to extraterrestrial endeavors is morally problematic when pressing terrestrial crises, such as poverty and environmental degradation, demand urgent resolution. The debate reflects competing philosophies regarding humanity's technological priorities.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is the central conflict explored in the passage?",
        "options": [
          {
            "key": "A",
            "text": "Whether rocket fuel should be synthesized from solar energy."
          },
          {
            "key": "B",
            "text": "The technical specifications of Martian surface rovers."
          },
          {
            "key": "C",
            "text": "Why international coalitions refuse to cooperate in space science."
          },
          {
            "key": "D",
            "text": "The justification of spending massive resources on space colonization versus addressing urgent problems on Earth."
          }
        ],
        "answer": "D",
        "explanation": "Metin, uzay kolonileşmesine kaynak ayırmanın gerekçeleri ile Dünya'daki yoksulluk ve çevre sorunlarına öncelik verilmesi gerektiği görüşü arasındaki felsefi tartışmayı inceler."
      },
      {
        "id": 2,
        "prompt": "According to supporters, why is establishing a multi-planetary presence advantageous?",
        "options": [
          {
            "key": "A",
            "text": "It serves as an insurance policy against existential risks on Earth and stimulates technological innovation."
          },
          {
            "key": "B",
            "text": "It guarantees that no further taxes will be collected on Earth."
          },
          {
            "key": "C",
            "text": "It eliminates the need for environmental protection policies."
          },
          {
            "key": "D",
            "text": "It allows humanity to abandon agriculture completely."
          }
        ],
        "answer": "A",
        "explanation": "'multi-planetary presence offers an insurance policy against existential catastrophes on Earth, while catalyzing breakthroughs' cümlesi doğru cevabı doğrular."
      },
      {
        "id": 3,
        "prompt": "The word 'exorbitant' in the passage is closest in meaning to:",
        "options": [
          {
            "key": "A",
            "text": "insufficient and modest"
          },
          {
            "key": "B",
            "text": "secret and unrecorded"
          },
          {
            "key": "C",
            "text": "unreasonably excessive or massive"
          },
          {
            "key": "D",
            "text": "readily available"
          }
        ],
        "answer": "C",
        "explanation": "'exorbitant capital', aşırı / fahiş miktarda sermaye harcaması (excessive, outrageously high) demektir."
      },
      {
        "id": 4,
        "prompt": "The author's tone throughout the passage can best be described as:",
        "options": [
          {
            "key": "A",
            "text": "Aggressively dismissive of aerospace engineering."
          },
          {
            "key": "B",
            "text": "Overly emotional and pessimistic."
          },
          {
            "key": "C",
            "text": "Balanced and analytical in presenting opposing perspectives."
          },
          {
            "key": "D",
            "text": "Humorous and satirical."
          }
        ],
        "answer": "C",
        "explanation": "Yazar hem savunucuların ('Proponents argue...') hem de eleştirmenlerin ('Conversely, critics contend...') görüşlerini dengeli ve tarafsız bir üslupla aktarmaktadır."
      }
    ]
  },
  {
    "id": "b2-microplastics",
    "level": "B2",
    "shortTitle": "B2 • Mikroplastikler",
    "levelBadge": "B2 • Yetkin (Upper-Intermediate)",
    "title": "Microplastics: A Problem Too Small to See",
    "text": "Plastic pollution is usually associated with images of bottles floating in the ocean or bags caught in trees. However, some of the most worrying plastic waste is almost invisible. Microplastics are pieces of plastic smaller than five millimetres. Some are manufactured at that size, such as the tiny beads once added to facial scrubs, while others form when larger items gradually break down under sunlight and waves. Synthetic clothes are another significant source: every time polyester or nylon garments are washed, they can release thousands of microscopic fibres into wastewater. Because water treatment plants cannot capture all of these particles, microplastics have spread throughout the environment. Researchers have detected them in deep-sea sediments, Arctic ice, drinking water and even the air we breathe. They have also been found inside fish and shellfish, raising concerns about how they move through the food chain. What remains uncertain is the extent to which microplastics harm human health. Laboratory studies suggest that some particles may cause inflammation or carry toxic chemicals, but scientists stress that more long-term research is needed before firm conclusions can be drawn. In the meantime, several countries have banned microbeads in cosmetics, and engineers are developing washing-machine filters designed to trap fibres before they reach rivers and seas.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is the passage mainly about?",
        "options": [
          {
            "key": "A",
            "text": "Why plastic bottles should be banned worldwide."
          },
          {
            "key": "B",
            "text": "How water treatment plants remove all plastic from water."
          },
          {
            "key": "C",
            "text": "The history of the plastic industry in the twentieth century."
          },
          {
            "key": "D",
            "text": "The sources, spread and uncertain health effects of tiny plastic particles."
          }
        ],
        "answer": "D",
        "explanation": "Metin mikroplastiklerin kaynaklarını, çevrede nasıl yayıldığını ve sağlık etkilerinin henüz belirsiz olduğunu ele alıyor."
      },
      {
        "id": 2,
        "prompt": "According to the text, how do some microplastics form?",
        "options": [
          {
            "key": "A",
            "text": "Larger plastic items slowly break apart under sunlight and waves."
          },
          {
            "key": "B",
            "text": "Fish produce them inside their bodies."
          },
          {
            "key": "C",
            "text": "They are created in water treatment plants."
          },
          {
            "key": "D",
            "text": "They grow naturally in Arctic ice."
          }
        ],
        "answer": "A",
        "explanation": "'Others form when larger items gradually break down under sunlight and waves' cümlesi bunu söylüyor."
      },
      {
        "id": 3,
        "prompt": "Why are synthetic clothes mentioned?",
        "options": [
          {
            "key": "A",
            "text": "They are made from recycled microbeads."
          },
          {
            "key": "B",
            "text": "They protect people from breathing in plastic."
          },
          {
            "key": "C",
            "text": "Washing them can release tiny fibres into wastewater."
          },
          {
            "key": "D",
            "text": "They cannot be washed in machines."
          }
        ],
        "answer": "C",
        "explanation": "'Every time polyester or nylon garments are washed, they can release thousands of microscopic fibres into wastewater' cümlesi gerekçeyi veriyor."
      },
      {
        "id": 4,
        "prompt": "What does the author say about the effects of microplastics on human health?",
        "options": [
          {
            "key": "A",
            "text": "They have been proven to be completely harmless."
          },
          {
            "key": "B",
            "text": "They are not yet fully understood, and more research is needed."
          },
          {
            "key": "C",
            "text": "They are the main cause of most modern diseases."
          },
          {
            "key": "D",
            "text": "They only affect people who eat fish."
          }
        ],
        "answer": "B",
        "explanation": "Metin 'What remains uncertain is the extent to which microplastics harm human health' diyor ve kesin sonuç için daha fazla araştırma gerektiğini vurguluyor."
      },
      {
        "id": 5,
        "prompt": "In the text, the word 'extent' is closest in meaning to:",
        "options": [
          {
            "key": "A",
            "text": "degree or amount"
          },
          {
            "key": "B",
            "text": "speed"
          },
          {
            "key": "C",
            "text": "origin"
          },
          {
            "key": "D",
            "text": "cost"
          }
        ],
        "answer": "A",
        "explanation": "'The extent to which' bir şeyin ne ölçüde, ne derecede olduğunu anlatır."
      }
    ]
  },
  {
    "id": "b2-four-day-week",
    "level": "B2",
    "shortTitle": "B2 • Dört Günlük Çalışma Haftası",
    "levelBadge": "B2 • Yetkin (Upper-Intermediate)",
    "title": "Is the Four-Day Week the Future of Work?",
    "text": "For more than a century, the five-day, forty-hour working week has been the standard in most industrialised countries. In recent years, however, a growing number of companies have experimented with a four-day week, usually without reducing employees' pay. The idea is not simply to work longer hours on fewer days, but to work smarter: shorter meetings, fewer distractions and clearer priorities. Results from trials in Europe, North America and Oceania have been largely encouraging. Many participating firms reported that productivity stayed the same or even improved, while staff described lower levels of stress and burnout. Some companies also found it easier to attract and keep skilled workers, which can be a significant advantage in a competitive labour market. Nevertheless, critics warn against treating the four-day week as a universal solution. In sectors such as healthcare, education or retail, services often need to be available every day, so reducing hours may require hiring additional staff, which increases costs. Others point out that most trials have involved office-based companies that chose to take part, so their positive results may not apply to every type of business. For now, the four-day week appears to work well in some contexts, but whether it can become the new standard remains an open question.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is the main purpose of the passage?",
        "options": [
          {
            "key": "A",
            "text": "To prove that the five-day week should be abolished immediately."
          },
          {
            "key": "B",
            "text": "To explain how to organise shorter meetings."
          },
          {
            "key": "C",
            "text": "To criticise companies that pay low salaries."
          },
          {
            "key": "D",
            "text": "To present both the benefits and the limitations of the four-day week."
          }
        ],
        "answer": "D",
        "explanation": "Metin önce denemelerin olumlu sonuçlarını, ardından eleştirileri aktarıyor ve konuyu 'an open question' olarak bitiriyor."
      },
      {
        "id": 2,
        "prompt": "According to the text, what is the main idea behind the four-day week?",
        "options": [
          {
            "key": "A",
            "text": "Reducing employees' salaries by twenty percent."
          },
          {
            "key": "B",
            "text": "Working ten hours a day for four days."
          },
          {
            "key": "C",
            "text": "Working more efficiently rather than working longer days."
          },
          {
            "key": "D",
            "text": "Closing offices on Mondays only."
          }
        ],
        "answer": "C",
        "explanation": "'The idea is not simply to work longer hours on fewer days, but to work smarter' cümlesi ana fikri veriyor."
      },
      {
        "id": 3,
        "prompt": "Which benefit for companies is mentioned in the text?",
        "options": [
          {
            "key": "A",
            "text": "Paying lower taxes to the government."
          },
          {
            "key": "B",
            "text": "Attracting and keeping skilled workers more easily."
          },
          {
            "key": "C",
            "text": "No longer needing managers."
          },
          {
            "key": "D",
            "text": "Selling more products at weekends."
          }
        ],
        "answer": "B",
        "explanation": "'Some companies also found it easier to attract and keep skilled workers' cümlesi bu faydayı belirtiyor."
      },
      {
        "id": 4,
        "prompt": "Why might the results of the trials not apply to all businesses?",
        "options": [
          {
            "key": "A",
            "text": "Most trials involved office-based companies that chose to take part."
          },
          {
            "key": "B",
            "text": "The trials lasted only one day."
          },
          {
            "key": "C",
            "text": "Workers in the trials did not report their stress levels."
          },
          {
            "key": "D",
            "text": "The trials took place only in hospitals."
          }
        ],
        "answer": "A",
        "explanation": "'Most trials have involved office-based companies that chose to take part, so their positive results may not apply to every type of business' cümlesi gerekçeyi veriyor."
      },
      {
        "id": 5,
        "prompt": "In the phrase 'a universal solution', the word 'universal' means:",
        "options": [
          {
            "key": "A",
            "text": "very expensive"
          },
          {
            "key": "B",
            "text": "related to outer space"
          },
          {
            "key": "C",
            "text": "suitable for every situation"
          },
          {
            "key": "D",
            "text": "temporary"
          }
        ],
        "answer": "C",
        "explanation": "'Universal' burada her duruma ve her işletmeye uyan, genel geçer anlamındadır."
      }
    ]
  },
  {
    "id": "b2-urban-heat-islands",
    "level": "B2",
    "shortTitle": "B2 • Kentsel Isı Adaları",
    "levelBadge": "B2 • Yetkin (Upper-Intermediate)",
    "title": "Why Cities Are Getting Hotter",
    "text": "On a summer evening, the centre of a large city can be several degrees warmer than the countryside just a few kilometres away. This phenomenon is known as the urban heat island effect. It occurs mainly because cities replace natural vegetation with materials such as asphalt, concrete and brick, which absorb the sun's heat during the day and release it slowly at night. Tall buildings can also trap warm air and reduce wind flow, while cars, air conditioners and factories add further heat to the urban environment. The consequences go far beyond discomfort. During heatwaves, higher urban temperatures increase the risk of heat-related illness, particularly among older people and those with chronic health conditions. They also raise energy consumption, as more people rely on air conditioning, which in turn produces more waste heat and emissions. Fortunately, there are well-tested ways to cool cities down. Planting trees provides shade and releases moisture into the air, while parks create cooler zones in dense neighbourhoods. 'Green roofs', covered with plants, and 'cool roofs', painted in light colours that reflect sunlight, can significantly reduce the temperature of buildings. As climate change makes heatwaves more frequent, urban planners increasingly see such measures not as luxuries but as necessities.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is the urban heat island effect?",
        "options": [
          {
            "key": "A",
            "text": "Cities being noticeably warmer than the surrounding countryside."
          },
          {
            "key": "B",
            "text": "Islands becoming hotter because of the sea."
          },
          {
            "key": "C",
            "text": "Countryside areas heating up faster than cities."
          },
          {
            "key": "D",
            "text": "The cooling effect of parks in summer."
          }
        ],
        "answer": "A",
        "explanation": "Metin bunu şehir merkezinin birkaç kilometre ötedeki kırsaldan birkaç derece daha sıcak olması olarak tanımlıyor."
      },
      {
        "id": 2,
        "prompt": "Why do materials such as asphalt and concrete make cities warmer?",
        "options": [
          {
            "key": "A",
            "text": "They produce heat by themselves."
          },
          {
            "key": "B",
            "text": "They absorb heat during the day and release it slowly at night."
          },
          {
            "key": "C",
            "text": "They block sunlight completely."
          },
          {
            "key": "D",
            "text": "They make the wind stronger."
          }
        ],
        "answer": "B",
        "explanation": "'Absorb the sun's heat during the day and release it slowly at night' ifadesi nedeni açıklıyor."
      },
      {
        "id": 3,
        "prompt": "According to the text, why can air conditioning make the problem worse?",
        "options": [
          {
            "key": "A",
            "text": "It makes people feel colder outside."
          },
          {
            "key": "B",
            "text": "It reduces the number of trees."
          },
          {
            "key": "C",
            "text": "It reflects sunlight onto the streets."
          },
          {
            "key": "D",
            "text": "It produces more waste heat and emissions."
          }
        ],
        "answer": "D",
        "explanation": "Klimaya artan ihtiyaç 'more waste heat and emissions' üretiyor; bu da sorunu besliyor."
      },
      {
        "id": 4,
        "prompt": "What is the difference between a green roof and a cool roof?",
        "options": [
          {
            "key": "A",
            "text": "A green roof is painted green; a cool roof has air conditioners."
          },
          {
            "key": "B",
            "text": "A green roof is used only in winter; a cool roof only in summer."
          },
          {
            "key": "C",
            "text": "A green roof is covered with plants; a cool roof is painted a light colour to reflect sunlight."
          },
          {
            "key": "D",
            "text": "There is no difference; they are two names for the same thing."
          }
        ],
        "answer": "C",
        "explanation": "Metin yeşil çatıyı bitkilerle kaplı, serin çatıyı ise güneş ışığını yansıtan açık renkli çatı olarak tanımlıyor."
      },
      {
        "id": 5,
        "prompt": "The final sentence suggests that cooling measures are now seen as:",
        "options": [
          {
            "key": "A",
            "text": "too expensive to be useful"
          },
          {
            "key": "B",
            "text": "only important for rich cities"
          },
          {
            "key": "C",
            "text": "less important than before"
          },
          {
            "key": "D",
            "text": "essential rather than optional"
          }
        ],
        "answer": "D",
        "explanation": "'Not as luxuries but as necessities' ifadesi bu önlemlerin artık zorunlu görüldüğünü anlatıyor."
      }
    ]
  },
  {
    "id": "b2-fast-fashion",
    "level": "B2",
    "shortTitle": "B2 • Hızlı Moda",
    "levelBadge": "B2 • Yetkin (Upper-Intermediate)",
    "title": "The Hidden Cost of Fast Fashion",
    "text": "Over the past few decades, clothing has become cheaper and more disposable than ever before. Many retailers now release new collections every few weeks, encouraging consumers to buy more items and wear them fewer times. This business model, known as fast fashion, has made trends accessible to millions of people, but it carries significant environmental and social costs. Producing textiles requires large amounts of water, energy and chemicals. Cotton, for instance, is a water-intensive crop, while synthetic fibres such as polyester are made from fossil fuels. The textile industry is also responsible for a considerable share of global greenhouse gas emissions, and much of the clothing it produces ends up in landfills or is burned within a short time of being bought. The human cost is equally troubling. To keep prices low, production is often outsourced to countries where wages are low and labour protections are weak. The collapse of the Rana Plaza factory building in Bangladesh in 2013, which killed more than 1,100 garment workers, drew global attention to unsafe working conditions in the industry. In response, some consumers are turning to second-hand shopping, clothing repair and rental services, while some governments are considering stricter rules on textile waste. Critics argue, however, that individual choices alone cannot solve a problem rooted in the economics of an entire industry.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is 'fast fashion' according to the text?",
        "options": [
          {
            "key": "A",
            "text": "A business model based on frequent new collections and cheap clothing."
          },
          {
            "key": "B",
            "text": "A type of sportswear designed for running."
          },
          {
            "key": "C",
            "text": "Clothing that is made by hand and lasts for years."
          },
          {
            "key": "D",
            "text": "A fashion show that takes place very quickly."
          }
        ],
        "answer": "A",
        "explanation": "Metin hızlı modayı birkaç haftada bir yeni koleksiyon çıkarıp tüketiciyi daha çok almaya teşvik eden iş modeli olarak tanımlıyor."
      },
      {
        "id": 2,
        "prompt": "Why is polyester mentioned in the second paragraph?",
        "options": [
          {
            "key": "A",
            "text": "Because it requires more water than cotton."
          },
          {
            "key": "B",
            "text": "Because it is made from fossil fuels."
          },
          {
            "key": "C",
            "text": "Because it is the most expensive fibre."
          },
          {
            "key": "D",
            "text": "Because it cannot be burned."
          }
        ],
        "answer": "B",
        "explanation": "'Synthetic fibres such as polyester are made from fossil fuels' cümlesi gerekçeyi veriyor."
      },
      {
        "id": 3,
        "prompt": "What does the example of Rana Plaza illustrate?",
        "options": [
          {
            "key": "A",
            "text": "The unsafe working conditions in parts of the clothing industry."
          },
          {
            "key": "B",
            "text": "The success of clothing factories in Bangladesh."
          },
          {
            "key": "C",
            "text": "The popularity of second-hand shopping."
          },
          {
            "key": "D",
            "text": "The environmental damage caused by cotton farming."
          }
        ],
        "answer": "A",
        "explanation": "Rana Plaza faciası, sektördeki güvensiz çalışma koşullarına dünyanın dikkatini çeken örnek olarak veriliyor."
      },
      {
        "id": 4,
        "prompt": "What do critics argue in the final sentence?",
        "options": [
          {
            "key": "A",
            "text": "Consumers should stop buying clothes completely."
          },
          {
            "key": "B",
            "text": "Individual consumer choices are not enough to solve the problem."
          },
          {
            "key": "C",
            "text": "Governments should not regulate textile waste."
          },
          {
            "key": "D",
            "text": "Second-hand shopping has solved the problem."
          }
        ],
        "answer": "B",
        "explanation": "Eleştirmenler sorunun tüm sektörün ekonomisine dayandığını, bu yüzden bireysel tercihlerin tek başına yetmeyeceğini söylüyor."
      },
      {
        "id": 5,
        "prompt": "In the text, the word 'disposable' is closest in meaning to:",
        "options": [
          {
            "key": "A",
            "text": "extremely valuable"
          },
          {
            "key": "B",
            "text": "easy to repair"
          },
          {
            "key": "C",
            "text": "designed to be thrown away after short use"
          },
          {
            "key": "D",
            "text": "made by machines"
          }
        ],
        "answer": "C",
        "explanation": "'Disposable' kısa süre kullanılıp atılmak üzere yapılan, kullan-at demektir."
      }
    ]
  },
  {
    "id": "c1-marine-ecosystems",
    "level": "C1",
    "shortTitle": "C1 • İklim Kriz & Okyanuslar",
    "levelBadge": "C1 • İleri Düzey (Advanced Academic)",
    "title": "Climate Disruption and Marine Ecosystems",
    "text": "Anthropogenic carbon emissions have precipitated unprecedented thermodynamic and chemical shifts across planetary oceanic systems. As oceans absorb approximately thirty percent of atmospheric carbon dioxide, escalating carbonic acid concentrations systematically drive ocean acidification. This insidious phenomenon severely diminishes carbonate ion bioavailability, thereby impeding calcification in coral reefs, pteropods, and mollusks that underpin oceanic trophic hierarchies. Furthermore, persistent marine heatwaves provoke catastrophic coral bleaching events, unraveling biodiversity reservoirs that sustain global fisheries. Mitigating this ecological catastrophe necessitates immediate decarbonization coupled with the establishment of resilient marine protected zones to preserve biological equilibrium.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is the primary focus of the passage?",
        "options": [
          {
            "key": "A",
            "text": "The catastrophic chemical and ecological ramifications of anthropogenic carbon emissions on marine ecosystems."
          },
          {
            "key": "B",
            "text": "The economic revenue generated by commercial cruise ships in tropical seas."
          },
          {
            "key": "C",
            "text": "Methods for extracting minerals from the ocean floor."
          },
          {
            "key": "D",
            "text": "A chronological review of oceanic exploration during the Renaissance."
          }
        ],
        "answer": "A",
        "explanation": "Metin, insan kaynaklı karbon emisyonlarının okyanus asitlenmesi, mercan beyazlaması ve deniz besin zincirine verdiği yıkıcı ekolojik zararları akademik düzeyde ele alır."
      },
      {
        "id": 2,
        "prompt": "According to the passage, how does ocean acidification directly impact calcifying organisms?",
        "options": [
          {
            "key": "A",
            "text": "By increasing water salinity to toxic levels."
          },
          {
            "key": "B",
            "text": "By diminishing carbonate ion bioavailability, thereby hindering shell and skeleton formation."
          },
          {
            "key": "C",
            "text": "By depriving them entirely of sunlight in shallow depths."
          },
          {
            "key": "D",
            "text": "By attracting unprecedented numbers of predatory fish."
          }
        ],
        "answer": "B",
        "explanation": "'severely diminishes carbonate ion bioavailability, thereby impeding calcification in coral reefs, pteropods, and mollusks' ifadesi doğru cevabı kanıtlar."
      },
      {
        "id": 3,
        "prompt": "The word 'insidious' in the third sentence most nearly implies:",
        "options": [
          {
            "key": "A",
            "text": "widely celebrated and beneficial"
          },
          {
            "key": "B",
            "text": "abrupt, loud, and instantly noticeable"
          },
          {
            "key": "C",
            "text": "purely theoretical and nonexistent"
          },
          {
            "key": "D",
            "text": "gradual and subtle yet causing severe harm"
          }
        ],
        "answer": "D",
        "explanation": "'insidious' (sinsi), ilk bakışta fark edilmeyen fakat zaman içinde derin ve sinsi zararlar veren olguları anlatmak için kullanılır (subtle yet harmful)."
      },
      {
        "id": 4,
        "prompt": "Which dual remedy does the author advocate in the final sentence?",
        "options": [
          {
            "key": "A",
            "text": "Increasing commercial fishing quotas and building sea walls."
          },
          {
            "key": "B",
            "text": "Rapid decarbonization combined with the creation of resilient marine protected areas."
          },
          {
            "key": "C",
            "text": "Synthesizing artificial coral reefs using plastic compounds."
          },
          {
            "key": "D",
            "text": "Desalinating seawater for agricultural irrigation exclusively."
          }
        ],
        "answer": "B",
        "explanation": "Son cümlede 'immediate decarbonization coupled with the establishment of resilient marine protected zones' açıkça tavsiye edilmiştir."
      }
    ]
  },
  {
    "id": "c1-language-neuroscience",
    "level": "C1",
    "shortTitle": "C1 • Nörobilim & Dil Edinimi",
    "levelBadge": "C1 • İleri Düzey (Advanced Academic)",
    "title": "Cognitive Neuroscience of Language Acquisition",
    "text": "The neurobiological substrates mediating second-language acquisition exhibit remarkable developmental sensitivity. Early bilingual acquisition typically engages shared cortical representations across Broca's and Wernicke's areas, characterized by enhanced neural efficiency and bilateral recruitment. Conversely, post-pubescent second-language acquisition often recruits supplementary prefrontal and parietal regions to compensate for diminished synaptic plasticity. Neuroimaging reveals that cognitive control mechanisms, notably the anterior cingulate cortex, remain perpetually engaged during bilingual language mediation to suppress cross-linguistic interference. Consequently, lifelong multilingualism fosters cognitive reserve, conferring neurological resilience that demonstrably attenuates age-related neurodegenerative decline.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is the primary conclusion regarding lifelong multilingualism in the text?",
        "options": [
          {
            "key": "A",
            "text": "It strengthens cognitive reserve and offers resilience against age-related neurodegenerative decline."
          },
          {
            "key": "B",
            "text": "It exhausts cognitive capacity and speeds up neurological deterioration."
          },
          {
            "key": "C",
            "text": "It permanently alters the physical volume of the skull in adults."
          },
          {
            "key": "D",
            "text": "It eliminates the ability to learn additional non-verbal skills."
          }
        ],
        "answer": "A",
        "explanation": "Son cümlede 'lifelong multilingualism fosters cognitive reserve, conferring neurological resilience that demonstrably attenuates age-related neurodegenerative decline' denilmektedir."
      },
      {
        "id": 2,
        "prompt": "According to the passage, how does post-pubescent language acquisition differ from early acquisition?",
        "options": [
          {
            "key": "A",
            "text": "It utilizes fewer brain regions due to increased efficiency."
          },
          {
            "key": "B",
            "text": "It is entirely localized in the occipital lobe."
          },
          {
            "key": "C",
            "text": "It prevents the activation of Broca's area under any circumstances."
          },
          {
            "key": "D",
            "text": "It enlists compensatory prefrontal and parietal circuits to counteract reduced synaptic plasticity."
          }
        ],
        "answer": "D",
        "explanation": "'post-pubescent second-language acquisition often recruits supplementary prefrontal and parietal regions to compensate for diminished synaptic plasticity' ifadesi doğru cevabı kanıtlar."
      },
      {
        "id": 3,
        "prompt": "In the text, the word 'attenuates' is closest in meaning to:",
        "options": [
          {
            "key": "A",
            "text": "accelerates rapidly"
          },
          {
            "key": "B",
            "text": "initiates or sparks"
          },
          {
            "key": "C",
            "text": "lessens or reduces"
          },
          {
            "key": "D",
            "text": "diagnoses medically"
          }
        ],
        "answer": "C",
        "explanation": "'attenuate', hafifletmek, şiddetini veya etkisini azaltmak (lessen, reduce, weaken) anlamına gelir."
      },
      {
        "id": 4,
        "prompt": "What role does the anterior cingulate cortex play during bilingual speech?",
        "options": [
          {
            "key": "A",
            "text": "Exercising cognitive control to suppress interference between the two languages."
          },
          {
            "key": "B",
            "text": "Generating spontaneous vocabulary in the native language only."
          },
          {
            "key": "C",
            "text": "Storing auditory recordings of childhood conversations."
          },
          {
            "key": "D",
            "text": "Eliminating grammatical structures entirely."
          }
        ],
        "answer": "A",
        "explanation": "'cognitive control mechanisms, notably the anterior cingulate cortex, remain perpetually engaged during bilingual language mediation to suppress cross-linguistic interference' cümlesi doğru cevabı açıklar."
      }
    ]
  },
  {
    "id": "c1-urbanization-inequality",
    "level": "C1",
    "shortTitle": "C1 • Kentleşme & Sosyoekonomik Eşitsizlik",
    "levelBadge": "C1 • İleri Düzey (Advanced Academic)",
    "title": "Urbanization and Socioeconomic Inequality",
    "text": "The 21st-century demographic transition toward hyper-urbanized agglomerations has exacerbated profound spatial and socioeconomic disparities. While metropolises operate as engines of macroeconomic innovation, agglomeration benefits are disproportionately captured by affluent cohorts. Concurrently, rapid gentrification and speculative real estate commodification systematically displace low-income residents to peripheral zones, creating spatial segregation and exacerbating transport poverty. Scholars emphasize that equitable urban governance requires decoupling municipal housing policies from pure market speculation, implementing progressive land-value capture, and democratizing access to metropolitan infrastructure and green commons.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is the primary argument advanced by the author?",
        "options": [
          {
            "key": "A",
            "text": "Metropolises have ceased to produce any scientific or financial innovations."
          },
          {
            "key": "B",
            "text": "All city residents should be relocated to agrarian rural communes immediately."
          },
          {
            "key": "C",
            "text": "Real estate speculation is the only viable method to fund public transportation."
          },
          {
            "key": "D",
            "text": "Urban agglomeration creates severe spatial inequalities that demand policy intervention beyond market speculation."
          }
        ],
        "answer": "D",
        "explanation": "Metin, metropollerin ekonomik üretkenliğine rağmen soylulaştırma ve spekülatif konut piyasası yüzünden derinleşen eşitsizlikleri ve kamusal politikaların gerekliliğini savunur."
      },
      {
        "id": 2,
        "prompt": "According to the passage, gentrification and real estate commodification result in:",
        "options": [
          {
            "key": "A",
            "text": "The uniform distribution of wealth across all social classes."
          },
          {
            "key": "B",
            "text": "The displacement of low-income populations to peripheral regions and transport poverty."
          },
          {
            "key": "C",
            "text": "A dramatic reduction in overall metropolitan population sizes."
          },
          {
            "key": "D",
            "text": "The complete eradication of industrial manufacturing."
          }
        ],
        "answer": "B",
        "explanation": "'rapid gentrification and speculative real estate commodification systematically displace low-income residents to peripheral zones... exacerbating transport poverty' ifadesi doğru cevabı doğrular."
      },
      {
        "id": 3,
        "prompt": "The word 'affluent' in the second sentence is closest in meaning to:",
        "options": [
          {
            "key": "A",
            "text": "politically neutral"
          },
          {
            "key": "B",
            "text": "intellectually curious"
          },
          {
            "key": "C",
            "text": "wealthy and privileged"
          },
          {
            "key": "D",
            "text": "disadvantaged"
          }
        ],
        "answer": "C",
        "explanation": "'affluent cohorts', refah düzeyi yüksek, zengin ve ayrıcalıklı kesimler (wealthy, prosperous) anlamına gelir."
      },
      {
        "id": 4,
        "prompt": "What reform does the author specifically propose in the final sentence?",
        "options": [
          {
            "key": "A",
            "text": "Abolishing all urban zoning regulations permanently."
          },
          {
            "key": "B",
            "text": "Privatizing remaining parks and green communal spaces."
          },
          {
            "key": "C",
            "text": "Implementing progressive land-value capture and public infrastructure democratization."
          },
          {
            "key": "D",
            "text": "Subsidizing private luxury automobile ownership."
          }
        ],
        "answer": "C",
        "explanation": "'implementing progressive land-value capture, and democratizing access to metropolitan infrastructure and green commons' ifadesi doğru cevabı doğrudan verir."
      }
    ]
  },
  {
    "id": "c1-consciousness-philosophy",
    "level": "C1",
    "shortTitle": "C1 • Bilinç & Zihin Felsefesi",
    "levelBadge": "C1 • İleri Düzey (Advanced Academic)",
    "title": "Philosophical Perspectives on Human Consciousness",
    "text": "Explaining the ontological nature of subjective experience—famously coined by philosopher David Chalmers as the 'hard problem of consciousness'—remains an enduring intellectual frontier. While reductive physicalism posits that phenomenal states are fully explainable by neurochemical cascades, critics argue that physical metrics leave an intractable 'explanatory gap.' No objective account of neurological firings can completely capture the qualitative feel of seeing scarlet or experiencing sorrow—the enigmatic domain of qualia. Emerging paradigms, such as panpsychism and integrated information theory, challenge strict materialism by suggesting consciousness may be a fundamental property of the cosmos rather than an incidental byproduct of biological complexity.",
    "questions": [
      {
        "id": 1,
        "prompt": "What constitutes the core dilemma discussed in the passage?",
        "options": [
          {
            "key": "A",
            "text": "The inability of physicalist neuroscience to fully account for subjective, qualitative experience (qualia)."
          },
          {
            "key": "B",
            "text": "The mathematical calculation of synaptic transmission speeds in mammals."
          },
          {
            "key": "C",
            "text": "A historical overview of pharmaceutical treatments for chronic insomnia."
          },
          {
            "key": "D",
            "text": "Why computer microchips are conscious entities today."
          }
        ],
        "answer": "A",
        "explanation": "Metin, 'hard problem of consciousness' ve nörolojik ölçümlerin öznel niteliksel deneyimleri (qualia) açıklamakta yetersiz kaldığı 'açıklayıcı boşluk' (explanatory gap) konusunu inceler."
      },
      {
        "id": 2,
        "prompt": "According to the passage, reductive physicalism contends that phenomenal states:",
        "options": [
          {
            "key": "A",
            "text": "Are entirely illusions created by language conventions."
          },
          {
            "key": "B",
            "text": "Can be completely explained by underlying neurochemical processes."
          },
          {
            "key": "C",
            "text": "Exist independently of any physical substrate in the universe."
          },
          {
            "key": "D",
            "text": "Can only be perceived through telepathic mechanisms."
          }
        ],
        "answer": "B",
        "explanation": "'reductive physicalism posits that phenomenal states are fully explainable by neurochemical cascades' cümlesi doğru cevabı kanıtlar."
      },
      {
        "id": 3,
        "prompt": "The term 'qualia' as used in the passage refers to:",
        "options": [
          {
            "key": "A",
            "text": "The quantitative electrical voltage of brainwaves."
          },
          {
            "key": "B",
            "text": "Artificial neurons constructed in silicon chips."
          },
          {
            "key": "C",
            "text": "Chemical preservatives used in laboratory specimens."
          },
          {
            "key": "D",
            "text": "The qualitative, subjective aspect of conscious experiences."
          }
        ],
        "answer": "D",
        "explanation": "'the qualitative feel of seeing scarlet or experiencing sorrow—the enigmatic domain of qualia' ifadesi, 'qualia'nın öznel niteliksel duyumları temsil ettiğini açıkça tanımlar."
      },
      {
        "id": 4,
        "prompt": "How do alternative theories like panpsychism challenge orthodox materialism?",
        "options": [
          {
            "key": "A",
            "text": "By rejecting all scientific methodology."
          },
          {
            "key": "B",
            "text": "By proving that human brains do not contain neurons."
          },
          {
            "key": "C",
            "text": "By claiming that physical matter does not exist in any dimension."
          },
          {
            "key": "D",
            "text": "By proposing that consciousness might be an intrinsic property of the universe rather than a mere biological byproduct."
          }
        ],
        "answer": "D",
        "explanation": "'suggesting consciousness may be a fundamental property of the cosmos rather than an incidental byproduct of biological complexity' cümlesi doğru cevabı doğrular."
      }
    ]
  },
  {
    "id": "c1-misinformation-mind",
    "level": "C1",
    "shortTitle": "C1 • Dezenformasyon & Zihin",
    "levelBadge": "C1 • İleri Düzey (Advanced Academic)",
    "title": "Misinformation and the Mind",
    "text": "In an era of unprecedented access to information, the persistence of false beliefs presents a striking paradox. Misinformation spreads rapidly online not merely because of malicious actors, but because it exploits predictable features of human cognition. One such feature is confirmation bias: the tendency to seek out, interpret and remember information in ways that reinforce pre-existing views. When a claim aligns with what we already believe, we scrutinise it less rigorously and are more inclined to share it. A related phenomenon is the 'illusory truth effect'. Experiments have repeatedly demonstrated that statements encountered several times are judged more credible than novel ones, even when participants possess knowledge that contradicts them. Repetition, in other words, can masquerade as evidence. Social media platforms, whose algorithms tend to amplify content that generates strong engagement, may inadvertently intensify this effect. Correcting misinformation is notoriously difficult. Retractions frequently fail to eliminate the influence of the original claim, a pattern psychologists call the 'continued influence effect'. Consequently, researchers have increasingly explored 'prebunking', an approach inspired by vaccination. By exposing people in advance to weakened examples of manipulative techniques, such as emotionally charged language or false dichotomies, prebunking aims to build cognitive resistance before individuals encounter misleading content. Early studies suggest that such interventions can modestly improve people's ability to recognise manipulation, although how long their effects last remains under investigation.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is the central argument of the passage?",
        "options": [
          {
            "key": "A",
            "text": "Social media companies deliberately invent false news."
          },
          {
            "key": "B",
            "text": "Repetition is the most reliable way of evaluating evidence."
          },
          {
            "key": "C",
            "text": "Vaccination programmes have eliminated online misinformation."
          },
          {
            "key": "D",
            "text": "Predictable features of human thinking help explain why misinformation spreads and resists correction."
          }
        ],
        "answer": "D",
        "explanation": "Metin dezenformasyonun yayılmasını doğrulama yanlılığı, yanılsamalı doğruluk etkisi ve süregelen etki gibi bilişsel eğilimlerle açıklıyor."
      },
      {
        "id": 2,
        "prompt": "According to the passage, the illusory truth effect means that:",
        "options": [
          {
            "key": "A",
            "text": "people always reject claims that contradict their knowledge."
          },
          {
            "key": "B",
            "text": "new information is judged more credible than familiar information."
          },
          {
            "key": "C",
            "text": "false claims disappear once they are corrected."
          },
          {
            "key": "D",
            "text": "statements we encounter repeatedly tend to seem more believable."
          }
        ],
        "answer": "D",
        "explanation": "'Statements encountered several times are judged more credible than novel ones' cümlesi etkiyi tanımlıyor."
      },
      {
        "id": 3,
        "prompt": "The phrase 'masquerade as evidence' suggests that repetition:",
        "options": [
          {
            "key": "A",
            "text": "is a scientific method for testing claims."
          },
          {
            "key": "B",
            "text": "can falsely appear to be proof."
          },
          {
            "key": "C",
            "text": "always reveals the truth eventually."
          },
          {
            "key": "D",
            "text": "makes people more sceptical."
          }
        ],
        "answer": "B",
        "explanation": "'Masquerade as' bir şeymiş gibi görünmek, kılık değiştirmek demektir: tekrar, kanıt olmadığı hâlde kanıt gibi algılanabilir."
      },
      {
        "id": 4,
        "prompt": "How does prebunking differ from simply correcting false claims?",
        "options": [
          {
            "key": "A",
            "text": "It removes misleading content from the internet."
          },
          {
            "key": "B",
            "text": "It relies on repeating the original false claim."
          },
          {
            "key": "C",
            "text": "It prepares people before they encounter manipulation."
          },
          {
            "key": "D",
            "text": "It punishes people who share misinformation."
          }
        ],
        "answer": "C",
        "explanation": "Prebunking, insanları yanıltıcı içerikle karşılaşmadan önce ('in advance', 'before individuals encounter misleading content') hazırlamayı amaçlıyor."
      },
      {
        "id": 5,
        "prompt": "The author's attitude towards prebunking can best be described as:",
        "options": [
          {
            "key": "A",
            "text": "cautiously optimistic"
          },
          {
            "key": "B",
            "text": "completely dismissive"
          },
          {
            "key": "C",
            "text": "uncritically enthusiastic"
          },
          {
            "key": "D",
            "text": "openly hostile"
          }
        ],
        "answer": "A",
        "explanation": "Yazar erken çalışmaların 'modestly' (ölçülü düzeyde) olumlu sonuç verdiğini söylüyor ama etkinin ne kadar sürdüğünün hâlâ araştırıldığını ekliyor: temkinli bir iyimserlik."
      }
    ]
  },
  {
    "id": "c1-antibiotic-resistance",
    "level": "C1",
    "shortTitle": "C1 • Antibiyotik Direnci",
    "levelBadge": "C1 • İleri Düzey (Advanced Academic)",
    "title": "The Silent Pandemic: Antibiotic Resistance",
    "text": "When Alexander Fleming observed in 1928 that a mould had killed the bacteria in one of his culture dishes, he could hardly have anticipated how profoundly penicillin would transform medicine. Infections that were once frequently fatal became routinely treatable, and complex procedures such as organ transplants and chemotherapy became far safer. Yet in his Nobel Prize lecture of 1945, Fleming himself warned that misuse of the drug could allow bacteria to become resistant. His warning has proved remarkably prescient. Antimicrobial resistance arises through natural selection: when antibiotics are used, susceptible bacteria die, while those carrying resistance mutations survive and multiply. Bacteria can also exchange resistance genes with one another, accelerating the process. Prescribing antibiotics for viral illnesses, against which they are ineffective, failing to complete courses of treatment and the extensive use of antibiotics in livestock farming have all intensified this selective pressure. The consequences are already substantial. Researchers estimate that drug-resistant infections were directly responsible for more than a million deaths worldwide in 2019, and the figure is projected to rise. Compounding the problem, the pipeline of new antibiotics has slowed considerably, partly because developing them offers pharmaceutical companies limited financial returns: new antibiotics are typically held in reserve and used sparingly, which keeps sales low. Addressing this crisis therefore requires coordinated action on several fronts: more prudent prescribing, better infection prevention, stricter regulation of agricultural use and new economic models that reward the development of urgently needed drugs.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is the primary purpose of the passage?",
        "options": [
          {
            "key": "A",
            "text": "To celebrate Alexander Fleming's personal achievements."
          },
          {
            "key": "B",
            "text": "To argue that antibiotics should no longer be prescribed."
          },
          {
            "key": "C",
            "text": "To explain how antibiotic resistance develops and why it is difficult to solve."
          },
          {
            "key": "D",
            "text": "To compare viral and bacterial infections in detail."
          }
        ],
        "answer": "C",
        "explanation": "Metin direncin nasıl geliştiğini, sonuçlarını ve çözümün neden birden fazla alanda eylem gerektirdiğini anlatıyor."
      },
      {
        "id": 2,
        "prompt": "Why does the author describe Fleming's warning as 'prescient'?",
        "options": [
          {
            "key": "A",
            "text": "Because the problem he predicted has actually happened."
          },
          {
            "key": "B",
            "text": "Because he discovered resistance genes in 1928."
          },
          {
            "key": "C",
            "text": "Because everyone ignored his warning."
          },
          {
            "key": "D",
            "text": "Because penicillin was never misused."
          }
        ],
        "answer": "A",
        "explanation": "'Prescient' önceden sezen, ileri görüşlü demektir; Fleming'in uyardığı direnç sorunu bugün gerçekten yaşanıyor."
      },
      {
        "id": 3,
        "prompt": "According to the text, which of the following does NOT contribute to resistance?",
        "options": [
          {
            "key": "A",
            "text": "Prescribing antibiotics for viral illnesses."
          },
          {
            "key": "B",
            "text": "Developing new economic models for drug research."
          },
          {
            "key": "C",
            "text": "Failing to complete a course of treatment."
          },
          {
            "key": "D",
            "text": "Using antibiotics widely in livestock farming."
          }
        ],
        "answer": "B",
        "explanation": "Yeni ekonomik modeller metinde direnci artıran bir etken değil, önerilen çözümlerden biri olarak geçiyor."
      },
      {
        "id": 4,
        "prompt": "Why has the development of new antibiotics slowed?",
        "options": [
          {
            "key": "A",
            "text": "Scientists believe resistance is no longer a threat."
          },
          {
            "key": "B",
            "text": "All possible antibiotics have already been discovered."
          },
          {
            "key": "C",
            "text": "Governments have banned antibiotic research."
          },
          {
            "key": "D",
            "text": "New antibiotics are used sparingly, so companies earn little from them."
          }
        ],
        "answer": "D",
        "explanation": "'New antibiotics are typically held in reserve and used sparingly, which keeps sales low' cümlesi nedeni açıklıyor."
      },
      {
        "id": 5,
        "prompt": "In the text, 'Compounding the problem' is closest in meaning to:",
        "options": [
          {
            "key": "A",
            "text": "making the problem worse"
          },
          {
            "key": "B",
            "text": "solving the problem"
          },
          {
            "key": "C",
            "text": "measuring the problem"
          },
          {
            "key": "D",
            "text": "hiding the problem"
          }
        ],
        "answer": "A",
        "explanation": "'Compound' burada bir sorunu daha da ağırlaştırmak anlamındadır."
      }
    ]
  },
  {
    "id": "c1-attention-economy",
    "level": "C1",
    "shortTitle": "C1 • Dikkat Ekonomisi",
    "levelBadge": "C1 • İleri Düzey (Advanced Academic)",
    "title": "The Attention Economy",
    "text": "As early as 1971, the economist and cognitive scientist Herbert Simon observed that 'a wealth of information creates a poverty of attention'. Half a century later, his remark reads almost as a prophecy. In digital environments where content is abundant and effectively free, the scarce resource is no longer information but the finite capacity of human beings to attend to it. Consequently, many of the most profitable technology companies operate within what scholars term the attention economy: their revenue depends less on selling products to users than on capturing users' attention and selling access to it, chiefly through advertising. This business model creates powerful incentives to maximise engagement. Features such as infinite scrolling, autoplay and variable rewards, in which users never know whether the next refresh will bring something interesting, draw on well-documented principles of behavioural psychology. Critics contend that such designs exploit cognitive vulnerabilities and may contribute to fragmented concentration, although researchers continue to debate the strength of the evidence linking heavy technology use to measurable cognitive harm. Proposed responses range from the individual to the structural. At the individual level, users can disable notifications or set deliberate limits on their usage. At the structural level, some scholars advocate 'humane design' principles and regulatory frameworks that would require platforms to prioritise users' long-term well-being over short-term engagement metrics. Whether market incentives can be realigned in this way remains one of the defining questions of the digital age.",
    "questions": [
      {
        "id": 1,
        "prompt": "According to the passage, what has become the scarce resource in digital environments?",
        "options": [
          {
            "key": "A",
            "text": "Information."
          },
          {
            "key": "B",
            "text": "Advertising space."
          },
          {
            "key": "C",
            "text": "Technology companies."
          },
          {
            "key": "D",
            "text": "Human attention."
          }
        ],
        "answer": "D",
        "explanation": "Metin kıt kaynağın artık bilgi değil, insanların sınırlı dikkat kapasitesi olduğunu söylüyor ('the finite capacity of human beings to attend to it')."
      },
      {
        "id": 2,
        "prompt": "How do companies in the attention economy mainly make money?",
        "options": [
          {
            "key": "A",
            "text": "By selling expensive devices to users."
          },
          {
            "key": "B",
            "text": "By charging users for every piece of content."
          },
          {
            "key": "C",
            "text": "By capturing users' attention and selling access to it, mostly through advertising."
          },
          {
            "key": "D",
            "text": "By selling users' devices to other companies."
          }
        ],
        "answer": "C",
        "explanation": "'Their revenue depends less on selling products ... than on capturing users' attention and selling access to it, chiefly through advertising' cümlesi cevabı veriyor."
      },
      {
        "id": 3,
        "prompt": "Why does the author mention infinite scrolling and autoplay?",
        "options": [
          {
            "key": "A",
            "text": "As evidence that users prefer shorter content."
          },
          {
            "key": "B",
            "text": "As solutions to the problem of fragmented attention."
          },
          {
            "key": "C",
            "text": "As features that have been banned by regulators."
          },
          {
            "key": "D",
            "text": "As examples of design features that maximise engagement."
          }
        ],
        "answer": "D",
        "explanation": "Bu özellikler etkileşimi en üst düzeye çıkarmak için kullanılan tasarım örnekleri olarak veriliyor."
      },
      {
        "id": 4,
        "prompt": "Which statement best reflects the author's view of the evidence about cognitive harm?",
        "options": [
          {
            "key": "A",
            "text": "The evidence is still debated among researchers."
          },
          {
            "key": "B",
            "text": "It has been conclusively proven."
          },
          {
            "key": "C",
            "text": "It has been completely disproven."
          },
          {
            "key": "D",
            "text": "It is irrelevant to the discussion."
          }
        ],
        "answer": "A",
        "explanation": "Yazar, yoğun teknoloji kullanımı ile bilişsel zarar arasındaki kanıtın gücünün hâlâ tartışıldığını belirtiyor ('researchers continue to debate')."
      },
      {
        "id": 5,
        "prompt": "In the passage, the word 'scarce' is closest in meaning to:",
        "options": [
          {
            "key": "A",
            "text": "freely available"
          },
          {
            "key": "B",
            "text": "limited in supply"
          },
          {
            "key": "C",
            "text": "highly valuable"
          },
          {
            "key": "D",
            "text": "easily replaced"
          }
        ],
        "answer": "B",
        "explanation": "'Scarce' az bulunan, kıt demektir; metinde 'abundant' (bol) kelimesinin karşıtı olarak kullanılıyor."
      }
    ]
  },
  {
    "id": "c1-placebo-effect",
    "level": "C1",
    "shortTitle": "C1 • Plasebo Etkisi",
    "levelBadge": "C1 • İleri Düzey (Advanced Academic)",
    "title": "The Curious Power of Placebos",
    "text": "In clinical research, a placebo is a treatment with no active ingredient, such as a sugar pill or a saline injection, given to a control group so that the genuine effects of a drug can be distinguished from other influences. Yet placebos are far from inert in their consequences. Patients who receive them frequently report measurable improvements, particularly for subjective symptoms such as pain, nausea and fatigue. This phenomenon, the placebo effect, is thought to arise from a combination of expectation, conditioning and the reassurance that comes from being cared for. Neuroimaging studies have shown, for instance, that placebo analgesia can be accompanied by changes in brain activity in regions involved in processing pain. The effect also has a less benign counterpart. In the nocebo effect, negative expectations produce adverse outcomes: patients warned about possible side effects sometimes report experiencing them even when they have received an inactive substance. More surprisingly, several studies have reported benefits from 'open-label' placebos, in which participants are told explicitly that they are receiving an inert pill. Such findings challenge the assumption that deception is necessary for a placebo to work. Nevertheless, researchers caution against overstating the phenomenon. Placebos do not shrink tumours or cure infections, and some apparent placebo responses reflect natural fluctuations in symptoms rather than any genuine effect. Understanding these limits is essential if the insights of placebo research are to be applied ethically in clinical practice.",
    "questions": [
      {
        "id": 1,
        "prompt": "Why are placebos used in clinical research?",
        "options": [
          {
            "key": "A",
            "text": "To replace real drugs that are too expensive."
          },
          {
            "key": "B",
            "text": "To cure infections without side effects."
          },
          {
            "key": "C",
            "text": "To distinguish a drug's real effects from other influences."
          },
          {
            "key": "D",
            "text": "To deceive patients about their treatment."
          }
        ],
        "answer": "C",
        "explanation": "İlk cümle plasebonun kontrol grubuna, ilacın gerçek etkisini diğer etkenlerden ayırt etmek için verildiğini söylüyor."
      },
      {
        "id": 2,
        "prompt": "For which kinds of symptoms is the placebo effect particularly noticeable?",
        "options": [
          {
            "key": "A",
            "text": "Subjective symptoms such as pain, nausea and fatigue."
          },
          {
            "key": "B",
            "text": "Bacterial infections and tumours."
          },
          {
            "key": "C",
            "text": "Broken bones and injuries."
          },
          {
            "key": "D",
            "text": "Genetic conditions."
          }
        ],
        "answer": "A",
        "explanation": "'Particularly for subjective symptoms such as pain, nausea and fatigue' ifadesi cevabı veriyor."
      },
      {
        "id": 3,
        "prompt": "What is the nocebo effect?",
        "options": [
          {
            "key": "A",
            "text": "A placebo that contains an active ingredient."
          },
          {
            "key": "B",
            "text": "The disappearance of side effects after treatment."
          },
          {
            "key": "C",
            "text": "A method of testing new drugs on animals."
          },
          {
            "key": "D",
            "text": "Negative expectations leading to adverse outcomes."
          }
        ],
        "answer": "D",
        "explanation": "Metin nocebo etkisini 'negative expectations produce adverse outcomes' olarak tanımlıyor."
      },
      {
        "id": 4,
        "prompt": "Why are the findings on open-label placebos described as surprising?",
        "options": [
          {
            "key": "A",
            "text": "They show that placebos can cure serious diseases."
          },
          {
            "key": "B",
            "text": "They suggest a placebo can work even when patients know it is inactive."
          },
          {
            "key": "C",
            "text": "They prove that all placebo effects are imaginary."
          },
          {
            "key": "D",
            "text": "They show that patients prefer real drugs."
          }
        ],
        "answer": "B",
        "explanation": "Katılımcılara hapın etkisiz olduğu açıkça söylendiği hâlde fayda görülmesi, aldatmanın şart olduğu varsayımını sarsıyor."
      },
      {
        "id": 5,
        "prompt": "In the passage, the word 'inert' is closest in meaning to:",
        "options": [
          {
            "key": "A",
            "text": "extremely dangerous"
          },
          {
            "key": "B",
            "text": "very expensive"
          },
          {
            "key": "C",
            "text": "having no active effect"
          },
          {
            "key": "D",
            "text": "newly discovered"
          }
        ],
        "answer": "C",
        "explanation": "'Inert' etkisiz, etken maddesi olmayan demektir; metinde 'no active ingredient' ifadesiyle aynı anlamda kullanılıyor."
      }
    ]
  }
];
