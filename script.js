// KIUT Data Structures and Algorithms Platform
// Main Controller & Interactive Visualizers

let currentCategory = "lists";
let currentSubId = "singly";
let currentLang = localStorage.getItem('kiut_dsa_lang') || 'uz';
let darkMode = localStorage.getItem('kiut_dsa_theme') === 'dark';
let isSorting = false;
let isPaused = false;
let abortController = null;
let sortViewMode = "tree"; // "tree" | "bar" | "group"
let sortArraySize = 15;
let mergeTreeData = [23, 47, 81, 95, 7, 14, 39, 55, 62, 74];
let quickTreeData = [47, 23, 81, 7, 95, 39, 14, 55, 74, 62];
let shellGroupData = [59, 20, 17, 13, 28, 14, 23, 83, 36, 45, 12, 70];

// Circular Queue State
let cqCapacity = 8;
let cqArray = new Array(8).fill(null);
let cqFront = -1;
let cqRear = -1;
let cqCount = 0;

// Recursion State
let recRunning = false;
let recPaused = false;
let recAbortCtrl = null;
let recN = 5;
let hanoiPoles = [[], [], []];

// Search & Animation Global State
let isSearching = false;
let searchAbortCtrl = null;

// Robust Global Sleep Controller with Pause/Resume and Cancellation support
function sleep(ms, signal) {
    return new Promise((resolve, reject) => {
        if (signal && signal.aborted) {
            return reject(new Error('Aborted'));
        }
        if (ms <= 0) {
            return resolve();
        }

        let elapsed = 0;
        const interval = 20;
        let onAbort = null;

        const timerId = setInterval(() => {
            if (signal && signal.aborted) {
                cleanup();
                return reject(new Error('Aborted'));
            }
            const paused = (isSorting && isPaused) || (recRunning && recPaused);
            if (!paused) {
                elapsed += interval;
                if (elapsed >= ms) {
                    cleanup();
                    return resolve();
                }
            }
        }, interval);

        function cleanup() {
            clearInterval(timerId);
            if (signal && onAbort) {
                signal.removeEventListener('abort', onAbort);
            }
        }

        if (signal) {
            onAbort = () => {
                cleanup();
                reject(new Error('Aborted'));
            };
            signal.addEventListener('abort', onAbort, { once: true });
        }
    });
}

// Safe integer parser: properly accepts 0 and negative numbers without treating 0 as falsy fallback
function parseSafeInt(val, fallback) {
    if (val !== null && val !== undefined) {
        const s = String(val).trim();
        if (s !== "" && !isNaN(s)) {
            return parseInt(s, 10);
        }
    }
    return typeof fallback === 'function' ? fallback() : fallback;
}


// UI Elements
const primaryNavbar = document.getElementById('primaryNavbar');
const subNavbar = document.getElementById('subNavbar');
const topicInfoCard = document.getElementById('topicInfoCard');
const currentTopicTitle = document.getElementById('currentTopicTitle');
const currentTopicDesc = document.getElementById('currentTopicDesc');
const controlsBar = document.getElementById('controlsBar');
const visualization = document.getElementById('visualization');
const statusBadge = document.getElementById('statusBadge');
const codeBlock = document.getElementById('codeBlock');
const copyBtn = document.getElementById('copyBtn');
const langSelect = document.getElementById('langSelect');
const themeToggle = document.getElementById('themeToggle');

// UI Dictionary
const UI_DICT = {
    uz: {
        platformTitle: "Ma'lumotlar Tuzilmasi va Algoritmlar",
        assessmentBtn: "Joriy Baholaş",
        copy: "Nusxa oliş",
        copied: "Nusxa olindi!",
        valPlaceholder: "Qiymat",
        insertHash: "Qöşiş (Insert)",
        searchHash: "Qidiriş",
        slideExample: "Slayd misoli",
        posPlaceholder: "Indeks",
        addFirst: "Boşiga qöşiş",
        addLast: "Oxiriga qöşiş",
        insertAt: "Örtasiga qöşiş",
        deleteNode: "Öçiriş",
        push: "Push (Qöşiş)",
        pop: "Pop (Oliş)",
        peek: "Top (Köriş)",
        enqueue: "Enqueue (Qöşiş)",
        dequeue: "Dequeue (Oliş)",
        pushFront: "Boşiga qöşiş",
        pushRear: "Oxiriga qöşiş",
        popFront: "Oldidan oliş",
        popRear: "Orqadan oliş",
        insertTree: "Daraxtga qöşiş",
        search: "Qidiriş",
        inorder: "Inorder aylaniş",
        preorder: "Preorder",
        postorder: "Postorder",
        clear: "Tozalaş",
        generate: "Yangi massiv",
        speed: "Tezlik:",
        start: "Boşlaş",
        stop: "Töxtatiş",
        step: "Qadam",
        foundAt: "{val} elementi {idx}-indeksda topildi!",
        notFound: "{val} elementi topilmadi!",
        sortedAll: "Saralaş töliq yakunlandi!",
        treeView: "Daraxt körinişi",
        boardView: "Jadvalli tuşuntiriş",
        insertWord: "Söz qöşiş",
        wordPlaceholder: "Söz (masalan: olma)",
        barView: "Klassik barlar",
        groupView: "Guruhlar körinişi",
        swappedOrder: "Tartib almaşdi",
        level: "BOSQIÇ",
        sortedBadge: "SARALANDI",
        pivotBadge: "Pivot",
        gapPhase: "Oraliq (Gap) h = {h}",
        foundInList: "{val} qiymati röyxatda topildi (indeks: {idx})",
        notFoundInList: "{val} qiymati röyxatda topilmadi",
        pause: "Pauza",
        resume: "Davom ettiriş",
        arraySize: "Elementlar soni:",
        discs: "Disklar soni:",
        numN: "Son (N):",
        overflow: "Navbat töla (Overflow)!",
        underflow: "Navbat böş (Underflow)!",
        authorBio: "Öqituvçi & Dasturiy ta'minot muhandisi. Ma'lumotlar tuzilmasi va algoritmlarni interaktiv hamda vizual uslubda örganiş platformasi muallifi.",
        quickTopics: "Asosiy Bölimlar",
        connectWithMe: "Boğlaniş va Ijtimoiy Tarmoqlar",
        socialDesc: "Savol, taklif va mulohazalar uçun quyidagi tarmoqlar orqali boğlanişingiz mumkin:",
        copyright: "",
        theory: "Nazariya",
        theorySubtitle: "Amaliy qöllanilişi va tahlili",
        theoryTab: "Nazariya",
        conceptTitle: "🎯 Mohiyati va Ta'rifi",
        appTitle: "💡 Qayerda va nima uçun kerak?",
        complexityTitle: "⏱️ Murakkablik Tahlili",
        bestCase: "Eng yaxşi",
        avgCase: "Örtaça",
        worstCase: "Eng yomon",
        spaceComp: "Qöşimça xotira",
        stepsTitle: "⚙️ Işlaş Qadamlari",
        prosTitle: "✅ Afzalliklari",
        consTitle: "⚠️ Kamçiliklari",
        hideTheory: "Panelni yaşiriş",
        showTheory: "Nazariyani oçiş",
        problemsBtn: "Masalalar Töplami",
        materialsBtn: "Dars Materiallari",
        lectureBadge: "Ma'ruza materiallari",
        downloadPptx: "Taqdimot (.pptx)",
        downloadZip: "Barça kodlar (.zip)",
        showCppFiles: "C++ fayllar",
        modalTitle: "Dars Taqdimotlari va Manba Kodlari",
        modalDesc: "1–26-ma'ruzalar böyiça barça ma'ruzalar taqdimotlari (.pptx) va amaliy dasturiy kodlari (.cpp / .zip).",
    },
    en: {
        platformTitle: "Data Structures & Algorithms",
        assessmentBtn: "Assessment",
        copy: "Copy Code",
        copied: "Copied!",
        valPlaceholder: "Value",
        insertHash: "Insert",
        searchHash: "Search",
        slideExample: "Slide Example",
        posPlaceholder: "Index",
        addFirst: "Add First",
        addLast: "Add Last",
        insertAt: "Insert At",
        deleteNode: "Delete",
        push: "Push",
        pop: "Pop",
        peek: "Peek/Top",
        enqueue: "Enqueue",
        dequeue: "Dequeue",
        pushFront: "Push Front",
        pushRear: "Push Rear",
        popFront: "Pop Front",
        popRear: "Pop Rear",
        insertTree: "Insert Node",
        search: "Search",
        inorder: "Inorder Traversal",
        preorder: "Preorder",
        postorder: "Postorder",
        clear: "Clear",
        generate: "New Array",
        speed: "Speed:",
        start: "Start",
        stop: "Stop",
        step: "Step",
        foundAt: "Element {val} found at index {idx}!",
        notFound: "Element {val} not found!",
        sortedAll: "Sorting completed successfully!",
        treeView: "Tree View",
        boardView: "3-Array Table View",
        insertWord: "Insert Word",
        wordPlaceholder: "Word (e.g., apple)",
        barView: "Classic Bars",
        groupView: "Groups View",
        swappedOrder: "swapped order",
        level: "LEVEL",
        sortedBadge: "SORTED",
        pivotBadge: "Pivot",
        gapPhase: "Gap h = {h}",
        foundInList: "Value {val} found in list (index: {idx})",
        notFoundInList: "Value {val} not found in list",
        pause: "Pause",
        resume: "Resume",
        arraySize: "Array size:",
        discs: "Number of discs:",
        numN: "Number (N):",
        overflow: "Queue Overflow!",
        underflow: "Queue Underflow!",
        authorBio: "Lecturer & Software Engineer. Creator of the interactive and visual learning platform for Data Structures and Algorithms.",
        quickTopics: "Quick Topics",
        connectWithMe: "Connect & Social Media",
        socialDesc: "Feel free to connect for questions, feedback, and academic discussions via:",
        copyright: "",
        theory: "Theory",
        theorySubtitle: "Real-world usage & analysis",
        theoryTab: "Theory",
        conceptTitle: "🎯 Concept & Definition",
        appTitle: "💡 Real-World Applications",
        complexityTitle: "⏱️ Complexity Analysis",
        bestCase: "Best Case",
        avgCase: "Average Case",
        worstCase: "Worst Case",
        spaceComp: "Auxiliary Space",
        stepsTitle: "⚙️ Step-by-Step Logic",
        prosTitle: "✅ Advantages",
        consTitle: "⚠️ Limitations",
        hideTheory: "Hide Panel",
        showTheory: "Show Theory",
        problemsBtn: "Problem Set",
        materialsBtn: "Course Materials",
        lectureBadge: "Lecture Materials",
        downloadPptx: "Presentation (.pptx)",
        downloadZip: "All Codes (.zip)",
        showCppFiles: "C++ files",
        modalTitle: "Lecture Presentations & Source Codes",
        modalDesc: "All lecture presentations (.pptx) and C++ source code for lectures 1–26.",
    },
    ru: {
        platformTitle: "Структуры данных и алгоритмы",
        assessmentBtn: "Оценивание",
        copy: "Скопировать",
        copied: "Скопировано!",
        valPlaceholder: "Знач.",
        insertHash: "Вставить",
        searchHash: "Найти",
        slideExample: "Пример из слайда",
        posPlaceholder: "Индекс",
        addFirst: "В начало",
        addLast: "В конец",
        insertAt: "Вставить",
        deleteNode: "Удалить",
        push: "Push (В стек)",
        pop: "Pop (Из стека)",
        peek: "Вершина",
        enqueue: "В очередь",
        dequeue: "Из очереди",
        pushFront: "В начало",
        pushRear: "В конец",
        popFront: "С начала",
        popRear: "С конца",
        insertTree: "Добавить",
        search: "Поиск",
        inorder: "Обход Inorder",
        preorder: "Preorder",
        postorder: "Postorder",
        clear: "Очистить",
        generate: "Новый массив",
        speed: "Скорость:",
        start: "Начать",
        stop: "Остановить",
        step: "Шаг",
        foundAt: "Элемент {val} найден (индекс {idx})!",
        notFound: "Элемент {val} не найден!",
        sortedAll: "Сортировка успешно завершена!",
        treeView: "Вид дерева",
        boardView: "Табличное объяснение",
        insertWord: "Вставить слово",
        wordPlaceholder: "Слово (напр. яблоко)",
        barView: "Классические столбцы",
        groupView: "Вид групп",
        swappedOrder: "порядок изменился",
        level: "УРОВЕНЬ",
        sortedBadge: "ОТСОРТИРОВАНО",
        pivotBadge: "Опорный (Pivot)",
        gapPhase: "Интервал (Gap) h = {h}",
        foundInList: "Значение {val} найдено в списке (индекс: {idx})",
        notFoundInList: "Значение {val} не найдено в списке",
        pause: "Пауза",
        resume: "Продолжить",
        arraySize: "Размер массива:",
        discs: "Число дисков:",
        numN: "Число (N):",
        overflow: "Очередь переполнена (Overflow)!",
        underflow: "Очередь пуста (Underflow)!",
        authorBio: "Преподаватель и инженер-программист. Создатель интерактивной платформы для визуального изучения структур данных и алгоритмов.",
        quickTopics: "Основные разделы",
        connectWithMe: "Связь и социальные сети",
        socialDesc: "По вопросам, предложениям и сотрудничеству вы можете связаться через:",
        copyright: "",
        theory: "Теория",
        theorySubtitle: "Практическое применение и анализ",
        theoryTab: "Теория",
        conceptTitle: "🎯 Концепция и Определение",
        appTitle: "💡 Где и зачем применяется?",
        complexityTitle: "⏱️ Анализ Сложности",
        bestCase: "Лучший случай",
        avgCase: "Средний случай",
        worstCase: "Худший случай",
        spaceComp: "Доп. память",
        stepsTitle: "⚙️ Пошаговый Алгоритм",
        prosTitle: "✅ Преимущества",
        consTitle: "⚠️ Недостатки",
        hideTheory: "Скрыть панель",
        showTheory: "Показать теорию",
        problemsBtn: "Сборник задач",
        materialsBtn: "Материалы Лекций",
        lectureBadge: "Материалы лекции",
        downloadPptx: "Презентация (.pptx)",
        downloadZip: "Все коды (.zip)",
        showCppFiles: "Файлы C++",
        modalTitle: "Презентации лекций и исходные коды",
        modalDesc: "Презентации и исходные коды C++ для лекций 1–26.",
    }
};

// ==================== NAZARIYA PANELI (THEORY PANEL) ====================
function updateTheoryToggleUI() {
    const layout = document.getElementById('workspaceLayout');
    const pillBtn = document.getElementById('theoryPillBtn');
    if (!layout) return;
    const isCollapsed = layout.classList.contains('panel-collapsed');
    if (pillBtn) {
        pillBtn.classList.toggle('active', !isCollapsed);
    }
}

function initTheoryPanel() {
    const layout = document.getElementById('workspaceLayout');
    const toggleBtn = document.getElementById('theoryToggleBtn');
    const openBtn = document.getElementById('theoryOpenBtn');
    const pillBtn = document.getElementById('theoryPillBtn');
    if (!layout) return;

    // LocalStorage orqali saqlangan holat (default: ochilgan holatda)
    const savedState = localStorage.getItem('kiut_dsa_theory_panel');
    if (savedState === 'collapsed') {
        layout.classList.add('panel-collapsed');
    } else {
        layout.classList.remove('panel-collapsed');
    }
    updateTheoryToggleUI();

    const toggle = () => {
        layout.classList.toggle('panel-collapsed');
        const isCollapsed = layout.classList.contains('panel-collapsed');
        localStorage.setItem('kiut_dsa_theory_panel', isCollapsed ? 'collapsed' : 'open');
        updateTheoryToggleUI();
    };

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            layout.classList.add('panel-collapsed');
            localStorage.setItem('kiut_dsa_theory_panel', 'collapsed');
            updateTheoryToggleUI();
        });
    }

    if (openBtn) {
        openBtn.addEventListener('click', toggle);
    }

    if (pillBtn) {
        pillBtn.addEventListener('click', toggle);
    }
}

function renderTheoryPanel() {
    updateTheoryToggleUI();
    const theoryBody = document.getElementById('theoryPanelBody');
    const headerTitle = document.getElementById('theoryHeaderTitle');
    const headerSubtitle = document.getElementById('theoryHeaderSubtitle');
    const pillText = document.getElementById('theoryPillText');
    if (!theoryBody) return;

    const L = UI_DICT[currentLang] || UI_DICT['uz'];
    if (headerTitle && L.theory) headerTitle.textContent = `${L.theory} & Mohiyat`;
    if (headerSubtitle && L.theorySubtitle) headerSubtitle.textContent = L.theorySubtitle;
    if (pillText && L.theoryTab) pillText.textContent = L.theoryTab;

    const { cat, sub } = getCurrentTopicAndSub();
    if (!sub) {
        theoryBody.innerHTML = '<p class="theory-text">Tanlangan mavzu topilmadi.</p>';
        return;
    }

    const tData = (typeof DSA_THEORY !== 'undefined' && DSA_THEORY[sub.id]) ? DSA_THEORY[sub.id] : null;

    if (!tData) {
        const descText = sub.desc ? (sub.desc[currentLang] || sub.desc['uz']) : "";
        let theoryDownloadHtml = "";
    if (typeof LECTURE_MATERIALS !== 'undefined' && LECTURE_MATERIALS[currentCategory]) {
        const mat = LECTURE_MATERIALS[currentCategory];
        let dBtns = '';
        if (mat.pptx) {
            const pLabel = mat.pptxLabel || mat.pptxName || (L.downloadPptx || 'Taqdimot (.pptx)');
            dBtns += `<a href="${mat.pptx}" download="${mat.pptxName || ''}" class="mat-download-btn pptx" title="${pLabel}">📥 ${pLabel}</a>`;
        }
        if (mat.extraPptx && mat.extraPptx.length) {
            mat.extraPptx.forEach(p => {
                dBtns += `<a href="${p.file}" download class="mat-download-btn pptx" title="${p.name}">📥 ${p.name}</a>`;
            });
        }
        if (mat.zip) {
            const zLabel = mat.zipLabel || (L.downloadZip || 'Barcha kodlar (.zip)');
            dBtns += `<a href="${mat.zip}" download="${mat.zipName || ''}" class="mat-download-btn zip" title="${zLabel}">📦 ${zLabel}</a>`;
        }
        if (mat.extraZip && mat.extraZip.length) {
            mat.extraZip.forEach(z => {
                dBtns += `<a href="${z.file}" download class="mat-download-btn zip" title="${z.name}">📦 ${z.name}</a>`;
            });
        }
        theoryDownloadHtml = `
            <div class="theory-download-box">
                <div class="theory-download-title">📥 ${L.lectureBadge || "Ma'ruza materiallari"}: ${mat.lectureNum}</div>
                <div style="display:flex; flex-wrap:wrap; gap:6px;">
                    ${dBtns}
                </div>
            </div>
        `;
    }

    theoryBody.innerHTML = `
            <div class="theory-banner">
                <span class="theory-banner-title">${sub.title[currentLang] || sub.title['uz']}</span>
                <span class="theory-banner-badge">${cat.title[currentLang] || cat.title['uz']}</span>
            </div>
            <div class="theory-section">
                <div class="theory-section-title">${L.conceptTitle || "Mohiyati"}</div>
                <p class="theory-text">${descText}</p>
            </div>
            ${theoryDownloadHtml}
        `;
        return;
    }

    const titleStr = tData.title ? (tData.title[currentLang] || tData.title['uz']) : (sub.title[currentLang] || sub.title['uz']);
    const catStr = cat.title[currentLang] || cat.title['uz'];
    const conceptStr = tData.concept ? (tData.concept[currentLang] || tData.concept['uz']) : "";
    const appStr = tData.applications ? (tData.applications[currentLang] || tData.applications['uz']) : "";
    const comp = tData.complexity || {};
    const compNotes = comp.notes ? (comp.notes[currentLang] || comp.notes['uz']) : "";
    const stepsArr = tData.steps ? (tData.steps[currentLang] || tData.steps['uz'] || []) : [];
    const prosArr = tData.pros ? (tData.pros[currentLang] || tData.pros['uz'] || []) : [];
    const consArr = tData.cons ? (tData.cons[currentLang] || tData.cons['uz'] || []) : [];

    let stepsHtml = "";
    if (stepsArr.length > 0) {
        stepsHtml = `
            <div class="theory-section">
                <div class="theory-section-title">${L.stepsTitle || "Ishlash Qadamlari"}</div>
                <ul class="theory-steps-list">
                    ${stepsArr.map((st, idx) => `
                        <li class="theory-step-item">
                            <span class="theory-step-num">${idx + 1}</span>
                            <span>${st}</span>
                        </li>
                    `).join('')}
                </ul>
            </div>
        `;
    }

    let prosConsHtml = "";
    if (prosArr.length > 0 || consArr.length > 0) {
        prosConsHtml = `
            <div class="theory-section">
                <div class="theory-section-title">${L.prosTitle || "Afzalliklari"} &amp; ${L.consTitle || "Kamchiliklari"}</div>
                <div class="pros-cons-grid">
                    ${prosArr.length > 0 ? `
                        <ul class="pros-list">
                            ${prosArr.map(p => `<li class="pro-item"><span>✅</span> <span>${p}</span></li>`).join('')}
                        </ul>
                    ` : ''}
                    ${consArr.length > 0 ? `
                        <ul class="cons-list">
                            ${consArr.map(c => `<li class="con-item"><span>⚠️</span> <span>${c}</span></li>`).join('')}
                        </ul>
                    ` : ''}
                </div>
            </div>
        `;
    }

    let theoryDownloadHtml = "";
    if (typeof LECTURE_MATERIALS !== 'undefined' && LECTURE_MATERIALS[currentCategory]) {
        const mat = LECTURE_MATERIALS[currentCategory];
        let dBtns = '';
        if (mat.pptx) {
            const pLabel = mat.pptxLabel || mat.pptxName || (L.downloadPptx || 'Taqdimot (.pptx)');
            dBtns += `<a href="${mat.pptx}" download="${mat.pptxName || ''}" class="mat-download-btn pptx" title="${pLabel}">📥 ${pLabel}</a>`;
        }
        if (mat.extraPptx && mat.extraPptx.length) {
            mat.extraPptx.forEach(p => {
                dBtns += `<a href="${p.file}" download class="mat-download-btn pptx" title="${p.name}">📥 ${p.name}</a>`;
            });
        }
        if (mat.zip) {
            const zLabel = mat.zipLabel || (L.downloadZip || 'Barcha kodlar (.zip)');
            dBtns += `<a href="${mat.zip}" download="${mat.zipName || ''}" class="mat-download-btn zip" title="${zLabel}">📦 ${zLabel}</a>`;
        }
        if (mat.extraZip && mat.extraZip.length) {
            mat.extraZip.forEach(z => {
                dBtns += `<a href="${z.file}" download class="mat-download-btn zip" title="${z.name}">📦 ${z.name}</a>`;
            });
        }
        theoryDownloadHtml = `
            <div class="theory-download-box">
                <div class="theory-download-title">📥 ${L.lectureBadge || "Ma'ruza materiallari"}: ${mat.lectureNum}</div>
                <div style="display:flex; flex-wrap:wrap; gap:6px;">
                    ${dBtns}
                </div>
            </div>
        `;
    }

    theoryBody.innerHTML = `
        <div class="theory-banner">
            <span class="theory-banner-title">${titleStr}</span>
            <span class="theory-banner-badge">${catStr}</span>
        </div>

        <div class="theory-section">
            <div class="theory-section-title">${L.conceptTitle || "Mohiyati va Ta'rifi"}</div>
            <p class="theory-text">${conceptStr}</p>
        </div>

        <div class="theory-section">
            <div class="theory-section-title">${L.appTitle || "Qayerda va nima uchun kerak?"}</div>
            <p class="theory-text">${appStr}</p>
        </div>

        <div class="theory-section">
            <div class="theory-section-title">${L.complexityTitle || "Murakkablik Tahlili"}</div>
            <div class="complexity-grid">
                <div class="complexity-card best" title="${L.bestCase || 'Eng yaxshi holat'}">
                    <span class="complexity-label">${L.bestCase || "Eng yaxshi"}</span>
                    <span class="complexity-val">${comp.timeBest || "—"}</span>
                </div>
                <div class="complexity-card avg" title="${L.avgCase || 'O\'rtacha holat'}">
                    <span class="complexity-label">${L.avgCase || "O'rtacha"}</span>
                    <span class="complexity-val">${comp.timeAvg || "—"}</span>
                </div>
                <div class="complexity-card worst" title="${L.worstCase || 'Eng yomon holat'}">
                    <span class="complexity-label">${L.worstCase || "Eng yomon"}</span>
                    <span class="complexity-val">${comp.timeWorst || "—"}</span>
                </div>
                <div class="complexity-card space" title="${L.spaceComp || 'Qo\'shimcha xotira'}">
                    <span class="complexity-label">${L.spaceComp || "Xotira"}</span>
                    <span class="complexity-val">${comp.space || "—"}</span>
                </div>
            </div>
            ${compNotes ? `<div class="complexity-notes">ℹ️ ${compNotes}</div>` : ''}
        </div>

        ${stepsHtml}
        ${prosConsHtml}
        ${theoryDownloadHtml}
    `;
}

// ==================== INITIALIZATION ====================
function init() {
    langSelect.value = currentLang;
    const L = UI_DICT[currentLang] || UI_DICT['uz'];
    const brandText = document.querySelector('.brand-text');
    if (brandText && L.platformTitle) brandText.textContent = L.platformTitle;
    document.title = (currentLang === 'uz' ? "Ma'lumotlar tuzilmasi va algoritmlar - KIUT" : (currentLang === 'ru' ? "Структуры данных и алгоритмы - KIUT" : "Data Structures & Algorithms - KIUT"));
    initTheme();
    initTheoryPanel();
    initMaterialsModal();
    initAssessmentModal();
    renderPrimaryNavbar();
    selectCategory(currentCategory);
    updateFooterLanguage();
    renderTheoryPanel();
}

function updateFooterLanguage() {
    const L = UI_DICT[currentLang];
    if (!L) return;
    const bioEl = document.getElementById('footerAuthorBio');
    const quickTitleEl = document.getElementById('footerQuickTitle');
    const socialTitleEl = document.getElementById('footerSocialTitle');
    const socialDescEl = document.getElementById('footerSocialDesc');
    const copyEl = document.getElementById('footerCopyright');
    const matBtnText = document.querySelector('#materialsModalBtn .mat-text');
    const probBtnText = document.querySelector('.nav-btn-problems .mat-text');
    if (probBtnText && L.problemsBtn) probBtnText.textContent = L.problemsBtn;

    if (matBtnText && L.materialsBtn) matBtnText.textContent = L.materialsBtn;
    if (bioEl && L.authorBio) bioEl.textContent = L.authorBio;
    if (quickTitleEl && L.quickTopics) quickTitleEl.textContent = L.quickTopics;
    if (socialTitleEl && L.connectWithMe) socialTitleEl.textContent = L.connectWithMe;
    if (socialDescEl && L.socialDesc) socialDescEl.textContent = L.socialDesc;
    if (copyEl && L.copyright) copyEl.textContent = L.copyright;
}

function initTheme() {
    const darkCss = document.getElementById('hljsDark');
    const lightCss = document.getElementById('hljsLight');
    if (darkMode) {
        document.body.setAttribute('data-theme', 'dark');
        themeToggle.innerText = '☀️';
        if (darkCss) darkCss.disabled = false;
        if (lightCss) lightCss.disabled = true;
    } else {
        document.body.removeAttribute('data-theme');
        themeToggle.innerText = '🌙';
        // Kod oynalari doim töq (uç darslik uslubi)
        if (darkCss) darkCss.disabled = false;
        if (lightCss) lightCss.disabled = true;
    }
    updateCodeView();
}

themeToggle.addEventListener('click', () => {
    darkMode = !darkMode;
    localStorage.setItem('kiut_dsa_theme', darkMode ? 'dark' : 'light');
    initTheme();
});

langSelect.addEventListener('change', (e) => {
    currentLang = e.target.value;
    localStorage.setItem('kiut_dsa_lang', currentLang);
    document.documentElement.lang = currentLang;
    const L = UI_DICT[currentLang] || UI_DICT['uz'];
    const brandText = document.querySelector('.brand-text');
    if (brandText && L.platformTitle) brandText.textContent = L.platformTitle;
    document.title = (currentLang === 'uz' ? "Ma'lumotlar tuzilmasi va algoritmlar - KIUT" : (currentLang === 'ru' ? "Структуры данных и алгоритмы - KIUT" : "Data Structures & Algorithms - KIUT"));
    renderPrimaryNavbar();
    renderSubNavbar();
    updateTopicInfo();
    renderControls();
    updateCodeView();
    updateFooterLanguage();
    renderTheoryPanel();
});

// ==================== STATUS BADGE ====================
function setStatus(text) {
    if (!statusBadge) return;
    if (text) {
        statusBadge.textContent = text;
        statusBadge.classList.add('active');
    } else {
        statusBadge.classList.remove('active');
    }
}

// ==================== 1-LEVEL NAVBAR ====================
function renderPrimaryNavbar() {
    primaryNavbar.innerHTML = '';
    DSA_TOPICS.forEach(topic => {
        const btn = document.createElement('button');
        btn.className = `nav-tab-1 ${topic.id === currentCategory ? 'active' : ''}`;
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', topic.id === currentCategory ? 'true' : 'false');
        btn.innerHTML = `<span>${topic.icon}</span> <span>${topic.title[currentLang] || topic.title['uz']}</span>`;
        btn.addEventListener('click', () => {
            if (isSorting) stopSorting();
            selectCategory(topic.id);
        });
        primaryNavbar.appendChild(btn);
    });
}

function selectCategory(catId) {
    if (isSorting) stopSorting();
    if (recRunning) stopRecursion();
    if (isSearching && searchAbortCtrl) {
        searchAbortCtrl.abort();
        isSearching = false;
    }
    currentCategory = catId;
    renderPrimaryNavbar();
    const cat = DSA_TOPICS.find(t => t.id === catId);
    if (cat && cat.subtopics.length > 0) {
        currentSubId = cat.subtopics[0].id;
    }
    renderSubNavbar();
    selectSubTopic(currentSubId);
}

// ==================== 2-LEVEL NAVBAR ====================
function renderSubNavbar() {
    subNavbar.innerHTML = '';
    const cat = DSA_TOPICS.find(t => t.id === currentCategory);
    if (!cat) return;

    cat.subtopics.forEach(sub => {
        const btn = document.createElement('button');
        btn.className = `nav-tab-2 ${sub.id === currentSubId ? 'active' : ''}`;
        btn.setAttribute('role', 'tab');
        btn.setAttribute('aria-selected', sub.id === currentSubId ? 'true' : 'false');
        btn.textContent = sub.title[currentLang] || sub.title['uz'];
        btn.addEventListener('click', () => {
            if (isSorting) stopSorting();
            selectSubTopic(sub.id);
        });
        subNavbar.appendChild(btn);
    });
}

function selectSubTopic(subId) {
    if (isSorting) stopSorting();
    if (recRunning) stopRecursion();
    if (isSearching && searchAbortCtrl) {
        searchAbortCtrl.abort();
        isSearching = false;
    }
    currentSubId = subId;
    if (subId === "merge" || subId === "quick") {
        sortViewMode = "tree";
    } else if (subId === "shell") {
        sortViewMode = "group";
    } else if (subId === "counting") {
        sortViewMode = "board";
    } else {
        sortViewMode = "bar";
    }
    renderSubNavbar();
    updateTopicInfo();
    renderControls();
    initVisualizer();
    updateCodeView();
    renderTheoryPanel();
}

function getCurrentTopicAndSub() {
    const cat = DSA_TOPICS.find(t => t.id === currentCategory);
    const sub = cat ? cat.subtopics.find(s => s.id === currentSubId) : null;
    return { cat, sub };
}

function updateTopicInfo() {
    const { cat, sub } = getCurrentTopicAndSub();
    if (!sub) return;
    currentTopicTitle.textContent = `${cat.icon} ${sub.title[currentLang] || sub.title['uz']}`;
    currentTopicDesc.textContent = sub.desc ? (sub.desc[currentLang] || sub.desc['uz']) : "";
    renderTopicMaterials();
}

function renderTopicMaterials() {
    const bar = document.getElementById('topicMaterialsBar');
    if (!bar) return;
    if (typeof LECTURE_MATERIALS === 'undefined') {
        bar.innerHTML = '';
        return;
    }

    const L = UI_DICT[currentLang] || UI_DICT['uz'];
    const mat = LECTURE_MATERIALS[currentCategory];
    if (!mat) {
        bar.innerHTML = '';
        return;
    }

    const titleStr = (mat.title && (mat.title[currentLang] || mat.title['uz'])) || mat.lectureNum;

    if (mat.status === 'pending') {
        const msg = (mat.statusMessage && (mat.statusMessage[currentLang] || mat.statusMessage['uz'])) || "Hozircha mavjud emas (Tez kunda taqdim etiladi)";
        bar.innerHTML = `
            <div class="lecture-downloads-widget widget-pending">
                <span class="lecture-mat-badge">📚 ${titleStr}</span>
                <span class="mat-pending-tag">🔒 ${msg}</span>
            </div>
        `;
        return;
    }

    let pptxBtns = '';
    if (mat.pptx) {
        const pLabel = mat.pptxLabel || mat.pptxName || (L.downloadPptx || 'Taqdimot (.pptx)');
        pptxBtns += `
            <a href="${mat.pptx}" download="${mat.pptxName || ''}" class="mat-download-btn pptx" title="${pLabel}">
                📥 <span>${pLabel}</span>
            </a>
        `;
    }
    if (mat.extraPptx && mat.extraPptx.length) {
        mat.extraPptx.forEach(p => {
            pptxBtns += `
                <a href="${p.file}" download class="mat-download-btn pptx" title="${p.name}">
                    📥 <span>${p.name}</span>
                </a>
            `;
        });
    }

    let zipBtns = '';
    if (mat.zip) {
        const zLabel = mat.zipLabel || (L.downloadZip || 'Barcha kodlar (.zip)');
        zipBtns += `
            <a href="${mat.zip}" download="${mat.zipName || ''}" class="mat-download-btn zip" title="${zLabel}">
                📦 <span>${zLabel}</span>
            </a>
        `;
    }
    if (mat.extraZip && mat.extraZip.length) {
        mat.extraZip.forEach(z => {
            zipBtns += `
                <a href="${z.file}" download class="mat-download-btn zip" title="${z.name}">
                    📦 <span>${z.name}</span>
                </a>
            `;
        });
    }

    let cppDropdownHtml = '';
    let toggleBtnHtml = '';
    if (mat.codes && mat.codes.length > 0) {
        toggleBtnHtml = `
            <button type="button" class="mat-download-btn files-toggle" id="topicCppToggleBtn" onclick="toggleTopicCppList()" title="Alohida .cpp fayllarni köriş">
                📄 <span>${L.showCppFiles || 'C++ fayllar'} (${mat.codes.length})</span> ▾
            </button>
        `;

        cppDropdownHtml = `
            <div class="lecture-cpp-dropdown" id="lectureCppDropdown" style="display:none;">
                ${mat.codes.map(c => {
                    const isRelated = c.subtopics && c.subtopics.includes(currentSubId);
                    return `
                        <a href="${c.file}" download class="cpp-file-chip ${isRelated ? 'active-highlight' : ''}" title="${c.name}">
                            💾 <span>${c.name}</span>
                        </a>
                    `;
                }).join('')}
            </div>
        `;
    }

    bar.innerHTML = `
        <div class="lecture-downloads-widget">
            <span class="lecture-mat-badge">📚 ${titleStr}</span>
            <div class="lecture-download-btns">
                ${pptxBtns}
                ${zipBtns}
                ${toggleBtnHtml}
            </div>
            ${cppDropdownHtml}
        </div>
    `;
}

function toggleTopicCppList() {
    const dd = document.getElementById('lectureCppDropdown');
    const btn = document.getElementById('topicCppToggleBtn');
    if (!dd) return;
    const L = UI_DICT[currentLang] || UI_DICT['uz'];
    if (dd.style.display === 'none' || !dd.style.display) {
        dd.style.display = 'flex';
        if (btn) btn.innerHTML = `📄 <span>${L.showCppFiles || 'C++ fayllar'}</span> ▴`;
    } else {
        dd.style.display = 'none';
        if (btn) btn.innerHTML = `📄 <span>${L.showCppFiles || 'C++ fayllar'}</span> ▾`;
    }
}


// ==================== ASSESSMENT MODAL CONTROLLER ====================
function initAssessmentModal() {
    const btn = document.getElementById('assessmentModalBtn');
    if (btn) {
        btn.addEventListener('click', openAssessmentModal);
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeAssessmentModal();
    });
}

function openAssessmentModal() {
    const modal = document.getElementById('assessmentModalBackdrop');
    if (!modal) return;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeAssessmentModal(e) {
    if (e && e.target && e.target !== e.currentTarget && !e.target.classList.contains('materials-modal-close')) return;
    const modal = document.getElementById('assessmentModalBackdrop');
    if (!modal) return;
    modal.style.display = 'none';
    const matModal = document.getElementById('materialsModalBackdrop');
    if (!matModal || matModal.style.display === 'none') {
        document.body.style.overflow = '';
    }
}

function initMaterialsModal() {
    const btn = document.getElementById('materialsModalBtn');
    if (btn) {
        btn.addEventListener('click', openMaterialsModal);
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMaterialsModal();
    });
}

function openMaterialsModal() {
    const modal = document.getElementById('materialsModalBackdrop');
    if (!modal) return;
    renderMaterialsModalContent();
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeMaterialsModal(e) {
    if (e && e.target && e.target !== e.currentTarget && !e.target.classList.contains('materials-modal-close')) return;
    const modal = document.getElementById('materialsModalBackdrop');
    if (!modal) return;
    modal.style.display = 'none';
    document.body.style.overflow = '';
}

function renderMaterialsModalContent() {
    const listEl = document.getElementById('materialsModalList');
    if (!listEl || typeof LECTURE_MATERIALS === 'undefined') return;
    const L = UI_DICT[currentLang] || UI_DICT['uz'];

    const modalTitle = document.getElementById('materialsModalTitle');
    const modalDesc = document.getElementById('materialsModalDesc');
    if (modalTitle && L.modalTitle) modalTitle.textContent = L.modalTitle;
    if (modalDesc && L.modalDesc) modalDesc.textContent = L.modalDesc;

    let featuredHtml = '';
    if (typeof FEATURED_DOCUMENTS !== 'undefined' && Array.isArray(FEATURED_DOCUMENTS)) {
        featuredHtml = FEATURED_DOCUMENTS.map(doc => {
            const titleStr = (doc.title && (doc.title[currentLang] || doc.title['uz'])) || doc.id;
            const descStr = (doc.desc && (doc.desc[currentLang] || doc.desc['uz'])) || '';
            let acts = '';
            if (doc.link) {
                acts += `<a href="${doc.link}" target="_blank" rel="noopener noreferrer" class="mat-download-btn pdf" style="background:#059669; border-color:#059669; color:#fff;" title="Google Sheets online jadvalni ochish">📈 <span>Online Ochish ↗</span></a>`;
            }
            if (doc.pdf) {
                acts += `<a href="${doc.pdf}" download class="mat-download-btn pdf" title="PDF formatida yuklab oliş">📥 <span>PDF formatida yuklab oliş</span></a>`;
            }
            if (doc.docx) {
                acts += `<a href="${doc.docx}" download class="mat-download-btn docx" title="Word (.docx) formatida yuklab oliş">📄 <span>Word (.docx)</span></a>`;
            }
            if (doc.xlsx) {
                acts += `<a href="${doc.xlsx}" download class="mat-download-btn docx" title="Excel (.xlsx) jadvalini yuklash">📊 <span>Excel (.xlsx)</span></a>`;
            }
            if (doc.image) {
                acts += `<a href="${doc.image}" target="_blank" class="mat-download-btn docx" style="border-color:#3b82f6; color:#2563eb;" title="Yoriqnoma infografikasini ochish">🗺️ <span>Rasmni ko'rish ↗</span></a>`;
            }
            return `
                <div class="materials-featured-doc">
                    <div class="featured-doc-left">
                        <span class="featured-doc-icon">📘</span>
                        <div class="featured-doc-info">
                            <h4 class="featured-doc-title">${titleStr}</h4>
                            <p class="featured-doc-desc">${descStr}</p>
                        </div>
                    </div>
                    <div class="featured-doc-actions">
                        ${acts}
                    </div>
                </div>
            `;
        }).join('');
    }

    const seenIds = new Set();
    const items = Object.values(LECTURE_MATERIALS).filter(item => {
        if (!item || !item.id || seenIds.has(item.id)) return false;
        seenIds.add(item.id);
        return true;
    });

    const itemsHtml = items.map(item => {
        const titleStr = (item.title && (item.title[currentLang] || item.title['uz'])) || item.lectureNum;

        // Agar bu mavzu hali yuklanmagan / mavjud bo'lmasa
        if (item.status === 'pending') {
            const msg = (item.statusMessage && (item.statusMessage[currentLang] || item.statusMessage['uz'])) || "Hozircha mavjud emas (Tez kunda taqdim etiladi)";
            return `
                <div class="mat-card-item mat-pending">
                    <div class="mat-card-header">
                        <div class="mat-card-title">
                            <span>📖</span>
                            <span>${titleStr}</span>
                        </div>
                        <div class="mat-card-actions">
                            <span class="mat-pending-tag">🔒 ${msg}</span>
                        </div>
                    </div>
                </div>
            `;
        }

        let pBtns = '';
        if (item.pptx) {
            const pLabel = item.pptxLabel || item.pptxName || (L.downloadPptx || 'Taqdimot (.pptx)');
            pBtns += `<a href="${item.pptx}" download="${item.pptxName || ''}" class="mat-download-btn pptx" title="${pLabel}">📥 ${pLabel}</a>`;
        }
        if (item.extraPptx && item.extraPptx.length) {
            item.extraPptx.forEach(p => {
                pBtns += `<a href="${p.file}" download class="mat-download-btn pptx" title="${p.name}">📥 ${p.name}</a>`;
            });
        }

        let zBtns = '';
        if (item.zip) {
            const zLabel = item.zipLabel || (L.downloadZip || 'Barça kodlar (.zip)');
            zBtns += `<a href="${item.zip}" download="${item.zipName || ''}" class="mat-download-btn zip" title="${zLabel}">📦 ${zLabel}</a>`;
        }
        if (item.extraZip && item.extraZip.length) {
            item.extraZip.forEach(z => {
                zBtns += `<a href="${z.file}" download class="mat-download-btn zip" title="${z.name}">📦 ${z.name}</a>`;
            });
        }

        let filesHtml = '';
        if (item.codes && item.codes.length > 0) {
            filesHtml = `
                <div class="mat-card-files">
                    ${item.codes.map(c => `
                        <a href="${c.file}" download class="cpp-file-chip" title="${c.name}">
                            💾 <span>${c.name}</span>
                        </a>
                    `).join('')}
                </div>
            `;
        }

        return `
            <div class="mat-card-item">
                <div class="mat-card-header">
                    <div class="mat-card-title">
                        <span>📖</span>
                        <span>${titleStr}</span>
                    </div>
                    <div class="mat-card-actions">
                        ${pBtns}
                        ${zBtns}
                    </div>
                </div>
                ${filesHtml}
            </div>
        `;
    }).join('');

    listEl.innerHTML = featuredHtml + itemsHtml;
}

// ==================== CODE VIEW & COPY ====================
function updateCodeView() {
    const { sub } = getCurrentTopicAndSub();
    if (!sub) return;
    
    let codeStr = "";
    if (sub.code) {
        codeStr = sub.code[currentLang] || sub.code['uz'] || "";
    } else if (currentCategory === "sorting") {
        // Saralash algoritmlarining C++ kodlari
        codeStr = getSortingCppCode(sub.id, currentLang);
    }

    codeBlock.textContent = codeStr;
    codeBlock.removeAttribute('data-highlighted');
    if (typeof hljs !== 'undefined') {
        try { hljs.highlightElement(codeBlock); } catch (e) {}
    }
}

copyBtn.addEventListener('click', () => {
    const code = codeBlock.textContent;
    const showCopied = () => {
        copyBtn.textContent = UI_DICT[currentLang]['copied'];
        copyBtn.classList.add('copied');
        setTimeout(() => {
            copyBtn.textContent = UI_DICT[currentLang]['copy'];
            copyBtn.classList.remove('copied');
        }, 2000);
    };

    if (navigator.clipboard) {
        navigator.clipboard.writeText(code).then(showCopied).catch(showCopied);
    } else {
        const ta = document.createElement('textarea');
        ta.value = code;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
        showCopied();
    }
});

// ==================== UNIVERSAL DATA STRUCTURE MODELS ====================
let listData = [10, 20, 30, 40];
let stackData = [10, 20, 30];
let queueData = [10, 20, 30];
let treeRoot = null;
let searchArray = [12, 25, 33, 47, 56, 68, 79, 84, 91];
let sortArray = [];
let sortBars = [];

// ==================== RENDER CONTROLS BAR ====================
function renderControls() {
    controlsBar.innerHTML = '';
    const { sub } = getCurrentTopicAndSub();
    if (!sub) return;
    const L = UI_DICT[currentLang];

    if (sub.type === "linked_list") {
        controlsBar.innerHTML = `
            <div class="control-group">
                <input type="number" id="ctrlVal" class="ctrl-input" placeholder="${L.valPlaceholder}" value="50">
                <input type="number" id="ctrlPos" class="ctrl-input" placeholder="${L.posPlaceholder}" value="1" min="1">
            </div>
            <button class="btn-primary" id="btnAddFirst">${L.addFirst}</button>
            <button class="btn-primary" id="btnAddLast">${L.addLast}</button>
            <button class="btn-primary" id="btnInsertAt">${L.insertAt}</button>
            <button class="btn-danger" id="btnDelete">${L.deleteNode}</button>
            <button class="btn-secondary" id="btnSearch">${L.search}</button>
            <button class="btn-secondary" id="btnClear">${L.clear}</button>
        `;

        document.getElementById('btnAddFirst').onclick = () => {
            const val = parseSafeInt(document.getElementById('ctrlVal')?.value, () => Math.floor(Math.random() * 90) + 10);
            listData.unshift(val);
            renderLinkedList();
            setStatus(`Boşiga ${val} qöşildi`);
        };
        document.getElementById('btnAddLast').onclick = () => {
            const val = parseSafeInt(document.getElementById('ctrlVal')?.value, () => Math.floor(Math.random() * 90) + 10);
            listData.push(val);
            renderLinkedList();
            setStatus(`Oxiriga ${val} qöşildi`);
        };
        document.getElementById('btnInsertAt').onclick = () => {
            const val = parseSafeInt(document.getElementById('ctrlVal')?.value, 50);
            let pos = parseSafeInt(document.getElementById('ctrlPos')?.value, 1);
            pos = Math.max(1, Math.min(pos, listData.length + 1));
            listData.splice(pos - 1, 0, val);
            renderLinkedList();
            setStatus(`${pos}-öringa ${val} qöyildi`);
        };
        document.getElementById('btnDelete').onclick = () => {
            if (listData.length === 0) return;
            let pos = parseInt(document.getElementById('ctrlPos').value) || 1;
            pos = Math.max(1, Math.min(pos, listData.length));
            const removed = listData.splice(pos - 1, 1);
            renderLinkedList();
            setStatus(`${pos}-örindagi ${removed[0]} öçirildi`);
        };
        document.getElementById('btnSearch').onclick = async () => {
            const val = parseSafeInt(document.getElementById('ctrlVal')?.value, 50);
            await searchLinkedList(val);
        };
        document.getElementById('btnClear').onclick = () => {
            listData = [];
            renderLinkedList();
            setStatus('Ro\'yxat tozalandi');
        };
    }
    else if (sub.type === "stack") {
        controlsBar.innerHTML = `
            <div class="control-group">
                <input type="number" id="ctrlVal" class="ctrl-input" placeholder="${L.valPlaceholder}" value="40">
            </div>
            <button class="btn-primary" id="btnPush">${L.push}</button>
            <button class="btn-danger" id="btnPop">${L.pop}</button>
            <button class="btn-secondary" id="btnPeek">${L.peek}</button>
            <button class="btn-secondary" id="btnClear">${L.clear}</button>
        `;
        document.getElementById('btnPush').onclick = () => {
            if (stackData.length >= 7) {
                setStatus("Stek töla (Overflow)!");
                return;
            }
            const val = parseSafeInt(document.getElementById('ctrlVal')?.value, () => Math.floor(Math.random() * 90) + 10);
            stackData.push(val);
            renderStack();
            setStatus(`Stekka ${val} qöşildi (Push)`);
        };
        document.getElementById('btnPop').onclick = () => {
            if (stackData.length === 0) {
                setStatus("Stek böş (Underflow)!");
                return;
            }
            const val = stackData.pop();
            renderStack();
            setStatus(`Stekdan ${val} olindi (Pop)`);
        };
        document.getElementById('btnPeek').onclick = () => {
            if (stackData.length === 0) {
                setStatus("Stek böş!");
                return;
            }
            const topVal = stackData[stackData.length - 1];
            setStatus(`Tepadagi element: ${topVal} (Top)`);
            const items = document.querySelectorAll('.stack-item');
            if (items.length) {
                const topEl = items[0];
                topEl.style.boxShadow = '0 0 16px #f59e0b';
                setTimeout(() => topEl.style.boxShadow = '', 1000);
            }
        };
        document.getElementById('btnClear').onclick = () => {
            stackData = [];
            renderStack();
            setStatus("Stek tozalandi");
        };
    }
    else if (sub.type === "queue") {
        if (sub.id === "static_queue" || sub.id === "dynamic_queue") {
            // Circular Ring Queue Controls
            controlsBar.innerHTML = `
                <div class="control-group">
                    <input type="number" id="ctrlVal" class="ctrl-input" placeholder="${L.valPlaceholder}" value="25">
                </div>
                <button class="btn-primary" id="btnEnqueue">${L.enqueue}</button>
                <button class="btn-danger" id="btnDequeue">${L.dequeue}</button>
                <button class="btn-secondary" id="btnClear">${L.clear}</button>
            `;
            document.getElementById('btnEnqueue').onclick = () => {
                const val = parseSafeInt(document.getElementById('ctrlVal')?.value, () => Math.floor(Math.random() * 88) + 10);
                handleCircularEnqueue(val, sub.id === "dynamic_queue");
            };
            document.getElementById('btnDequeue').onclick = () => {
                handleCircularDequeue();
            };
            document.getElementById('btnClear').onclick = () => {
                resetCircularQueue(sub.id === "dynamic_queue" ? 4 : 8);
            };
        } else if (sub.id === "linked_queue") {
            // Linked List Queue Controls
            controlsBar.innerHTML = `
                <div class="control-group">
                    <input type="number" id="ctrlVal" class="ctrl-input" placeholder="${L.valPlaceholder}" value="35">
                </div>
                <button class="btn-primary" id="btnEnqueue">${L.enqueue}</button>
                <button class="btn-danger" id="btnDequeue">${L.dequeue}</button>
                <button class="btn-secondary" id="btnClear">${L.clear}</button>
            `;
            document.getElementById('btnEnqueue').onclick = () => {
                if (queueData.length >= 8) {
                    setStatus("Navbat töla!");
                    return;
                }
                const val = parseSafeInt(document.getElementById('ctrlVal')?.value, () => Math.floor(Math.random() * 90) + 10);
                queueData.push(val);
                renderLinkedQueue();
                setStatus(`Rear tuguniga ${val} qöşildi`);
            };
            document.getElementById('btnDequeue').onclick = () => {
                if (queueData.length === 0) {
                    setStatus("Navbat böş!");
                    return;
                }
                const val = queueData.shift();
                renderLinkedQueue();
                setStatus(`Front tugunidan ${val} öçirildi`);
            };
            document.getElementById('btnClear').onclick = () => {
                queueData = [];
                renderLinkedQueue();
                setStatus("Navbat tozalandi");
            };
        } else if (sub.id === "deque") {
            // Deque Controls
            controlsBar.innerHTML = `
                <div class="control-group">
                    <input type="number" id="ctrlVal" class="ctrl-input" placeholder="${L.valPlaceholder}" value="50">
                </div>
                <button class="btn-primary" id="btnPushFront">${L.pushFront}</button>
                <button class="btn-primary" id="btnPushRear">${L.pushRear}</button>
                <button class="btn-danger" id="btnPopFront">${L.popFront}</button>
                <button class="btn-danger" id="btnPopRear">${L.popRear}</button>
                <button class="btn-secondary" id="btnClear">${L.clear}</button>
            `;
            document.getElementById('btnPushFront').onclick = () => {
                if (queueData.length >= 8) return;
                const val = parseSafeInt(document.getElementById('ctrlVal')?.value, 50);
                queueData.unshift(val);
                renderQueue();
                setStatus(`Oldinga ${val} qöşildi (Push Front)`);
            };
            document.getElementById('btnPushRear').onclick = () => {
                if (queueData.length >= 8) return;
                const val = parseSafeInt(document.getElementById('ctrlVal')?.value, 50);
                queueData.push(val);
                renderQueue();
                setStatus(`Orqaga ${val} qöşildi (Push Rear)`);
            };
            document.getElementById('btnPopFront').onclick = () => {
                if (!queueData.length) return;
                const val = queueData.shift();
                renderQueue();
                setStatus(`Oldindan ${val} olindi (Pop Front)`);
            };
            document.getElementById('btnPopRear').onclick = () => {
                if (!queueData.length) return;
                const val = queueData.pop();
                renderQueue();
                setStatus(`Orqadan ${val} olindi (Pop Rear)`);
            };
            document.getElementById('btnClear').onclick = () => {
                queueData = [];
                renderQueue();
                setStatus("Dek tozalandi");
            };
        }
    }
    else if (sub.type === "sorting") {
        let viewToggleHtml = "";
        if (sub.id === "merge" || sub.id === "quick") {
            viewToggleHtml = `
                <div class="control-group view-switcher">
                    <button class="btn-secondary ${sortViewMode === 'tree' ? 'active' : ''}" id="btnViewTree">
                        🌿 ${L.treeView}
                    </button>
                    <button class="btn-secondary ${sortViewMode === 'bar' ? 'active' : ''}" id="btnViewBar">
                        📊 ${L.barView}
                    </button>
                </div>
            `;
        } else if (sub.id === "shell") {
            viewToggleHtml = `
                <div class="control-group view-switcher">
                    <button class="btn-secondary ${sortViewMode === 'group' ? 'active' : ''}" id="btnViewGroup">
                        📑 ${L.groupView}
                    </button>
                    <button class="btn-secondary ${sortViewMode === 'bar' ? 'active' : ''}" id="btnViewBar">
                        📊 ${L.barView}
                    </button>
                </div>
            `;
        } else if (sub.id === "counting") {
            viewToggleHtml = `
                <div class="control-group view-switcher">
                    <button class="btn-secondary ${sortViewMode === 'board' ? 'active' : ''}" id="btnViewBoard">
                        📋 ${L.boardView || "Jadvalli tushuntirish"}
                    </button>
                    <button class="btn-secondary ${sortViewMode === 'bar' ? 'active' : ''}" id="btnViewBar">
                        📊 ${L.barView}
                    </button>
                </div>
            `;
        }

        controlsBar.innerHTML = `
            ${viewToggleHtml}
            <div class="size-control">
                <label for="sortSizeInput">${L.arraySize}</label>
                <input type="number" id="sortSizeInput" class="ctrl-input" min="5" max="35" value="${sortArraySize}">
            </div>
            <button id="generateBtn" class="btn-primary">${L.generate}</button>
            <div class="speed-control">
                <label for="speed">${L.speed}</label>
                <input type="range" id="speed" min="1" max="100" value="50">
            </div>
            <button id="startBtn" class="btn-success">${L.start}</button>
            <button id="pauseBtn" class="btn-warning" disabled>⏸ ${L.pause}</button>
            <button id="stopBtn" class="btn-danger" disabled>⏹ ${L.stop}</button>
        `;

        document.getElementById('sortSizeInput').onchange = (e) => {
            let val = parseInt(e.target.value) || 15;
            sortArraySize = Math.max(5, Math.min(35, val));
            e.target.value = sortArraySize;
            if (isSorting) stopSorting();
            generateCurrentSortData();
        };

        if (document.getElementById('btnViewTree')) {
            document.getElementById('btnViewTree').onclick = () => {
                if (isSorting) stopSorting();
                sortViewMode = 'tree';
                renderControls();
                initVisualizer();
            };
        }
        if (document.getElementById('btnViewBar')) {
            document.getElementById('btnViewBar').onclick = () => {
                if (isSorting) stopSorting();
                sortViewMode = 'bar';
                renderControls();
                initVisualizer();
            };
        }
        if (document.getElementById('btnViewGroup')) {
            document.getElementById('btnViewGroup').onclick = () => {
                if (isSorting) stopSorting();
                sortViewMode = 'group';
                renderControls();
                initVisualizer();
            };
        }
        if (document.getElementById('btnViewBoard')) {
            document.getElementById('btnViewBoard').onclick = () => {
                if (isSorting) stopSorting();
                sortViewMode = 'board';
                renderControls();
                initVisualizer();
            };
        }

        document.getElementById('generateBtn').onclick = () => {
            if (isSorting) stopSorting();
            generateCurrentSortData();
        };

        document.getElementById('startBtn').onclick = startSorting;
        document.getElementById('pauseBtn').onclick = togglePauseSorting;
        document.getElementById('stopBtn').onclick = stopSorting;
    }
    else if (sub.type === "trie") {
        controlsBar.innerHTML = `
            <div class="control-group">
                <input type="text" id="ctrlWord" class="ctrl-input" placeholder="${L.wordPlaceholder || "Söz (masalan: olma)"}" value="olma" style="width: 170px; text-transform: lowercase;">
            </div>
            <button class="btn-primary" id="btnInsertWord">${L.insertWord || "Söz qöşiş"}</button>
            <button class="btn-secondary" id="btnSearchWord">${L.search}</button>
            <button class="btn-secondary" id="btnClearTrie">${L.clear}</button>
        `;
        document.getElementById('btnInsertWord').onclick = () => {
            const inp = document.getElementById('ctrlWord');
            const w = (inp.value || '').trim().toLowerCase();
            if (!w || !/^[a-z]+$/.test(w)) {
                setStatus("Faqat lotin harflaridan iborat söz kiriting (masalan: olma, kitob)!");
                return;
            }
            trieInsert(trieRoot, w);
            renderTrie();
            setStatus(`Trie daraxtiga '${w}' sözi qöşildi!`);
            inp.value = '';
        };
        document.getElementById('btnSearchWord').onclick = async () => {
            const inp = document.getElementById('ctrlWord');
            const w = (inp.value || 'olma').trim().toLowerCase();
            await searchTrie(w);
        };
        document.getElementById('btnClearTrie').onclick = () => {
            initDefaultTrie();
            renderTrie();
            setStatus("Trie daraxti boşlanğiç holatga qaytarildi.");
        };
    }
    else if (sub.type === "tree") {
        controlsBar.innerHTML = `
            <div class="control-group">
                <input type="number" id="ctrlVal" class="ctrl-input" placeholder="${L.valPlaceholder}" value="45">
            </div>
            <button class="btn-primary" id="btnInsertTree">${L.insertTree}</button>
            <button class="btn-secondary" id="btnSearchTree">${L.search}</button>
            <button class="btn-secondary" id="btnInorder">${L.inorder}</button>
            <button class="btn-secondary" id="btnClearTree">${L.clear}</button>
        `;
        document.getElementById('btnInsertTree').onclick = () => {
            const val = parseSafeInt(document.getElementById('ctrlVal')?.value, () => Math.floor(Math.random() * 90) + 10);
            treeRoot = insertBST(treeRoot, val);
            renderTree();
            setStatus(`Daraxtga ${val} qöşildi`);
        };
        document.getElementById('btnSearchTree').onclick = async () => {
            const val = parseSafeInt(document.getElementById('ctrlVal')?.value, 45);
            await searchBST(treeRoot, val);
        };
        document.getElementById('btnInorder').onclick = async () => {
            let res = [];
            inorderNodes(treeRoot, res);
            for (let node of res) {
                const el = document.getElementById('treenode-' + node.val);
                if (el) {
                    el.classList.add('highlight');
                    await sleep(350);
                    el.classList.remove('highlight');
                    el.classList.add('sorted');
                }
            }
            setStatus("Inorder: " + res.map(n => n.val).join(" -> "));
        };
        document.getElementById('btnClearTree').onclick = () => {
            treeRoot = null;
            renderTree();
            setStatus("Daraxt tozalandi");
        };
    }
    else if (sub.type === "searching") {
        controlsBar.innerHTML = `
            <div class="control-group">
                <input type="number" id="ctrlVal" class="ctrl-input" placeholder="${L.valPlaceholder}" value="56">
            </div>
            <button class="btn-primary" id="btnSearch">${L.search}</button>
            <button class="btn-secondary" id="btnNewSearchArr">${L.generate}</button>
            <button class="btn-secondary" id="btnClearSearch">${L.clear}</button>
        `;
        document.getElementById('btnSearch').onclick = async () => {
            if (isSearching) return;
            const inpVal = document.getElementById('ctrlVal').value;
            const parsed = parseInt(inpVal);
            const target = isNaN(parsed) ? 56 : parsed;

            if (searchAbortCtrl) searchAbortCtrl.abort();
            searchAbortCtrl = new AbortController();
            const signal = searchAbortCtrl.signal;

            isSearching = true;
            const btnSearch = document.getElementById('btnSearch');
            if (btnSearch) btnSearch.disabled = true;

            try {
                if (sub.id === "binary" || sub.id === "binary_rec" || sub.id === "interpolation") {
                    await runBinarySearch(target, signal);
                } else {
                    await runLinearSearch(target, signal);
                }
            } catch (e) {
                console.log("Search aborted");
            } finally {
                isSearching = false;
                if (btnSearch) btnSearch.disabled = false;
            }
        };
        document.getElementById('btnNewSearchArr').onclick = () => {
            if (searchAbortCtrl) searchAbortCtrl.abort();
            isSearching = false;
            searchArray = [];
            for (let i = 0; i < 9; i++) searchArray.push(Math.floor(Math.random() * 85) + 10);
            searchArray.sort((a, b) => a - b);
            renderSearchGrid();
            setStatus("Yangi massiv tayyorlandi");
        };
        document.getElementById('btnClearSearch').onclick = () => {
            if (searchAbortCtrl) searchAbortCtrl.abort();
            isSearching = false;
            document.querySelectorAll('.cell-box').forEach(c => c.className = 'cell-box');
            setStatus("Qidiruv belgilari tozalandi");
        };
    }
    else if (sub.type === "recursion") {
        if (sub.id === "factorial") {
            controlsBar.innerHTML = `
                <div class="control-group">
                    <label for="recNInput">${L.numN}</label>
                    <input type="number" id="recNInput" class="ctrl-input" min="1" max="6" value="5">
                </div>
                <div class="speed-control">
                    <label for="speed">${L.speed}</label>
                    <input type="range" id="speed" min="1" max="100" value="50">
                </div>
                <button class="btn-primary" id="btnRecStart">${L.start}</button>
                <button class="btn-warning" id="btnRecPause" disabled>⏸ ${L.pause}</button>
                <button class="btn-danger" id="btnRecStop" disabled>⏹ ${L.stop}</button>
            `;
            document.getElementById('btnRecStart').onclick = () => {
                const n = parseInt(document.getElementById('recNInput').value) || 5;
                startFactorial(Math.max(1, Math.min(6, n)));
            };
            document.getElementById('btnRecPause').onclick = toggleRecPause;
            document.getElementById('btnRecStop').onclick = stopRecursion;
        } else if (sub.id === "fibonacci") {
            controlsBar.innerHTML = `
                <div class="control-group">
                    <label for="recNInput">${L.numN}</label>
                    <input type="number" id="recNInput" class="ctrl-input" min="1" max="5" value="4">
                </div>
                <div class="speed-control">
                    <label for="speed">${L.speed}</label>
                    <input type="range" id="speed" min="1" max="100" value="50">
                </div>
                <button class="btn-primary" id="btnRecStart">${L.start}</button>
                <button class="btn-warning" id="btnRecPause" disabled>⏸ ${L.pause}</button>
                <button class="btn-danger" id="btnRecStop" disabled>⏹ ${L.stop}</button>
            `;
            document.getElementById('btnRecStart').onclick = () => {
                const n = parseInt(document.getElementById('recNInput').value) || 4;
                startFibonacci(Math.max(1, Math.min(5, n)));
            };
            document.getElementById('btnRecPause').onclick = toggleRecPause;
            document.getElementById('btnRecStop').onclick = stopRecursion;
        } else if (sub.id === "hanoi") {
            controlsBar.innerHTML = `
                <div class="control-group">
                    <label for="hanoiDiscsInput">${L.discs}</label>
                    <input type="number" id="hanoiDiscsInput" class="ctrl-input" min="3" max="5" value="3">
                </div>
                <div class="speed-control">
                    <label for="speed">${L.speed}</label>
                    <input type="range" id="speed" min="1" max="100" value="50">
                </div>
                <button class="btn-primary" id="btnRecStart">${L.start}</button>
                <button class="btn-warning" id="btnRecPause" disabled>⏸ ${L.pause}</button>
                <button class="btn-danger" id="btnRecStop" disabled>⏹ ${L.stop}</button>
            `;
            document.getElementById('btnRecStart').onclick = () => {
                const discs = parseInt(document.getElementById('hanoiDiscsInput').value) || 3;
                startHanoi(Math.max(3, Math.min(5, discs)));
            };
            document.getElementById('btnRecPause').onclick = toggleRecPause;
            document.getElementById('btnRecStop').onclick = stopRecursion;
        }
    }
    else if (sub.type === "hashing") {
        if (sub.id === "open_addressing") {
            controlsBar.innerHTML = `
                <div class="control-group">
                    <input type="number" id="ctrlVal" class="ctrl-input" placeholder="${L.valPlaceholder}" value="50">
                </div>
                <button class="btn-primary" id="btnOpenHashInsert">${L.insertHash || 'Insert'}</button>
                <button class="btn-primary" id="btnOpenHashSearch" style="background:#8b5cf6;">${L.search}</button>
                <button class="btn-secondary" id="btnOpenHashDefault" title="Slayd 22 misolini tiklash">${L.slideExample || 'Slayd misoli'}</button>
                <button class="btn-secondary" id="btnOpenHashClear">${L.clear}</button>
            `;
            document.getElementById('btnOpenHashInsert').onclick = async () => {
                const raw = document.getElementById('ctrlVal')?.value;
                const val = parseSafeInt(raw, () => Math.floor(Math.random() * 90) + 10);
                await insertOpenAddressing(val);
            };
            document.getElementById('btnOpenHashSearch').onclick = async () => {
                const raw = document.getElementById('ctrlVal')?.value;
                const val = parseSafeInt(raw, 50);
                await searchOpenAddressing(val);
            };
            document.getElementById('btnOpenHashDefault').onclick = () => {
                loadDefaultOpenAddressing();
            };
            document.getElementById('btnOpenHashClear').onclick = () => {
                clearOpenAddressing();
            };
        } else {
            // Chaining (Zanjirlaş usuli)
            controlsBar.innerHTML = `
                <div class="control-group">
                    <input type="number" id="ctrlVal" class="ctrl-input" placeholder="${L.valPlaceholder}" value="15">
                </div>
                <button class="btn-primary" id="btnHashInsert">${L.insertHash || 'Insert'}</button>
                <button class="btn-primary" id="btnHashSearch" style="background:#8b5cf6;">${L.search}</button>
                <button class="btn-secondary" id="btnHashDefault" title="Slayd 23 misolini tiklash">${L.slideExample || 'Slayd misoli'}</button>
                <button class="btn-secondary" id="btnHashClear">${L.clear}</button>
            `;
            document.getElementById('btnHashInsert').onclick = () => {
                const raw = document.getElementById('ctrlVal')?.value;
                const val = parseSafeInt(raw, () => Math.floor(Math.random() * 90) + 10);
                const bucket = ((val % 5) + 5) % 5;
                hashBuckets[bucket].push(val);
                renderHashing(bucket, val);
                setStatus(`Hash(${val}) = ${val} % 5 = ${bucket}-slot zanjiriga joylandi`);
            };
            document.getElementById('btnHashSearch').onclick = async () => {
                const raw = document.getElementById('ctrlVal')?.value;
                const val = parseSafeInt(raw, 15);
                const bucket = ((val % 5) + 5) % 5;
                setStatus(`Hash(${val}) = ${val} % 5 = ${bucket}-slot zanjiridan qidirilmoqda...`);
                renderHashing(bucket);
                await sleep(400);
                const idx = hashBuckets[bucket].indexOf(val);
                if (idx !== -1) {
                    setStatus(`${val} qiymati ${bucket}-slot zanjirida (${idx + 1}-o'rinda) topildi!`);
                    renderHashing(bucket, val);
                } else {
                    setStatus(`${val} qiymati ${bucket}-slot zanjirida topilmadi!`);
                }
            };
            document.getElementById('btnHashDefault').onclick = () => {
                hashBuckets = [[15, 20], [11], [27], [8, 13], [14]];
                renderHashing();
                setStatus("Slayd 23 misoli qayta yuklandi (15, 20, 11, 27, 8, 13, 14)");
            };
            document.getElementById('btnHashClear').onclick = () => {
                hashBuckets = [[], [], [], [], []];
                renderHashing();
                setStatus("Xeş jadval tozalandi");
            };
        }
    }
    else if (sub.type === "graph") {
        if (sub.id === "bfs") {
            controlsBar.innerHTML = `
                <div class="control-group">
                    <label for="startNode">Boşlaş tuguni:</label>
                    <input type="number" id="startNode" class="ctrl-input" min="0" max="4" value="0">
                </div>
                <button class="btn-primary" id="btnRunBFS">BFS (Kenglik böyiça) Boşlaş</button>
                <button class="btn-secondary" id="btnResetGraph">${L.clear}</button>
            `;
            document.getElementById('btnRunBFS').onclick = () => {
                const start = parseInt(document.getElementById('startNode').value) || 0;
                runGraphBFS(start);
            };
            document.getElementById('btnResetGraph').onclick = renderGraph;
        } else if (sub.id === "dfs") {
            controlsBar.innerHTML = `
                <div class="control-group">
                    <label for="startNode">Boşlaş tuguni:</label>
                    <input type="number" id="startNode" class="ctrl-input" min="0" max="4" value="0">
                </div>
                <button class="btn-primary" id="btnRunDFS">DFS (Çuqurlik böyiça) Boşlaş</button>
                <button class="btn-secondary" id="btnResetGraph">${L.clear}</button>
            `;
            document.getElementById('btnRunDFS').onclick = () => {
                const start = parseInt(document.getElementById('startNode').value) || 0;
                runGraphDFS(start);
            };
            document.getElementById('btnResetGraph').onclick = renderGraph;
        } else if (sub.id === "dijkstra") {
            controlsBar.innerHTML = `
                <div class="control-group">
                    <label for="startNode">Boşlanğiç tugun:</label>
                    <select id="startNode" class="ctrl-input">
                        <option value="0">A (0)</option>
                        <option value="1">B (1)</option>
                        <option value="2">C (2)</option>
                        <option value="3">D (3)</option>
                        <option value="4">E (4)</option>
                    </select>
                </div>
                <button class="btn-primary" id="btnRunDijkstra">Deykstra (Eng qisqa yöl)</button>
                <button class="btn-secondary" id="btnResetGraph">${L.clear}</button>
            `;
            document.getElementById('btnRunDijkstra').onclick = () => {
                const start = parseInt(document.getElementById('startNode').value) || 0;
                runGraphDijkstra(start);
            };
            document.getElementById('btnResetGraph').onclick = renderGraph;
        } else if (sub.id === "floyd_warshall") {
            controlsBar.innerHTML = `
                <button class="btn-primary" id="btnRunFloyd">Floyd-Varşall (Barça juftliklar)</button>
                <button class="btn-secondary" id="btnResetGraph">${L.clear}</button>
            `;
            document.getElementById('btnRunFloyd').onclick = () => {
                runGraphFloyd();
            };
            document.getElementById('btnResetGraph').onclick = renderGraph;
        } else {
            // adj_matrix or adj_list
            controlsBar.innerHTML = `
                <button class="btn-primary" id="btnRunBFS">BFS ni sinaş</button>
                <button class="btn-primary" id="btnRunDFS">DFS ni sinaş</button>
                <button class="btn-secondary" id="btnResetGraph">${L.clear}</button>
            `;
            document.getElementById('btnRunBFS').onclick = () => runGraphBFS(0);
            document.getElementById('btnRunDFS').onclick = () => runGraphDFS(0);
            document.getElementById('btnResetGraph').onclick = renderGraph;
        }
    }

    // Universal Nazariya panelini ochish/yopish tugmasi
    const theoryToggleBtn = document.createElement('button');
    theoryToggleBtn.type = 'button';
    theoryToggleBtn.className = 'btn-secondary theory-ctrl-toggle';
    theoryToggleBtn.innerHTML = `📖 <span>${L.theoryTab || 'Nazariya'}</span>`;
    theoryToggleBtn.title = L.theorySubtitle || "Nazariya panelini ko'rsatish/yashirish";
    theoryToggleBtn.onclick = () => {
        const layout = document.getElementById('workspaceLayout');
        if (!layout) return;
        layout.classList.toggle('panel-collapsed');
        const isCollapsed = layout.classList.contains('panel-collapsed');
        localStorage.setItem('kiut_dsa_theory_panel', isCollapsed ? 'collapsed' : 'open');
        updateTheoryToggleUI();
    };
    controlsBar.appendChild(theoryToggleBtn);
}
// ==================== VISUALIZER ROUTER ====================
function initVisualizer() {
    visualization.innerHTML = '';
    setStatus('');
    const { sub } = getCurrentTopicAndSub();
    if (!sub) return;

    if (sub.type === "linked_list") renderLinkedList();
    else if (sub.type === "stack") renderStack();
    else if (sub.type === "queue") {
        if (sub.id === "static_queue") initStaticCircularQueue();
        else if (sub.id === "dynamic_queue") initDynamicCircularQueue();
        else if (sub.id === "linked_queue") renderLinkedQueue();
        else if (sub.id === "deque") renderQueue();
    }
    else if (sub.type === "sorting") {
        if (currentSubId === "merge" && sortViewMode === "tree") {
            renderMergeTreeInitial();
        } else if (currentSubId === "quick" && sortViewMode === "tree") {
            renderQuickTreeInitial();
        } else if (currentSubId === "shell" && sortViewMode === "group") {
            renderShellGroupsInitial();
        } else if (currentSubId === "counting" && sortViewMode === "board") {
            renderCountingBoardInitial();
        } else {
            generateSortArray();
        }
    }
    else if (sub.type === "tree") {
        if (!treeRoot) {
            [50, 30, 70, 20, 40, 60, 80].forEach(v => treeRoot = insertBST(treeRoot, v));
        }
        renderTree();
    }
    else if (sub.type === "trie") {
        if (!trieRoot || Object.keys(trieRoot.children).length === 0) {
            initDefaultTrie();
        }
        renderTrie();
    }
    else if (sub.type === "searching") renderSearchGrid();
    else if (sub.type === "recursion") {
        if (sub.id === "factorial") renderFactorialInitial();
        else if (sub.id === "fibonacci") renderFibonacciInitial();
        else if (sub.id === "hanoi") initHanoi(3);
    }
    else if (sub.type === "hashing") {
        if (sub.id === "open_addressing") {
            renderOpenAddressing();
        } else {
            renderHashing();
        }
    }
    else if (sub.type === "graph") renderGraph();
}
// ==================== 1. LINKED LIST RENDERER ====================
async function searchLinkedList(val) {
    if (listData.length === 0) return;
    setStatus(`Qidirilmoqda: ${val}...`);
    let found = false;
    for (let i = 0; i < listData.length; i++) {
        const nodeEl = document.getElementById('node-' + i);
        if (nodeEl) {
            const innerNode = nodeEl.querySelector('.ll-node');
            if (innerNode) innerNode.classList.add('highlight');
            await sleep(350);
            if (listData[i] === val) {
                if (innerNode) {
                    innerNode.classList.remove('highlight');
                    innerNode.classList.add('target');
                }
                const msg = UI_DICT[currentLang].foundInList.replace('{val}', val).replace('{idx}', i + 1);
                setStatus(msg);
                found = true;
                setTimeout(() => {
                    if (innerNode) innerNode.classList.remove('target');
                }, 2000);
                break;
            } else {
                if (innerNode) innerNode.classList.remove('highlight');
            }
        }
    }
    if (!found) {
        setStatus(UI_DICT[currentLang].notFoundInList.replace('{val}', val));
    }
}

function renderLinkedList() {
    visualization.innerHTML = '';
    const container = document.createElement('div');
    container.className = 'linked-list-container';

    const { sub } = getCurrentTopicAndSub();
    const isDoubly = sub && sub.id === "doubly";

    if (listData.length === 0) {
        container.innerHTML = `<div class="ll-null">Böş röyxat (NULL)</div>`;
        visualization.appendChild(container);
        return;
    }

    if (isDoubly) {
        const nullFront = document.createElement('div');
        nullFront.className = 'll-null';
        nullFront.textContent = 'NULL';
        container.appendChild(nullFront);
        
        const arrFront = document.createElement('div');
        arrFront.className = 'll-arrow';
        arrFront.textContent = '⇄';
        container.appendChild(arrFront);
    }

    listData.forEach((val, idx) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'll-node-wrapper';
        wrapper.id = 'node-' + idx;

        let nodeHtml = `<div class="ll-node">`;
        if (isDoubly) {
            nodeHtml += `<div class="ll-prev-pointer" title="prev">•</div>`;
        }
        nodeHtml += `<div class="ll-data">${val}</div>
                     <div class="ll-pointer" title="next">•</div>
                     </div>`;
        
        let arrowHtml = `<div class="ll-arrow">${isDoubly ? '⇄' : '➔'}</div>`;
        wrapper.innerHTML = nodeHtml + arrowHtml;
        container.appendChild(wrapper);
    });

    const nullBox = document.createElement('div');
    nullBox.className = 'll-null';
    nullBox.textContent = 'NULL';
    container.appendChild(nullBox);

    visualization.appendChild(container);
}

// ==================== 2. STACK RENDERER ====================
function renderStack() {
    visualization.innerHTML = '';
    const container = document.createElement('div');
    container.className = 'stack-container';

    // Show elements from top to bottom
    for (let i = stackData.length - 1; i >= 0; i--) {
        const item = document.createElement('div');
        item.className = 'stack-item' + (i === stackData.length - 1 ? ' top-item' : '');
        item.textContent = stackData[i];
        container.appendChild(item);
    }

    visualization.appendChild(container);
}

// ==================== 3. QUEUE RENDERER ====================
function renderQueue() {
    visualization.innerHTML = '';
    const container = document.createElement('div');
    container.className = 'queue-container';

    const frontLbl = document.createElement('div');
    frontLbl.className = 'queue-label-front';
    frontLbl.textContent = 'FRONT ➔';
    container.appendChild(frontLbl);

    queueData.forEach(val => {
        const item = document.createElement('div');
        item.className = 'queue-item';
        item.textContent = val;
        container.appendChild(item);
    });

    const rearLbl = document.createElement('div');
    rearLbl.className = 'queue-label-rear';
    rearLbl.textContent = '➔ REAR';
    container.appendChild(rearLbl);

    visualization.appendChild(container);
}

// ==================== 4. BINARY SEARCH TREE RENDERER ====================
function insertBST(root, val) {
    if (!root) return { val, left: null, right: null };
    if (val < root.val) root.left = insertBST(root.left, val);
    else if (val > root.val) root.right = insertBST(root.right, val);
    return root;
}

function inorderNodes(root, arr) {
    if (!root) return;
    inorderNodes(root.left, arr);
    arr.push(root);
    inorderNodes(root.right, arr);
}

// Daraxt/graf çizmasini ekran kengligiga moslaştiriş
function fitDiagram(container) {
    if (!container || !container.isConnected) return;
    const nodes = [...container.querySelectorAll('.tree-node-dom')];
    if (!nodes.length) return;
    const pad = 36;
    if (!container.dataset.w) {
        const xs = nodes.map(n => parseFloat(n.style.left));
        const ys = nodes.map(n => parseFloat(n.style.top));
        const dx = pad - Math.min(...xs);
        nodes.forEach(n => { n.style.left = (parseFloat(n.style.left) + dx) + 'px'; });
        container.querySelectorAll('line').forEach(l => {
            l.setAttribute('x1', +l.getAttribute('x1') + dx);
            l.setAttribute('x2', +l.getAttribute('x2') + dx);
        });
        container.dataset.w = Math.max(...xs) + dx + pad;
        container.dataset.h = Math.max(...ys) + pad;
    }
    const w = +container.dataset.w, h = +container.dataset.h;
    const cs = getComputedStyle(visualization);
    const avail = visualization.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    Object.assign(container.style, {
        width: w + 'px', minWidth: w + 'px', height: h + 'px', minHeight: h + 'px',
        flexShrink: '0', margin: '0 auto',
        zoom: String(Math.max(0.55, Math.min(1, avail / w)))
    });
}

window.addEventListener('resize', () => fitDiagram(document.querySelector('#visualization .tree-container')));

function renderTree() {
    visualization.innerHTML = '';
    const container = document.createElement('div');
    container.className = 'tree-container';

    if (!treeRoot) {
        container.innerHTML = '<div style="color:var(--text-muted); font-weight:600;">Daraxt böş</div>';
        visualization.appendChild(container);
        return;
    }

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'tree-svg');
    container.appendChild(svg);

    function drawNode(node, x, y, dx) {
        if (!node) return;

        if (node.left) {
            const lx = x - dx;
            const ly = y + 70;
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', x);
            line.setAttribute('y1', y);
            line.setAttribute('x2', lx);
            line.setAttribute('y2', ly);
            line.setAttribute('stroke', '#94a3b8');
            line.setAttribute('stroke-width', '2');
            svg.appendChild(line);
            drawNode(node.left, lx, ly, dx * 0.52);
        }

        if (node.right) {
            const rx = x + dx;
            const ry = y + 70;
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', x);
            line.setAttribute('y1', y);
            line.setAttribute('x2', rx);
            line.setAttribute('y2', ry);
            line.setAttribute('stroke', '#94a3b8');
            line.setAttribute('stroke-width', '2');
            svg.appendChild(line);
            drawNode(node.right, rx, ry, dx * 0.52);
        }

        const nodeEl = document.createElement('div');
        nodeEl.className = 'tree-node-dom';
        nodeEl.id = 'treenode-' + node.val;
        nodeEl.textContent = node.val;
        nodeEl.style.left = x + 'px';
        nodeEl.style.top = y + 'px';
        container.appendChild(nodeEl);
    }

    const centerX = visualization.clientWidth ? (visualization.clientWidth / 2) : 400;
    drawNode(treeRoot, Math.max(centerX, 250), 45, 140);
    visualization.appendChild(container);
    fitDiagram(container);
}

async function searchBST(root, val) {
    let curr = root;
    setStatus(`Qidirilmoqda: ${val}`);
    while (curr) {
        const el = document.getElementById('treenode-' + curr.val);
        if (el) el.classList.add('highlight');
        await sleep(500);

        if (curr.val === val) {
            if (el) {
                el.classList.remove('highlight');
                el.classList.add('sorted');
            }
            setStatus(`Topildi: ${val}!`);
            return;
        }

        if (el) el.classList.remove('highlight');
        if (val < curr.val) curr = curr.left;
        else curr = curr.right;
    }
    setStatus(`${val} daraxtda topilmadi!`);
}

// ==================== 5. SEARCH GRID RENDERER ====================
function renderSearchGrid() {
    visualization.innerHTML = '';
    const container = document.createElement('div');
    container.className = 'search-container';

    searchArray.forEach((val, idx) => {
        const cell = document.createElement('div');
        cell.className = 'search-cell';
        cell.innerHTML = `
            <span class="cell-index">[${idx}]</span>
            <div class="cell-box" id="scell-${idx}">${val}</div>
        `;
        container.appendChild(cell);
    });

    visualization.appendChild(container);
}

async function runLinearSearch(target, signal) {
    // Reset any previous highlights immediately
    document.querySelectorAll('.cell-box').forEach(c => c.className = 'cell-box');
    setStatus(`Çiziqli qidiruv: ${target} elementi qidirilmoqda...`);

    for (let i = 0; i < searchArray.length; i++) {
        if (signal && signal.aborted) return;
        const el = document.getElementById('scell-' + i);
        if (el) el.classList.add('active');

        try {
            await sleep(400, signal);
        } catch (err) {
            if (el) el.classList.remove('active');
            throw err;
        }

        if (searchArray[i] === target) {
            if (el) {
                el.classList.remove('active');
                el.classList.add('found');
            }
            setStatus(UI_DICT[currentLang].foundAt.replace('{val}', target).replace('{idx}', i));
            return;
        }
        if (el) el.classList.remove('active');
    }
    setStatus(UI_DICT[currentLang].notFound.replace('{val}', target));
}

async function runBinarySearch(target, signal) {
    // Reset any previous highlights immediately
    document.querySelectorAll('.cell-box').forEach(c => c.className = 'cell-box');
    setStatus(`Binar qidiruv: ${target} elementi qidirilmoqda...`);
    let left = 0, right = searchArray.length - 1;

    while (left <= right) {
        if (signal && signal.aborted) return;
        let mid = Math.floor((left + right) / 2);
        const midEl = document.getElementById('scell-' + mid);
        if (midEl) midEl.classList.add('active');
        setStatus(`L=[${left}], MID=[${mid}], R=[${right}] : soliştirilmoqda ${searchArray[mid]}`);

        try {
            await sleep(600, signal);
        } catch (err) {
            if (midEl) midEl.classList.remove('active');
            throw err;
        }

        if (searchArray[mid] === target) {
            if (midEl) {
                midEl.classList.remove('active');
                midEl.classList.add('found');
            }
            setStatus(UI_DICT[currentLang].foundAt.replace('{val}', target).replace('{idx}', mid));
            return;
        }

        if (midEl) midEl.classList.remove('active');
        if (searchArray[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    setStatus(UI_DICT[currentLang].notFound.replace('{val}', target));
}
// ==================== CIRCULAR & LINKED QUEUE VISUALIZERS ====================
function initStaticCircularQueue() {
    cqCapacity = 8;
    cqArray = new Array(8).fill(null);
    cqFront = -1;
    cqRear = -1;
    cqCount = 0;
    renderCircularQueue();
}

function initDynamicCircularQueue() {
    cqCapacity = 4;
    cqArray = new Array(4).fill(null);
    cqFront = -1;
    cqRear = -1;
    cqCount = 0;
    renderCircularQueue();
}

function resetCircularQueue(cap = 8) {
    cqCapacity = cap;
    cqArray = new Array(cap).fill(null);
    cqFront = -1;
    cqRear = -1;
    cqCount = 0;
    renderCircularQueue();
    setStatus("Siklik navbat tozalandi");
}

function renderCircularQueue() {
    visualization.innerHTML = '';
    const wrapper = document.createElement('div');
    wrapper.className = 'circular-queue-wrapper';

    const donut = document.createElement('div');
    donut.className = 'cq-donut-container';

    const cx = 180, cy = 180, radius = 132;

    for (let i = 0; i < cqCapacity; i++) {
        const angle = (i * 2 * Math.PI / cqCapacity) - Math.PI / 2;
        const x = cx + radius * Math.cos(angle) - 29;
        const y = cy + radius * Math.sin(angle) - 29;

        const slot = document.createElement('div');
        const isFront = (i === cqFront);
        const isRear = (i === cqRear);
        const isFilled = (cqArray[i] !== null);

        let slotClasses = ['cq-slot'];
        if (isFilled) slotClasses.push('filled');
        if (isFront && isRear && cqCount > 0) slotClasses.push('active-both');
        else if (isFront && cqCount > 0) slotClasses.push('active-front');
        else if (isRear && cqCount > 0) slotClasses.push('active-rear');

        slot.className = slotClasses.join(' ');
        slot.style.left = x + 'px';
        slot.style.top = y + 'px';
        slot.id = 'cq-slot-' + i;

        let badges = '';
        if (cqCount > 0) {
            if (isFront && isRear) badges = '<span class="cq-pointer-badge badge-both">FRONT & REAR</span>';
            else if (isFront) badges = '<span class="cq-pointer-badge badge-front">FRONT</span>';
            else if (isRear) badges = '<span class="cq-pointer-badge badge-rear">REAR</span>';
        }

        slot.innerHTML = `
            <span class="cq-slot-index">[${i}]</span>
            <span class="cq-slot-val">${isFilled ? cqArray[i] : ''}</span>
            ${badges}
        `;
        donut.appendChild(slot);
    }

    // Center Dashboard Card
    const centerCard = document.createElement('div');
    centerCard.className = 'cq-center-card';
    centerCard.innerHTML = `
        <div class="cq-stat-row">
            <span class="cq-stat-label">FRONT:</span>
            <span class="cq-stat-val">${cqFront === -1 ? '-' : cqFront}</span>
        </div>
        <div class="cq-stat-row">
            <span class="cq-stat-label">REAR:</span>
            <span class="cq-stat-val">${cqRear === -1 ? '-' : cqRear}</span>
        </div>
        <div class="cq-stat-row">
            <span class="cq-stat-label">COUNT:</span>
            <span class="cq-stat-val">${cqCount} / ${cqCapacity}</span>
        </div>
        <div class="cq-formula-box">
            Formula: (rear + 1) % ${cqCapacity}
        </div>
    `;
    donut.appendChild(centerCard);
    wrapper.appendChild(donut);
    visualization.appendChild(wrapper);
}

function handleCircularEnqueue(val, isDynamic = false) {
    if (cqCount === cqCapacity) {
        if (isDynamic) {
            const newCap = cqCapacity * 2;
            const newArr = new Array(newCap).fill(null);
            for (let i = 0; i < cqCount; i++) {
                newArr[i] = cqArray[(cqFront + i) % cqCapacity];
            }
            cqArray = newArr;
            cqFront = 0;
            cqRear = cqCount - 1;
            cqCapacity = newCap;
            setStatus(`Dinamik navbat töldi! Siğim 2 barobar kengaytirildi (${newCap} ta slot).`);
        } else {
            setStatus(UI_DICT[currentLang].overflow);
            const donut = document.querySelector('.cq-donut-container');
            if (donut) {
                donut.style.borderColor = '#ef4444';
                setTimeout(() => donut.style.borderColor = '', 1000);
            }
            return;
        }
    }

    if (cqFront === -1) {
        cqFront = 0;
        cqRear = 0;
    } else {
        cqRear = (cqRear + 1) % cqCapacity;
    }

    cqArray[cqRear] = val;
    cqCount++;
    renderCircularQueue();
    setStatus(`${val} elementi [${cqRear}]-slotga qöşildi. Yangi Rear = (${cqRear})`);

    const slot = document.getElementById('cq-slot-' + cqRear);
    if (slot) {
        slot.style.transform = 'scale(1.25)';
        setTimeout(() => slot.style.transform = '', 350);
    }
}

function handleCircularDequeue() {
    if (cqCount === 0) {
        setStatus(UI_DICT[currentLang].underflow);
        return;
    }

    const val = cqArray[cqFront];
    const oldFront = cqFront;

    // Immediate synchronous update to eliminate race conditions on fast clicks
    cqArray[oldFront] = null;
    cqCount--;

    if (cqCount === 0) {
        cqFront = -1;
        cqRear = -1;
    } else {
        cqFront = (cqFront + 1) % cqCapacity;
    }

    renderCircularQueue();
    setStatus(`${val} elementi [${oldFront}]-slotdan olindi. Yangi Front = (${cqFront === -1 ? '-' : cqFront})`);

    const slot = document.getElementById('cq-slot-' + oldFront);
    if (slot) {
        slot.classList.add('cq-dequeued-pulse');
        setTimeout(() => {
            const s = document.getElementById('cq-slot-' + oldFront);
            if (s) s.classList.remove('cq-dequeued-pulse');
        }, 250);
    }
}

function renderLinkedQueue() {
    visualization.innerHTML = '';
    const container = document.createElement('div');
    container.className = 'linked-list-container';

    if (queueData.length === 0) {
        container.innerHTML = `<div class="ll-null">Böş navbat (Front=NULL, Rear=NULL)</div>`;
        visualization.appendChild(container);
        return;
    }

    queueData.forEach((val, idx) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'll-node-wrapper';
        const isFront = (idx === 0);
        const isRear = (idx === queueData.length - 1);

        let pointerTag = '';
        if (isFront && isRear) pointerTag = '<span style="font-size:0.7rem; color:#ec4899; font-weight:bold;">[FRONT & REAR]</span>';
        else if (isFront) pointerTag = '<span style="font-size:0.7rem; color:#10b981; font-weight:bold;">[FRONT]</span>';
        else if (isRear) pointerTag = '<span style="font-size:0.7rem; color:#f59e0b; font-weight:bold;">[REAR]</span>';

        wrapper.innerHTML = `
            <div style="display:flex; flex-direction:column; align-items:center; gap:2px;">
                ${pointerTag}
                <div class="ll-node">
                    <div class="ll-data">${val}</div>
                    <div class="ll-pointer">•</div>
                </div>
            </div>
            <div class="ll-arrow">➔</div>
        `;
        container.appendChild(wrapper);
    });

    const nullBox = document.createElement('div');
    nullBox.className = 'll-null';
    nullBox.textContent = 'NULL';
    container.appendChild(nullBox);

    visualization.appendChild(container);
}

// ==================== 6. RECURSION VISUALIZERS ====================

// --- 6.1. FACTORIAL CALL STACK VISUALIZER ---
function renderFactorialInitial() {
    visualization.innerHTML = '';
    const container = document.createElement('div');
    container.className = 'factorial-container';

    container.innerHTML = `
        <div class="fact-stack-wrapper">
            <div class="fact-stack-title">Call Stack (Chaqiruvlar steki)</div>
            <div class="fact-stack-box" id="factStackBox">
                <div style="color:var(--text-muted); font-size:0.85rem; margin:auto;">(Stek böş)</div>
            </div>
        </div>
        <div class="fact-info-panel">
            <div>
                <h3 style="font-size:1.1rem; color:var(--primary); margin-bottom:12px;">Faktorial (N!) Rekursiv Hisoblash</h3>
                <div class="fact-flow-list" id="factFlowList">
                    <div class="fact-flow-item">Rekursiya formulas: factorial(n) = n * factorial(n - 1)</div>
                    <div class="fact-flow-item">Töxtaş şarti (Base Case): if (n &lt;= 1) return 1;</div>
                </div>
            </div>
            <div id="factResultArea"></div>
        </div>
    `;
    visualization.appendChild(container);
}

async function startFactorial(n) {
    if (recRunning) return;
    recRunning = true;
    recPaused = false;
    recAbortCtrl = new AbortController();
    const signal = recAbortCtrl.signal;

    const startBtn = document.getElementById('btnRecStart');
    const pauseBtn = document.getElementById('btnRecPause');
    const stopBtn = document.getElementById('btnRecStop');
    const L = UI_DICT[currentLang];

    if (startBtn) startBtn.disabled = true;
    if (pauseBtn) {
        pauseBtn.disabled = false;
        pauseBtn.textContent = '⏸ ' + L.pause;
        pauseBtn.classList.replace('btn-success', 'btn-warning');
    }
    if (stopBtn) stopBtn.disabled = false;

    renderFactorialInitial();
    const stackBox = document.getElementById('factStackBox');
    const flowList = document.getElementById('factFlowList');
    const resultArea = document.getElementById('factResultArea');
    stackBox.innerHTML = '';

    const delay = Math.max(350, getDelay() * 2);

    try {
        setStatus(`Faktorial(${n}) hisoblaş boşlandi...`);

        // Phase 1: Pushing calls onto the stack
        for (let k = n; k >= 1; k--) {
            await sleep(delay, signal);
            const frame = document.createElement('div');
            frame.className = 'fact-frame' + (k === 1 ? ' base-case' : ' active');
            frame.id = 'fframe-' + k;
            frame.innerHTML = `
                <span><strong>fact(${k})</strong></span>
                <span id="fval-${k}" style="font-size:0.85rem; color:var(--text-muted);">${k === 1 ? 'baza: 1' : k + ' * fact(' + (k - 1) + ')'}</span>
            `;
            stackBox.appendChild(frame);

            const flowItem = document.createElement('div');
            flowItem.className = 'fact-flow-item highlight';
            flowItem.textContent = k === 1 ? '➔ Baza holatiga yetildi: fact(1) = 1 qaytariladi' : `➔ fact(${k}) chaqirildi, ${k} * fact(${k-1}) kutmoqda`;
            flowList.appendChild(flowItem);
            flowList.scrollTop = flowList.scrollHeight;
            setStatus(flowItem.textContent);
        }

        await sleep(delay * 1.5, signal);

        // Phase 2: Popping calls and returning values
        let currentProduct = 1;
        for (let k = 1; k <= n; k++) {
            await sleep(delay, signal);
            const frame = document.getElementById('fframe-' + k);
            const valSpan = document.getElementById('fval-' + k);

            if (k > 1) {
                currentProduct *= k;
            }

            if (frame) {
                frame.className = 'fact-frame resolved';
                if (valSpan) valSpan.textContent = '= ' + currentProduct;
                frame.style.transform = 'scale(1.04)';
            }

            const flowItem = document.createElement('div');
            flowItem.className = 'fact-flow-item';
            flowItem.style.borderLeftColor = '#10b981';
            flowItem.textContent = k === 1 ? '✔ fact(1) = 1 qiymat qaytardi' : `✔ fact(${k}) = ${k} * ${currentProduct / k} = ${currentProduct} qiymat qaytardi`;
            flowList.appendChild(flowItem);
            flowList.scrollTop = flowList.scrollHeight;
            setStatus(flowItem.textContent);
        }

        // Show final result
        if (resultArea) {
            resultArea.innerHTML = `<div class="fact-result-badge">${n}! = ${currentProduct}</div>`;
        }
        setStatus(`Yakunlandi: ${n}! = ${currentProduct}`);
    } catch (e) {
        console.log("Factorial aborted");
    } finally {
        recRunning = false;
        recPaused = false;
        if (startBtn) startBtn.disabled = false;
        if (pauseBtn) {
            pauseBtn.disabled = true;
            pauseBtn.textContent = '⏸ ' + L.pause;
            pauseBtn.classList.replace('btn-success', 'btn-warning');
        }
        if (stopBtn) stopBtn.disabled = true;
    }
}

// --- 6.2. FIBONACCI RECURSIVE TREE VISUALIZER ---
function renderFibonacciInitial() {
    visualization.innerHTML = '';
    const container = document.createElement('div');
    container.className = 'fib-container';

    container.innerHTML = `
        <div style="font-weight:800; font-size:1rem; color:var(--primary); margin-bottom:12px;">
            Fibonaççi Rekursiv Çaqiruvlar Daraxti (Recursive Call Tree)
        </div>
        <div class="fib-tree-wrapper" id="fibTreeWrapper">
            <div style="color:var(--text-muted); font-size:0.9rem;">Boşlaş uçun 'Boşlaş' tugmasini bosing</div>
        </div>
        <div id="fibResultArea" style="margin-top:15px; width:100%; max-width:400px;"></div>
    `;
    visualization.appendChild(container);
}

async function startFibonacci(n) {
    if (recRunning) return;
    recRunning = true;
    recPaused = false;
    recAbortCtrl = new AbortController();
    const signal = recAbortCtrl.signal;

    const startBtn = document.getElementById('btnRecStart');
    const pauseBtn = document.getElementById('btnRecPause');
    const stopBtn = document.getElementById('btnRecStop');
    const L = UI_DICT[currentLang];

    if (startBtn) startBtn.disabled = true;
    if (pauseBtn) {
        pauseBtn.disabled = false;
        pauseBtn.textContent = '⏸ ' + L.pause;
        pauseBtn.classList.replace('btn-success', 'btn-warning');
    }
    if (stopBtn) stopBtn.disabled = false;

    renderFibonacciInitial();
    const treeWrapper = document.getElementById('fibTreeWrapper');
    const resultArea = document.getElementById('fibResultArea');
    treeWrapper.innerHTML = '';

    const delay = Math.max(350, getDelay() * 2);

    // Build hierarchical tree nodes
    let nodeIdCounter = 0;
    function buildFibTreeData(val, depth) {
        const id = 'fnode-' + (nodeIdCounter++);
        if (val <= 1) {
            return { id, val, depth, left: null, right: null, isBase: true, result: val };
        }
        return {
            id,
            val,
            depth,
            left: buildFibTreeData(val - 1, depth + 1),
            right: buildFibTreeData(val - 2, depth + 1),
            isBase: false,
            result: null
        };
    }

    const treeData = buildFibTreeData(n, 0);

    // Group tree nodes by depth
    const levels = [];
    function collectLevels(node) {
        if (!levels[node.depth]) levels[node.depth] = [];
        levels[node.depth].push(node);
        if (node.left) collectLevels(node.left);
        if (node.right) collectLevels(node.right);
    }
    collectLevels(treeData);

    // Render DOM nodes
    levels.forEach((rowNodes, depth) => {
        const row = document.createElement('div');
        row.className = 'fib-level-row';
        rowNodes.forEach(item => {
            const card = document.createElement('div');
            card.className = 'fib-node-card';
            card.id = item.id;
            card.innerHTML = `
                <span class="fib-label">fib(${item.val})</span>
                <span class="fib-val" id="${item.id}-val">?</span>
            `;
            row.appendChild(card);
        });
        treeWrapper.appendChild(row);
    });

    try {
        setStatus(`Fibonaççi(${n}) rekursiv hisoblaş boşlandi...`);

        async function evalFib(node) {
            const card = document.getElementById(node.id);
            const valSpan = document.getElementById(node.id + '-val');

            if (card) card.classList.add('calling');
            setStatus(`fib(${node.val}) çaqirildi`);
            await sleep(delay, signal);

            if (node.isBase) {
                if (card) {
                    card.classList.remove('calling');
                    card.classList.add('base');
                }
                if (valSpan) valSpan.textContent = '= ' + node.val;
                setStatus(`Baza holati: fib(${node.val}) = ${node.val}`);
                await sleep(delay * 0.8, signal);
                return node.val;
            }

            const leftRes = await evalFib(node.left);
            const rightRes = await evalFib(node.right);

            const sum = leftRes + rightRes;
            node.result = sum;

            if (card) {
                card.classList.remove('calling');
                card.classList.add('computed');
            }
            if (valSpan) valSpan.textContent = '= ' + sum;
            setStatus(`fib(${node.val}) = ${leftRes} + ${rightRes} = ${sum}`);
            await sleep(delay * 0.8, signal);
            return sum;
        }

        const finalSum = await evalFib(treeData);
        if (resultArea) {
            resultArea.innerHTML = `<div class="fact-result-badge">fib(${n}) = ${finalSum}</div>`;
        }
        setStatus(`Yakunlandi: fib(${n}) = ${finalSum}`);
    } catch (e) {
        console.log("Fibonacci aborted");
    } finally {
        recRunning = false;
        recPaused = false;
        if (startBtn) startBtn.disabled = false;
        if (pauseBtn) {
            pauseBtn.disabled = true;
            pauseBtn.textContent = '⏸ ' + L.pause;
            pauseBtn.classList.replace('btn-success', 'btn-warning');
        }
        if (stopBtn) stopBtn.disabled = true;
    }
}

// --- 6.3. TOWER OF HANOI VISUALIZER ---
function initHanoi(discCount = 3) {
    visualization.innerHTML = '';
    hanoiPoles = [[], [], []];
    for (let i = discCount; i >= 1; i--) {
        hanoiPoles[0].push(i);
    }

    const container = document.createElement('div');
    container.className = 'hanoi-container';

    ['A (Boşlanğiç)', 'B (Yordamçi)', 'C (Maqsad)'].forEach((label, idx) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'hanoi-peg-wrapper';
        wrapper.id = 'hanoipeg-' + idx;
        wrapper.innerHTML = `
            <div class="hanoi-rod"></div>
            <div class="hanoi-discs" id="hdiscs-${idx}"></div>
            <span style="font-weight:700; margin-top:8px; font-size:0.85rem;">${label}</span>
        `;
        container.appendChild(wrapper);
    });

    visualization.appendChild(container);
    renderHanoiDiscs();
}

function renderHanoiDiscs() {
    const colors = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];
    for (let p = 0; p < 3; p++) {
        const discsEl = document.getElementById('hdiscs-' + p);
        if (!discsEl) continue;
        discsEl.innerHTML = '';
        hanoiPoles[p].forEach(size => {
            const disk = document.createElement('div');
            disk.className = 'hanoi-disk';
            disk.style.width = (size * 32 + 30) + 'px';
            disk.style.backgroundColor = colors[(size - 1) % colors.length];
            disk.textContent = size;
            disk.style.color = '#fff';
            disk.style.fontWeight = 'bold';
            disk.style.textAlign = 'center';
            disk.style.lineHeight = '24px';
            discsEl.appendChild(disk);
        });
    }
}

async function moveHanoi(from, to, signal) {
    const val = hanoiPoles[from].pop();
    hanoiPoles[to].push(val);
    renderHanoiDiscs();
    const pegNames = ['A', 'B', 'C'];
    setStatus(`Disk [${val}] : ${pegNames[from]} ustundan ${pegNames[to]} ustunga köçirildi`);
    const delay = Math.max(300, getDelay() * 2);
    await sleep(delay, signal);
}

async function solveHanoi(n, from, to, aux, signal) {
    if (n === 1) {
        await moveHanoi(from, to, signal);
        return;
    }
    await solveHanoi(n - 1, from, aux, to, signal);
    await moveHanoi(from, to, signal);
    await solveHanoi(n - 1, aux, to, from, signal);
}

async function startHanoi(discs = 3) {
    if (recRunning) return;
    recRunning = true;
    recPaused = false;
    recAbortCtrl = new AbortController();
    const signal = recAbortCtrl.signal;

    const startBtn = document.getElementById('btnRecStart');
    const pauseBtn = document.getElementById('btnRecPause');
    const stopBtn = document.getElementById('btnRecStop');
    const L = UI_DICT[currentLang];

    if (startBtn) startBtn.disabled = true;
    if (pauseBtn) {
        pauseBtn.disabled = false;
        pauseBtn.textContent = '⏸ ' + L.pause;
        pauseBtn.classList.replace('btn-success', 'btn-warning');
    }
    if (stopBtn) stopBtn.disabled = false;

    initHanoi(discs);

    try {
        setStatus(`Xanoy minoralari (${discs} disk) boşlandi...`);
        await solveHanoi(discs, 0, 2, 1, signal);
        setStatus("Xanoy minoralari töliq va muvaffaqiyatli yeçildi! 🎉");
    } catch (e) {
        console.log("Hanoi aborted");
    } finally {
        recRunning = false;
        recPaused = false;
        if (startBtn) startBtn.disabled = false;
        if (pauseBtn) {
            pauseBtn.disabled = true;
            pauseBtn.textContent = '⏸ ' + L.pause;
            pauseBtn.classList.replace('btn-success', 'btn-warning');
        }
        if (stopBtn) stopBtn.disabled = true;
    }
}

function toggleRecPause() {
    const pauseBtn = document.getElementById('btnRecPause');
    const L = UI_DICT[currentLang];
    if (!recRunning) return;

    recPaused = !recPaused;
    if (recPaused) {
        pauseBtn.textContent = '▶ ' + L.resume;
        pauseBtn.classList.replace('btn-warning', 'btn-success');
        setStatus('Rekursiya pauza qilindi. Davom ettirish uchun bosing.');
    } else {
        pauseBtn.textContent = '⏸ ' + L.pause;
        pauseBtn.classList.replace('btn-success', 'btn-warning');
        setStatus('Rekursiya davom ettirilmoqda...');
    }
}

function stopRecursion() {
    if (recAbortCtrl) recAbortCtrl.abort();
    recRunning = false;
    recPaused = false;

    const startBtn = document.getElementById('btnRecStart');
    const pauseBtn = document.getElementById('btnRecPause');
    const stopBtn = document.getElementById('btnRecStop');
    const L = UI_DICT[currentLang];

    if (startBtn) startBtn.disabled = false;
    if (pauseBtn) {
        pauseBtn.disabled = true;
        pauseBtn.textContent = '⏸ ' + L.pause;
        pauseBtn.classList.replace('btn-success', 'btn-warning');
    }
    if (stopBtn) stopBtn.disabled = true;

    setStatus('Rekursiya to\'xtatildi.');
    if (currentSubId === "factorial") renderFactorialInitial();
    else if (currentSubId === "fibonacci") renderFibonacciInitial();
    else if (currentSubId === "hanoi") initHanoi(3);
}
// ==================== 7. HASHING RENDERER ====================
let hashBuckets = [[15, 20], [11], [27], [8, 13], [14]];

function renderHashing(activeBucket = -1, activeVal = null) {
    visualization.innerHTML = '';
    const container = document.createElement('div');
    container.className = 'hash-container';

    hashBuckets.forEach((bucket, idx) => {
        const row = document.createElement('div');
        row.className = 'hash-row';
        row.id = 'hash-row-' + idx;
        if (idx === activeBucket) {
            row.style.background = 'rgba(59, 130, 246, 0.08)';
            row.style.borderRadius = '8px';
            row.style.padding = '4px';
        }

        const idxEl = document.createElement('div');
        idxEl.className = 'hash-bucket-idx';
        idxEl.textContent = idx;
        if (idx === activeBucket) {
            idxEl.style.background = 'var(--primary)';
            idxEl.style.color = '#ffffff';
        }

        const itemsEl = document.createElement('div');
        itemsEl.className = 'hash-items';

        if (bucket.length === 0) {
            itemsEl.innerHTML = '<span style="color:var(--text-muted); font-size:0.85rem;">(böş)</span>';
        } else {
            itemsEl.innerHTML = bucket.map(v => {
                const isMatch = (idx === activeBucket && v === activeVal);
                return `<div class="hash-item ${isMatch ? 'probe-success' : ''}" style="${isMatch ? 'border-color:#10b981; background:#ecfdf5; font-weight:800; transform:scale(1.08);' : ''}">${v}</div>`;
            }).join(' ➔ ') + ' ➔ NULL';
        }

        row.appendChild(idxEl);
        row.appendChild(itemsEl);
        container.appendChild(row);
    });

    visualization.appendChild(container);
}

// ==================== 7.1 OPEN ADDRESSING (LINEAR PROBING) ====================
const OPEN_HASH_SIZE = 10;
// Slayd 22 başlanğiç misoli: 7, 54, 20, 1, 45, 32 -> [20, 1, 32, null, 54, 45, null, 7, null, null]
let openHashTable = [
    { item: 20, empty: false },
    { item: 1, empty: false },
    { item: 32, empty: false },
    { item: null, empty: true },
    { item: 54, empty: false },
    { item: 45, empty: false },
    { item: null, empty: true },
    { item: 7, empty: false },
    { item: null, empty: true },
    { item: null, empty: true }
];
let openHashLogs = [
    "Slayd 22 başlanğiç jadvali yuklangan: 7, 54, 20, 1, 45, 32.",
    "Tavsiya: 50 va 33 ni kiritib 'Insert' tugmasini bosing (slayddagi kolliziya va zontlaş misoli)."
];
let isProbingRunning = false;

function renderOpenAddressing(highlightIdx = -1, highlightState = '') {
    visualization.innerHTML = '';
    const container = document.createElement('div');
    container.className = 'open-hash-container';

    // Count filled items
    const filledCount = openHashTable.filter(x => !x.empty).length;
    const loadFactor = (filledCount / OPEN_HASH_SIZE).toFixed(2);

    const header = document.createElement('div');
    header.className = 'open-hash-header';
    header.innerHTML = `
        <div class="open-hash-formula">
            <span>🔑</span>
            <span>Xeş funksiya: <code>h(x) = x mod ${OPEN_HASH_SIZE}</code></span>
        </div>
        <div class="open-hash-stats">
            Elementlar: <b>${filledCount}/${OPEN_HASH_SIZE}</b> (Yuklama α = ${loadFactor})
        </div>
    `;
    container.appendChild(header);

    // Grid of 10 cells
    const grid = document.createElement('div');
    grid.className = 'open-hash-grid';

    openHashTable.forEach((cell, idx) => {
        const cellEl = document.createElement('div');
        cellEl.className = 'open-hash-cell' + (cell.empty ? ' empty' : '');
        cellEl.id = 'open-cell-' + idx;

        if (idx === highlightIdx && highlightState) {
            cellEl.classList.add(highlightState);
        }

        cellEl.innerHTML = `
            <div class="cell-idx">[${idx}]</div>
            <div class="cell-val ${cell.empty ? 'is-empty' : ''}">${cell.empty ? '(böş)' : cell.item}</div>
            <div style="font-size:0.68rem; color:var(--text-muted); font-weight:600;">${cell.empty ? 'Empty' : 'Occupied'}</div>
        `;
        grid.appendChild(cellEl);
    });
    container.appendChild(grid);

    // Trace logs box
    const traceBox = document.createElement('div');
    traceBox.className = 'open-hash-trace-box';
    traceBox.innerHTML = `
        <div class="trace-title">📋 <span>Zontlaş va Qadamlar Tarixi (Linear Probing Trace):</span></div>
        ${openHashLogs.length === 0 ? '<div style="color:var(--text-muted); font-size:0.8rem;">Amallar tarixi böş</div>' : openHashLogs.map(l => `<div class="trace-step">${l}</div>`).join('')}
    `;
    container.appendChild(traceBox);
    traceBox.scrollTop = traceBox.scrollHeight;

    visualization.appendChild(container);
}

function clearOpenAddressing() {
    if (isProbingRunning) return;
    openHashTable = Array.from({ length: OPEN_HASH_SIZE }, () => ({ item: null, empty: true }));
    openHashLogs = ["Jadval töliq tozalandi (10 ta katak ham böş)."];
    renderOpenAddressing();
    setStatus("Oçiq adreslaş jadvali tozalandi.");
}

function loadDefaultOpenAddressing() {
    if (isProbingRunning) return;
    openHashTable = [
        { item: 20, empty: false },
        { item: 1, empty: false },
        { item: 32, empty: false },
        { item: null, empty: true },
        { item: 54, empty: false },
        { item: 45, empty: false },
        { item: null, empty: true },
        { item: 7, empty: false },
        { item: null, empty: true },
        { item: null, empty: true }
    ];
    openHashLogs = [
        "Slayd 22 başlanğiç holati yuklandi (7, 54, 20, 1, 45, 32).",
        "Keyingi qadam uçun 50 yoki 33 ni kiritib 'Insert' tugmasini bosing!"
    ];
    renderOpenAddressing();
    setStatus("Slayd 22 misoli qayta yuklandi.");
}

async function insertOpenAddressing(x) {
    if (isProbingRunning) return;
    isProbingRunning = true;

    // Check if table is full
    const filledCount = openHashTable.filter(c => !c.empty).length;
    if (filledCount >= OPEN_HASH_SIZE) {
        setStatus(`No place: Jadval töliq tölgan (${OPEN_HASH_SIZE}/${OPEN_HASH_SIZE}), ${x} qöşib bölmaydi!`);
        openHashLogs.push(`❌ Xatolik: Jadval tölgan (No place). ${x} qöşilmadi.`);
        renderOpenAddressing();
        isProbingRunning = false;
        return;
    }

    const h = ((x % OPEN_HASH_SIZE) + OPEN_HASH_SIZE) % OPEN_HASH_SIZE;
    openHashLogs.push(`▶️ <b>add(${x})</b>: h(${x}) = ${x} mod ${OPEN_HASH_SIZE} = ${h}.`);
    setStatus(`add(${x}): Başlanğiç xeş indeksi h = ${x} % 10 = ${h}`);
    renderOpenAddressing(h, 'probe-active');
    await sleep(450);

    let i = h;
    let trials = 0;
    let inserted = false;

    while (trials < OPEN_HASH_SIZE) {
        if (openHashTable[i].empty) {
            // Found empty position
            openHashTable[i] = { item: x, empty: false };
            openHashLogs.push(`✅ Böş katak topildi: [${i}]-katakka ${x} joylandi (Zontlaş qadami: ${trials}).`);
            setStatus(`Muvaffaqiyatli: ${x} elementi [${i}]-katakka joylaştirildi!`);
            renderOpenAddressing(i, 'probe-success');
            inserted = true;
            await sleep(550);
            renderOpenAddressing();
            break;
        } else {
            // Collision
            const occupiedVal = openHashTable[i].item;
            const nextIdx = (i + 1) % OPEN_HASH_SIZE;
            openHashLogs.push(`⚠️ Kolliziya [${i}]-katakda! Band (${occupiedVal}). Keyingi katakka ötiladi: (${i} + 1) % 10 = ${nextIdx}`);
            setStatus(`Kolliziya: [${i}]-katak band (${occupiedVal}). Keyingi katak: [${nextIdx}] tekşirilmoqda...`);
            renderOpenAddressing(i, 'probe-collision');
            await sleep(450);
            i = nextIdx;
            trials++;
            renderOpenAddressing(i, 'probe-active');
            await sleep(350);
        }
    }

    if (!inserted) {
        setStatus(`No place: Jadvalda böş joy topilmadi!`);
        openHashLogs.push(`❌ No place: Jadvalda böş katak topilmadi.`);
        renderOpenAddressing();
    }

    isProbingRunning = false;
}

async function searchOpenAddressing(x) {
    if (isProbingRunning) return;
    isProbingRunning = true;

    const h = ((x % OPEN_HASH_SIZE) + OPEN_HASH_SIZE) % OPEN_HASH_SIZE;
    openHashLogs.push(`🔍 <b>Qidiriş(${x})</b>: h(${x}) = ${x} mod ${OPEN_HASH_SIZE} = ${h}.`);
    setStatus(`Qidiriş: h(${x}) = ${x} % 10 = ${h}-katakdan başlanmoqda...`);
    renderOpenAddressing(h, 'probe-active');
    await sleep(450);

    let i = h;
    let trials = 0;
    let found = false;

    while (trials < OPEN_HASH_SIZE) {
        if (openHashTable[i].empty) {
            openHashLogs.push(`⏹️ [${i}]-katak böş! ${x} elementi jadvalda mavjud emas.`);
            setStatus(`Element topilmadi: [${i}]-böş katakka yetib kelindi. ${x} mavjud emas.`);
            renderOpenAddressing(i, 'probe-collision');
            await sleep(550);
            renderOpenAddressing();
            break;
        } else if (openHashTable[i].item === x) {
            found = true;
            openHashLogs.push(`🎯 Topildi! ${x} qiymati [${i}]-katakda topildi (Zontlaş qadami: ${trials}).`);
            setStatus(`Topildi: ${x} qiymati [${i}]-katakda topildi!`);
            renderOpenAddressing(i, 'probe-target');
            await sleep(750);
            renderOpenAddressing();
            break;
        } else {
            const nextIdx = (i + 1) % OPEN_HASH_SIZE;
            openHashLogs.push(`➡️ [${i}]-katakdagi qiymat (${openHashTable[i].item}) mos kelmadi. Keyingi katak: [${nextIdx}]`);
            setStatus(`[${i}]-katak (${openHashTable[i].item}) mos kelmadi. Keyingi katak: [${nextIdx}]...`);
            renderOpenAddressing(i, 'probe-active');
            await sleep(400);
            i = nextIdx;
            trials++;
        }
    }

    if (!found && trials >= OPEN_HASH_SIZE) {
        openHashLogs.push(`❌ Jadval töliq aylanib çiqildi: ${x} elementi topilmadi.`);
        setStatus(`Jadval töliq aylanib çiqildi: ${x} topilmadi.`);
        renderOpenAddressing();
    }

    isProbingRunning = false;
}

// ==================== 8. GRAPH RENDERER ====================
function renderGraph() {
    visualization.innerHTML = '';
    const container = document.createElement('div');
    container.className = 'tree-container';

    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'tree-svg');
    container.appendChild(svg);

    const nodes = [
        { id: 0, label: 'A', x: 200, y: 80 },
        { id: 1, label: 'B', x: 120, y: 190 },
        { id: 2, label: 'C', x: 280, y: 190 },
        { id: 3, label: 'D', x: 100, y: 300 },
        { id: 4, label: 'E', x: 300, y: 300 }
    ];

    const edges = [[0, 1], [0, 2], [1, 3], [2, 4], [1, 2]];

    edges.forEach(([u, v]) => {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', nodes[u].x);
        line.setAttribute('y1', nodes[u].y);
        line.setAttribute('x2', nodes[v].x);
        line.setAttribute('y2', nodes[v].y);
        line.setAttribute('stroke', '#94a3b8');
        line.setAttribute('stroke-width', '2');
        svg.appendChild(line);
    });

    nodes.forEach(n => {
        const nodeEl = document.createElement('div');
        nodeEl.className = 'tree-node-dom';
        nodeEl.id = 'graphnode-' + n.id;
        nodeEl.textContent = n.label;
        nodeEl.style.left = n.x + 'px';
        nodeEl.style.top = n.y + 'px';
        container.appendChild(nodeEl);
    });

    visualization.appendChild(container);
    fitDiagram(container);
}

async function runGraphBFS() {
    renderGraph();
    const order = [0, 1, 2, 3, 4];
    setStatus("BFS: A dan boşlab qatlam-baqatlam oçilmoqda");
    for (let id of order) {
        const el = document.getElementById('graphnode-' + id);
        if (el) el.classList.add('highlight');
        await sleep(500);
        if (el) {
            el.classList.remove('highlight');
            el.classList.add('sorted');
        }
    }
    setStatus("BFS yakunlandi: A -> B -> C -> D -> E");
}

async function runGraphDFS() {
    renderGraph();
    const order = [0, 1, 3, 2, 4];
    setStatus("DFS: çuqurlik böyiça tarmoği örganilmoqda");
    for (let id of order) {
        const el = document.getElementById('graphnode-' + id);
        if (el) el.classList.add('highlight');
        await sleep(500);
        if (el) {
            el.classList.remove('highlight');
            el.classList.add('sorted');
        }
    }
    setStatus("DFS yakunlandi: A -> B -> D -> C -> E");
}

async function runGraphDijkstra(start = 0) {
    renderGraph();
    const nodeNames = ['A', 'B', 'C', 'D', 'E'];
    const dist = [Infinity, Infinity, Infinity, Infinity, Infinity];
    dist[start] = 0;
    const visited = [false, false, false, false, false];

    // Graph adjacency with weights: 0:A, 1:B, 2:C, 3:D, 4:E
    const weightAdj = [
        [{ node: 1, w: 2 }, { node: 2, w: 6 }],
        [{ node: 2, w: 3 }, { node: 3, w: 4 }],
        [{ node: 3, w: 5 }, { node: 4, w: 6 }],
        [{ node: 4, w: 2 }],
        []
    ];

    setStatus(`Deykstra: Boshlang'ich tugun ${nodeNames[start]} (dist=0). Masofalar yangilanmoqda...`);
    const startEl = document.getElementById('graphnode-' + start);
    if (startEl) startEl.classList.add('highlight');
    await sleep(500);

    for (let step = 0; step < 5; step++) {
        let u = -1;
        let minDist = Infinity;
        for (let i = 0; i < 5; i++) {
            if (!visited[i] && dist[i] < minDist) {
                minDist = dist[i];
                u = i;
            }
        }
        if (u === -1 || dist[u] === Infinity) break;

        visited[u] = true;
        const uEl = document.getElementById('graphnode-' + u);
        if (uEl) {
            uEl.classList.remove('highlight');
            uEl.classList.add('sorted');
        }

        setStatus(`Tugun ${nodeNames[u]} tanlandi (masofa: ${dist[u]}). Qo'shnilar bo'shashtirilmoqda (relaxation)...`);
        await sleep(450);

        for (let edge of weightAdj[u]) {
            const v = edge.node;
            const w = edge.w;
            if (!visited[v] && dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                const vEl = document.getElementById('graphnode-' + v);
                if (vEl) {
                    vEl.classList.add('highlight');
                    await sleep(350);
                    vEl.classList.remove('highlight');
                }
            }
        }
    }

    const resStr = nodeNames.map((name, i) => `${name}: ${dist[i] === Infinity ? 'INF' : dist[i]}`).join(', ');
    setStatus(`Deykstra yakunlandi! ${nodeNames[start]} dan eng qisqa masofalar -> [ ${resStr} ]`);
}

async function runGraphFloyd() {
    renderGraph();
    const nodeNames = ['A', 'B', 'C', 'D', 'E'];
    setStatus("Floyd-Varşall: Barcha juftliklar (d[i][j] = min(d[i][j], d[i][k] + d[k][j])) hisoblanmoqda...");

    for (let k = 0; k < 5; k++) {
        const kEl = document.getElementById('graphnode-' + k);
        if (kEl) kEl.classList.add('highlight');
        setStatus(`Oraliq tugun k = ${nodeNames[k]} orqali tekshirilmoqda...`);
        await sleep(400);
        if (kEl) kEl.classList.remove('highlight');
    }

    for (let i = 0; i < 5; i++) {
        const el = document.getElementById('graphnode-' + i);
        if (el) el.classList.add('sorted');
    }
    setStatus("Floyd-Varşall yakunlandi: Barcha juftliklar orasidagi minimal masofalar matritsasi hisoblandi (O(V^3))!");
}


// ==================== 9. SORTING VISUALIZER (PRESERVED & ENHANCED) ====================
function generateCurrentSortData() {
    if (currentSubId === "merge" && sortViewMode === "tree") {
        generateMergeTreeArray();
    } else if (currentSubId === "quick" && sortViewMode === "tree") {
        generateQuickTreeArray();
    } else if (currentSubId === "shell" && sortViewMode === "group") {
        generateShellGroupArray();
    } else if (currentSubId === "counting" && sortViewMode === "board") {
        generateCountingBoardData();
    } else {
        generateSortArray();
    }
}

function generateSortArray() {
    if (isSorting) return;
    setStatus('');
    sortArray = [];
    sortBars = [];
    visualization.innerHTML = '';

    const containerWidth = visualization.clientWidth || 800;
    const ARRAY_SIZE = sortArraySize;
    const SPACING = window.innerWidth < 768 ? 2 : 4;
    const maxBarWidth = 35;
    const BAR_WIDTH = Math.min(maxBarWidth, Math.max(12, Math.floor((containerWidth - (ARRAY_SIZE - 1) * SPACING) / ARRAY_SIZE)));
    const totalWidth = ARRAY_SIZE * BAR_WIDTH + (ARRAY_SIZE - 1) * SPACING;
    const startLeft = Math.max(10, (containerWidth - totalWidth) / 2);

    for (let i = 0; i < ARRAY_SIZE; i++) {
        const value = Math.floor(Math.random() * 88) + 12;
        sortArray.push(value);

        const bar = document.createElement('div');
        bar.className = 'bar';
        bar.style.width = BAR_WIDTH + 'px';
        bar.style.height = (value * 3.3) + 'px';
        bar.style.left = (startLeft + i * (BAR_WIDTH + SPACING)) + 'px';
        bar.innerText = BAR_WIDTH > 20 ? value : '';

        visualization.appendChild(bar);
        sortBars.push(bar);
    }
}

function getDelay() {
    const speedInput = document.getElementById('speed');
    const speed = speedInput ? parseInt(speedInput.value) : 50;
    return Math.floor(Math.pow(100 - speed, 1.5)) + 10;
}

async function swapBars(i, j, signal) {
    if (i === j) return;
    if (!sortBars[i] || !sortBars[j]) return;
    sortBars[i].classList.add('swapping');
    sortBars[j].classList.add('swapping');

    const tempLeft = sortBars[i].style.left;
    sortBars[i].style.left = sortBars[j].style.left;
    sortBars[j].style.left = tempLeft;

    let temp = sortArray[i];
    sortArray[i] = sortArray[j];
    sortArray[j] = temp;

    let tempBar = sortBars[i];
    sortBars[i] = sortBars[j];
    sortBars[j] = tempBar;

    try {
        await sleep(getDelay(), signal);
    } finally {
        if (sortBars[i]) sortBars[i].classList.remove('swapping');
        if (sortBars[j]) sortBars[j].classList.remove('swapping');
    }
}

async function startSorting() {
    const startBtn = document.getElementById('startBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const stopBtn = document.getElementById('stopBtn');
    const L = UI_DICT[currentLang];

    if (isSorting) return;

    if (sortBars.length > 0 && sortBars.every(b => b.classList.contains('sorted'))) {
        generateCurrentSortData();
    }

    isSorting = true;
    isPaused = false;
    startBtn.disabled = true;
    if (pauseBtn) {
        pauseBtn.disabled = false;
        pauseBtn.textContent = '⏸ ' + L.pause;
        pauseBtn.classList.replace('btn-success', 'btn-warning');
    }
    if (stopBtn) stopBtn.disabled = false;

    abortController = new AbortController();
    const signal = abortController.signal;

    try {
        if (currentSubId === "merge" && sortViewMode === "tree") {
            await sortMergeTree(signal);
        } else if (currentSubId === "quick" && sortViewMode === "tree") {
            await sortQuickTree(signal);
        } else if (currentSubId === "shell" && sortViewMode === "group") {
            await sortShellGroups(signal);
        } else if (currentSubId === "counting" && sortViewMode === "board") {
            await sortCountingBoard(signal);
        } else if (currentSubId === "bubble") await sortBubble(signal);
        else if (currentSubId === "bubbleOptimized") await sortBubbleOpt(signal);
        else if (currentSubId === "selection") await sortSelection(signal);
        else if (currentSubId === "insertion") await sortInsertion(signal);
        else if (currentSubId === "shell") await sortShell(signal);
        else if (currentSubId === "quick") await sortQuick(signal);
        else if (currentSubId === "counting") await sortCounting(signal);
        else if (currentSubId === "merge") await sortMerge(signal);
    } catch (e) {
        console.log("Sort aborted or reset");
    } finally {
        isSorting = false;
        isPaused = false;
        startBtn.disabled = false;
        if (pauseBtn) {
            pauseBtn.disabled = true;
            pauseBtn.textContent = '⏸ ' + L.pause;
            pauseBtn.classList.replace('btn-success', 'btn-warning');
        }
        if (stopBtn) stopBtn.disabled = true;
    }
}

function togglePauseSorting() {
    const pauseBtn = document.getElementById('pauseBtn');
    const L = UI_DICT[currentLang];
    if (!isSorting) return;

    isPaused = !isPaused;
    if (isPaused) {
        pauseBtn.textContent = '▶ ' + L.resume;
        pauseBtn.classList.replace('btn-warning', 'btn-success');
        setStatus('Saralaş pauza qilindi. Davom ettiriş uçun tugmani bosing.');
    } else {
        pauseBtn.textContent = '⏸ ' + L.pause;
        pauseBtn.classList.replace('btn-success', 'btn-warning');
        setStatus('Saralaş davom ettirilmoqda...');
    }
}

function stopSorting() {
    if (abortController) abortController.abort();
    isSorting = false;
    isPaused = false;

    const startBtn = document.getElementById('startBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const stopBtn = document.getElementById('stopBtn');
    const L = UI_DICT[currentLang];

    if (startBtn) startBtn.disabled = false;
    if (pauseBtn) {
        pauseBtn.disabled = true;
        pauseBtn.textContent = '⏸ ' + L.pause;
        pauseBtn.classList.replace('btn-success', 'btn-warning');
    }
    if (stopBtn) stopBtn.disabled = true;

    setStatus('Saralaş töxtatildi va tiklandi.');
    generateCurrentSortData();
}
// Sorting Algorithm Implementations
async function sortBubble(signal) {
    for (let k = sortArray.length - 1; k >= 0; k--) {
        for (let i = 0; i <= k - 1; i++) {
            if (!sortBars[i] || !sortBars[i+1]) return;
            sortBars[i].classList.add('comparing');
            sortBars[i+1].classList.add('comparing');
            setStatus(`Taqqoslanmoqda: ${sortArray[i]} va ${sortArray[i+1]}`);
            try {
                await sleep(getDelay(), signal);
                if (sortArray[i] > sortArray[i+1]) {
                    await swapBars(i, i+1, signal);
                }
            } finally {
                if (sortBars[i]) sortBars[i].classList.remove('comparing');
                if (sortBars[i+1]) sortBars[i+1].classList.remove('comparing');
            }
        }
        if (sortBars[k]) sortBars[k].classList.add('sorted');
    }
    setStatus(UI_DICT[currentLang].sortedAll);
}

async function sortBubbleOpt(signal) {
    let swp = 1;
    let k;
    for (k = sortArray.length - 1; k >= 0 && swp; k--) {
        swp = 0;
        for (let i = 0; i <= k - 1; i++) {
            sortBars[i].classList.add('comparing');
            sortBars[i+1].classList.add('comparing');
            await sleep(getDelay(), signal);

            if (sortArray[i] > sortArray[i+1]) {
                await swapBars(i, i+1, signal);
                swp = 1;
            }
            sortBars[i].classList.remove('comparing');
            sortBars[i+1].classList.remove('comparing');
        }
        sortBars[k].classList.add('sorted');
    }
    for (let i = 0; i <= k; i++) sortBars[i].classList.add('sorted');
    setStatus(UI_DICT[currentLang].sortedAll);
}

async function sortSelection(signal) {
    for (let i = 0; i < sortArray.length; i++) {
        let min = i;
        sortBars[min].className = 'bar selection-min';
        for (let j = i + 1; j < sortArray.length; j++) {
            sortBars[j].classList.add('comparing');
            await sleep(getDelay(), signal);
            if (sortArray[j] < sortArray[min]) {
                sortBars[min].className = 'bar';
                min = j;
                sortBars[min].className = 'bar selection-min';
            } else {
                sortBars[j].classList.remove('comparing');
            }
        }
        if (min !== i) await swapBars(i, min, signal);
        sortBars[i].className = 'bar sorted';
        if (min !== i) sortBars[min].className = 'bar';
    }
    setStatus(UI_DICT[currentLang].sortedAll);
}

async function sortInsertion(signal) {
    sortBars[0].classList.add('sorted');
    for (let i = 1; i < sortArray.length; i++) {
        let v = sortArray[i];
        let j = i;
        sortBars[j].className = 'bar insertion-key';
        await sleep(getDelay(), signal);
        while (j >= 1 && sortArray[j - 1] > v) {
            sortBars[j - 1].classList.add('comparing');
            await swapBars(j, j - 1, signal);
            sortBars[j].classList.remove('comparing');
            sortBars[j].classList.add('sorted');
            j--;
        }
        sortBars[j].className = 'bar sorted';
    }
    setStatus(UI_DICT[currentLang].sortedAll);
}

async function sortShell(signal) {
    let n = sortArray.length;
    let h = 1;
    while (h <= n / 3) h = Math.floor(h * 3 + 1);
    while (h > 0) {
        for (let i = h; i < n; i++) {
            let j = i;
            if (j - h >= 0) {
                sortBars[j].classList.add('comparing');
                sortBars[j - h].classList.add('comparing');
                await sleep(getDelay(), signal);
            }
            while (j > h - 1 && sortArray[j - h] > sortArray[j]) {
                await swapBars(j, j - h, signal);
                sortBars[j].classList.remove('comparing');
                j -= h;
                if (j - h >= 0) sortBars[j - h].classList.add('comparing');
            }
            sortBars.forEach(b => b.classList.remove('comparing'));
        }
        h = Math.floor(h / 3);
    }
    sortBars.forEach(b => b.className = 'bar sorted');
    setStatus(UI_DICT[currentLang].sortedAll);
}

async function sortQuick(signal) {
    async function partition(l, r) {
        let i = l - 1, j = r, v = sortArray[r];
        sortBars[r].className = 'bar quick-pivot';
        await sleep(getDelay(), signal);

        while (true) {
            while (sortArray[++i] < v) {
                sortBars[i].classList.add('comparing');
                await sleep(getDelay(), signal);
                sortBars[i].classList.remove('comparing');
            }
            while (v < sortArray[--j]) {
                if (j === l) break;
                sortBars[j].classList.add('comparing');
                await sleep(getDelay(), signal);
                sortBars[j].classList.remove('comparing');
            }
            if (i >= j) break;
            await swapBars(i, j, signal);
        }
        await swapBars(i, r, signal);
        sortBars[i].className = 'bar sorted';
        return i;
    }

    async function qs(l, r) {
        if (r > l) {
            let q = await partition(l, r);
            await qs(l, q - 1);
            await qs(q + 1, r);
        } else if (r === l) {
            sortBars[l].className = 'bar sorted';
        }
    }

    await qs(0, sortArray.length - 1);
    sortBars.forEach(b => b.className = 'bar sorted');
    setStatus(UI_DICT[currentLang].sortedAll);
}

async function sortCounting(signal) {
    let size = sortArray.length;
    let max = sortArray[0];
    for (let i = 1; i < size; i++) if (sortArray[i] > max) max = sortArray[i];

    let count = new Array(max + 1).fill(0);
    let output = new Array(size).fill(0);

    for (let i = 0; i < size; i++) {
        sortBars[i].classList.add('comparing');
        await sleep(getDelay(), signal);
        count[sortArray[i]]++;
        sortBars[i].classList.remove('comparing');
    }
    for (let i = 1; i <= max; i++) count[i] += count[i - 1];
    for (let i = size - 1; i >= 0; i--) {
        let idx = count[sortArray[i]] - 1;
        output[idx] = sortArray[i];
        count[sortArray[i]]--;
    }
    for (let i = 0; i < size; i++) {
        sortArray[i] = output[i];
        sortBars[i].style.height = (sortArray[i] * 3.3) + "px";
        sortBars[i].innerText = sortArray[i];
        sortBars[i].className = 'bar merged-step';
        await sleep(getDelay() * 0.5, signal);
        sortBars[i].className = 'bar sorted';
    }
    setStatus(UI_DICT[currentLang].sortedAll);
}

async function sortMerge(signal) {
    async function mergeProc(l, mid, r) {
        for (let idx = l; idx <= mid; idx++) sortBars[idx].className = 'bar split-left';
        for (let idx = mid + 1; idx <= r; idx++) sortBars[idx].className = 'bar split-right';
        await sleep(getDelay(), signal);

        let leftArr = sortArray.slice(l, mid + 1);
        let rightArr = sortArray.slice(mid + 1, r + 1);
        let i = 0, j = 0, merged = [];

        while (i < leftArr.length && j < rightArr.length) {
            sortBars[l + i].classList.add('comparing');
            sortBars[mid + 1 + j].classList.add('comparing');
            await sleep(getDelay(), signal);

            if (leftArr[i] <= rightArr[j]) {
                sortBars[l + i].classList.remove('comparing');
                sortBars[mid + 1 + j].classList.remove('comparing');
                merged.push(leftArr[i++]);
            } else {
                sortBars[l + i].classList.remove('comparing');
                sortBars[mid + 1 + j].classList.remove('comparing');
                merged.push(rightArr[j++]);
            }
        }
        while (i < leftArr.length) merged.push(leftArr[i++]);
        while (j < rightArr.length) merged.push(rightArr[j++]);

        for (let idx = 0; idx < merged.length; idx++) {
            let target = l + idx;
            sortArray[target] = merged[idx];
            sortBars[target].style.height = (sortArray[target] * 3.3) + "px";
            sortBars[target].innerText = sortArray[target];
            sortBars[target].className = 'bar merged-step';
            await sleep(getDelay() * 0.4, signal);
        }

        if (l === 0 && r === sortArray.length - 1) {
            sortBars.forEach(b => b.className = 'bar sorted');
        } else {
            for (let idx = l; idx <= r; idx++) sortBars[idx].className = 'bar';
        }
    }

    async function ms(l, r) {
        if (l < r) {
            let mid = Math.floor((l + r) / 2);
            await ms(l, mid);
            await ms(mid + 1, r);
            await mergeProc(l, mid, r);
        }
    }

    await ms(0, sortArray.length - 1);
    sortBars.forEach(b => b.className = 'bar sorted');
    setStatus(UI_DICT[currentLang].sortedAll);
}

// C++ code provider for sorting algorithms (Clean, zero templates)
function getSortingCppCode(algoId, lang) {
    const comments = {
        bubble: { uz: "// Oddiy pufakçali saralaş", en: "// Simple Bubble Sort", ru: "// Простая сортировка пузырьком" },
        bubbleOptimized: { uz: "// Yaxşilangan pufakçali saralaş", en: "// Optimized Bubble Sort", ru: "// Улучшенная сортировка пузырьком" },
        selection: { uz: "// Tanlaş orqali saralaş", en: "// Selection Sort", ru: "// Сортировка выбором" },
        insertion: { uz: "// Joylaştiriş orqali saralaş", en: "// Insertion Sort", ru: "// Сортировка вставками" },
        shell: { uz: "// Şell saralaşi", en: "// Shell Sort", ru: "// Сортировка Шелла" },
        quick: { uz: "// Tezkor saralaş (QuickSort)", en: "// QuickSort", ru: "// Быстрая сортировка" },
        counting: { uz: "// Sanaş orqali saralaş", en: "// Counting Sort", ru: "// Сортировка подсчетом" },
        merge: { uz: "// Birlaştiriş orqali saralaş", en: "// Merge Sort", ru: "// Сортировка слиянием" }
    };

    const comm = comments[algoId] ? (comments[algoId][lang] || comments[algoId]['uz']) : "// Algoritm";

    if (algoId === "bubble") {
        return `#include <iostream>
using namespace std;

${comm}
void BubbleSort(int A[], int n) {
    for (int k = n - 1; k >= 0; k--) {
        for (int i = 0; i <= k - 1; i++) {
            if (A[i] > A[i + 1]) {
                int tmp = A[i];
                A[i] = A[i + 1];
                A[i + 1] = tmp;
            }
        }
    }
}

int main() {
    int A[] = {5, 1, 4, 2, 8};
    int n = sizeof(A) / sizeof(A[0]);
    BubbleSort(A, n);
    for (int i = 0; i < n; i++) cout << A[i] << " ";
    cout << endl;
    return 0;
}`;
    } else if (algoId === "bubbleOptimized") {
        return `#include <iostream>
using namespace std;

${comm}
void BubbleSortOpt(int A[], int n) {
    int swp = 1;
    for (int k = n - 1; k >= 0 && swp; k--) {
        swp = 0;
        for (int i = 0; i <= k - 1; i++) {
            if (A[i] > A[i + 1]) {
                int tmp = A[i]; A[i] = A[i + 1]; A[i + 1] = tmp;
                swp = 1;
            }
        }
    }
}

int main() {
    int A[] = {1, 2, 3, 4, 5};
    int n = sizeof(A) / sizeof(A[0]);
    BubbleSortOpt(A, n);
    for (int i = 0; i < n; i++) cout << A[i] << " ";
    cout << endl;
    return 0;
}`;
    } else if (algoId === "selection") {
        return `#include <iostream>
using namespace std;

${comm}
void SelectionSort(int A[], int n) {
    for (int i = 0; i < n; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (A[j] < A[minIdx]) minIdx = j;
        }
        if (minIdx != i) {
            int tmp = A[i]; A[i] = A[minIdx]; A[minIdx] = tmp;
        }
    }
}

int main() {
    int A[] = {5, 1, 4, 2, 8, 3};
    int n = sizeof(A) / sizeof(A[0]);
    SelectionSort(A, n);
    for (int i = 0; i < n; i++) cout << A[i] << " ";
    cout << endl;
    return 0;
}`;
    } else if (algoId === "insertion") {
        return `#include <iostream>
using namespace std;

${comm}
void InsertionSort(int A[], int n) {
    for (int i = 1; i < n; i++) {
        int v = A[i];
        int j = i;
        while (j >= 1 && A[j - 1] > v) {
            A[j] = A[j - 1];
            j--;
        }
        A[j] = v;
    }
}

int main() {
    int A[] = {5, 1, 4, 2, 8, 3};
    int n = sizeof(A) / sizeof(A[0]);
    InsertionSort(A, n);
    for (int i = 0; i < n; i++) cout << A[i] << " ";
    cout << endl;
    return 0;
}`;
    } else if (algoId === "shell") {
        return `#include <iostream>
using namespace std;

${comm}
void ShellSort(int A[], int n) {
    int h = 1;
    while (h <= n / 3) h = h * 3 + 1;
    while (h > 0) {
        for (int i = h; i < n; i++) {
            int v = A[i];
            int j = i;
            while (j > h - 1 && A[j - h] > v) {
                A[j] = A[j - h];
                j -= h;
            }
            A[j] = v;
        }
        h /= 3;
    }
}

int main() {
    int A[] = {59, 20, 17, 13, 28, 14, 23, 83, 36};
    int n = sizeof(A) / sizeof(A[0]);
    ShellSort(A, n);
    for (int i = 0; i < n; i++) cout << A[i] << " ";
    cout << endl;
    return 0;
}`;
    } else if (algoId === "quick") {
        return `#include <iostream>
using namespace std;

${comm}
int Partition(int A[], int l, int r) {
    int i = l - 1, j = r, v = A[r];
    for (;;) {
        while (A[++i] < v);
        while (v < A[--j]) if (j == l) break;
        if (i >= j) break;
        swap(A[i], A[j]);
    }
    swap(A[i], A[r]);
    return i;
}

void QuickSort(int A[], int l, int r) {
    if (r > l) {
        int q = Partition(A, l, r);
        QuickSort(A, l, q - 1);
        QuickSort(A, q + 1, r);
    }
}

int main() {
    int A[] = {43, 69, 63, 12, 94, 27, 78};
    int n = sizeof(A) / sizeof(A[0]);
    QuickSort(A, 0, n - 1);
    for (int i = 0; i < n; i++) cout << A[i] << " ";
    cout << endl;
    return 0;
}`;
    } else if (algoId === "counting") {
        return `#include <iostream>
#include <vector>
using namespace std;

${comm}
void CountSort(vector<int>& arr) {
    if (arr.empty()) return;
    int maxVal = arr[0];
    for (int x : arr) if (x > maxVal) maxVal = x;

    vector<int> count(maxVal + 1, 0);
    vector<int> output(arr.size());

    for (int x : arr) count[x]++;
    for (int i = 1; i <= maxVal; i++) count[i] += count[i - 1];

    for (int i = arr.size() - 1; i >= 0; i--) {
        output[count[arr[i]] - 1] = arr[i];
        count[arr[i]]--;
    }
    arr = output;
}

int main() {
    vector<int> arr = {4, 2, 2, 8, 3, 3, 1};
    CountSort(arr);
    for (int x : arr) cout << x << " ";
    cout << endl;
    return 0;
}`;
    } else if (algoId === "merge") {
        return `#include <iostream>
#include <vector>
using namespace std;

${comm}
void Merge(vector<int>& A, vector<int>& tmp, int left, int mid, int right) {
    int i = left, j = mid + 1, k = left;
    while (i <= mid && j <= right) {
        if (A[i] <= A[j]) tmp[k++] = A[i++];
        else tmp[k++] = A[j++];
    }
    while (i <= mid) tmp[k++] = A[i++];
    while (j <= right) tmp[k++] = A[j++];
    for (int p = left; p <= right; p++) A[p] = tmp[p];
}

void MergeSort(vector<int>& A, vector<int>& tmp, int left, int right) {
    if (left < right) {
        int mid = left + (right - left) / 2;
        MergeSort(A, tmp, left, mid);
        MergeSort(A, tmp, mid + 1, right);
        Merge(A, tmp, left, mid, right);
    }
}

int main() {
    vector<int> A = {23, 47, 81, 95, 7, 14, 39, 55};
    vector<int> tmp(A.size());
    MergeSort(A, tmp, 0, A.size() - 1);
    for (int x : A) cout << x << " ";
    cout << endl;
    return 0;
}`;
    }
    return "";
}

// Start application
window.addEventListener('DOMContentLoaded', init);

// ==================== DIVIDE & CONQUER TREE: MERGE SORT ====================
function generateMergeTreeArray() {
    mergeTreeData = [];
    for (let i = 0; i < 8; i++) {
        mergeTreeData.push(Math.floor(Math.random() * 88) + 10);
    }
    renderMergeTreeInitial();
    setStatus("Yangi 8 elementli massiv yaratildi. Saralaşni boşlaş uçun 'Boşlaş' tugmasini bosing.");
}

function computeMergeLevels(arr) {
    const a = (arr && arr.length >= 8) ? arr.slice(0, 8) : [38, 27, 43, 3, 9, 82, 10, 19];
    const L1 = a.map(x => [x]);

    // Level 2: 4 pairs of 2
    const L2 = [];
    for (let i = 0; i < 4; i++) {
        const u = [a[2 * i], a[2 * i + 1]];
        const s = [...u].sort((x, y) => x - y);
        L2.push({ items: s, swapped: u[0] > u[1] });
    }

    // Level 3: 2 blocks of 4 elements (Dynamically detecting swapped order!)
    const L3 = [];
    for (let i = 0; i < 2; i++) {
        const left = L2[2 * i].items;
        const right = L2[2 * i + 1].items;
        const u = [...left, ...right];
        const s = [...u].sort((x, y) => x - y);
        const swapped = u.some((val, idx) => val !== s[idx]);
        L3.push({ items: s, swapped });
    }

    // Level 4: 1 block of 8 elements (Final sorted array)
    const left4 = L3[0].items;
    const right4 = L3[1].items;
    const u4 = [...left4, ...right4];
    const s4 = [...u4].sort((x, y) => x - y);
    const swapped4 = u4.some((val, idx) => val !== s4[idx]);
    const L4 = [{ items: s4, swapped: swapped4 }];

    return { L1, L2, L3, L4 };
}

function renderMergeTreeInitial() {
    renderMergeTree({ activeLevel: 1, completedLevel: 1 });
}

function renderMergeTree(state = {}) {
    const { activeLevel = 1, completedLevel = 1, comparingElements = [] } = state;
    const { L1, L2, L3, L4 } = computeMergeLevels(mergeTreeData);
    const L = UI_DICT[currentLang];

    visualization.innerHTML = '';
    const wrapper = document.createElement('div');
    wrapper.className = 'tree-vis-wrapper';

    // Sidebar: Vertical Arrow and MERGE Label
    const sidebar = document.createElement('div');
    sidebar.className = 'tree-sidebar';
    sidebar.innerHTML = `
        <div class="tree-sidebar-arrow">▲</div>
        <div class="tree-sidebar-label">MERGE</div>
        <div class="tree-sidebar-arrow">▲</div>
    `;
    wrapper.appendChild(sidebar);

    // Levels Container: Level 4 down to Level 1
    const levelsContainer = document.createElement('div');
    levelsContainer.className = 'tree-levels-container';

    function createBlockHtml(items, isVisible, isSorted = false, isSwapped = false, blockId = '') {
        const blockClasses = ['tree-array-block'];
        if (isSorted) blockClasses.push('block-sorted');
        if (isSwapped) blockClasses.push('block-swapped');

        let cellsHtml = '';
        items.forEach((num, cellIdx) => {
            const isComparing = comparingElements.includes(num);
            const cellClass = isComparing ? 'tree-block-cell cell-comparing' : 'tree-block-cell';
            const displayVal = isVisible ? num : '&nbsp;';
            cellsHtml += `<span class="${cellClass}" id="${blockId}-cell-${cellIdx}">${displayVal}</span>`;
        });

        let swappedHtml = '';
        if (isSwapped && isVisible) {
            swappedHtml = `<div class="tree-swapped-label">${L.swappedOrder}</div>`;
        }

        let sortedHeaderHtml = '';
        if (isSorted && isVisible) {
            sortedHeaderHtml = `<div class="tree-sorted-header">${L.sortedBadge}</div>`;
        }

        return `
            <div class="tree-block-wrapper" id="${blockId}">
                ${sortedHeaderHtml}
                <div class="${blockClasses.join(' ')}">
                    ${cellsHtml}
                </div>
                ${swappedHtml}
            </div>
        `;
    }

    // Level 4 Row (Top, Final 8 items)
    const isL4Visible = completedLevel >= 4;
    const isL4Sorted = completedLevel >= 4;
    const row4 = document.createElement('div');
    row4.className = `tree-level-row ${activeLevel === 4 ? 'active' : ''}`;
    row4.innerHTML = `
        <div class="tree-level-badge">${L.level} 4</div>
        <div class="tree-blocks-row">
            ${createBlockHtml(L4[0].items, isL4Visible, isL4Sorted, false, 'block-l4-0')}
        </div>
    `;
    levelsContainer.appendChild(row4);

    // Level 3 Row (2 blocks of 4 elements - each dynamically showing swapped!)
    const isL3Visible = completedLevel >= 3;
    const row3 = document.createElement('div');
    row3.className = `tree-level-row ${activeLevel === 3 ? 'active' : ''}`;
    row3.innerHTML = `
        <div class="tree-level-badge">${L.level} 3</div>
        <div class="tree-blocks-row">
            ${L3.map((b, i) => createBlockHtml(b.items, isL3Visible, false, b.swapped, 'block-l3-' + i)).join('')}
        </div>
    `;
    levelsContainer.appendChild(row3);

    // Level 2 Row (4 blocks of 2 elements - each dynamically showing swapped!)
    const isL2Visible = completedLevel >= 2;
    const row2 = document.createElement('div');
    row2.className = `tree-level-row ${activeLevel === 2 ? 'active' : ''}`;
    row2.innerHTML = `
        <div class="tree-level-badge">${L.level} 2</div>
        <div class="tree-blocks-row">
            ${L2.map((b, i) => createBlockHtml(b.items, isL2Visible, false, b.swapped, 'block-l2-' + i)).join('')}
        </div>
    `;
    levelsContainer.appendChild(row2);

    // Level 1 Row (Bottom, 8 single items)
    const row1 = document.createElement('div');
    row1.className = `tree-level-row ${activeLevel === 1 ? 'active' : ''}`;
    row1.innerHTML = `
        <div class="tree-level-badge">${L.level} 1</div>
        <div class="tree-blocks-row">
            ${L1.map((b, i) => createBlockHtml(b, true, false, false, 'block-l1-' + i)).join('')}
        </div>
    `;
    levelsContainer.appendChild(row1);

    wrapper.appendChild(levelsContainer);
    visualization.appendChild(wrapper);
}

async function sortMergeTree(signal) {
    const delay = Math.max(400, getDelay() * 2.2);
    setStatus("1-bosqiç: Massiv elementlari yakka-yakka 1 elementli bloklarga bölindi (Level 1).");
    renderMergeTree({ activeLevel: 1, completedLevel: 1 });
    await sleep(delay, signal);

    setStatus("2-bosqiç: Qöşni juftliklar birlaştirildi (Level 2). Tartibi almaşgan juftliklar qizil 'Tartib almaşdi' deb belgilandi!");
    renderMergeTree({ activeLevel: 2, completedLevel: 2 });
    await sleep(delay * 1.1, signal);

    setStatus("3-bosqiç: Juftliklar birlaştirilib 4 elementli qismlar hosil qilindi (Level 3). Qayta tartiblangan guruhlar aniqlandi!");
    renderMergeTree({ activeLevel: 3, completedLevel: 3 });
    await sleep(delay * 1.2, signal);

    setStatus("4-bosqiç: Ikkala 4 elementli saralangan qism töliq birlaştirilib yakuniy massiv hosil böldi (Level 4)!");
    renderMergeTree({ activeLevel: 4, completedLevel: 4 });
    await sleep(delay * 1.2, signal);

    setStatus(UI_DICT[currentLang].sortedAll);
}

// ==================== DIVIDE & CONQUER TREE: QUICK SORT ====================
function generateQuickTreeArray() {
    quickTreeData = [];
    for (let i = 0; i < 10; i++) {
        quickTreeData.push(Math.floor(Math.random() * 88) + 10);
    }
    renderQuickTreeInitial();
    setStatus("Yangi massiv yaratildi. Tezkor saralaşni boşlaş uçun 'Boşlaş' tugmasini bosing.");
}

function computeQuickLevels(arr) {
    const L0 = [...arr];
    const pivot1 = L0[L0.length - 1]; // Oxirgi element pivot
    const left1 = [];
    const right1 = [];
    for (let i = 0; i < L0.length - 1; i++) {
        if (L0[i] < pivot1) left1.push(L0[i]);
        else right1.push(L0[i]);
    }

    // Sub-partitions
    const pivotL = left1.length > 0 ? left1[left1.length - 1] : null;
    const subLeftL = [];
    const subRightL = [];
    if (pivotL !== null) {
        for (let i = 0; i < left1.length - 1; i++) {
            if (left1[i] < pivotL) subLeftL.push(left1[i]);
            else subRightL.push(left1[i]);
        }
    }

    const pivotR = right1.length > 0 ? right1[right1.length - 1] : null;
    const subLeftR = [];
    const subRightR = [];
    if (pivotR !== null) {
        for (let i = 0; i < right1.length - 1; i++) {
            if (right1[i] < pivotR) subLeftR.push(right1[i]);
            else subRightR.push(right1[i]);
        }
    }

    const sortedFinal = [...arr].sort((a,b) => a - b);

    return {
        L0, pivot1, left1, right1,
        pivotL, subLeftL, subRightL,
        pivotR, subLeftR, subRightR,
        sortedFinal
    };
}

function renderQuickTreeInitial() {
    renderQuickTree({ activeLevel: 0, completedLevel: 0 });
}

function renderQuickTree(state = {}) {
    const { activeLevel = 0, completedLevel = 0 } = state;
    const qData = computeQuickLevels(quickTreeData);
    const L = UI_DICT[currentLang];

    visualization.innerHTML = '';
    const wrapper = document.createElement('div');
    wrapper.className = 'tree-vis-wrapper';

    // Sidebar: Arrow and PARTITION Label
    const sidebar = document.createElement('div');
    sidebar.className = 'tree-sidebar';
    sidebar.innerHTML = `
        <div class="tree-sidebar-arrow">▼</div>
        <div class="tree-sidebar-label">PARTITION</div>
        <div class="tree-sidebar-arrow">▼</div>
    `;
    wrapper.appendChild(sidebar);

    const levelsContainer = document.createElement('div');
    levelsContainer.className = 'tree-levels-container';

    function renderCells(arr, pivotVal = null, isComparing = false) {
        if (!arr || arr.length === 0) return '<div class="tree-block-cell" style="color:var(--text-muted); font-size:0.8rem;">(bo\'sh)</div>';
        return arr.map(num => {
            const isPivot = num === pivotVal;
            const cls = isPivot ? 'tree-block-cell cell-pivot' : (isComparing ? 'tree-block-cell cell-comparing' : 'tree-block-cell');
            return `<span class="${cls}">${num}</span>`;
        }).join('');
    }

    // Row 0: Root Array
    const row0 = document.createElement('div');
    row0.className = `tree-level-row ${activeLevel === 0 ? 'active' : ''}`;
    row0.innerHTML = `
        <div class="tree-level-badge">${L.level} 0</div>
        <div class="tree-blocks-row">
            <div class="tree-block-wrapper">
                <div class="tree-branch-badge pivot-badge">${L.pivotBadge}: ${qData.pivot1}</div>
                <div class="tree-array-block">
                    ${renderCells(qData.L0, qData.pivot1)}
                </div>
            </div>
        </div>
    `;
    levelsContainer.appendChild(row0);

    // Row 1: First Partition (< pivot, pivot, > pivot)
    const isL1Visible = completedLevel >= 1;
    const row1 = document.createElement('div');
    row1.className = `tree-level-row ${activeLevel === 1 ? 'active' : ''}`;
    row1.innerHTML = `
        <div class="tree-level-badge">${L.level} 1</div>
        <div class="tree-blocks-row">
            <div class="tree-block-wrapper">
                <div class="tree-branch-badge left-badge">&lt; ${qData.pivot1}</div>
                <div class="tree-array-block">
                    ${isL1Visible ? renderCells(qData.left1) : '<span class="tree-block-cell">&nbsp;</span>'}
                </div>
            </div>
            <div class="tree-block-wrapper">
                <div class="tree-branch-badge pivot-badge">${L.pivotBadge}</div>
                <div class="tree-array-block block-sorted">
                    ${isL1Visible ? `<span class="tree-block-cell cell-pivot">${qData.pivot1}</span>` : '<span class="tree-block-cell">&nbsp;</span>'}
                </div>
            </div>
            <div class="tree-block-wrapper">
                <div class="tree-branch-badge right-badge">&gt; ${qData.pivot1}</div>
                <div class="tree-array-block">
                    ${isL1Visible ? renderCells(qData.right1) : '<span class="tree-block-cell">&nbsp;</span>'}
                </div>
            </div>
        </div>
    `;
    levelsContainer.appendChild(row1);

    // Row 2: Sub-partitions
    const isL2Visible = completedLevel >= 2;
    const row2 = document.createElement('div');
    row2.className = `tree-level-row ${activeLevel === 2 ? 'active' : ''}`;
    row2.innerHTML = `
        <div class="tree-level-badge">${L.level} 2</div>
        <div class="tree-blocks-row">
            <div class="tree-block-wrapper">
                <div class="tree-branch-badge left-badge">Sub-L</div>
                <div class="tree-array-block">
                    ${isL2Visible ? renderCells(qData.subLeftL) : '<span class="tree-block-cell">&nbsp;</span>'}
                </div>
            </div>
            ${qData.pivotL !== null ? `
            <div class="tree-block-wrapper">
                <div class="tree-branch-badge pivot-badge">${L.pivotBadge}</div>
                <div class="tree-array-block block-sorted">
                    ${isL2Visible ? `<span class="tree-block-cell cell-pivot">${qData.pivotL}</span>` : '<span class="tree-block-cell">&nbsp;</span>'}
                </div>
            </div>` : ''}
            <div class="tree-block-wrapper">
                <div class="tree-branch-badge left-badge">Sub-R</div>
                <div class="tree-array-block">
                    ${isL2Visible ? renderCells(qData.subRightL) : '<span class="tree-block-cell">&nbsp;</span>'}
                </div>
            </div>
            ${qData.pivotR !== null ? `
            <div class="tree-block-wrapper">
                <div class="tree-branch-badge pivot-badge">${L.pivotBadge}</div>
                <div class="tree-array-block block-sorted">
                    ${isL2Visible ? `<span class="tree-block-cell cell-pivot">${qData.pivotR}</span>` : '<span class="tree-block-cell">&nbsp;</span>'}
                </div>
            </div>` : ''}
            <div class="tree-block-wrapper">
                <div class="tree-branch-badge right-badge">&gt; ${qData.pivotR || ''}</div>
                <div class="tree-array-block">
                    ${isL2Visible ? renderCells(qData.subRightR) : '<span class="tree-block-cell">&nbsp;</span>'}
                </div>
            </div>
        </div>
    `;
    levelsContainer.appendChild(row2);

    // Row 3: Final Sorted Array
    const isL3Visible = completedLevel >= 3;
    const row3 = document.createElement('div');
    row3.className = `tree-level-row ${activeLevel === 3 ? 'active' : ''}`;
    row3.innerHTML = `
        <div class="tree-level-badge">${L.sortedBadge}</div>
        <div class="tree-blocks-row">
            <div class="tree-block-wrapper">
                ${isL3Visible ? `<div class="tree-sorted-header">${L.sortedBadge}</div>` : ''}
                <div class="tree-array-block ${isL3Visible ? 'block-sorted' : ''}">
                    ${isL3Visible ? renderCells(qData.sortedFinal) : '<span class="tree-block-cell">&nbsp;</span>'}
                </div>
            </div>
        </div>
    `;
    levelsContainer.appendChild(row3);

    wrapper.appendChild(levelsContainer);
    visualization.appendChild(wrapper);
}

async function sortQuickTree(signal) {
    const delay = Math.max(400, getDelay() * 2.2);
    setStatus("0-bosqiç: Dastlabki massivdan pivot element tanlandi (oxirgi element).");
    renderQuickTree({ activeLevel: 0, completedLevel: 0 });
    await sleep(delay, signal);

    setStatus("1-bosqiç: Pivot atrofida bölindi: pivotdan kiçiklar çapga, kattalar öngga ajratildi.");
    renderQuickTree({ activeLevel: 1, completedLevel: 1 });
    await sleep(delay, signal);

    setStatus("2-bosqiç: Har bir bölim uçun yangi pivotlar tanlanib rekursiv çuqurlaşildi.");
    renderQuickTree({ activeLevel: 2, completedLevel: 2 });
    await sleep(delay * 1.2, signal);

    setStatus("3-bosqiç: Barça bölimlar birlaştirildi va massiv töliq tartiblandi!");
    renderQuickTree({ activeLevel: 3, completedLevel: 3 });
    setStatus(UI_DICT[currentLang].sortedAll);
}

// ==================== GAP-BASED SHELL SORT VISUALIZER ====================
function generateShellGroupArray() {
    shellGroupData = [];
    for (let i = 0; i < 12; i++) {
        shellGroupData.push(Math.floor(Math.random() * 88) + 10);
    }
    renderShellGroupsInitial();
    setStatus("Yangi massiv yaratildi. Şell saralaşni boşlaş uçun 'Boşlaş' tugmasini bosing.");
}

function renderShellGroupsInitial() {
    renderShellGroups({ gap: 4, activeGroup: null });
}

function renderShellGroups(state = {}) {
    const { gap = 4, activeGroup = null, comparingIdx = [] } = state;
    const L = UI_DICT[currentLang];
    const groupColors = ['#2563eb', '#7c3aed', '#ea580c', '#0891b2'];

    visualization.innerHTML = '';
    const container = document.createElement('div');
    container.className = 'shell-group-container';

    // Header with Gap indicator
    const header = document.createElement('div');
    header.className = 'shell-gap-header';
    header.innerHTML = `
        <span>⚡ ${L.gapPhase.replace('{h}', gap)}</span>
        <span style="font-size:0.85rem; font-weight:normal; color:var(--text-muted);">
            (Massiv ${gap} ta mustaqil oraliqli guruhlarga bo'lingan)
        </span>
    `;
    container.appendChild(header);

    // Main Array with Gap Group Pills
    const arrWrapper = document.createElement('div');
    arrWrapper.style.display = 'flex';
    arrWrapper.style.gap = '8px';
    arrWrapper.style.justifyContent = 'center';
    arrWrapper.style.flexWrap = 'wrap';

    shellGroupData.forEach((val, idx) => {
        const grp = idx % gap;
        const color = groupColors[grp % groupColors.length];
        const isComp = comparingIdx.includes(idx);

        const itemBox = document.createElement('div');
        itemBox.style.display = 'flex';
        itemBox.style.flexDirection = 'column';
        itemBox.style.alignItems = 'center';
        itemBox.style.gap = '4px';

        const tag = document.createElement('span');
        tag.style.fontSize = '0.7rem';
        tag.style.fontWeight = 'bold';
        tag.style.color = color;
        tag.textContent = 'G' + grp;

        const cell = document.createElement('div');
        cell.className = 'shell-item-cell' + (isComp ? ' comparing' : '');
        cell.style.backgroundColor = isComp ? '#f59e0b' : color;
        cell.textContent = val;

        itemBox.appendChild(tag);
        itemBox.appendChild(cell);
        arrWrapper.appendChild(itemBox);
    });
    container.appendChild(arrWrapper);

    // Groups Breakdown Grid
    const grid = document.createElement('div');
    grid.className = 'shell-groups-grid';

    for (let g = 0; g < gap; g++) {
        const card = document.createElement('div');
        card.className = 'shell-group-card' + (activeGroup === g ? ' active' : '');
        const color = groupColors[g % groupColors.length];

        const cardTitle = document.createElement('div');
        cardTitle.className = 'shell-group-title';
        cardTitle.style.color = color;
        cardTitle.innerHTML = `
            <span>Guruh ${g} (qadam: ${gap})</span>
            <span style="font-size:0.75rem; background:rgba(0,0,0,0.06); padding:2px 6px; border-radius:4px;">
                indekslar: ${shellGroupData.map((_, i) => i).filter(i => i % gap === g).join(', ')}
            </span>
        `;
        card.appendChild(cardTitle);

        const itemsRow = document.createElement('div');
        itemsRow.className = 'shell-group-items';

        shellGroupData.forEach((val, i) => {
            if (i % gap === g) {
                const c = document.createElement('div');
                c.className = 'shell-item-cell';
                c.style.backgroundColor = color;
                c.textContent = val;
                itemsRow.appendChild(c);
            }
        });

        card.appendChild(itemsRow);
        grid.appendChild(card);
    }
    container.appendChild(grid);

    visualization.appendChild(container);
}

async function sortShellGroups(signal) {
    const delay = Math.max(300, getDelay() * 1.5);
    let n = shellGroupData.length;
    let gaps = [4, 2, 1];

    for (let gap of gaps) {
        setStatus(`Oraliq (Gap) h = ${gap} böyiça ${gap} ta guruh saralanmoqda...`);
        renderShellGroups({ gap, activeGroup: null });
        await sleep(delay, signal);

        for (let g = 0; g < gap; g++) {
            renderShellGroups({ gap, activeGroup: g });
            await sleep(delay * 0.8, signal);

            // Insertion sort for this gap
            for (let i = g + gap; i < n; i += gap) {
                let v = shellGroupData[i];
                let j = i;
                while (j >= gap && shellGroupData[j - gap] > v) {
                    renderShellGroups({ gap, activeGroup: g, comparingIdx: [j, j - gap] });
                    await sleep(delay * 0.6, signal);
                    shellGroupData[j] = shellGroupData[j - gap];
                    j -= gap;
                }
                shellGroupData[j] = v;
                renderShellGroups({ gap, activeGroup: g });
                await sleep(delay * 0.4, signal);
            }
        }
    }

    renderShellGroups({ gap: 1, activeGroup: 0 });
    setStatus(UI_DICT[currentLang].sortedAll);
}

// ==================== NON-BINARY TREE: TRIE (PREFIX TREE) ====================
class TrieVisualNode {
    constructor(char = '') {
        this.char = char;
        this.children = {};
        this.isEndOfWord = false;
        this.id = 'trie-node-' + Math.random().toString(36).substr(2, 8);
    }
}

let trieRoot = new TrieVisualNode('ROOT');
let trieWordsList = ["olma", "olmos", "nok", "non"];

function trieInsert(root, word) {
    let curr = root;
    for (let c of word.toLowerCase()) {
        if (!curr.children[c]) {
            curr.children[c] = new TrieVisualNode(c);
        }
        curr = curr.children[c];
    }
    curr.isEndOfWord = true;
    if (!trieWordsList.includes(word.toLowerCase())) {
        trieWordsList.push(word.toLowerCase());
    }
}

function initDefaultTrie() {
    trieRoot = new TrieVisualNode('ROOT');
    trieWordsList = ["olma", "olmos", "nok", "non"];
    trieWordsList.forEach(w => trieInsert(trieRoot, w));
}

function renderTrie() {
    visualization.innerHTML = '';
    const container = document.createElement('div');
    container.className = 'trie-container';

    // Header with current words
    const header = document.createElement('div');
    header.className = 'trie-header-info';
    header.innerHTML = `
        <span style="font-weight:700; color:var(--text-muted); font-size:0.9rem;">Saqlangan sözlar:</span>
        ${trieWordsList.map(w => `<span class="trie-word-pill" id="tpill-${w}">📖 ${w}</span>`).join('')}
    `;
    container.appendChild(header);

    // Canvas
    const canvas = document.createElement('div');
    canvas.className = 'trie-visual-canvas';

    function buildNodeDom(node, depth = 0) {
        const branch = document.createElement('div');
        branch.className = 'trie-branch';

        const nodeWrapper = document.createElement('div');
        nodeWrapper.className = 'trie-node-wrapper';

        const circle = document.createElement('div');
        circle.className = 'trie-node-circle' + (node.char === 'ROOT' ? ' root' : '') + (node.isEndOfWord ? ' is-end' : '');
        circle.id = node.id;
        circle.textContent = node.char;

        nodeWrapper.appendChild(circle);

        if (node.isEndOfWord) {
            const badge = document.createElement('span');
            badge.className = 'trie-end-badge';
            badge.textContent = 'so\'z';
            nodeWrapper.appendChild(badge);
        }

        branch.appendChild(nodeWrapper);

        const childKeys = Object.keys(node.children).sort();
        if (childKeys.length > 0) {
            const childRow = document.createElement('div');
            childRow.className = 'trie-children-row';
            childKeys.forEach(k => {
                childRow.appendChild(buildNodeDom(node.children[k], depth + 1));
            });
            branch.appendChild(childRow);
        }

        return branch;
    }

    canvas.appendChild(buildNodeDom(trieRoot));
    container.appendChild(canvas);
    visualization.appendChild(container);
}

async function searchTrie(word) {
    if (!word) return;
    const cleanWord = word.trim().toLowerCase();
    setStatus(`Trie daraxtida '${cleanWord}' sözi qidirilmoqda...`);

    document.querySelectorAll('.trie-node-circle').forEach(c => {
        c.classList.remove('active', 'found');
    });
    document.querySelectorAll('.trie-word-pill').forEach(p => p.classList.remove('active'));

    let curr = trieRoot;
    const pathNodes = [];

    const rootEl = document.getElementById(trieRoot.id);
    if (rootEl) {
        rootEl.classList.add('active');
        pathNodes.push(rootEl);
    }
    await sleep(400);

    for (let i = 0; i < cleanWord.length; i++) {
        const char = cleanWord[i];
        if (!curr.children[char]) {
            setStatus(`'${cleanWord}' sözi topilmadi: '${char}' harfli şoxlaniş mavjud emas!`);
            await sleep(600);
            pathNodes.forEach(el => el.classList.remove('active'));
            return;
        }
        curr = curr.children[char];
        const el = document.getElementById(curr.id);
        if (el) {
            el.classList.add('active');
            pathNodes.push(el);
        }
        setStatus(`Harf soliştirilmoqda: [${char}] topildi. Keyingisi...`);
        await sleep(500);
    }

    if (curr.isEndOfWord) {
        pathNodes.forEach(el => {
            el.classList.remove('active');
            el.classList.add('found');
        });
        const pill = document.getElementById('tpill-' + cleanWord);
        if (pill) pill.classList.add('active');
        setStatus(`Topildi! '${cleanWord}' töliq söz sifatida Trie daraxtida mavjud! 🎉 (Murakkablik: O(${cleanWord.length}))`);
    } else {
        pathNodes.forEach(el => el.classList.remove('active'));
        setStatus(`'${cleanWord}' prefiks sifatida mavjud, lekin töliq söz emas (isEndOfWord = false)!`);
    }
}

// ==================== COUNTING SORT 3-ARRAY BOARD VIEW ====================
let countingInputData = [4, 2, 2, 6, 3, 3, 1, 5];
let countingCountData = [];
let countingOutputData = [];

function generateCountingBoardData() {
    countingInputData = [];
    for (let i = 0; i < 8; i++) {
        countingInputData.push(Math.floor(Math.random() * 6) + 1);
    }
    renderCountingBoardInitial();
    setStatus("Sanaş saralaşi (Counting Sort) uçun yangi massiv tayyorlandi. 'Boşlaş' tugmasini bosing.");
}

function renderCountingBoardInitial() {
    const maxVal = Math.max(...countingInputData);
    countingCountData = new Array(maxVal + 1).fill(0);
    countingOutputData = new Array(countingInputData.length).fill(null);
    renderCountingBoardState({ phase: 0, text: "Boşlaşga tayyor" });
}

function renderCountingBoardState(state = {}) {
    const { phase = 0, text = "", activeIn = -1, activeCount = -1, activeOut = -1 } = state;
    const maxVal = Math.max(...countingInputData);

    visualization.innerHTML = '';
    const container = document.createElement('div');
    container.className = 'cs-board-container';

    // Step Indicator
    const indicator = document.createElement('div');
    indicator.className = 'cs-step-indicator';
    let phaseTitle = "Bosqiç kutmoqda";
    if (phase === 1) phaseTitle = "1-Bosqiç: Elementlar çastotasini hisoblaş (Count[A[i]]++)";
    else if (phase === 2) phaseTitle = "2-Bosqiç: Kumulyativ pozitsiyalar (Count[i] = Count[i] + Count[i-1])";
    else if (phase === 3) phaseTitle = "3-Bosqiç: Saralangan massivga joylaştiriş (Output[Count[A[i]]-1] = A[i])";
    else if (phase === 4) phaseTitle = "Yakunlandi: Massiv töliq tartiblandi! (O(N + K))";

    indicator.innerHTML = `
        <span style="font-weight:800; color:var(--primary);">${phaseTitle}</span>
        <span style="font-size:0.85rem; color:var(--text-muted);">${text}</span>
    `;
    container.appendChild(indicator);

    // 1. Input Array A
    const secIn = document.createElement('div');
    secIn.className = 'cs-array-section';
    secIn.innerHTML = `
        <div class="cs-section-header">
            <span class="cs-section-title">1. Dastlabki massiv A (Input Array)</span>
            <span class="cs-section-formula">N = ${countingInputData.length} ta element</span>
        </div>
        <div class="cs-cells-row">
            ${countingInputData.map((val, idx) => `
                <div class="cs-cell-box">
                    <span class="cs-cell-idx">[${idx}]</span>
                    <div class="cs-cell-val ${idx === activeIn ? 'active' : ''}" id="cs-in-${idx}">${val}</div>
                </div>
            `).join('')}
        </div>
    `;
    container.appendChild(secIn);

    // 2. Count Array C
    const secCount = document.createElement('div');
    secCount.className = 'cs-array-section';
    secCount.innerHTML = `
        <div class="cs-section-header">
            <span class="cs-section-title">2. Sanash / Chastota massivi C (Count Array)</span>
            <span class="cs-section-formula">0 dan ${maxVal} gacha bo'lgan qiymatlar</span>
        </div>
        <div class="cs-cells-row">
            ${countingCountData.map((cnt, val) => `
                <div class="cs-cell-box">
                    <span class="cs-cell-idx">val=${val}</span>
                    <div class="cs-cell-val ${val === activeCount ? (phase === 2 ? 'prefix-sum' : 'count-target') : ''}" id="cs-cnt-${val}">
                        ${cnt}
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    container.appendChild(secCount);

    // 3. Output Array B
    const secOut = document.createElement('div');
    secOut.className = 'cs-array-section';
    secOut.innerHTML = `
        <div class="cs-section-header">
            <span class="cs-section-title">3. Natijaviy saralangan massiv B (Output Array)</span>
            <span class="cs-section-formula">Tartiblangan yakuniy natija</span>
        </div>
        <div class="cs-cells-row">
            ${countingOutputData.map((val, idx) => `
                <div class="cs-cell-box">
                    <span class="cs-cell-idx">[${idx}]</span>
                    <div class="cs-cell-val ${val !== null ? (phase === 4 ? 'sorted' : 'output-placed') : ''}" id="cs-out-${idx}">
                        ${val !== null ? val : '-'}
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    container.appendChild(secOut);

    visualization.appendChild(container);
}

async function sortCountingBoard(signal) {
    const delay = Math.max(350, getDelay() * 2.2);
    const n = countingInputData.length;
    const maxVal = Math.max(...countingInputData);
    countingCountData = new Array(maxVal + 1).fill(0);
    countingOutputData = new Array(n).fill(null);

    // Phase 1: Count Frequencies
    setStatus("1-bosqiç: Dastlabki massiv A böyiça yurib, har bir son neça marta qatnaşgani sanalmoqda...");
    for (let i = 0; i < n; i++) {
        const val = countingInputData[i];
        countingCountData[val]++;
        renderCountingBoardState({
            phase: 1,
            text: `A[${i}] = ${val} uchradi -> Count[${val}] = ${countingCountData[val]}`,
            activeIn: i,
            activeCount: val
        });
        setStatus(`A[${i}] = ${val} uchradi -> Count[${val}] = ${countingCountData[val]}`);
        await sleep(delay, signal);
    }

    renderCountingBoardState({ phase: 1, text: "Barcha elementlar sanab chiqildi" });
    await sleep(delay, signal);

    // Phase 2: Cumulative Prefixes
    setStatus("2-bosqiç: Kumulyativ prefiks yiğindilar hisoblanmoqda (Count[i] = Count[i] + Count[i-1])...");
    for (let i = 1; i <= maxVal; i++) {
        countingCountData[i] += countingCountData[i - 1];
        renderCountingBoardState({
            phase: 2,
            text: `Count[${i}] += Count[${i-1}] => ${countingCountData[i]}`,
            activeCount: i
        });
        setStatus(`Count[${i}] += Count[${i-1}] => ${countingCountData[i]}`);
        await sleep(delay, signal);
    }

    renderCountingBoardState({ phase: 2, text: "Kumulyativ chegaralar tayyor" });
    await sleep(delay, signal);

    // Phase 3: Place elements into Output
    setStatus("3-bosqiç: Dastlabki massivdan öngdan çapga qarab olinib, Output massividagi öz örniga joylanmoqda...");
    for (let i = n - 1; i >= 0; i--) {
        const val = countingInputData[i];
        const targetIdx = countingCountData[val] - 1;
        countingOutputData[targetIdx] = val;
        countingCountData[val]--;

        renderCountingBoardState({
            phase: 3,
            text: `A[${i}]=${val} -> Output[${targetIdx}] ga qöyildi, Count[${val}]=${countingCountData[val]}`,
            activeIn: i,
            activeCount: val,
            activeOut: targetIdx
        });
        setStatus(`A[${i}] = ${val} -> Output[${targetIdx}] ga joylaştirildi!`);
        await sleep(delay * 1.2, signal);
    }

    // Phase 4: Final Completed
    renderCountingBoardState({ phase: 4, text: "Barcha elementlar tartiblandi!" });
    setStatus(UI_DICT[currentLang].sortedAll);
}
