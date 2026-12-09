/**
 * Qöşimça mavzular va vizualizatsiyalar (ma'ruza kodlariga mos):
 *  - Graflar: turlari, matritsa, röyxat, BFS, DFS, Deykstra, Floyd-Varşall
 *  - Rekursiya: yiğindi va anagrammalar
 *  - No-binar daraxt: preorder / postorder / levelorder
 * Hamma vizualizatsiya bitta qadamli pleyerda işlaydi: Oldingi / Keyingi / Avto.
 */
(function () {
    const L = "ABCDEFGHJ".split("");
    const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

    // ---------- Graf ma'lumotlari (ma'ruzadagi misollar) ----------
    const SEARCH = {            // BFS/DFS: yönaltirilmagan, A..G
        names: L.slice(0, 7),
        pos: [[200, 40], [80, 130], [200, 130], [320, 130], [80, 230], [260, 230], [170, 320]],
        edges: [[0, 1], [0, 2], [0, 3], [1, 4], [2, 5], [3, 5], [4, 6], [5, 6]]
    };
    const WEIGHTED = {          // Deykstra/Floyd: yönaltirilgan vaznli, A..F
        names: L.slice(0, 6), directed: true,
        pos: [[40, 180], [130, 70], [200, 190], [300, 70], [320, 300], [440, 180]],
        edges: [[0, 1, 2], [0, 2, 6], [1, 2, 3], [1, 3, 4], [2, 3, 5], [2, 4, 6], [3, 5, 5], [4, 5, 0]]
    };
    const SQUARE = {            // matritsa misoli: A-B, B-C, C-D, D-A
        names: L.slice(0, 4),
        pos: [[90, 70], [310, 70], [310, 270], [90, 270]],
        edges: [[0, 1], [1, 2], [2, 3], [3, 0]]
    };
    const TYPES = {
        "Yönaltirilmagan": { ...SQUARE, edges: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2]], text: "Qirra ikki tomonlama: A–B bölsa, B–A ham bor. Tugun darajasi — unga ulangan qirralar soni." },
        "Yönaltirilgan": { ...SQUARE, directed: true, edges: [[0, 1], [1, 2], [2, 0], [3, 0], [2, 3]], text: "Har bir qirraning yönalişi bor. Kiriş darajasi — kirayotgan, çiqiş darajasi — çiqayotgan strelkalar soni." },
        "Vaznli": { ...SQUARE, edges: [[0, 1, 4], [1, 2, 2], [2, 3, 7], [3, 0, 1], [0, 2, 5]], text: "Har bir qirraga vazn (masofa, vaqt, narx) biriktirilgan. A→C: töğridan 5, B orqali 4+2=6, demak töğri yöl arzon." },
        "Atsiklik (DAG)": { ...SQUARE, directed: true, edges: [[0, 1], [0, 3], [1, 2], [3, 2], [0, 2]], text: "Sikl yöq: strelkalar böylab yurib boşlanğiç tugunga qaytib bölmaydi. Fanlar ketma-ketligi, loyiha vazifalari şunday modellaştiriladi." }
    };

    const neighbors = (g, u) => g.edges
        .flatMap(([a, b, w]) => a === u ? [[b, w]] : (!g.directed && b === u ? [[a, w]] : []))
        .sort((x, y) => x[0] - y[0]);

    function drawGraph(g, state = {}) {
        const { nodes = {}, edges = {}, labels = {} } = state;
        const R = 22;
        let out = `<svg class="viz-svg" viewBox="0 0 480 370" role="img" aria-label="Graf">
            <defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="viz-arrow"/></marker></defs>`;
        g.edges.forEach(([a, b, w]) => {
            const [x1, y1] = g.pos[a], [x2, y2] = g.pos[b];
            const d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d;
            const cls = edges[`${a}-${b}`] || (!g.directed && edges[`${b}-${a}`]) || "";
            out += `<line class="viz-edge ${cls}" x1="${x1 + ux * R}" y1="${y1 + uy * R}" x2="${x2 - ux * R}" y2="${y2 - uy * R}" ${g.directed ? 'marker-end="url(#arr)"' : ""}/>`;
            if (w !== undefined) {
                const mx = x1 + (x2 - x1) * 0.45 - uy * 13, my = y1 + (y2 - y1) * 0.45 + ux * 13;
                out += `<text class="viz-weight" x="${mx}" y="${my}">${w}</text>`;
            }
        });
        g.names.forEach((n, i) => {
            const [x, y] = g.pos[i];
            out += `<g class="viz-node ${nodes[i] || ""}"><circle cx="${x}" cy="${y}" r="${R}"/><text x="${x}" y="${y}">${n}</text></g>`;
            if (labels[i] !== undefined) out += `<text class="viz-label" x="${x}" y="${y + R + 15}">${labels[i]}</text>`;
        });
        return out + "</svg>";
    }

    const table = (head, rows, hi = () => "") => `<div class="viz-scroll"><table class="viz-table"><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr>${rows.map((r, i) => `<tr>${r.map((c, j) => j === 0 ? `<th>${c}</th>` : `<td class="${hi(i, j - 1)}">${c}</td>`).join("")}</tr>`).join("")}</table></div>`;
    const chips = (title, list) => `<div class="viz-chips"><b>${title}:</b> ${list.length ? list.map(x => `<span>${esc(x)}</span>`).join("") : "<em>böş</em>"}</div>`;

    // ---------- Qadamlar generatorlari: har biri [{msg, html}] qaytaradi ----------
    function bfsSteps(start) {
        const g = SEARCH, visited = new Set([start]), q = [start], order = [], tree = {}, done = {}, steps = [];
        const snap = (msg, cur) => {
            const nodes = {};
            visited.forEach(v => nodes[v] = "frontier");
            Object.keys(done).forEach(v => nodes[v] = "done");
            if (cur !== undefined) nodes[cur] = "current";
            steps.push({ msg, html: drawGraph(g, { nodes, edges: { ...tree } }) + chips("Navbat (boşi çapda)", q.map(v => g.names[v])) + chips("Tartib", order.map(v => g.names[v])) });
        };
        snap(`${g.names[start]} navbatga qöyildi va belgilandi.`);
        while (q.length) {
            const u = q.shift(); order.push(u);
            snap(`${g.names[u]} navbat boşidan olindi.`, u);
            const added = [];
            neighbors(g, u).forEach(([v]) => {
                if (!visited.has(v)) { visited.add(v); q.push(v); tree[`${u}-${v}`] = "used"; added.push(g.names[v]); }
            });
            done[u] = 1;
            snap(added.length ? `${g.names[u]} ning körilmagan qöşnilari navbatga qöşildi: ${added.join(", ")}.` : `${g.names[u]} da yangi qöşni yöq.`, u);
        }
        snap(`Tugadi. BFS tartibi: ${order.map(v => g.names[v]).join(" ")}`);
        return steps;
    }

    function dfsSteps(start) {
        const g = SEARCH, visited = new Set([start]), st = [start], order = [start], tree = {}, steps = [];
        const snap = (msg) => {
            const nodes = {};
            visited.forEach(v => nodes[v] = "done");
            st.forEach(v => nodes[v] = "frontier");
            if (st.length) nodes[st[st.length - 1]] = "current";
            steps.push({ msg, html: drawGraph(g, { nodes, edges: { ...tree } }) + chips("Stek (tepasi öngda)", st.map(v => g.names[v])) + chips("Tartib", order.map(v => g.names[v])) });
        };
        snap(`${g.names[start]} körildi va stekka qöyildi.`);
        while (st.length) {
            const u = st[st.length - 1];
            const next = neighbors(g, u).find(([v]) => !visited.has(v));
            if (next) {
                const v = next[0];
                visited.add(v); st.push(v); order.push(v); tree[`${u}-${v}`] = "used";
                snap(`${g.names[u]} dan körilmagan birinçi qöşni ${g.names[v]} ga ötamiz.`);
            } else {
                st.pop();
                snap(`${g.names[u]} — berk köça, stekdan çiqarib orqaga qaytamiz.`);
            }
        }
        snap(`Tugadi. DFS tartibi: ${order.map(v => g.names[v]).join(" ")}`);
        return steps;
    }

    function dijkstraSteps(start) {
        const g = WEIGHTED, n = g.names.length, dist = Array(n).fill(Infinity), prev = Array(n).fill(-1), done = new Set(), steps = [];
        dist[start] = 0;
        const fmt = d => d === Infinity ? "∞" : d;
        const path = t => { const p = []; for (let v = t; v !== -1; v = prev[v]) p.unshift(g.names[v]); return dist[t] === Infinity ? "yöq" : p.join("→"); };
        const snap = (msg, cur, edge) => {
            const nodes = {}, edges = {}, labels = {};
            done.forEach(v => nodes[v] = "done");
            if (cur !== undefined) nodes[cur] = "current";
            prev.forEach((p, v) => { if (p >= 0) edges[`${p}-${v}`] = "used"; });
            if (edge) edges[edge] = "active";
            dist.forEach((d, i) => labels[i] = fmt(d));
            steps.push({ msg, html: drawGraph(g, { nodes, edges, labels }) + table(["Uç", "Masofa", "Yöl", "Holat"], g.names.map((nm, i) => [nm, fmt(dist[i]), path(i), done.has(i) ? "✓ tayyor" : "kutmoqda"])) });
        };
        snap(`dist[${g.names[start]}] = 0, qolgan barçasi ∞.`);
        for (;;) {
            let u = -1;
            for (let i = 0; i < n; i++) if (!done.has(i) && dist[i] < Infinity && (u < 0 || dist[i] < dist[u])) u = i;
            if (u < 0) break;
            snap(`Körilmaganlar içida eng kiçik masofali uç: ${g.names[u]} (${dist[u]}).`, u);
            neighbors(g, u).forEach(([v, w]) => {
                const nd = dist[u] + w, old = fmt(dist[v]);
                const better = nd < dist[v];
                if (better) { dist[v] = nd; prev[v] = u; }
                snap(`${g.names[u]}→${g.names[v]}: ${dist[u]} + ${w} = ${nd}. ` + (better ? `${old} dan kiçik, yangilandi.` : `${old} dan kiçik emas, özgarmaydi.`), u, `${u}-${v}`);
            });
            done.add(u);
        }
        snap("Tugadi. Borib bölmaydigan uçlar ∞ bölib qoladi.");
        return steps;
    }

    function floydSteps() {
        const g = WEIGHTED, n = g.names.length;
        const d = g.names.map((_, i) => g.names.map((_, j) => i === j ? 0 : Infinity));
        g.edges.forEach(([a, b, w]) => d[a][b] = w);
        const steps = [];
        const snap = (msg, k, cell) => {
            const nodes = {};
            if (k !== undefined) nodes[k] = "current";
            if (cell) { nodes[cell[0]] = "frontier"; nodes[cell[1]] = "frontier"; }
            steps.push({ msg, html: drawGraph(g, { nodes }) + table(["", ...g.names], d.map((r, i) => [g.names[i], ...r.map(x => x === Infinity ? "∞" : x)]), (i, j) => cell && cell[0] === i && cell[1] === j ? "hit" : (i === k || j === k ? "cross" : "")) });
        };
        snap("Boşlanğiç matritsa: faqat töğridan-töğri qirralar.");
        for (let k = 0; k < n; k++) {
            snap(`k = ${g.names[k]}: endi yöllar ${g.names[k]} orqali ham ötişi mumkin.`, k);
            for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
                const nd = d[i][k] + d[k][j];
                if (nd < d[i][j]) {
                    const old = d[i][j] === Infinity ? "∞" : d[i][j];
                    d[i][j] = nd;
                    snap(`${g.names[i]}→${g.names[j]}: ${g.names[k]} orqali ${d[i][k]} + ${d[k][j]} = ${nd} (oldin ${old}).`, k, [i, j]);
                }
            }
        }
        snap("Tugadi: barça juftliklar uçun eng qisqa masofalar tayyor.");
        return steps;
    }

    function matrixSteps(asList) {
        const g = SQUARE, n = g.names.length;
        const m = g.names.map(() => Array(n).fill(0));
        const lists = g.names.map(() => []);
        const steps = [];
        const view = (edge, msg) => {
            const nodes = {}, edges = {};
            if (edge) { nodes[edge[0]] = "current"; nodes[edge[1]] = "current"; edges[`${edge[0]}-${edge[1]}`] = "active"; }
            const data = asList
                ? `<div class="viz-adj">${lists.map((l, i) => `<div><b>${g.names[i]}</b> → ${l.map(v => `<span>${g.names[v]}</span>`).join(" → ") || "∅"}</div>`).join("")}</div>`
                : table(["", ...g.names], m.map((r, i) => [g.names[i], ...r]), (i, j) => edge && ((i === edge[0] && j === edge[1]) || (i === edge[1] && j === edge[0])) ? "hit" : "");
            steps.push({ msg, html: drawGraph(g, { nodes, edges }) + data });
        };
        view(null, asList ? "Har bir uç uçun böş qöşnilar röyxati." : "4×4 matritsa nollar bilan töldirilgan.");
        g.edges.forEach(([a, b]) => {
            m[a][b] = m[b][a] = 1; lists[a].push(b); lists[b].push(a);
            view([a, b], asList ? `Qirra ${g.names[a]}–${g.names[b]}: ikkala röyxatga ham qöşildi.` : `Qirra ${g.names[a]}–${g.names[b]}: a[${a}][${b}] = a[${b}][${a}] = 1.`);
        });
        view(null, asList ? "Xotira: O(V + E). Siyrak graflar uçun tejamli." : "Matritsa simmetrik. Xotira: O(V²), qirrani tekşiriş O(1).");
        return steps;
    }

    function typeSteps() {
        return Object.entries(TYPES).map(([name, g]) => {
            const deg = g.names.map((nm, i) => g.directed
                ? [nm, g.edges.filter(e => e[1] === i).length, g.edges.filter(e => e[0] === i).length]
                : [nm, g.edges.filter(e => e[0] === i || e[1] === i).length]);
            return { msg: `${name} graf. ${g.text}`, html: drawGraph(g) + table(g.directed ? ["Uç", "Kiriş", "Çiqiş"] : ["Uç", "Daraja"], deg) };
        });
    }

    function sumSteps(n) {
        const stack = [], steps = [];
        const snap = msg => steps.push({ msg, html: `<div class="viz-stack">${stack.map(f => `<div class="${f.ret !== undefined ? "ret" : ""}">Sum(${f.n})${f.ret !== undefined ? " = " + f.ret : " — kutmoqda"}</div>`).reverse().join("") || "<em>Stek böş</em>"}</div>` });
        (function sum(k) {
            stack.push({ n: k }); snap(`Sum(${k}) çaqirildi.`);
            const res = k === 1 ? 1 : k + sum(k - 1);
            stack[stack.length - 1].ret = res;
            snap(k === 1 ? "Asosiy holat: Sum(1) = 1." : `Sum(${k}) = ${k} + ${res - k} = ${res} qaytadi.`);
            stack.pop();
            return res;
        })(n);
        snap(`Natija: 1 dan ${n} gaça yiğindi = ${n * (n + 1) / 2}.`);
        return steps;
    }

    function anagramSteps(word) {
        const a = word.split(""), size = a.length, found = [], steps = [];
        const snap = (msg, from) => steps.push({ msg, html: `<div class="viz-letters">${a.map((c, i) => `<span class="${from !== undefined && i >= from ? "on" : ""}">${esc(c)}</span>`).join("")}</div>` + chips(`Topilgan anagrammalar (${found.length})`, found) });
        function rotate(ns) {
            const p = size - ns;
            a.push(a.splice(p, 1)[0]);
        }
        snap(`Boşlanğiç söz: ${word}`);
        (function anagram(ns) {
            if (ns === 1) return;
            for (let j = 0; j < ns; j++) {
                anagram(ns - 1);
                if (ns === 2) { found.push(a.join("")); snap(`Anagramma yozildi: ${a.join("")}`, size - ns); }
                rotate(ns);
                snap(`Oxirgi ${ns} ta harf siklik siljitildi (rotate).`, size - ns);
            }
        })(size);
        snap(`Tugadi: ${found.length} ta anagramma (${size}!).`);
        return steps;
    }

    // Ma'ruzadagi daraxt: A(B(E), C, D(F, G, H, J))
    const KIDS = { A: ["B", "C", "D"], B: ["E"], D: ["F", "G", "H", "J"] };
    const TPOS = { A: [240, 40], B: [90, 140], C: [200, 140], D: [350, 140], E: [90, 240], F: [260, 240], G: [320, 240], H: [380, 240], J: [440, 240] };
    function treeSteps(mode) {
        const names = Object.keys(TPOS);
        const g = { names, pos: names.map(n => TPOS[n]), directed: false, edges: Object.entries(KIDS).flatMap(([p, ks]) => ks.map(k => [names.indexOf(p), names.indexOf(k)])) };
        const order = [], steps = [];
        const snap = (msg, cur, queue) => {
            const nodes = {};
            order.forEach(v => nodes[names.indexOf(v)] = "done");
            if (cur) nodes[names.indexOf(cur)] = "current";
            steps.push({ msg, html: drawGraph(g, { nodes }) + (queue ? chips("Navbat", queue) : "") + chips("Tartib", order) });
        };
        snap(mode === "pre" ? "Preorder: avval tugun, keyin bolalari." : mode === "post" ? "Postorder: avval bolalari, keyin tugun." : "Level order: daraja-daraja, navbat yordamida.");
        const visit = v => { order.push(v); snap(`${v} qayd etildi.`, v); };
        if (mode === "level") {
            const q = ["A"];
            while (q.length) { const v = q.shift(); visit(v); q.push(...(KIDS[v] || [])); snap(`${v} ning bolalari navbatga qöşildi.`, v, [...q]); }
        } else {
            (function walk(v) {
                if (mode === "pre") visit(v);
                (KIDS[v] || []).forEach(walk);
                if (mode === "post") visit(v);
            })("A");
        }
        snap(`Tugadi: ${order.join(" ")}`);
        return steps;
    }

    // ---------- Mavzu → boşqaruv elementlari ----------
    const nodeOptions = g => g.names.map((n, i) => [i, n]);
    const VIZ = {
        graph_intro: { build: typeSteps },
        adj_matrix: { build: () => matrixSteps(false) },
        adj_list: { build: () => matrixSteps(true) },
        bfs: { label: "Boşlanğiç uç", options: nodeOptions(SEARCH), build: v => bfsSteps(+v) },
        dfs: { label: "Boşlanğiç uç", options: nodeOptions(SEARCH), build: v => dfsSteps(+v) },
        dijkstra: { label: "Boşlanğiç uç", options: nodeOptions(WEIGHTED), build: v => dijkstraSteps(+v) },
        floyd_warshall: { build: floydSteps },
        sum_rec: { label: "n", options: [3, 4, 5, 6].map(n => [n, n]), build: v => sumSteps(+v) },
        anagram: { label: "Söz", options: ["cat", "dog", "kod", "olma"].map(w => [w, w]), build: anagramSteps },
        general_tree: { label: "Ötiş turi", options: [["pre", "Preorder"], ["post", "Postorder"], ["level", "Level order"]], build: treeSteps }
    };

    // ---------- Yangi mavzular ----------
    const T = (uz, en, ru) => ({ uz, en, ru });
    const same = s => ({ uz: s, en: s, ru: s });
    const theory = (title, concept, applications, time, space, steps) => ({
        title, concept: same(concept), applications: same(applications),
        complexity: { timeBest: time, timeAvg: time, timeWorst: time, space, notes: same("") },
        steps: same(steps), pros: same([]), cons: same([])
    });
    const cat = id => DSA_TOPICS.find(t => t.id === id);
    const add = (catId, topic, at) => {
        const list = cat(catId).subtopics;
        list.splice(at === undefined ? list.length : at, 0, topic);
    };
    const C = window.EXTRA_CODES;

    add("graphs", { id: "graph_intro", type: "viz", title: T("Graf va uning turlari", "Graph types", "Виды графов"), desc: T("Graf — uçlar (vertices) va ularni boğlovçi qirralar (edges) töplami. Turlarini «Keyingi» tugmasi bilan köring.", "A graph is a set of vertices and edges.", "Граф — множество вершин и рёбер."), code: same(C.adj_matrix) }, 0);
    add("recursion", { id: "sum_rec", type: "viz", title: T("Yiğindi (çaqiruv steki)", "Recursive sum", "Рекурсивная сумма"), desc: T("Sum(n) = n + Sum(n-1). Çaqiruvlar stekda qanday yiğilib, qaytişini kuzating.", "Watch the call stack of a recursive sum.", "Стек вызовов рекурсивной суммы."), code: same(C.sum_rec) }, 0);
    add("recursion", { id: "anagram", type: "viz", title: T("Anagrammalar", "Anagrams", "Анаграммы"), desc: T("Söz harflarining barça örin almaştirişlari: rekursiya va siklik siljitiş.", "All permutations of a word using recursion and rotation.", "Все перестановки букв слова."), code: same(C.anagram) });
    add("non_binary_tree", { id: "general_tree", type: "viz", title: T("Daraxtni aylanib ötiş", "General tree traversal", "Обход дерева"), desc: T("Har bir tugunda istalgança bola bölişi mumkin. Bolalar «eng çap bola + öng aka-uka» körsatkiçlari bilan saqlanadi.", "Each node may have any number of children (first child / next sibling).", "Узел может иметь любое число потомков."), code: same(C.general_tree) }, 0);

    ["adj_matrix", "adj_list", "bfs", "dfs", "dijkstra", "floyd_warshall"].forEach(id => {
        const s = cat("graphs").subtopics.find(x => x.id === id);
        s.type = "viz";
        if (C[id]) s.code = same(C[id]);
    });

    DSA_THEORY.graph_intro = theory(T("Graflar: asosiy tuşunçalar", "Graph basics", "Основы графов"),
        "Graf G = (V, E): V — uçlar töplami, E — qirralar töplami. Yöl — qirralar bilan ketma-ket boğlangan uçlar; sikl — boşlangan uçiga qaytadigan yöl. Tugun darajasi — unga ulangan qirralar soni (yönaltirilgan grafda kiriş va çiqiş darajasi alohida).",
        "Ijtimoiy tarmoqlar (odam — uç, döstlik — qirra), xaritalar, veb-sahifalar orasidagi havolalar, kompyuter tarmoqlari.",
        "—", "O(V²) yoki O(V + E)", ["Uçlar va qirralarni aniqlang.", "Yönaliş va vazn bor-yöqligini belgilang.", "Mos tasvirlaş usulini tanlang: matritsa yoki röyxat."]);
    DSA_THEORY.sum_rec = theory(T("Rekursiv yiğindi", "Recursive sum", "Рекурсивная сумма"),
        "Rekursiv funksiya özini kiçikroq argument bilan çaqiradi. Har bir çaqiruv stekda alohida kadr oladi va içki çaqiruv natijasini kutadi.",
        "Rekursiyani tuşuniş uçun asos: daraxtlar, böl-va-hukmronlik algoritmlari.",
        "O(n)", "O(n)", ["Asosiy holat: n = 1 bölsa 1 qaytariladi.", "Aks holda n + Sum(n - 1).", "Natijalar teskari tartibda qaytadi."]);
    DSA_THEORY.anagram = theory(T("Anagrammalar", "Anagrams", "Анаграммы"),
        "n harfli sözning n! ta örin almaştirişi bor. Algoritm öngdagi n-1 harf uçun anagrammalarni quradi, keyin n ta harfni siljitadi va buni n marta takrorlaydi.",
        "Örin almaştirişlarni sanaş, perebor (brute force) masalalari.",
        "O(n · n!)", "O(n)", ["newSize = 1 bölsa qaytamiz.", "newSize - 1 harf uçun rekursiv çaqiruv.", "Ikki harf qolganda sözni çiqaramiz.", "Oxirgi newSize harfni siljitamiz."]);
    DSA_THEORY.general_tree = theory(T("No-binar daraxtlar", "General trees", "Деревья общего вида"),
        "Umumiy daraxtda tugun bolalari soni çeklanmagan. Eng qulay tasvir: har tugunda eng çap bola va öng aka-uka körsatkiçi (ikki boğlamli variantda eng öng bola va çap aka-uka ham).",
        "Fayl tizimi, tashkilot tuzilmasi, HTML/XML hujjat daraxti.",
        "O(n)", "O(n)", ["Preorder: tugun, keyin bolalari çapdan öngga.", "Postorder: bolalari, keyin tugun.", "Level order: navbat yordamida daraja-daraja."]);

    // ---------- Pleyer ----------
    let steps = [], pos = 0, timer = null;
    const stop = () => { clearInterval(timer); timer = null; const b = document.getElementById("vizPlay"); if (b) b.textContent = "▶ Avto"; };
    function show(i) {
        pos = Math.max(0, Math.min(steps.length - 1, i));
        const box = document.getElementById("visualization");
        box.innerHTML = `<div class="viz-wrap"><div class="viz-msg" aria-live="polite"><b>${pos + 1} / ${steps.length}</b> ${esc(steps[pos].msg)}</div>${steps[pos].html}</div>`;
    }
    const current = () => getCurrentTopicAndSub().sub;
    function rebuild() {
        stop();
        const conf = VIZ[current().id], sel = document.getElementById("vizSelect");
        steps = conf.build(sel ? sel.value : undefined);
        show(0);
    }

    const baseControls = window.renderControls, baseInit = window.initVisualizer;
    window.renderControls = function () {
        stop();
        baseControls();
        const sub = current();
        if (!sub || sub.type !== "viz") return;
        const conf = VIZ[sub.id];
        const group = document.createElement("div");
        group.className = "viz-controls";
        group.innerHTML = (conf.options ? `<label for="vizSelect">${conf.label}:</label><select id="vizSelect" class="ctrl-input wide">${conf.options.map(([v, t]) => `<option value="${v}">${t}</option>`).join("")}</select>` : "") +
            `<button class="btn-secondary" id="vizPrev">◀ Oldingi</button>
             <button class="btn-primary" id="vizNext">Keyingi ▶</button>
             <button class="btn-success" id="vizPlay">▶ Avto</button>
             <button class="btn-secondary" id="vizReset">⟲ Boşidan</button>`;
        document.getElementById("controlsBar").prepend(group);
        const on = (id, fn) => group.querySelector("#" + id).addEventListener("click", fn);
        on("vizPrev", () => { stop(); show(pos - 1); });
        on("vizNext", () => { stop(); show(pos + 1); });
        on("vizReset", rebuild);
        on("vizPlay", e => {
            if (timer) return stop();
            if (pos === steps.length - 1) show(0);
            e.currentTarget.textContent = "⏸ Pauza";
            timer = setInterval(() => {
                if (current().type !== "viz" || pos >= steps.length - 1) return stop();
                show(pos + 1);
            }, 1100);
        });
        const sel = group.querySelector("#vizSelect");
        if (sel) sel.addEventListener("change", rebuild);
    };
    window.initVisualizer = function () {
        const sub = current();
        if (sub && sub.type === "viz") { setStatus(""); rebuild(); }
        else baseInit();
    };

    // ---------- Materiallarni yangi mavzularga boğlaş ----------
    const link = (key, match, ids) => LECTURE_MATERIALS[key].codes.forEach(c => { if (c.name.includes(match)) c.subtopics = ids; });
    link("recursion", "Yiğindi", ["sum_rec"]);
    link("recursion", "Anagramma", ["anagram"]);
    link("graphs", "matritsa", ["graph_intro", "adj_matrix", "adj_list"]);

    if (currentCategory && cat(currentCategory)) renderSubNavbar();
})();

// Scrollbar yashirilgan mavzular qatorlari: sichqoncha ğildiragi bilan gorizontal aylantiriş va faol tabni körinadigan joyga çiqariş
(function () {
    document.querySelectorAll(".nav-level-1-wrapper, .nav-level-2-wrapper").forEach(w => {
        w.addEventListener("wheel", e => {
            if (w.scrollWidth <= w.clientWidth || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
            e.preventDefault();
            w.scrollLeft += e.deltaY;
        }, { passive: false });
        new MutationObserver(() => {
            const a = w.querySelector(".active");
            if (a) w.scrollTo({ left: a.offsetLeft - (w.clientWidth - a.offsetWidth) / 2, behavior: "smooth" });
        }).observe(w, { subtree: true, childList: true });
    });
})();
