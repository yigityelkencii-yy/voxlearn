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
    "id": "a1-our-cat",
    "level": "A1",
    "shortTitle": "A1 • Kedimiz Pamuk",
    "levelBadge": "A1 • Başlangıç Seviyesi (Beginner)",
    "title": "Our Cat Pamuk",
    "text": "We have a cat. Her name is Pamuk, because she is white like cotton. Pamuk is three years old. She has green eyes and a long tail. Every morning, she sits next to my bed and waits for me. When I get up, I give her food and fresh water. Pamuk loves fish, but she does not like milk. In the afternoon, she usually sleeps on the sofa in the sun. In the evening, she plays with a small red ball. My little brother likes to play with her too. Pamuk is a quiet cat, and she does not like loud noises. When the doorbell rings, she runs under the bed. We all love Pamuk very much.",
    "questions": [
      {
        "id": 1,
        "prompt": "Why is the cat's name Pamuk?",
        "options": [
          {
            "key": "A",
            "text": "Because she likes milk."
          },
          {
            "key": "B",
            "text": "Because she is white like cotton."
          },
          {
            "key": "C",
            "text": "Because she has green eyes."
          },
          {
            "key": "D",
            "text": "Because she is three years old."
          }
        ],
        "answer": "B",
        "explanation": "İkinci cümle: 'Her name is Pamuk, because she is white like cotton.' Pamuk, İngilizcede 'cotton' demektir."
      },
      {
        "id": 2,
        "prompt": "What does Pamuk usually do in the afternoon?",
        "options": [
          {
            "key": "A",
            "text": "She plays with a red ball."
          },
          {
            "key": "B",
            "text": "She waits next to the bed."
          },
          {
            "key": "C",
            "text": "She drinks milk in the kitchen."
          },
          {
            "key": "D",
            "text": "She sleeps on the sofa."
          }
        ],
        "answer": "D",
        "explanation": "Metin 'In the afternoon, she usually sleeps on the sofa in the sun.' diyor; topla akşam oynuyor."
      },
      {
        "id": 3,
        "prompt": "What does Pamuk do when the doorbell rings?",
        "options": [
          {
            "key": "A",
            "text": "She runs under the bed."
          },
          {
            "key": "B",
            "text": "She sits next to the door."
          },
          {
            "key": "C",
            "text": "She plays with the ball."
          },
          {
            "key": "D",
            "text": "She eats her food."
          }
        ],
        "answer": "A",
        "explanation": "'When the doorbell rings, she runs under the bed.' Pamuk yüksek seslerden hoşlanmıyor."
      }
    ]
  },
  {
    "id": "a1-birthday-party",
    "level": "A1",
    "shortTitle": "A1 • Doğum Günü Partisi",
    "levelBadge": "A1 • Başlangıç Seviyesi (Beginner)",
    "title": "Elif's Birthday Party",
    "text": "Last Saturday was my friend Elif's birthday. She was eighteen years old. Her family had a small party at their home in the evening. I went to the party with my sister. We took a present for Elif: a blue bag and a birthday card. There were about fifteen people at the party. Elif's mother made a big chocolate cake, and her father cooked chicken and rice. We ate, talked and listened to music. At nine o'clock, Elif's father turned off the lights. Everybody sang 'Happy Birthday', and Elif blew out the candles. She opened her presents and said 'thank you' to everyone. We went home at eleven o'clock. It was a very happy evening.",
    "questions": [
      {
        "id": 1,
        "prompt": "How old was Elif on her birthday?",
        "options": [
          {
            "key": "A",
            "text": "Eighteen."
          },
          {
            "key": "B",
            "text": "Fifteen."
          },
          {
            "key": "C",
            "text": "Eleven."
          },
          {
            "key": "D",
            "text": "Nine."
          }
        ],
        "answer": "A",
        "explanation": "İkinci cümle: 'She was eighteen years old.' On beş, partideki kişi sayısı."
      },
      {
        "id": 2,
        "prompt": "What did Elif's mother make?",
        "options": [
          {
            "key": "A",
            "text": "Chicken and rice."
          },
          {
            "key": "B",
            "text": "A blue bag."
          },
          {
            "key": "C",
            "text": "A birthday card."
          },
          {
            "key": "D",
            "text": "A big chocolate cake."
          }
        ],
        "answer": "D",
        "explanation": "'Elif's mother made a big chocolate cake'; tavuk ve pilavı babası pişirdi."
      },
      {
        "id": 3,
        "prompt": "What happened at nine o'clock?",
        "options": [
          {
            "key": "A",
            "text": "The guests went home."
          },
          {
            "key": "B",
            "text": "Elif opened the door."
          },
          {
            "key": "C",
            "text": "Elif's father turned off the lights."
          },
          {
            "key": "D",
            "text": "Everybody started to eat."
          }
        ],
        "answer": "C",
        "explanation": "'At nine o'clock, Elif's father turned off the lights.' Ardından herkes şarkı söyledi; misafirler saat on birde gitti."
      }
    ]
  },
  {
    "id": "a1-bus-to-school",
    "level": "A1",
    "shortTitle": "A1 • Okula Otobüsle",
    "levelBadge": "A1 • Başlangıç Seviyesi (Beginner)",
    "title": "On the Bus to School",
    "text": "My name is Can, and I am a student at a high school in Bursa. My school is not near my house, so I go to school by bus every day. The bus stop is five minutes from my home. The bus comes at seven fifteen in the morning. I usually sit next to the window and listen to music. Sometimes I read my English book on the bus. The journey takes about thirty minutes. My best friend Deniz gets on the bus at the next stop, so we always talk about our lessons. In winter, the bus is sometimes late because of the snow. Then we arrive at school after the first bell, and our teacher is not very happy!",
    "questions": [
      {
        "id": 1,
        "prompt": "Why does Can go to school by bus?",
        "options": [
          {
            "key": "A",
            "text": "Because he likes music."
          },
          {
            "key": "B",
            "text": "Because his school is not near his house."
          },
          {
            "key": "C",
            "text": "Because his friend Deniz drives the bus."
          },
          {
            "key": "D",
            "text": "Because the school is five minutes away."
          }
        ],
        "answer": "B",
        "explanation": "'My school is not near my house, so I go to school by bus.' Beş dakika, evden durağa olan mesafe."
      },
      {
        "id": 2,
        "prompt": "How long is the bus journey?",
        "options": [
          {
            "key": "A",
            "text": "Five minutes."
          },
          {
            "key": "B",
            "text": "About thirty minutes."
          },
          {
            "key": "C",
            "text": "Fifteen minutes."
          },
          {
            "key": "D",
            "text": "One hour."
          }
        ],
        "answer": "B",
        "explanation": "'The journey takes about thirty minutes.' Beş dakika evden durağa gitme süresidir; otobüs yolculuğu yaklaşık otuz dakika sürer."
      },
      {
        "id": 3,
        "prompt": "Why is the bus sometimes late in winter?",
        "options": [
          {
            "key": "A",
            "text": "Because Deniz is late."
          },
          {
            "key": "B",
            "text": "Because the driver listens to music."
          },
          {
            "key": "C",
            "text": "Because of the snow."
          },
          {
            "key": "D",
            "text": "Because the bus stop is far."
          }
        ],
        "answer": "C",
        "explanation": "'In winter, the bus is sometimes late because of the snow.' Metin gecikmenin nedenini kışın yağan kar olarak veriyor; Deniz'in ya da şoförün bir payı yok."
      }
    ]
  },
  {
    "id": "a1-rainy-sunday",
    "level": "A1",
    "shortTitle": "A1 • Yağmurlu Bir Pazar",
    "levelBadge": "A1 • Başlangıç Seviyesi (Beginner)",
    "title": "A Rainy Sunday",
    "text": "Today is Sunday, and it is raining. We wanted to go to the park for a picnic, but now we are at home. My father is in the kitchen. He is making pancakes for breakfast. My mother is reading a newspaper in the living room. My grandmother is with us today, too. She is knitting a green scarf for me. My younger sister and I are playing a board game on the floor. She is winning, and I am not very happy about it! Our dog Karabaş is sleeping near the window. The weather is cold and grey, but our home is warm. Maybe the weather will be sunny next weekend, and we can have our picnic then.",
    "questions": [
      {
        "id": 1,
        "prompt": "Why is the family at home today?",
        "options": [
          {
            "key": "A",
            "text": "Because the park is closed."
          },
          {
            "key": "B",
            "text": "Because the father is ill."
          },
          {
            "key": "C",
            "text": "Because it is a school day."
          },
          {
            "key": "D",
            "text": "Because it is raining."
          }
        ],
        "answer": "D",
        "explanation": "Metin 'it is raining' diyor; aile pikniğe gitmek istiyordu ama yağmur yüzünden evde."
      },
      {
        "id": 2,
        "prompt": "What is the grandmother doing?",
        "options": [
          {
            "key": "A",
            "text": "She is knitting a scarf."
          },
          {
            "key": "B",
            "text": "She is making pancakes."
          },
          {
            "key": "C",
            "text": "She is reading a newspaper."
          },
          {
            "key": "D",
            "text": "She is playing a board game."
          }
        ],
        "answer": "A",
        "explanation": "'She is knitting a green scarf for me.' Büyükanne atkı örüyor; krep yapan baba, gazete okuyan annedir."
      },
      {
        "id": 3,
        "prompt": "What is the family's plan for next weekend?",
        "options": [
          {
            "key": "A",
            "text": "To buy a new board game."
          },
          {
            "key": "B",
            "text": "To have a picnic if the weather is sunny."
          },
          {
            "key": "C",
            "text": "To visit the grandmother."
          },
          {
            "key": "D",
            "text": "To take the dog to the doctor."
          }
        ],
        "answer": "B",
        "explanation": "Son cümle: hava güneşli olursa pikniği gelecek hafta sonu yapabilirler."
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
    "id": "a2-first-week-university",
    "level": "A2",
    "shortTitle": "A2 • Üniversitede İlk Hafta",
    "levelBadge": "A2 • Temel Seviye (Elementary)",
    "title": "My First Week at University",
    "text": "Last September, I moved from Trabzon to Ankara to study engineering. My first week at university was exciting but also a little stressful. On the first day, I got lost on the huge campus and arrived late for my maths lecture. The lecturer was kind, but I felt embarrassed. In the afternoon, I went to the student club fair. There were dozens of clubs, from photography to mountain climbing. I joined the hiking club because I love nature. I also met my roommate, Burak. He is from Izmir and studies architecture. At first, we were both shy, but after we cooked dinner together on Wednesday, we became good friends. By the end of the week, I had a map of the campus on my phone, a new friend and a full timetable. I was tired, but I was happy.",
    "questions": [
      {
        "id": 1,
        "prompt": "Why did the writer arrive late for the maths lecture?",
        "options": [
          {
            "key": "A",
            "text": "The bus from Trabzon was late."
          },
          {
            "key": "B",
            "text": "The lecturer changed the room."
          },
          {
            "key": "C",
            "text": "The writer was at the club fair."
          },
          {
            "key": "D",
            "text": "The writer got lost on the campus."
          }
        ],
        "answer": "D",
        "explanation": "'I got lost on the huge campus and arrived late for my maths lecture.' Derse geç kalmasının nedeni otobüs ya da sınıf değişikliği değil, büyük kampüste kaybolmasıdır."
      },
      {
        "id": 2,
        "prompt": "Which club did the writer join, and why?",
        "options": [
          {
            "key": "A",
            "text": "The photography club, because the writer has a new camera."
          },
          {
            "key": "B",
            "text": "The mountain climbing club, because Burak is a member."
          },
          {
            "key": "C",
            "text": "The hiking club, because the writer loves nature."
          },
          {
            "key": "D",
            "text": "The cooking club, because the writer likes making dinner."
          }
        ],
        "answer": "C",
        "explanation": "'I joined the hiking club because I love nature.' Yazar doğa yürüyüşü kulübüne katıldı ve gerekçesi doğayı sevmesidir."
      },
      {
        "id": 3,
        "prompt": "What helped the writer and Burak become friends?",
        "options": [
          {
            "key": "A",
            "text": "Cooking dinner together."
          },
          {
            "key": "B",
            "text": "Studying architecture together."
          },
          {
            "key": "C",
            "text": "Going to the club fair together."
          },
          {
            "key": "D",
            "text": "Living in Izmir together."
          }
        ],
        "answer": "A",
        "explanation": "'after we cooked dinner together on Wednesday, we became good friends.' Çarşamba günü birlikte akşam yemeği pişirdikten sonra iyi arkadaş oldular."
      },
      {
        "id": 4,
        "prompt": "In the text, 'embarrassed' means the writer felt:",
        "options": [
          {
            "key": "A",
            "text": "very angry with the lecturer."
          },
          {
            "key": "B",
            "text": "excited about the new lesson."
          },
          {
            "key": "C",
            "text": "tired after a long journey."
          },
          {
            "key": "D",
            "text": "uncomfortable because of a small mistake."
          }
        ],
        "answer": "D",
        "explanation": "'Embarrassed' utanmış, mahcup demektir; yazar derse geç kaldığı için mahcup oldu."
      }
    ]
  },
  {
    "id": "a2-lost-phone",
    "level": "A2",
    "shortTitle": "A2 • Kayıp Telefon",
    "levelBadge": "A2 • Temel Seviye (Elementary)",
    "title": "The Lost Phone",
    "text": "Last Friday, Zeynep had a terrible morning. She was on the metro on her way to work when she suddenly realised that her phone was not in her bag. She looked everywhere, but she couldn't find it. Her bank cards, photos and contacts were all on that phone. When she arrived at her office, she borrowed her colleague's computer and used a 'find my phone' website. The map showed her phone at a small café near the metro station. Zeynep remembered her morning tea at that café. At lunchtime, she went back there. The waiter smiled and gave her the phone. He said, 'You left it on the table this morning. We kept it safe for you.' Zeynep was so grateful that she bought cakes for everyone in the café.",
    "questions": [
      {
        "id": 1,
        "prompt": "Where was Zeynep when she noticed her phone was missing?",
        "options": [
          {
            "key": "A",
            "text": "At her office."
          },
          {
            "key": "B",
            "text": "At the café."
          },
          {
            "key": "C",
            "text": "On the metro."
          },
          {
            "key": "D",
            "text": "At home."
          }
        ],
        "answer": "C",
        "explanation": "'She was on the metro on her way to work when she suddenly realised that her phone was not in her bag.' Telefonunun çantasında olmadığını işe giderken metrodayken fark etti."
      },
      {
        "id": 2,
        "prompt": "How did Zeynep find out where her phone was?",
        "options": [
          {
            "key": "A",
            "text": "She used a website on her colleague's computer."
          },
          {
            "key": "B",
            "text": "The waiter called her office."
          },
          {
            "key": "C",
            "text": "Her colleague saw it at the café."
          },
          {
            "key": "D",
            "text": "She went back to the metro station."
          }
        ],
        "answer": "A",
        "explanation": "Ofiste iş arkadaşının bilgisayarından 'find my phone' sitesini kullandı ve harita telefonun yerini gösterdi."
      },
      {
        "id": 3,
        "prompt": "Why was the phone at the café?",
        "options": [
          {
            "key": "A",
            "text": "The waiter took it from her bag."
          },
          {
            "key": "B",
            "text": "Zeynep left it on a table there."
          },
          {
            "key": "C",
            "text": "Someone found it on the metro and took it there."
          },
          {
            "key": "D",
            "text": "Zeynep gave it to the waiter."
          }
        ],
        "answer": "B",
        "explanation": "Garson 'You left it on the table this morning' diyor."
      },
      {
        "id": 4,
        "prompt": "Why did Zeynep buy cakes for everyone in the café?",
        "options": [
          {
            "key": "A",
            "text": "Because it was her birthday."
          },
          {
            "key": "B",
            "text": "Because she was hungry at lunchtime."
          },
          {
            "key": "C",
            "text": "Because she was very grateful."
          },
          {
            "key": "D",
            "text": "Because the waiter asked her to."
          }
        ],
        "answer": "C",
        "explanation": "'Zeynep was so grateful that she bought cakes...' Grateful minnettar demektir; pasta almasının nedeni minnettarlığıdır."
      }
    ]
  },
  {
    "id": "a2-cappadocia-weekend",
    "level": "A2",
    "shortTitle": "A2 • Kapadokya'da Hafta Sonu",
    "levelBadge": "A2 • Temel Seviye (Elementary)",
    "title": "A Weekend in Cappadocia",
    "text": "Last month, my cousin and I spent a weekend in Cappadocia, in central Turkey. The area is famous for its 'fairy chimneys', tall rocks with strange shapes. They formed over a very long time, when wind and rain slowly wore away soft volcanic rock. We stayed in a small hotel in Göreme. Our room was inside a cave, and it was cool even in the afternoon. On Saturday, we got up at five o'clock to watch the hot air balloons. Dozens of colourful balloons rose into the sky at sunrise. It was the most beautiful thing I have ever seen! We didn't fly in a balloon because it was too expensive for us. In the afternoon, we visited an underground city. People built these cities long ago to hide from danger. The tunnels were narrow and dark, so it was a bit scary.",
    "questions": [
      {
        "id": 1,
        "prompt": "How did the fairy chimneys form?",
        "options": [
          {
            "key": "A",
            "text": "Wind and rain slowly wore away soft rock."
          },
          {
            "key": "B",
            "text": "People built them long ago."
          },
          {
            "key": "C",
            "text": "A big earthquake moved the rocks."
          },
          {
            "key": "D",
            "text": "They grew from underground cities."
          }
        ],
        "answer": "A",
        "explanation": "Metne göre rüzgâr ve yağmur yumuşak volkanik kayayı çok uzun bir sürede yavaşça aşındırdı."
      },
      {
        "id": 2,
        "prompt": "Why did they get up at five o'clock on Saturday?",
        "options": [
          {
            "key": "A",
            "text": "To fly in a hot air balloon."
          },
          {
            "key": "B",
            "text": "To watch the balloons at sunrise."
          },
          {
            "key": "C",
            "text": "To visit the underground city."
          },
          {
            "key": "D",
            "text": "To catch an early bus home."
          }
        ],
        "answer": "B",
        "explanation": "'we got up at five o'clock to watch the hot air balloons.' Balonlar gün doğumunda havalandı."
      },
      {
        "id": 3,
        "prompt": "Why didn't they fly in a balloon?",
        "options": [
          {
            "key": "A",
            "text": "The weather was too windy."
          },
          {
            "key": "B",
            "text": "They were afraid of heights."
          },
          {
            "key": "C",
            "text": "There were no balloons that day."
          },
          {
            "key": "D",
            "text": "It was too expensive for them."
          }
        ],
        "answer": "D",
        "explanation": "'We didn't fly in a balloon because it was too expensive for us.' Balona binmemelerinin nedeni hava ya da korku değil, fiyatın onlar için çok yüksek olmasıdır."
      },
      {
        "id": 4,
        "prompt": "What does the writer say about the underground city?",
        "options": [
          {
            "key": "A",
            "text": "It was built last year."
          },
          {
            "key": "B",
            "text": "It was inside their hotel."
          },
          {
            "key": "C",
            "text": "It was too expensive to visit."
          },
          {
            "key": "D",
            "text": "Its tunnels were narrow and dark."
          }
        ],
        "answer": "D",
        "explanation": "'The tunnels were narrow and dark, so it was a bit scary.' Yeraltı şehri, tünelleri dar ve karanlık olduğu için biraz korkutucuydu."
      }
    ]
  },
  {
    "id": "a2-exam-tips",
    "level": "A2",
    "shortTitle": "A2 • Sınava Hazırlık",
    "levelBadge": "A2 • Temel Seviye (Elementary)",
    "title": "Getting Ready for Exams",
    "text": "Many students feel nervous before exams. Here are some simple tips that can help you. First, don't leave everything until the last night. Make a plan two or three weeks before the exam and study a little every day. Short, regular study sessions are usually better than one very long session. Second, test yourself. Close your book and try to write down what you remember, or answer old exam questions. This is more useful than reading the same page again and again. Third, take breaks. After forty or fifty minutes of study, stand up, drink some water and walk around for a few minutes. Finally, don't forget sleep. If you stay up all night, you will feel tired and it will be harder to remember things in the exam. A good night's sleep is part of your study plan!",
    "questions": [
      {
        "id": 1,
        "prompt": "What does the text say about study sessions?",
        "options": [
          {
            "key": "A",
            "text": "One very long session the night before is best."
          },
          {
            "key": "B",
            "text": "You should study only on the last night."
          },
          {
            "key": "C",
            "text": "Short, regular sessions are usually better than one long session."
          },
          {
            "key": "D",
            "text": "Students should study for three weeks without breaks."
          }
        ],
        "answer": "C",
        "explanation": "'Short, regular study sessions are usually better than one very long session.' Metne göre kısa ve düzenli çalışma oturumları, tek bir çok uzun oturumdan genellikle daha iyidir."
      },
      {
        "id": 2,
        "prompt": "Why should you test yourself?",
        "options": [
          {
            "key": "A",
            "text": "It is more useful than reading the same page many times."
          },
          {
            "key": "B",
            "text": "Because teachers check your notes."
          },
          {
            "key": "C",
            "text": "Because old exams always have the same questions."
          },
          {
            "key": "D",
            "text": "Because it helps you sleep better."
          }
        ],
        "answer": "A",
        "explanation": "Metne göre kendini test etmek 'more useful than reading the same page again and again', yani aynı sayfayı tekrar tekrar okumaktan daha yararlıdır."
      },
      {
        "id": 3,
        "prompt": "What should you do after forty or fifty minutes of study?",
        "options": [
          {
            "key": "A",
            "text": "Go to bed."
          },
          {
            "key": "B",
            "text": "Take a short break."
          },
          {
            "key": "C",
            "text": "Start a new subject immediately."
          },
          {
            "key": "D",
            "text": "Read the same page again."
          }
        ],
        "answer": "B",
        "explanation": "Metin 40–50 dakika çalıştıktan sonra kalkıp su içmeyi ve birkaç dakika yürümeyi öneriyor."
      },
      {
        "id": 4,
        "prompt": "According to the text, what happens if you stay up all night before an exam?",
        "options": [
          {
            "key": "A",
            "text": "You will remember everything better."
          },
          {
            "key": "B",
            "text": "You will finish your study plan."
          },
          {
            "key": "C",
            "text": "It will be harder to remember things."
          },
          {
            "key": "D",
            "text": "You will feel less nervous."
          }
        ],
        "answer": "C",
        "explanation": "'If you stay up all night, you will feel tired and it will be harder to remember things in the exam.' Bütün gece uyanık kalırsan yorgun olursun ve sınavda bilgileri hatırlamak zorlaşır."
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
    "id": "b1-earthquake-ready",
    "level": "B1",
    "shortTitle": "B1 • Depreme Hazırlık",
    "levelBadge": "B1 • Orta Seviye (Intermediate)",
    "title": "Being Ready for an Earthquake",
    "text": "Turkey lies on several active fault lines, so earthquakes are a part of life in many cities. Scientists cannot predict exactly when an earthquake will happen, but people can prepare for one. Preparation starts at home. Heavy furniture such as bookcases and wardrobes should be fixed to the wall, because falling furniture causes many injuries. It is also a good idea to keep an emergency bag near the door. This bag should contain water, food that does not spoil, a torch with extra batteries, a whistle, a first aid kit, any necessary medicines and copies of important documents. Families should also agree on a meeting place outside, in case phone lines stop working. During the shaking, experts recommend 'Drop, Cover, Hold On': get down on your hands and knees, take cover under a strong table or desk, and hold on until the shaking stops. Running outside while the ground is moving is dangerous, and lifts should never be used. After the earthquake, do not light matches or lighters and do not touch electrical switches, even if you cannot smell gas. If you do smell gas, close the gas valve, open the windows and leave the building. Being prepared does not stop an earthquake, but it can save lives.",
    "questions": [
      {
        "id": 1,
        "prompt": "Why should heavy furniture be fixed to the wall?",
        "options": [
          {
            "key": "A",
            "text": "Because it makes the room look bigger."
          },
          {
            "key": "B",
            "text": "Because scientists can predict earthquakes."
          },
          {
            "key": "C",
            "text": "Because it keeps the emergency bag safe."
          },
          {
            "key": "D",
            "text": "Because falling furniture causes many injuries."
          }
        ],
        "answer": "D",
        "explanation": "Metin 'falling furniture causes many injuries' diyor."
      },
      {
        "id": 2,
        "prompt": "Which item is NOT mentioned as part of the emergency bag?",
        "options": [
          {
            "key": "A",
            "text": "A mobile phone charger."
          },
          {
            "key": "B",
            "text": "A whistle."
          },
          {
            "key": "C",
            "text": "Copies of important documents."
          },
          {
            "key": "D",
            "text": "A torch with extra batteries."
          }
        ],
        "answer": "A",
        "explanation": "Listede su, bozulmayan yiyecek, fener ve yedek pil, düdük, ilk yardım çantası, ilaçlar ve belge kopyaları var; telefon şarj aleti geçmiyor."
      },
      {
        "id": 3,
        "prompt": "Why should families agree on a meeting place?",
        "options": [
          {
            "key": "A",
            "text": "Because the emergency bag is too heavy."
          },
          {
            "key": "B",
            "text": "Because phone lines may stop working."
          },
          {
            "key": "C",
            "text": "Because lifts should not be used."
          },
          {
            "key": "D",
            "text": "Because experts want to count people."
          }
        ],
        "answer": "B",
        "explanation": "'in case phone lines stop working': telefonlar çalışmazsa önceden belirlenen buluşma noktası işe yarar."
      },
      {
        "id": 4,
        "prompt": "What does 'Drop, Cover, Hold On' tell people to do during the shaking?",
        "options": [
          {
            "key": "A",
            "text": "Run outside as quickly as possible."
          },
          {
            "key": "B",
            "text": "Stand in a lift until the shaking stops."
          },
          {
            "key": "C",
            "text": "Get down, take cover under strong furniture and hold on."
          },
          {
            "key": "D",
            "text": "Call family members immediately."
          }
        ],
        "answer": "C",
        "explanation": "Metin yere çökmeyi, sağlam bir masanın altına girmeyi ve sarsıntı bitene kadar tutunmayı anlatıyor; sarsıntı sırasında dışarı koşmak tehlikeli."
      },
      {
        "id": 5,
        "prompt": "According to the text, what should you avoid after an earthquake, even if you cannot smell gas?",
        "options": [
          {
            "key": "A",
            "text": "Opening the windows."
          },
          {
            "key": "B",
            "text": "Leaving the building."
          },
          {
            "key": "C",
            "text": "Checking your emergency bag."
          },
          {
            "key": "D",
            "text": "Lighting matches and touching electrical switches."
          }
        ],
        "answer": "D",
        "explanation": "Metin, gaz kokusu alınmasa bile kibrit ya da çakmak yakılmamasını ve elektrik düğmelerine dokunulmamasını söylüyor: 'do not light matches or lighters and do not touch electrical switches, even if you cannot smell gas.' Gaz kokusu varsa vana kapatılır, pencereler açılır ve bina terk edilir."
      }
    ]
  },
  {
    "id": "b1-tea-culture",
    "level": "B1",
    "shortTitle": "B1 • Türk Çay Kültürü",
    "levelBadge": "B1 • Orta Seviye (Intermediate)",
    "title": "Tea in Turkey",
    "text": "Tea is much more than a drink in Turkey. People drink it at breakfast, at work, after meals and when guests arrive, and the country has one of the highest levels of tea consumption per person in the world. Most of the tea grown in Turkey comes from the eastern Black Sea coast, especially the area around Rize, where the mild, rainy climate is ideal for tea plants. Tea farming there became widespread in the twentieth century, and today the harvest provides work for many families in the region. Turkish tea is usually prepared in a double teapot called a çaydanlık. Water boils in the large bottom pot, while very strong tea brews slowly in the smaller pot on top. Each person can then make their tea as strong or as light as they like by mixing the two. The tea is served in small, tulip-shaped glasses, which allow people to see its deep red colour. It is normally drunk without milk, sometimes with a cube of sugar. Offering a glass of tea is a simple way of saying 'welcome', and refusing one can sometimes seem a little impolite.",
    "questions": [
      {
        "id": 1,
        "prompt": "Why is the area around Rize good for growing tea?",
        "options": [
          {
            "key": "A",
            "text": "It has very hot, dry summers."
          },
          {
            "key": "B",
            "text": "Its climate is mild and rainy."
          },
          {
            "key": "C",
            "text": "It is close to Istanbul."
          },
          {
            "key": "D",
            "text": "It has the largest tea glasses."
          }
        ],
        "answer": "B",
        "explanation": "'where the mild, rainy climate is ideal for tea plants.' Rize'nin çay için uygun olmasının nedeni ılıman ve yağışlı iklimidir."
      },
      {
        "id": 2,
        "prompt": "How does a çaydanlık work?",
        "options": [
          {
            "key": "A",
            "text": "Water boils below while strong tea brews in a small pot on top."
          },
          {
            "key": "B",
            "text": "Tea and milk are boiled together in one pot."
          },
          {
            "key": "C",
            "text": "Tea leaves are put directly into each glass."
          },
          {
            "key": "D",
            "text": "Cold water is poured over the tea leaves."
          }
        ],
        "answer": "A",
        "explanation": "Metne göre altta su kaynar, üstteki küçük demlikte koyu çay yavaşça demlenir."
      },
      {
        "id": 3,
        "prompt": "How can each person have their tea 'as strong or as light as they like'?",
        "options": [
          {
            "key": "A",
            "text": "By mixing strong tea and hot water in different amounts."
          },
          {
            "key": "B",
            "text": "By choosing different kinds of tea leaves."
          },
          {
            "key": "C",
            "text": "By adding more or less milk."
          },
          {
            "key": "D",
            "text": "By leaving the glass on the table for longer."
          }
        ],
        "answer": "A",
        "explanation": "İki demlikteki koyu çay ile sıcak su karıştırılarak herkes çayının açıklığını kendisi ayarlar."
      },
      {
        "id": 4,
        "prompt": "What does the text say about the tea glasses?",
        "options": [
          {
            "key": "A",
            "text": "They keep the tea hot for hours."
          },
          {
            "key": "B",
            "text": "They are used only for guests."
          },
          {
            "key": "C",
            "text": "They are made in Rize."
          },
          {
            "key": "D",
            "text": "They let people see the tea's colour."
          }
        ],
        "answer": "D",
        "explanation": "'small, tulip-shaped glasses, which allow people to see its deep red colour.' İnce belli bardaklar çayın koyu kırmızı rengini görmeyi sağlar; çayı saatlerce sıcak tutmaktan söz edilmiyor."
      },
      {
        "id": 5,
        "prompt": "According to the text, how can refusing a glass of tea sometimes seem?",
        "options": [
          {
            "key": "A",
            "text": "A sign of good health."
          },
          {
            "key": "B",
            "text": "A way of saying 'welcome'."
          },
          {
            "key": "C",
            "text": "A little impolite."
          },
          {
            "key": "D",
            "text": "Normal at breakfast."
          }
        ],
        "answer": "C",
        "explanation": "Son cümle: 'refusing one can sometimes seem a little impolite.' Çay teklifini geri çevirmek bazen biraz kaba görünebilir; 'welcome' anlamı ise çay ikram etmenin kendisine ait."
      }
    ]
  },
  {
    "id": "b1-water-body",
    "level": "B1",
    "shortTitle": "B1 • Vücudumuz ve Su",
    "levelBadge": "B1 • Orta Seviye (Intermediate)",
    "title": "Why Our Bodies Need Water",
    "text": "Water makes up more than half of an adult's body weight, and almost every process in the body depends on it. Blood, which is mostly water, carries oxygen and nutrients to cells. Water also helps to control body temperature: when we get hot, we sweat, and as the sweat evaporates from the skin, it cools us down. It also protects the joints and helps the kidneys to remove waste from the body in urine. Because we lose water all the time through breathing, sweating and going to the toilet, we need to replace it every day. Even mild dehydration can cause headaches, tiredness and difficulty concentrating. You may have heard that everyone should drink exactly eight glasses of water a day, but there is no single rule that fits everyone. The amount we need depends on our size, how active we are and how hot the weather is. We also get some water from food, especially fruit, vegetables and soup. For most healthy people, a simple guide is to drink when thirsty and to check the colour of their urine: pale yellow usually means they are drinking enough. Older people, however, may feel less thirsty, so they sometimes need to drink even when they do not feel like it.",
    "questions": [
      {
        "id": 1,
        "prompt": "How does sweating help the body?",
        "options": [
          {
            "key": "A",
            "text": "It carries oxygen to the cells."
          },
          {
            "key": "B",
            "text": "It cools the body as it evaporates."
          },
          {
            "key": "C",
            "text": "It removes all waste from the kidneys."
          },
          {
            "key": "D",
            "text": "It protects the joints."
          }
        ],
        "answer": "B",
        "explanation": "Metne göre ter deriden buharlaşırken vücudu serinletir."
      },
      {
        "id": 2,
        "prompt": "Which of these can be a result of mild dehydration?",
        "options": [
          {
            "key": "A",
            "text": "Pale yellow urine."
          },
          {
            "key": "B",
            "text": "Feeling more energetic."
          },
          {
            "key": "C",
            "text": "Difficulty concentrating."
          },
          {
            "key": "D",
            "text": "Better sleep."
          }
        ],
        "answer": "C",
        "explanation": "'Even mild dehydration can cause headaches, tiredness and difficulty concentrating.' Açık sarı idrar ise yeterli sıvı alındığını gösterir."
      },
      {
        "id": 3,
        "prompt": "What does the writer say about the 'eight glasses a day' rule?",
        "options": [
          {
            "key": "A",
            "text": "It is the best rule for all people."
          },
          {
            "key": "B",
            "text": "It does not fit everyone."
          },
          {
            "key": "C",
            "text": "It applies only to older people."
          },
          {
            "key": "D",
            "text": "It was invented by doctors last year."
          }
        ],
        "answer": "B",
        "explanation": "'there is no single rule that fits everyone': ihtiyaç beden ölçüsüne, hareketliliğe ve havaya göre değişir."
      },
      {
        "id": 4,
        "prompt": "Apart from drinking, where else does the body get water?",
        "options": [
          {
            "key": "A",
            "text": "Only from tea and coffee."
          },
          {
            "key": "B",
            "text": "From breathing air."
          },
          {
            "key": "C",
            "text": "From sweating."
          },
          {
            "key": "D",
            "text": "From food such as fruit, vegetables and soup."
          }
        ],
        "answer": "D",
        "explanation": "'We also get some water from food, especially fruit, vegetables and soup.' İçeceklerin yanında suyun bir kısmını da yiyeceklerden, özellikle meyve, sebze ve çorbadan alırız."
      },
      {
        "id": 5,
        "prompt": "Why might older people need to drink even when they are not thirsty?",
        "options": [
          {
            "key": "A",
            "text": "They may feel less thirsty."
          },
          {
            "key": "B",
            "text": "They lose no water through breathing."
          },
          {
            "key": "C",
            "text": "They do not need as much water."
          },
          {
            "key": "D",
            "text": "Their urine is always pale yellow."
          }
        ],
        "answer": "A",
        "explanation": "Son cümleye göre yaşlılar daha az susuzluk hissedebilir; bu yüzden susamasalar da su içmeleri gerekebilir."
      }
    ]
  },
  {
    "id": "b1-growth-mindset",
    "level": "B1",
    "shortTitle": "B1 • Hatalardan Öğrenmek",
    "levelBadge": "B1 • Orta Seviye (Intermediate)",
    "title": "Can Mistakes Make Us Smarter?",
    "text": "Why do some students give up after a bad mark, while others try harder? The American psychologist Carol Dweck has suggested that part of the answer lies in how people think about intelligence. Students with what she calls a 'fixed mindset' believe that ability is something you either have or don't have. For them, a mistake is proof that they are not clever enough, so they often avoid difficult tasks. Students with a 'growth mindset', on the other hand, believe that abilities can develop through effort, good strategies and help from others. They are more likely to see a mistake as useful information about what to practise next. Dweck's ideas became very popular in schools, and many teachers started praising effort instead of talent. Later research, however, has shown a more complex picture. Large studies have found that short mindset lessons usually have only small effects on average, although they seem to help struggling students more. Experts also warn that praising effort alone is not enough: if a student keeps working hard with the wrong method, they also need advice on how to change their approach.",
    "questions": [
      {
        "id": 1,
        "prompt": "What do students with a 'fixed mindset' believe?",
        "options": [
          {
            "key": "A",
            "text": "Abilities can grow through effort."
          },
          {
            "key": "B",
            "text": "Mistakes are useful information."
          },
          {
            "key": "C",
            "text": "Teachers should praise talent less."
          },
          {
            "key": "D",
            "text": "Ability is something you either have or don't have."
          }
        ],
        "answer": "D",
        "explanation": "Metin sabit zihniyetli öğrencilerin yeteneği 'ya vardır ya yoktur' diye gördüğünü söylüyor."
      },
      {
        "id": 2,
        "prompt": "How do students with a 'growth mindset' tend to see mistakes?",
        "options": [
          {
            "key": "A",
            "text": "As information about what to practise next."
          },
          {
            "key": "B",
            "text": "As proof that they are not clever."
          },
          {
            "key": "C",
            "text": "As a reason to avoid difficult tasks."
          },
          {
            "key": "D",
            "text": "As the teacher's fault."
          }
        ],
        "answer": "A",
        "explanation": "'They are more likely to see a mistake as useful information about what to practise next.' Gelişim zihniyetine sahip öğrenciler hatayı, bir sonra neyi çalışacaklarını gösteren yararlı bir bilgi olarak görür."
      },
      {
        "id": 3,
        "prompt": "What change did many teachers make because of Dweck's ideas?",
        "options": [
          {
            "key": "A",
            "text": "They gave fewer exams."
          },
          {
            "key": "B",
            "text": "They praised effort instead of talent."
          },
          {
            "key": "C",
            "text": "They stopped correcting mistakes."
          },
          {
            "key": "D",
            "text": "They made lessons shorter."
          }
        ],
        "answer": "B",
        "explanation": "'many teachers started praising effort instead of talent.' Dweck'in fikirleri okullarda yaygınlaşınca birçok öğretmen yetenek yerine çabayı övmeye başladı."
      },
      {
        "id": 4,
        "prompt": "What have large studies found about short mindset lessons?",
        "options": [
          {
            "key": "A",
            "text": "They work equally well for every student."
          },
          {
            "key": "B",
            "text": "They have no effect on any student."
          },
          {
            "key": "C",
            "text": "Their average effects are small, but they may help struggling students more."
          },
          {
            "key": "D",
            "text": "They are harmful for good students."
          }
        ],
        "answer": "C",
        "explanation": "Büyük çalışmalar ortalama etkinin küçük olduğunu, zorlanan öğrencilere ise daha çok yardımcı olabileceğini gösteriyor."
      },
      {
        "id": 5,
        "prompt": "Why is praising effort alone not enough, according to experts?",
        "options": [
          {
            "key": "A",
            "text": "Students may also need advice on changing their method."
          },
          {
            "key": "B",
            "text": "Effort is less important than talent."
          },
          {
            "key": "C",
            "text": "Students do not like being praised."
          },
          {
            "key": "D",
            "text": "Praise makes students lazy."
          }
        ],
        "answer": "A",
        "explanation": "Son cümle: yanlış yöntemle çok çalışan öğrencinin yaklaşımını değiştirmek için tavsiyeye de ihtiyacı vardır."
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
    "id": "b2-light-pollution",
    "level": "B2",
    "shortTitle": "B2 • Işık Kirliliği",
    "levelBadge": "B2 • Yetkin (Upper-Intermediate)",
    "title": "The Disappearing Night Sky",
    "text": "For most of human history, a clear night sky was full of stars. Today, according to a widely cited global atlas published in 2016, more than a third of humanity can no longer see the Milky Way from where they live. The cause is light pollution: artificial light that is brighter than necessary, poorly directed or switched on when nobody needs it. Light pollution is not only a loss for astronomers. Many animals have evolved to rely on natural patterns of light and darkness. Newly hatched sea turtles, for example, find the sea by moving towards the brighter horizon above the water; near illuminated beaches, many crawl inland instead and die. Migrating birds can become disoriented by brightly lit buildings, and countless insects are drawn to street lamps, where they are easily eaten or die of exhaustion. Humans may be affected too. Exposure to light at night can suppress melatonin, a hormone involved in regulating sleep, and researchers are investigating possible links with wider health effects. Unlike many environmental problems, however, light pollution is relatively easy to reduce. Shielded fixtures that point light downwards, warmer colours, timers and motion sensors can cut unnecessary light while still keeping streets well lit. The challenge is less technical than political: persuading cities and businesses that darkness is worth protecting.",
    "questions": [
      {
        "id": 1,
        "prompt": "According to the text, what is light pollution?",
        "options": [
          {
            "key": "A",
            "text": "Smoke from factories that hides the stars."
          },
          {
            "key": "B",
            "text": "Artificial light that is too bright, badly directed or unnecessary."
          },
          {
            "key": "C",
            "text": "Natural light from the moon and stars."
          },
          {
            "key": "D",
            "text": "Any light used by astronomers."
          }
        ],
        "answer": "B",
        "explanation": "Metin ışık kirliliğini gereğinden parlak, yanlış yönlendirilmiş ya da gereksiz yere açık bırakılan yapay ışık olarak tanımlıyor."
      },
      {
        "id": 2,
        "prompt": "Why do many young sea turtles near lit beaches die?",
        "options": [
          {
            "key": "A",
            "text": "The lights make the water too warm."
          },
          {
            "key": "B",
            "text": "Birds can see them more easily at night."
          },
          {
            "key": "C",
            "text": "They cannot leave their eggs in the light."
          },
          {
            "key": "D",
            "text": "They move inland towards the lights instead of towards the sea."
          }
        ],
        "answer": "D",
        "explanation": "Yavru kaplumbağalar denizin üzerindeki daha parlak ufka yönelir; aydınlatılmış sahillerde ise karaya doğru giderler."
      },
      {
        "id": 3,
        "prompt": "What possible effect of night-time light on humans is mentioned?",
        "options": [
          {
            "key": "A",
            "text": "It damages the eyes permanently."
          },
          {
            "key": "B",
            "text": "It causes people to migrate."
          },
          {
            "key": "C",
            "text": "It can suppress a hormone involved in sleep."
          },
          {
            "key": "D",
            "text": "It increases melatonin production."
          }
        ],
        "answer": "C",
        "explanation": "Gece ışığı uykunun düzenlenmesinde rol oynayan melatonin hormonunu baskılayabilir."
      },
      {
        "id": 4,
        "prompt": "Why does the writer say light pollution is 'relatively easy to reduce'?",
        "options": [
          {
            "key": "A",
            "text": "Simple solutions such as shielded fixtures and timers already exist."
          },
          {
            "key": "B",
            "text": "Most cities have already banned street lights."
          },
          {
            "key": "C",
            "text": "Animals quickly adapt to artificial light."
          },
          {
            "key": "D",
            "text": "It disappears by itself in winter."
          }
        ],
        "answer": "A",
        "explanation": "Metin ışığı aşağı yönlendiren armatürler, sıcak renkler, zamanlayıcılar ve hareket sensörleri gibi hazır çözümleri sayıyor."
      },
      {
        "id": 5,
        "prompt": "What does the writer see as the main challenge?",
        "options": [
          {
            "key": "A",
            "text": "Inventing new kinds of lamps."
          },
          {
            "key": "B",
            "text": "Measuring how dark the sky is."
          },
          {
            "key": "C",
            "text": "Convincing cities and businesses to value darkness."
          },
          {
            "key": "D",
            "text": "Teaching animals to avoid lights."
          }
        ],
        "answer": "C",
        "explanation": "Son cümle: zorluk teknik değil siyasi; şehirleri ve şirketleri karanlığın korunmaya değer olduğuna ikna etmek gerekiyor."
      }
    ]
  },
  {
    "id": "b2-citizen-science",
    "level": "B2",
    "shortTitle": "B2 • Vatandaş Bilimi",
    "levelBadge": "B2 • Yetkin (Upper-Intermediate)",
    "title": "When Everyone Can Be a Scientist",
    "text": "Scientific research is often imagined as something that happens only in laboratories, carried out by experts in white coats. Yet some of today's most ambitious projects depend on ordinary volunteers. This approach, known as citizen science, invites members of the public to collect or analyse data. One well-known example is Galaxy Zoo, launched in 2007, which asked volunteers to classify images of galaxies by their shape. The project received far more help than its organisers expected, and within months volunteers had made millions of classifications. Along the way, a Dutch schoolteacher noticed an unusual glowing object that professional astronomers later studied in detail. Bird counts are an even older form of citizen science: in North America, volunteers have taken part in an annual winter bird count since 1900, producing records that help researchers track changes in bird populations over more than a century. Critics have raised concerns about data quality, since volunteers may make mistakes. Projects usually address this by asking several people to examine the same item and by comparing their answers with expert judgements. Others question whether it is fair for researchers to rely on unpaid work. Supporters reply that participants gain knowledge and a sense of contribution, and that citizen science can strengthen public trust in research by letting people see how it is actually done.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is citizen science, according to the text?",
        "options": [
          {
            "key": "A",
            "text": "Science that is taught in primary schools."
          },
          {
            "key": "B",
            "text": "Research paid for by city governments."
          },
          {
            "key": "C",
            "text": "Experiments carried out only in laboratories."
          },
          {
            "key": "D",
            "text": "Research in which members of the public collect or analyse data."
          }
        ],
        "answer": "D",
        "explanation": "'This approach, known as citizen science, invites members of the public to collect or analyse data.' Vatandaş bilimi, halkın veri toplamasına ya da verileri incelemesine dayanan araştırma yaklaşımıdır."
      },
      {
        "id": 2,
        "prompt": "What happened after Galaxy Zoo was launched?",
        "options": [
          {
            "key": "A",
            "text": "It was closed because nobody joined."
          },
          {
            "key": "B",
            "text": "It received much more help than expected."
          },
          {
            "key": "C",
            "text": "Only professional astronomers took part."
          },
          {
            "key": "D",
            "text": "It stopped classifying galaxies."
          }
        ],
        "answer": "B",
        "explanation": "'The project received far more help than its organisers expected'; aylar içinde milyonlarca sınıflandırma yapıldı."
      },
      {
        "id": 3,
        "prompt": "Why are the bird counts mentioned?",
        "options": [
          {
            "key": "A",
            "text": "They prove that birds are disappearing."
          },
          {
            "key": "B",
            "text": "They were the first project on the internet."
          },
          {
            "key": "C",
            "text": "They are an example of poor data quality."
          },
          {
            "key": "D",
            "text": "They show that citizen science has a long history."
          }
        ],
        "answer": "D",
        "explanation": "Metin kuş sayımlarını 'an even older form of citizen science' olarak sunuyor; bu sayımlar 1900'den beri sürüyor."
      },
      {
        "id": 4,
        "prompt": "How do projects deal with volunteers' mistakes?",
        "options": [
          {
            "key": "A",
            "text": "They only accept volunteers with university degrees."
          },
          {
            "key": "B",
            "text": "They pay volunteers who make no mistakes."
          },
          {
            "key": "C",
            "text": "Several people check the same item, and their answers are compared with experts'."
          },
          {
            "key": "D",
            "text": "They ignore the problem."
          }
        ],
        "answer": "C",
        "explanation": "Aynı öğeyi birkaç kişiye inceletiyor ve cevapları uzman değerlendirmeleriyle karşılaştırıyorlar."
      },
      {
        "id": 5,
        "prompt": "Which argument do supporters of citizen science make?",
        "options": [
          {
            "key": "A",
            "text": "It can strengthen public trust in research."
          },
          {
            "key": "B",
            "text": "It is cheaper than paying any scientists."
          },
          {
            "key": "C",
            "text": "It produces no mistakes."
          },
          {
            "key": "D",
            "text": "It completely replaces professional researchers."
          }
        ],
        "answer": "A",
        "explanation": "Destekçilere göre katılımcılar bilgi kazanıyor ve araştırmanın nasıl yapıldığını görmek halkın bilime güvenini artırabiliyor."
      }
    ]
  },
  {
    "id": "b2-food-waste",
    "level": "B2",
    "shortTitle": "B2 • Gıda İsrafı",
    "levelBadge": "B2 • Yetkin (Upper-Intermediate)",
    "title": "The Problem of Food Waste",
    "text": "Every year, a large share of the food produced around the world is never eaten. A frequently quoted estimate from the UN's Food and Agriculture Organization suggests that roughly a third of all food is lost or wasted somewhere between the farm and the plate. Losses occur at every stage: crops are damaged during harvest, fruit spoils during transport without proper refrigeration, and shops throw away products that look imperfect. In wealthier countries, however, a considerable part of the waste happens at home. Households buy more than they need, forget what is in the fridge or misunderstand date labels. A 'best before' date refers to quality, meaning that food is often still safe to eat afterwards, whereas a 'use by' date concerns safety and should be respected. The consequences go beyond wasted money. Producing food requires land, water and energy, so every wasted loaf of bread also represents wasted resources. Moreover, when food rots in landfills, it releases methane, a powerful greenhouse gas. Solutions exist at several levels. Governments can encourage supermarkets to donate unsold food, and businesses can improve storage and transport. Individuals can plan meals, store food correctly and use leftovers creatively. None of these steps is dramatic on its own, but together they could significantly reduce the pressure on the planet's resources.",
    "questions": [
      {
        "id": 1,
        "prompt": "What does the FAO estimate suggest?",
        "options": [
          {
            "key": "A",
            "text": "Most food waste happens on farms."
          },
          {
            "key": "B",
            "text": "Roughly a third of all food is lost or wasted."
          },
          {
            "key": "C",
            "text": "Only shops waste food."
          },
          {
            "key": "D",
            "text": "Food waste has almost disappeared."
          }
        ],
        "answer": "B",
        "explanation": "FAO tahminine göre tarladan tabağa kadar gıdanın yaklaşık üçte biri kayboluyor ya da israf ediliyor."
      },
      {
        "id": 2,
        "prompt": "According to the text, where does much of the waste happen in wealthier countries?",
        "options": [
          {
            "key": "A",
            "text": "In people's homes."
          },
          {
            "key": "B",
            "text": "During harvest."
          },
          {
            "key": "C",
            "text": "During transport."
          },
          {
            "key": "D",
            "text": "In landfills."
          }
        ],
        "answer": "A",
        "explanation": "'In wealthier countries, however, a considerable part of the waste happens at home.' Varlıklı ülkelerde israfın önemli bir kısmı evlerde, yani tüketici aşamasında oluşur."
      },
      {
        "id": 3,
        "prompt": "What is the difference between 'best before' and 'use by' dates?",
        "options": [
          {
            "key": "A",
            "text": "Both mean the food is dangerous after the date."
          },
          {
            "key": "B",
            "text": "'Use by' is about taste; 'best before' is about safety."
          },
          {
            "key": "C",
            "text": "They mean exactly the same thing."
          },
          {
            "key": "D",
            "text": "'Best before' is about quality; 'use by' is about safety."
          }
        ],
        "answer": "D",
        "explanation": "Metne göre 'best before' kaliteyle, 'use by' güvenlikle ilgilidir. Türkiye'deki TETT (tavsiye edilen tüketim tarihi) ve STT (son tüketim tarihi) ayrımına benzer."
      },
      {
        "id": 4,
        "prompt": "Why does food rotting in landfills harm the environment?",
        "options": [
          {
            "key": "A",
            "text": "It uses up too much water."
          },
          {
            "key": "B",
            "text": "It releases methane, a powerful greenhouse gas."
          },
          {
            "key": "C",
            "text": "It makes the land too cold."
          },
          {
            "key": "D",
            "text": "It attracts too many customers."
          }
        ],
        "answer": "B",
        "explanation": "'when food rots in landfills, it releases methane, a powerful greenhouse gas.' Çöp sahalarında çürüyen yiyecekler güçlü bir sera gazı olan metan salar."
      },
      {
        "id": 5,
        "prompt": "What is the writer's view of the solutions?",
        "options": [
          {
            "key": "A",
            "text": "Only governments can solve the problem."
          },
          {
            "key": "B",
            "text": "Individual actions are useless."
          },
          {
            "key": "C",
            "text": "Small steps together can make a significant difference."
          },
          {
            "key": "D",
            "text": "The problem cannot be solved."
          }
        ],
        "answer": "C",
        "explanation": "Son cümle: adımlar tek başına çarpıcı değil ama birlikte kaynaklar üzerindeki baskıyı önemli ölçüde azaltabilir."
      }
    ]
  },
  {
    "id": "b2-gig-economy",
    "level": "B2",
    "shortTitle": "B2 • Platform Ekonomisi",
    "levelBadge": "B2 • Yetkin (Upper-Intermediate)",
    "title": "Flexible Work or Insecure Work? The Gig Economy",
    "text": "Delivering food, driving passengers or designing logos for clients on the other side of the world: millions of people now earn money through short-term jobs arranged by digital platforms. This way of working, often called the gig economy, has grown rapidly since smartphones became widespread. Its supporters point to the flexibility it offers. Workers can choose when to log in, combine several sources of income or fit work around their studies or family responsibilities. For people who struggle to find traditional jobs, platforms can provide a first step into the labour market. Critics, however, argue that this flexibility often comes at a high price. Because gig workers are usually classified as independent contractors rather than employees, they may not receive sick pay, paid holidays or pension contributions. Their income can vary sharply from week to week, and the algorithms that assign tasks and set prices are rarely transparent. Some workers report feeling pressured to accept every job in order to keep their ratings high. In recent years, courts and governments in several countries have begun to examine whether certain platform workers should be treated as employees. The debate is far from settled, partly because gig work covers very different situations: for a student earning extra money at weekends, it may be ideal; for someone who depends on it to pay the rent, it can be precarious.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is the gig economy, according to the text?",
        "options": [
          {
            "key": "A",
            "text": "Short-term work arranged through digital platforms."
          },
          {
            "key": "B",
            "text": "Permanent jobs in large companies."
          },
          {
            "key": "C",
            "text": "Music performances in small venues."
          },
          {
            "key": "D",
            "text": "Government jobs for students."
          }
        ],
        "answer": "A",
        "explanation": "Metin platform ekonomisini dijital platformlar üzerinden ayarlanan kısa süreli işler olarak tanımlıyor."
      },
      {
        "id": 2,
        "prompt": "Which advantage do supporters mention?",
        "options": [
          {
            "key": "A",
            "text": "Workers always receive pensions."
          },
          {
            "key": "B",
            "text": "Incomes are stable every week."
          },
          {
            "key": "C",
            "text": "Workers can decide when to work."
          },
          {
            "key": "D",
            "text": "Algorithms are fully transparent."
          }
        ],
        "answer": "C",
        "explanation": "Destekçiler esnekliği öne çıkarıyor: çalışanlar ne zaman çalışacaklarını kendileri seçebiliyor."
      },
      {
        "id": 3,
        "prompt": "Why might gig workers not receive sick pay?",
        "options": [
          {
            "key": "A",
            "text": "They work fewer hours than students."
          },
          {
            "key": "B",
            "text": "They live in different countries."
          },
          {
            "key": "C",
            "text": "Platforms do not use algorithms."
          },
          {
            "key": "D",
            "text": "They are usually classified as independent contractors."
          }
        ],
        "answer": "D",
        "explanation": "Çalışan değil bağımsız yüklenici sayıldıkları için hastalık ödeneği, ücretli izin ya da emeklilik katkısı alamayabiliyorlar."
      },
      {
        "id": 4,
        "prompt": "Why do some workers feel pressured to accept every job?",
        "options": [
          {
            "key": "A",
            "text": "Because courts require it."
          },
          {
            "key": "B",
            "text": "To keep their ratings high."
          },
          {
            "key": "C",
            "text": "To receive paid holidays."
          },
          {
            "key": "D",
            "text": "Because their contracts are permanent."
          }
        ],
        "answer": "B",
        "explanation": "'Some workers report feeling pressured to accept every job in order to keep their ratings high.' Bazı çalışanlar puanlarını yüksek tutmak için her işi kabul etmek zorunda hissettiklerini söylüyor."
      },
      {
        "id": 5,
        "prompt": "What does the final sentence suggest?",
        "options": [
          {
            "key": "A",
            "text": "Gig work is ideal for everyone."
          },
          {
            "key": "B",
            "text": "Whether gig work is good depends on the worker's situation."
          },
          {
            "key": "C",
            "text": "Gig work should be banned."
          },
          {
            "key": "D",
            "text": "Students should not do gig work."
          }
        ],
        "answer": "B",
        "explanation": "Son cümle: hafta sonu ek gelir arayan öğrenci için ideal olabilir, kirasını bu işe bağlayan biri için ise güvencesiz olabilir."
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
  },
  {
    "id": "c1-replication-crisis",
    "level": "C1",
    "shortTitle": "C1 • Tekrarlanabilirlik Krizi",
    "levelBadge": "C1 • İleri Düzey (Advanced Academic)",
    "title": "Science and the Replication Crisis",
    "text": "Replication, the repetition of a study to see whether its results hold, is often described as a cornerstone of the scientific method. It was therefore unsettling when, in 2015, a large collaboration of researchers attempted to reproduce one hundred studies published in leading psychology journals and found that considerably fewer than half yielded statistically significant results the second time. Similar concerns have since been raised in fields ranging from economics to biomedical research, giving rise to what is now widely called the replication crisis. The causes are less a matter of fraud than of incentives. Journals have traditionally favoured novel, positive findings, so studies that find nothing are less likely to be published, a tendency known as publication bias. Researchers under pressure to publish may, often unconsciously, analyse their data in several ways until a significant result emerges, which raises the risk of false positives. Small samples add a separate problem: they reduce statistical power, so the significant results they do produce are less reliable. Crucially, a failed replication does not prove that the original finding was false; it may reflect differences in participants or methods. Nevertheless, the scale of the problem has prompted reforms. Many researchers now pre-register their hypotheses and analysis plans before collecting data, some journals agree to publish studies on the basis of their design rather than their results, and sharing data openly has become increasingly common. Paradoxically, the crisis may ultimately strengthen science, since it reflects the self-correcting scrutiny that distinguishes science from other ways of knowing.",
    "questions": [
      {
        "id": 1,
        "prompt": "What did the 2015 collaboration find?",
        "options": [
          {
            "key": "A",
            "text": "Almost all of the studies were successfully repeated."
          },
          {
            "key": "B",
            "text": "Most of the original studies were fraudulent."
          },
          {
            "key": "C",
            "text": "Considerably fewer than half of the studies produced significant results again."
          },
          {
            "key": "D",
            "text": "Psychology journals refused to take part."
          }
        ],
        "answer": "C",
        "explanation": "Yeniden yapılan yüz çalışmanın yarısından epey azı ikinci denemede istatistiksel olarak anlamlı sonuç verdi."
      },
      {
        "id": 2,
        "prompt": "According to the writer, what mainly causes the replication crisis?",
        "options": [
          {
            "key": "A",
            "text": "The incentives within research and publishing."
          },
          {
            "key": "B",
            "text": "Widespread fraud by researchers."
          },
          {
            "key": "C",
            "text": "A lack of interest in psychology."
          },
          {
            "key": "D",
            "text": "The high cost of laboratory equipment."
          }
        ],
        "answer": "A",
        "explanation": "'The causes are less a matter of fraud than of incentives.' Metne göre sorunun asıl kaynağı sahtekârlık değil, araştırma ve yayın sistemindeki teşviklerdir."
      },
      {
        "id": 3,
        "prompt": "What is 'publication bias'?",
        "options": [
          {
            "key": "A",
            "text": "Journals preferring famous authors."
          },
          {
            "key": "B",
            "text": "Researchers sharing their data openly."
          },
          {
            "key": "C",
            "text": "The habit of repeating every study twice."
          },
          {
            "key": "D",
            "text": "The tendency for studies that find nothing to remain unpublished."
          }
        ],
        "answer": "D",
        "explanation": "Dergiler yeni ve olumlu bulguları tercih ettiğinden sonuç bulamayan çalışmaların yayımlanma olasılığı düşüktür."
      },
      {
        "id": 4,
        "prompt": "What point does the writer make about a failed replication?",
        "options": [
          {
            "key": "A",
            "text": "It does not necessarily mean the original finding was wrong."
          },
          {
            "key": "B",
            "text": "It always proves the original study was false."
          },
          {
            "key": "C",
            "text": "It shows that the first researchers cheated."
          },
          {
            "key": "D",
            "text": "It means the topic should no longer be studied."
          }
        ],
        "answer": "A",
        "explanation": "'a failed replication does not prove that the original finding was false; it may reflect differences in participants or methods.' Başarısız bir tekrar, ilk bulgunun yanlış olduğunu kanıtlamaz; fark katılımcılardan ya da yöntemlerden kaynaklanabilir."
      },
      {
        "id": 5,
        "prompt": "Why does the writer describe the outcome as a paradox?",
        "options": [
          {
            "key": "A",
            "text": "Reforms have made the crisis worse."
          },
          {
            "key": "B",
            "text": "Science cannot correct its own errors."
          },
          {
            "key": "C",
            "text": "A crisis that exposes weaknesses may end up making science stronger."
          },
          {
            "key": "D",
            "text": "Journals have banned pre-registration."
          }
        ],
        "answer": "C",
        "explanation": "Kriz bilimin zayıflıklarını ortaya çıkarsa da onu diğer bilme yollarından ayıran öz-düzeltme sürecini yansıttığı için sonunda bilimi güçlendirebilir."
      }
    ]
  },
  {
    "id": "c1-gut-microbiome",
    "level": "C1",
    "shortTitle": "C1 • Bağırsak Mikrobiyotası",
    "levelBadge": "C1 • İleri Düzey (Advanced Academic)",
    "title": "The Microbial Self",
    "text": "For much of the twentieth century, bacteria were regarded chiefly as agents of disease. It is now clear, however, that the human gut is home to trillions of microorganisms, collectively known as the gut microbiota, which play an active role in our health. A frequently repeated claim that microbial cells outnumber human cells by ten to one has been revised; a more recent estimate puts the ratio closer to one to one. Even so, the microbiota's influence is considerable. Gut bacteria break down dietary fibre that our own enzymes cannot digest, producing short-chain fatty acids that nourish the cells lining the colon. They contribute to the synthesis of certain vitamins, help train the immune system and, by occupying available niches, make it harder for harmful species to establish themselves. The consequences of disrupting this community are well illustrated by Clostridioides difficile infection, which typically follows antibiotic treatment that has depleted the normal microbiota. Remarkably, recurrent cases can often be cured by transplanting stool from a healthy donor, restoring a functioning microbial community. Beyond such cases, enthusiasm should be tempered. Differences in the microbiota have been linked to conditions ranging from obesity to depression, but many of these findings are correlational or derived from animal studies, and it is often unclear whether altered microbes are a cause or a consequence of disease. Similarly, evidence for the benefits of commercial probiotics varies greatly between products and conditions. The microbiota is undoubtedly important; precisely how to harness it remains an open question.",
    "questions": [
      {
        "id": 1,
        "prompt": "What does the text say about the 'ten to one' claim?",
        "options": [
          {
            "key": "A",
            "text": "It has been confirmed by recent research."
          },
          {
            "key": "B",
            "text": "It refers to the number of harmful bacteria."
          },
          {
            "key": "C",
            "text": "It was never widely repeated."
          },
          {
            "key": "D",
            "text": "It has been revised to a ratio closer to one to one."
          }
        ],
        "answer": "D",
        "explanation": "Metin on'a bir iddiasının düzeltildiğini, yeni tahminin bire bire daha yakın olduğunu söylüyor."
      },
      {
        "id": 2,
        "prompt": "Which function of gut bacteria is NOT mentioned?",
        "options": [
          {
            "key": "A",
            "text": "Breaking down dietary fibre."
          },
          {
            "key": "B",
            "text": "Producing insulin."
          },
          {
            "key": "C",
            "text": "Helping to train the immune system."
          },
          {
            "key": "D",
            "text": "Contributing to vitamin synthesis."
          }
        ],
        "answer": "B",
        "explanation": "Metin lifin parçalanmasını, bazı vitaminlerin sentezine katkıyı, bağışıklık sisteminin eğitimini ve zararlı türlerin yerleşmesini zorlaştırmayı sayıyor; insülin üretiminden söz etmiyor."
      },
      {
        "id": 3,
        "prompt": "Why is Clostridioides difficile infection mentioned?",
        "options": [
          {
            "key": "A",
            "text": "To prove that all bacteria are harmful."
          },
          {
            "key": "B",
            "text": "To argue that antibiotics should never be used."
          },
          {
            "key": "C",
            "text": "To show that probiotics always work."
          },
          {
            "key": "D",
            "text": "To show what can happen when the normal microbiota is disrupted."
          }
        ],
        "answer": "D",
        "explanation": "Normal mikrobiyotayı azaltan antibiyotik tedavisinin ardından gelişen bu enfeksiyon, bu topluluğun bozulmasının sonuçlarını örnekliyor."
      },
      {
        "id": 4,
        "prompt": "Why does the writer say that 'enthusiasm should be tempered'?",
        "options": [
          {
            "key": "A",
            "text": "Stool transplants have been shown to be dangerous."
          },
          {
            "key": "B",
            "text": "The microbiota has no effect on health."
          },
          {
            "key": "C",
            "text": "Many links between microbes and disease are correlational or based on animal studies."
          },
          {
            "key": "D",
            "text": "Bacteria cannot be studied in humans."
          }
        ],
        "answer": "C",
        "explanation": "Birçok bulgu korelasyona ya da hayvan çalışmalarına dayanıyor; değişen mikropların hastalığın nedeni mi sonucu mu olduğu çoğu zaman belirsiz."
      },
      {
        "id": 5,
        "prompt": "What is the writer's overall position?",
        "options": [
          {
            "key": "A",
            "text": "Commercial probiotics are the solution to most diseases."
          },
          {
            "key": "B",
            "text": "The microbiota matters, but how to use it therapeutically is still unclear."
          },
          {
            "key": "C",
            "text": "The microbiota is less important than once thought."
          },
          {
            "key": "D",
            "text": "Research on the microbiota should stop."
          }
        ],
        "answer": "B",
        "explanation": "Son cümle: mikrobiyota kuşkusuz önemli; ondan tam olarak nasıl yararlanılacağı ise hâlâ açık bir soru."
      }
    ]
  },
  {
    "id": "c1-linguistic-relativity",
    "level": "C1",
    "shortTitle": "C1 • Dil ve Düşünce",
    "levelBadge": "C1 • İleri Düzey (Advanced Academic)",
    "title": "Does Language Shape Thought?",
    "text": "Do speakers of different languages think differently? The idea that language shapes thought is often associated with the linguist Benjamin Lee Whorf, who argued in the first half of the twentieth century that the categories of one's native language determine how one perceives the world. In its strong form, this hypothesis has been largely abandoned: people can clearly think about concepts for which their language has no single word, and translation, however imperfect, is possible. Yet a weaker version, which holds that language can influence certain habits of thought, has gained considerable experimental support. One frequently cited study exploited the fact that Russian, unlike English, has separate basic terms for lighter and darker blue. Russian speakers were faster at distinguishing two shades when they fell on opposite sides of this linguistic boundary, but the advantage disappeared when participants were simultaneously given a verbal task, suggesting that language was actively involved in the judgement. Similarly, speakers of some Aboriginal Australian languages, which describe location using cardinal directions rather than words like 'left' and 'right', show a remarkable ability to stay oriented. Turkish offers another intriguing case, since its past-tense forms, such as -dı and -mış, can signal whether a speaker witnessed an event directly or learned about it indirectly; whether this affects how people remember the sources of information is still debated. Taken together, such findings suggest that language does not imprison thought, but it may well guide attention.",
    "questions": [
      {
        "id": 1,
        "prompt": "What is the 'strong form' of the hypothesis?",
        "options": [
          {
            "key": "A",
            "text": "The idea that one's native language determines how one perceives the world."
          },
          {
            "key": "B",
            "text": "The idea that all languages share the same words."
          },
          {
            "key": "C",
            "text": "The idea that translation is always perfect."
          },
          {
            "key": "D",
            "text": "The idea that language has no effect on thought."
          }
        ],
        "answer": "A",
        "explanation": "Whorf'un güçlü biçimdeki görüşü: ana dilin kategorileri dünyayı nasıl algıladığımızı belirler."
      },
      {
        "id": 2,
        "prompt": "Why has the strong form been largely abandoned?",
        "options": [
          {
            "key": "A",
            "text": "Whorf withdrew the idea himself."
          },
          {
            "key": "B",
            "text": "People can think about concepts for which their language has no single word."
          },
          {
            "key": "C",
            "text": "Russian speakers cannot see the colour blue."
          },
          {
            "key": "D",
            "text": "No experiments have ever been carried out."
          }
        ],
        "answer": "B",
        "explanation": "İnsanlar dillerinde tek bir kelimesi olmayan kavramları da düşünebiliyor ve çeviri, kusurlu da olsa, mümkün."
      },
      {
        "id": 3,
        "prompt": "What did the verbal task in the Russian study suggest?",
        "options": [
          {
            "key": "A",
            "text": "Russian speakers were better at all tasks."
          },
          {
            "key": "B",
            "text": "English speakers could not distinguish shades of blue."
          },
          {
            "key": "C",
            "text": "Language was actively involved in the colour judgement."
          },
          {
            "key": "D",
            "text": "Colour perception does not depend on the eyes."
          }
        ],
        "answer": "C",
        "explanation": "Aynı anda sözel bir görev verilince avantaj kayboldu; bu da dilin renk yargısına aktif olarak katıldığını düşündürüyor."
      },
      {
        "id": 4,
        "prompt": "What does the text say about Turkish?",
        "options": [
          {
            "key": "A",
            "text": "It has separate basic words for lighter and darker blue."
          },
          {
            "key": "B",
            "text": "It describes locations using only cardinal directions."
          },
          {
            "key": "C",
            "text": "Its speakers have been shown to have better memories."
          },
          {
            "key": "D",
            "text": "Its past-tense forms can signal how a speaker learned about an event, and the effect of this on memory is debated."
          }
        ],
        "answer": "D",
        "explanation": "Türkçede -dı ve -mış biçimleri konuşanın olayı doğrudan mı gördüğünü yoksa dolaylı yoldan mı öğrendiğini gösterebilir; bunun bilginin kaynağını hatırlamayı etkileyip etkilemediği ise tartışmalı."
      },
      {
        "id": 5,
        "prompt": "Which statement best summarises the writer's conclusion?",
        "options": [
          {
            "key": "A",
            "text": "Language does not trap thought but may direct attention."
          },
          {
            "key": "B",
            "text": "Language completely determines what we can think."
          },
          {
            "key": "C",
            "text": "Language and thought are unrelated."
          },
          {
            "key": "D",
            "text": "Only Aboriginal languages influence thought."
          }
        ],
        "answer": "A",
        "explanation": "Son cümle: dil düşünceyi hapsetmiyor ama dikkati yönlendirebilir."
      }
    ]
  },
  {
    "id": "c1-loss-aversion",
    "level": "C1",
    "shortTitle": "C1 • Kayıptan Kaçınma",
    "levelBadge": "C1 • İleri Düzey (Advanced Academic)",
    "title": "Why Losses Loom Larger than Gains",
    "text": "Imagine being offered a bet on a coin toss: if it lands heads, you win 150 lira; if tails, you lose 100. Although the expected value is positive, many people refuse. This reluctance illustrates loss aversion, the tendency for losses to weigh more heavily in our minds than gains of equal size. The concept is central to prospect theory, developed by the psychologists Daniel Kahneman and Amos Tversky, which challenged the traditional economic assumption that people evaluate outcomes in purely rational terms. Their work suggested that we judge outcomes relative to a reference point, typically our current situation, rather than in terms of total wealth, and that a loss is felt roughly twice as intensely as a comparable gain. Loss aversion has been invoked to explain a wide range of behaviour. The so-called endowment effect, whereby people demand more to give up an object than they would pay to acquire it, is one example; investors' reluctance to sell shares that have fallen in value is another. Marketers and policymakers have also exploited the idea, for instance by framing a choice as avoiding a penalty rather than earning a reward. Nevertheless, some researchers have recently argued that the effect is less universal than textbooks imply, pointing to studies in which small or routine losses produce no such asymmetry. The debate does not undermine the broader insight that human judgement departs systematically from economic models; rather, it reminds us that even influential findings require careful qualification.",
    "questions": [
      {
        "id": 1,
        "prompt": "Why do many people refuse the coin-toss bet?",
        "options": [
          {
            "key": "A",
            "text": "The expected value of the bet is negative."
          },
          {
            "key": "B",
            "text": "They do not understand how coins work."
          },
          {
            "key": "C",
            "text": "The possible loss feels more important than the larger possible gain."
          },
          {
            "key": "D",
            "text": "The prize is too small to be interesting."
          }
        ],
        "answer": "C",
        "explanation": "Beklenen değer olumlu olsa da kayıp, aynı büyüklükteki kazançtan daha ağır hissedildiği için birçok kişi bahsi reddediyor."
      },
      {
        "id": 2,
        "prompt": "Which traditional assumption did prospect theory challenge?",
        "options": [
          {
            "key": "A",
            "text": "That losses always feel smaller than gains."
          },
          {
            "key": "B",
            "text": "That people never take risks."
          },
          {
            "key": "C",
            "text": "That money is the only thing people value."
          },
          {
            "key": "D",
            "text": "That people evaluate outcomes in purely rational terms."
          }
        ],
        "answer": "D",
        "explanation": "Kahneman ve Tversky'nin kuramı, insanların sonuçları tamamen rasyonel biçimde değerlendirdiği varsayımını sorguladı."
      },
      {
        "id": 3,
        "prompt": "According to prospect theory, how do people judge outcomes?",
        "options": [
          {
            "key": "A",
            "text": "In terms of their total wealth."
          },
          {
            "key": "B",
            "text": "Relative to a reference point such as their current situation."
          },
          {
            "key": "C",
            "text": "By comparing themselves with famous investors."
          },
          {
            "key": "D",
            "text": "Only according to the size of the gain."
          }
        ],
        "answer": "B",
        "explanation": "'we judge outcomes relative to a reference point, typically our current situation, rather than in terms of total wealth.' İnsanlar sonuçları toplam servetlerine göre değil, genellikle mevcut durumları olan bir referans noktasına göre değerlendirir."
      },
      {
        "id": 4,
        "prompt": "What is the endowment effect?",
        "options": [
          {
            "key": "A",
            "text": "Demanding more to give up an object than one would pay to buy it."
          },
          {
            "key": "B",
            "text": "Selling shares as soon as they fall in value."
          },
          {
            "key": "C",
            "text": "Preferring rewards to penalties."
          },
          {
            "key": "D",
            "text": "Refusing every bet on a coin toss."
          }
        ],
        "answer": "A",
        "explanation": "İnsanların bir nesneden vazgeçmek için, onu edinmek için ödeyecekleri miktardan fazlasını istemesi."
      },
      {
        "id": 5,
        "prompt": "What is the writer's view of the recent debate?",
        "options": [
          {
            "key": "A",
            "text": "It qualifies the finding without rejecting the broader insight."
          },
          {
            "key": "B",
            "text": "It proves that prospect theory was wrong."
          },
          {
            "key": "C",
            "text": "It shows that loss aversion explains all behaviour."
          },
          {
            "key": "D",
            "text": "It is irrelevant to economics."
          }
        ],
        "answer": "A",
        "explanation": "Tartışma, insan yargısının ekonomik modellerden sistematik olarak saptığı fikrini çürütmüyor; etkili bulguların da dikkatle sınırlandırılması gerektiğini hatırlatıyor."
      }
    ]
  }
];
