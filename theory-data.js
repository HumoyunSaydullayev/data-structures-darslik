const DSA_THEORY = {
  "singly": {
    "title": {
      "uz": "Bir bog'lamli ro'yxat (Singly Linked List)"
    },
    "concept": {
      "uz": "Bir bog'lamli ro'yxat — har bir elementi (tugun/node) o'zida qiymat (data) va keyingi elementga ko'rsatkichni (next pointer) saqlaydigan chiziqli dinamik ma'lumotlar tuzilmasidir. Massivdan farqli o'laroq, elementlar xotirada ketma-ket joylashishi shart emas; har bir tugun dinamik xotiradan (Heap) alohida ajratiladi."
    },
    "applications": {
      "uz": "1. Xotira hajmi oldindan noma'lum bo'lgan dinamik ro'yxatlarni yaratishda.\n2. Boshqa ma'lumotlar tuzilmalari (Stek, Navbat, Xesh-jadvallarda zanjirlash) asosiy bazasi sifatida.\n3. Xotiraning ketma-ket (uzluksiz) bo'lmagan bo'sh kataklaridan maksimal darajada unumli foydalanishda."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(n)",
      "timeWorst": "O(n)",
      "space": "O(n)",
      "notes": {
        "uz": "Ro'yxat boshiga element qo'shish va olish O(1) o'zgarmas vaqt oladi. Oxiriga qo'shish yoki ixtiyoriy elementni qidirish butun ro'yxat bo'ylab siljishni talab qilgani uchun O(n) vaqt oladi."
      }
    },
    "steps": {
      "uz": [
        "Yangi element uchun dinamik xotiradan `Node` ajratiladi va unga qiymat yoziladi.",
        "Boshiga qo'shishda: `newNode->next = head; head = newNode;` amali bajariladi.",
        "Oxiriga qo'shishda: `head`dan boshlab `curr->next == nullptr` bo'lguncha siljib, so'nggi ko'rsatkich yangi tugunga ulanadi.",
        "O'chirishda: topilgan tugunning ko'rsatkichi chetlab o'tiladi va `delete` bilan xotira tozalanadi."
      ]
    },
    "pros": {
      "uz": [
        "O'lchami cheklanmagan, dinamik kengayadi",
        "Boshiga element qo'shish O(1) chaqmoqdek tez",
        "Xotirani oldindan behuda zaxiralamaydi"
      ]
    },
    "cons": {
      "uz": [
        "Indeks orqali to'g'ridan-to'g'ri kirish (random access) yo'q",
        "Har bir tugun uchun ko'rsatkich xotirasi (pointer overhead) talab qilinadi",
        "Faqat bir tomonga (oldinga) harakatlanish mumkin"
      ]
    }
  },
  "doubly": {
    "title": {
      "uz": "Ikki bog'lamli ro'yxat (Doubly Linked List)"
    },
    "concept": {
      "uz": "Ikki bog'lamli ro'yxat — har bir tuguni o'z qiymatidan tashqari ikkita ko'rsatkich saqlaydigan tuzilma: keyingi tugunga (`next`) va oldingi tugunga (`prev`). Bu ro'yxat bo'ylab ham oldinga, ham orqaga erkin harakatlanish (bidirectional traversal) imkonini beradi."
    },
    "applications": {
      "uz": "1. Veb-brauzerlar tarixi (\"Oldinga\" va \"Orqaga\" tugmalari boshqaruvi).\n2. Musiqa va media pleyerlarda treklar ro'yxati (oldingi/keyingi qo'shiq).\n3. Matn muharrirlari (kursor boshqaruvi va tahrirlash buferi).\n4. LRU Cache (Eng kam ishlatilgan kesh) algoritmlarida O(1) da tugunlarni ko'chirish."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(n)",
      "timeWorst": "O(n)",
      "space": "O(n)",
      "notes": {
        "uz": "Boshiga va oxiriga qo'shish/o'chirish O(1) vaqt oladi. Berilgan ko'rsatkichli tugunni o'chirish ham O(1), chunki oldingi tugun ko'rsatkichi allaqachon mavjud."
      }
    },
    "steps": {
      "uz": [
        "Yangi `DlistNode` yaratilib `data`, `prev`, `next` initsializatsiya qilinadi.",
        "Boshiga qo'shishda: `newNode->next = head; head->prev = newNode; head = newNode;`.",
        "O'rtaga qo'shishda: to'rtta ko'rsatkich yangilanadi (`newNode->next`, `newNode->prev`, `curr->next`, `curr->next->prev`).",
        "O'chirishda: qo'shni tugunlar to'g'ridan-to'g'ri bir-biriga bog'lanadi va xotira ozod etiladi."
      ]
    },
    "pros": {
      "uz": [
        "Ikkala yo'nalishda (oldinga va orqaga) o'tish imkoniyati",
        "Tugun o'chirish tezroq (oldingi tugunni qidirish shart emas)",
        "Oxiridan boshlab qidirish mumkin"
      ]
    },
    "cons": {
      "uz": [
        "Har bir tugun 2 ta ko'rsatkich saqlagani uchun ko'proq xotira sarflaydi",
        "Ko'rsatkichlarni yangilash algoritmi ko'proq e'tibor talab qiladi"
      ]
    }
  },
  "static_stack": {
    "title": {
      "uz": "Statik massiv asosidagi stek (Static Array Stack)"
    },
    "concept": {
      "uz": "Stek — LIFO (Last-In, First-Out: \"Oxirgi kirgan — birinchi chiqadi\") tamoyiliga asoslangan cheklangan kirishli chiziqli to'plamdir. Statik massiv asosidagi stekda xotira kompilyatsiya vaqtida qat'iy o'lchamda ajratiladi va barcha amallar `top` indeksi orqali bajariladi."
    },
    "applications": {
      "uz": "1. Mikrokontrollerlar va cheklangan xotirali mikrotizimlar (Embedded C).\n2. Stek chuqurligi aniq va qat'iy chegaralangan real vaqt tizimlari (RTOS).\n3. Algoritmik ifodalarni baholash va tekshirish (qavslar balansi)."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(1)",
      "space": "O(CAPACITY)",
      "notes": {
        "uz": "Barcha asosiy amallar (Push, Pop, Peek, IsEmpty, IsFull) doimiy O(1) o'zgarmas vaqt oladi. Xotira oldindan zaxiralangan."
      }
    },
    "steps": {
      "uz": [
        "Boshlang'ich holatda `top = -1` belgilanadi.",
        "Push(x): `top == MAX - 1` ekanligi tekshiriladi; agar to'lmagan bo'lsa `top++` va `arr[top] = x`.",
        "Pop(): `top == -1` (bo'shlik) tekshiriladi; agar element bo'lsa `val = arr[top]` olinadi va `top--`.",
        "Peek(): eng yuqoridagi `arr[top]` qiymati o'chirmasdan qaytariladi."
      ]
    },
    "pros": {
      "uz": [
        "Barcha amallar kafolatlangan O(1) tezlikda",
        "Dinamik xotira ajratish (overhead) yo'q",
        "Xotira fragmentatsiyasi sodir bo'lmaydi"
      ]
    },
    "cons": {
      "uz": [
        "Sig'imi qat'iy cheklangan (Stack Overflow xavfi)",
        "Bo'sh qolgan kataklar uchun xotira behuda band bo'ladi"
      ]
    }
  },
  "dynamic_stack": {
    "title": {
      "uz": "Dinamik massiv asosidagi stek (Dynamic Array Stack)"
    },
    "concept": {
      "uz": "Dinamik massiv asosidagi stek — xotirani heapda saqlovchi va massiv to'lib qolganda o'z sig'imini avtomatik 2 barobarga kengaytiruvchi (double capacity) moslashuvchan LIFO tuzilmasi. C++ dagi `std::vector` aynan shu tamoyilda ishlaydi."
    },
    "applications": {
      "uz": "1. Dasturiy ta'minotlarda \"Undo/Redo\" (Bekor qilish/Qaytarish) jurnallari.\n2. Dasturiy ta'minot kompilyatorlarida sintaksis tahlili va qavslar mosligi.\n3. Arifmetik ifodalarni hisoblash (Shunting-yard algoritmi)."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(n)",
      "space": "O(n)",
      "notes": {
        "uz": "Push amali o'rtacha (amortizatsiyalangan) O(1) vaqt oladi. Faqat sig'im to'lib 2 barobar oshirish va elementlarni ko'chirish paytida bir martalik O(n) vaqt talab etiladi."
      }
    },
    "steps": {
      "uz": [
        "Boshlang'ich `capacity = 1` yoki kichik son bilan massiv yaratiladi.",
        "Push paytida agar `top == capacity - 1` bo'lsa, `capacity * 2` o'lchamli yangi massiv ajratiladi.",
        "Eski elementlar yangi massivga ko'chiriladi va eski xotira tozalanadi (`delete[]`).",
        "Yangi element joylashtiriladi va `top++` qilinadi."
      ]
    },
    "pros": {
      "uz": [
        "Elementlar soni oldindan cheklanmagan",
        "Kesh xotira (CPU cache) bilan a'lo darajada moslashadi",
        "Amortizatsiyalangan O(1) yuqori tezlik"
      ]
    },
    "cons": {
      "uz": [
        "Xotirani 2 barobar oshirish paytida bir martalik kechikish O(n)",
        "Hajmi oshganda xotiraning ma'lum qismi zaxirada qoladi"
      ]
    }
  },
  "linked_stack": {
    "title": {
      "uz": "Ro'yxat asosidagi stek (Linked List Stack)"
    },
    "concept": {
      "uz": "Ro'yxat asosidagi stek — bir bog'lamli ro'yxat tugunlari orqali qurilgan LIFO tuzilmasi. Har bir yangi element ro'yxat boshiga qo'shiladi (`top`), olish amali ham aynan birinchi tugundan bajariladi. Hech qanday massiv o'lchamini qayta o'zgartirish talab etilmaydi."
    },
    "applications": {
      "uz": "1. Operatsion tizimlarda xotira bloklari fragmentatsiyalashgan sharoitlarda chaqiruvlar steki.\n2. Rekursiv algoritmlarni cheksiz xotira imkoniyati bilan iterativ modellashtirish.\n3. Har bir amali qat'iy kechikishsiz (zero-latency spike) bo'lishi talab etiladigan tizimlar."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(1)",
      "space": "O(n)",
      "notes": {
        "uz": "Har bitta Push va Pop amali har doim qat'iy O(1) vaqt oladi, hech qanday massiv kengayishi yoki ko'chirishlar bo'lmaydi."
      }
    },
    "steps": {
      "uz": [
        "Push(x): Yangi tugun yaratiladi: `Node *newNode = new Node{x, top}; top = newNode;`.",
        "Pop(): `Node *temp = top; val = temp->data; top = top->next; delete temp;`.",
        "Peek(): `top->data` tekshiriladi.",
        "Tozalash: ro'yxat to'liq bo'shaguncha ketma-ket `Pop` qilinadi."
      ]
    },
    "pros": {
      "uz": [
        "Har bir Push amali aniq O(1) (kechikishlarsiz)",
        "Faqat mavjud elementlar sonicha xotira ajratiladi",
        "Oldindan sig'im belgilash talab etilmaydi"
      ]
    },
    "cons": {
      "uz": [
        "Har bir tugun uchun qo'shimcha ko'rsatkich xotirasi sarflanadi",
        "Kesh lokalligi massivga nisbatan pastroq"
      ]
    }
  },
  "static_queue": {
    "title": {
      "uz": "Statik siklik navbat (Static Circular Queue)"
    },
    "concept": {
      "uz": "Statik siklik navbat — FIFO (First-In, First-Out: \"Birinchi kirgan — birinchi chiqadi\") tamoyilida ishlovchi, massiv oxiriga yetganda indeksni modul arifmetikasi (`(rear + 1) % size`) orqali yana 0-o'ringa aylantiruvchi halqasimon buferdir. Bu oddiy massivli navbatdagi elementlarni surish muammosini to'liq yo'qotadi."
    },
    "applications": {
      "uz": "1. Printerga yuborilgan hujjatlar navbati (Print Spooler).\n2. CPU jarayonlarini rejalashtirish (Round Robin algoritmi).\n3. Tarmoq routerlarida paketlar buferi va audio/video oqimini buferlash."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(1)",
      "space": "O(CAPACITY)",
      "notes": {
        "uz": "Enqueue (qo'shish) va Dequeue (olish) amallari qat'iy O(1) o'zgarmas vaqtda bajariladi."
      }
    },
    "steps": {
      "uz": [
        "Boshlang'ich holatda `front = 0`, `rear = -1`, `count = 0`.",
        "Enqueue(x): `count == capacity` (Queue Overflow) tekshiriladi; `rear = (rear + 1) % capacity; arr[rear] = x; count++;`.",
        "Dequeue(): `count == 0` (Queue Underflow) tekshiriladi; `val = arr[front]; front = (front + 1) % capacity; count--;`.",
        "Front(): `arr[front]` o'chirmasdan ko'riladi."
      ]
    },
    "pros": {
      "uz": [
        "Doimiy O(1) yuqori tezlik",
        "Xotirani surish (shifting) talab qilinmaydi",
        "Qat'iy xotira sarfi"
      ]
    },
    "cons": {
      "uz": [
        "Hajmi cheklangan (Queue Overflow xavfi)",
        "Massiv sig'imi oldindan belgilanishi shart"
      ]
    }
  },
  "dynamic_queue": {
    "title": {
      "uz": "Dinamik siklik navbat (Dynamic Circular Queue)"
    },
    "concept": {
      "uz": "Dinamik siklik navbat — siklik bufer tamoyilida ishlaydi, ammo massiv to'lgan paytda sig'imini 2 barobar oshirib, elementlarni yangi massivga tartib bilan qayta ko'chiradi. Bu sig'im cheklovini yo'qotadi."
    },
    "applications": {
      "uz": "1. Serverlarda kiruvchi HTTP so'rovlar navbati.\n2. Xabarlar brokerlari (RabbitMQ, Kafka) buferlari.\n3. Asinxron JavaScript Event Loop hodisalar navbati."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(n)",
      "space": "O(n)",
      "notes": {
        "uz": "Enqueue o'rtacha O(1) amortizatsiyalangan tezlikda ishlaydi. Qayta o'lchash paytida O(n) vaqt sarflanadi."
      }
    },
    "steps": {
      "uz": [
        "Navbat to'lganda (`count == capacity`), yangi `2 * capacity` massiv ajratiladi.",
        "`front`dan boshlab `count` ta element yangi massivning 0 dan boshlanuvchi kataklariga ko'chiriladi.",
        "`front = 0`, `rear = count - 1` qilinadi va eski xotira o'chiriladi.",
        "Yangi element navbat oxiriga qo'shiladi."
      ]
    },
    "pros": {
      "uz": [
        "Hajmi cheklanmagan, dinamik kengayadi",
        "Doimiy yuqori o'rtacha tezlik O(1)",
        "Kesh-xotiraga mos keluvchi massiv tuzilmasi"
      ]
    },
    "cons": {
      "uz": [
        "Kengayish paytida O(n) kechikish yuzaga keladi",
        "Qayta joylashtirish kodi murakkabroq"
      ]
    }
  },
  "linked_queue": {
    "title": {
      "uz": "Ro'yxat asosidagi navbat (Linked List Queue)"
    },
    "concept": {
      "uz": "Bog'lamli ro'yxatli navbat — `front` (boshi) va `rear` (oxiri) ko'rsatkichlariga ega bo'lgan bir bog'lamli ro'yxat. Yangi elementlar har doim `rear` ko'rsatkichi orqali ro'yxat oxiriga qo'shiladi, navbatdan chiqarish esa `front` orqali boshidan amalga oshiriladi."
    },
    "applications": {
      "uz": "1. Kenglik bo'yicha qidiruv (BFS - Breadth-First Search) algoritmlarida cho'qqilar navbati.\n2. Operatsion tizim semaforlari va bloklangan jarayonlar kutish zanjiri.\n3. Har bir element qo'shilishi aniq va bir xil vaqt olishi lozim bo'lgan real-time tizimlar."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(1)",
      "space": "O(n)",
      "notes": {
        "uz": "Ikkala amal (Enqueue va Dequeue) kafolatlangan O(1) vaqtda bajariladi."
      }
    },
    "steps": {
      "uz": [
        "Enqueue(x): `Node *newNode = new Node{x, nullptr};` yaratiladi.",
        "Agar navbat bo'sh bo'lsa, `front = rear = newNode;` bo'ladi.",
        "Aks holda `rear->next = newNode; rear = newNode;` qilinadi.",
        "Dequeue(): `temp = front; front = front->next; delete temp;`."
      ]
    },
    "pros": {
      "uz": [
        "Har bir amal qat'iy O(1) (kechikishlarsiz)",
        "Oldindan xotira zaxiralash talab etilmaydi",
        "Cheksiz hajm"
      ]
    },
    "cons": {
      "uz": [
        "Har bir tugun uchun pointer xotirasi sarfi",
        "Kesh lokalligi massivga nisbatan pastroq"
      ]
    }
  },
  "deque": {
    "title": {
      "uz": "Dek (Double-ended Queue)"
    },
    "concept": {
      "uz": "Dek — elementlarni ikkala tomondan ham (boshidan ham, oxiridan ham) qo'shish va olib tashlash imkonini beruvchi ikki tomonlama navbatdir (`push_front`, `push_back`, `pop_front`, `pop_back`). U bir vaqtning o'zida ham Stek, ham Navbat vazifasini to'liq bajara oladi."
    },
    "applications": {
      "uz": "1. Ko'p yadroli tizimlarda ishlarni o'g'irlash algoritmi (Work-stealing scheduler).\n2. Siljuvchi darcha maksimumini topish (Sliding Window Maximum algoritmi: O(n)).\n3. Matn palindromligini tekshirish.\n4. Brauzer navigatsiya keshining ikki tomonlama buferi."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(1)",
      "space": "O(n)",
      "notes": {
        "uz": "Barcha 4 ta asosiy amal (ikkala tomonga qo'shish va olish) doimiy O(1) vaqtda bajariladi."
      }
    },
    "steps": {
      "uz": [
        "PushFront(x): `front = (front - 1 + capacity) % capacity; arr[front] = x;`.",
        "PushBack(x): `rear = (rear + 1) % capacity; arr[rear] = x;`.",
        "PopFront(): `front = (front + 1) % capacity;`.",
        "PopBack(): `rear = (rear - 1 + capacity) % capacity;`."
      ]
    },
    "pros": {
      "uz": [
        "Ikkala tomondan ham O(1) amallar",
        "Stek va Navbatni to'liq almashtira oladigan universal tuzilma",
        "Sliding window masalalarida tengsiz"
      ]
    },
    "cons": {
      "uz": [
        "Indekslar hisob-kitobi va ko'rsatkichlar logikasi murakkabroq",
        "Xotira boshqaruvi oddiy navbatga qaraganda ko'proq resurs oladi"
      ]
    }
  },
  "bubble": {
    "title": {
      "uz": "Pufakchali saralash (Bubble Sort)"
    },
    "concept": {
      "uz": "Pufakchali saralash — qo'shni elementlarni juft-juft taqqoslab, agar chapdagi element o'ngdagidan katta bo'lsa ularning o'rnini almashtiruvchi oddiy saralash algoritmidir. Natijada har bir o'tishda eng katta element suv tubidan ko'tarilayotgan havo pufakchasi kabi massiv oxiriga borib joylashadi."
    },
    "applications": {
      "uz": "1. Dasturlash asoslari va algoritmik tahlilni o'rgatishda ta'limiy ko'rgazma sifatida.\n2. Elementlar soni juda kam bo'lgan (n <= 10) sodda skriptlar.\n3. Algoritm barqarorligi (stability) tushunchasini amalda ko'rsatish."
    },
    "complexity": {
      "timeBest": "O(n²)",
      "timeAvg": "O(n²)",
      "timeWorst": "O(n²)",
      "space": "O(1)",
      "notes": {
        "uz": "Klassik versiyada massiv allaqachon saralangan bo'lsa ham n(n-1)/2 ta solishtirishni oxirigacha bajaradi. Qo'shimcha xotira talab qilmaydi (joyida saralash)."
      }
    },
    "steps": {
      "uz": [
        "Tashqi sikl `i = 0` dan `n - 1` gacha o'tadi.",
        "Ichki sikl `j = 0` dan `n - i - 1` gacha qo'shni juftliklarni solishtiradi.",
        "Agar `A[j] > A[j + 1]` bo'lsa, ularning o'rni almashtiriladi (`swap`).",
        "Har bir tashqi qadam yakunida bitta eng katta element oxirgi to'g'ri o'rnini egallaydi."
      ]
    },
    "pros": {
      "uz": [
        "Tushunish va kodlash juda oson",
        "Qo'shimcha xotira mutlaqo talab qilmaydi O(1)",
        "Barqaror (Stable) — teng elementlar tartibi buzilmaydi"
      ]
    },
    "cons": {
      "uz": [
        "Katta massivlarda nihoyatda sekin O(n²)",
        "Ortiqcha taqqoslashlar soni juda ko'p"
      ]
    }
  },
  "bubbleOptimized": {
    "title": {
      "uz": "Yaxshilangan pufakchali saralash (Optimized Bubble Sort)"
    },
    "concept": {
      "uz": "Yaxshilangan pufakchali saralash — bitta o'tish (pass) davomida hech qanday almashtirish bajarilmasa (`swapped == false`), massiv allaqachon to'liq saralangan deb topib, siklni darhol to'xtatuvchi moslashuvchan (adaptive) algoritm. Bu saralangan to'plamda tezlikni O(n) chiziqli vaqtgacha qisqartiradi."
    },
    "applications": {
      "uz": "1. Ma'lumotlar to'plami allaqachon saralanganligini tekshirish va yakuniy tartibga solish.\n2. Faqat 1-2 ta elementi noto'g'ri turgan deyarli saralangan massivlarni tartiblash."
    },
    "complexity": {
      "timeBest": "O(n)",
      "timeAvg": "O(n²)",
      "timeWorst": "O(n²)",
      "space": "O(1)",
      "notes": {
        "uz": "Eng yaxshi holatda (massiv allaqachon saralangan bo'lsa) atigi bitta o'tish bajarilib O(n) vaqtda tugaydi. O'rtacha va eng yomon holatda baribir O(n²)."
      }
    },
    "steps": {
      "uz": [
        "Har bir tashqi qadam boshida `bool swapped = false;` o'rnatiladi.",
        "Ichki siklda agar juftlik almashsa, `swapped = true;` qilinadi.",
        "Ichki sikl tugagach, agar `swapped == false` bo'lsa, `break` orqali to'xtatiladi.",
        "Massiv saralangan holatga kelishi bilan ortiqcha bosqichlar tashlab ketiladi."
      ]
    },
    "pros": {
      "uz": [
        "Saralangan massivda O(n) aqlbovar qilmas tezlik",
        "Moslashuvchan (Adaptive) xususiyatga ega",
        "Barqaror (Stable) va xotirada joyida ishlaydi O(1)"
      ]
    },
    "cons": {
      "uz": [
        "Teskari yoki aralash massivlarda baribir O(n²) sekin ishlaydi"
      ]
    }
  },
  "selection": {
    "title": {
      "uz": "Tanlash bo'yicha saralash (Selection Sort)"
    },
    "concept": {
      "uz": "Tanlash bo'yicha saralash — har bir bosqichda saralanmagan qismdan eng kichik (minimal) elementni qidirib topib, uni saralanmagan qismning boshidagi element bilan almashtiruvchi algoritm. Uning o'ziga xos xususiyati shundaki, u butun saralash davomida eng kam sondagi o'rin almashtirish (swap: ko'pi bilan n marta) bajaradi."
    },
    "applications": {
      "uz": "1. Xotiraga yozish amallari (Flash memory, EEPROM write cycle) juda qimmat yoki resursni yeydigan qurilmalarda.\n2. Kichik fayllar va o'zgaruvchilar almashinuvi minimal bo'lishi talab etilgan o'rinlar."
    },
    "complexity": {
      "timeBest": "O(n²)",
      "timeAvg": "O(n²)",
      "timeWorst": "O(n²)",
      "space": "O(1)",
      "notes": {
        "uz": "Har doim n(n-1)/2 ta taqqoslash bajaradi. Ammo almashtirishlar (swaps) soni aniq O(n) bilan cheklangan."
      }
    },
    "steps": {
      "uz": [
        "`i = 0` dan `n - 1` gacha boriladi; joriy `minIdx = i` deb olinadi.",
        "`j = i + 1` dan `n` gacha elementlar ichidan eng kichigi qidiriladi.",
        "Agar yangi minimal topilsa, `minIdx` yangilanadi.",
        "Sikl yakunida `A[i]` bilan `A[minIdx]` almashtiriladi (`swap`)."
      ]
    },
    "pros": {
      "uz": [
        "Xotiraga yozish amallari soni minimal (jami ko'pi bilan n ta swap)",
        "Qo'shimcha xotira talab qilmaydi O(1)",
        "Kichik to'plamlarda sodda va ishonchli"
      ]
    },
    "cons": {
      "uz": [
        "Hatto saralangan massivda ham O(n²) vaqt oladi",
        "Barqaror emas (Unstable) — teng elementlar tartibi buzilishi mumkin"
      ]
    }
  },
  "insertion": {
    "title": {
      "uz": "Joylashtirish bo'yicha saralash (Insertion Sort)"
    },
    "concept": {
      "uz": "Joylashtirish bo'yicha saralash — karta o'yinida qo'ldagi kartalarni tartiblashga o'xshaydi. Har bir yangi element olinib (`key`), o'zidan chapda joylashgan allaqachon saralangan qismdagi mos o'rniga surib joylashtiriladi. Kichik massivlar va jonli ma'lumotlar oqimida eng samarali algoritmdir."
    },
    "applications": {
      "uz": "1. Kichik massivlar (n <= 32 yoki 64) uchun dunyodagi eng tez saralash algoritmi.\n2. C++ `std::sort` (Introsort) va Python/Java `Arrays.sort` (Timsort) aynan kichik bo'laklarda Insertion Sortdan foydalanadi!\n3. Jonli oqimda (online stream) ma'lumotlar birin-ketin kelib turganda."
    },
    "complexity": {
      "timeBest": "O(n)",
      "timeAvg": "O(n²)",
      "timeWorst": "O(n²)",
      "space": "O(1)",
      "notes": {
        "uz": "Massiv saralangan bo'lsa O(n) vaqt oladi. Kichik to'plamlarda juda kam doimiy koeffitsiyentga (constant factor) ega bo'lgani uchun Quick Sortdan ham tez ishlaydi."
      }
    },
    "steps": {
      "uz": [
        "`i = 1` dan `n - 1` gacha o'tiladi; joriy element `key = A[i]` saqlanadi.",
        "`j = i - 1` qilinadi.",
        "`j >= 0` va `A[j] > key` bo'lganda, `A[j]` bir katak o'ngga suriladi (`A[j + 1] = A[j]; j--;`).",
        "`A[j + 1] = key;` qilib element o'zining bo'shatilgan o'rniga qo'yiladi."
      ]
    },
    "pros": {
      "uz": [
        "Kichik va deyarli saralangan to'plamlarda eng yuqori tezlik",
        "Barqaror (Stable) va xotirada joyida ishlaydi O(1)",
        "Onlayn algoritm: yangi ma'lumotlarni kelishi bilan tartiblaydi"
      ]
    },
    "cons": {
      "uz": [
        "Katta teskari massivlarda juda ko'p surishlar talab qilinadi O(n²)"
      ]
    }
  },
  "shell": {
    "title": {
      "uz": "Shell saralashi (Shell Sort)"
    },
    "concept": {
      "uz": "Shell saralashi — Donald Shell (1959) tomonidan yaratilgan bo'lib, Joylashtirish saralashining uzoq masofali umumlashtirilishidir. Uzoqdagi elementlar ma'lum qadam oralig'i (gap: h = n/2, h/4, ..., 1) bilan guruhlanib taqqoslanadi. Har bosqichda massiv qisman saralanadi va so'nggi h=1 qadamida oddiy Insertion Sort juda kam surishlar bilan saralashni yakunlaydi."
    },
    "applications": {
      "uz": "1. Operativ xotirasi (RAM) qat'iy cheklangan mikrokontrollerlar va o'rnatilgan tizimlar.\n2. Rekursiya steki to'lib ketishi (Stack Overflow) xavfi bo'lgan apparat drayverlari.\n3. O'rta o'lchamdagi ma'lumotlar uchun qo'shimcha xotirasiz O(1) yuqori tezlik kerak bo'lganda."
    },
    "complexity": {
      "timeBest": "O(n log n)",
      "timeAvg": "O(n^1.3) .. O(n log² n)",
      "timeWorst": "O(n²)",
      "space": "O(1)",
      "notes": {
        "uz": "Vaqt murakkabligi tanlangan qadamlar ketma-ketligiga (gap sequence) bevosita bog'liq. Hibbard yoki Sedgewick qadamlarida eng yomon holat O(n^(4/3)) gacha yaxshilanadi."
      }
    },
    "steps": {
      "uz": [
        "Boshlang'ich oraliq qadam tanlanadi: `gap = n / 2`.",
        "Massiv `gap` oraliqdagi mustaqil guruhlarga ajratiladi va ularda Insertion sort bajariladi.",
        "Oraliq kamaytiriladi: `gap /= 2` (yoki Sedgewick qadamlari).",
        "`gap == 1` bo'lganda yakuniy deyarli saralangan to'plam nozik tartibga keltiriladi."
      ]
    },
    "pros": {
      "uz": [
        "Qo'shimcha xotira mutlaqo talab qilmaydi O(1)",
        "Rekursiyasiz, oddiy algoritmlardan (Bubble, Selection) bir necha barobar tez",
        "Kod hajmi juda ixcham"
      ]
    },
    "cons": {
      "uz": [
        "Barqaror emas (Unstable)",
        "Tezligi qadamlar ketma-ketligi (gap sequence) tanloviga juda bog'liq"
      ]
    }
  },
  "quick": {
    "title": {
      "uz": "Tezkor saralash (Quick Sort)"
    },
    "concept": {
      "uz": "Tezkor saralash — C.A.R. Hoare (1960) tomonidan kashf etilgan, \"Bo'lib tashla va hukmronlik qil\" (Divide and Conquer) tamoyiliga asoslangan jahondagi eng tezkor saralash algoritmlaridan biridir. Massivdan bitta tayanch element (pivot) tanlanadi, kichiklari chapga, kattalari o'ngga ajratiladi (Partition), so'ngra qismlar rekursiv saralanadi."
    },
    "applications": {
      "uz": "1. Dasturlash tillarining asosiy saralash kutubxonalari (C++ `std::sort`, C `qsort`, Java ibtidoiy turlar saralashi).\n2. Katta hajmdagi ma'lumotlarni operativ xotirada tezkor saralash.\n3. Linux yadrosi va operatsion tizimlarning ichki ma'lumotlar jadvallari."
    },
    "complexity": {
      "timeBest": "O(n log n)",
      "timeAvg": "O(n log n)",
      "timeWorst": "O(n²)",
      "space": "O(log n)",
      "notes": {
        "uz": "O'rtacha holatda eng tez algoritm. Eng yomon holat O(n²) faqat pivot har doim eng chekka (min yoki max) element bo'lib qolganda yuz beradi (buni median-of-three yoki random pivot bilan bartaraf etiladi)."
      }
    },
    "steps": {
      "uz": [
        "Massivdan tayanch element (`pivot`) tanlanadi.",
        "Partition: pivotdan kichik elementlar chapga, kattalari o'ngga suriladi; pivot o'zining yakuniy o'rniga joylashadi.",
        "Pivotdan chapdagi qism rekursiv `QuickSort(low, p - 1)` qilinadi.",
        "Pivotdan o'ngdagi qism rekursiv `QuickSort(p + 1, high)` qilinadi."
      ]
    },
    "pros": {
      "uz": [
        "Amaliyotda eng yuqori saralash tezligi",
        "Protsessor kesh-xotirasi (CPU cache) bilan a'lo darajada ishlaydi",
        "Qo'shimcha massiv talab qilmaydi (joyida saralash)"
      ]
    },
    "cons": {
      "uz": [
        "Eng yomon holatda O(n²) ga tushishi mumkin",
        "Barqaror emas (Unstable)"
      ]
    }
  },
  "counting": {
    "title": {
      "uz": "Sanash bo'yicha saralash (Counting Sort)"
    },
    "concept": {
      "uz": "Sanash bo'yicha saralash — Harold H. Seward (1954) tomonidan yaratilgan bo'lib, elementlarni o'zaro taqqoslamasdan (Non-comparison) chiziqli vaqtda O(n + k) saralaydigan maxsus algoritm. U har bir qiymat massivda necha marta uchrashini (frequency count) hisoblab, to'plangan sonlar asosida elementlarni to'g'ridan-to'g'ri o'z o'rniga yozadi."
    },
    "applications": {
      "uz": "1. Qiymatlar diapazoni kichik bo'lgan butun sonlarni saralash (masalan, yoshlar 0–120, test ballari 0–100).\n2. Radix Sort (poyezd saralashi) algoritmining asosiy ichki dvigateli sifatida.\n3. Tasvirlarni qayta ishlashda piksellar yorqinligi va rang kanallarini (0–255) gistogramma bo'yicha saralash."
    },
    "complexity": {
      "timeBest": "O(n + k)",
      "timeAvg": "O(n + k)",
      "timeWorst": "O(n + k)",
      "space": "O(n + k)",
      "notes": {
        "uz": "Taqqoslashga asoslangan algoritmlarning O(n log n) nazariy chegarasini yorib o'tib, O(n) chiziqli vaqtda ishlaydi (k — elementlarning maksimal qiymati)."
      }
    },
    "steps": {
      "uz": [
        "Massivdagi maksimal qiymat `maxVal = k` topiladi.",
        "`k + 1` o'lchamli sanash massivi `Count[k + 1]` yaratilib, har bir qiymat uchrashi sanaladi.",
        "`Count` massivida prefiks yig'indi (kumulyativ yig'indi) hisoblanadi.",
        "Asl massiv orqadan oldinga aylanib chiqilib, elementlar `Output` massiviga barqaror yoziladi."
      ]
    },
    "pros": {
      "uz": [
        "Chiziqli vaqt O(n + k) — taqqoslash algoritmlaridan ancha tez",
        "To'liq barqaror (Stable)",
        "Kichik diapazonli butun sonlar uchun eng optimal yechim"
      ]
    },
    "cons": {
      "uz": [
        "Faqat butun sonlar uchun ishlaydi",
        "Agar k juda katta bo'lsa (masalan, k = 10⁹) ulkan xotira talab qiladi"
      ]
    }
  },
  "merge": {
    "title": {
      "uz": "Birlashtirish orqali saralash (Merge Sort)"
    },
    "concept": {
      "uz": "Birlashtirish orqali saralash — John von Neumann (1945) tomonidan taklif etilgan. \"Bo'lib tashla va hukmronlik qil\" usulida ishlaydi: massiv bittadan element qolguncha teng ikkiga bo'linadi, so'ngra ikkita saralangan qism bitta yangi tartiblangan massivga birlashtiriladi (Merge). U har qanday sharoitda qat'iy kafolatlangan O(n log n) tezlikni beradi."
    },
    "applications": {
      "uz": "1. Tashqi saralash (External Sorting): Operativ xotiraga sig'maydigan gigabaytlab diskdagi fayllarni saralash.\n2. Bog'langan ro'yxatlarni (Linked Lists) saralash (tasodifiy kirish talab qilmagani uchun).\n3. Java va Python ning standart ob'ektlarni saralash dvigateli (Timsort asosi).\n4. Barqarorlik (Stability) qat'iy talab etiladigan ma'lumotlar bazasi so'rovlari."
    },
    "complexity": {
      "timeBest": "O(n log n)",
      "timeAvg": "O(n log n)",
      "timeWorst": "O(n log n)",
      "space": "O(n)",
      "notes": {
        "uz": "Har qanday holatda (eng yaxshi, o'rtacha va hatto teskari massivda ham) qat'iy O(n log n) tezlikni kafolatlaydi. Yordamchi O(n) xotira talab etiladi."
      }
    },
    "steps": {
      "uz": [
        "Massiv o'rtasi topiladi: `mid = low + (high - low) / 2`.",
        "Chap yarmi rekursiv saralanadi: `MergeSort(low, mid)`.",
        "O'ng yarmi rekursiv saralanadi: `MergeSort(mid + 1, high)`.",
        "`Merge`: Ikkala saralangan yarimta taqqoslanib bitta yagona massivga birlashtiriladi."
      ]
    },
    "pros": {
      "uz": [
        "Kafolatlangan O(n log n) tezlik — yomon holatda sekinlashish yo'q",
        "To'liq barqaror (Stable)",
        "Bog'langan ro'yxatlar va diskdagi ulkan ma'lumotlar uchun a'lo tanlov"
      ]
    },
    "cons": {
      "uz": [
        "Qo'shimcha O(n) xotira talab qiladi (yordamchi massiv kerak)"
      ]
    }
  },
  "factorial": {
    "title": {
      "uz": "Faktorial rekursiyasi (Factorial)"
    },
    "concept": {
      "uz": "Rekursiya — funksiyaning o'z-o'zini to'g'ridan-to'g'ri yoki bilvosita chaqirishidir. Faktorial n! = n * (n - 1)! formulasi asosida rekursiv ifodalanadi. Baza sharti (Base Case: 0! = 1 va 1! = 1) bo'lishi shart, aks holda funksiya cheksiz chaqirilib Call Stack to'lib ketadi (Stack Overflow)."
    },
    "applications": {
      "uz": "1. Kombinatorika, ehtimollar nazariyasi va permutatsiyalarni hisoblash.\n2. Kompyuter fanida Call Stack va funksiya chaqiruvlari arxitekturasini o'rganish.\n3. Rekursiv mantiq va baza shartini tushunish uchun poydevor."
    },
    "complexity": {
      "timeBest": "O(n)",
      "timeAvg": "O(n)",
      "timeWorst": "O(n)",
      "space": "O(n)",
      "notes": {
        "uz": "n ta chaqiruv bajariladi, xotirada n ta stek freymi (call stack depth) saqlanadi."
      }
    },
    "steps": {
      "uz": [
        "Baza sharti tekshiriladi: agar `n <= 1` bo'lsa, `1` qaytariladi.",
        "Aks holda `n * Factorial(n - 1)` rekursiv chaqiriladi.",
        "Call Stack da chaqiruvlar zanjiri baza shartigacha tushadi.",
        "Orqaga qaytishda (Unwinding) har bir qadam natijalari ko'paytirilib yuqoriga qaytariladi."
      ]
    },
    "pros": {
      "uz": [
        "Matematik formulaga to'liq mos keluvchi ixcham va o'qilishi oson kod"
      ]
    },
    "cons": {
      "uz": [
        "Katta n da Call Stack to'lib ketishi (Stack Overflow) xavfi mavjud",
        "Iterativ siklga nisbatan funksiya chaqiruv qo'shimcha sarflari bor"
      ]
    }
  },
  "fibonacci": {
    "title": {
      "uz": "Fibonachchi sonlari (Fibonacci)"
    },
    "concept": {
      "uz": "Fibonachchi ketma-ketligi — har bir keyingi son o'zidan oldingi ikki sonning yig'indisiga teng bo'lgan qator: F(n) = F(n-1) + F(n-2), bunda F(0) = 0, F(1) = 1. Oddiy rekursiv chaqiruv tarmoqlanuvchi binar daraxt hosil qiladi va takroriy hisoblashlar tufayli eksponentsial O(2ⁿ) vaqt oladi."
    },
    "applications": {
      "uz": "1. Dinamik dasturlash (DP) va keshlashtirish (Memoization) zaruratini isbotlovchi klassik namuna.\n2. Tabiatdagi biologik o'sish modellari va Oltin kesim nisbatlari.\n3. Fibonachchi qidiruvi (Fibonacci Search) va ma'lumotlar tuzilmalari (Fibonacci Heap)."
    },
    "complexity": {
      "timeBest": "O(2ⁿ)",
      "timeAvg": "O(2ⁿ)",
      "timeWorst": "O(2ⁿ)",
      "space": "O(n)",
      "notes": {
        "uz": "Oddiy rekursiyada bir xil F(k) qiymatlari millionlab marta qayta hisoblanadi (O(2ⁿ)). Memoizatsiya bilan esa O(n) ga tushadi."
      }
    },
    "steps": {
      "uz": [
        "Baza shartlari: agar `n == 0` bo'lsa 0, `n == 1` bo'lsa 1 qaytariladi.",
        "Aks holda ikkita tarmoq chaqiriladi: `Fib(n - 1) + Fib(n - 2)`.",
        "Chaqiruvlar binar daraxt hosil qilib pastga qarab kengayadi.",
        "Barcha natijalar yig'ilib yuqoriga qaytariladi."
      ]
    },
    "pros": {
      "uz": [
        "Matematik ta'rifni sodda ko'rsatadi",
        "Daraxtsimon rekursiyaning vizual namunasidir"
      ]
    },
    "cons": {
      "uz": [
        "Juda sekin O(2ⁿ), n > 40 da dastur qotib qoladi",
        "Ko'p marotaba bir xil ortiqcha hisoblashlar"
      ]
    }
  },
  "hanoi": {
    "title": {
      "uz": "Xanoy minoralari (Tower of Hanoi)"
    },
    "concept": {
      "uz": "Xanoy minoralari — fransuz matematigi Eduar Lyuka (1883) tomonidan o'ylab topilgan mashhur matematik boshqotirma. n ta diskni A sterjendan C sterjenga B yordamchi sterjeni orqali ko'chirish kerak. Qoidalar: bir vaqtda faqat 1 ta disk ko'chiriladi va hech qachon kattaroq disk kichigining ustiga qo'yilishi mumkin emas."
    },
    "applications": {
      "uz": "1. Rekursiv tafakkur va muammoni qismlarga bo'lib yechishni o'rgatish.\n2. Ma'lumotlarni zaxiralash tizimlarida lentalar va disklarni almashtirish jadvallari (Grandfather-Father-Son backup).\n3. Psixologik neyrologik testlar (miya rejalashtirish qobiliyatini tekshirish)."
    },
    "complexity": {
      "timeBest": "O(2ⁿ)",
      "timeAvg": "O(2ⁿ)",
      "timeWorst": "O(2ⁿ)",
      "space": "O(n)",
      "notes": {
        "uz": "Minimal harakatlar soni aniq 2ⁿ - 1 taga teng. Rekursiya chuqurligi esa n ta freym (O(n))."
      }
    },
    "steps": {
      "uz": [
        "Baza sharti: agar `n == 1` bo'lsa, diskni to'g'ridan-to'g'ri A dan C ga ko'chirish.",
        "1-qadam: Yuqoridagi `n - 1` ta diskni A dan B ga C orqali ko'chirish (`Hanoi(n - 1, A, C, B)`).",
        "2-qadam: Eng katta n-chi diskni A dan C ga ko'chirish.",
        "3-qadam: B dagi `n - 1` ta diskni B dan C ga A orqali ko'chirish (`Hanoi(n - 1, B, A, C)`)."
      ]
    },
    "pros": {
      "uz": [
        "Murakkab boshqotirmani atigi 3 qator kod bilan to'liq va optimal yechadi",
        "Rekursiyaning kuchi va go'zalligini namoyon etadi"
      ]
    },
    "cons": {
      "uz": [
        "Disklar soni oshishi bilan qadamlar geometrik tezlikda ko'payadi (masalan, n=64 bo'lsa butun koinot umridan ko'p vaqt oladi)"
      ]
    }
  },
  "bst": {
    "title": {
      "uz": "Binar qidiruv daraxti (Binary Search Tree - BST)"
    },
    "concept": {
      "uz": "Binar qidiruv daraxti (BST) — har bir tugunning chap farzandi qiymati o'zidan kichik (`left < root`), o'ng farzandi qiymati esa o'zidan katta (`right > root`) bo'lgan ierarxik tartiblangan daraxtdir. Bu xususiyat to'plamdan istalgan elementni o'rtacha O(log n) logarifmik vaqtda tezkor qidirish, qo'shish va o'chirish imkonini beradi."
    },
    "applications": {
      "uz": "1. Doimiy o'zgarib turuvchi dinamik to'plamlarda tezkor qidiruv va tartibli saqlash.\n2. C++ `std::set`, `std::map`, Java `TreeSet`, `TreeMap` (balanslangan Qizil-qora daraxtlar asosi).\n3. Ma'lumotlar bazasi B-Tree va B+Tree indekslarining poydevori."
    },
    "complexity": {
      "timeBest": "O(log n)",
      "timeAvg": "O(log n)",
      "timeWorst": "O(n)",
      "space": "O(n)",
      "notes": {
        "uz": "Balanslangan daraxtda amallar balandlik bo'yicha O(log n) vaqt oladi. Eng yomon holat O(n) faqat elementlar allaqachon saralangan holda kiritilib daraxt bitta to'g'ri chiziqqa (ro'yxatga) aylanib qolganda yuz beradi."
      }
    },
    "steps": {
      "uz": [
        "Ildizdan (`root`) boshlanadi.",
        "Qo'shilayotgan qiymat joriy tugun bilan solishtiriladi: kichik bo'lsa chapga, katta bo'lsa o'ngga o'tiladi.",
        "Bo'sh ko'rsatkich (`nullptr`) topilganda yangi `Node` ulanadi.",
        "O'chirishda: 0 bolali bo'lsa o'chiriladi, 1 bolali bo'lsa bola bilan almashtiriladi, 2 bolali bo'lsa o'ng tomondagi eng kichik (Inorder Successor) bilan o'rin almashadi."
      ]
    },
    "pros": {
      "uz": [
        "Dinamik to'plamlarda O(log n) tezkor qidiruv, qo'shish va o'chirish",
        "Elementlar har doim tartibli holatda saqlanadi",
        "Inorder aylanish orqali o'sish tartibidagi saralangan ro'yxat olinadi"
      ]
    },
    "cons": {
      "uz": [
        "Balanslanmasa bir chiziqqa degradatsiyaga uchrab O(n) ga aylanadi (AVL yoki RB-Tree kerak)",
        "Xotirada ikkita ko'rsatkich (left, right) saqlash talab etiladi"
      ]
    }
  },
  "traversal": {
    "title": {
      "uz": "Daraxtni aylanib chiqish (Tree Traversals)"
    },
    "concept": {
      "uz": "Daraxtni aylanib chiqish — binar daraxtdagi barcha tugunlarni aniq tartib bilan bir martadan ziyorat qilish jarayonidir. Asosiy turlari: Inorder (Chap, Ildiz, O'ng — BST da o'sish tartibida chiqaradi), Preorder (Ildiz, Chap, O'ng — nusxalash va saqlash uchun), Postorder (Chap, O'ng, Ildiz — o'chirish va ifodalar uchun), Level-order (BFS — qatlamlar bo'yicha)."
    },
    "applications": {
      "uz": "1. Inorder: BST elementlarini saralangan tartibda ekranga chiqarish.\n2. Preorder: Daraxt tuzilmasini faylga saqlash (serialization) va nusxasini yaratish.\n3. Postorder: Daraxt tugunlarini xotiradan tozalash (delete tree) va matematik ifodalar daraxtini hisoblash.\n4. Level-order: Tarmoqlar va qatlamlarni kenglik bo'yicha vizualizatsiya qilish."
    },
    "complexity": {
      "timeBest": "O(n)",
      "timeAvg": "O(n)",
      "timeWorst": "O(n)",
      "space": "O(h)",
      "notes": {
        "uz": "Barcha n ta tugun bir martadan aylanib chiqiladi (O(n)). Rekursiya steki balandlik h ga teng (O(log n) dan O(n) gacha)."
      }
    },
    "steps": {
      "uz": [
        "Inorder(node): Inorder(node->left) -> Print(node) -> Inorder(node->right).",
        "Preorder(node): Print(node) -> Preorder(node->left) -> Preorder(node->right).",
        "Postorder(node): Postorder(node->left) -> Postorder(node->right) -> Print(node).",
        "Level-order: Navbatga (Queue) ildiz qo'yiladi, navbatdan olinib bolalari navbatga kiritiladi."
      ]
    },
    "pros": {
      "uz": [
        "Daraxtdagi har qanday ma'lumotni to'liq qamrab oladi",
        "Har xil vazifalar uchun turli aylanish ketma-ketliklari mavjud"
      ]
    },
    "cons": {
      "uz": [
        "Chuqur daraxtlarda rekursiya steki to'lib ketishi mumkin (iterativ stek bilan bartaraf etiladi)"
      ]
    }
  },
  "linear": {
    "title": {
      "uz": "Chiziqli qidiruv (Linear Search)"
    },
    "concept": {
      "uz": "Chiziqli qidiruv — massiv yoki ro'yxat elementlarini boshidan oxirigacha birma-bir qidirilayotgan qiymat bilan ketma-ket solishtirib chiquvchi eng sodda qidiruv algoritmidir. Massivning saralangan bo'lishini talab qilmaydi."
    },
    "applications": {
      "uz": "1. Kichik to'plamlarda (n <= 20) bir martalik tezkor qidiruv.\n2. Tartiblanmagan ixtiyoriy ro'yxatlar va bog'langan ro'yxatlarda qidirish.\n3. Har bir element har xil xususiyatga ega bo'lgan murakkab ob'ektlar qidiruvi."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(n)",
      "timeWorst": "O(n)",
      "space": "O(1)",
      "notes": {
        "uz": "Eng yaxshi holatda qidirilayotgan element 1-o'rinda topiladi O(1). O'rtacha va eng yomon holatda butun massivni ko'rib chiqish talab etiladi O(n)."
      }
    },
    "steps": {
      "uz": [
        "`i = 0` dan `n - 1` gacha sikl boshlanadi.",
        "`A[i] == target` ekanligi solishtiriladi.",
        "Agar teng bo'lsa, qidiruv to'xtatilib `i` indeksi qaytariladi.",
        "Oxirigacha topilmasa, `-1` (topilmadi) qaytariladi."
      ]
    },
    "pros": {
      "uz": [
        "Massivning saralangan bo'lishi shart emas",
        "Har qanday ma'lumotlar tuzilmasida ishlaydi",
        "Kodi nihoyatda sodda"
      ]
    },
    "cons": {
      "uz": [
        "Katta hajmdagi to'plamlarda juda sekin O(n)"
      ]
    }
  },
  "binary": {
    "title": {
      "uz": "Binar qidiruv (Binary Search)"
    },
    "concept": {
      "uz": "Binar qidiruv — faqat saralangan massivlarda ishlovchi yuqori samarali algoritm. Har bir qadamda qidiruv sohasining o'rtadagi elementi (`mid`) tekshiriladi: agar u qidirilayotgan songa teng bo'lsa qidiruv tugaydi; kichik bo'lsa chap yarmi, katta bo'lsa o'ng yarmi tashlab yuborilib, qidiruv maydoni har qadamda roppa-rosa 2 barobarga qisqartiriladi."
    },
    "applications": {
      "uz": "1. Katta ma'lumotlar bazalarida indekslar bo'yicha qidiruv.\n2. Lug'atlarda so'zlarni chaqmoqdek tez topish.\n3. Git tizimida `git bisect` — xatolik paydo bo'lgan commitni binar qidiruv bilan topish.\n4. Matematik tenglamalarning ildizlarini aniqlash (biseksiya usuli)."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(log n)",
      "timeWorst": "O(log n)",
      "space": "O(1)",
      "notes": {
        "uz": "1 million elementdan bor-yo'g'i 20 ta qadamda, 1 milliard elementdan esa atigi 30 ta qadamda qidirilayotgan qiymatni topadi!"
      }
    },
    "steps": {
      "uz": [
        "`low = 0`, `high = n - 1` chegaralari o'rnatiladi.",
        "Sikl: `low <= high` bo'lganda `mid = low + (high - low) / 2` hisoblanadi.",
        "Agar `A[mid] == target` bo'lsa, `mid` indeksi qaytariladi.",
        "Agar `A[mid] < target` bo'lsa: `low = mid + 1` (o'ng yarmi); aks holda `high = mid - 1` (chap yarmi)."
      ]
    },
    "pros": {
      "uz": [
        "Aql bovar qilmas logarifmik O(log n) yuqori tezlik",
        "Qo'shimcha xotira talab qilmaydi O(1) (iterativ)",
        "Katta hajmdagi to'plamlarda tengsiz samaradorlik"
      ]
    },
    "cons": {
      "uz": [
        "Massiv mutlaqo oldindan saralangan bo'lishi shart",
        "Bog'langan ro'yxatlarda ishlamaydi (indeks bilan o'rtaga kirib bo'lmaydi)"
      ]
    }
  },
  "trie": {
    "title": {
      "uz": "Trie (Prefiks daraxti)"
    },
    "concept": {
      "uz": "Trie (Prefiks daraxti) — René de la Briandais (1959) va Edward Fredkin (1960) tomonidan taklif etilgan no-binar daraxt tuzilmasi. Unda kalitlar (so'zlar) butunligicha emas, balki belgilar bo'yicha ketma-ket qirralarda saqlanadi. Har bir umumiy prefiksli so'zlar umumiy yo'ldan foydalanadi, har bir tugun esa `isEndOfWord` bayrog'iga ega bo'ladi."
    },
    "applications": {
      "uz": "1. Qidiruv tizimlarida avtomatik to'ldirish (Google Autocomplete / Search Suggestions).\n2. Matn muharrirlarida imlo tekshiruvi (Spell Checking) va lug'at qidiruvi.\n3. Mobil telefonlardagi T9 klaviatura va kontaktlar qidiruvi.\n4. IP tarmoq marshrutlash jadvallari (Longest Prefix Matching)."
    },
    "complexity": {
      "timeBest": "O(L)",
      "timeAvg": "O(L)",
      "timeWorst": "O(L)",
      "space": "O(ALPHABET * L * N)",
      "notes": {
        "uz": "So'zni qidirish va qo'shish vaqti faqat so'z uzunligi L ga bog'liq! Lug'atda 10 ta so'z bormi yoki 1 milliard so'z bormi, qidiruv baribir bir xil O(L) soniyada bajariladi."
      }
    },
    "steps": {
      "uz": [
        "Boshlang'ich `root` bo'sh tugunidan boshlanadi.",
        "So'zning har bir harfi uchun bolalar ro'yxatida mos tugun bor-yo'qligi tekshiriladi.",
        "Agar tugun bo'lmasa, yangi `TrieNode` yaratiladi.",
        "So'zning so'nggi harfiga kelganda tugunning `isEndOfWord = true` belgilanadi."
      ]
    },
    "pros": {
      "uz": [
        "Qidirish vaqti lug'at hajmiga mutlaqo bog'liq emas: faqat O(L)",
        "Prefiks bo'yicha qidiruv va avto-to'ldirish uchun jahondagi eng qulay tuzilma",
        "Umumiy prefiksga ega so'zlarni bitta yo'lda saqlaydi"
      ]
    },
    "cons": {
      "uz": [
        "Har bir tugunda alifbo o'lchamidagi ko'rsatkichlar massivi (masalan 26 ta) bo'lgani sababli ko'proq xotira sarflaydi"
      ]
    }
  },
  "chaining": {
    "title": {
      "uz": "Xeshlash: Zanjirlash usuli (Chaining)"
    },
    "concept": {
      "uz": "Xeshlash — ixtiyoriy kalitni xesh-funksiya (h(key) = key % M) orqali massiv indeksiga aylantirib, elementlarni o'rtacha O(1) o'zgarmas vaqtda topish usulidir. Agar ikkita turli kalit bir xil indeksga tushib qolsa (kolliziya / collision), zanjirlash usulida o'sha katakda bir bog'lamli ro'yxat (linked list) ochilib, elementlar zanjir ko'rinishida ulab qo'yiladi."
    },
    "applications": {
      "uz": "1. Dasturlash tillaridagi tezkor to'plam va lug'atlar (C++ `unordered_map`, Java `HashMap`, Python `dict`, JS `Map`).\n2. Ma'lumotlar bazalarida indeksatsiya va tezkor kalit-qiymat keshlar (Redis, Memcached).\n3. Kompilyatorlarda simvollar jadvali (Symbol Table) va o'zgaruvchilarni qidirish."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(n)",
      "space": "O(M + n)",
      "notes": {
        "uz": "Yaxshi xesh-funksiya bilan qidirish, qo'shish va o'chirish o'rtacha O(1) vaqt oladi. Eng yomon holat O(n) barcha elementlar bitta katakka tushib qolgandagina yuz beradi."
      }
    },
    "steps": {
      "uz": [
        "Kalit uchun xesh indeksi hisoblanadi: `idx = hash(key) % table_size`.",
        "Qo'shish: `table[idx]` boshidagi bog'langan ro'yxatga yangi tugun qo'shiladi.",
        "Qidirish: `table[idx]` zanjiri bo'ylab siljib qidirilayotgan kalit topiladi.",
        "O'chirish: zanjirdagi mos tugun ro'yxatdan uzilib xotirasi ozod etiladi."
      ]
    },
    "pros": {
      "uz": [
        "O'rtacha O(1) aql bovar qilmas chaqmoqdek tezlik",
        "Jadval to'lib ketganda ham yangi elementlarni qabul qila oladi",
        "Kolliziyalarni oddiy va ishonchli hal qiladi"
      ]
    },
    "cons": {
      "uz": [
        "Yomon xesh-funksiya tanlansa zanjirlar uzayib ketadi va tezlik O(n) ga tushadi",
        "Ko'rsatkichlar (pointers) uchun qo'shimcha xotira sarflanadi"
      ]
    }
  },
  "adj_matrix": {
    "title": {
      "uz": "Graflar: Qo'shnilik matritsasi (Adjacency Matrix)"
    },
    "concept": {
      "uz": "Qo'shnilik matritsasi — graf cho'qqilari orasidagi bog'liqlikni ifodalovchi V x V o'lchamli ikki o'lchovli massivdir (matritsa). Agar u va v cho'qqilar orasida qirra mavjud bo'lsa M[u][v] = 1, aks holda 0 bo'ladi. Vaznli graflarda 1 o'rniga qirra vazni yoziladi."
    },
    "applications": {
      "uz": "1. Zich graflar (Dense Graphs — qirralar soni juda ko'p bo'lgan tizimlar).\n2. Shaharlararo to'g'ridan-to'g'ri reyslar va yo'llar bog'liqligini bir zumda O(1) da tekshirish.\n3. Floyd-Varshall kabi barcha juftliklar orasidagi eng qisqa yo'lni topuvchi matritsaviy algoritmlar."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(1)",
      "space": "O(V²)",
      "notes": {
        "uz": "Ikki cho'qqi tutashganligini tekshirish yoki qirra qo'shish qat'iy O(1) vaqt oladi. Ammo xotira sarfi V² katakchani talab qiladi."
      }
    },
    "steps": {
      "uz": [
        "`V x V` o'lchamli 2D matritsa e'lon qilinadi va 0 lar bilan to'ldiriladi.",
        "Qirra qo'shishda: `M[u][v] = 1;` (yo'naltirilmagan graf bo'lsa `M[v][u] = 1;`).",
        "Qirra o'chirishda: `M[u][v] = 0;`.",
        "Tutashlikni tekshirish: `M[u][v] == 1` sharti bir zumda tekshiriladi."
      ]
    },
    "pros": {
      "uz": [
        "Ikki cho'qqi orasida qirra borligini tekshirish O(1) o'zgarmas tezlikda",
        "Matritsali operatsiyalar va grafik algoritmlar uchun juda qulay"
      ]
    },
    "cons": {
      "uz": [
        "Siyrak graflarda (qirralar kam bo'lganda) ulkan xotira sarfi O(V²)",
        "Yangi cho'qqi qo'shish butun matritsani qayta o'lchashni talab qiladi"
      ]
    }
  },
  "adj_list": {
    "title": {
      "uz": "Graflar: Qo'shnilik ro'yxati (Adjacency List)"
    },
    "concept": {
      "uz": "Qo'shnilik ro'yxati — grafning har bir cho'qqisi uchun unga qo'shni bo'lgan barcha cho'qqilar ro'yxatini saqlovchi juda tejamkor reprezentatsiyadir. Amaliyotdagi deyarli barcha real graflar siyrak (Sparse) bo'lgani sababli, u xotiradan optimal O(V + E) hajmda foydalanadi."
    },
    "applications": {
      "uz": "1. Ijtimoiy tarmoqlar (Facebook, Telegram do'stlik aloqalari — milliardlab foydalanuvchilar).\n2. Veb-sahifalar internet graflari va giperhavolalar tarmog'i.\n3. Kenglik (BFS) va Chuqurlik (DFS) bo'yicha qidiruv algoritmlarining eng optimal bazasi."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(deg(V))",
      "timeWorst": "O(V)",
      "space": "O(V + E)",
      "notes": {
        "uz": "Xotira sarfi bo'yicha eng mukammal tuzilma O(V + E). Cho'qqining barcha qo'shnilarini aylanib chiqish cho'qqi darajasiga (degree) bog'liq."
      }
    },
    "steps": {
      "uz": [
        "`vector<int> adj[V];` massivi yaratiladi.",
        "Qirra qo'shish: `adj[u].push_back(v);` (yo'naltirilmagan bo'lsa `adj[v].push_back(u);`).",
        "Qo'shnilarni ko'rish: `for (int neighbor : adj[u])` orqali to'g'ridan-to'g'ri o'tiladi.",
        "Xotira faqat mavjud qirralar sonicha ajratiladi."
      ]
    },
    "pros": {
      "uz": [
        "O'ta tejamkor xotira sarfi O(V + E)",
        "Cho'qqining barcha qo'shnilarini bir zumda aylanib chiqish imkoniyati",
        "Yangi cho'qqi va qirralarni dinamik qo'shish oson"
      ]
    },
    "cons": {
      "uz": [
        "Ikki cho'qqi orasida qirra borligini tekshirish qo'shnilar ro'yxatini ko'rishni talab qiladi O(deg(V))"
      ]
    }
  },
  "bfs": {
    "title": {
      "uz": "Kenglik bo'yicha qidirish (Breadth-First Search - BFS)"
    },
    "concept": {
      "uz": "Kenglik bo'yicha qidirish (BFS) — boshlang'ich cho'qqidan chiqib, avval uning bevosita 1-darajali qo'shnilarini, so'ngra 2-darajali qo'shnilarini to'lqinsimon (qatlam-qatlam) ziyorat qiluvchi algoritm. U Navbat (Queue) va `visited` massividan foydalanadi hamda vaznsiz grafda har doim eng qisqa yo'lni kafolatlaydi."
    },
    "applications": {
      "uz": "1. Vaznsiz grafda eng qisqa yo'lni topish (GPS xaritalar, eng kam o'tishli marshrutlar).\n2. Ijtimoiy tarmoqlarda do'stlarni tavsiya qilish (Siz tanigan odamlar — 6 daraja ajralish qoidasi).\n3. P2P fayl almashish tarmoqlarida yaqin tugunlarni qidirish.\n4. Veb-kroulerlar (Google qidiruv botlari sahifalarni qatlamma-qatlam indekslashi)."
    },
    "complexity": {
      "timeBest": "O(V + E)",
      "timeAvg": "O(V + E)",
      "timeWorst": "O(V + E)",
      "space": "O(V)",
      "notes": {
        "uz": "Qo'shnilik ro'yxati bilan butun graf O(V + E) vaqtda aylanib chiqiladi. Navbatda ko'pi bilan O(V) ta cho'qqi saqlanadi."
      }
    },
    "steps": {
      "uz": [
        "Boshlang'ich cho'qqi navbatga (`queue`) qo'shiladi va `visited[start] = true` qilinadi.",
        "Navbat bo'shaguncha sikl aylanadi: `curr = queue.front(); queue.pop();`.",
        "`curr` ning barcha qo'shnilari ko'rib chiqiladi.",
        "Agar qo'shni ziyorat qilinmagan bo'lsa: `visited[neighbor] = true; queue.push(neighbor);`."
      ]
    },
    "pros": {
      "uz": [
        "Vaznsiz grafda har doim eng qisqa yo'lni kafolatlaydi",
        "Hech qachon cheksiz sikllarda qolib ketmaydi",
        "Qatlamlar bo'yicha tahlil qilish uchun eng zo'r vosita"
      ]
    },
    "cons": {
      "uz": [
        "Katta tarmoqlarda navbat xotirasi (RAM) ko'p joy talab qiladi O(V)"
      ]
    }
  },
  "dfs": {
    "title": {
      "uz": "Chuqurlik bo'yicha qidirish (Depth-First Search - DFS)"
    },
    "concept": {
      "uz": "Chuqurlik bo'yicha qidirish (DFS) — tanlangan yo'nalish bo'ylab iloji boricha eng chuqur cho'qqigacha kirib boruvchi algoritm. Boshi berk ko'chaga borganda esa orqaga qaytadi (Backtracking) va boshqa tarmoqlarni o'rganadi. Stek (Stack) yoki funksiya rekursiyasidan foydalanadi."
    },
    "applications": {
      "uz": "1. Labirintdan chiqish yo'lini topish (Maze solving) va boshqotirmalar yechimi.\n2. Graflarda sikllarni aniqlash (Cycle detection).\n3. Topologik saralash (Topological Sort — loyiha vazifalari va dasturiy paketlar bog'liqliklarini tartiblash).\n4. Bog'liqlik komponentlarini (Connected Components) aniqlash."
    },
    "complexity": {
      "timeBest": "O(V + E)",
      "timeAvg": "O(V + E)",
      "timeWorst": "O(V + E)",
      "space": "O(V)",
      "notes": {
        "uz": "Vaqt murakkabligi O(V + E). Xotira sarfi faqat eng chuqur yo'ldagi rekursiya steki balandligi bilan cheklanadi O(V)."
      }
    },
    "steps": {
      "uz": [
        "Joriy cho'qqi `visited[u] = true` qilinadi.",
        "`u` ning har bir qo'shnisi `v` ko'rib chiqiladi.",
        "Agar `v` ziyorat qilinmagan bo'lsa, rekursiv `DFS(v)` chaqiriladi.",
        "Barcha qo'shnilar o'rganib bo'lingach, orqaga qaytiladi (Backtrack)."
      ]
    },
    "pros": {
      "uz": [
        "Xotira sarfi BFS ga qaraganda kamroq (faqat bitta yo'l chuqurligi saqlanadi)",
        "Sikllarni, ko'priklarni va bog'liqliklarni topishda tengsiz",
        "Topologik saralashning yuragi"
      ]
    },
    "cons": {
      "uz": [
        "Eng qisqa yo'lni kafolatlamaydi (juda uzoq aylanma yo'ldan borishi mumkin)",
        "Chuqur graflarda rekursiya steki to'lib ketishi mumkin"
      ]
    }
  },
  "linear_ordered": {
    "title": {
      "uz": "Tartiblangan çiziqli qidiruv (Ordered Linear Search)"
    },
    "concept": {
      "uz": "Massiv ösiş tartibida saralangan bölsa, joriy A[i] elementi qidirilayotgan qiymatdan katta bölişi bilanoq qidiruv erta töxtatiladi, çunki undan keyingi barça elementlar yanada kattaroq böladi."
    },
    "applications": {
      "uz": "1. Katta bölinmagan kichik saralangan massivlarda qidiruv.\n2. Binar qidiruv xarajatlari kiritilishi noörin bölgan juda qisqa ro'yxatlarda.\n3. Oqimli ma'lumotlarda tartibli keluvchi qiymatlarni erta tekşiriş."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(n)",
      "timeWorst": "O(n)",
      "space": "O(1)",
      "notes": {
        "uz": "Oddiy çiziqli qidiruvga qaraganda o'rtacha taqqoslaşlar soni taxminan 2 baravar kamayadi (element yöq bölsa o'rtacha n/2 ta tekşiriş)."
      }
    },
    "steps": {
      "uz": [
        "`i = 0` dan `n - 1` gacha sikl yurgiziladi.",
        "Agar `A[i] > target` bölsa: darhol `-1` qaytariladi (erta töxtaş).",
        "Agar `A[i] == target` bölsa: `i` indeksi qaytariladi.",
        "Sikl yakunlansa: `-1` qaytariladi."
      ]
    },
    "pros": {
      "uz": [
        "Element mavjud bölmagan holatlarda erta töxtaydi va vaqtni tejaydi",
        "Amalga oşirişi nihoyatda oson va yengil"
      ]
    },
    "cons": {
      "uz": [
        "Massiv albatta saralangan bölişi shart",
        "Katta hajmdagi to'plamlarda baribir O(n) vaqt talab qiladi"
      ]
    }
  },
  "binary_rec": {
    "title": {
      "uz": "Binar qidiruv - rekursiv (Recursive Binary Search)"
    },
    "concept": {
      "uz": "Binar qidiruvning 'bo'lib tashla va hukmronlik qil' (divide-and-conquer) printsipiga asoslangan rekursiv shakli. Har bir chaqiriqda massivning tegişli yarmi rekursiv ravishda qisqarib boradi."
    },
    "applications": {
      "uz": "1. Matematik ta'riflar va ilmiy algoritmlarda qidiruv.\n2. Rekursiv daraxt tuzilmalari va rekursiv ma'lumotlar bilan ishlashda.\n3. Funksional dasturlash paradigmalarida."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(log n)",
      "timeWorst": "O(log n)",
      "space": "O(log n)",
      "notes": {
        "uz": "Iterativ usuldan farqli ravishda chaqiruvlar steki (call stack) uçun O(log n) xotira sarflaydi."
      }
    },
    "steps": {
      "uz": [
        "Bazaviy shart: agar `low > high` bölsa, `-1` qaytariladi (topilmadi).",
        "`mid = (low + high) / 2` hisoblanadi.",
        "Agar `A[mid] == target` bölsa, `mid` qaytariladi.",
        "Agar `A[mid] < target` bölsa: `BinarySearchRec(A, mid + 1, high, target)` çaqiriladi.",
        "Aks holda: `BinarySearchRec(A, low, mid - 1, target)` çaqiriladi."
      ]
    },
    "pros": {
      "uz": [
        "Kod matematik jihatdan ixcham, nafis va tushunishga oson",
        "Katta to'plamlarda nihoyatda tez: O(log n)"
      ]
    },
    "cons": {
      "uz": [
        "Chaqiruvlar steki xotirasini egallaydi O(log n)",
        "Rekursiya xarajatlari iterativ siklga nisbatan biroz yuqoriroq"
      ]
    }
  },
  "interpolation": {
    "title": {
      "uz": "Interpolyatsion qidiriş (Interpolation Search)"
    },
    "concept": {
      "uz": "Binar qidiruvning intellektual takomillashgan turi. Har doim o'rtadan emas, qidirilayotgan qiymat kattaligiga qarab telefon kitobidan qidirgandek mutanosib pozitsiyani (mid) hisoblaydi: mid = low + (high-low) * (target-A[low]) / (A[high]-A[low])."
    },
    "applications": {
      "uz": "1. Qiymatlari bir tekis (uniform) taqsimlangan ulkan saralangan massivlar.\n2. Telefon daftarchalari, indeksli jadvallar va lug'atlar.\n3. Vaqt bo'yicha ketma-ket yozilgan sensor ma'lumotlari tahlili."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(log log n)",
      "timeWorst": "O(n)",
      "space": "O(1)",
      "notes": {
        "uz": "Bir tekis taqsimotda Binar qidiruvdan ham ancha tez: O(log log n)! Faqat qiymatlar eksponentsial yoki keskin notekis tarqalganida O(n) ga tushishi mumkin."
      }
    },
    "steps": {
      "uz": [
        "Qidiruv oralig'i: `low = 0`, `high = n - 1`.",
        "`target` `A[low]` va `A[high]` oralig'idaligi tekshiriladi.",
        "Interpolyatsiya formulasi orqali `mid` baholanadi.",
        "Agar `A[mid] == target` bölsa: `mid` qaytariladi.",
        "Agar `A[mid] < target` bölsa: `low = mid + 1`, aks holda `high = mid - 1` qilib takrorlanadi."
      ]
    },
    "pros": {
      "uz": [
        "Bir tekis taqsimlangan katta to'plamlarda O(log log n) - binar qidiruvdan ham tez",
        "Katta hajmdagi raqamli ma'lumotlarda eng optimal yondashuv"
      ]
    },
    "cons": {
      "uz": [
        "Har qadamda hisoblash formulasi (ko'paytirish, bo'lish) murakkabroq",
        "Notekis taqsimlangan ma'lumotlarda O(n) gacha sekinlashishi mumkin"
      ]
    }
  },
  "open_addressing": {
    "title": {
      "uz": "Xeşlaş: Oçiq adreslaş usuli (Linear Probing)"
    },
    "concept": {
      "uz": "Oçiq adreslaş (Open Addressing) usulida barça elementlar töğridan-töğri xeş-jadvalning özida saqlanadi (qo'şimça zanjir yoki röyxat oçilmaydi). Agar element tuşişi kerak bölgan h(x) = x % tableSize katak band bölsa (kolliziya yuz bersa), keyingi kataklar ketma-ket (çiziqli: (h + i) % tableSize) tekşirilib, birinçi böş katakka joylaştiriladi. Jadval tölib qolsa (trials == tableSize), element qöşilmaydi."
    },
    "applications": {
      "uz": "1. Xotira keşini (CPU Cache) maksimal darajada tejovçi va körsatkiçlarga sarflanadigan ortiqça xotirani talab qilmaydigan tizimlar.\n2. Elementlar soni oldindan ma'lum bölgan qat'iy ölçamli yuqori unumli tizimlar (Embedded tizimlar, tarmoq marşrutizatorlari).\n3. Tezkor kalit-qiymat xotiralari va set/dict amallari (Python zamonaviy dict ichki arxitekturasi oçiq adreslaşga asoslangan)."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(n)",
      "space": "O(M)",
      "notes": {
        "uz": "Yuklama koeffitsiyenti (Load Factor α = n / tableSize) 0.7 dan past bölsa, qöşiş va qidiriş örtaça O(1) vaqt oladi. Jadval tölişi bilan klasterlaniş (Primary Clustering) tufayli tezlik O(n) gaça tüşişi mumkin."
      }
    },
    "steps": {
      "uz": [
        "Xeş indeks hisoblanadi: h = key % tableSize.",
        "Tekşiriş: hashtable[h] böşmi? Böş bölsa element şu katakka joylanadi.",
        "Kolliziya: Agar katak band bölsa, keyingi indeksga ötiladi: h = (h + 1) % tableSize.",
        "Qidiriş: h dan başlab kataklar ketma-ket tekşiriladi; element topilsa muvaffaqiyat, böş katak uçrasa element mavjud emas.",
        "Jadval tölişi: Agar trials == tableSize bölsa, jadval töla (No place) va element qabul qilinmaydi."
      ]
    },
    "pros": {
      "uz": [
        "Körsatkiçlar (pointers) va boğlangan röyxatlar uçun ortiqça xotira sarflanmaydi",
        "Keş xotiraga juda mos (ketma-ket massiv joylaşuvi sababli CPU Cache dan maksimal foydalanadi)",
        "Tuzilishi va dasturiy kodi juda ixcham va sodda"
      ]
    },
    "cons": {
      "uz": [
        "Birlamçi klasterlaniş (Primary Clustering) xavfi: band kataklar ketma-ket joylaşib qidirişni sekinlaştiradi",
        "Jadval ölçami qat'iy cheklangan — tölib qolganda yangi element qabul qilolmaydi",
        "Elementni öçiriş amali maxsus belgilarni (tombstone) talab qiladi"
      ]
    }
  },
  "dijkstra": {
    "title": {
      "uz": "Deykstra algoritmi (Dijkstra's Algorithm)"
    },
    "concept": {
      "uz": "Deykstra algoritmi — vaznli grafda bitta boshlang'ich tugundan boshqa barcha tugunlargacha bo'lgan eng qisqa (eng arzon) masofalarni topuvchi mashhur ochko'z (greedy) algoritmdir. Algoritm har bir qadamda ko'rilmagan tugunlar orasidan joriy masofasi eng kichigini tanlaydi va uning qo'shnilari orqali masofalarni bo'shashtiradi (relaxation: dist[v] = min(dist[v], dist[u] + weight)). Muhim shart: qirralar vazni manfiy bo'lmasligi kerak (w >= 0)."
    },
    "applications": {
      "uz": "1. GPS navigatsiya tizimlari va xaritalarda optimal yo'nalishni hisoblash (Google Maps, Waze, Yandex Maps).\n2. Kompyuter tarmoqlarida paketlarni marshrutlash protokollari (OSPF — Open Shortest Path First, IS-IS).\n3. Logistika, parvozlar jadvali va telekommunikatsiya tarmoqlarida minimal xarajatli yo'llarni aniqlash."
    },
    "complexity": {
      "timeBest": "O((V + E) log V)",
      "timeAvg": "O((V + E) log V)",
      "timeWorst": "O((V + E) log V)",
      "space": "O(V + E)",
      "notes": {
        "uz": "Prioritetli navbat (std::priority_queue / min-heap) yordamida vaqt murakkabligi O((V + E) log V) ni tashkil etadi. Agar oddiy massiv bilan bajarilsa O(V^2) bo'ladi."
      }
    },
    "steps": {
      "uz": [
        "Boshlang'ich tugun s masofasi dist[s] = 0, qolgan barcha tugunlar masofasi cheksizlik (INF) deb belgilanadi.",
        "Barcha tugunlar ko'rilmagan (unvisited) to'plamga kiritiladi.",
        "Ko'rilmagan tugunlar orasidan masofasi eng kichik bo'lgan u tuguni tanlanadi.",
        "u ning har bir qo'shnisi v uchun bo'shashtirish amali bajariladi: agar dist[u] + w(u, v) < dist[v] bo'lsa, dist[v] yangilanadi va prev[v] = u belgilanadi.",
        "u tuguni ko'rilgan deb belgilanadi va jarayon barcha tugunlar ko'rilguncha takrorlanadi."
      ]
    },
    "pros": {
      "uz": [
        "Manfiy bo'lmagan qirrali graflarda optimal eng qisqa yo'lni kafolatlangan holda topadi",
        "Prioritetli navbat bilan juda yuqori tezlikda ishlaydi",
        "Bitta boshlang'ich nuqtadan barcha tugunlarga masofalarni birdaniga hisoblaydi"
      ]
    },
    "cons": {
      "uz": [
        "Manfiy vaznli qirralar (negative edge weights) bo'lganda noto'g'ri natija beradi (bunday holda Bellman-Ford kerak)",
        "Katta o'lchamli zich graflarda xotira va prioritetli navbat operatsiyalari talab etiladi"
      ]
    }
  },
  "floyd_warshall": {
    "title": {
      "uz": "Floyd-Varşall algoritmi (All-Pairs Shortest Path)"
    },
    "concept": {
      "uz": "Floyd-Varşall algoritmi — yo'naltirilgan yoki yo'naltirilmagan vaznli grafda barcha juft tugunlar orasidagi eng qisqa masofalarni (All-Pairs Shortest Paths) topuvchi dinamik dasturlash algoritmidir. Asosiy g'oya: har bir oraliq k tugun uchun i dan j gacha bo'lgan yo'l k orqali o'tsa qisqaradimi yoki yo'qmi tekshiriladi: d[i][j] = min(d[i][j], d[i][k] + d[k][j]). Qirralar vazni manfiy bo'lishi mumkin, lekin manfiy sikl (negative cycle) bo'lmasligi kerak."
    },
    "applications": {
      "uz": "1. Tarmoqlarda barcha tugunlararo to'liq masofalar matritsasini bir marta hisoblab qo'yish.\n2. Graflarda transitiv yopilishni (Transitive Closure / Roy-Warshall algoritmi) aniqlash.\n3. Grafda manfiy sikl (negative weight cycle) bor-yo'qligini tekshirish (d[i][i] < 0 bo'lsa).\n4. Shaharlararo barcha transport masofalari jadvalini tuzish."
    },
    "complexity": {
      "timeBest": "O(V^3)",
      "timeAvg": "O(V^3)",
      "timeWorst": "O(V^3)",
      "space": "O(V^2)",
      "notes": {
        "uz": "Uchta ichma-ich sikl sababli har doim O(V^3) vaqt oladi. Xotira matritsa uchun O(V^2)."
      }
    },
    "steps": {
      "uz": [
        "Masofalar matritsasi d[V][V] yaratiladi: agar i dan j ga qirra bo'lsa d[i][j] = vazn, o'ziga masofa d[i][i] = 0, qolganlar cheksizlik (INF).",
        "Oraliq tugun k ni 0 dan V-1 gacha o'zgartiruvchi tashqi sikl boshlanadi.",
        "Boshlang'ich i va oxirgi j tugunlar bo'yicha ichki sikllarda taqqoslanadi: d[i][j] = min(d[i][j], d[i][k] + d[k][j]).",
        "Agar d[i][k] != INF va d[k][j] != INF bo'lsa va ularning yig'indisi d[i][j] dan kichik bo'lsa, d[i][j] yangilanadi.",
        "3 ta sikl yakunlangach, d matritsasi barcha juftliklar orasidagi minimal masofalarni o'zida saqlaydi."
      ]
    },
    "pros": {
      "uz": [
        "Dasturiy kodi nihoyatda ixcham va sodda (atigi 4-5 qatorli ichma-ich sikl)",
        "Manfiy vaznli qirralar mavjud bo'lganda ham to'g'ri ishlaydi",
        "Grafdagi barcha juftliklar masofasini birdaniga hisoblab beradi"
      ]
    },
    "cons": {
      "uz": [
        "O(V^3) kubik vaqt murakkabligi sababli tugunlar soni ko'p (V > 500) bo'lgan graflarda sekin ishlaydi",
        "Manfiy sikl (negative cycle) mavjud bo'lsa to'g'ri ishlamaydi"
      ]
    }
  }
};
