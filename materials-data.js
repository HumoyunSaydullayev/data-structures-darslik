// KIUT Data Structures and Algorithms - Dars materiallari (Taqdimotlar va Kodlar)
// Barcha ma'ruzalar taqdimotlari, kodlar va joriy baholash materiallari to'liq yangilangan holatda.

const ONLINE_ASSESSMENT_CONFIG = {
    groups: ["ISEE-801U", "ISEE-803U", "ISEE-804U", "ISEE-805U"],
    problemSetPdf: "materials/documents/Data structures and algorithms Masalalar Töplami.pdf",
    problemSetDocx: "materials/documents/Data structures and algorithms Masalalar Töplami.docx",
    guideImage: "materials/documents/yoriqnoma-talaba.png",
    rubricPdf: "materials/documents/Joriy nazorat baholaş mezoni (30 ball).pdf"
};

const FEATURED_DOCUMENTS = [
    {
        id: "student_guide_img",
        title: {
            uz: "Amaliy Masalalarni Yeçiş Yöriqnomasi (Infografika)",
            en: "Student Assignment Guide (Infographic)",
            ru: "Руководство по решению задач (Инфографика)"
        },
        desc: {
            uz: "Tartib raqam (N) bo'yicha masalani aniqlash, C++ da ishlash va baholanish bo'yicha ko'rsatma",
            en: "Step-by-step visual instruction on identifying matching task and submission",
            ru: "Пошаговая инструкция по определению своей задачи по номеру и защите работы"
        },
        image: "materials/documents/yoriqnoma-talaba.png",
        badge: "Yöriqnoma / Qöllanma"
    },
    {
        id: "problem_set",
        title: {
            uz: "Data Structures & Algorithms Masalalar Töplami",
            en: "Data Structures & Algorithms Problem Set",
            ru: "Сборник задач по структурам данных и алгоритмам"
        },
        desc: {
            uz: "KIUT 2-kurs talabalari uçun amaliy maşğulot, oraliq va yakuniy nazorat masalalari töplami (170 ta masala)",
            en: "Practice problem set for midterm and final exams at KIUT (170 problems)",
            ru: "Сборник практических задач для промежуточного и итогового контроля KIUT (170 задач)"
        },
        pdf: "materials/documents/Data structures and algorithms Masalalar Töplami.pdf",
        docx: "materials/documents/Data structures and algorithms Masalalar Töplami.docx",
        badge: "Asosiy Darslik / Hujjat"
    },
    {
        id: "textbook_uz",
        title: {
            uz: "Data Structures and Algorithms (O'zbekcha darslik)",
            en: "Data Structures and Algorithms (Uzbek Textbook)",
            ru: "Структуры данных и алгоритмы (Учебник на узбекском)"
        },
        desc: {
            uz: "Ma'ruzalar kursi böyiça töliq nazariy va amaliy öquv qöllanma",
            en: "Complete theoretical and practical textbook for the course",
            ru: "Полное теоретическое и практическое учебное пособие по курсу"
        },
        pdf: "materials/documents/DATA STRUCTURES AND ALGORTHMS_UZ.PDF",
        badge: "Asosiy Darslik"
    },
    {
        id: "grading_rubric",
        title: {
            uz: "Joriy nazorat baholaş mezoni (30 ball)",
            en: "Continuous Assessment Grading Criteria (30 points)",
            ru: "Критерии оценивания текущего контроля (30 баллов)"
        },
        desc: {
            uz: "KIUT talabalari uçun oraliq va joriy nazorat baholaş tartibi va mezonlari",
            en: "Grading criteria and assessment rules for KIUT students",
            ru: "Порядок и критерии текущего оценивания для студентов KIUT"
        },
        pdf: "materials/documents/Joriy nazorat baholaş mezoni (30 ball).pdf",
        badge: "Baholaş Mezoni"
    }
];

const LECTURE_MATERIALS = {
    "intro": {
        id: "intro",
        lectureNum: "1,2-ma'ruza",
        title: {
            uz: "1,2-ma'ruza: Data structuresga kiriş",
            en: "Lectures 1,2: Introduction to Data Structures",
            ru: "1,2-лекция: Введение в структуры данных"
        },
        pptx: "materials/lectures/1,2-ma'ruza (Data structuresga kiriş).pptx",
        pptxName: "1,2-ma'ruza (Data structuresga kiriş).pptx",
        pptxLabel: "1,2-ma'ruza (Data structuresga kiriş).pptx",
        zip: null,
        codes: [],
        status: "available"
    },
    "lists": {
        id: "lists",
        lectureNum: "3,4-ma'ruza",
        title: {
            uz: "3,4-ma'ruza: Röyxatlar (Linked Lists)",
            en: "Lectures 3,4: Linked Lists",
            ru: "3,4-лекция: Связные списки"
        },
        pptx: "materials/lectures/3,4-ma'ruza (Röyxatlar).pptx",
        pptxName: "3,4-ma'ruza (Röyxatlar).pptx",
        pptxLabel: "3,4-ma'ruza (Röyxatlar).pptx",
        zip: "materials/codes/3,4-ma'ruza (Röyxatlar)/kodlar.zip",
        zipName: "3,4-ma'ruza_kodlar.zip",
        zipLabel: "3,4-ma'ruza kodlari (.zip)",
        folder: "materials/codes/3,4-ma'ruza (Röyxatlar)/",
        status: "available",
        codes: [
            { name: "1. Bir boğlamli röyxat yaratiş va çop etiş.cpp", file: "materials/codes/3,4-ma'ruza (Röyxatlar)/1. Bir boğlamli röyxat yaratiş va çop etiş.cpp", subtopics: ["singly"] },
            { name: "2. Bir boğlamli röyxat amallari.cpp", file: "materials/codes/3,4-ma'ruza (Röyxatlar)/2. Bir boğlamli röyxat ustida amallar (uzunlik, joylaştiriş, olib taşlaş).cpp", subtopics: ["singly"] },
            { name: "3. Ikki boğlamli röyxat yaratiş va çop etiş.cpp", file: "materials/codes/3,4-ma'ruza (Röyxatlar)/3. Ikki boğlamli röyxat yaratiş va ikki tomonga çop etiş.cpp", subtopics: ["doubly"] },
            { name: "4. Ikki boğlamli röyxat amallari.cpp", file: "materials/codes/3,4-ma'ruza (Röyxatlar)/4. Ikki boğlamli röyxat ustida amallar (joylaştiriş va olib taşlaş).cpp", subtopics: ["doubly"] }
        ]
    },
    "stack": {
        id: "stack",
        lectureNum: "5,6-ma'ruza",
        title: {
            uz: "5,6-ma'ruza: Steklar (Stacks)",
            en: "Lectures 5,6: Stacks",
            ru: "5,6-лекция: Стеки"
        },
        pptx: "materials/lectures/5,6-ma'ruza (Steklar).pptx",
        pptxName: "5,6-ma'ruza (Steklar).pptx",
        pptxLabel: "5,6-ma'ruza (Steklar).pptx",
        zip: "materials/codes/5,6-ma'ruza (Steklar)/kodlar.zip",
        zipName: "5,6-ma'ruza_kodlar.zip",
        zipLabel: "5,6-ma'ruza kodlari (.zip)",
        folder: "materials/codes/5,6-ma'ruza (Steklar)/",
        status: "available",
        codes: [
            { name: "1. Statik massiv asosida stek.cpp", file: "materials/codes/5,6-ma'ruza (Steklar)/1. Statik massiv asosida stek.cpp", subtopics: ["static", "static_stack"] },
            { name: "2. Dinamik massiv asosida stek.cpp", file: "materials/codes/5,6-ma'ruza (Steklar)/2. Dinamik massiv asosida stek.cpp", subtopics: ["dynamic", "dynamic_stack"] },
            { name: "3. Röyxat asosida stek.cpp", file: "materials/codes/5,6-ma'ruza (Steklar)/3. Röyxat asosida stek.cpp", subtopics: ["linked", "linked_stack"] }
        ]
    },
    "queue": {
        id: "queue",
        lectureNum: "7,8-ma'ruza",
        title: {
            uz: "7,8-ma'ruza: Navbatlar va Deklar (Queues & Deques)",
            en: "Lectures 7,8: Queues and Deques",
            ru: "7,8-лекция: Очереди и деки"
        },
        pptx: "materials/lectures/7,8-ma'ruza (Navbatlar).pptx",
        pptxName: "7,8-ma'ruza (Navbatlar).pptx",
        pptxLabel: "7,8-ma'ruza (Navbatlar).pptx",
        extraPptx: [
            { name: "7,8-ma'ruza (Deklar).pptx", file: "materials/lectures/7,8-ma'ruza (Deklar).pptx" }
        ],
        zip: "materials/codes/7,8-ma'ruza (Navbatlar va Deklar)/kodlar.zip",
        zipName: "7,8-ma'ruza_kodlar.zip",
        zipLabel: "7,8-ma'ruza kodlari (.zip)",
        folder: "materials/codes/7,8-ma'ruza (Navbatlar va Deklar)/",
        status: "available",
        codes: [
            { name: "1. Statik siklik massiv yordamida navbat.cpp", file: "materials/codes/7,8-ma'ruza (Navbatlar va Deklar)/1. Statik siklik massiv yordamida navbat .cpp", subtopics: ["static", "static_queue"] },
            { name: "2. Dinamik siklik massiv yordamida navbat.cpp", file: "materials/codes/7,8-ma'ruza (Navbatlar va Deklar)/2. Dinamik siklik massiv yordamida navbat .cpp", subtopics: ["dynamic", "dynamic_queue"] },
            { name: "3. Boğlamli röyxat yordamida navbat.cpp", file: "materials/codes/7,8-ma'ruza (Navbatlar va Deklar)/3. Boğlamli röyxat yordamida navbat.cpp", subtopics: ["linked", "linked_queue"] },
            { name: "4. Deklar (Double Ended Queue).cpp", file: "materials/codes/7,8-ma'ruza (Navbatlar va Deklar)/4. Deklar .cpp", subtopics: ["deque"] }
        ]
    },
    "sorting": {
        id: "sorting",
        lectureNum: "9,10 & 11,12-ma'ruzalar",
        title: {
            uz: "9,10 & 11,12-ma'ruzalar: Saralaş algoritmlari (Sorting I & II)",
            en: "Lectures 9-12: Sorting Algorithms (Part I & II)",
            ru: "9-12 лекции: Алгоритмы сортировки (Часть I и II)"
        },
        pptx: "materials/lectures/9,10-ma'ruza (Saralaş algoritmlari I).pptx",
        pptxName: "9,10-ma'ruza (Saralaş algoritmlari I).pptx",
        pptxLabel: "9,10-ma'ruza (Saralaş algoritmlari I).pptx",
        extraPptx: [
            { name: "11,12-ma'ruza (Saralaş algoritmlari II).pptx", file: "materials/lectures/11,12-ma'ruza (Saralaş algoritmlari II).pptx" }
        ],
        zip: "materials/codes/9,10-ma'ruza (Saralaş algoritmlari I)/kodlar.zip",
        zipName: "9,10-ma'ruza_kodlar.zip",
        zipLabel: "9,10-ma'ruza kodlari (.zip)",
        extraZip: [
            { name: "11,12-ma'ruza kodlari (.zip)", file: "materials/codes/11,12-ma'ruza (Saralaş algoritmlari II)/kodlar.zip" }
        ],
        status: "available",
        codes: [
            { name: "1. Oddiy bubble sort.cpp", file: "materials/codes/9,10-ma'ruza (Saralaş algoritmlari I)/1. Oddiy bubble sort.cpp", subtopics: ["bubble"] },
            { name: "2. Yaxşilangan bubble sort.cpp", file: "materials/codes/9,10-ma'ruza (Saralaş algoritmlari I)/2. Yaxşilangan bubble sort.cpp", subtopics: ["bubbleOptimized"] },
            { name: "3. Tanlaş böyiça saralaş (Selection).cpp", file: "materials/codes/9,10-ma'ruza (Saralaş algoritmlari I)/3. Tanlaş böyiça saralaş (selection sort).cpp", subtopics: ["selection"] },
            { name: "4. Joylaştiriş böyiça saralaş (Insertion).cpp", file: "materials/codes/9,10-ma'ruza (Saralaş algoritmlari I)/4. Joylaştiriş böyiça saralaş (insertion sort).cpp", subtopics: ["insertion"] },
            { name: "1. Şell saralaşi.cpp", file: "materials/codes/11,12-ma'ruza (Saralaş algoritmlari II)/1. Şell saralaşi.cpp", subtopics: ["shell"] },
            { name: "2. Tezkor saralaş (Quick Sort).cpp", file: "materials/codes/11,12-ma'ruza (Saralaş algoritmlari II)/2. Tezkor saralaş (Quick Sort).cpp", subtopics: ["quick"] },
            { name: "3. Optimal Quick Sort.cpp", file: "materials/codes/11,12-ma'ruza (Saralaş algoritmlari II)/3. Optimal tezkor saralaş (Quick Sort).cpp", subtopics: ["quick"] },
            { name: "4. Birlaştiriş orqali saralaş (Merge Sort).cpp", file: "materials/codes/11,12-ma'ruza (Saralaş algoritmlari II)/4. Birlaştiriş orqali saralaş (Merge Sort).cpp", subtopics: ["merge"] },
            { name: "5. Sanaş orqali saralaş (Counting Sort).cpp", file: "materials/codes/11,12-ma'ruza (Saralaş algoritmlari II)/5. Sanaş orqali saralaş (Counting Sort).cpp", subtopics: ["counting"] }
        ]
    },
    "recursion": {
        id: "recursion",
        lectureNum: "13,14-ma'ruza",
        title: {
            uz: "13,14-ma'ruza: Rekursiya (Recursion)",
            en: "Lectures 13,14: Recursion",
            ru: "13,14-лекция: Рекурсия"
        },
        pptx: "materials/lectures/13,14-ma'ruza (Rekursiya).pptx",
        pptxName: "13,14-ma'ruza (Rekursiya).pptx",
        pptxLabel: "13,14-ma'ruza (Rekursiya).pptx",
        zip: "materials/codes/13,14-ma'ruza (Rekursiya)/kodlar.zip",
        zipName: "13,14-ma'ruza_kodlar.zip",
        zipLabel: "13,14-ma'ruza kodlari (.zip)",
        folder: "materials/codes/13,14-ma'ruza (Rekursiya)/",
        status: "available",
        codes: [
            { name: "1. Yiğindi sikl orqali.cpp", file: "materials/codes/13,14-ma'ruza (Rekursiya)/1. Yiğindi sikl orqali.cpp", subtopics: ["fibonacci"] },
            { name: "2. Yiğindi rekursiv va rekursiv kuzatuv.cpp", file: "materials/codes/13,14-ma'ruza (Rekursiya)/2. Yiğindi rekursiv va rekursiv kuzatuv.cpp", subtopics: ["fibonacci"] },
            { name: "3. Faktorial rekursiv.cpp", file: "materials/codes/13,14-ma'ruza (Rekursiya)/3. Faktorial rekursiv.cpp", subtopics: ["factorial"] },
            { name: "4. Anagrammalar rekursiv.cpp", file: "materials/codes/13,14-ma'ruza (Rekursiya)/4. Anagrammalar rekursiv.cpp", subtopics: ["factorial"] },
            { name: "5. Xanoy minorasi.cpp", file: "materials/codes/13,14-ma'ruza (Rekursiya)/5. Xanoy minorasi.cpp", subtopics: ["hanoi"] }
        ]
    },
    "binary_tree": {
        id: "binary_tree",
        lectureNum: "15,16-ma'ruza",
        title: {
            uz: "15,16-ma'ruza: Binar daraxtlar (Binary Trees)",
            en: "Lectures 15,16: Binary Trees",
            ru: "15,16-лекция: Бинарные деревья"
        },
        pptx: "materials/lectures/15,16-ma'ruza (Binar daraxtlar).pptx",
        pptxName: "15,16-ma'ruza (Binar daraxtlar).pptx",
        pptxLabel: "15,16-ma'ruza (Binar daraxtlar).pptx",
        zip: "materials/codes/15,16-ma'ruza (Binar daraxtlar)/kodlar.zip",
        zipName: "15,16-ma'ruza_kodlar.zip",
        zipLabel: "15,16-ma'ruza kodlari (.zip)",
        folder: "materials/codes/15,16-ma'ruza (Binar daraxtlar)/",
        status: "available",
        codes: [
            { name: "1. Tugun yaratiş va qöşiş.cpp", file: "materials/codes/15,16-ma'ruza (Binar daraxtlar)/1. Tugun yaratiş va qöşiş.cpp", subtopics: ["bst"] },
            { name: "2. In-order aylanib çiqiş.cpp", file: "materials/codes/15,16-ma'ruza (Binar daraxtlar)/2. In-order aylanib çiqiş.cpp", subtopics: ["traversal"] },
            { name: "3. Pre-order aylanib çiqiş.cpp", file: "materials/codes/15,16-ma'ruza (Binar daraxtlar)/3. Pre-order aylanib çiqiş.cpp", subtopics: ["traversal"] },
            { name: "4. Post-order aylanib çiqiş.cpp", file: "materials/codes/15,16-ma'ruza (Binar daraxtlar)/4. Post-order aylanib çiqiş.cpp", subtopics: ["traversal"] },
            { name: "5. Bst qöşiş va körsatiş.cpp", file: "materials/codes/15,16-ma'ruza (Binar daraxtlar)/5. Bst qöşiş va körsatiş.cpp", subtopics: ["bst"] }
        ]
    },
    "searching": {
        id: "searching",
        lectureNum: "17,18-Ma'ruza",
        title: {
            uz: "17,18-Ma'ruza: Qidiruv algoritmlari (Searching Algorithms)",
            en: "Lectures 17,18: Searching Algorithms",
            ru: "17,18-лекция: Алгоритмы поиска"
        },
        pptx: "materials/lectures/17,18-Ma'ruza (Qidiruv algoritmlari).pptx",
        pptxName: "17,18-Ma'ruza (Qidiruv algoritmlari).pptx",
        pptxLabel: "17,18-Ma'ruza (Qidiruv algoritmlari).pptx",
        zip: "materials/codes/17,18-Ma'ruza (Qidiruv algoritmlari)/kodlar.zip",
        zipName: "17,18-ma'ruza_kodlar.zip",
        zipLabel: "17,18-ma'ruza kodlari (.zip)",
        folder: "materials/codes/17,18-Ma'ruza (Qidiruv algoritmlari)/",
        status: "available",
        codes: [
            { name: "1. Tartibsiz çiziqli qidiruv.cpp", file: "materials/codes/17,18-Ma'ruza (Qidiruv algoritmlari)/1. Tartibsiz çiziqli qidiruv.cpp", subtopics: ["linear", "linear_unordered"] },
            { name: "2. Tartiblangan çiziqli qidiruv.cpp", file: "materials/codes/17,18-Ma'ruza (Qidiruv algoritmlari)/2. Tartiblangan çiziqli qidiruv.cpp", subtopics: ["linear_ordered"] },
            { name: "3. Binar qidiruv iterativ.cpp", file: "materials/codes/17,18-Ma'ruza (Qidiruv algoritmlari)/3. Binar qidiruv iterativ.cpp", subtopics: ["binary", "binary_iter"] },
            { name: "4. Binar qidiruv rekursiv.cpp", file: "materials/codes/17,18-Ma'ruza (Qidiruv algoritmlari)/4. Binar qidiruv rekursiv.cpp", subtopics: ["binary_rec"] },
            { name: "5. Interpolyatsion qidiriş.cpp", file: "materials/codes/17,18-Ma'ruza (Qidiruv algoritmlari)/5. Interpolyatsion qidiriş.cpp", subtopics: ["interpolation"] }
        ]
    },
    "non_binary_tree": {
        id: "non_binary_tree",
        lectureNum: "19,20-ma'ruza",
        title: {
            uz: "19,20-ma'ruza: No-binar daraxtlar (General Trees)",
            en: "Lectures 19,20: Non-Binary Trees",
            ru: "19,20-лекция: Небинарные деревья"
        },
        status: "available",
        pptx: "materials/lectures/19,20-ma'ruza (No-binar daraxtlar).pptx",
        pptxName: "19,20-ma'ruza (No-binar daraxtlar).pptx",
        pptxLabel: "19,20-ma'ruza (No-binar daraxtlar).pptx",
        zip: "materials/codes/19,20-ma'ruza (No-binar daraxtlar)/kodlar.zip",
        zipName: "19,20-ma'ruza_kodlar.zip",
        zipLabel: "19,20-ma'ruza kodlari (.zip)",
        folder: "materials/codes/19,20-ma'ruza (No-binar daraxtlar)/",
        codes: [
            { name: "1. Bir boğlamli röyxat orqali tasvirlaş.cpp", file: "materials/codes/19,20-ma'ruza (No-binar daraxtlar)/1. Bir boğlamli röyxat orqali tasvirlaş.cpp", subtopics: ["trie", "general_tree"] },
            { name: "2. Ikki boğlamli röyxat orqali tasvirlaş.cpp", file: "materials/codes/19,20-ma'ruza (No-binar daraxtlar)/2. Ikki boğlamli röyxat orqali tasvirlaş.cpp", subtopics: ["trie", "general_tree"] },
            { name: "3. Prefiksli ötiş preorder.cpp", file: "materials/codes/19,20-ma'ruza (No-binar daraxtlar)/3. Prefiksli ötiş preorder.cpp", subtopics: ["trie"] },
            { name: "4. Postfiksli ötiş postorder.cpp", file: "materials/codes/19,20-ma'ruza (No-binar daraxtlar)/4. Postfiksli ötiş postorder.cpp", subtopics: ["trie"] },
            { name: "5. Daraja böyiça ötiş levelOrder.cpp", file: "materials/codes/19,20-ma'ruza (No-binar daraxtlar)/5. Daraja böyiça ötiş levelOrder.cpp", subtopics: ["trie"] }
        ]
    },
    "hashing": {
        id: "hashing",
        lectureNum: "21,22-ma'ruza",
        title: {
            uz: "21,22-ma'ruza: Xeşlaş (Hashing)",
            en: "Lectures 21,22: Hashing",
            ru: "21,22-лекция: Хеширование"
        },
        status: "available",
        pptx: "materials/lectures/21,22-ma'ruza (Xeşlaş).pptx",
        pptxName: "21,22-ma'ruza (Xeşlaş).pptx",
        pptxLabel: "21,22-ma'ruza (Xeşlaş).pptx",
        zip: "materials/codes/21,22-ma'ruza (Xeşlaş)/kodlar.zip",
        zipName: "21,22-ma'ruza_kodlar.zip",
        zipLabel: "21,22-ma'ruza kodlari (.zip)",
        folder: "materials/codes/21,22-ma'ruza (Xeşlaş)/",
        codes: [
            { name: "1. Oçiq adreslaş usuli.cpp", file: "materials/codes/21,22-ma'ruza (Xeşlaş)/1. Oçiq adreslaş usuli.cpp", subtopics: ["open_addressing"] },
            { name: "2. Zanjirlaş usuli.cpp", file: "materials/codes/21,22-ma'ruza (Xeşlaş)/2. Zanjirlaş usuli.cpp", subtopics: ["chaining"] }
        ]
    },
    "graphs": {
        id: "graphs",
        lectureNum: "23..26-ma'ruzalar",
        title: {
            uz: "23..26-ma'ruzalar: Graflar va Qidiruv (Deykstra, Floyd)",
            en: "Lectures 23-26: Graphs & Graph Algorithms",
            ru: "23-26 лекции: Графы и алгоритмы на графах"
        },
        status: "available",
        pptx: "materials/lectures/23,24-ma'ruza (Graflar).pptx",
        pptxName: "23,24-ma'ruza (Graflar).pptx",
        pptxLabel: "23,24-ma'ruza (Graflar).pptx",
        extraPptx: [
            { name: "25,26-ma'ruza (Graflarda qidiriş algoritmlari).pptx", file: "materials/lectures/25,26-ma'ruza (Graflarda qidiriş algoritmlari).pptx" },
            { name: "Dijkstra-1.pptx", file: "materials/lectures/Dijkstra-1.pptx" },
            { name: "Dijkstra-2.ppt", file: "materials/lectures/Dijkstra-2.ppt" }
        ],
        zip: "materials/codes/25,26-ma'ruza (Graflarda qidiriş algoritmlari)/kodlar.zip",
        zipName: "25,26-ma'ruza_kodlar.zip",
        zipLabel: "25,26-ma'ruza kodlari (.zip)",
        extraZip: [
            { name: "23,24-ma'ruza kodlari (.zip)", file: "materials/codes/23,24-ma'ruza (Graflar)/kodlar.zip" }
        ],
        folder: "materials/codes/25,26-ma'ruza (Graflarda qidiriş algoritmlari)/",
        codes: [
            { name: "1. Qöşni matritsa (Adjacency Matrix).cpp", file: "materials/codes/23,24-ma'ruza (Graflar)/1. Qöşni matritsa (Adjacency Matrix).cpp", subtopics: ["adj_matrix"] },
            { name: "1. DFS çuqurlik böyiça qidiruv.cpp", file: "materials/codes/25,26-ma'ruza (Graflarda qidiriş algoritmlari)/1. DFS çuqurlik böyiça qidiruv.cpp", subtopics: ["dfs"] },
            { name: "2. BFS kenglik böyiça qidiruv.cpp", file: "materials/codes/25,26-ma'ruza (Graflarda qidiriş algoritmlari)/2. BFS kenglik böyiça qidiruv.cpp", subtopics: ["bfs"] },
            { name: "3. Deykstra algoritmi.cpp", file: "materials/codes/25,26-ma'ruza (Graflarda qidiriş algoritmlari)/3. Deykstra algoritmi.cpp", subtopics: ["dijkstra"] },
            { name: "4. Floyd Varşall algoritmi.cpp", file: "materials/codes/25,26-ma'ruza (Graflarda qidiriş algoritmlari)/4. Floyd Varşall algoritmi.cpp", subtopics: ["floyd_warshall"] }
        ]
    }
};

// Aliases for compatibility
LECTURE_MATERIALS["searçing"] = LECTURE_MATERIALS["searching"];
LECTURE_MATERIALS["haşing"] = LECTURE_MATERIALS["hashing"];
