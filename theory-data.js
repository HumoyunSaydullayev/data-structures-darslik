const DSA_THEORY = {
  "singly": {
    "title": {
      "uz": "Bir bog'lamli ro'yxat (Singly Linked List)",
      "en": "Singly Linked List",
      "ru": "Односвязный список"
    },
    "concept": {
      "uz": "Bir bog'lamli ro'yxat — har bir elementi (tugun/node) o'zida qiymat (data) va keyingi elementga ko'rsatkichni (next pointer) saqlaydigan chiziqli dinamik ma'lumotlar tuzilmasidir. Massivdan farqli o'laroq, elementlar xotirada ketma-ket joylashishi shart emas; har bir tugun dinamik xotiradan (Heap) alohida ajratiladi.",
      "en": "A singly linked list is a linear dynamic data structure where each element (node) contains data and a pointer to the next node. Unlike arrays, nodes are not stored in contiguous memory locations; each node is dynamically allocated in heap memory.",
      "ru": "Односвязный список — линейная динамическая структура данных, где каждый элемент (узел) хранит данные и указатель на следующий узел. В отличие от массивов, элементы не обязаны располагаться в непрерывной памяти; каждый узел выделяется в куче (heap)."
    },
    "applications": {
      "uz": "1. Xotira hajmi oldindan noma'lum bo'lgan dinamik ro'yxatlarni yaratishda.\n2. Boshqa ma'lumotlar tuzilmalari (Stek, Navbat, Xesh-jadvallarda zanjirlash) asosiy bazasi sifatida.\n3. Xotiraning ketma-ket (uzluksiz) bo'lmagan bo'sh kataklaridan maksimal darajada unumli foydalanishda.",
      "en": "1. Dynamic collections where total size is unknown beforehand.\n2. Foundational building block for Stacks, Queues, and Hash Table separate chaining.\n3. Efficient memory utilization when contiguous memory blocks are unavailable.",
      "ru": "1. Создание динамических коллекций, когда размер заранее неизвестен.\n2. Базовый строительный блок для реализации Стеков, Очередей и хеш-таблиц (метод цепочек).\n3. Эффективное использование фрагментированной памяти."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(n)",
      "timeWorst": "O(n)",
      "space": "O(n)",
      "notes": {
        "uz": "Ro'yxat boshiga element qo'shish va olish O(1) o'zgarmas vaqt oladi. Oxiriga qo'shish yoki ixtiyoriy elementni qidirish butun ro'yxat bo'ylab siljishni talab qilgani uchun O(n) vaqt oladi.",
        "en": "Insertion/deletion at head is O(1). Access or search takes O(n) as traversal from head is required.",
        "ru": "Вставка и удаление в начало выполняются за O(1). Поиск и доступ по индексу требуют O(n) из-за последовательного обхода."
      }
    },
    "steps": {
      "uz": [
        "Yangi element uchun dinamik xotiradan `Node` ajratiladi va unga qiymat yoziladi.",
        "Boshiga qo'shishda: `newNode->next = head; head = newNode;` amali bajariladi.",
        "Oxiriga qo'shishda: `head`dan boshlab `curr->next == nullptr` bo'lguncha siljib, so'nggi ko'rsatkich yangi tugunga ulanadi.",
        "O'chirishda: topilgan tugunning ko'rsatkichi chetlab o'tiladi va `delete` bilan xotira tozalanadi."
      ],
      "en": [
        "Allocate dynamic memory for new node and assign its value.",
        "Head insertion: point `newNode->next` to `head`, then update `head = newNode`.",
        "Tail insertion: traverse to the last node (`curr->next == nullptr`) and attach `curr->next = newNode`.",
        "Deletion: bypass target node via predecessor's next pointer and free memory using `delete`."
      ],
      "ru": [
        "Выделяется память под новый узел и записывается значение.",
        "Вставка в начало: `newNode->next = head; head = newNode;`.",
        "Вставка в конец: обход списка до последнего узла и привязка `curr->next = newNode`.",
        "Удаление: указатель предыдущего узла перенаправляется в обход удаляемого, память освобождается (`delete`)."
      ]
    },
    "pros": {
      "uz": [
        "O'lchami cheklanmagan, dinamik kengayadi",
        "Boshiga element qo'shish O(1) chaqmoqdek tez",
        "Xotirani oldindan behuda zaxiralamaydi"
      ],
      "en": [
        "Dynamic size with no pre-allocation",
        "Instant O(1) insertion/deletion at head",
        "Flexible non-contiguous memory allocation"
      ],
      "ru": [
        "Динамический размер без фиксированного лимита",
        "Мгновенная вставка/удаление в начало O(1)",
        "Гибкое использование фрагментированной памяти"
      ]
    },
    "cons": {
      "uz": [
        "Indeks orqali to'g'ridan-to'g'ri kirish (random access) yo'q",
        "Har bir tugun uchun ko'rsatkich xotirasi (pointer overhead) talab qilinadi",
        "Faqat bir tomonga (oldinga) harakatlanish mumkin"
      ],
      "en": [
        "No random access by index (requires sequential traversal)",
        "Extra memory overhead for pointer per node",
        "Can only traverse in forward direction"
      ],
      "ru": [
        "Нет прямого доступа по индексу (O(n) для доступа)",
        "Дополнительный расход памяти на указатели",
        "Обход возможен только в одном направлении (вперед)"
      ]
    }
  },
  "doubly": {
    "title": {
      "uz": "Ikki bog'lamli ro'yxat (Doubly Linked List)",
      "en": "Doubly Linked List",
      "ru": "Двусвязный список"
    },
    "concept": {
      "uz": "Ikki bog'lamli ro'yxat — har bir tuguni o'z qiymatidan tashqari ikkita ko'rsatkich saqlaydigan tuzilma: keyingi tugunga (`next`) va oldingi tugunga (`prev`). Bu ro'yxat bo'ylab ham oldinga, ham orqaga erkin harakatlanish (bidirectional traversal) imkonini beradi.",
      "en": "A doubly linked list is a linear data structure where each node contains data and two pointers: one to the next node (`next`) and one to the previous node (`prev`), allowing full bidirectional traversal.",
      "ru": "Двусвязный список — структура данных, в которой каждый узел содержит данные и два указателя: на следующий (`next`) и на предыдущий (`prev`) узлы, что позволяет перемещаться в обоих направлениях."
    },
    "applications": {
      "uz": "1. Veb-brauzerlar tarixi (\"Oldinga\" va \"Orqaga\" tugmalari boshqaruvi).\n2. Musiqa va media pleyerlarda treklar ro'yxati (oldingi/keyingi qo'shiq).\n3. Matn muharrirlari (kursor boshqaruvi va tahrirlash buferi).\n4. LRU Cache (Eng kam ishlatilgan kesh) algoritmlarida O(1) da tugunlarni ko'chirish.",
      "en": "1. Web browser back and forward navigation history.\n2. Media players playlist navigation (previous / next track).\n3. Text editors cursor movement and buffer navigation.\n4. LRU Cache implementations requiring O(1) node relocation.",
      "ru": "1. История веб-браузера (навигация «Вперед» и «Назад»).\n2. Плейлисты медиаплееров (следующий/предыдущий трек).\n3. Текстовые редакторы (навигация курсора и буфер).\n4. Реализация LRU-кеша с перемещением узлов за O(1)."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(n)",
      "timeWorst": "O(n)",
      "space": "O(n)",
      "notes": {
        "uz": "Boshiga va oxiriga qo'shish/o'chirish O(1) vaqt oladi. Berilgan ko'rsatkichli tugunni o'chirish ham O(1), chunki oldingi tugun ko'rsatkichi allaqachon mavjud.",
        "en": "Insertions and deletions at head/tail take O(1). Deleting a given node is O(1) since `prev` pointer is readily available.",
        "ru": "Вставка и удаление в начало/конец за O(1). Удаление заданного узла O(1), так как доступен указатель `prev`."
      }
    },
    "steps": {
      "uz": [
        "Yangi `DlistNode` yaratilib `data`, `prev`, `next` initsializatsiya qilinadi.",
        "Boshiga qo'shishda: `newNode->next = head; head->prev = newNode; head = newNode;`.",
        "O'rtaga qo'shishda: to'rtta ko'rsatkich yangilanadi (`newNode->next`, `newNode->prev`, `curr->next`, `curr->next->prev`).",
        "O'chirishda: qo'shni tugunlar to'g'ridan-to'g'ri bir-biriga bog'lanadi va xotira ozod etiladi."
      ],
      "en": [
        "Create new `DlistNode` and initialize its `data`, `prev`, and `next`.",
        "Head insertion: `newNode->next = head; head->prev = newNode; head = newNode;`.",
        "Middle insertion: update 4 pointers (`newNode->next`, `newNode->prev`, `curr->next`, `next->prev`).",
        "Deletion: cross-link neighboring nodes directly and free the node."
      ],
      "ru": [
        "Создание нового `DlistNode` и инициализация `data`, `prev`, `next`.",
        "Вставка в начало: `newNode->next = head; head->prev = newNode; head = newNode;`.",
        "Вставка в середину: перенаправление 4 указателей между узлами.",
        "Удаление: взаимная привязка соседей и освобождение памяти."
      ]
    },
    "pros": {
      "uz": [
        "Ikkala yo'nalishda (oldinga va orqaga) o'tish imkoniyati",
        "Tugun o'chirish tezroq (oldingi tugunni qidirish shart emas)",
        "Oxiridan boshlab qidirish mumkin"
      ],
      "en": [
        "Bidirectional traversal (forward and backward)",
        "O(1) deletion when node pointer is given",
        "Can traverse from tail backward"
      ],
      "ru": [
        "Двунаправленный обход (вперед и назад)",
        "Быстрое удаление узла за O(1) без поиска предка",
        "Возможность обхода с конца"
      ]
    },
    "cons": {
      "uz": [
        "Har bir tugun 2 ta ko'rsatkich saqlagani uchun ko'proq xotira sarflaydi",
        "Ko'rsatkichlarni yangilash algoritmi ko'proq e'tibor talab qiladi"
      ],
      "en": [
        "Higher memory footprint (two pointers per node)",
        "More pointer manipulations required for every operation"
      ],
      "ru": [
        "Увеличенный расход памяти (два указателя на узел)",
        "Более сложная логика обновления указателей"
      ]
    }
  },
  "static_stack": {
    "title": {
      "uz": "Statik massiv asosidagi stek (Static Array Stack)",
      "en": "Static Array-based Stack",
      "ru": "Стек на основе статического массива"
    },
    "concept": {
      "uz": "Stek — LIFO (Last-In, First-Out: \"Oxirgi kirgan — birinchi chiqadi\") tamoyiliga asoslangan cheklangan kirishli chiziqli to'plamdir. Statik massiv asosidagi stekda xotira kompilyatsiya vaqtida qat'iy o'lchamda ajratiladi va barcha amallar `top` indeksi orqali bajariladi.",
      "en": "A stack is a linear data structure operating under the LIFO (Last-In, First-Out) principle. In a static array stack, memory is pre-allocated at compile-time with a fixed maximum capacity, and all operations occur at the `top` index.",
      "ru": "Стек — структура данных, работающая по принципу LIFO («последним пришел — первым ушел»). В статическом стеке память выделяется фиксированного размера, а операции выполняются через индекс вершины `top`."
    },
    "applications": {
      "uz": "1. Mikrokontrollerlar va cheklangan xotirali mikrotizimlar (Embedded C).\n2. Stek chuqurligi aniq va qat'iy chegaralangan real vaqt tizimlari (RTOS).\n3. Algoritmik ifodalarni baholash va tekshirish (qavslar balansi).",
      "en": "1. Embedded systems and microcontrollers with rigid memory boundaries.\n2. Real-time operating systems where maximum stack depth is mathematically proven.\n3. Simple expression syntax validation and delimiter matching.",
      "ru": "1. Микроконтроллеры и встроенные системы с жестким лимитом памяти.\n2. Системы реального времени с гарантированной максимальной глубиной стека.\n3. Проверка парности скобок и синтаксический анализ выражений."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(1)",
      "space": "O(CAPACITY)",
      "notes": {
        "uz": "Barcha asosiy amallar (Push, Pop, Peek, IsEmpty, IsFull) doimiy O(1) o'zgarmas vaqt oladi. Xotira oldindan zaxiralangan.",
        "en": "All core operations (Push, Pop, Peek, IsEmpty, IsFull) run in deterministic O(1) time.",
        "ru": "Все базовые операции (Push, Pop, Peek, IsEmpty, IsFull) выполняются за детерминированное O(1) время."
      }
    },
    "steps": {
      "uz": [
        "Boshlang'ich holatda `top = -1` belgilanadi.",
        "Push(x): `top == MAX - 1` ekanligi tekshiriladi; agar to'lmagan bo'lsa `top++` va `arr[top] = x`.",
        "Pop(): `top == -1` (bo'shlik) tekshiriladi; agar element bo'lsa `val = arr[top]` olinadi va `top--`.",
        "Peek(): eng yuqoridagi `arr[top]` qiymati o'chirmasdan qaytariladi."
      ],
      "en": [
        "Initialize stack with `top = -1`.",
        "Push(x): check for overflow (`top == MAX - 1`). If space available: `arr[++top] = x`.",
        "Pop(): check for underflow (`top == -1`). If valid: return `arr[top--]`.",
        "Peek(): inspect top value `arr[top]` without modifying `top`."
      ],
      "ru": [
        "Начальная инициализация `top = -1`.",
        "Push(x): проверка переполнения (`top == MAX - 1`). Если есть место: `arr[++top] = x`.",
        "Pop(): проверка пустоты (`top == -1`). Если не пуст: возвращается `arr[top--]`.",
        "Peek(): просмотр значения `arr[top]` без его удаления."
      ]
    },
    "pros": {
      "uz": [
        "Barcha amallar kafolatlangan O(1) tezlikda",
        "Dinamik xotira ajratish (overhead) yo'q",
        "Xotira fragmentatsiyasi sodir bo'lmaydi"
      ],
      "en": [
        "Deterministic O(1) execution for all primitives",
        "Zero dynamic memory management overhead",
        "No heap fragmentation"
      ],
      "ru": [
        "Гарантированное время O(1) для всех операций",
        "Отсутствие накладных расходов кучи",
        "Нет фрагментации памяти"
      ]
    },
    "cons": {
      "uz": [
        "Sig'imi qat'iy cheklangan (Stack Overflow xavfi)",
        "Bo'sh qolgan kataklar uchun xotira behuda band bo'ladi"
      ],
      "en": [
        "Fixed capacity limit (risk of Stack Overflow)",
        "Unused capacity wastes allocated memory"
      ],
      "ru": [
        "Фиксированный размер (опасность Stack Overflow)",
        "Неиспользуемые ячейки резервируют память впустую"
      ]
    }
  },
  "dynamic_stack": {
    "title": {
      "uz": "Dinamik massiv asosidagi stek (Dynamic Array Stack)",
      "en": "Dynamic Array-based Stack",
      "ru": "Стек на основе динамического массива"
    },
    "concept": {
      "uz": "Dinamik massiv asosidagi stek — xotirani heapda saqlovchi va massiv to'lib qolganda o'z sig'imini avtomatik 2 barobarga kengaytiruvchi (double capacity) moslashuvchan LIFO tuzilmasi. C++ dagi `std::vector` aynan shu tamoyilda ishlaydi.",
      "en": "A dynamic array stack allocates storage on the heap and automatically doubles its capacity when full. This geometric expansion yields amortized O(1) insertions, matching C++ `std::vector`.",
      "ru": "Стек на основе динамического массива хранит элементы в куче и при переполнении автоматически удваивает емкость. Амортизированная сложность вставки равна O(1), аналогично C++ `std::vector`."
    },
    "applications": {
      "uz": "1. Dasturiy ta'minotlarda \"Undo/Redo\" (Bekor qilish/Qaytarish) jurnallari.\n2. Dasturiy ta'minot kompilyatorlarida sintaksis tahlili va qavslar mosligi.\n3. Arifmetik ifodalarni hisoblash (Shunting-yard algoritmi).",
      "en": "1. Undo / Redo history tracking in desktop and web editors.\n2. Syntax parsing and compiler call tree evaluation.\n3. Reverse Polish Notation (RPN) arithmetic calculators.",
      "ru": "1. Журнал отмены и повтора действий (Undo / Redo) в редакторах.\n2. Синтаксический анализ и трансляция выражений в компиляторах.\n3. Вычисление выражений в обратной польской нотации (RPN)."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(n)",
      "space": "O(n)",
      "notes": {
        "uz": "Push amali o'rtacha (amortizatsiyalangan) O(1) vaqt oladi. Faqat sig'im to'lib 2 barobar oshirish va elementlarni ko'chirish paytida bir martalik O(n) vaqt talab etiladi.",
        "en": "Push has amortized O(1) complexity. The worst-case O(n) occurs only during geometric resize and memory copy.",
        "ru": "Вставка имеет амортизированную сложность O(1). Худший случай O(n) возникает только при удвоении массива и копировании элементов."
      }
    },
    "steps": {
      "uz": [
        "Boshlang'ich `capacity = 1` yoki kichik son bilan massiv yaratiladi.",
        "Push paytida agar `top == capacity - 1` bo'lsa, `capacity * 2` o'lchamli yangi massiv ajratiladi.",
        "Eski elementlar yangi massivga ko'chiriladi va eski xotira tozalanadi (`delete[]`).",
        "Yangi element joylashtiriladi va `top++` qilinadi."
      ],
      "en": [
        "Start with initial `capacity` (e.g. 1 or 4).",
        "On push, if `top == capacity - 1`, allocate new array with `capacity * 2`.",
        "Copy elements to the new buffer and release the old memory via `delete[]`.",
        "Place the new element and increment `top`."
      ],
      "ru": [
        "Инициализация с начальной емкостью (например, 1 или 4).",
        "При Push, если `top == capacity - 1`, выделяется новый массив размера `capacity * 2`.",
        "Элементы копируются в новый буфер, старая память освобождается (`delete[]`).",
        "Новый элемент записывается на вершину, `top` увеличивается."
      ]
    },
    "pros": {
      "uz": [
        "Elementlar soni oldindan cheklanmagan",
        "Kesh xotira (CPU cache) bilan a'lo darajada moslashadi",
        "Amortizatsiyalangan O(1) yuqori tezlik"
      ],
      "en": [
        "Unbounded capacity (grows on demand)",
        "Cache-friendly continuous memory layout",
        "Amortized O(1) average time"
      ],
      "ru": [
        "Неограниченная емкость (растет по требованию)",
        "Локальность данных в кэше процессора",
        "Амортизированная скорость O(1)"
      ]
    },
    "cons": {
      "uz": [
        "Xotirani 2 barobar oshirish paytida bir martalik kechikish O(n)",
        "Hajmi oshganda xotiraning ma'lum qismi zaxirada qoladi"
      ],
      "en": [
        "Occasional O(n) latency spike during buffer resizing",
        "Over-allocation leaves some unused trailing space"
      ],
      "ru": [
        "Периодическая задержка O(n) при изменении размера",
        "Избыточное выделение памяти под резерв"
      ]
    }
  },
  "linked_stack": {
    "title": {
      "uz": "Ro'yxat asosidagi stek (Linked List Stack)",
      "en": "Linked List-based Stack",
      "ru": "Стек на основе связного списка"
    },
    "concept": {
      "uz": "Ro'yxat asosidagi stek — bir bog'lamli ro'yxat tugunlari orqali qurilgan LIFO tuzilmasi. Har bir yangi element ro'yxat boshiga qo'shiladi (`top`), olish amali ham aynan birinchi tugundan bajariladi. Hech qanday massiv o'lchamini qayta o'zgartirish talab etilmaydi.",
      "en": "A linked list stack builds a LIFO collection from singly linked nodes. Push prepends a new node to the head (`top`), and Pop removes the head node. No resizing or copying is ever required.",
      "ru": "Стек на связном списке реализует LIFO с помощью узлов. Push добавляет новый узел в начало (`top`), а Pop удаляет первый узел. Изменение размера массива никогда не требуется."
    },
    "applications": {
      "uz": "1. Operatsion tizimlarda xotira bloklari fragmentatsiyalashgan sharoitlarda chaqiruvlar steki.\n2. Rekursiv algoritmlarni cheksiz xotira imkoniyati bilan iterativ modellashtirish.\n3. Har bir amali qat'iy kechikishsiz (zero-latency spike) bo'lishi talab etiladigan tizimlar.",
      "en": "1. Call-stack emulation in memory-fragmented runtime environments.\n2. Deep iterative simulations of recursive algorithms.\n3. Real-time environments where latency spikes from resizing cannot be tolerated.",
      "ru": "1. Эмуляция стека вызовов в условиях фрагментированной памяти.\n2. Глубокое итеративное моделирование рекурсивных алгоритмов.\n3. Системы, где недопустимы задержки от перераспределения массивов."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(1)",
      "space": "O(n)",
      "notes": {
        "uz": "Har bitta Push va Pop amali har doim qat'iy O(1) vaqt oladi, hech qanday massiv kengayishi yoki ko'chirishlar bo'lmaydi.",
        "en": "Every Push and Pop runs in deterministic O(1) time without resize operations.",
        "ru": "Каждая операция Push и Pop выполняется за строгое время O(1) без масштабирования."
      }
    },
    "steps": {
      "uz": [
        "Push(x): Yangi tugun yaratiladi: `Node *newNode = new Node{x, top}; top = newNode;`.",
        "Pop(): `Node *temp = top; val = temp->data; top = top->next; delete temp;`.",
        "Peek(): `top->data` tekshiriladi.",
        "Tozalash: ro'yxat to'liq bo'shaguncha ketma-ket `Pop` qilinadi."
      ],
      "en": [
        "Push(x): Allocate node: `Node *newNode = new Node{x, top}; top = newNode;`.",
        "Pop(): `Node *temp = top; val = temp->data; top = top->next; delete temp;`.",
        "Peek(): Inspect `top->data`.",
        "Clear: sequentially free nodes until `top == nullptr`."
      ],
      "ru": [
        "Push(x): Создание узла: `Node *newNode = new Node{x, top}; top = newNode;`.",
        "Pop(): `Node *temp = top; val = temp->data; top = top->next; delete temp;`.",
        "Peek(): Просмотр значения `top->data`.",
        "Очистка: последовательное удаление узлов до `top == nullptr`."
      ]
    },
    "pros": {
      "uz": [
        "Har bir Push amali aniq O(1) (kechikishlarsiz)",
        "Faqat mavjud elementlar sonicha xotira ajratiladi",
        "Oldindan sig'im belgilash talab etilmaydi"
      ],
      "en": [
        "Strict O(1) for every single push (no latency spikes)",
        "Allocates memory strictly proportional to current count",
        "No predefined capacity limit"
      ],
      "ru": [
        "Строгое O(1) для каждой операции (без скачков задержки)",
        "Память расходуется строго под текущее число элементов",
        "Нет фиксированного лимита"
      ]
    },
    "cons": {
      "uz": [
        "Har bir tugun uchun qo'shimcha ko'rsatkich xotirasi sarflanadi",
        "Kesh lokalligi massivga nisbatan pastroq"
      ],
      "en": [
        "Pointer overhead per node (`sizeof(Node*)`)",
        "Poorer CPU cache locality compared to contiguous arrays"
      ],
      "ru": [
        "Накладные расходы на указатели в каждом узле",
        "Худшая локальность в кэше процессора"
      ]
    }
  },
  "static_queue": {
    "title": {
      "uz": "Statik siklik navbat (Static Circular Queue)",
      "en": "Static Circular Queue",
      "ru": "Статическая циклическая очередь"
    },
    "concept": {
      "uz": "Statik siklik navbat — FIFO (First-In, First-Out: \"Birinchi kirgan — birinchi chiqadi\") tamoyilida ishlovchi, massiv oxiriga yetganda indeksni modul arifmetikasi (`(rear + 1) % size`) orqali yana 0-o'ringa aylantiruvchi halqasimon buferdir. Bu oddiy massivli navbatdagi elementlarni surish muammosini to'liq yo'qotadi.",
      "en": "A static circular queue implements FIFO using a ring buffer. By employing modulo arithmetic (`(rear + 1) % capacity`), the end wraps around to the beginning, solving the false-overflow shifting flaw of naive array queues.",
      "ru": "Статическая циклическая очередь реализует FIFO на основе кольцевого буфера. За счет модульной арифметики (`(rear + 1) % capacity`) конец соединяется с началом, устраняя необходимость сдвига элементов."
    },
    "applications": {
      "uz": "1. Printerga yuborilgan hujjatlar navbati (Print Spooler).\n2. CPU jarayonlarini rejalashtirish (Round Robin algoritmi).\n3. Tarmoq routerlarida paketlar buferi va audio/video oqimini buferlash.",
      "en": "1. Printer spooling and hardware interrupt request queues.\n2. Round Robin CPU process scheduling in operating systems.\n3. Network router packet buffers and multimedia streaming.",
      "ru": "1. Очередь печати принтера (Print Spooler) и аппаратные прерывания.\n2. Планирование процессов в ОС (алгоритм Round Robin).\n3. Буфер сетевых пакетов в маршрутизаторах и потоковое мультимедиа."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(1)",
      "space": "O(CAPACITY)",
      "notes": {
        "uz": "Enqueue (qo'shish) va Dequeue (olish) amallari qat'iy O(1) o'zgarmas vaqtda bajariladi.",
        "en": "Both Enqueue and Dequeue execute in guaranteed O(1) constant time.",
        "ru": "Операции Enqueue и Dequeue выполняются за гарантированное O(1) время."
      }
    },
    "steps": {
      "uz": [
        "Boshlang'ich holatda `front = 0`, `rear = -1`, `count = 0`.",
        "Enqueue(x): `count == capacity` (Queue Overflow) tekshiriladi; `rear = (rear + 1) % capacity; arr[rear] = x; count++;`.",
        "Dequeue(): `count == 0` (Queue Underflow) tekshiriladi; `val = arr[front]; front = (front + 1) % capacity; count--;`.",
        "Front(): `arr[front]` o'chirmasdan ko'riladi."
      ],
      "en": [
        "Initialize `front = 0`, `rear = -1`, `count = 0`.",
        "Enqueue(x): if `count == capacity` report overflow; else `rear = (rear + 1) % capacity; arr[rear] = x; count++;`.",
        "Dequeue(): if `count == 0` report underflow; else `val = arr[front]; front = (front + 1) % capacity; count--;`.",
        "Front(): inspect `arr[front]`."
      ],
      "ru": [
        "Инициализация `front = 0`, `rear = -1`, `count = 0`.",
        "Enqueue(x): проверка переполнения; `rear = (rear + 1) % capacity; arr[rear] = x; count++;`.",
        "Dequeue(): проверка пустоты; `val = arr[front]; front = (front + 1) % capacity; count--;`.",
        "Front(): просмотр первого элемента `arr[front]`."
      ]
    },
    "pros": {
      "uz": [
        "Doimiy O(1) yuqori tezlik",
        "Xotirani surish (shifting) talab qilinmaydi",
        "Qat'iy xotira sarfi"
      ],
      "en": [
        "Deterministic O(1) speed for both ends",
        "No array shifting required",
        "Predictable bounded memory usage"
      ],
      "ru": [
        "Детерминированная скорость O(1)",
        "Не требуется сдвиг элементов",
        "Предсказуемый фиксированный расход памяти"
      ]
    },
    "cons": {
      "uz": [
        "Hajmi cheklangan (Queue Overflow xavfi)",
        "Massiv sig'imi oldindan belgilanishi shart"
      ],
      "en": [
        "Bounded capacity (risk of overflow)",
        "Fixed upper limit must be defined in advance"
      ],
      "ru": [
        "Ограниченная емкость (опасность переполнения)",
        "Размер должен быть известен заранее"
      ]
    }
  },
  "dynamic_queue": {
    "title": {
      "uz": "Dinamik siklik navbat (Dynamic Circular Queue)",
      "en": "Dynamic Circular Queue",
      "ru": "Динамическая циклическая очередь"
    },
    "concept": {
      "uz": "Dinamik siklik navbat — siklik bufer tamoyilida ishlaydi, ammo massiv to'lgan paytda sig'imini 2 barobar oshirib, elementlarni yangi massivga tartib bilan qayta ko'chiradi. Bu sig'im cheklovini yo'qotadi.",
      "en": "A dynamic circular queue blends a ring buffer with geometric capacity scaling. When full, it allocates double capacity and unwraps the circular segments into a linear sequence.",
      "ru": "Динамическая циклическая очередь сочетает кольцевой буфер с автоматическим масштабированием. При переполнении емкость удваивается, а разорванные кольцевые сегменты аккуратно распрямляются."
    },
    "applications": {
      "uz": "1. Serverlarda kiruvchi HTTP so'rovlar navbati.\n2. Xabarlar brokerlari (RabbitMQ, Kafka) buferlari.\n3. Asinxron JavaScript Event Loop hodisalar navbati.",
      "en": "1. Web server incoming HTTP connection queues.\n2. Message broker buffers (RabbitMQ, Kafka in-memory channels).\n3. Asynchronous runtime event loop queues.",
      "ru": "1. Очередь входящих HTTP-запросов на веб-серверах.\n2. Буферы брокеров сообщений (RabbitMQ, Kafka).\n3. Очередь задач в асинхронном Event Loop."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(n)",
      "space": "O(n)",
      "notes": {
        "uz": "Enqueue o'rtacha O(1) amortizatsiyalangan tezlikda ishlaydi. Qayta o'lchash paytida O(n) vaqt sarflanadi.",
        "en": "Enqueue runs in amortized O(1). Resizing takes O(n) during buffer migration.",
        "ru": "Enqueue работает за амортизированное O(1). Перераспределение памяти занимает O(n)."
      }
    },
    "steps": {
      "uz": [
        "Navbat to'lganda (`count == capacity`), yangi `2 * capacity` massiv ajratiladi.",
        "`front`dan boshlab `count` ta element yangi massivning 0 dan boshlanuvchi kataklariga ko'chiriladi.",
        "`front = 0`, `rear = count - 1` qilinadi va eski xotira o'chiriladi.",
        "Yangi element navbat oxiriga qo'shiladi."
      ],
      "en": [
        "When full (`count == capacity`), allocate new array of size `2 * capacity`.",
        "Copy `count` elements in logical sequence from `front` into indices `0 .. count - 1`.",
        "Reset `front = 0`, `rear = count - 1`, and free old storage.",
        "Enqueue the incoming item at `rear + 1`."
      ],
      "ru": [
        "При переполнении выделяется массив размера `2 * capacity`.",
        "Элементы копируются последовательно от `front` в ячейки `0 .. count - 1`.",
        "Сброс `front = 0`, `rear = count - 1`, освобождение старой памяти.",
        "Добавление нового элемента в конец."
      ]
    },
    "pros": {
      "uz": [
        "Hajmi cheklanmagan, dinamik kengayadi",
        "Doimiy yuqori o'rtacha tezlik O(1)",
        "Kesh-xotiraga mos keluvchi massiv tuzilmasi"
      ],
      "en": [
        "No capacity ceiling (expands seamlessly)",
        "Fast amortized O(1) throughput",
        "Array cache locality"
      ],
      "ru": [
        "Нет ограничения по емкости",
        "Высокая амортизированная скорость O(1)",
        "Хорошая локальность в кэше"
      ]
    },
    "cons": {
      "uz": [
        "Kengayish paytida O(n) kechikish yuzaga keladi",
        "Qayta joylashtirish kodi murakkabroq"
      ],
      "en": [
        "Occasional O(n) reallocation pause",
        "More complex pointer unwrapping logic"
      ],
      "ru": [
        "Задержка O(n) в момент расширения",
        "Сложная логика «распрямления» сегментов кольца"
      ]
    }
  },
  "linked_queue": {
    "title": {
      "uz": "Ro'yxat asosidagi navbat (Linked List Queue)",
      "en": "Linked List-based Queue",
      "ru": "Очередь на основе связного списка"
    },
    "concept": {
      "uz": "Bog'lamli ro'yxatli navbat — `front` (boshi) va `rear` (oxiri) ko'rsatkichlariga ega bo'lgan bir bog'lamli ro'yxat. Yangi elementlar har doim `rear` ko'rsatkichi orqali ro'yxat oxiriga qo'shiladi, navbatdan chiqarish esa `front` orqali boshidan amalga oshiriladi.",
      "en": "A linked list queue maintains `front` and `rear` pointers on a singly linked list. Items enqueue at the `rear` and dequeue from the `front`, eliminating memory reallocation spikes.",
      "ru": "Очередь на связном списке использует указатели `front` и `rear`. Добавление выполняется в `rear`, удаление — из `front`, исключая задержки на расширение буфера."
    },
    "applications": {
      "uz": "1. Kenglik bo'yicha qidiruv (BFS - Breadth-First Search) algoritmlarida cho'qqilar navbati.\n2. Operatsion tizim semaforlari va bloklangan jarayonlar kutish zanjiri.\n3. Har bir element qo'shilishi aniq va bir xil vaqt olishi lozim bo'lgan real-time tizimlar.",
      "en": "1. Breadth-First Search (BFS) graph and tree traversals.\n2. OS semaphore blocking queues and mutex wait chains.\n3. Hard real-time systems requiring deterministic latency per insertion.",
      "ru": "1. Очередь вершин в поиске в ширину (BFS) по графам и деревьям.\n2. Очередь ожидания семафоров и мьютексов в ОС.\n3. Системы жесткого реального времени без задержек расширения."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(1)",
      "space": "O(n)",
      "notes": {
        "uz": "Ikkala amal (Enqueue va Dequeue) kafolatlangan O(1) vaqtda bajariladi.",
        "en": "Both Enqueue and Dequeue execute in guaranteed O(1) time.",
        "ru": "Обе операции Enqueue и Dequeue выполняются за строгое O(1)."
      }
    },
    "steps": {
      "uz": [
        "Enqueue(x): `Node *newNode = new Node{x, nullptr};` yaratiladi.",
        "Agar navbat bo'sh bo'lsa, `front = rear = newNode;` bo'ladi.",
        "Aks holda `rear->next = newNode; rear = newNode;` qilinadi.",
        "Dequeue(): `temp = front; front = front->next; delete temp;`."
      ],
      "en": [
        "Enqueue(x): create `Node *newNode = new Node{x, nullptr};`.",
        "If queue empty: `front = rear = newNode;`.",
        "Else: `rear->next = newNode; rear = newNode;`.",
        "Dequeue(): `temp = front; front = front->next; delete temp;`."
      ],
      "ru": [
        "Enqueue(x): создание узла `Node *newNode = new Node{x, nullptr};`.",
        "Если очередь пуста: `front = rear = newNode;`.",
        "Иначе: `rear->next = newNode; rear = newNode;`.",
        "Dequeue(): `temp = front; front = front->next; delete temp;`."
      ]
    },
    "pros": {
      "uz": [
        "Har bir amal qat'iy O(1) (kechikishlarsiz)",
        "Oldindan xotira zaxiralash talab etilmaydi",
        "Cheksiz hajm"
      ],
      "en": [
        "Strict O(1) deterministic latency for every item",
        "Zero pre-allocated memory waste",
        "Unbounded capacity"
      ],
      "ru": [
        "Строгое детерминированное O(1) без скачков задержки",
        "Нет напрасно зарезервированной памяти",
        "Неограниченная емкость"
      ]
    },
    "cons": {
      "uz": [
        "Har bir tugun uchun pointer xotirasi sarfi",
        "Kesh lokalligi massivga nisbatan pastroq"
      ],
      "en": [
        "Pointer overhead per node",
        "Scattered memory reduces CPU cache hits"
      ],
      "ru": [
        "Дополнительный расход памяти на указатели",
        "Фрагментация снижает попадание в кэш"
      ]
    }
  },
  "deque": {
    "title": {
      "uz": "Dek (Double-ended Queue)",
      "en": "Double-ended Queue (Deque)",
      "ru": "Дек (Двусторонняя очередь)"
    },
    "concept": {
      "uz": "Dek — elementlarni ikkala tomondan ham (boshidan ham, oxiridan ham) qo'shish va olib tashlash imkonini beruvchi ikki tomonlama navbatdir (`push_front`, `push_back`, `pop_front`, `pop_back`). U bir vaqtning o'zida ham Stek, ham Navbat vazifasini to'liq bajara oladi.",
      "en": "A Deque (Double-ended Queue) is a generalized sequence supporting O(1) insertions and deletions at both ends (`push_front`, `push_back`, `pop_front`, `pop_back`). It simultaneously satisfies stack and queue contracts.",
      "ru": "Дек — двусторонняя очередь, позволяющая вставлять и удалять элементы с обоих концов за O(1) (`push_front`, `push_back`, `pop_front`, `pop_back`). Совмещает свойства стека и очереди."
    },
    "applications": {
      "uz": "1. Ko'p yadroli tizimlarda ishlarni o'g'irlash algoritmi (Work-stealing scheduler).\n2. Siljuvchi darcha maksimumini topish (Sliding Window Maximum algoritmi: O(n)).\n3. Matn palindromligini tekshirish.\n4. Brauzer navigatsiya keshining ikki tomonlama buferi.",
      "en": "1. Multi-threaded work-stealing job scheduling (e.g. Go runtime, Java ForkJoinPool).\n2. Sliding Window Maximum linear-time computation (O(n)).\n3. Palindrome string verification.\n4. Dual-direction browser navigation caches.",
      "ru": "1. Планировщики задач с кражей работы (Work-stealing в Go, Java ForkJoinPool).\n2. Поиск максимума в скользящем окне за O(n) (Sliding Window Maximum).\n3. Проверка палиндромов.\n4. Двунаправленный кэш переходов браузера."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(1)",
      "space": "O(n)",
      "notes": {
        "uz": "Barcha 4 ta asosiy amal (ikkala tomonga qo'shish va olish) doimiy O(1) vaqtda bajariladi.",
        "en": "All four boundary operations (`push_front`, `push_back`, `pop_front`, `pop_back`) run in O(1) time.",
        "ru": "Все 4 граничные операции выполняются за O(1)."
      }
    },
    "steps": {
      "uz": [
        "PushFront(x): `front = (front - 1 + capacity) % capacity; arr[front] = x;`.",
        "PushBack(x): `rear = (rear + 1) % capacity; arr[rear] = x;`.",
        "PopFront(): `front = (front + 1) % capacity;`.",
        "PopBack(): `rear = (rear - 1 + capacity) % capacity;`."
      ],
      "en": [
        "PushFront(x): decrement front circularly: `front = (front - 1 + capacity) % capacity; arr[front] = x;`.",
        "PushBack(x): increment rear circularly: `rear = (rear + 1) % capacity; arr[rear] = x;`.",
        "PopFront(): advance front forward: `front = (front + 1) % capacity;`.",
        "PopBack(): advance rear backward: `rear = (rear - 1 + capacity) % capacity;`."
      ],
      "ru": [
        "PushFront(x): циклический сдвиг начала влево: `front = (front - 1 + capacity) % capacity; arr[front] = x;`.",
        "PushBack(x): циклический сдвиг конца вправо: `rear = (rear + 1) % capacity; arr[rear] = x;`.",
        "PopFront(): смещение начала вправо: `front = (front + 1) % capacity;`.",
        "PopBack(): смещение конца влево: `rear = (rear - 1 + capacity) % capacity;`."
      ]
    },
    "pros": {
      "uz": [
        "Ikkala tomondan ham O(1) amallar",
        "Stek va Navbatni to'liq almashtira oladigan universal tuzilma",
        "Sliding window masalalarida tengsiz"
      ],
      "en": [
        "O(1) capability at both boundaries",
        "Universal structure superseding stacks and queues",
        "Optimal for sliding window analytics"
      ],
      "ru": [
        "Операции за O(1) с обоих концов",
        "Универсальность: заменяет и стек, и очередь",
        "Идеален для задач со скользящим окном"
      ]
    },
    "cons": {
      "uz": [
        "Indekslar hisob-kitobi va ko'rsatkichlar logikasi murakkabroq",
        "Xotira boshqaruvi oddiy navbatga qaraganda ko'proq resurs oladi"
      ],
      "en": [
        "More intricate index arithmetic wrapping both ends",
        "Slightly higher implementation complexity"
      ],
      "ru": [
        "Более сложная кольцевая арифметика с обоих концов",
        "Сложнее в отладке и поддержке"
      ]
    }
  },
  "bubble": {
    "title": {
      "uz": "Pufakchali saralash (Bubble Sort)",
      "en": "Bubble Sort",
      "ru": "Пузырьковая сортировка"
    },
    "concept": {
      "uz": "Pufakchali saralash — qo'shni elementlarni juft-juft taqqoslab, agar chapdagi element o'ngdagidan katta bo'lsa ularning o'rnini almashtiruvchi oddiy saralash algoritmidir. Natijada har bir o'tishda eng katta element suv tubidan ko'tarilayotgan havo pufakchasi kabi massiv oxiriga borib joylashadi.",
      "en": "Bubble Sort is a straightforward comparison sorting algorithm. It repeatedly steps through the array, compares adjacent pairs, and swaps them if they are in the wrong order. Larger elements bubble up to their correct final positions at the end.",
      "ru": "Пузырьковая сортировка — простой алгоритм, последовательно сравнивающий соседние элементы и меняющий их местами при нарушении порядка. Наибольшие элементы постепенно «всплывают» в конец массива, как пузырьки воздуха."
    },
    "applications": {
      "uz": "1. Dasturlash asoslari va algoritmik tahlilni o'rgatishda ta'limiy ko'rgazma sifatida.\n2. Elementlar soni juda kam bo'lgan (n <= 10) sodda skriptlar.\n3. Algoritm barqarorligi (stability) tushunchasini amalda ko'rsatish.",
      "en": "1. Computer science educational baseline for teaching sorting and complexity.\n2. Microscopic datasets (n <= 10) where implementation simplicity dominates.\n3. Demonstrating algorithm stability concepts in practice.",
      "ru": "1. Учебный пример в преподавании базовых алгоритмов и оценки сложности.\n2. Крошечные массивы (n <= 10), где важна простота реализации.\n3. Наглядная демонстрация свойства устойчивости (stability) сортировки."
    },
    "complexity": {
      "timeBest": "O(n²)",
      "timeAvg": "O(n²)",
      "timeWorst": "O(n²)",
      "space": "O(1)",
      "notes": {
        "uz": "Klassik versiyada massiv allaqachon saralangan bo'lsa ham n(n-1)/2 ta solishtirishni oxirigacha bajaradi. Qo'shimcha xotira talab qilmaydi (joyida saralash).",
        "en": "The naive version always performs n(n-1)/2 comparisons regardless of initial order. Operates strictly in-place.",
        "ru": "В классическом виде всегда выполняет n(n-1)/2 сравнений. Работает строго на месте (in-place)."
      }
    },
    "steps": {
      "uz": [
        "Tashqi sikl `i = 0` dan `n - 1` gacha o'tadi.",
        "Ichki sikl `j = 0` dan `n - i - 1` gacha qo'shni juftliklarni solishtiradi.",
        "Agar `A[j] > A[j + 1]` bo'lsa, ularning o'rni almashtiriladi (`swap`).",
        "Har bir tashqi qadam yakunida bitta eng katta element oxirgi to'g'ri o'rnini egallaydi."
      ],
      "en": [
        "Outer loop steps `i` from `0` to `n - 1`.",
        "Inner loop compares adjacent pairs from `j = 0` up to `n - i - 1`.",
        "If `A[j] > A[j + 1]`, swap them.",
        "After each outer iteration, the largest unsorted element settles into place."
      ],
      "ru": [
        "Внешний цикл `i` от `0` до `n - 1`.",
        "Внутренний цикл сравнивает соседние пары `A[j]` и `A[j + 1]` до `n - i - 1`.",
        "Если `A[j] > A[j + 1]`, выполняется перестановка (`swap`).",
        "После каждого прохода очередной максимум встает на свое финальное место."
      ]
    },
    "pros": {
      "uz": [
        "Tushunish va kodlash juda oson",
        "Qo'shimcha xotira mutlaqo talab qilmaydi O(1)",
        "Barqaror (Stable) — teng elementlar tartibi buzilmaydi"
      ],
      "en": [
        "Trivial to understand and implement",
        "Operates strictly in-place O(1)",
        "Stable: preserves relative order of duplicate elements"
      ],
      "ru": [
        "Предельная простота понимания и реализации",
        "Работает на месте без дополнительной памяти O(1)",
        "Устойчивая (Stable): сохраняет порядок дубликатов"
      ]
    },
    "cons": {
      "uz": [
        "Katta massivlarda nihoyatda sekin O(n²)",
        "Ortiqcha taqqoslashlar soni juda ko'p"
      ],
      "en": [
        "Quadratic time O(n²) makes it completely unsuitable for large inputs",
        "Excessive comparison count"
      ],
      "ru": [
        "Квадратичная сложность O(n²) непригодна для реальных данных",
        "Чрезмерное число сравнений"
      ]
    }
  },
  "bubbleOptimized": {
    "title": {
      "uz": "Yaxshilangan pufakchali saralash (Optimized Bubble Sort)",
      "en": "Optimized Bubble Sort",
      "ru": "Оптимизированная пузырьковая сортировка"
    },
    "concept": {
      "uz": "Yaxshilangan pufakchali saralash — bitta o'tish (pass) davomida hech qanday almashtirish bajarilmasa (`swapped == false`), massiv allaqachon to'liq saralangan deb topib, siklni darhol to'xtatuvchi moslashuvchan (adaptive) algoritm. Bu saralangan to'plamda tezlikni O(n) chiziqli vaqtgacha qisqartiradi.",
      "en": "Optimized Bubble Sort introduces an early-exit flag (`swapped`). If a complete pass executes without any element swaps, the array is identified as already sorted, terminating early in linear O(n) best-case time.",
      "ru": "Оптимизированный вариант использует флаг перестановок (`swapped`). Если за проход не было ни одного обмена, массив уже отсортирован, и работа прерывается за линейное время O(n)."
    },
    "applications": {
      "uz": "1. Ma'lumotlar to'plami allaqachon saralanganligini tekshirish va yakuniy tartibga solish.\n2. Faqat 1-2 ta elementi noto'g'ri turgan deyarli saralangan massivlarni tartiblash.",
      "en": "1. Verifying if an array is already sorted while lightly finalizing order.\n2. Nearly-sorted datasets with only 1 or 2 misplaced elements.",
      "ru": "1. Проверка отсортированности массива с легкой досортировкой.\n2. Почти отсортированные массивы, где смещены лишь 1–2 элемента."
    },
    "complexity": {
      "timeBest": "O(n)",
      "timeAvg": "O(n²)",
      "timeWorst": "O(n²)",
      "space": "O(1)",
      "notes": {
        "uz": "Eng yaxshi holatda (massiv allaqachon saralangan bo'lsa) atigi bitta o'tish bajarilib O(n) vaqtda tugaydi. O'rtacha va eng yomon holatda baribir O(n²).",
        "en": "Best case drops to O(n) on pre-sorted arrays due to early exit. Average and worst cases remain O(n²).",
        "ru": "Лучший случай составляет O(n) для уже упорядоченного массива. Средний и худший случаи остаются O(n²)."
      }
    },
    "steps": {
      "uz": [
        "Har bir tashqi qadam boshida `bool swapped = false;` o'rnatiladi.",
        "Ichki siklda agar juftlik almashsa, `swapped = true;` qilinadi.",
        "Ichki sikl tugagach, agar `swapped == false` bo'lsa, `break` orqali to'xtatiladi.",
        "Massiv saralangan holatga kelishi bilan ortiqcha bosqichlar tashlab ketiladi."
      ],
      "en": [
        "Set `bool swapped = false;` at start of each outer pass.",
        "If any adjacent swap occurs in inner loop, set `swapped = true;`.",
        "At pass end, if `swapped == false`, break immediately.",
        "Redundant passes are bypassed as soon as sorting is finalized."
      ],
      "ru": [
        "В начале каждого прохода устанавливается `bool swapped = false;`.",
        "Если был обмен, выставляется `swapped = true;`.",
        "Если после прохода `swapped == false`, цикл немедленно прерывается (`break`).",
        "Лишние проходы исключаются сразу после завершения сортировки."
      ]
    },
    "pros": {
      "uz": [
        "Saralangan massivda O(n) aqlbovar qilmas tezlik",
        "Moslashuvchan (Adaptive) xususiyatga ega",
        "Barqaror (Stable) va xotirada joyida ishlaydi O(1)"
      ],
      "en": [
        "Linear O(n) best-case performance on sorted inputs",
        "Adaptive behavior",
        "Stable and strictly in-place O(1)"
      ],
      "ru": [
        "Линейная скорость O(n) на отсортированных данных",
        "Адаптивность к исходному порядку",
        "Устойчивая и работает на месте O(1)"
      ]
    },
    "cons": {
      "uz": [
        "Teskari yoki aralash massivlarda baribir O(n²) sekin ishlaydi"
      ],
      "en": [
        "Remains quadratically slow O(n²) on reverse and arbitrary data"
      ],
      "ru": [
        "Остается квадратично медленным O(n²) на случайных и обратных данных"
      ]
    }
  },
  "selection": {
    "title": {
      "uz": "Tanlash bo'yicha saralash (Selection Sort)",
      "en": "Selection Sort",
      "ru": "Сортировка выбором"
    },
    "concept": {
      "uz": "Tanlash bo'yicha saralash — har bir bosqichda saralanmagan qismdan eng kichik (minimal) elementni qidirib topib, uni saralanmagan qismning boshidagi element bilan almashtiruvchi algoritm. Uning o'ziga xos xususiyati shundaki, u butun saralash davomida eng kam sondagi o'rin almashtirish (swap: ko'pi bilan n marta) bajaradi.",
      "en": "Selection Sort divides the input into sorted and unsorted segments. In each pass, it selects the absolute minimum from the unsorted segment and swaps it with the first unsorted position. It guarantees at most n-1 write operations.",
      "ru": "Сортировка выбором делит массив на отсортированную и неотсортированную части. На каждом шаге находится минимум в неотсортированной части и меняется с ее первым элементом. Гарантирует не более n-1 операций записи."
    },
    "applications": {
      "uz": "1. Xotiraga yozish amallari (Flash memory, EEPROM write cycle) juda qimmat yoki resursni yeydigan qurilmalarda.\n2. Kichik fayllar va o'zgaruvchilar almashinuvi minimal bo'lishi talab etilgan o'rinlar.",
      "en": "1. Hardware environments where flash memory writes are expensive or limited (EEPROM/embedded wear-leveling).\n2. Systems where memory read is cheap but memory writes carry high overhead.",
      "ru": "1. Встроенные системы с дорогой записью во флеш-память (EEPROM, продление ресурса ячеек).\n2. Системы, где чтение бесплатно, а запись на диск/память имеет высокую цену."
    },
    "complexity": {
      "timeBest": "O(n²)",
      "timeAvg": "O(n²)",
      "timeWorst": "O(n²)",
      "space": "O(1)",
      "notes": {
        "uz": "Har doim n(n-1)/2 ta taqqoslash bajaradi. Ammo almashtirishlar (swaps) soni aniq O(n) bilan cheklangan.",
        "en": "Always performs n(n-1)/2 comparisons regardless of arrangement. Swaps are strictly bounded by O(n).",
        "ru": "Всегда выполняет n(n-1)/2 сравнений. Однако число перестановок (swaps) строго ограничено O(n)."
      }
    },
    "steps": {
      "uz": [
        "`i = 0` dan `n - 1` gacha boriladi; joriy `minIdx = i` deb olinadi.",
        "`j = i + 1` dan `n` gacha elementlar ichidan eng kichigi qidiriladi.",
        "Agar yangi minimal topilsa, `minIdx` yangilanadi.",
        "Sikl yakunida `A[i]` bilan `A[minIdx]` almashtiriladi (`swap`)."
      ],
      "en": [
        "Iterate `i` from `0` to `n - 1`; assume `minIdx = i`.",
        "Search unsorted remainder `j = i + 1 .. n - 1` for the minimum element.",
        "If smaller element found, update `minIdx = j`.",
        "Swap `A[i]` and `A[minIdx]` once per pass."
      ],
      "ru": [
        "Цикл `i` от `0` до `n - 1`; предполагаем `minIdx = i`.",
        "Поиск минимального элемента в остатке от `i + 1` до `n - 1`.",
        "Обновление `minIdx`, если найден меньший элемент.",
        "Единственная перестановка `swap(A[i], A[minIdx])` в конце каждого прохода."
      ]
    },
    "pros": {
      "uz": [
        "Xotiraga yozish amallari soni minimal (jami ko'pi bilan n ta swap)",
        "Qo'shimcha xotira talab qilmaydi O(1)",
        "Kichik to'plamlarda sodda va ishonchli"
      ],
      "en": [
        "Minimizes physical memory writes (at most n swaps total)",
        "Operates strictly in-place O(1)",
        "Simple logic for tiny datasets"
      ],
      "ru": [
        "Минимум операций физической записи (не более n перестановок)",
        "Строго на месте O(1)",
        "Надежность и простота на малых объемах"
      ]
    },
    "cons": {
      "uz": [
        "Hatto saralangan massivda ham O(n²) vaqt oladi",
        "Barqaror emas (Unstable) — teng elementlar tartibi buzilishi mumkin"
      ],
      "en": [
        "Quadratic O(n²) time even on already sorted data",
        "Unstable by default: long-distance swaps may reorder identical keys"
      ],
      "ru": [
        "Квадратичное время O(n²) даже на отсортированном массиве",
        "Неустойчивая (Unstable): дальние перестановки нарушают порядок дубликатов"
      ]
    }
  },
  "insertion": {
    "title": {
      "uz": "Joylashtirish bo'yicha saralash (Insertion Sort)",
      "en": "Insertion Sort",
      "ru": "Сортировка вставками"
    },
    "concept": {
      "uz": "Joylashtirish bo'yicha saralash — karta o'yinida qo'ldagi kartalarni tartiblashga o'xshaydi. Har bir yangi element olinib (`key`), o'zidan chapda joylashgan allaqachon saralangan qismdagi mos o'rniga surib joylashtiriladi. Kichik massivlar va jonli ma'lumotlar oqimida eng samarali algoritmdir.",
      "en": "Insertion Sort builds the final sorted array one item at a time, much like sorting playing cards in hand. Each item is extracted and inserted into its rightful place within the sorted prefix. It is remarkably efficient on small inputs and streaming data.",
      "ru": "Сортировка вставками напоминает упорядочивание карт в руке. Каждый элемент извлекается и вставляется на подходящее место среди уже отсортированного префикса. Невероятно эффективен на малых массивах и потоковых данных."
    },
    "applications": {
      "uz": "1. Kichik massivlar (n <= 32 yoki 64) uchun dunyodagi eng tez saralash algoritmi.\n2. C++ `std::sort` (Introsort) va Python/Java `Arrays.sort` (Timsort) aynan kichik bo'laklarda Insertion Sortdan foydalanadi!\n3. Jonli oqimda (online stream) ma'lumotlar birin-ketin kelib turganda.",
      "en": "1. Fastest known comparison sort for small arrays (n <= 32–64).\n2. Powers the leaf-level sorting in industry standard hybrids: Introsort (C++ STL) and Timsort (Python, Java).\n3. Online sorting of continuous streaming data feeds.",
      "ru": "1. Быстрейший алгоритм сортировки для небольших массивов (n <= 32–64).\n2. Базовый компонент промышленных гибридов: Introsort (C++ STL) и Timsort (Python, Java).\n3. Онлайн-сортировка потоковых данных по мере поступления."
    },
    "complexity": {
      "timeBest": "O(n)",
      "timeAvg": "O(n²)",
      "timeWorst": "O(n²)",
      "space": "O(1)",
      "notes": {
        "uz": "Massiv saralangan bo'lsa O(n) vaqt oladi. Kichik to'plamlarda juda kam doimiy koeffitsiyentga (constant factor) ega bo'lgani uchun Quick Sortdan ham tez ishlaydi.",
        "en": "Linear O(n) time on already sorted inputs. Very low constant factor overhead makes it beat Quick Sort on tiny n.",
        "ru": "Линейное время O(n) на отсортированных данных. Малый постоянный коэффициент делает его быстрее Quick Sort на малых n."
      }
    },
    "steps": {
      "uz": [
        "`i = 1` dan `n - 1` gacha o'tiladi; joriy element `key = A[i]` saqlanadi.",
        "`j = i - 1` qilinadi.",
        "`j >= 0` va `A[j] > key` bo'lganda, `A[j]` bir katak o'ngga suriladi (`A[j + 1] = A[j]; j--;`).",
        "`A[j + 1] = key;` qilib element o'zining bo'shatilgan o'rniga qo'yiladi."
      ],
      "en": [
        "Iterate `i` from `1` to `n - 1`; set `key = A[i]`.",
        "Set `j = i - 1`.",
        "While `j >= 0` and `A[j] > key`, shift `A[j]` rightwards (`A[j + 1] = A[j]; j--;`).",
        "Place `A[j + 1] = key` into the vacated slot."
      ],
      "ru": [
        "Цикл `i` от `1` до `n - 1`; запоминаем `key = A[i]`.",
        "Устанавливаем `j = i - 1`.",
        "Пока `j >= 0` и `A[j] > key`, сдвигаем `A[j]` вправо (`A[j + 1] = A[j]; j--;`).",
        "Вставляем `A[j + 1] = key` на освободившуюся позицию."
      ]
    },
    "pros": {
      "uz": [
        "Kichik va deyarli saralangan to'plamlarda eng yuqori tezlik",
        "Barqaror (Stable) va xotirada joyida ishlaydi O(1)",
        "Onlayn algoritm: yangi ma'lumotlarni kelishi bilan tartiblaydi"
      ],
      "en": [
        "Blazing performance on small or nearly-sorted data",
        "Stable and strictly in-place O(1)",
        "Online algorithm capable of sorting items as they arrive"
      ],
      "ru": [
        "Рекордная скорость на малых и почти упорядоченных массивах",
        "Устойчивая и работает строго на месте O(1)",
        "Онлайн-алгоритм: сортирует поток по мере поступления"
      ]
    },
    "cons": {
      "uz": [
        "Katta teskari massivlarda juda ko'p surishlar talab qilinadi O(n²)"
      ],
      "en": [
        "Scales poorly to large reversed datasets O(n²) due to shifting overhead"
      ],
      "ru": [
        "Медленно работает на больших обратно отсортированных массивах O(n²)"
      ]
    }
  },
  "shell": {
    "title": {
      "uz": "Shell saralashi (Shell Sort)",
      "en": "Shell Sort",
      "ru": "Сортировка Шелла"
    },
    "concept": {
      "uz": "Shell saralashi — Donald Shell (1959) tomonidan yaratilgan bo'lib, Joylashtirish saralashining uzoq masofali umumlashtirilishidir. Uzoqdagi elementlar ma'lum qadam oralig'i (gap: h = n/2, h/4, ..., 1) bilan guruhlanib taqqoslanadi. Har bosqichda massiv qisman saralanadi va so'nggi h=1 qadamida oddiy Insertion Sort juda kam surishlar bilan saralashni yakunlaydi.",
      "en": "Invented by Donald Shell in 1959, Shell Sort is an ingenious generalization of Insertion Sort. By comparing elements separated by decreasing gap intervals (h = n/2, n/4, ..., 1), it eliminates large inversions swiftly before concluding with an ultra-fast h=1 pass.",
      "ru": "Изобретенная Дональдом Шеллом в 1959 году, сортировка Шелла обобщает метод вставок. Сравнивая элементы на убывающем шаге (gap = n/2, n/4, ..., 1), она быстро устраняет крупные инверсии, завершаясь быстрым проходом с gap=1."
    },
    "applications": {
      "uz": "1. Operativ xotirasi (RAM) qat'iy cheklangan mikrokontrollerlar va o'rnatilgan tizimlar.\n2. Rekursiya steki to'lib ketishi (Stack Overflow) xavfi bo'lgan apparat drayverlari.\n3. O'rta o'lchamdagi ma'lumotlar uchun qo'shimcha xotirasiz O(1) yuqori tezlik kerak bo'lganda.",
      "en": "1. Microcontrollers and embedded systems with tight RAM and code size constraints.\n2. Kernels and drivers where recursive call stack overflow must be prevented.\n3. Medium-sized arrays where extra memory allocation is disallowed.",
      "ru": "1. Микроконтроллеры и встроенные системы с жестким лимитом памяти.\n2. Драйверы и низкоуровневые системы, где недопустима рекурсия (защита от Stack Overflow).\n3. Массивы среднего размера, требующие быстрой сортировки без доп. памяти."
    },
    "complexity": {
      "timeBest": "O(n log n)",
      "timeAvg": "O(n^1.3) .. O(n log² n)",
      "timeWorst": "O(n²)",
      "space": "O(1)",
      "notes": {
        "uz": "Vaqt murakkabligi tanlangan qadamlar ketma-ketligiga (gap sequence) bevosita bog'liq. Hibbard yoki Sedgewick qadamlarida eng yomon holat O(n^(4/3)) gacha yaxshilanadi.",
        "en": "Complexity depends heavily on the chosen gap sequence. Sedgewick/Hibbard gaps achieve O(n^(4/3)) or O(n log² n) bounds.",
        "ru": "Сложность зависит от выбранной последовательности шагов (gap). При шагах Седжвика или Хиббарда худший случай улучшается до O(n^(4/3))."
      }
    },
    "steps": {
      "uz": [
        "Boshlang'ich oraliq qadam tanlanadi: `gap = n / 2`.",
        "Massiv `gap` oraliqdagi mustaqil guruhlarga ajratiladi va ularda Insertion sort bajariladi.",
        "Oraliq kamaytiriladi: `gap /= 2` (yoki Sedgewick qadamlari).",
        "`gap == 1` bo'lganda yakuniy deyarli saralangan to'plam nozik tartibga keltiriladi."
      ],
      "en": [
        "Initialize gap: `gap = n / 2`.",
        "Perform gapped insertion sort across all sub-arrays separated by `gap`.",
        "Reduce the gap: `gap /= 2` (or via Sedgewick sequence).",
        "Finalize with `gap = 1` pass on the heavily pre-sorted array."
      ],
      "ru": [
        "Выбор начального шага: `gap = n / 2`.",
        "Сортировка вставками для элементов, отстоящих на шаг `gap`.",
        "Уменьшение шага: `gap /= 2`.",
        "Финальный проход с `gap = 1` по почти упорядоченному массиву."
      ]
    },
    "pros": {
      "uz": [
        "Qo'shimcha xotira mutlaqo talab qilmaydi O(1)",
        "Rekursiyasiz, oddiy algoritmlardan (Bubble, Selection) bir necha barobar tez",
        "Kod hajmi juda ixcham"
      ],
      "en": [
        "Strictly in-place with zero auxiliary memory O(1)",
        "Non-recursive, vastly outperforms Bubble/Selection Sort",
        "Tiny binary footprint"
      ],
      "ru": [
        "Работает на месте без дополнительной памяти O(1)",
        "Без рекурсии, в разы быстрее простых алгоритмов",
        "Минимальный размер кода"
      ]
    },
    "cons": {
      "uz": [
        "Barqaror emas (Unstable)",
        "Tezligi qadamlar ketma-ketligi (gap sequence) tanloviga juda bog'liq"
      ],
      "en": [
        "Unstable sort (gap jumps swap distant identical keys)",
        "Performance is sensitive to chosen gap sequence"
      ],
      "ru": [
        "Неустойчивая (Unstable)",
        "Скорость сильно зависит от выбора последовательности шагов"
      ]
    }
  },
  "quick": {
    "title": {
      "uz": "Tezkor saralash (Quick Sort)",
      "en": "Quick Sort",
      "ru": "Быстрая сортировка"
    },
    "concept": {
      "uz": "Tezkor saralash — C.A.R. Hoare (1960) tomonidan kashf etilgan, \"Bo'lib tashla va hukmronlik qil\" (Divide and Conquer) tamoyiliga asoslangan jahondagi eng tezkor saralash algoritmlaridan biridir. Massivdan bitta tayanch element (pivot) tanlanadi, kichiklari chapga, kattalari o'ngga ajratiladi (Partition), so'ngra qismlar rekursiv saralanadi.",
      "en": "Invented by Tony Hoare in 1960, Quick Sort is a premier Divide-and-Conquer sorting algorithm. It selects a 'pivot' element, partitions the array so smaller elements go left and larger go right, and then recursively sorts both partitions.",
      "ru": "Разработанная Тони Хоаром в 1960 году, быстрая сортировка — выдающийся алгоритм «разделяй и властвуй». Выбирается опорный элемент (pivot), массив разбивается на элементы меньше и больше опорного, после чего подмассивы сортируются рекурсивно."
    },
    "applications": {
      "uz": "1. Dasturlash tillarining asosiy saralash kutubxonalari (C++ `std::sort`, C `qsort`, Java ibtidoiy turlar saralashi).\n2. Katta hajmdagi ma'lumotlarni operativ xotirada tezkor saralash.\n3. Linux yadrosi va operatsion tizimlarning ichki ma'lumotlar jadvallari.",
      "en": "1. Standard library sorting engines (C++ STL `std::sort`, C runtime `qsort`, Java primitive `Arrays.sort`).\n2. High-performance in-memory processing of massive numeric datasets.\n3. OS kernel data structures and search indices.",
      "ru": "1. Стандартные библиотеки языков (C++ `std::sort`, C `qsort`, Java для примитивов).\n2. Высокопроизводительная сортировка массивов в оперативной памяти.\n3. Ядро Linux и системные таблицы операционных систем."
    },
    "complexity": {
      "timeBest": "O(n log n)",
      "timeAvg": "O(n log n)",
      "timeWorst": "O(n²)",
      "space": "O(log n)",
      "notes": {
        "uz": "O'rtacha holatda eng tez algoritm. Eng yomon holat O(n²) faqat pivot har doim eng chekka (min yoki max) element bo'lib qolganda yuz beradi (buni median-of-three yoki random pivot bilan bartaraf etiladi).",
        "en": "Fastest in practice due to exceptional cache locality. Worst case O(n²) occurs on poor pivot choice, mitigated by median-of-three.",
        "ru": "Быстрейший на практике благодаря отличной локальности кэша. Худший случай O(n²) возникает при неудачном pivot (решается методом медианы из трех)."
      }
    },
    "steps": {
      "uz": [
        "Massivdan tayanch element (`pivot`) tanlanadi.",
        "Partition: pivotdan kichik elementlar chapga, kattalari o'ngga suriladi; pivot o'zining yakuniy o'rniga joylashadi.",
        "Pivotdan chapdagi qism rekursiv `QuickSort(low, p - 1)` qilinadi.",
        "Pivotdan o'ngdagi qism rekursiv `QuickSort(p + 1, high)` qilinadi."
      ],
      "en": [
        "Pick a pivot element.",
        "Partition array: elements < pivot move left, elements > pivot move right; pivot settles at index `p`.",
        "Recursively sort left sub-array: `QuickSort(low, p - 1)`.",
        "Recursively sort right sub-array: `QuickSort(p + 1, high)`."
      ],
      "ru": [
        "Выбор опорного элемента (`pivot`).",
        "Разбиение (Partition): меньшие pivot уходят влево, большие — вправо; pivot встает на позицию `p`.",
        "Рекурсивная сортировка левой части: `QuickSort(low, p - 1)`.",
        "Рекурсивная сортировка правой части: `QuickSort(p + 1, high)`."
      ]
    },
    "pros": {
      "uz": [
        "Amaliyotda eng yuqori saralash tezligi",
        "Protsessor kesh-xotirasi (CPU cache) bilan a'lo darajada ishlaydi",
        "Qo'shimcha massiv talab qilmaydi (joyida saralash)"
      ],
      "en": [
        "Industry-leading real-world performance",
        "Superb CPU cache hit ratio",
        "In-place partitioning (requires only O(log n) stack memory)"
      ],
      "ru": [
        "Рекордная практическая производительность",
        "Идеальная утилизация кэша процессора",
        "Сортировка на месте без вспомогательных массивов"
      ]
    },
    "cons": {
      "uz": [
        "Eng yomon holatda O(n²) ga tushishi mumkin",
        "Barqaror emas (Unstable)"
      ],
      "en": [
        "Worst-case degradation to O(n²) if unbalanced pivots occur",
        "Unstable sort"
      ],
      "ru": [
        "Деградация до O(n²) при неудачном выборе pivot",
        "Неустойчивая сортировка"
      ]
    }
  },
  "counting": {
    "title": {
      "uz": "Sanash bo'yicha saralash (Counting Sort)",
      "en": "Counting Sort",
      "ru": "Сортировка подсчетом"
    },
    "concept": {
      "uz": "Sanash bo'yicha saralash — Harold H. Seward (1954) tomonidan yaratilgan bo'lib, elementlarni o'zaro taqqoslamasdan (Non-comparison) chiziqli vaqtda O(n + k) saralaydigan maxsus algoritm. U har bir qiymat massivda necha marta uchrashini (frequency count) hisoblab, to'plangan sonlar asosida elementlarni to'g'ridan-to'g'ri o'z o'rniga yozadi.",
      "en": "Created by Harold Seward in 1954, Counting Sort is an integer sorting algorithm that avoids element comparisons entirely. By tallying distinct key occurrences in an auxiliary frequency array, it achieves linear O(n + k) time.",
      "ru": "Созданная Гарольдом Сьюардом в 1954 году, сортировка подсчетом не сравнивает элементы между собой. Подсчитывая частоту каждого значения во вспомогательном массиве, она достигает линейного времени O(n + k)."
    },
    "applications": {
      "uz": "1. Qiymatlar diapazoni kichik bo'lgan butun sonlarni saralash (masalan, yoshlar 0–120, test ballari 0–100).\n2. Radix Sort (poyezd saralashi) algoritmining asosiy ichki dvigateli sifatida.\n3. Tasvirlarni qayta ishlashda piksellar yorqinligi va rang kanallarini (0–255) gistogramma bo'yicha saralash.",
      "en": "1. Bounded integer keys (exam scores 0–100, age demographic distributions).\n2. Fundamental sub-routine for Radix Sort digit ordering.\n3. Image processing histogram calculation and 8-bit color sorting (0–255).",
      "ru": "1. Сортировка целых чисел в ограниченном диапазоне (баллы тестов 0–100, возраст 0–120).\n2. Базовый компонент поразрядной сортировки (Radix Sort).\n3. Обработка изображений: сортировка 8-битных пикселей (0–255)."
    },
    "complexity": {
      "timeBest": "O(n + k)",
      "timeAvg": "O(n + k)",
      "timeWorst": "O(n + k)",
      "space": "O(n + k)",
      "notes": {
        "uz": "Taqqoslashga asoslangan algoritmlarning O(n log n) nazariy chegarasini yorib o'tib, O(n) chiziqli vaqtda ishlaydi (k — elementlarning maksimal qiymati).",
        "en": "Breaks the comparison-sort lower bound of O(n log n), executing in strictly linear O(n + k) time (where k is max key value).",
        "ru": "Преодолевает теоретический барьер сравнений O(n log n), работая за линейное время O(n + k) (где k — максимум ключа)."
      }
    },
    "steps": {
      "uz": [
        "Massivdagi maksimal qiymat `maxVal = k` topiladi.",
        "`k + 1` o'lchamli sanash massivi `Count[k + 1]` yaratilib, har bir qiymat uchrashi sanaladi.",
        "`Count` massivida prefiks yig'indi (kumulyativ yig'indi) hisoblanadi.",
        "Asl massiv orqadan oldinga aylanib chiqilib, elementlar `Output` massiviga barqaror yoziladi."
      ],
      "en": [
        "Determine maximum element value `k`.",
        "Allocate count array `Count[k + 1]` and record frequencies of each value.",
        "Convert frequencies into cumulative running sums (prefix sums).",
        "Iterate backwards over input and place elements into output array for stability."
      ],
      "ru": [
        "Поиск максимального значения `k`.",
        "Выделение массива `Count[k + 1]` и подсчет частот каждого элемента.",
        "Преобразование частот в префиксные суммы (накопленные индексы).",
        "Обратный проход по исходному массиву с записью в выходной для сохранения устойчивости."
      ]
    },
    "pros": {
      "uz": [
        "Chiziqli vaqt O(n + k) — taqqoslash algoritmlaridan ancha tez",
        "To'liq barqaror (Stable)",
        "Kichik diapazonli butun sonlar uchun eng optimal yechim"
      ],
      "en": [
        "Linear O(n + k) time completely outperforming comparison sorts",
        "Stable sort",
        "Optimal for bounded integer keys"
      ],
      "ru": [
        "Линейное время O(n + k) быстрее любой сортировки сравнением",
        "Устойчивая (Stable)",
        "Идеальна для ограниченных целых чисел"
      ]
    },
    "cons": {
      "uz": [
        "Faqat butun sonlar uchun ishlaydi",
        "Agar k juda katta bo'lsa (masalan, k = 10⁹) ulkan xotira talab qiladi"
      ],
      "en": [
        "Limited to integer keys",
        "Severe memory penalty if range k is significantly larger than n"
      ],
      "ru": [
        "Применима только к целым числам",
        "Огромный перерасход памяти при большом диапазоне k >> n"
      ]
    }
  },
  "merge": {
    "title": {
      "uz": "Birlashtirish orqali saralash (Merge Sort)",
      "en": "Merge Sort",
      "ru": "Сортировка слиянием"
    },
    "concept": {
      "uz": "Birlashtirish orqali saralash — John von Neumann (1945) tomonidan taklif etilgan. \"Bo'lib tashla va hukmronlik qil\" usulida ishlaydi: massiv bittadan element qolguncha teng ikkiga bo'linadi, so'ngra ikkita saralangan qism bitta yangi tartiblangan massivga birlashtiriladi (Merge). U har qanday sharoitda qat'iy kafolatlangan O(n log n) tezlikni beradi.",
      "en": "Pioneered by John von Neumann in 1945, Merge Sort is the quintessential Divide-and-Conquer algorithm. It recursively bisects the array down to singletons, then merges sorted halves in linear time, guaranteeing deterministic O(n log n) speed across all scenarios.",
      "ru": "Предложенная Джоном фон Нейманом в 1945 году, сортировка слиянием делит массив пополам до одиночных элементов, после чего сливает отсортированные части. Гарантирует строгое O(n log n) время в любых условиях."
    },
    "applications": {
      "uz": "1. Tashqi saralash (External Sorting): Operativ xotiraga sig'maydigan gigabaytlab diskdagi fayllarni saralash.\n2. Bog'langan ro'yxatlarni (Linked Lists) saralash (tasodifiy kirish talab qilmagani uchun).\n3. Java va Python ning standart ob'ektlarni saralash dvigateli (Timsort asosi).\n4. Barqarorlik (Stability) qat'iy talab etiladigan ma'lumotlar bazasi so'rovlari.",
      "en": "1. External sorting of massive multi-gigabyte files exceeding physical RAM.\n2. Sorting Linked Lists without requiring random access indices.\n3. Core engine of Python and Java's production hybrid sort (Timsort).\n4. Database query result ordering where stability is mandatory.",
      "ru": "1. Внешняя сортировка (External sorting) файлов на диске, не помещающихся в RAM.\n2. Сортировка связных списков (не требует прямого доступа по индексу).\n3. Базовая основа алгоритма Timsort в Python и Java.\n4. Сортировка запросов в СУБД с обязательным сохранением стабильности."
    },
    "complexity": {
      "timeBest": "O(n log n)",
      "timeAvg": "O(n log n)",
      "timeWorst": "O(n log n)",
      "space": "O(n)",
      "notes": {
        "uz": "Har qanday holatda (eng yaxshi, o'rtacha va hatto teskari massivda ham) qat'iy O(n log n) tezlikni kafolatlaydi. Yordamchi O(n) xotira talab etiladi.",
        "en": "Guarantees strictly deterministic O(n log n) performance even in worst-case data. Requires O(n) auxiliary memory for merging.",
        "ru": "Гарантирует строгое O(n log n) даже в худшем сценарии. Требует O(n) вспомогательной памяти для слияния."
      }
    },
    "steps": {
      "uz": [
        "Massiv o'rtasi topiladi: `mid = low + (high - low) / 2`.",
        "Chap yarmi rekursiv saralanadi: `MergeSort(low, mid)`.",
        "O'ng yarmi rekursiv saralanadi: `MergeSort(mid + 1, high)`.",
        "`Merge`: Ikkala saralangan yarimta taqqoslanib bitta yagona massivga birlashtiriladi."
      ],
      "en": [
        "Compute midpoint: `mid = low + (high - low) / 2`.",
        "Recursively sort left half: `MergeSort(low, mid)`.",
        "Recursively sort right half: `MergeSort(mid + 1, high)`.",
        "`Merge`: Two-pointer comparison merges both sorted sub-arrays into place."
      ],
      "ru": [
        "Вычисление середины: `mid = low + (high - low) / 2`.",
        "Рекурсивная сортировка левой половины: `MergeSort(low, mid)`.",
        "Рекурсивная сортировка правой половины: `MergeSort(mid + 1, high)`.",
        "`Merge`: Слияние двух упорядоченных половин с помощью двух указателей."
      ]
    },
    "pros": {
      "uz": [
        "Kafolatlangan O(n log n) tezlik — yomon holatda sekinlashish yo'q",
        "To'liq barqaror (Stable)",
        "Bog'langan ro'yxatlar va diskdagi ulkan ma'lumotlar uchun a'lo tanlov"
      ],
      "en": [
        "Guaranteed O(n log n) without any worst-case pitfalls",
        "Fully stable sort",
        "Optimal for linked lists and massive external tape/disk sorting"
      ],
      "ru": [
        "Гарантированное O(n log n) без риска деградации",
        "Полная устойчивость (Stable)",
        "Идеален для связных списков и внешней сортировки файлов"
      ]
    },
    "cons": {
      "uz": [
        "Qo'shimcha O(n) xotira talab qiladi (yordamchi massiv kerak)"
      ],
      "en": [
        "Requires O(n) auxiliary workspace array"
      ],
      "ru": [
        "Требует O(n) дополнительной оперативной памяти"
      ]
    }
  },
  "factorial": {
    "title": {
      "uz": "Faktorial rekursiyasi (Factorial)",
      "en": "Factorial Recursion",
      "ru": "Факториал (Рекурсия)"
    },
    "concept": {
      "uz": "Rekursiya — funksiyaning o'z-o'zini to'g'ridan-to'g'ri yoki bilvosita chaqirishidir. Faktorial n! = n * (n - 1)! formulasi asosida rekursiv ifodalanadi. Baza sharti (Base Case: 0! = 1 va 1! = 1) bo'lishi shart, aks holda funksiya cheksiz chaqirilib Call Stack to'lib ketadi (Stack Overflow).",
      "en": "Recursion occurs when a function invokes itself directly or indirectly. Factorial n! = n * (n - 1)! demonstrates fundamental recursion. A base case (0! = 1, 1! = 1) is mandatory to halt recursive descent and prevent call stack exhaustion.",
      "ru": "Рекурсия — вызов функции самой себя. Факториал n! = n * (n - 1)! наглядно демонстрирует механизм рекурсии. Базовый случай (0! = 1, 1! = 1) обязателен для остановки и предотвращения переполнения стека."
    },
    "applications": {
      "uz": "1. Kombinatorika, ehtimollar nazariyasi va permutatsiyalarni hisoblash.\n2. Kompyuter fanida Call Stack va funksiya chaqiruvlari arxitekturasini o'rganish.\n3. Rekursiv mantiq va baza shartini tushunish uchun poydevor.",
      "en": "1. Combinatorics, probability distributions, and permutation counts.\n2. Pedagogical foundation for understanding system call stack frames.\n3. Mental model for base cases and unwind phases.",
      "ru": "1. Комбинаторика, теория вероятностей и расчет перестановок.\n2. Изучение кадров стека вызовов (Call Stack) в архитектуре ЭВМ.\n3. Базовый шаблон для понимания условий выхода из рекурсии."
    },
    "complexity": {
      "timeBest": "O(n)",
      "timeAvg": "O(n)",
      "timeWorst": "O(n)",
      "space": "O(n)",
      "notes": {
        "uz": "n ta chaqiruv bajariladi, xotirada n ta stek freymi (call stack depth) saqlanadi.",
        "en": "Exactly n stack frames are allocated on the call stack, consuming linear O(n) space.",
        "ru": "Выполняется ровно n вызовов, глубина стека вызовов составляет O(n)."
      }
    },
    "steps": {
      "uz": [
        "Baza sharti tekshiriladi: agar `n <= 1` bo'lsa, `1` qaytariladi.",
        "Aks holda `n * Factorial(n - 1)` rekursiv chaqiriladi.",
        "Call Stack da chaqiruvlar zanjiri baza shartigacha tushadi.",
        "Orqaga qaytishda (Unwinding) har bir qadam natijalari ko'paytirilib yuqoriga qaytariladi."
      ],
      "en": [
        "Base case: if `n <= 1`, return `1`.",
        "Recursive step: return `n * Factorial(n - 1)`.",
        "Call stack descends until base condition evaluates true.",
        "Unwinding phase multiplies intermediate returns ascending back to root."
      ],
      "ru": [
        "Базовый случай: если `n <= 1`, возврат `1`.",
        "Рекурсивный шаг: вызов `n * Factorial(n - 1)`.",
        "Стек накапливает вызовы до достижения базы.",
        "Фаза возврата (Unwinding): перемножение промежуточных результатов снизу вверх."
      ]
    },
    "pros": {
      "uz": [
        "Matematik formulaga to'liq mos keluvchi ixcham va o'qilishi oson kod"
      ],
      "en": [
        "Mathematically elegant and matches mathematical definitions directly"
      ],
      "ru": [
        "Математически элегантный и лаконичный код"
      ]
    },
    "cons": {
      "uz": [
        "Katta n da Call Stack to'lib ketishi (Stack Overflow) xavfi mavjud",
        "Iterativ siklga nisbatan funksiya chaqiruv qo'shimcha sarflari bor"
      ],
      "en": [
        "Vulnerable to Stack Overflow on large n",
        "Function call overhead compared to a plain loop"
      ],
      "ru": [
        "Опасность Stack Overflow при больших n",
        "Накладные расходы на вызовы функций по сравнению с циклом"
      ]
    }
  },
  "fibonacci": {
    "title": {
      "uz": "Fibonachchi sonlari (Fibonacci)",
      "en": "Fibonacci Recursion",
      "ru": "Числа Фибоначчи"
    },
    "concept": {
      "uz": "Fibonachchi ketma-ketligi — har bir keyingi son o'zidan oldingi ikki sonning yig'indisiga teng bo'lgan qator: F(n) = F(n-1) + F(n-2), bunda F(0) = 0, F(1) = 1. Oddiy rekursiv chaqiruv tarmoqlanuvchi binar daraxt hosil qiladi va takroriy hisoblashlar tufayli eksponentsial O(2ⁿ) vaqt oladi.",
      "en": "The Fibonacci sequence defines each number as the sum of its two predecessors: F(n) = F(n-1) + F(n-2) with F(0) = 0, F(1) = 1. Naive recursion forms a branching binary call tree leading to exponential O(2ⁿ) duplicate subproblems.",
      "ru": "Числа Фибоначчи — последовательность, где каждое число равно сумме двух предыдущих: F(n) = F(n-1) + F(n-2), F(0) = 0, F(1) = 1. Простая рекурсия создает ветвящееся дерево вызовов с экспоненциальной сложностью O(2ⁿ)."
    },
    "applications": {
      "uz": "1. Dinamik dasturlash (DP) va keshlashtirish (Memoization) zaruratini isbotlovchi klassik namuna.\n2. Tabiatdagi biologik o'sish modellari va Oltin kesim nisbatlari.\n3. Fibonachchi qidiruvi (Fibonacci Search) va ma'lumotlar tuzilmalari (Fibonacci Heap).",
      "en": "1. Textbook case demonstrating the power of Dynamic Programming (Memoization).\n2. Modeling phyllotaxis, biological spirals, and Golden Ratio geometry.\n3. Fibonacci search algorithms and Fibonacci Heap priority structures.",
      "ru": "1. Классический пример необходимости динамического программирования и мемоизации.\n2. Моделирование биологических процессов и золотого сечения в природе.\n3. Фибоначчиев поиск и фибоначчиева куча (Fibonacci Heap)."
    },
    "complexity": {
      "timeBest": "O(2ⁿ)",
      "timeAvg": "O(2ⁿ)",
      "timeWorst": "O(2ⁿ)",
      "space": "O(n)",
      "notes": {
        "uz": "Oddiy rekursiyada bir xil F(k) qiymatlari millionlab marta qayta hisoblanadi (O(2ⁿ)). Memoizatsiya bilan esa O(n) ga tushadi.",
        "en": "Naive tree recalculates identical subproblems exponentially. Dynamic programming resolves it in linear O(n).",
        "ru": "Наивная рекурсия экспоненциально дублирует вызовы. С мемоизацией сложность снижается до O(n)."
      }
    },
    "steps": {
      "uz": [
        "Baza shartlari: agar `n == 0` bo'lsa 0, `n == 1` bo'lsa 1 qaytariladi.",
        "Aks holda ikkita tarmoq chaqiriladi: `Fib(n - 1) + Fib(n - 2)`.",
        "Chaqiruvlar binar daraxt hosil qilib pastga qarab kengayadi.",
        "Barcha natijalar yig'ilib yuqoriga qaytariladi."
      ],
      "en": [
        "Base conditions: if `n == 0` return 0; if `n == 1` return 1.",
        "Branch into two child calls: `Fib(n - 1) + Fib(n - 2)`.",
        "Call tree bifurcates exponentially downwards.",
        "Values sum during recursion unwinding back to top."
      ],
      "ru": [
        "Базовые случаи: при `n == 0` возврат 0, при `n == 1` возврат 1.",
        "Рекурсивное ветвление: `Fib(n - 1) + Fib(n - 2)`.",
        "Дерево вызовов экспоненциально разрастается вниз.",
        "Суммирование результатов при обратном ходе стека."
      ]
    },
    "pros": {
      "uz": [
        "Matematik ta'rifni sodda ko'rsatadi",
        "Daraxtsimon rekursiyaning vizual namunasidir"
      ],
      "en": [
        "Direct translation of mathematical recurrence relation",
        "Clear visualization of binary recursion trees"
      ],
      "ru": [
        "Точное отражение математической рекуррентной формулы",
        "Наглядная визуализация дерева вызовов"
      ]
    },
    "cons": {
      "uz": [
        "Juda sekin O(2ⁿ), n > 40 da dastur qotib qoladi",
        "Ko'p marotaba bir xil ortiqcha hisoblashlar"
      ],
      "en": [
        "Catastrophic exponential explosion O(2ⁿ), unusable beyond n > 40 without DP",
        "Excessive duplicate evaluations"
      ],
      "ru": [
        "Катастрофическая экспоненциальная задержка O(2ⁿ) при n > 40",
        "Масса повторных вычислений одних и тех же значений"
      ]
    }
  },
  "hanoi": {
    "title": {
      "uz": "Xanoy minoralari (Tower of Hanoi)",
      "en": "Tower of Hanoi",
      "ru": "Ханойские башни"
    },
    "concept": {
      "uz": "Xanoy minoralari — fransuz matematigi Eduar Lyuka (1883) tomonidan o'ylab topilgan mashhur matematik boshqotirma. n ta diskni A sterjendan C sterjenga B yordamchi sterjeni orqali ko'chirish kerak. Qoidalar: bir vaqtda faqat 1 ta disk ko'chiriladi va hech qachon kattaroq disk kichigining ustiga qo'yilishi mumkin emas.",
      "en": "Invented by Édouard Lucas in 1883, Tower of Hanoi is a legendary recursive puzzle. It requires moving n graduated discs from peg A to peg C using auxiliary peg B, adhering to two strict rules: only one disc moves at a time, and no larger disc may ever sit atop a smaller one.",
      "ru": "Изобретенная Эдуардом Люка в 1883 году головоломка требует переместить n дисков со стержня A на C через вспомогательный B. Правила: за ход переносится один диск, и больший диск никогда не кладется на меньший."
    },
    "applications": {
      "uz": "1. Rekursiv tafakkur va muammoni qismlarga bo'lib yechishni o'rgatish.\n2. Ma'lumotlarni zaxiralash tizimlarida lentalar va disklarni almashtirish jadvallari (Grandfather-Father-Son backup).\n3. Psixologik neyrologik testlar (miya rejalashtirish qobiliyatini tekshirish).",
      "en": "1. Core curriculum benchmark for teaching Divide-and-Conquer decomposition.\n2. Backup rotation scheduling in archival storage systems (Grandfather-Father-Son tape rotation).\n3. Neuropsychological cognitive testing of frontal lobe executive function.",
      "ru": "1. Базовый пример для развития рекурсивного алгоритмического мышления.\n2. Схемы ротации резервных копий (схема «Дед-Отец-Сын» для магнитных лент).\n3. Нейропсихологические тесты когнитивных способностей планирования."
    },
    "complexity": {
      "timeBest": "O(2ⁿ)",
      "timeAvg": "O(2ⁿ)",
      "timeWorst": "O(2ⁿ)",
      "space": "O(n)",
      "notes": {
        "uz": "Minimal harakatlar soni aniq 2ⁿ - 1 taga teng. Rekursiya chuqurligi esa n ta freym (O(n)).",
        "en": "Minimal moves required is mathematically proven to be 2ⁿ - 1. Recursion stack depth is strictly O(n).",
        "ru": "Минимальное число ходов математически равно 2ⁿ - 1. Глубина стека вызовов составляет O(n)."
      }
    },
    "steps": {
      "uz": [
        "Baza sharti: agar `n == 1` bo'lsa, diskni to'g'ridan-to'g'ri A dan C ga ko'chirish.",
        "1-qadam: Yuqoridagi `n - 1` ta diskni A dan B ga C orqali ko'chirish (`Hanoi(n - 1, A, C, B)`).",
        "2-qadam: Eng katta n-chi diskni A dan C ga ko'chirish.",
        "3-qadam: B dagi `n - 1` ta diskni B dan C ga A orqali ko'chirish (`Hanoi(n - 1, B, A, C)`)."
      ],
      "en": [
        "Base case: if `n == 1`, move single disc directly from source to target.",
        "Step 1: Move top `n - 1` discs from source A to auxiliary B using target C (`Hanoi(n - 1, A, C, B)`).",
        "Step 2: Move the largest n-th disc directly from A to C.",
        "Step 3: Move the `n - 1` discs from auxiliary B to target C using source A (`Hanoi(n - 1, B, A, C)`)."
      ],
      "ru": [
        "Базовый случай: при `n == 1` перенос диска напрямую с A на C.",
        "Шаг 1: перенос `n - 1` дисков с A на B через C (`Hanoi(n - 1, A, C, B)`).",
        "Шаг 2: перенос самого большого диска с A на C.",
        "Шаг 3: перенос `n - 1` дисков с B на C через A (`Hanoi(n - 1, B, A, C)`)."
      ]
    },
    "pros": {
      "uz": [
        "Murakkab boshqotirmani atigi 3 qator kod bilan to'liq va optimal yechadi",
        "Rekursiyaning kuchi va go'zalligini namoyon etadi"
      ],
      "en": [
        "Solves a seemingly intricate puzzle in three lines of elegant recursion",
        "Optimal solution (no shorter path exists)"
      ],
      "ru": [
        "Элегантное решение сложнейшей задачи тремя строками кода",
        "Математически оптимальное решение (кратчайший путь)"
      ]
    },
    "cons": {
      "uz": [
        "Disklar soni oshishi bilan qadamlar geometrik tezlikda ko'payadi (masalan, n=64 bo'lsa butun koinot umridan ko'p vaqt oladi)"
      ],
      "en": [
        "Exponential operation count 2ⁿ - 1 (64 discs would take billions of years)"
      ],
      "ru": [
        "Экспоненциальный рост ходов 2ⁿ - 1 (64 диска требуют миллиарды лет)"
      ]
    }
  },
  "bst": {
    "title": {
      "uz": "Binar qidiruv daraxti (Binary Search Tree - BST)",
      "en": "Binary Search Tree (BST)",
      "ru": "Бинарное дерево поиска (BST)"
    },
    "concept": {
      "uz": "Binar qidiruv daraxti (BST) — har bir tugunning chap farzandi qiymati o'zidan kichik (`left < root`), o'ng farzandi qiymati esa o'zidan katta (`right > root`) bo'lgan ierarxik tartiblangan daraxtdir. Bu xususiyat to'plamdan istalgan elementni o'rtacha O(log n) logarifmik vaqtda tezkor qidirish, qo'shish va o'chirish imkonini beradi.",
      "en": "A Binary Search Tree is a node-based binary tree data structure where each node satisfies the BST invariant: all keys in the left subtree are strictly smaller than the node's key, and all keys in the right subtree are strictly greater. This allows O(log n) operations.",
      "ru": "Бинарное дерево поиска (BST) — иерархическая структура, где для каждого узла ключ левого потомка меньше ключа родителя, а правого — больше. Обеспечивает логарифмическую скорость O(log n) для поиска, вставки и удаления."
    },
    "applications": {
      "uz": "1. Doimiy o'zgarib turuvchi dinamik to'plamlarda tezkor qidiruv va tartibli saqlash.\n2. C++ `std::set`, `std::map`, Java `TreeSet`, `TreeMap` (balanslangan Qizil-qora daraxtlar asosi).\n3. Ma'lumotlar bazasi B-Tree va B+Tree indekslarining poydevori.",
      "en": "1. Dynamic search dictionaries requiring fast updates and sorted order maintenance.\n2. Foundational paradigm for self-balancing Red-Black trees in standard libraries (`std::map`, `TreeSet`).\n3. Precursor to database storage B-Tree and B+Tree indexing.",
      "ru": "1. Динамические справочники с частыми поисками и вставками с сохранением порядка.\n2. Основа для сбалансированных красно-черных деревьев в библиотеках (`std::map`, `TreeSet`).\n3. Теоретический фундамент дисковых индексов баз данных (B-Tree, B+Tree)."
    },
    "complexity": {
      "timeBest": "O(log n)",
      "timeAvg": "O(log n)",
      "timeWorst": "O(n)",
      "space": "O(n)",
      "notes": {
        "uz": "Balanslangan daraxtda amallar balandlik bo'yicha O(log n) vaqt oladi. Eng yomon holat O(n) faqat elementlar allaqachon saralangan holda kiritilib daraxt bitta to'g'ri chiziqqa (ro'yxatga) aylanib qolganda yuz beradi.",
        "en": "Operations scale with tree height h: O(log n) when balanced, degrading to linear O(n) if inserted in sorted order without balancing.",
        "ru": "Время зависит от высоты дерева: O(log n) в сбалансированном виде, ухудшаясь до O(n), если элементы вставлялись в отсортированном порядке."
      }
    },
    "steps": {
      "uz": [
        "Ildizdan (`root`) boshlanadi.",
        "Qo'shilayotgan qiymat joriy tugun bilan solishtiriladi: kichik bo'lsa chapga, katta bo'lsa o'ngga o'tiladi.",
        "Bo'sh ko'rsatkich (`nullptr`) topilganda yangi `Node` ulanadi.",
        "O'chirishda: 0 bolali bo'lsa o'chiriladi, 1 bolali bo'lsa bola bilan almashtiriladi, 2 bolali bo'lsa o'ng tomondagi eng kichik (Inorder Successor) bilan o'rin almashadi."
      ],
      "en": [
        "Start at root.",
        "Compare target value: if smaller branch left, if larger branch right.",
        "When a `nullptr` branch is reached, link new `Node`.",
        "Deletion: 0 children: delete directly; 1 child: link child to parent; 2 children: replace with in-order successor."
      ],
      "ru": [
        "Старт от корня.",
        "Сравнение: если значение меньше — идем влево, если больше — вправо.",
        "При достижении `nullptr` привязывается новый узел.",
        "Удаление: без потомков — удаление; 1 потомок — замена потомком; 2 потомка — замена на наименьший элемент правого поддерева."
      ]
    },
    "pros": {
      "uz": [
        "Dinamik to'plamlarda O(log n) tezkor qidiruv, qo'shish va o'chirish",
        "Elementlar har doim tartibli holatda saqlanadi",
        "Inorder aylanish orqali o'sish tartibidagi saralangan ro'yxat olinadi"
      ],
      "en": [
        "Fast O(log n) average lookups, insertions, and deletions",
        "Maintains items in continuously sorted order",
        "Inorder traversal effortlessly yields sorted sequence"
      ],
      "ru": [
        "Быстрый поиск, вставка и удаление в среднем за O(log n)",
        "Поддержание данных в постоянном порядке",
        "Симметричный обход (Inorder) дает отсортированный массив"
      ]
    },
    "cons": {
      "uz": [
        "Balanslanmasa bir chiziqqa degradatsiyaga uchrab O(n) ga aylanadi (AVL yoki RB-Tree kerak)",
        "Xotirada ikkita ko'rsatkich (left, right) saqlash talab etiladi"
      ],
      "en": [
        "Can degenerate into a skewed linked list O(n) without rebalancing (requires AVL/Red-Black)",
        "Pointer overhead for left and right children"
      ],
      "ru": [
        "Риск вырождения в связный список со сложностью O(n) (требуется балансировка AVL/RB)",
        "Расход памяти на указатели левого и правого поддеревьев"
      ]
    }
  },
  "traversal": {
    "title": {
      "uz": "Daraxtni aylanib chiqish (Tree Traversals)",
      "en": "Binary Tree Traversals",
      "ru": "Обходы бинарного дерева"
    },
    "concept": {
      "uz": "Daraxtni aylanib chiqish — binar daraxtdagi barcha tugunlarni aniq tartib bilan bir martadan ziyorat qilish jarayonidir. Asosiy turlari: Inorder (Chap, Ildiz, O'ng — BST da o'sish tartibida chiqaradi), Preorder (Ildiz, Chap, O'ng — nusxalash va saqlash uchun), Postorder (Chap, O'ng, Ildiz — o'chirish va ifodalar uchun), Level-order (BFS — qatlamlar bo'yicha).",
      "en": "Tree traversal is the process of visiting each node in a binary tree exactly once. Canonical forms: Inorder (Left, Root, Right — yields ascending keys in BST), Preorder (Root, Left, Right — tree cloning/serialization), Postorder (Left, Right, Root — deletion/expression evaluation), and Level-order (BFS breadth traversal).",
      "ru": "Обход дерева — посещение всех узлов ровно по одному разу. Основные виды: Inorder (Левый, Корень, Правый — сортированный вывод BST), Preorder (Корень, Левый, Правый — клонирование/сериализация), Postorder (Левый, Правый, Корень — удаление/вычисление выражений), Level-order (обход по уровням)."
    },
    "applications": {
      "uz": "1. Inorder: BST elementlarini saralangan tartibda ekranga chiqarish.\n2. Preorder: Daraxt tuzilmasini faylga saqlash (serialization) va nusxasini yaratish.\n3. Postorder: Daraxt tugunlarini xotiradan tozalash (delete tree) va matematik ifodalar daraxtini hisoblash.\n4. Level-order: Tarmoqlar va qatlamlarni kenglik bo'yicha vizualizatsiya qilish.",
      "en": "1. Inorder: Generating strictly sorted arrays from Binary Search Trees.\n2. Preorder: Serializing tree hierarchies to disk or JSON for transmission.\n3. Postorder: Bottom-up memory reclamation and syntax tree evaluation.\n4. Level-order: Breadth-first level-by-level inspection.",
      "ru": "1. Inorder: получение отсортированного списка из дерева BST.\n2. Preorder: сериализация дерева на диск и клонирование структуры.\n3. Postorder: безопасное удаление дерева снизу вверх и вычисление синтаксических деревьев.\n4. Level-order: поуровневый анализ и визуализация иерархии."
    },
    "complexity": {
      "timeBest": "O(n)",
      "timeAvg": "O(n)",
      "timeWorst": "O(n)",
      "space": "O(h)",
      "notes": {
        "uz": "Barcha n ta tugun bir martadan aylanib chiqiladi (O(n)). Rekursiya steki balandlik h ga teng (O(log n) dan O(n) gacha).",
        "en": "Visits every node exactly once (O(n)). Recursion stack space equals tree height h: O(log n) balanced up to O(n) skewed.",
        "ru": "Каждый узел посещается ровно один раз (O(n)). Память стека вызовов пропорциональна высоте дерева h (от O(log n) до O(n))."
      }
    },
    "steps": {
      "uz": [
        "Inorder(node): Inorder(node->left) -> Print(node) -> Inorder(node->right).",
        "Preorder(node): Print(node) -> Preorder(node->left) -> Preorder(node->right).",
        "Postorder(node): Postorder(node->left) -> Postorder(node->right) -> Print(node).",
        "Level-order: Navbatga (Queue) ildiz qo'yiladi, navbatdan olinib bolalari navbatga kiritiladi."
      ],
      "en": [
        "Inorder: `traverse(left) -> visit(root) -> traverse(right)`.",
        "Preorder: `visit(root) -> traverse(left) -> traverse(right)`.",
        "Postorder: `traverse(left) -> traverse(right) -> visit(root)`.",
        "Level-order: enqueue root, pop and visit, enqueue existing children until queue empty."
      ],
      "ru": [
        "Inorder: обход левого -> визит узла -> обход правого.",
        "Preorder: визит узла -> обход левого -> обход правого.",
        "Postorder: обход левого -> обход правого -> визит узла.",
        "Level-order: корень в очередь; пока очередь не пуста: извлечение, печать, добавление потомков."
      ]
    },
    "pros": {
      "uz": [
        "Daraxtdagi har qanday ma'lumotni to'liq qamrab oladi",
        "Har xil vazifalar uchun turli aylanish ketma-ketliklari mavjud"
      ],
      "en": [
        "Exhaustive processing of all hierarchical data",
        "Specialized ordering caters to distinct systems tasks"
      ],
      "ru": [
        "Полный и гарантированный обход всех узлов дерева",
        "Разные стратегии обхода под конкретные практические задачи"
      ]
    },
    "cons": {
      "uz": [
        "Chuqur daraxtlarda rekursiya steki to'lib ketishi mumkin (iterativ stek bilan bartaraf etiladi)"
      ],
      "en": [
        "Recursive variants risk call stack overflow on deep unbalanced trees"
      ],
      "ru": [
        "Риск переполнения стека на глубоких несбалансированных деревьях"
      ]
    }
  },
  "linear": {
    "title": {
      "uz": "Chiziqli qidiruv (Linear Search)",
      "en": "Linear Search",
      "ru": "Линейный поиск"
    },
    "concept": {
      "uz": "Chiziqli qidiruv — massiv yoki ro'yxat elementlarini boshidan oxirigacha birma-bir qidirilayotgan qiymat bilan ketma-ket solishtirib chiquvchi eng sodda qidiruv algoritmidir. Massivning saralangan bo'lishini talab qilmaydi.",
      "en": "Linear Search sequentially checks every element in an array or list against the target key from start to end until a match is found or the collection is exhausted. Requires zero preprocessing or ordering.",
      "ru": "Линейный поиск последовательно перебирает каждый элемент массива или списка от начала до конца, сравнивая с искомым значением. Не требует никакой предварительной сортировки."
    },
    "applications": {
      "uz": "1. Kichik to'plamlarda (n <= 20) bir martalik tezkor qidiruv.\n2. Tartiblanmagan ixtiyoriy ro'yxatlar va bog'langan ro'yxatlarda qidirish.\n3. Har bir element har xil xususiyatga ega bo'lgan murakkab ob'ektlar qidiruvi.",
      "en": "1. Ad-hoc lookups on small unindexed datasets (n <= 20).\n2. Unsorted sequential containers and linked lists.\n3. Arbitrary object filtering by non-key properties.",
      "ru": "1. Разовый поиск в небольших несортированных наборах данных (n <= 20).\n2. Поиск в связных списках, где невозможен бинарный поиск.\n3. Фильтрация объектов по произвольным полям."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(n)",
      "timeWorst": "O(n)",
      "space": "O(1)",
      "notes": {
        "uz": "Eng yaxshi holatda qidirilayotgan element 1-o'rinda topiladi O(1). O'rtacha va eng yomon holatda butun massivni ko'rib chiqish talab etiladi O(n).",
        "en": "Best case O(1) if target is at index 0. Average and worst cases inspect O(n) items.",
        "ru": "Лучший случай O(1), если элемент на первой позиции. В среднем и худшем случаях требуется O(n) сравнений."
      }
    },
    "steps": {
      "uz": [
        "`i = 0` dan `n - 1` gacha sikl boshlanadi.",
        "`A[i] == target` ekanligi solishtiriladi.",
        "Agar teng bo'lsa, qidiruv to'xtatilib `i` indeksi qaytariladi.",
        "Oxirigacha topilmasa, `-1` (topilmadi) qaytariladi."
      ],
      "en": [
        "Iterate `i` from `0` to `n - 1`.",
        "Compare `A[i] == target`.",
        "If matched, terminate immediately and return index `i`.",
        "If loop finishes without a match, return `-1`."
      ],
      "ru": [
        "Цикл `i` от `0` до `n - 1`.",
        "Сравнение `A[i] == target`.",
        "При совпадении поиск завершается с возвратом индекса `i`.",
        "Если совпадений нет, возвращается `-1`."
      ]
    },
    "pros": {
      "uz": [
        "Massivning saralangan bo'lishi shart emas",
        "Har qanday ma'lumotlar tuzilmasida ishlaydi",
        "Kodi nihoyatda sodda"
      ],
      "en": [
        "Works on unsorted and unindexed data",
        "Applies to any container including linked lists",
        "Extremely simple implementation"
      ],
      "ru": [
        "Не требует отсортированности массива",
        "Работает с любыми структурами, включая списки",
        "Предельная простота реализации"
      ]
    },
    "cons": {
      "uz": [
        "Katta hajmdagi to'plamlarda juda sekin O(n)"
      ],
      "en": [
        "Hopelessly slow on large-scale datasets O(n)"
      ],
      "ru": [
        "Слишком медленный на больших объемах данных O(n)"
      ]
    }
  },
  "binary": {
    "title": {
      "uz": "Binar qidiruv (Binary Search)",
      "en": "Binary Search",
      "ru": "Бинарный поиск"
    },
    "concept": {
      "uz": "Binar qidiruv — faqat saralangan massivlarda ishlovchi yuqori samarali algoritm. Har bir qadamda qidiruv sohasining o'rtadagi elementi (`mid`) tekshiriladi: agar u qidirilayotgan songa teng bo'lsa qidiruv tugaydi; kichik bo'lsa chap yarmi, katta bo'lsa o'ng yarmi tashlab yuborilib, qidiruv maydoni har qadamda roppa-rosa 2 barobarga qisqartiriladi.",
      "en": "Binary Search is a lightning-fast logarithmic search algorithm operating strictly on sorted collections. By repeatedly comparing the target against the median element (`mid`), it discards half of the remaining search space in every single step.",
      "ru": "Бинарный поиск — высокоэффективный алгоритм, работающий строго на отсортированных массивах. Сравнивая цель со средним элементом (`mid`), он на каждом шаге отсекает ровно половину области поиска."
    },
    "applications": {
      "uz": "1. Katta ma'lumotlar bazalarida indekslar bo'yicha qidiruv.\n2. Lug'atlarda so'zlarni chaqmoqdek tez topish.\n3. Git tizimida `git bisect` — xatolik paydo bo'lgan commitni binar qidiruv bilan topish.\n4. Matematik tenglamalarning ildizlarini aniqlash (biseksiya usuli).",
      "en": "1. Database index lookups on sorted primary keys.\n2. Dictionary word lookups in lexical databases.\n3. Version control regression tracking (`git bisect`).\n4. Numerical root finding via bisection methods.",
      "ru": "1. Поиск по первичным индексам в базах данных.\n2. Мгновенный поиск слов в словарях.\n3. Поиск багов в истории версий (`git bisect`).\n4. Численное нахождение корней уравнений методом бисекции."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(log n)",
      "timeWorst": "O(log n)",
      "space": "O(1)",
      "notes": {
        "uz": "1 million elementdan bor-yo'g'i 20 ta qadamda, 1 milliard elementdan esa atigi 30 ta qadamda qidirilayotgan qiymatni topadi!",
        "en": "Discovers any element among 1,000,000 items in <= 20 steps, and 1,000,000,000 items in <= 30 steps!",
        "ru": "Находит элемент среди 1 000 000 записей всего за 20 шагов, а среди миллиарда — всего за 30 шагов!"
      }
    },
    "steps": {
      "uz": [
        "`low = 0`, `high = n - 1` chegaralari o'rnatiladi.",
        "Sikl: `low <= high` bo'lganda `mid = low + (high - low) / 2` hisoblanadi.",
        "Agar `A[mid] == target` bo'lsa, `mid` indeksi qaytariladi.",
        "Agar `A[mid] < target` bo'lsa: `low = mid + 1` (o'ng yarmi); aks holda `high = mid - 1` (chap yarmi)."
      ],
      "en": [
        "Establish boundaries: `low = 0`, `high = n - 1`.",
        "While `low <= high`: compute `mid = low + (high - low) / 2`.",
        "If `A[mid] == target`, return `mid`.",
        "If `A[mid] < target`, shift right: `low = mid + 1`; else shift left: `high = mid - 1`."
      ],
      "ru": [
        "Установка границ: `low = 0`, `high = n - 1`.",
        "Пока `low <= high`: расчет `mid = low + (high - low) / 2`.",
        "Если `A[mid] == target`, возврат индекса `mid`.",
        "Если `A[mid] < target`, смещение вправо: `low = mid + 1`; иначе влево: `high = mid - 1`."
      ]
    },
    "pros": {
      "uz": [
        "Aql bovar qilmas logarifmik O(log n) yuqori tezlik",
        "Qo'shimcha xotira talab qilmaydi O(1) (iterativ)",
        "Katta hajmdagi to'plamlarda tengsiz samaradorlik"
      ],
      "en": [
        "Incredible O(log n) speed scaling seamlessly to billions of records",
        "Strictly O(1) auxiliary space (iterative)",
        "Golden standard for sorted arrays"
      ],
      "ru": [
        "Колоссальная скорость O(log n) на миллиардах записей",
        "Не требует памяти O(1) в итеративном виде",
        "Золотой стандарт поиска"
      ]
    },
    "cons": {
      "uz": [
        "Massiv mutlaqo oldindan saralangan bo'lishi shart",
        "Bog'langan ro'yxatlarda ishlamaydi (indeks bilan o'rtaga kirib bo'lmaydi)"
      ],
      "en": [
        "Requires strictly pre-sorted data (sorting overhead O(n log n) if unsorted)",
        "Cannot be utilized efficiently on linked lists"
      ],
      "ru": [
        "Массив обязан быть строго отсортирован",
        "Неэффективен на связных списках (нет прямого доступа к середине)"
      ]
    }
  },
  "trie": {
    "title": {
      "uz": "Trie (Prefiks daraxti)",
      "en": "Trie (Prefix Tree)",
      "ru": "Префиксное дерево (Trie)"
    },
    "concept": {
      "uz": "Trie (Prefiks daraxti) — René de la Briandais (1959) va Edward Fredkin (1960) tomonidan taklif etilgan no-binar daraxt tuzilmasi. Unda kalitlar (so'zlar) butunligicha emas, balki belgilar bo'yicha ketma-ket qirralarda saqlanadi. Har bir umumiy prefiksli so'zlar umumiy yo'ldan foydalanadi, har bir tugun esa `isEndOfWord` bayrog'iga ega bo'ladi.",
      "en": "Invented by René de la Briandais and Edward Fredkin, a Trie (Prefix Tree) is a specialized tree for associative string search. Characters are mapped along edges so all words sharing common prefixes share the same node ancestry, culminating at terminal flags (`isEndOfWord`).",
      "ru": "Префиксное дерево (Trie) — древовидная структура для хранения строк, где ребра соответствуют символам. Строки с общими префиксами используют общий путь от корня, а конец слова отмечается флагом `isEndOfWord`."
    },
    "applications": {
      "uz": "1. Qidiruv tizimlarida avtomatik to'ldirish (Google Autocomplete / Search Suggestions).\n2. Matn muharrirlarida imlo tekshiruvi (Spell Checking) va lug'at qidiruvi.\n3. Mobil telefonlardagi T9 klaviatura va kontaktlar qidiruvi.\n4. IP tarmoq marshrutlash jadvallari (Longest Prefix Matching).",
      "en": "1. Search engine live autocomplete and predictive search suggestions.\n2. Word processor spell checking and rapid lexicon lookups.\n3. Mobile keyboard predictive text (T9) and contacts filtering.\n4. Network IP packet routing (Longest Prefix Match).",
      "ru": "1. Автодополнение в поисковых системах (Google Autocomplete).\n2. Проверка правописания (Spell checker) в текстовых редакторах.\n3. Предиктивный ввод Т9 и поиск контактов в телефонах.\n4. Маршрутизация сетевых пакетов по самому длинному префиксу (LPM)."
    },
    "complexity": {
      "timeBest": "O(L)",
      "timeAvg": "O(L)",
      "timeWorst": "O(L)",
      "space": "O(ALPHABET * L * N)",
      "notes": {
        "uz": "So'zni qidirish va qo'shish vaqti faqat so'z uzunligi L ga bog'liq! Lug'atda 10 ta so'z bormi yoki 1 milliard so'z bormi, qidiruv baribir bir xil O(L) soniyada bajariladi.",
        "en": "Lookup and insertion time depends exclusively on string length L, completely independent of total word count N in the dictionary!",
        "ru": "Время поиска и вставки зависит только от длины слова L и вообще не зависит от количества слов N в словаре!"
      }
    },
    "steps": {
      "uz": [
        "Boshlang'ich `root` bo'sh tugunidan boshlanadi.",
        "So'zning har bir harfi uchun bolalar ro'yxatida mos tugun bor-yo'qligi tekshiriladi.",
        "Agar tugun bo'lmasa, yangi `TrieNode` yaratiladi.",
        "So'zning so'nggi harfiga kelganda tugunning `isEndOfWord = true` belgilanadi."
      ],
      "en": [
        "Start traversal at `root` node.",
        "For each character in the word, check if a child edge exists.",
        "If absent, allocate and attach a new `TrieNode`.",
        "At the terminal character, flag `isEndOfWord = true`."
      ],
      "ru": [
        "Старт от корня `root`.",
        "Для каждого символа слова проверяется наличие дочернего узла.",
        "Если ребра нет, создается новый `TrieNode`.",
        "На последнем символе слова выставляется флаг `isEndOfWord = true`."
      ]
    },
    "pros": {
      "uz": [
        "Qidirish vaqti lug'at hajmiga mutlaqo bog'liq emas: faqat O(L)",
        "Prefiks bo'yicha qidiruv va avto-to'ldirish uchun jahondagi eng qulay tuzilma",
        "Umumiy prefiksga ega so'zlarni bitta yo'lda saqlaydi"
      ],
      "en": [
        "Search speed independent of total dictionary size: strictly O(L)",
        "Unrivaled excellence for prefix querying and autocomplete",
        "Common prefixes share consolidated branch paths"
      ],
      "ru": [
        "Скорость поиска зависит только от длины слова L: O(L)",
        "Идеальная структура для автодополнения и префиксного поиска",
        "Слова с общими префиксами экономят общие пути"
      ]
    },
    "cons": {
      "uz": [
        "Har bir tugunda alifbo o'lchamidagi ko'rsatkichlar massivi (masalan 26 ta) bo'lgani sababli ko'proq xotira sarflaydi"
      ],
      "en": [
        "High memory consumption due to child pointer tables at every node"
      ],
      "ru": [
        "Высокий расход памяти из-за массивов указателей на алфавит в каждом узле"
      ]
    }
  },
  "chaining": {
    "title": {
      "uz": "Xeshlash: Zanjirlash usuli (Chaining)",
      "en": "Hashing with Separate Chaining",
      "ru": "Хеширование: Метод цепочек (Chaining)"
    },
    "concept": {
      "uz": "Xeshlash — ixtiyoriy kalitni xesh-funksiya (h(key) = key % M) orqali massiv indeksiga aylantirib, elementlarni o'rtacha O(1) o'zgarmas vaqtda topish usulidir. Agar ikkita turli kalit bir xil indeksga tushib qolsa (kolliziya / collision), zanjirlash usulida o'sha katakda bir bog'lamli ro'yxat (linked list) ochilib, elementlar zanjir ko'rinishida ulab qo'yiladi.",
      "en": "Hashing maps arbitrary keys to array buckets via a hash function h(key). Separate Chaining resolves collisions (when different keys map to the identical bucket) by storing colliding entries in a linked list at that bucket, achieving average O(1) operations.",
      "ru": "Хеширование преобразует ключи в индексы массива с помощью хеш-функции h(key). Метод цепочек разрешает коллизии (совпадение индексов), сохраняя конфликтующие элементы в виде связного списка в соответствующей ячейке, обеспечивая O(1) в среднем."
    },
    "applications": {
      "uz": "1. Dasturlash tillaridagi tezkor to'plam va lug'atlar (C++ `unordered_map`, Java `HashMap`, Python `dict`, JS `Map`).\n2. Ma'lumotlar bazalarida indeksatsiya va tezkor kalit-qiymat keshlar (Redis, Memcached).\n3. Kompilyatorlarda simvollar jadvali (Symbol Table) va o'zgaruvchilarni qidirish.",
      "en": "1. High-speed associative containers in standard libraries (`unordered_map`, `HashMap`, `dict`).\n2. Key-value caches and distributed storage (Redis, Memcached).\n3. Compiler symbol tables and identifier lookup.",
      "ru": "1. Ассоциативные массивы и словари языков (`unordered_map`, `HashMap`, `dict`, `Map`).\n2. Кэши баз данных и хранилища ключ-значение (Redis, Memcached).\n3. Таблицы символов и идентификаторов в компиляторах."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(n)",
      "space": "O(M + n)",
      "notes": {
        "uz": "Yaxshi xesh-funksiya bilan qidirish, qo'shish va o'chirish o'rtacha O(1) vaqt oladi. Eng yomon holat O(n) barcha elementlar bitta katakka tushib qolgandagina yuz beradi.",
        "en": "Average search, insertion, and deletion run in O(1) with uniform hashing. Worst case O(n) occurs if all keys collide into a single bucket.",
        "ru": "Средняя сложность поиска, вставки и удаления — O(1). Худший случай O(n) возможен только при вырождении всех ключей в одну ячейку."
      }
    },
    "steps": {
      "uz": [
        "Kalit uchun xesh indeksi hisoblanadi: `idx = hash(key) % table_size`.",
        "Qo'shish: `table[idx]` boshidagi bog'langan ro'yxatga yangi tugun qo'shiladi.",
        "Qidirish: `table[idx]` zanjiri bo'ylab siljib qidirilayotgan kalit topiladi.",
        "O'chirish: zanjirdagi mos tugun ro'yxatdan uzilib xotirasi ozod etiladi."
      ],
      "en": [
        "Calculate hash index: `idx = hash(key) % table_size`.",
        "Insert: prepend a new node to the linked list at bucket `table[idx]`.",
        "Search: traverse the linked list at `table[idx]` to find matching key.",
        "Delete: unlink the target node from bucket list and free memory."
      ],
      "ru": [
        "Вычисление индекса ячейки: `idx = hash(key) % table_size`.",
        "Вставка: добавление нового узла в связный список ячейки `table[idx]`.",
        "Поиск: последовательный проход по цепочке ячейки `table[idx]`.",
        "Удаление: исключение узла из цепочки и освобождение памяти."
      ]
    },
    "pros": {
      "uz": [
        "O'rtacha O(1) aql bovar qilmas chaqmoqdek tezlik",
        "Jadval to'lib ketganda ham yangi elementlarni qabul qila oladi",
        "Kolliziyalarni oddiy va ishonchli hal qiladi"
      ],
      "en": [
        "Exceptional average O(1) performance for lookups and mutations",
        "Gracefully handles table load factor without breaking",
        "Simple and robust collision handling"
      ],
      "ru": [
        "Колоссальная средняя скорость O(1)",
        "Никогда не переполняется полностью (принимает новые элементы)",
        "Простое и надежное разрешение коллизий"
      ]
    },
    "cons": {
      "uz": [
        "Yomon xesh-funksiya tanlansa zanjirlar uzayib ketadi va tezlik O(n) ga tushadi",
        "Ko'rsatkichlar (pointers) uchun qo'shimcha xotira sarflanadi"
      ],
      "en": [
        "Degrades to O(n) if poor hash function clusters items into long chains",
        "Pointer overhead for linked list nodes"
      ],
      "ru": [
        "Деградация до O(n) при плохой хеш-функции и длинных цепочках",
        "Расход памяти на указатели узлов связного списка"
      ]
    }
  },
  "adj_matrix": {
    "title": {
      "uz": "Graflar: Qo'shnilik matritsasi (Adjacency Matrix)",
      "en": "Adjacency Matrix",
      "ru": "Матрица смежности"
    },
    "concept": {
      "uz": "Qo'shnilik matritsasi — graf cho'qqilari orasidagi bog'liqlikni ifodalovchi V x V o'lchamli ikki o'lchovli massivdir (matritsa). Agar u va v cho'qqilar orasida qirra mavjud bo'lsa M[u][v] = 1, aks holda 0 bo'ladi. Vaznli graflarda 1 o'rniga qirra vazni yoziladi.",
      "en": "An Adjacency Matrix represents a graph of V vertices as a 2D boolean or weighted array of size V x V. Cell M[u][v] holds 1 (or edge weight) if an edge connects u to v, and 0 otherwise.",
      "ru": "Матрица смежности представляет граф с V вершинами в виде двумерного массива размера V x V. Ячейка M[u][v] содержит 1 (или вес ребра), если между вершинами u и v есть ребро, и 0 в противном случае."
    },
    "applications": {
      "uz": "1. Zich graflar (Dense Graphs — qirralar soni juda ko'p bo'lgan tizimlar).\n2. Shaharlararo to'g'ridan-to'g'ri reyslar va yo'llar bog'liqligini bir zumda O(1) da tekshirish.\n3. Floyd-Varshall kabi barcha juftliklar orasidagi eng qisqa yo'lni topuvchi matritsaviy algoritmlar.",
      "en": "1. Dense graphs where edge count approaches V².\n2. Instant O(1) verification of edge existence between any two vertices.\n3. All-pairs shortest path dynamic programming (Floyd-Warshall algorithm).",
      "ru": "1. Плотные графы, где число ребер стремится к V².\n2. Мгновенная проверка наличия ребра между любыми двумя вершинами за O(1).\n3. Алгоритмы нахождения кратчайших путей между всеми парами (Флойд-Уоршелл)."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(1)",
      "space": "O(V²)",
      "notes": {
        "uz": "Ikki cho'qqi tutashganligini tekshirish yoki qirra qo'shish qat'iy O(1) vaqt oladi. Ammo xotira sarfi V² katakchani talab qiladi.",
        "en": "Checking edge existence or toggling an edge is strictly O(1). Requires quadratic O(V²) memory.",
        "ru": "Проверка наличия ребра и его добавление выполняются строго за O(1). Требует квадратичной памяти O(V²)."
      }
    },
    "steps": {
      "uz": [
        "`V x V` o'lchamli 2D matritsa e'lon qilinadi va 0 lar bilan to'ldiriladi.",
        "Qirra qo'shishda: `M[u][v] = 1;` (yo'naltirilmagan graf bo'lsa `M[v][u] = 1;`).",
        "Qirra o'chirishda: `M[u][v] = 0;`.",
        "Tutashlikni tekshirish: `M[u][v] == 1` sharti bir zumda tekshiriladi."
      ],
      "en": [
        "Allocate 2D array of size `V x V` initialized to zeroes.",
        "Add edge: `M[u][v] = 1;` (for undirected graphs also set `M[v][u] = 1;`).",
        "Remove edge: set `M[u][v] = 0;`.",
        "Query edge: inspect `M[u][v] == 1` in O(1)."
      ],
      "ru": [
        "Инициализация массива `V x V` нулями.",
        "Добавление ребра: `M[u][v] = 1;` (для неориентированного графа `M[v][u] = 1;`).",
        "Удаление ребра: `M[u][v] = 0;`.",
        "Проверка ребра: мгновенная проверка `M[u][v] == 1`."
      ]
    },
    "pros": {
      "uz": [
        "Ikki cho'qqi orasida qirra borligini tekshirish O(1) o'zgarmas tezlikda",
        "Matritsali operatsiyalar va grafik algoritmlar uchun juda qulay"
      ],
      "en": [
        "Instant O(1) edge existence queries",
        "Natural fit for matrix-based algorithms (Floyd-Warshall)"
      ],
      "ru": [
        "Мгновенная проверка наличия ребра за O(1)",
        "Удобство для матричных алгоритмов (Флойд-Уоршелл)"
      ]
    },
    "cons": {
      "uz": [
        "Siyrak graflarda (qirralar kam bo'lganda) ulkan xotira sarfi O(V²)",
        "Yangi cho'qqi qo'shish butun matritsani qayta o'lchashni talab qiladi"
      ],
      "en": [
        "Quadratic space waste O(V²) on sparse graphs",
        "Adding new vertices requires expensive matrix reallocation"
      ],
      "ru": [
        "Квадратичный перерасход памяти O(V²) на разреженных графах",
        "Добавление вершины требует перевыделения матрицы"
      ]
    }
  },
  "adj_list": {
    "title": {
      "uz": "Graflar: Qo'shnilik ro'yxati (Adjacency List)",
      "en": "Adjacency List",
      "ru": "Список смежности"
    },
    "concept": {
      "uz": "Qo'shnilik ro'yxati — grafning har bir cho'qqisi uchun unga qo'shni bo'lgan barcha cho'qqilar ro'yxatini saqlovchi juda tejamkor reprezentatsiyadir. Amaliyotdagi deyarli barcha real graflar siyrak (Sparse) bo'lgani sababli, u xotiradan optimal O(V + E) hajmda foydalanadi.",
      "en": "An Adjacency List represents a graph as an array of lists/vectors. Each vertex stores a collection of its immediate adjacent neighbors. Because almost all real-world graphs are sparse, it uses optimal O(V + E) space.",
      "ru": "Список смежности хранит граф в виде массива списков. Для каждой вершины хранится список только смежных с ней вершин. Идеален для большинства практических разреженных графов за счет компактности O(V + E)."
    },
    "applications": {
      "uz": "1. Ijtimoiy tarmoqlar (Facebook, Telegram do'stlik aloqalari — milliardlab foydalanuvchilar).\n2. Veb-sahifalar internet graflari va giperhavolalar tarmog'i.\n3. Kenglik (BFS) va Chuqurlik (DFS) bo'yicha qidiruv algoritmlarining eng optimal bazasi.",
      "en": "1. Social network friendship graphs (billions of sparse relationships).\n2. Web crawlers and world-wide-web hyperlink graphs.\n3. The premier representation for BFS and DFS graph traversals.",
      "ru": "1. Социальные сети (графы дружбы и подписок на миллиарды пользователей).\n2. Поисковые пауки и паутина гиперссылок интернета.\n3. Стандартная основа для алгоритмов обхода графов BFS и DFS."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(deg(V))",
      "timeWorst": "O(V)",
      "space": "O(V + E)",
      "notes": {
        "uz": "Xotira sarfi bo'yicha eng mukammal tuzilma O(V + E). Cho'qqining barcha qo'shnilarini aylanib chiqish cho'qqi darajasiga (degree) bog'liq.",
        "en": "Optimal space complexity O(V + E). Iterating all neighbors of vertex u takes time proportional to its degree.",
        "ru": "Оптимальная память O(V + E). Перебор всех соседей вершины занимает время, пропорциональное ее степени deg(V)."
      }
    },
    "steps": {
      "uz": [
        "`vector<int> adj[V];` massivi yaratiladi.",
        "Qirra qo'shish: `adj[u].push_back(v);` (yo'naltirilmagan bo'lsa `adj[v].push_back(u);`).",
        "Qo'shnilarni ko'rish: `for (int neighbor : adj[u])` orqali to'g'ridan-to'g'ri o'tiladi.",
        "Xotira faqat mavjud qirralar sonicha ajratiladi."
      ],
      "en": [
        "Initialize array of dynamic lists: `vector<int> adj[V];`.",
        "Add edge: `adj[u].push_back(v);` (and `adj[v].push_back(u);` if undirected).",
        "Iterate neighbors directly via `for (int neighbor : adj[u])` without testing non-edges.",
        "Memory footprint scales strictly with actual edge count E."
      ],
      "ru": [
        "Инициализация массива списков: `vector<int> adj[V];`.",
        "Добавление ребра: `adj[u].push_back(v);` (и `adj[v].push_back(u);` для неориентированного).",
        "Прямой обход соседей `for (int neighbor : adj[u])` без холостых проверок.",
        "Память выделяется только под реально существующие ребра."
      ]
    },
    "pros": {
      "uz": [
        "O'ta tejamkor xotira sarfi O(V + E)",
        "Cho'qqining barcha qo'shnilarini bir zumda aylanib chiqish imkoniyati",
        "Yangi cho'qqi va qirralarni dinamik qo'shish oson"
      ],
      "en": [
        "Optimal O(V + E) memory scaling seamlessly to massive networks",
        "Effortless neighborhood iteration without scanning dummy zeroes",
        "Dynamic edge additions"
      ],
      "ru": [
        "Оптимальная память O(V + E) для миллиардных графов",
        "Быстрый перебор соседей без холостых нулей",
        "Легкое динамическое добавление ребер"
      ]
    },
    "cons": {
      "uz": [
        "Ikki cho'qqi orasida qirra borligini tekshirish qo'shnilar ro'yxatini ko'rishni talab qiladi O(deg(V))"
      ],
      "en": [
        "Testing edge existence takes O(degree(u)) rather than O(1)"
      ],
      "ru": [
        "Проверка наличия ребра требует перебора списка соседей O(deg(u))"
      ]
    }
  },
  "bfs": {
    "title": {
      "uz": "Kenglik bo'yicha qidirish (Breadth-First Search - BFS)",
      "en": "Breadth-First Search (BFS)",
      "ru": "Поиск в ширину (BFS)"
    },
    "concept": {
      "uz": "Kenglik bo'yicha qidirish (BFS) — boshlang'ich cho'qqidan chiqib, avval uning bevosita 1-darajali qo'shnilarini, so'ngra 2-darajali qo'shnilarini to'lqinsimon (qatlam-qatlam) ziyorat qiluvchi algoritm. U Navbat (Queue) va `visited` massividan foydalanadi hamda vaznsiz grafda har doim eng qisqa yo'lni kafolatlaydi.",
      "en": "Breadth-First Search explores a graph level by level in concentric waves. Starting at a source vertex, it inspects all distance-1 neighbors before advancing to distance-2 neighbors, utilizing a FIFO Queue and visited set. It guarantees the absolute shortest path on unweighted graphs.",
      "ru": "Поиск в ширину обходит граф послойно, концентрическими волнами. Используя очередь FIFO и массив посещенных вершин `visited`, алгоритм сначала посещает всех соседей на расстоянии 1, затем на расстоянии 2 и т.д., гарантируя кратчайший путь в невзвешенном графе."
    },
    "applications": {
      "uz": "1. Vaznsiz grafda eng qisqa yo'lni topish (GPS xaritalar, eng kam o'tishli marshrutlar).\n2. Ijtimoiy tarmoqlarda do'stlarni tavsiya qilish (Siz tanigan odamlar — 6 daraja ajralish qoidasi).\n3. P2P fayl almashish tarmoqlarida yaqin tugunlarni qidirish.\n4. Veb-kroulerlar (Google qidiruv botlari sahifalarni qatlamma-qatlam indekslashi).",
      "en": "1. Shortest path finding on unweighted graphs (GPS fewest-hops transit).\n2. Social network friend recommendations (Degrees of separation / People you may know).\n3. Peer-to-peer torrent discovery.\n4. Search engine web crawling depth management.",
      "ru": "1. Кратчайший путь в невзвешенном графе (минимальное число пересадок/шагов).\n2. Рекомендации друзей в соцсетях («Возможные знакомые», правило 6 рукопожатий).\n3. Поиск ближайших узлов в P2P-сетях.\n4. Поисковые краулеры (поуровневая индексация веб-страниц)."
    },
    "complexity": {
      "timeBest": "O(V + E)",
      "timeAvg": "O(V + E)",
      "timeWorst": "O(V + E)",
      "space": "O(V)",
      "notes": {
        "uz": "Qo'shnilik ro'yxati bilan butun graf O(V + E) vaqtda aylanib chiqiladi. Navbatda ko'pi bilan O(V) ta cho'qqi saqlanadi.",
        "en": "Runs in O(V + E) time using adjacency lists. The queue stores at most O(V) vertices at the broadest frontier.",
        "ru": "Время O(V + E) при использовании списков смежности. Память очереди ограничена O(V) вершинами."
      }
    },
    "steps": {
      "uz": [
        "Boshlang'ich cho'qqi navbatga (`queue`) qo'shiladi va `visited[start] = true` qilinadi.",
        "Navbat bo'shaguncha sikl aylanadi: `curr = queue.front(); queue.pop();`.",
        "`curr` ning barcha qo'shnilari ko'rib chiqiladi.",
        "Agar qo'shni ziyorat qilinmagan bo'lsa: `visited[neighbor] = true; queue.push(neighbor);`."
      ],
      "en": [
        "Enqueue start vertex and mark `visited[start] = true`.",
        "While queue is not empty: `curr = queue.front(); queue.pop();`.",
        "Examine all neighbors of `curr`.",
        "If neighbor unvisited: mark `visited[neighbor] = true` and `queue.push(neighbor)`."
      ],
      "ru": [
        "Стартовая вершина кладется в очередь, `visited[start] = true`.",
        "Пока очередь не пуста: `curr = queue.front(); queue.pop();`.",
        "Перебор всех соседей вершины `curr`.",
        "Если сосед не посещен: `visited[neighbor] = true; queue.push(neighbor);`."
      ]
    },
    "pros": {
      "uz": [
        "Vaznsiz grafda har doim eng qisqa yo'lni kafolatlaydi",
        "Hech qachon cheksiz sikllarda qolib ketmaydi",
        "Qatlamlar bo'yicha tahlil qilish uchun eng zo'r vosita"
      ],
      "en": [
        "Guarantees shortest path on unweighted graphs",
        "Immune to infinite loop traps in cyclic graphs",
        "Ideal for level-order proximity discovery"
      ],
      "ru": [
        "Гарантирует кратчайший путь в невзвешенных графах",
        "Не зацикливается в циклических графах",
        "Идеален для послойного анализа близости"
      ]
    },
    "cons": {
      "uz": [
        "Katta tarmoqlarda navbat xotirasi (RAM) ko'p joy talab qiladi O(V)"
      ],
      "en": [
        "Substantial queue memory requirements O(V) on wide branching networks"
      ],
      "ru": [
        "Большой расход памяти на очередь O(V) при сильном ветвлении графа"
      ]
    }
  },
  "dfs": {
    "title": {
      "uz": "Chuqurlik bo'yicha qidirish (Depth-First Search - DFS)",
      "en": "Depth-First Search (DFS)",
      "ru": "Поиск в глубину (DFS)"
    },
    "concept": {
      "uz": "Chuqurlik bo'yicha qidirish (DFS) — tanlangan yo'nalish bo'ylab iloji boricha eng chuqur cho'qqigacha kirib boruvchi algoritm. Boshi berk ko'chaga borganda esa orqaga qaytadi (Backtracking) va boshqa tarmoqlarni o'rganadi. Stek (Stack) yoki funksiya rekursiyasidan foydalanadi.",
      "en": "Depth-First Search plunges as deeply as possible along each branch before backtracking. Utilizing a Stack or call stack recursion alongside a visited array, it exhausts paths completely before retreating to explore uncharted frontiers.",
      "ru": "Поиск в глубину идет по выбранной ветви до упора. Достигнув тупика, алгоритм возвращается назад (Backtracking) и исследует другие пути. Реализуется через стек или рекурсию с массивом `visited`."
    },
    "applications": {
      "uz": "1. Labirintdan chiqish yo'lini topish (Maze solving) va boshqotirmalar yechimi.\n2. Graflarda sikllarni aniqlash (Cycle detection).\n3. Topologik saralash (Topological Sort — loyiha vazifalari va dasturiy paketlar bog'liqliklarini tartiblash).\n4. Bog'liqlik komponentlarini (Connected Components) aniqlash.",
      "en": "1. Maze generation, pathfinding, and backtrack puzzle solving.\n2. Cycle detection in directed and undirected graphs.\n3. Topological sorting (package manager dependency resolution, compiler build order).\n4. Connected components and biconnectivity analysis.",
      "ru": "1. Прохождение лабиринтов и решение головоломок с возвратом (Backtracking).\n2. Обнаружение циклов в ориентированных и неориентированных графах.\n3. Топологическая сортировка (зависимости пакетов npm/pip, порядок сборки).\n4. Поиск компонент связности и мостов в графе."
    },
    "complexity": {
      "timeBest": "O(V + E)",
      "timeAvg": "O(V + E)",
      "timeWorst": "O(V + E)",
      "space": "O(V)",
      "notes": {
        "uz": "Vaqt murakkabligi O(V + E). Xotira sarfi faqat eng chuqur yo'ldagi rekursiya steki balandligi bilan cheklanadi O(V).",
        "en": "Runs in linear O(V + E) time. Memory is bounded by maximum recursion stack depth O(V).",
        "ru": "Время выполнения O(V + E). Память ограничена максимальной глубиной пути в стеке рекурсии O(V)."
      }
    },
    "steps": {
      "uz": [
        "Joriy cho'qqi `visited[u] = true` qilinadi.",
        "`u` ning har bir qo'shnisi `v` ko'rib chiqiladi.",
        "Agar `v` ziyorat qilinmagan bo'lsa, rekursiv `DFS(v)` chaqiriladi.",
        "Barcha qo'shnilar o'rganib bo'lingach, orqaga qaytiladi (Backtrack)."
      ],
      "en": [
        "Mark current vertex `visited[u] = true`.",
        "Iterate through every neighbor `v` of `u`.",
        "If `v` is unvisited, invoke `DFS(v)` recursively.",
        "When all branches from `u` are exhausted, backtrack to previous caller."
      ],
      "ru": [
        "Отмечаем текущую вершину `visited[u] = true`.",
        "Перебор каждого соседа `v` вершины `u`.",
        "Если сосед не посещен, рекурсивный вызов `DFS(v)`.",
        "После исчерпания всех путей возврат назад (Backtrack)."
      ]
    },
    "pros": {
      "uz": [
        "Xotira sarfi BFS ga qaraganda kamroq (faqat bitta yo'l chuqurligi saqlanadi)",
        "Sikllarni, ko'priklarni va bog'liqliklarni topishda tengsiz",
        "Topologik saralashning yuragi"
      ],
      "en": [
        "More memory-efficient than BFS when branches are deep rather than wide",
        "Premier tool for cycle detection and topological sorting",
        "Natural recursive formulation"
      ],
      "ru": [
        "Меньший расход памяти по сравнению с BFS на узких графах",
        "Идеальный инструмент для поиска циклов и мостов",
        "Основа топологической сортировки"
      ]
    },
    "cons": {
      "uz": [
        "Eng qisqa yo'lni kafolatlamaydi (juda uzoq aylanma yo'ldan borishi mumkin)",
        "Chuqur graflarda rekursiya steki to'lib ketishi mumkin"
      ],
      "en": [
        "Does not guarantee shortest path",
        "Risk of call stack overflow on exceptionally deep graphs"
      ],
      "ru": [
        "Не гарантирует кратчайший путь",
        "Риск переполнения стека на сверхглубоких путях"
      ]
    }
  },
  "linear_ordered": {
    "title": {
      "uz": "Tartiblangan çiziqli qidiruv (Ordered Linear Search)",
      "en": "Ordered Linear Search",
      "ru": "Линейный поиск в упорядоченном массиве"
    },
    "concept": {
      "uz": "Massiv ösiş tartibida saralangan bölsa, joriy A[i] elementi qidirilayotgan qiymatdan katta bölişi bilanoq qidiruv erta töxtatiladi, çunki undan keyingi barça elementlar yanada kattaroq böladi.",
      "en": "In an ascending sorted array, comparison halts early as soon as an element strictly exceeds the target, since subsequent elements are guaranteed to be larger.",
      "ru": "В отсортированном по возрастанию массиве поиск останавливается досрочно при встрече элемента, большего искомого."
    },
    "applications": {
      "uz": "1. Katta bölinmagan kichik saralangan massivlarda qidiruv.\n2. Binar qidiruv xarajatlari kiritilishi noörin bölgan juda qisqa ro'yxatlarda.\n3. Oqimli ma'lumotlarda tartibli keluvchi qiymatlarni erta tekşiriş.",
      "en": "1. Small sorted datasets where binary overhead is unjustified.\n2. Early exit filtering on ordered streams.\n3. Sequential linked nodes with sorted keys.",
      "ru": "1. Небольшие отсортированные списки.\n2. Последовательный поиск с ранним выходом.\n3. Упорядоченные односвязные списки."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(n)",
      "timeWorst": "O(n)",
      "space": "O(1)",
      "notes": {
        "uz": "Oddiy çiziqli qidiruvga qaraganda o'rtacha taqqoslaşlar soni taxminan 2 baravar kamayadi (element yöq bölsa o'rtacha n/2 ta tekşiriş).",
        "en": "Averages half as many comparisons as standard linear search for unsuccessful searches.",
        "ru": "В случае отсутствия элемента требует в среднем n/2 сравнений вместо n."
      }
    },
    "steps": {
      "uz": [
        "`i = 0` dan `n - 1` gacha sikl yurgiziladi.",
        "Agar `A[i] > target` bölsa: darhol `-1` qaytariladi (erta töxtaş).",
        "Agar `A[i] == target` bölsa: `i` indeksi qaytariladi.",
        "Sikl yakunlansa: `-1` qaytariladi."
      ],
      "en": [
        "Iterate `i` from `0` to `n - 1`.",
        "If `A[i] > target`: terminate early and return `-1`.",
        "If `A[i] == target`: return index `i`.",
        "If loop terminates: return `-1`."
      ],
      "ru": [
        "Итерация `i` от `0` до `n - 1`.",
        "Если `A[i] > target`: досрочный выход с `-1`.",
        "Если `A[i] == target`: возврат индекса `i`.",
        "При завершении цикла: возврат `-1`."
      ]
    },
    "pros": {
      "uz": [
        "Element mavjud bölmagan holatlarda erta töxtaydi va vaqtni tejaydi",
        "Amalga oşirişi nihoyatda oson va yengil"
      ],
      "en": [
        "Early exit saves CPU cycles on unsuccessful lookups",
        "Minimal code complexity"
      ],
      "ru": [
        "Ранний выход экономит время при отсутствии ключа",
        "Простота кода"
      ]
    },
    "cons": {
      "uz": [
        "Massiv albatta saralangan bölişi shart",
        "Katta hajmdagi to'plamlarda baribir O(n) vaqt talab qiladi"
      ],
      "en": [
        "Requires prior sorting",
        "Still fundamentally linear O(n) on large arrays"
      ],
      "ru": [
        "Требует предварительной сортировки",
        "Остается линейным O(n) на больших данных"
      ]
    }
  },
  "binary_rec": {
    "title": {
      "uz": "Binar qidiruv - rekursiv (Recursive Binary Search)",
      "en": "Recursive Binary Search",
      "ru": "Рекурсивный бинарный поиск"
    },
    "concept": {
      "uz": "Binar qidiruvning 'bo'lib tashla va hukmronlik qil' (divide-and-conquer) printsipiga asoslangan rekursiv shakli. Har bir chaqiriqda massivning tegişli yarmi rekursiv ravishda qisqarib boradi.",
      "en": "Divide-and-conquer recursive formulation of binary search. Divides the sorted range in half at each call frame until target is located or base case is reached.",
      "ru": "Рекурсивная формулировка бинарного поиска методом 'разделяй и властвуй'."
    },
    "applications": {
      "uz": "1. Matematik ta'riflar va ilmiy algoritmlarda qidiruv.\n2. Rekursiv daraxt tuzilmalari va rekursiv ma'lumotlar bilan ishlashda.\n3. Funksional dasturlash paradigmalarida.",
      "en": "1. Functional programming paradigms lacking mutable loop state.\n2. Recursive tree traversal and search abstractions.\n3. Clean mathematical proofs and divide-and-conquer algorithms.",
      "ru": "1. Функциональное программирование без циклов.\n2. Рекурсивные структуры данных.\n3. Алгоритмы 'разделяй и властвуй'."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(log n)",
      "timeWorst": "O(log n)",
      "space": "O(log n)",
      "notes": {
        "uz": "Iterativ usuldan farqli ravishda chaqiruvlar steki (call stack) uçun O(log n) xotira sarflaydi.",
        "en": "Requires O(log n) auxiliary stack space due to activation records.",
        "ru": "Требует O(log n) памяти стека вызовов в отличие от итеративной версии."
      }
    },
    "steps": {
      "uz": [
        "Bazaviy shart: agar `low > high` bölsa, `-1` qaytariladi (topilmadi).",
        "`mid = (low + high) / 2` hisoblanadi.",
        "Agar `A[mid] == target` bölsa, `mid` qaytariladi.",
        "Agar `A[mid] < target` bölsa: `BinarySearchRec(A, mid + 1, high, target)` çaqiriladi.",
        "Aks holda: `BinarySearchRec(A, low, mid - 1, target)` çaqiriladi."
      ],
      "en": [
        "Base condition: if `low > high`, return `-1` (unsuccessful).",
        "Compute `mid = (low + high) / 2`.",
        "If `A[mid] == target`, return `mid`.",
        "If `A[mid] < target`, recurse on right subarray `mid + 1 .. high`.",
        "Else recurse on left subarray `low .. mid - 1`."
      ],
      "ru": [
        "Базовый случай: если `low > high`, вернуть `-1`.",
        "Вычислить `mid = (low + high) / 2`.",
        "Если `A[mid] == target`, вернуть `mid`.",
        "Если `A[mid] < target`, рекурсивный вызов для правой половины.",
        "Иначе рекурсивный вызов для левой половины."
      ]
    },
    "pros": {
      "uz": [
        "Kod matematik jihatdan ixcham, nafis va tushunishga oson",
        "Katta to'plamlarda nihoyatda tez: O(log n)"
      ],
      "en": [
        "Mathematically elegant and concise",
        "Logarithmic efficiency O(log n)"
      ],
      "ru": [
        "Элегантная лаконичная структура",
        "Логарифмическая скорость O(log n)"
      ]
    },
    "cons": {
      "uz": [
        "Chaqiruvlar steki xotirasini egallaydi O(log n)",
        "Rekursiya xarajatlari iterativ siklga nisbatan biroz yuqoriroq"
      ],
      "en": [
        "O(log n) auxiliary call stack overhead",
        "Slightly slower execution than iterative loop due to function call overhead"
      ],
      "ru": [
        "Затраты памяти на стек вызовов O(log n)",
        "Накладные расходы на вызовы функций"
      ]
    }
  },
  "interpolation": {
    "title": {
      "uz": "Interpolyatsion qidiriş (Interpolation Search)",
      "en": "Interpolation Search",
      "ru": "Интерполяционный поиск"
    },
    "concept": {
      "uz": "Binar qidiruvning intellektual takomillashgan turi. Har doim o'rtadan emas, qidirilayotgan qiymat kattaligiga qarab telefon kitobidan qidirgandek mutanosib pozitsiyani (mid) hisoblaydi: mid = low + (high-low) * (target-A[low]) / (A[high]-A[low]).",
      "en": "An intelligent enhancement over Binary Search for uniformly distributed sorted arrays. Estimates the probable position via interpolation formula, similar to human dictionary search.",
      "ru": "Улучшенный вариант бинарного поиска для равномерно распределенных массивов, вычисляющий вероятную позицию элемента по формуле интерполяции."
    },
    "applications": {
      "uz": "1. Qiymatlari bir tekis (uniform) taqsimlangan ulkan saralangan massivlar.\n2. Telefon daftarchalari, indeksli jadvallar va lug'atlar.\n3. Vaqt bo'yicha ketma-ket yozilgan sensor ma'lumotlari tahlili.",
      "en": "1. Uniformly distributed telephone directories and large indexes.\n2. Numerical datasets with linear value spacing.\n3. High-throughput distributed databases.",
      "ru": "1. Равномерно распределенные телефонные справочники и индексы.\n2. Большие отсортированные таблицы с линейным шагом.\n3. Временные ряды и сенсорные данные."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(log log n)",
      "timeWorst": "O(n)",
      "space": "O(1)",
      "notes": {
        "uz": "Bir tekis taqsimotda Binar qidiruvdan ham ancha tez: O(log log n)! Faqat qiymatlar eksponentsial yoki keskin notekis tarqalganida O(n) ga tushishi mumkin.",
        "en": "Blazing fast O(log log n) on uniform distributions. Degrades to O(n) if distribution is highly skewed.",
        "ru": "Сверхбыстрый O(log log n) при равномерном распределении. Ухудшается до O(n) при резкой неравномерности."
      }
    },
    "steps": {
      "uz": [
        "Qidiruv oralig'i: `low = 0`, `high = n - 1`.",
        "`target` `A[low]` va `A[high]` oralig'idaligi tekshiriladi.",
        "Interpolyatsiya formulasi orqali `mid` baholanadi.",
        "Agar `A[mid] == target` bölsa: `mid` qaytariladi.",
        "Agar `A[mid] < target` bölsa: `low = mid + 1`, aks holda `high = mid - 1` qilib takrorlanadi."
      ],
      "en": [
        "Set bounds: `low = 0`, `high = n - 1`.",
        "Ensure `target` lies within `[A[low], A[high]]`.",
        "Compute probe position `mid` via interpolation formula.",
        "If `A[mid] == target`, return `mid`.",
        "Narrow bounds according to comparison and repeat."
      ],
      "ru": [
        "Установить границы: `low = 0`, `high = n - 1`.",
        "Проверить, что искомое значение лежит между `A[low]` и `A[high]`.",
        "Вычислить позицию пробного элемента `mid` по формуле интерполяции.",
        "Если `A[mid] == target`, вернуть `mid`.",
        "Сузить диапазон и повторить."
      ]
    },
    "pros": {
      "uz": [
        "Bir tekis taqsimlangan katta to'plamlarda O(log log n) - binar qidiruvdan ham tez",
        "Katta hajmdagi raqamli ma'lumotlarda eng optimal yondashuv"
      ],
      "en": [
        "Sub-logarithmic O(log log n) average performance on uniform data",
        "Optimal probe positioning"
      ],
      "ru": [
        "Сублогарифмическая скорость O(log log n) на равномерных данных",
        "Оптимальный выбор позиции сравнения"
      ]
    },
    "cons": {
      "uz": [
        "Har qadamda hisoblash formulasi (ko'paytirish, bo'lish) murakkabroq",
        "Notekis taqsimlangan ma'lumotlarda O(n) gacha sekinlashishi mumkin"
      ],
      "en": [
        "Arithmetic calculation of mid is computationally heavier per step",
        "Can degrade to O(n) on exponential or clustered distributions"
      ],
      "ru": [
        "Более сложные вычисления mid на каждом шаге",
        "Деградация до O(n) при неравномерном распределении"
      ]
    }
  },
  "open_addressing": {
    "title": {
      "uz": "Xeşlaş: Oçiq adreslaş usuli (Linear Probing)",
      "en": "Hashing: Open Addressing (Linear Probing)",
      "ru": "Хеширование: Метод открытой адресации (Linear Probing)"
    },
    "concept": {
      "uz": "Oçiq adreslaş (Open Addressing) usulida barça elementlar töğridan-töğri xeş-jadvalning özida saqlanadi (qo'şimça zanjir yoki röyxat oçilmaydi). Agar element tuşişi kerak bölgan h(x) = x % tableSize katak band bölsa (kolliziya yuz bersa), keyingi kataklar ketma-ket (çiziqli: (h + i) % tableSize) tekşirilib, birinçi böş katakka joylaştiriladi. Jadval tölib qolsa (trials == tableSize), element qöşilmaydi.",
      "en": "In Open Addressing with Linear Probing, all elements are stored directly inside the hash table array. If a collision occurs at bucket h(x) = x % tableSize, subsequent slots are probed sequentially: (h + i) % tableSize until an empty cell is found.",
      "ru": "В методе открытой адресации с линейным исследованием (Linear Probing) все элементы хранятся непосредственно в ячейках хеш-таблицы. При коллизии ячейки h(x) = x % tableSize последовательно проверяются следующие ячейки: (h + i) % tableSize до нахождения первой свободной."
    },
    "applications": {
      "uz": "1. Xotira keşini (CPU Cache) maksimal darajada tejovçi va körsatkiçlarga sarflanadigan ortiqça xotirani talab qilmaydigan tizimlar.\n2. Elementlar soni oldindan ma'lum bölgan qat'iy ölçamli yuqori unumli tizimlar (Embedded tizimlar, tarmoq marşrutizatorlari).\n3. Tezkor kalit-qiymat xotiralari va set/dict amallari (Python zamonaviy dict ichki arxitekturasi oçiq adreslaşga asoslangan).",
      "en": "1. Cache-friendly hash maps minimizing pointer memory overhead.\n2. Fixed-capacity real-time and embedded hardware systems.\n3. High-performance dictionary structures (e.g. Python's compact dictionary internals).",
      "ru": "1. Системы, оптимизированные под кэш CPU без накладных расходов на указатели.\n2. Встраиваемые и сетевые устройства с фиксированным лимитом памяти.\n3. Быстрые ассоциативные массивы (внутреннее устройство словарей в современных языках)."
    },
    "complexity": {
      "timeBest": "O(1)",
      "timeAvg": "O(1)",
      "timeWorst": "O(n)",
      "space": "O(M)",
      "notes": {
        "uz": "Yuklama koeffitsiyenti (Load Factor α = n / tableSize) 0.7 dan past bölsa, qöşiş va qidiriş örtaça O(1) vaqt oladi. Jadval tölişi bilan klasterlaniş (Primary Clustering) tufayli tezlik O(n) gaça tüşişi mumkin.",
        "en": "For load factors α < 0.7, insertions and lookups operate in average O(1). Performance degrades towards O(n) as clustering accumulates.",
        "ru": "При коэффициенте заполнения α < 0.7 операции выполняются за O(1) в среднем. При заполнении таблицы время может деградировать до O(n) из-за кластеризации."
      }
    },
    "steps": {
      "uz": [
        "Xeş indeks hisoblanadi: h = key % tableSize.",
        "Tekşiriş: hashtable[h] böşmi? Böş bölsa element şu katakka joylanadi.",
        "Kolliziya: Agar katak band bölsa, keyingi indeksga ötiladi: h = (h + 1) % tableSize.",
        "Qidiriş: h dan başlab kataklar ketma-ket tekşiriladi; element topilsa muvaffaqiyat, böş katak uçrasa element mavjud emas.",
        "Jadval tölişi: Agar trials == tableSize bölsa, jadval töla (No place) va element qabul qilinmaydi."
      ],
      "en": [
        "Calculate hash index: h = key % tableSize.",
        "Check slot: if hashtable[h] is empty, insert key immediately.",
        "Collision: if slot is occupied, probe next slot: h = (h + 1) % tableSize.",
        "Search: probe sequentially from h; terminate if key found or empty slot reached.",
        "Table full: if trials == tableSize, report no empty slot available."
      ],
      "ru": [
        "Вычисление хеш-индекса: h = key % tableSize.",
        "Проверка: если hashtable[h] свободна, записать элемент.",
        "Коллизия: если ячейка занята, перейти к следующей: h = (h + 1) % tableSize.",
        "Поиск: последовательный проход от h; остановка при нахождении ключа или пустой ячейки.",
        "Переполнение: если trials == tableSize, таблица заполнена."
      ]
    },
    "pros": {
      "uz": [
        "Körsatkiçlar (pointers) va boğlangan röyxatlar uçun ortiqça xotira sarflanmaydi",
        "Keş xotiraga juda mos (ketma-ket massiv joylaşuvi sababli CPU Cache dan maksimal foydalanadi)",
        "Tuzilishi va dasturiy kodi juda ixcham va sodda"
      ],
      "en": [
        "Zero pointer overhead; all elements live in contiguous memory",
        "Superior CPU cache locality due to array layout",
        "Compact, elegant implementation"
      ],
      "ru": [
        "Отсутствие затрат памяти на указатели связных списков",
        "Превосходная локальность кэша процессора",
        "Компактный и понятный исходный код"
      ]
    },
    "cons": {
      "uz": [
        "Birlamçi klasterlaniş (Primary Clustering) xavfi: band kataklar ketma-ket joylaşib qidirişni sekinlaştiradi",
        "Jadval ölçami qat'iy cheklangan — tölib qolganda yangi element qabul qilolmaydi",
        "Elementni öçiriş amali maxsus belgilarni (tombstone) talab qiladi"
      ],
      "en": [
        "Primary clustering degrades search efficiency when table gets dense",
        "Hard table capacity limit (requires resizing/rehashing)",
        "Deletion requires tombstone indicators to preserve probe chains"
      ],
      "ru": [
        "Первичная кластеризация снижает скорость при плотном заполнении",
        "Ограниченная вместимость таблицы",
        "Удаление элементов требует маркеров-надгробий (tombstones)"
      ]
    }
  },
  "dijkstra": {
    "title": {
      "uz": "Deykstra algoritmi (Dijkstra's Algorithm)",
      "en": "Dijkstra's Shortest Path Algorithm",
      "ru": "Алгоритм Дейкстры (Кратчайшие пути)"
    },
    "concept": {
      "uz": "Deykstra algoritmi — vaznli grafda bitta boshlang'ich tugundan boshqa barcha tugunlargacha bo'lgan eng qisqa (eng arzon) masofalarni topuvchi mashhur ochko'z (greedy) algoritmdir. Algoritm har bir qadamda ko'rilmagan tugunlar orasidan joriy masofasi eng kichigini tanlaydi va uning qo'shnilari orqali masofalarni bo'shashtiradi (relaxation: dist[v] = min(dist[v], dist[u] + weight)). Muhim shart: qirralar vazni manfiy bo'lmasligi kerak (w >= 0).",
      "en": "Dijkstra's algorithm solves the single-source shortest path problem for graphs with non-negative edge weights. It greedily selects the unvisited vertex with the smallest tentative distance and relaxes its outgoing edges.",
      "ru": "Алгоритм Дейкстры находит кратчайшие пути от заданной вершины до всех остальных во взвешенном графе с неотрицательными весами ребер, используя жадную стратегию релаксации."
    },
    "applications": {
      "uz": "1. GPS navigatsiya tizimlari va xaritalarda optimal yo'nalishni hisoblash (Google Maps, Waze, Yandex Maps).\n2. Kompyuter tarmoqlarida paketlarni marshrutlash protokollari (OSPF — Open Shortest Path First, IS-IS).\n3. Logistika, parvozlar jadvali va telekommunikatsiya tarmoqlarida minimal xarajatli yo'llarni aniqlash.",
      "en": "1. GPS navigation and mapping engines (Google Maps, routing).\n2. Network routing protocols such as OSPF and IS-IS.\n3. Supply chain routing, airline scheduling, and telecommunication networks.",
      "ru": "1. GPS навигация и картографические сервисы (Google Карты, построение маршрутов).\n2. Протоколы маршрутизации в сетях (OSPF, IS-IS).\n3. Логистика, расписание авиарейсов и телекоммуникационные сети."
    },
    "complexity": {
      "timeBest": "O((V + E) log V)",
      "timeAvg": "O((V + E) log V)",
      "timeWorst": "O((V + E) log V)",
      "space": "O(V + E)",
      "notes": {
        "uz": "Prioritetli navbat (std::priority_queue / min-heap) yordamida vaqt murakkabligi O((V + E) log V) ni tashkil etadi. Agar oddiy massiv bilan bajarilsa O(V^2) bo'ladi.",
        "en": "Using a binary heap (priority_queue), the time complexity is O((V + E) log V). With a flat array, it runs in O(V^2).",
        "ru": "С использованием двоичной кучи (priority_queue) время составляет O((V + E) log V). При простом массиве — O(V^2)."
      }
    },
    "steps": {
      "uz": [
        "Boshlang'ich tugun s masofasi dist[s] = 0, qolgan barcha tugunlar masofasi cheksizlik (INF) deb belgilanadi.",
        "Barcha tugunlar ko'rilmagan (unvisited) to'plamga kiritiladi.",
        "Ko'rilmagan tugunlar orasidan masofasi eng kichik bo'lgan u tuguni tanlanadi.",
        "u ning har bir qo'shnisi v uchun bo'shashtirish amali bajariladi: agar dist[u] + w(u, v) < dist[v] bo'lsa, dist[v] yangilanadi va prev[v] = u belgilanadi.",
        "u tuguni ko'rilgan deb belgilanadi va jarayon barcha tugunlar ko'rilguncha takrorlanadi."
      ],
      "en": [
        "Set distance to source vertex to 0 and all other vertices to infinity.",
        "Insert all vertices into unvisited priority queue.",
        "Extract vertex u with minimal tentative distance.",
        "For each unvisited neighbor v, relax edge: if dist[u] + weight(u, v) < dist[v], update dist[v] and predecessor.",
        "Mark vertex u visited and repeat until priority queue is empty."
      ],
      "ru": [
        "Инициализация: расстояние до начальной вершины 0, до остальных — бесконечность.",
        "Выбор непосещенной вершины u с наименьшим текущим расстоянием.",
        "Релаксация ребер для всех соседей v: если dist[u] + w < dist[v], обновить dist[v].",
        "Пометить u как посещенную и повторять пока есть непосещенные вершины."
      ]
    },
    "pros": {
      "uz": [
        "Manfiy bo'lmagan qirrali graflarda optimal eng qisqa yo'lni kafolatlangan holda topadi",
        "Prioritetli navbat bilan juda yuqori tezlikda ishlaydi",
        "Bitta boshlang'ich nuqtadan barcha tugunlarga masofalarni birdaniga hisoblaydi"
      ],
      "en": [
        "Guarantees optimal shortest path for non-negative weights",
        "Efficient performance with binary heap priority queue",
        "Solves single-source shortest path for all reachable nodes simultaneously"
      ],
      "ru": [
        "Гарантирует нахождение оптимального кратчайшего пути при неотрицательных весах",
        "Высокая эффективность при реализации с очередью с приоритетом",
        "Находит расстояния до всех вершин за один запуск"
      ]
    },
    "cons": {
      "uz": [
        "Manfiy vaznli qirralar (negative edge weights) bo'lganda noto'g'ri natija beradi (bunday holda Bellman-Ford kerak)",
        "Katta o'lchamli zich graflarda xotira va prioritetli navbat operatsiyalari talab etiladi"
      ],
      "en": [
        "Fails on graphs containing negative edge weights (requires Bellman-Ford)",
        "Greedy approach cannot reconsider visited nodes if edge weights change"
      ],
      "ru": [
        "Не применим для графов с отрицательными весами ребер",
        "Требует дополнительной памяти для очереди с приоритетами"
      ]
    }
  },
  "floyd_warshall": {
    "title": {
      "uz": "Floyd-Varşall algoritmi (All-Pairs Shortest Path)",
      "en": "Floyd-Warshall Algorithm",
      "ru": "Алгоритм Флойда-Уоршелла"
    },
    "concept": {
      "uz": "Floyd-Varşall algoritmi — yo'naltirilgan yoki yo'naltirilmagan vaznli grafda barcha juft tugunlar orasidagi eng qisqa masofalarni (All-Pairs Shortest Paths) topuvchi dinamik dasturlash algoritmidir. Asosiy g'oya: har bir oraliq k tugun uchun i dan j gacha bo'lgan yo'l k orqali o'tsa qisqaradimi yoki yo'qmi tekshiriladi: d[i][j] = min(d[i][j], d[i][k] + d[k][j]). Qirralar vazni manfiy bo'lishi mumkin, lekin manfiy sikl (negative cycle) bo'lmasligi kerak.",
      "en": "The Floyd-Warshall algorithm computes shortest paths between all pairs of vertices in a weighted graph using dynamic programming. It iteratively checks whether an intermediate vertex k offers a shorter path from i to j: d[i][j] = min(d[i][j], d[i][k] + d[k][j]).",
      "ru": "Алгоритм Флойда-Уоршелла вычисляет кратчайшие расстояния между всеми парами вершин графа методом динамического программирования за O(V^3), проверяя промежуточные вершины."
    },
    "applications": {
      "uz": "1. Tarmoqlarda barcha tugunlararo to'liq masofalar matritsasini bir marta hisoblab qo'yish.\n2. Graflarda transitiv yopilishni (Transitive Closure / Roy-Warshall algoritmi) aniqlash.\n3. Grafda manfiy sikl (negative weight cycle) bor-yo'qligini tekshirish (d[i][i] < 0 bo'lsa).\n4. Shaharlararo barcha transport masofalari jadvalini tuzish.",
      "en": "1. Precomputing all-pairs distance matrices for routing networks.\n2. Finding transitive closure of directed graphs (Roy-Warshall).\n3. Detecting negative weight cycles in graphs.\n4. Dense urban transit distance table calculations.",
      "ru": "1. Построение полной матрицы расстояний между всеми узлами сети.\n2. Нахождение транзитивного замыкания графа.\n3. Обнаружение отрицательных циклов в графе.\n4. Расчет матриц смежности и расстояний в транспортных системах."
    },
    "complexity": {
      "timeBest": "O(V^3)",
      "timeAvg": "O(V^3)",
      "timeWorst": "O(V^3)",
      "space": "O(V^2)",
      "notes": {
        "uz": "Uchta ichma-ich sikl sababli har doim O(V^3) vaqt oladi. Xotira matritsa uchun O(V^2).",
        "en": "Strictly O(V^3) due to three nested loops over all vertices. Space complexity is O(V^2) for distance matrix.",
        "ru": "Время выполнения строго O(V^3) из-за трех вложенных циклов. Память — O(V^2) под матрицу расстояний."
      }
    },
    "steps": {
      "uz": [
        "Masofalar matritsasi d[V][V] yaratiladi: agar i dan j ga qirra bo'lsa d[i][j] = vazn, o'ziga masofa d[i][i] = 0, qolganlar cheksizlik (INF).",
        "Oraliq tugun k ni 0 dan V-1 gacha o'zgartiruvchi tashqi sikl boshlanadi.",
        "Boshlang'ich i va oxirgi j tugunlar bo'yicha ichki sikllarda taqqoslanadi: d[i][j] = min(d[i][j], d[i][k] + d[k][j]).",
        "Agar d[i][k] != INF va d[k][j] != INF bo'lsa va ularning yig'indisi d[i][j] dan kichik bo'lsa, d[i][j] yangilanadi.",
        "3 ta sikl yakunlangach, d matritsasi barcha juftliklar orasidagi minimal masofalarni o'zida saqlaydi."
      ],
      "en": [
        "Initialize distance matrix d with direct edge weights, d[i][i] = 0, others infinity.",
        "Iterate intermediate vertex k from 0 to V-1.",
        "For each vertex i and j, check if d[i][k] + d[k][j] < d[i][j].",
        "Update d[i][j] with shorter path through intermediate k.",
        "After all V iterations, matrix holds all-pairs shortest distances."
      ],
      "ru": [
        "Инициализация матрицы d[V][V] весами ребер, d[i][i] = 0, остальные INF.",
        "Внешний цикл по промежуточной вершине k от 0 до V-1.",
        "Вложенные циклы по вершинам i и j: d[i][j] = min(d[i][j], d[i][k] + d[k][j]).",
        "После трех циклов матрица d содержит кратчайшие расстояния между всеми парами."
      ]
    },
    "pros": {
      "uz": [
        "Dasturiy kodi nihoyatda ixcham va sodda (atigi 4-5 qatorli ichma-ich sikl)",
        "Manfiy vaznli qirralar mavjud bo'lganda ham to'g'ri ishlaydi",
        "Grafdagi barcha juftliklar masofasini birdaniga hisoblab beradi"
      ],
      "en": [
        "Incredibly compact and elegant implementation (nested 3-line loop)",
        "Handles graphs with negative edge weights correctly",
        "Solves all-pairs shortest paths in a single pass"
      ],
      "ru": [
        "Исключительно компактный и понятный код (три вложенных цикла)",
        "Корректно работает при наличии ребер с отрицательным весом",
        "Вычисляет расстояния для всех пар вершин одновременно"
      ]
    },
    "cons": {
      "uz": [
        "O(V^3) kubik vaqt murakkabligi sababli tugunlar soni ko'p (V > 500) bo'lgan graflarda sekin ishlaydi",
        "Manfiy sikl (negative cycle) mavjud bo'lsa to'g'ri ishlamaydi"
      ],
      "en": [
        "Cubic O(V^3) runtime makes it impractical for large graphs (V > 500)",
        "Cannot produce valid paths if graph contains negative cycles"
      ],
      "ru": [
        "Кубическая сложность O(V^3) делает алгоритм медленным для больших графов",
        "Не применим при наличии отрицательных циклов"
      ]
    }
  }
};
