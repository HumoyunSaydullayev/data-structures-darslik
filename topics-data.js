const DSA_TOPICS = [
    {
        "id": "lists",
        "title": {
            "uz": "Röyxatlar"
        },
        "icon": "📋",
        "subtopics": [
            {
                "id": "singly",
                "title": {
                    "uz": "Bir boğlamli röyxat"
                },
                "type": "linked_list",
                "listType": "singly",
                "desc": {
                    "uz": "Bir boğlamli röyxat — har bir tugun (Node) özida qiymat (data) va keyingi tugunga körsatkiçni (next) saqlaydigan çiziqli ma'lumotlar tuzilmasi. Boşiga, oxiriga qöşiş va öçiriş amallari töliq qöllab-quvvatlanadi."
                },
                "code": {
                    "uz": "// *********************************************************\n// 2-misol. Bir boğlamli röyxat ustida amallar (uzunlik, joylaştiriş, olib taşlaş)\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>   // cout uçun\nusing namespace std;\n\n// Bir boğlamli röyxat tuguni\nstruct Node {\n    int data;       // tugundagi qiymat\n    Node *next;     // keyingi tugunga körsatkiç\n};\n\n// Röyxatni bosib ötiş: tugunlar sonini hisoblaş\nint ListLength(Node *head) {\n    int count = 0;\n    Node *p = head;\n    while (p) {                   // har bir tugun uçun\n        count++;                  // hisoblagiçni oşiramiz\n        p = p->next;              // keyingi tugunga ötamiz\n    }\n    return count;\n}\n\n// Röyxatni ekranga çiqariş\nvoid Print(Node *head) {\n    Node *p = head;\n    while (p) {\n        cout << p->data << \" \";\n        p = p->next;\n    }\n    cout << endl;\n}\n\n// pos-öringa yangi tugun joylaştiriş (pos = 1 bölsa, röyxat boşiga)\nvoid InsertNodeLL(Node *&head, int d, int pos) {   // *& : head ning özi özgarişi mumkin\n    int k = 1;\n    Node *p, *q, *newNode;\n    newNode = new Node;           // yangi tugun uçun xotira ajratamiz\n    newNode->data = d;            // qiymatni yozamiz\n    p = head;\n    if (pos == 1) {               // röyxat boşiga joylaştiriş\n        newNode->next = p;        // yangi tugun eski boşga ulanadi\n        head = newNode;           // yangi tugun endi röyxat boşi\n    } else {                      // röyxat örtasiga yoki oxiriga joylaştiriş\n        while ((p != 0) && (k < pos)) {\n            k++; q = p; p = p->next;   // q: pos-örindan oldingi tugun\n        }\n        q->next = newNode;        // oldingi tugun yangi tugunga ulanadi\n        newNode->next = p;        // yangi tugun keyingi tugunga ulanadi\n    }\n}\n\n// pos-örindagi tugunni olib taşlaş (pos röyxat uzunligidan oşmasligi kerak)\nvoid DeleteNodeLL(Node *&head, int pos) {\n    int k = 1;\n    Node *p, *q;\n    p = head;\n    if (pos == 1) {               // röyxat boşini olib taşlaş\n        head = head->next;        // boş keyingi tugunga ötadi\n        delete p;\n    } else {\n        while ((p != 0) && (k < pos)) {\n            k++; q = p; p = p->next;   // q: öçiriladigan tugundan oldingisi\n        }\n        q->next = p->next;        // oldingi tugun keyingisiga ulanadi\n        delete p;                 // tugunni öçiramiz\n    }\n}\n\n// Röyxatdagi barça tugunlarni olib taşlaş\nvoid DeleteLL(Node *&head) {      // *& : head 0 bölişi çaqiruvçiga ham ta'sir qiladi\n    Node *p, *q;\n    p = head;\n    while (p) {\n        q = p->next;              // keyingi tugunni eslab qolamiz\n        delete p;                 // joriy tugunni öçiramiz\n        p = q;\n    }\n    head = 0;                     // röyxat böş\n}\n\nint main() {\n    Node *head = 0;               // böş röyxat\n\n    InsertNodeLL(head, 30, 1);    // 30\n    InsertNodeLL(head, 20, 1);    // 20 30\n    InsertNodeLL(head, 10, 1);    // 10 20 30\n    InsertNodeLL(head, 15, 2);    // 10 15 20 30   (2-öringa)\n    InsertNodeLL(head, 40, 5);    // 10 15 20 30 40 (oxiriga)\n    Print(head);                  // 10 15 20 30 40\n    cout << ListLength(head) << endl;   // 5\n\n    DeleteNodeLL(head, 1);        // boşini olib taşlaymiz: 15 20 30 40\n    DeleteNodeLL(head, 3);        // 3-tugunni (30) olib taşlaymiz: 15 20 40\n    Print(head);                  // 15 20 40\n\n    DeleteLL(head);               // barça xotirani böşatamiz\n    cout << ListLength(head) << endl;   // 0\n    return 0;\n}"
                }
            },
            {
                "id": "doubly",
                "title": {
                    "uz": "Ikki boğlamli röyxat"
                },
                "type": "linked_list",
                "listType": "doubly",
                "desc": {
                    "uz": "Ikki boğlamli röyxat — har bir tugun ham keyingi (next), ham oldingi (prev) tugunga körsatkiçga ega. Bu ikki tomonlama (oldinga va orqaga) harakatlaniş imkonini beradi."
                },
                "code": {
                    "uz": "// *********************************************************\n// 4-misol. Ikki boğlamli röyxat ustida amallar (joylaştiriş va olib taşlaş)\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>   // cout uçun\nusing namespace std;\n\n// Ikki boğlamli röyxat tuguni\nstruct DlistNode {\n    int data;             // tugundagi qiymat\n    DlistNode *next;      // keyingi tugunga körsatkiç\n    DlistNode *prev;      // oldingi tugunga körsatkiç\n};\n\n// Röyxatni boşidan oxiriga qarab çiqariş\nvoid PrintForward(DlistNode *head) {\n    for (DlistNode *p = head; p; p = p->next)\n        cout << p->data << \" \";\n    cout << endl;\n}\n\n// Röyxatni oxiridan boşiga qarab çiqariş\nvoid PrintBackward(DlistNode *tail) {\n    for (DlistNode *p = tail; p; p = p->prev)\n        cout << p->data << \" \";\n    cout << endl;\n}\n\n// Ikki boğlamli röyxat boşiga tugun joylaştiriş\nvoid InsertHeadNodeDL(DlistNode *&head, int d) {\n    DlistNode *newNode = new DlistNode;\n    newNode->data = d;\n    newNode->next = head;         // yangi tugun eski boşga ulanadi\n    newNode->prev = 0;            // yangi boşning oldida tugun yöq\n    head->prev = newNode;         // eski boş orqaga yangi tugunga ulanadi\n    head = newNode;               // yangi tugun endi röyxat boşi\n    return;\n}\n\n// Ikki boğlamli röyxat oxiriga tugun joylaştiriş\nvoid InsertTailNodeDL(DlistNode *&tail, int d) {\n    DlistNode *newNode = new DlistNode;\n    newNode->data = d;\n    newNode->next = 0;            // yangi oxirgi tugundan keyin tugun yöq\n    newNode->prev = tail;         // yangi tugun orqaga eski oxirgiga ulanadi\n    tail->next = newNode;         // eski oxirgi yangi tugunga ulanadi\n    tail = newNode;               // yangi tugun endi röyxat oxiri\n    return;\n}\n\n// Ikki boğlamli röyxat örtasiga yangi tugun joylaştiriş\nvoid InsertPosNodeDL(DlistNode *head, int d, int pos) {\n    int k = 1;\n    DlistNode *p = head;\n    DlistNode *newNode = new DlistNode;\n    newNode->data = d;\n    while (k < pos) { k++; p = p->next; }   // pos-örindagi tugunga boramiz\n    newNode->next = p->next;      // yangi tugun keyingisiga ulanadi\n    newNode->prev = p;            // yangi tugun orqaga p ga ulanadi\n    p->next->prev = newNode;      // keyingi tugun orqaga yangi tugunga ulanadi\n    p->next = newNode;            // p oldinga yangi tugunga ulanadi\n    return;\n}\n\n// Ikki boğlamli röyxatning boş tugunini olib taşlaş\nvoid DeleteHeadNodeDL(DlistNode *&head) {\n    DlistNode *tmp = head;        // öçiriladigan tugunni eslab qolamiz\n    head = head->next;            // boş keyingi tugunga ötadi\n    head->prev = 0;               // yangi boşning oldida tugun yöq\n    delete tmp;\n    return;\n}\n\n// Ikki boğlamli röyxatning oxirgi tugunini olib taşlaş\nvoid DeleteTailNodeDL(DlistNode *&tail) {\n    DlistNode *tmp = tail;        // öçiriladigan tugunni eslab qolamiz\n    tail = tail->prev;            // oxirgi tugun bitta orqaga suriladi\n    tail->next = 0;               // yangi oxirgidan keyin tugun yöq\n    delete tmp;\n    return;\n}\n\n// Ikki boğlamli röyxatning berilgan pozitsiyadagi tugunini olib taşlaş (faqat örtadagi tugun uçun)\nvoid DeletePosNodeDL(DlistNode *head, int pos) {\n    int k = 1;\n    DlistNode *tmp = head;\n    while (k < pos) { k++; tmp = tmp->next; }   // pos-örindagi tugunga boramiz\n    tmp->prev->next = tmp->next;  // oldingi tugun keyingisiga ulanadi\n    tmp->next->prev = tmp->prev;  // keyingi tugun oldingisiga ulanadi\n    delete tmp;\n    return;\n}\n\nint main() {\n    DlistNode *head = new DlistNode;   // birinçi tugun\n    head->data = 20;\n    head->next = head->prev = 0;\n    DlistNode *tail = head;            // bitta tugun bölgani uçun boşi ham, oxiri ham şu\n\n    InsertHeadNodeDL(head, 10);        // 10 20\n    InsertTailNodeDL(tail, 30);        // 10 20 30\n    InsertTailNodeDL(tail, 40);        // 10 20 30 40\n    InsertPosNodeDL(head, 25, 2);      // 2-tugun (20) dan keyin: 10 20 25 30 40\n    PrintForward(head);                // 10 20 25 30 40\n    PrintBackward(tail);               // 40 30 25 20 10\n\n    DeletePosNodeDL(head, 3);          // 3-tugun (25) olib taşlanadi: 10 20 30 40\n    DeleteHeadNodeDL(head);            // 20 30 40\n    DeleteTailNodeDL(tail);            // 20 30\n    PrintForward(head);                // 20 30\n    PrintBackward(tail);               // 30 20\n\n    // Xotirani böşatiş\n    while (head) {\n        DlistNode *tmp = head->next;\n        delete head;\n        head = tmp;\n    }\n    return 0;\n}\n"
                }
            }
        ]
    },
    {
        "id": "stack",
        "title": {
            "uz": "Stek"
        },
        "icon": "📚",
        "subtopics": [
            {
                "id": "static_stack",
                "title": {
                    "uz": "Statik massiv asosida"
                },
                "type": "stack",
                "desc": {
                    "uz": "LIFO (Last In First Out) prinsipi: oxirgi kirgan element birinçi bölib çiqadi. Statik massivda ölçam çeklangan böladi."
                },
                "code": {
                    "uz": "// *********************************************************\n// 1-misol. Statik massiv asosida stek (stack) ma'lumotlar tuzilmasi\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>   // cout (ekranga çiqariş) uçun\n#include <climits>    // INT_MIN (xatolik belgisi sifatida) uçun\nusing namespace std;\n\n#define MAXSIZE 10    // stekning maksimal siğimi (10 ta joy)\n\n// Stek strukturasi: statik massiv asosida\nstruct ArrStack {\n    int size;         // maksimal siğim (neçta joy bor)\n    int top;          // tepadagi elementning INDEKSI (böş bölsa -1)\n    int st[MAXSIZE];  // elementlar saqlanadigan massiv\n};\n\n// Böş stek yaratiş\nArrStack CreateStack() {\n    ArrStack S;\n    S.size = MAXSIZE; // siğimni belgilaymiz\n    S.top = -1;       // -1 = hozirça heç qanday element yöq\n    return S;\n}\n\n// Stek böşmi? (top -1 bölsa, element yöq)\nbool IsEmptyStack(ArrStack S) { return S.top == -1; }\n\n// Stek tölami? (top oxirgi indeksda bölsa: size - 1)\nbool IsFullStack(ArrStack S)  { return S.top == S.size - 1; }\n\n// Stekka element qöşiş\nvoid Push(ArrStack &S, int d) {   // & orqali original stek özgaradi\n    if (IsFullStack(S))\n        cout << \"stek to'la\\n\";   // overflow: joy qolmagan\n    else\n        S.st[++S.top] = d;        // avval top ni 1 ga oşiramiz, keyin d ni yozamiz\n}\n\n// Stekdan tepadagi elementni olib taşlaş va qiymatini qaytariş\nint Pop(ArrStack &S) {\n    if (IsEmptyStack(S)) {\n        cout << \"stek bo'sh\\n\";   // underflow: olinadigan element yöq\n        return INT_MIN;           // xatolik belgisi\n    }\n    return S.st[S.top--];         // avval qiymatni qaytaramiz, keyin top ni 1 ga kamaytiramiz\n}\n\n// Stekdagi elementlar soni (top indeks, şuning uçun +1)\nint Size(ArrStack S) { return S.top + 1; }\n\n// Tepadagi elementni öçirmasdan faqat köriş (peek)\nint Top(ArrStack S) {\n    if (IsEmptyStack(S)) {\n        cout << \"stek bo'sh\\n\";\n        return INT_MIN;           // xatolik belgisi\n    }\n    return S.st[S.top];           // top indeksidagi qiymat\n}\n\nint main() {\n    ArrStack S = CreateStack();   // böş stek yaratildi\n\n    Push(S, 5);                   // stek: [5]\n    Push(S, 8);                   // stek: [5, 8]\n    Push(S, 3);                   // stek: [5, 8, 3]\n\n    cout << Pop(S) << endl;       // 3 ni olib taşlaydi va çiqaradi -> stek: [5, 8]\n    cout << Top(S) << endl;       // 8 (tepadagi element, öçirilmaydi)\n    cout << Size(S) << endl;      // 2 (ikkita element bor)\n}"
                }
            },
            {
                "id": "dynamic_stack",
                "title": {
                    "uz": "Dinamik massiv asosida"
                },
                "type": "stack",
                "desc": {
                    "uz": "Dinamik stekda massiv tölganda uning siğimi 2 barobar avtomatik kengaytiriladi. Xotira çegarasi deyarli bölmaydi."
                },
                "code": {
                    "uz": "// *********************************************************\n// 2-misol. Dinamik massiv asosida stek (stack) ma'lumotlar tuzilmasi\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>   // cout uçun\n#include <climits>    // INT_MIN uçun\nusing namespace std;\n\n// Stek strukturasi: dinamik massiv asosida\nstruct DArrStack {\n    int size;   // massivning hozirgi siğimi (neçta joy bor)\n    int top;    // tepadagi elementning indeksi (böş bölsa -1)\n    int *st;    // dinamik massivga körsatkiç (xotira new bilan ajratiladi)\n};\n\n// Böş stek yaratiş\nDArrStack CreateStack() {\n    DArrStack S;\n    S.size = 1;          // boşlanğiç siğim: 1 ta joy\n    S.top = -1;          // stek böş\n    S.st = new int[1];   // 1 ta int uçun xotira ajratamiz\n    return S;\n}\n\n// Stek böşmi?\nbool IsEmptyStack(DArrStack S) {\n    return S.top == -1;\n}\n\n// Stek tölami? (top oxirgi indeksda bölsa)\nbool IsFullStack(DArrStack S) {\n    return S.top == S.size - 1;\n}\n\n// Stek siğimini 2 marta oşiriş\nvoid DoubleStack(DArrStack &S) {\n    int n = S.size * 2;                  // yangi siğim\n    int *dst = new int[n];               // yangi, kattaroq massiv\n    for (int i = 0; i < S.size; i++)     // eski elementlarning HAMMASINI köçiramiz\n        dst[i] = S.st[i];\n    S.size = n;                          // siğimni yangilaymiz\n    delete[] S.st;                       // eski massiv xotirasini böşatamiz\n    S.st = dst;                          // körsatkiçni yangi massivga ötkazamiz\n}\n\n// Stekka element qöşiş\nvoid Push(DArrStack &S, int d) {\n    if (IsFullStack(S))                  // joy qolmagan bölsa,\n        DoubleStack(S);                  // siğimni 2 marta oşiramiz\n    S.st[++S.top] = d;                   // avval top ni oşiramiz, keyin yozamiz\n}\n\n// Tepadagi elementni olib taşlaş va qiymatini qaytariş\nint Pop(DArrStack &S) {\n    if (IsEmptyStack(S)) {\n        cout << \"stek bo'sh\\n\";          // underflow\n        return INT_MIN;                  // xatolik belgisi\n    }\n    return S.st[S.top--];                // avval qaytaramiz, keyin top ni kamaytiramiz\n}\n\n// Elementlar soni (top indeks, şuning uçun +1)\nint Size(DArrStack S) {\n    return S.top + 1;\n}\n\n// Tepadagi elementni öçirmasdan köriş\nint Top(DArrStack S) {\n    if (IsEmptyStack(S)) {\n        cout << \"stek bo'sh\\n\";\n        return INT_MIN;\n    }\n    return S.st[S.top];\n}\n\n// Stekni öçiriş (xotirani qaytariş)\nvoid DeleteStack(DArrStack &S) {\n    if (S.st) delete[] S.st;             // dinamik massiv xotirasini böşatamiz\n    S.st = nullptr;                      // osilib qolgan körsatkiçdan saqlaniş\n    S.size = 0;\n    S.top = -1;\n}\n\n// Asosiy dastur\nint main() {\n    DArrStack ST = CreateStack();\n\n    for (int i = 1; i < 512; i *= 2)     // 1, 2, 4, ..., 256 (jami 9 ta)\n        Push(ST, i);\n\n    cout << Size(ST) << endl;            // 9\n\n    int n = Size(ST);                    // sonni oldindan saqlab olamiz\n    for (int i = 1; i <= n; i++)\n        cout << Pop(ST) << \" \";          // 256 128 64 ... 1\n    cout << \"size=\" << ST.size << endl;  // siğim: 16 (1→2→4→8→16)\n\n    cout << Pop(ST) << endl;             // stek böş: xabar va INT_MIN\n    DeleteStack(ST);\n    return 0;\n}"
                }
            },
            {
                "id": "linked_stack",
                "title": {
                    "uz": "Röyxat asosida"
                },
                "type": "stack",
                "desc": {
                    "uz": "Boğlamli röyxat asosida stek: elementlar boşiga qöşiladi (Puş) va boşidan olinadi (Pop). Heç qanday overflow bölmaydi."
                },
                "code": {
                    "uz": "// *********************************************************\n// 3-misol.Röyxat asosida stek (stack) ma'lumotlar tuzilmasi\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>   // cout uçun\n#include <climits>    // INT_MIN uçun\nusing namespace std;\n\n// Stek tuguni (boğlangan röyxat elementi)\nstruct Stack {\n    int data;       // tugundagi qiymat\n    Stack *next;    // keyingi (pastdagi) tugunga körsatkiç\n};\n\n// Stekka element qöşiş (röyxat boşiga)\nvoid Push(Stack *&top, int d) {   // *& : top ning özi özgaradi\n    Stack *tmp = new Stack;       // yangi tugun uçun xotira ajratamiz\n    tmp->data = d;                // qiymatni yozamiz\n    if (!top) tmp->next = 0;      // stek böş bölsa, keyingi tugun yöq\n    else tmp->next = top;         // aks holda eski tepaga ulaymiz\n    top = tmp;                    // yangi tugun endi tepa\n}\n\n// Stek böşmi?\nbool IsEmptyStack(Stack *top) {\n    return top == 0;              // top böş körsatkiç bölsa, stek böş\n}\n\n// Tepadagi elementni olib taşlaş va qiymatini qaytariş\nint Pop(Stack *&top) {\n    if (!top) return INT_MIN;     // stek böş: xatolik belgisi\n    Stack *tmp;\n    int data;\n    data = top->data;             // qiymatni saqlab olamiz\n    tmp = top;                    // öçiriladigan tugunni eslab qolamiz\n    top = top->next;              // tepani keyingi tugunga ötkazamiz\n    delete tmp;                   // eski tepa tugunni öçiramiz\n    return data;\n}\n\n// Tepadagi elementni öçirmasdan köriş\nint Top(Stack *top) {\n    if (!top) return INT_MIN;     // stek böş\n    return top->data;\n}\n\n// Butun stekni öçiriş (barça tugunlar xotirasini qaytariş)\nvoid DeleteStack(Stack *&top) {\n    Stack *tmp, *p;\n    p = top;\n    while (p) {                   // hamma tugun böylab yuramiz\n        tmp = p;                  // joriy tugunni eslab qolamiz\n        p = p->next;              // keyingisiga ötamiz\n        delete tmp;               // joriy tugunni öçiramiz\n    }\n    top = 0;                      // top ni böşatamiz (osilib qolmasligi uçun)\n}\n\n// Elementlar sonini hisoblaş (butun röyxatni aylanib çiqadi)\nint Size(Stack *top) {\n    int k = 0;\n    Stack *p = top;\n    while (p) {                   // har bir tugun uçun\n        k++;                      // hisoblagiçni oşiramiz\n        p = p->next;\n    }\n    return k;\n}\n\n// Stekni ekranga çiqariş (tepadan pastga)\nvoid Print(Stack *top) {\n    Stack *p = top;\n    while (p) {\n        cout << p->data << \" \";\n        p = p->next;\n    }\n    cout << endl;\n}\n\n// Asosiy dastur\nint main() {\n    Stack *ST = 0;                      // böş stek\n\n    for (int i = 1; i < 10; i++)\n        Push(ST, i * 2);                // 2, 4, 6, ..., 18 (jami 9 ta)\n\n    cout << Size(ST) << endl;           // 9\n    Print(ST);                          // 18 16 14 12 10 8 6 4 2\n\n    Pop(ST); Pop(ST);                   // 18 va 16 olib taşlanadi\n    Print(ST);                          // 14 12 10 8 6 4 2\n\n    DeleteStack(ST);                    // barça xotirani böşatamiz\n    return 0;\n}"
                }
            }
        ]
    },
    {
        "id": "queue",
        "title": {
            "uz": "Navbat va Dek"
        },
        "icon": "🔄",
        "subtopics": [
            {
                "id": "static_queue",
                "title": {
                    "uz": "Statik siklik navbat"
                },
                "type": "queue",
                "desc": {
                    "uz": "Statik siklik navbat — özgarmas ölçamli massiv asosida quriladi. (rear + 1) % SIZE va (front + 1) % SIZE siklik formulasi orqali massiv xotirasini böşagan örinlardan qayta töliq işlatadi."
                },
                "code": {
                    "uz": "// *********************************************************\n// 1-misol. Statik siklik massiv yordamida navbatni amalga oşiriş\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>   // cout uçun\n#include <climits>    // INT_MIN uçun\nusing namespace std;\n\n#define MAXSIZE 10    // navbatning maksimal siğimi\n\n// Siklik navbat strukturasi: statik massiv asosida\nstruct ArrayQueue {\n    int size;              // maksimal siğim\n    int front, back;       // boşi va oxiri indekslari (böş bölsa ikkalasi -1)\n    int array[MAXSIZE];    // elementlar massivi\n};\n\n// Böş navbat yaratiş\nArrayQueue CreateArrQueue() {\n    ArrayQueue S;\n    S.size = MAXSIZE;\n    S.front = S.back = -1;   // -1 = navbat böş\n    return S;\n}\n\n// Navbat böşmi?\nbool IsEmptyQueue(ArrayQueue S) {\n    return S.front == -1;\n}\n\n// Navbat tölami? (back dan keyingi joy front bölsa)\nbool IsFullQueue(ArrayQueue S) {\n    return (S.back + 1) % S.size == S.front;   // % : massiv oxiridan boşiga qaytiş\n}\n\n// Navbatdagi elementlar soni\nint QueueSize(ArrayQueue S) {\n    if (IsEmptyQueue(S)) return 0;\n    return (S.back - S.front + S.size) % S.size + 1;\n}\n\n// Navbat oxiriga element qöşiş\nvoid EnQueue(ArrayQueue &S, int d) {\n    if (IsFullQueue(S)) {\n        cout << \"navbat to'la\\n\";\n    } else {\n        S.back = (S.back + 1) % S.size;   // back ni siklik ravişda oldinga suramiz\n        S.array[S.back] = d;              // qiymatni yozamiz\n        if (S.front == -1) S.front = S.back;   // birinçi element bölsa, front ham unga qöyiladi\n    }\n}\n\n// Navbat boşidagi elementni olib taşlaş va qaytariş\nint DeQueue(ArrayQueue &S) {\n    if (IsEmptyQueue(S)) {\n        cout << \"navbat bo'sh\\n\";\n        return INT_MIN;                   // xatolik belgisi\n    }\n    int d = S.array[S.front];             // boşidagi qiymatni saqlaymiz\n    if (S.front == S.back)\n        S.front = S.back = -1;            // oxirgi element edi: navbat böşaydi\n    else\n        S.front = (S.front + 1) % S.size; // front ni siklik ravişda oldinga suramiz\n    return d;\n}\n\n// Navbat boşidagi elementni öçirmasdan köriş\nint Front(ArrayQueue S) {\n    if (IsEmptyQueue(S)) {\n        cout << \"navbat bo'sh\\n\";\n        return INT_MIN;\n    }\n    return S.array[S.front];\n}\n\nint main() {\n    ArrayQueue Q = CreateArrQueue();\n\n    for (int i = 1; i <= 5; i++)\n        EnQueue(Q, i * 10);               // 10 20 30 40 50\n\n    cout << QueueSize(Q) << endl;         // 5\n    cout << DeQueue(Q) << endl;           // 10\n    cout << DeQueue(Q) << endl;           // 20\n    cout << Front(Q) << endl;             // 30\n\n    for (int i = 6; i <= 12; i++)\n        EnQueue(Q, i * 10);               // 60 ... 120 (back massiv boşiga qaytadi)\n\n    cout << QueueSize(Q) << endl;         // 10 (töla)\n    EnQueue(Q, 130);                      // \"navbat töla\"\n\n    while (!IsEmptyQueue(Q))\n        cout << DeQueue(Q) << \" \";        // 30 40 ... 120\n    cout << endl;\n\n    cout << DeQueue(Q) << endl;           // \"navbat böş\", INT_MIN\n    return 0;\n}"
                }
            },
            {
                "id": "dynamic_queue",
                "title": {
                    "uz": "Dinamik siklik navbat"
                },
                "type": "queue",
                "desc": {
                    "uz": "Dinamik siklik navbat — siğimi tölganda avtomatik ravişda xotirani 2 barobarga kengaytiradi (resize) va mavjud elementlarni yangi massivga tartib bilan köçirib ötkazadi."
                },
                "code": {
                    "uz": "// *********************************************************\n// 2-misol. Dinamik siklik massiv yordamida navbatni amalga oşiriş\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>   // cout uçun\n#include <climits>    // INT_MIN uçun\nusing namespace std;\n\n// Siklik navbat strukturasi: dinamik massiv asosida\nstruct DinArrayQueue {\n    int size;           // massivning hozirgi siğimi\n    int front, back;    // boşi va oxiri indekslari (böş bölsa ikkalasi -1)\n    int *array;         // dinamik massivga körsatkiç\n};\n\n// Böş navbat yaratiş\nDinArrayQueue CreateDinArrayQueue() {\n    DinArrayQueue S;\n    S.size = 1;              // boşlanğiç siğim: 1 ta joy\n    S.front = S.back = -1;   // navbat böş\n    S.array = new int[S.size]; // 1 ta int uçun xotira ajratamiz\n    return S;\n}\n\n// Navbat böşmi?\nbool IsEmptyQueue(DinArrayQueue S) {\n    return S.front == -1;\n}\n\n// Navbat tölami? (back dan keyingi joy front bölsa)\nbool IsFullQueue(DinArrayQueue S) {\n    return (S.back + 1) % S.size == S.front;\n}\n\n// Navbatdagi elementlar soni\nint QueueSize(DinArrayQueue S) {\n    if (IsEmptyQueue(S)) return 0;\n    return (S.back - S.front + S.size) % S.size + 1;\n}\n\n// Navbat siğimini 2 marta oşiriş\nvoid ResizeQueue(DinArrayQueue &S) {\n    int count = QueueSize(S);          // eski navbatdagi elementlar soni\n    int n = S.size * 2;                // yangi siğim\n    int *dst = new int[n];             // yangi, kattaroq massiv\n\n    // Elementlarni front dan boşlab, tartib bilan yangi massivga köçiramiz\n    int i = S.front;\n    for (int c = 0; c < count; c++) {\n        dst[c] = S.array[i];\n        i = (i + 1) % S.size;          // eski massiv böyiça siklik siljiş\n    }\n\n    delete[] S.array;                  // eski massiv xotirasini böşatamiz\n    S.array = dst;                     // körsatkiçni yangisiga ötkazamiz\n    S.size = n;                        // siğimni yangilaymiz\n    S.front = 0;                       // yangi massivda boşi 0-indeksda\n    S.back = count - 1;                // oxiri esa element sonidan bitta kam\n}\n\n// Navbat oxiriga element qöşiş\nvoid EnQueue(DinArrayQueue &S, int d) {\n    if (IsFullQueue(S))\n        ResizeQueue(S);                // joy qolmasa, siğimni oşiramiz\n    S.back = (S.back + 1) % S.size;    // back ni siklik ravişda suramiz\n    S.array[S.back] = d;               // qiymatni yozamiz\n    if (S.front == -1) S.front = S.back; // birinçi element bölsa, front ham unga qöyiladi\n}\n\n// Navbat boşidagi elementni olib taşlaş va qaytariş\nint DeQueue(DinArrayQueue &S) {\n    if (IsEmptyQueue(S)) {\n        cout << \"navbat bo'sh\\n\";\n        return INT_MIN;                // xatolik belgisi\n    }\n    int d = S.array[S.front];          // boşidagi qiymatni saqlaymiz\n    if (S.front == S.back)\n        S.front = S.back = -1;         // oxirgi element edi: navbat böşaydi\n    else\n        S.front = (S.front + 1) % S.size; // front ni siklik ravişda suramiz\n    return d;\n}\n\n// Navbat boşidagi elementni öçirmasdan köriş\nint Front(DinArrayQueue S) {\n    if (IsEmptyQueue(S)) {\n        cout << \"navbat bo'sh\\n\";\n        return INT_MIN;\n    }\n    return S.array[S.front];\n}\n\n// Navbatni öçiriş\nvoid DeleteQueue(DinArrayQueue &S) {\n    if (S.array) delete[] S.array;\n    S.array = nullptr;\n    S.size = 0;\n    S.front = S.back = -1;\n}\n\nint main() {\n    DinArrayQueue Q = CreateDinArrayQueue();\n\n    for (int i = 1; i <= 6; i++)\n        EnQueue(Q, i * 10);            // 10 20 30 40 50 60\n\n    cout << QueueSize(Q) << endl;      // 6\n    cout << \"size=\" << Q.size << endl; // 8 (1->2->4->8)\n\n    cout << DeQueue(Q) << endl;        // 10\n    cout << DeQueue(Q) << endl;        // 20\n    cout << Front(Q) << endl;          // 30\n\n    DeleteQueue(Q);\n    return 0;\n}"
                }
            },
            {
                "id": "linked_queue",
                "title": {
                    "uz": "Röyxat asosidagi navbat"
                },
                "type": "queue",
                "desc": {
                    "uz": "Boğlangan röyxat asosidagi navbat — dinamik tugunlar zanjiridan iborat. Front boşidagi tugunni, Rear esa oxirgi tugunni körsatadi. O(1) vaqtda çeksiz element qöşiş mumkin."
                },
                "code": {
                    "uz": "// *********************************************************\n// 3-misol. Bir boğlangan röyxat yordamida navbatni amalga oşiriş\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>   // cout uçun\nusing namespace std;\n\n// Röyxat tuguni\nstruct ListNode {\n    int data;          // tugundagi qiymat\n    ListNode *next;    // keyingi tugunga körsatkiç\n};\n\n// Navbat strukturasi: front (boşi) va back (oxiri) ga körsatkiçlar\nstruct Queue {\n    ListNode *front;   // navbat boşidagi tugun\n    ListNode *back;    // navbat oxiridagi tugun\n};\n\n// Böş navbat yaratiş\nQueue* CreateQueue() {\n    Queue *Q = new Queue;      // Queue strukturasi uçun xotira\n    Q->front = Q->back = 0;    // ikkalasi ham böş\n    return Q;\n}\n\n// Navbat böşmi?\nbool IsEmptyQueue(Queue *Q) {\n    return Q->front == 0;\n}\n\n// Navbat oxiriga element qöşiş\nvoid EnQueue(Queue *&Q, int d) {\n    ListNode *tmp = new ListNode;   // yangi tugun\n    tmp->data = d;\n    tmp->next = 0;                  // u oxirgi böladi, next yöq\n\n    if (Q->back)                    // navbat böş bölmasa,\n        Q->back->next = tmp;        // eski oxirini yangisiga ulaymiz\n    Q->back = tmp;                  // yangi tugun endi oxiri\n\n    if (!Q->front)                  // agar navbat böş edi,\n        Q->front = Q->back;         // front ham şu tugunga tenglaşadi\n}\n\n// Navbat boşidagi elementni olib taşlaş va qaytariş\nint DeQueue(Queue *&Q) {\n    ListNode *tmp;\n    int data = 0;\n    if (IsEmptyQueue(Q)) {\n        cout << \"navbat bo'sh\\n\";\n        return 0;\n    } else {\n        data = Q->front->data;      // qiymatni saqlaymiz\n        tmp = Q->front;             // öçiriladigan tugunni eslab qolamiz\n        Q->front = Q->front->next;  // front ni keyingi tugunga ötkazamiz\n        delete tmp;                 // eski boşini öçiramiz\n        if (!Q->front) Q->back = 0; // navbat böşab qolgan bölsa, back ham 0\n        return data;\n    }\n}\n\n// Navbat boşidagi elementni öçirmasdan köriş\nint Front(Queue *Q) {\n    if (IsEmptyQueue(Q)) {\n        cout << \"navbat bo'sh\\n\";\n        return 0;\n    } else\n        return Q->front->data;\n}\n\n// Navbatni butunlay öçiriş\nvoid DeleteQueue(Queue *&Q) {\n    ListNode *tmp, *p = Q->front;\n    while (p) {                 // har bir tugun böylab yuramiz\n        tmp = p;\n        p = p->next;\n        delete tmp;\n    }\n    delete Q;                   // Queue strukturasining özini ham öçiramiz\n}\n\n// Navbatdagi elementlar sonini hisoblaş\nint SizeQueue(Queue *Q) {\n    int k = 0;\n    ListNode *p = Q->front;\n    while (p) {\n        k++;\n        p = p->next;\n    }\n    return k;\n}\n\n// Navbatni ekranga çiqariş (boşidan oxirigaça)\nvoid PrintQueue(Queue *Q) {\n    ListNode *p = Q->front;\n    while (p) {\n        cout << p->data << \" \";\n        p = p->next;\n    }\n    cout << endl;\n}\n\nint main() {\n    Queue *Que = CreateQueue();     // böş navbat yaratamiz\n\n    int a[] = {5, 4, 7, -5, 4, 2};  // massiv, 6 ta element\n    int n = sizeof(a) / sizeof(a[0]); // massiv uzunligi (6)\n\n    for (int i = 0; i < n; i++)     // hamma elementni navbatga qöşamiz\n        EnQueue(Que, a[i]);\n\n    cout << SizeQueue(Que) << endl; // 6\n    PrintQueue(Que);                // 5 4 7 -5 4 2\n\n    DeQueue(Que);\n    DeQueue(Que);\n    PrintQueue(Que);                // 7 -5 4 2\n\n    DeleteQueue(Que);\n    return 0;\n}"
                }
            },
            {
                "id": "deque",
                "title": {
                    "uz": "Dek (Double-ended Queue)"
                },
                "type": "queue",
                "desc": {
                    "uz": "Dek — har ikkala tomonidan (boşidan ham, oxiridan ham) element qöşiş va olib taşlaş mumkin bölgan universal navbat."
                },
                "code": {
                    "uz": "// *********************************************************\n// Dek (Double-ended Queue)\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>\nusing namespace std;\n\n#define MAXSIZE 10\n\n// ===================== STRUKTURA =====================\nstruct Deque {\n    int arr[MAXSIZE];\n    int front, rear;\n    int size;   // joriy elementlar soni\n};\n\n// Böş dek yaratiş\nDeque CreateDeque() {\n    Deque D;\n    D.front = 0;\n    D.rear = -1;\n    D.size = 0;\n    return D;\n}\n\n// Yordamçi tekşiruvlar\nbool isEmpty(Deque D) {\n    return D.size == 0;\n}\n\nbool isFull(Deque D) {\n    return D.size == MAXSIZE;\n}\n\n// ===================== QÖŞIŞ AMALLARI =====================\n\n// Old (front) qismiga qöşiş\nvoid insertFront(Deque &D, int x) {\n    if (isFull(D)) {\n        cout << \"Dek to'la!\\n\";\n        return;\n    }\n    D.front = (D.front - 1 + MAXSIZE) % MAXSIZE;\n    D.arr[D.front] = x;\n    D.size++;\n}\n\n// Orqa (rear) qismiga qöşiş\nvoid insertRear(Deque &D, int x) {\n    if (isFull(D)) {\n        cout << \"Dek to'la!\\n\";\n        return;\n    }\n    D.rear = (D.rear + 1) % MAXSIZE;\n    D.arr[D.rear] = x;\n    D.size++;\n}\n\n// ===================== OLIB TAŞLAŞ AMALLARI =====================\n\n// Old qismidan olib taşlaş\nint deleteFront(Deque &D) {\n    if (isEmpty(D)) {\n        cout << \"Dek bo'sh!\\n\";\n        return -1;\n    }\n    int x = D.arr[D.front];\n    D.front = (D.front + 1) % MAXSIZE;\n    D.size--;\n    return x;\n}\n\n// Orqa qismidan olib taşlaş\nint deleteRear(Deque &D) {\n    if (isEmpty(D)) {\n        cout << \"Dek bo'sh!\\n\";\n        return -1;\n    }\n    int x = D.arr[D.rear];\n    D.rear = (D.rear - 1 + MAXSIZE) % MAXSIZE;\n    D.size--;\n    return x;\n}\n\n// ===================== KÖRIŞ AMALLARI =====================\n\nint getFront(Deque D) {\n    if (isEmpty(D)) {\n        cout << \"Dek bo'sh!\\n\";\n        return -1;\n    }\n    return D.arr[D.front];\n}\n\nint getRear(Deque D) {\n    if (isEmpty(D)) {\n        cout << \"Dek bo'sh!\\n\";\n        return -1;\n    }\n    return D.arr[D.rear];\n}\n\n// Dekni çop etiş (debug uçun)\nvoid printDeque(Deque D) {\n    cout << \"Dek: \";\n    for (int i = 0, idx = D.front; i < D.size; i++) {\n        cout << D.arr[idx] << \" \";\n        idx = (idx + 1) % MAXSIZE;\n    }\n    cout << endl;\n}\n\n// ===================== TEST DASTURI =====================\nint main() {\n    Deque D = CreateDeque();\n\n    insertRear(D, 10);   // [10]\n    insertRear(D, 20);   // [10, 20]\n    insertFront(D, 5);   // [5, 10, 20]\n    insertFront(D, 1);   // [1, 5, 10, 20]\n    printDeque(D);\n\n    cout << \"Front: \" << getFront(D) << endl;  // 1\n    cout << \"Rear: \"  << getRear(D)  << endl;  // 20\n\n    cout << \"deleteFront(): \" << deleteFront(D) << endl; // 1\n    cout << \"deleteRear(): \"  << deleteRear(D)  << endl; // 20\n    printDeque(D);  // [5, 10]\n\n    cout << \"Size: \" << D.size << endl; // 2\n\n    return 0;\n}"
                }
            }
        ]
    },
    {
        "id": "sorting",
        "title": {
            "uz": "Saralaş"
        },
        "icon": "⚡",
        "subtopics": [
            {
                "id": "bubble",
                "title": {
                    "uz": "Pufakçali"
                },
                "type": "sorting",
                "code": {
                    "uz": "// *********************************************************\n// Pufakçali\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>\nusing namespace std;\n\n// Oddiy pufakçali saralaş\n// Eng yaxşi holatda ham O(n^2), çunki massiv saralangan bölsa ham\n// barça soliştirişlar bajariladi\nvoid BubbleSort(int A[], int n) {\n    int tmp;\n    // k - har bosqiçda soliştiriladigan qismning oxirgi indeksi\n    // har ötişda eng katta element oxiriga \"kötariladi\", şuning uçun k kamayadi\n    for (int k = n - 1; k >= 0; k--)\n        for (int i = 0; i <= k - 1; i++)\n            if (A[i] > A[i + 1]) {       // qöşni elementlar tartibsiz bölsa\n                tmp = A[i];              // ularni almaştiramiz\n                A[i] = A[i + 1];\n                A[i + 1] = tmp;\n            }\n}\n\nint main() {\n    int A[] = {5, 1, 4, 2, 8};\n    int n = sizeof(A) / sizeof(A[0]);   // massiv uzunligi: 5\n\n    BubbleSort(A, n);\n\n    for (int i = 0; i < n; i++)\n        cout << A[i] << \" \";\n    cout << endl;\n\n    return 0;\n}"
                }
            },
            {
                "id": "bubbleOptimized",
                "title": {
                    "uz": "Pufakçali (Opt)"
                },
                "type": "sorting",
                "code": {
                    "uz": "// *********************************************************\n// Pufakçali (Opt)\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>\nusing namespace std;\n\n// Yaxşilangan pufakçali saralaş (erta töxtaş bilan)\n// Agar biror ötişda almaştiriş bölmasa, massiv allaqaçon saralangan,\n// şuning uçun sikl darhol töxtaydi\nvoid BubbleSort(int A[], int n) {\n    int tmp, k, swp = 1;   // swp - şu ötişda almaştiriş bölganini bildiradi\n\n    for (k = n - 1; k >= 0 && swp; k--) {   // swp = 0 bölsa, sikl töxtaydi\n        swp = 0;                            // har yangi ötişda qayta 0 ga tenglaymiz\n        for (int i = 0; i <= k - 1; i++)\n            if (A[i] > A[i + 1]) {\n                tmp = A[i];\n                A[i] = A[i + 1];\n                A[i + 1] = tmp;\n                swp = 1;                     // almaştiriş böldi, demak hali saralanmagan\n            }\n    }\n}\n\nint main() {\n    int A[] = {1, 2, 3, 4, 5};   // allaqaçon saralangan massiv (eng yaxşi holat)\n    int n = sizeof(A) / sizeof(A[0]);\n\n    BubbleSort(A, n);\n\n    for (int i = 0; i < n; i++)\n        cout << A[i] << \" \";\n    cout << endl;\n\n    return 0;\n}"
                }
            },
            {
                "id": "selection",
                "title": {
                    "uz": "Tanlaş"
                },
                "type": "sorting",
                "code": {
                    "uz": "// *********************************************************\n// Tanlaş\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>\nusing namespace std;\n\n// Tanlaş orqali saralaş (Selection Sort)\n// Ğoyasi: har bosqiçda saralanmagan qismdan eng kiçik elementni topib,\n// uni saralanmagan qismning boşiga qöyiş\nvoid SelectionSort(int A[], int n) {\n    int i, j, min, tmp;\n\n    for (i = 0; i < n; i++) {           // i - saralangan qismning çegarasi\n        min = i;                        // dastlab i-elementni eng kiçik deb olamiz\n\n        for (j = i + 1; j < n; j++)     // qolgan (saralanmagan) qismni qidiramiz\n            if (A[j] < A[min])          // eng kiçik elementni topamiz\n                min = j;                // topilgan indeksni eslab qolamiz\n\n        // içki sikl tugagaç, eng kiçik elementni i-öringa qöyamiz\n        tmp = A[min];\n        A[min] = A[i];\n        A[i] = tmp;\n    }\n}\n\nint main() {\n    int A[] = {5, 1, 4, 2, 8, 3};\n    int n = sizeof(A) / sizeof(A[0]);   // massiv uzunligi: 6\n\n    cout << \"Saralashdan oldin: \";\n    for (int i = 0; i < n; i++)\n        cout << A[i] << \" \";\n    cout << endl;\n\n    SelectionSort(A, n);\n\n    cout << \"Saralashdan keyin: \";\n    for (int i = 0; i < n; i++)\n        cout << A[i] << \" \";\n    cout << endl;\n\n    return 0;\n}"
                }
            },
            {
                "id": "insertion",
                "title": {
                    "uz": "Joylaştiriş"
                },
                "type": "sorting",
                "code": {
                    "uz": "// *********************************************************\n// Joylaştiriş\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>\n\nusing namespace std;\n\n// Joylaştiriş orqali saralaş (Insertion Sort)\n\n// Ğoyasi: har bir elementni olib, undan oldingi\n// saralangan qismdagi öz joyiga joylaştiriş\n\nvoid InsertionSort(int A[], int n) {\n\n    int i, j, v;\n\n    for (i = 1; i < n; i++) {     // i - navbatdagi element\n        v = A[i];                 // elementni vaqtinça saqlaymiz\n        j = i;                    // uning indeksini saqlaymiz\n\n        // Oldingi element v dan katta bölsa,\n        // uni bir xona öngga suramiz\n        while (j >= 1 && A[j - 1] > v) {\n            A[j] = A[j - 1];\n            j--;\n        }\n\n        // v elementini topilgan joyiga qöyamiz\n        A[j] = v;\n    }\n}\n\nint main() {\n\n    int A[] = {5, 1, 4, 2, 8, 3};\n\n    int n = sizeof(A) / sizeof(A[0]);   // massiv uzunligi: 6\n\n    cout << \"Saralashdan oldin: \";\n\n    for (int i = 0; i < n; i++)\n        cout << A[i] << \" \";\n\n    cout << endl;\n\n    InsertionSort(A, n);\n\n    cout << \"Saralashdan keyin: \";\n\n    for (int i = 0; i < n; i++)\n        cout << A[i] << \" \";\n\n    cout << endl;\n\n    return 0;\n}"
                }
            },
            {
                "id": "shell",
                "title": {
                    "uz": "Şell"
                },
                "type": "sorting",
                "code": {
                    "uz": "// *********************************************************\n// 1-misol. Şell saralaşi (Şell Sort)\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>\nusing namespace std;\n\n// Şell saralaş (Şell Sort) - h-oraliq (gap) yordamida bir-biridan\n// uzoqda joylaşgan elementlarni taqqoslab tartiblaydigan algoritm.\n// h qadam-baqadam kamaytirilib, oxirida h=1 bölganda oddiy\n// joylaştiriş orqali saralaşga (insertion sort) ötiladi.\nvoid ShellSort(int A[], int n) {\n    int i, j, h, v;\n    h = 1;\n    while (h <= n / 3) h = h * 3 + 1;        // boşlanğiç h ni topiş (Knuth ketma-ketligi)\n    while (h > 0) {\n        for (i = h; i < n; i++) {\n            v = A[i];\n            j = i;\n            // avval çegarani (j>h-1), keyin qiymatni tekşiramiz - aks holda\n            // A[j-h] manfiy indeksga çiqib ketişi mumkin edi\n            while (j > h - 1 && A[j - h] >= v) {\n                A[j] = A[j - h];\n                j -= h;\n            }\n            A[j] = v;\n        }\n        h /= 3;                              // oraliqni kamaytiriş\n    }\n}\n\nvoid Print(int A[], int n) {\n    for (int i = 0; i < n; i++) cout << A[i] << \" \";\n    cout << endl;\n}\n\nint main() {\n    int A[] = {59, 20, 17, 13, 28, 14, 23, 83, 36, 98, 11, 70, 65, 41, 42, 15};\n    int n = sizeof(A) / sizeof(A[0]);\n\n    cout << \"Saralanmagan massiv: \"; Print(A, n);\n    ShellSort(A, n);\n    cout << \"Saralangan massiv:   \"; Print(A, n);\n    return 0;\n}\n"
                }
            },
            {
                "id": "quick",
                "title": {
                    "uz": "Tezkor"
                },
                "type": "sorting",
                "code": {
                    "uz": "// *********************************************************\n// 2-misol. Tezkor saralaş algoritmi (QuickSort)\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>\nusing namespace std;\n\n// Ikkita elementning joyini almaştiriş\nvoid exch(int &a, int &b) {\n    int t = a;\n    a = b;\n    b = t;\n}\n\n// Massivni tayanç (pivot) element A[r] asosida ikki qismga ajratiş:\n// çap qismdagi elementlar tayançdan kiçik, öng qismdagilar katta böladi.\n// Qaytaradi: tayanç elementning yakuniy (töğri) örni.\nint Partition(int A[], int l, int r) {\n    int i = l - 1, j = r;\n    int v = A[r];                              // tayanç element - qism massivning oxirgi elementi\n    for (;;) {\n        while (A[++i] < v);                     // çapdan: tayançdan katta elementni qidiriş\n        while (v < A[--j]) if (j == l) break;    // öngdan: tayançdan kiçik elementni qidiriş\n        if (i >= j) break;                       // körsatkiçlar kesişsa, töxtatiş\n        exch(A[i], A[j]);\n    }\n    exch(A[i], A[r]);                            // tayanç elementni öz örniga qöyiş\n    return i;\n}\n\n// Tezkor saralaş (Quicksort): \"böl va hukmronlik qil\" strategiyasiga asoslangan.\n// 1) Böliş: Partition() massivni ikkiga ajratadi.\n// 2) Hukmronlik qiliş: ikkala qism rekursiv tarzda saralanadi.\n// 3) Kombinatsiya: qismlar allaqaçon öz örnida bölgani uçun qöşimça amal kerak emas.\nvoid QuickSort(int A[], int l, int r) {\n    if (r > l) {\n        int q = Partition(A, l, r);\n        QuickSort(A, l, q - 1);\n        QuickSort(A, q + 1, r);\n    }\n}\n\nvoid Print(int A[], int n) {\n    for (int i = 0; i < n; i++) cout << A[i] << \" \";\n    cout << endl;\n}\n\nint main() {\n    int A[] = {43, 69, 63, 12, 94, 27, 78, 3, 50, 36};\n    int n = sizeof(A) / sizeof(A[0]);\n\n    cout << \"Saralanmagan massiv: \"; Print(A, n);\n    QuickSort(A, 0, n - 1);\n    cout << \"Saralangan massiv:   \"; Print(A, n);\n    return 0;\n}\n"
                }
            },
            {
                "id": "counting",
                "title": {
                    "uz": "Sanaş"
                },
                "type": "sorting",
                "code": {
                    "uz": "// *********************************************************\n// 5-misol. Sanaş orqali saralaş (Counting Sort)\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>\nusing namespace std;\n\n// Sanaş orqali saralaş (Counting Sort): har bir qiymat massivda neçta\n// marta uçraşini sanab, şu asosda elementlarni töğri örinlarga\n// joylaştiradi. Massiv elementlari kiçik va manfiy bölmagan (0..max)\n// butun sonlar bölganda juda samarali işlaydi, çiziqli vaqt O(n+max) talab qiladi.\nvoid countSort(int array[], int size) {\n    // count massivining ölçami kamida (max+1) bölişi kerak, lekin\n    // C++ da massiv ölçamini dinamik aniqlab bölmaydi, şuning uçun\n    // statik (yetarliça katta) ölçam beramiz.\n    int output[100];\n    int count[100] = {0};\n    int max = array[0];\n\n    // Massivdagi eng katta elementni topiş\n    for (int i = 1; i < size; i++) {\n        if (array[i] > max)\n            max = array[i];\n    }\n\n    // Har bir elementning neçta marta uçraganini sanaş\n    for (int i = 0; i < size; i++) {\n        count[array[i]]++;\n    }\n\n    // Kumulyativ (yiğindi) sonlarni hisoblaş - bu har bir qiymat\n    // natijaviy massivda qaysi oxirgi örinni egallaşini bildiradi\n    for (int i = 1; i <= max; i++) {\n        count[i] += count[i - 1];\n    }\n\n    // Asl massiv elementlarini (oxiridan boşlab, turğunlikni saqlagan\n    // holda) kumulyativ sonlar yordamida output massivga joylaştiriş\n    for (int i = size - 1; i >= 0; i--) {\n        output[count[array[i]] - 1] = array[i];\n        count[array[i]]--;\n    }\n\n    // Saralangan natijani asl massivga köçiriş\n    for (int i = 0; i < size; i++) {\n        array[i] = output[i];\n    }\n}\n\nvoid printArray(int array[], int size) {\n    for (int i = 0; i < size; i++)\n        cout << array[i] << \" \";\n    cout << endl;\n}\n\nint main() {\n    int array[] = {4, 2, 2, 8, 3, 3, 1};\n    int n = sizeof(array) / sizeof(array[0]);\n\n    cout << \"Saralanmagan massiv: \"; printArray(array, n);\n    countSort(array, n);\n    cout << \"Saralangan massiv:   \"; printArray(array, n);\n    return 0;\n}\n"
                }
            },
            {
                "id": "merge",
                "title": {
                    "uz": "Birlaştiriş"
                },
                "type": "sorting",
                "code": {
                    "uz": "// *********************************************************\n// 4-misol. Birlaştiriş orqali saralaş (Merge Sort)\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>\nusing namespace std;\n\n// Ikkita ketma-ket joylaşgan, alohida saralangan qism massivni\n// (A[left..mid-1] va A[mid..right]) bitta saralangan qismga birlaştiradi.\n// tmp[] - vaqtinçalik yordamçi massiv.\nvoid Merge(int A[], int tmp[], int left, int mid, int right) {\n    int start = left;                 // asl çegarani eslab qolamiz - oxirida kerak böladi\n    int left_end = mid - 1;\n    int pos = left;\n\n    while ((left <= left_end) && (mid <= right)) {\n        if (A[left] <= A[mid]) tmp[pos++] = A[left++];\n        else                   tmp[pos++] = A[mid++];\n    }\n    while (left <= left_end) tmp[pos++] = A[left++];   // çap qismdan qolganlari\n    while (mid <= right)     tmp[pos++] = A[mid++];     // öng qismdan qolganlari\n\n    // vaqtinçalik massivdagi natijani asl massivga qaytarib köçiriş\n    for (int i = start; i <= right; i++) A[i] = tmp[i];\n}\n\n// Birlaştiriş orqali saralaş (Merge Sort): massiv ikkiga bölinadi,\n// har bir yarmi rekursiv tarzda saralanadi, söng Merge() bilan birlaştiriladi\nvoid MergeSort(int A[], int tmp[], int left, int right) {\n    if (right > left) {\n        int mid = (right + left) / 2;\n        MergeSort(A, tmp, left, mid);\n        MergeSort(A, tmp, mid + 1, right);\n        Merge(A, tmp, left, mid + 1, right);\n    }\n}\n\nvoid Print(int A[], int n) {\n    for (int i = 0; i < n; i++) cout << A[i] << \" \";\n    cout << endl;\n}\n\nint main() {\n    int A[] = {23, 47, 81, 95, 7, 14, 39, 55, 62, 74};\n    int n = sizeof(A) / sizeof(A[0]);\n    int tmp[10];\n\n    cout << \"Saralanmagan massiv: \"; Print(A, n);\n    MergeSort(A, tmp, 0, n - 1);\n    cout << \"Saralangan massiv:   \"; Print(A, n);\n    return 0;\n}\n"
                }
            }
        ]
    },
    {
        "id": "recursion",
        "title": {
            "uz": "Rekursiya"
        },
        "icon": "🔁",
        "subtopics": [
            {
                "id": "factorial",
                "title": {
                    "uz": "Faktorial"
                },
                "type": "recursion",
                "desc": {
                    "uz": "Rekursiya — funksiyaning öz-özini çaqirişi. Har bir rekursiv funksiya töxtaş şarti (base case) va rekursiv qadamga ega bölişi şart."
                },
                "code": {
                    "uz": "// *********************************************************\n// 4-misol. Faktorial n! (rekursiv usul)\n// *********************************************************\n// n! = n * (n-1)!, 0! = 1.\n// Faktorialni hisoblaş rekursiyaning klassik namunasidir.\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>\nusing namespace std;\n\nint Factorial(int n) {\n    if (n == 0) return 1;         // asosiy holat: 0! = 1\n    return n * Factorial(n - 1);  // rekursiv holat\n}\n\nint main() {\n    int n;\n    cout << \"Qiymat kiriting n: \";\n    cin >> n;\n    cout << n << \"! = \" << Factorial(n) << endl;\n    return 0;\n}\n"
                }
            },
            {
                "id": "fibonacci",
                "title": {
                    "uz": "Fibonaççi"
                },
                "type": "recursion",
                "desc": {
                    "uz": "Fibonaççi ketma-ketligi: F(0)=0, F(1)=1, va har bir keyingi son oldingi ikkita sonning yiğindisiga teng: F(n) = F(n-1) + F(n-2)."
                },
                "code": {
                    "uz": "// *********************************************************\n// 2-misol. 1 dan n gaça sonlar yiğindisi (rekursiv usul)\n// *********************************************************\n// Sum(n) = n + Sum(n-1) - funksiya özini argumentini kamaytirib çaqiradi.\n// Rekursiyani töxtatiş uçun albatta asosiy holat (base case) kerak: n == 1.\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>\nusing namespace std;\n\n// Rekursiv yiğindi\nint Sum(int n) {\n    if (n == 1) return 1;         // asosiy holat: rekursiya şu yerda töxtaydi\n    return n + Sum(n - 1);        // rekursiv holat: özini n-1 bilan çaqiradi\n}\n\nint Sum_kuzatuv(int n) {\n    cout << \" n=\" << n << \" uchun chaqirish\" << endl;\n    if (n == 1) {\n        cout << \" Qaytariladigan qiymat: 1\" << endl;\n        return 1;                 // asosiy holat\n    }\n    int s = n + Sum_kuzatuv(n - 1);       // rekursiv çaqiruv - natija qaytgunça kutiladi\n    cout << \" Qaytariladigan qiymat: \" << s << endl;\n    return s;\n}\n\nint main() {\n    int n;\n    cout << \"Qiymat kiriting n: \";\n    cin >> n;\n    cout << \"Yig'indi: \" << Sum(n) << endl;\n\n    int natija = Sum_kuzatuv(n);          // avval hisoblaymiz (kuzatuv çiqişi şu yerda bosiladi)\n    cout << \"Yig'indi: \" << natija << endl;\n    return 0;\n}\n"
                }
            },
            {
                "id": "hanoi",
                "title": {
                    "uz": "Xanoy minoralari"
                },
                "type": "recursion",
                "desc": {
                    "uz": "Klassik rekursiv boşqotirma: N ta diskni A ustundan C ustunga B yordamida ötkaziş. Asosiy qoida: heç qaçon katta disk kiçik disk ustiga qöyilmaydi."
                },
                "code": {
                    "uz": "// *********************************************************\n// 6-misol. Xanoy minorasi (Hanoi Towers)\n// *********************************************************\n// Uçta tayoqça (from, inter, to) va n ta disk. Qoidalar:\n//  - bir vaqtda faqat bitta diskni köçiriş mumkin,\n//  - kiçik disk ustiga katta diskni qöyib bölmaydi.\n// Algoritm: 1) n-1 ta diskni from -> inter ga, 2) n-diskni from -> to ga,\n// 3) n-1 ta diskni inter -> to ga köçiriş. 3 ta disk uçun 7 ta harakat kerak.\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>\nusing namespace std;\n\nvoid Hanoy(int n, char from, char inter, char to) {\n    if (n == 1)\n        cout << \"1-diskni \" << from << \" dan \" << to << \" ga ko'chiring\" << endl;\n    else {\n        Hanoy(n - 1, from, to, inter);        // from --> inter\n        cout << n << \"-diskni \" << from << \" dan \" << to << \" ga ko'chiring\" << endl;\n        Hanoy(n - 1, inter, from, to);        // inter --> to\n    }\n}\n\nint main() {\n    int nDisks = 3;\n    Hanoy(nDisks, 'A', 'B', 'C');\n    return 0;\n}\n"
                }
            }
        ]
    },
    {
        "id": "binary_tree",
        "title": {
            "uz": "Binar daraxtlar"
        },
        "icon": "🌲",
        "subtopics": [
            {
                "id": "bst",
                "title": {
                    "uz": "Binar qidiruv daraxti (BST)"
                },
                "type": "tree",
                "desc": {
                    "uz": "BST (Binary Searç Tree): har bir tugunning çap farzandi özidan kiçik, öng farzandi esa özidan katta böladi. Qidiriş va qöşiş O(log n) tezlikda bajariladi."
                },
                "code": {
                    "uz": "// *********************************************************\n// Binary Searç Tree (BST): yangi qiymat qöşiş va in-order bilan körsatiş\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>                 \nusing namespace std;                \n\nstruct Node {                       \n    int data;                       \n    Node* left;                     \n    Node* right;                    \n\n    Node(int value) {               \n        data = value;               \n        left = nullptr;             \n        right = nullptr;            \n    }                              \n};                                  \n\n// Function to insert a new value in BST\nNode* insert(Node* root, int value) {           \n    if (root == nullptr) {                      \n        return new Node(value);  //şu yerda yangi tugun yaratib qaytaramiz\n    }                                           \n    if (value < root->data) {                   // qiymat joriy tugundan kiçik bölsa\n        root->left = insert(root->left, value); //çap kiçik daraxtga qöşamiz\n    } else {                                    \n        root->right = insert(root->right, value);// öng kiçik daraxtga qöşamiz\n    }                                           \n    return root;                                \n}                                               \n\n// In-order Traversal to display the BST\nvoid inOrderTraversal(Node* root) {             \n    if (root == nullptr) {                      \n        return;                                 \n    }                                           \n    inOrderTraversal(root->left);   // avval çap kiçik daraxtni aylanamiz\n    cout << root->data << \" \";      // keyin ildiz qiymatini çiqaramiz\n    inOrderTraversal(root->right);  // oxirida öng kiçik daraxtni aylanamiz\n}                                               \n\nint main() {                                    \n    Node* root = nullptr;                       \n    root = insert(root, 5);                     // 5 ildiz böladi\n    root = insert(root, 3);                     // 3 < 5, ildizning çap bolasi\n    root = insert(root, 7);                     // 7 > 5, ildizning öng bolasi\n    root = insert(root, 2);                     // 2 < 5 va 2 < 3, 3 ning çap bolasi\n    root = insert(root, 4);                     // 4 < 5 va 4 > 3, 3 ning öng bolasi\n    root = insert(root, 6);                     // 6 > 5 va 6 < 7, 7 ning çap bolasi\n    root = insert(root, 8);                     // 8 > 5 va 8 > 7, 7 ning öng bolasi\n\n    cout << \"BST after insertion (In-order Traversal): \";  \n    inOrderTraversal(root);                     // tugunlarni ösiş tartibida çiqaramiz: 2 3 4 5 6 7 8\n    return 0;                                   \n}                                               \n"
                }
            },
            {
                "id": "traversal",
                "title": {
                    "uz": "Daraxtni aylanib çiqiş"
                },
                "type": "tree",
                "desc": {
                    "uz": "Binar daraxtni 3 xil usulda aylanib çiqiş mumkin: Preorder (Ildiz-Çap-Öng), Inorder (Çap-Ildiz-Öng), Postorder (Çap-Öng-Ildiz)."
                },
                "code": {
                    "uz": "// *********************************************************\n// In-order aylanib çiqiş: Left -> Root -> Right\n// BST da ma'lumotlarni tartiblangan holda oliş uçun işlatiladi\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>                 \nusing namespace std;                \n\nstruct Node {                       \n    int data;                       // tugundagi qiymat\n    Node* left;                     // çap bolaga körsatkiç\n    Node* right;                    // öng bolaga körsatkiç\n\n    Node(int value) {               // konstruktor: yangi tugun yaratilganda işlaydi\n        data = value;               // berilgan qiymatni tugunga yozamiz\n        left = nullptr;             // çap bola hozirça yöq\n        right = nullptr;            // öng bola hozirça yöq\n    }                               \n};                                  \n\n// In-order Traversal (Left, Root, Right)\nvoid inOrderTraversal(Node* root) {             \n    if (root == nullptr) {                      // agar tugun mavjud bölmasa\n        return;                                 // funksiyadan çiqamiz (rekursiya töxtaydi)\n    }                                           \n    inOrderTraversal(root->left);   // çap kiçik daraxtni aylanamiz\n    cout << root->data << \" \";      // ildiz qiymatini çiqaramiz\n    inOrderTraversal(root->right);  // öng kiçik daraxtni aylanamiz\n}                                               \n\nint main() {                                    \n    //binar daraxt yaratamiz\n    Node* root = new Node(5);                   // ildiz tuguni: qiymati 5\n    root->left = new Node(3);                   // ildizning çap bolasi: 3\n    root->right = new Node(7);                  // ildizning öng bolasi: 7\n    root->left->left = new Node(2);             // 3 ning çap bolasi: 2\n    root->left->right = new Node(4);            // 3 ning öng bolasi: 4\n    root->right->left = new Node(6);            // 7 ning çap bolasi: 6\n    root->right->right = new Node(8);           // 7 ning öng bolasi: 8\n\n    // in-order aylanib çiqiş\n    cout << \"In-order Traversal: \";             \n    inOrderTraversal(root);                     // daraxtni çiqaramiz: 2 3 4 5 6 7 8\n    return 0;                                   \n}                                               \n"
                }
            }
        ]
    },
    {
        "id": "searching",
        "title": {
            "uz": "Qidiruv algoritmlari"
        },
        "icon": "🔍",
        "subtopics": [
            {
                "id": "linear",
                "title": {
                    "uz": "Tartibsiz çiziqli qidiruv"
                },
                "type": "searching",
                "desc": {
                    "uz": "Massiv elementlari tartiblanmagan bölsa, qidirilayotgan elementni topiş uçun massiv boşidan oxirigaça har bir element ketma-ket tekşiriladi. Vaqt murakkabligi: O(n). Xotira murakkabligi: O(1)."
                },
                "code": {
                    "uz": "// *********************************************************\n// 1-misol. Tartibsiz çiziqli qidiruv (Linear Searç)\n// *********************************************************\n// Massiv elementlari tartiblanmagan bölsa, qidirilayotgan elementni topiş uçun\n// massiv boşidan oxirigaça har bir element ketma-ket tekşiriladi.\n// Topilsa - indeks, topilmasa - -1 qaytariladi.\n// Vaqt murakkabligi: O(n). Xotira murakkabligi: O(1).\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>\nusing namespace std;\n\n// Tartibsiz çiziqli qidiruv\nint LinearSearch(int A[], int n, int data) {\n    for (int i = 0; i < n; i++) {\n        if (A[i] == data) return i;     // topildi - indeksni qaytaramiz\n    }\n    return -1;                          // massiv oxirigaça topilmadi\n}\n\nint main() {\n    int A[] = {8, 15, 23, 4, 42, 16, 7};\n    int n = sizeof(A) / sizeof(A[0]);\n\n    cout << \"23 ning indeksi: \" << LinearSearch(A, n, 23) << endl;   // 2\n    cout << \"7 ning indeksi:  \" << LinearSearch(A, n, 7) << endl;    // 6\n    cout << \"99 ning indeksi: \" << LinearSearch(A, n, 99) << endl;   // -1 (yöq)\n    return 0;\n}\n"
                }
            },
            {
                "id": "linear_ordered",
                "title": {
                    "uz": "Tartiblangan çiziqli qidiruv"
                },
                "type": "searching",
                "desc": {
                    "uz": "Massiv ösiş tartibida saralangan bölsa, joriy element qidirilayotgan qiymatdan katta bölişi bilanoq qidiruv erta töxtatiladi. Vaqt murakkabligi: O(n). Xotira: O(1)."
                },
                "code": {
                    "uz": "// *********************************************************\n// 2-misol. Tartiblangan (saralangan) çiziqli qidiruv\n// *********************************************************\n// Massiv ösiş tartibida saralangan bölsa, A[i] qidirilayotgan qiymatdan\n// katta bölişi bilan qidiruv töxtatiladi (erta töxtaş) - bu holda element yöq.\n// Eng yomon holat vaqti: O(n). Xotira murakkabligi: O(1).\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>\nusing namespace std;\n\n// Saralangan massivda çiziqli qidiruv\nint OrderSearch(int A[], int n, int data) {\n    for (int i = 0; i < n; i++) {\n        if (A[i] > data) return -1;     // erta töxtaş: undan keyingilari yanada katta\n        if (A[i] == data) return i;     // topildi\n    }\n    return -1;\n}\n\nint main() {\n    int A[] = {4, 7, 9, 15, 23, 30};    // ösiş tartibida saralangan\n    int n = sizeof(A) / sizeof(A[0]);\n\n    cout << \"15 ning indeksi: \" << OrderSearch(A, n, 15) << endl;   // 3\n    cout << \"12 ning indeksi: \" << OrderSearch(A, n, 12) << endl;   // -1 (A[3]=15 > 12 da töxtaydi)\n    cout << \"30 ning indeksi: \" << OrderSearch(A, n, 30) << endl;   // 5\n    return 0;\n}\n"
                }
            },
            {
                "id": "binary",
                "title": {
                    "uz": "Binar qidiruv (iterativ)"
                },
                "type": "searching",
                "desc": {
                    "uz": "Faqat SARALANGAN massivlarda işlaydi. Har qadamda örta element soliştirilib qidiruv maydoni yarmiga qisqaradi. Vaqt murakkabligi: O(log n). Xotira: O(1)."
                },
                "code": {
                    "uz": "// *********************************************************\n// 3-misol. Binar (ikkilik) qidiruv - iterativ usul\n// *********************************************************\n// Faqat SARALANGAN massivlarda işlaydi. Har qadamda örta element (mid)\n// qidirilayotgan qiymat bilan soliştiriladi va qidiruv maydoni yarmiga qisqaradi.\n// Vaqt murakkabligi: O(log n). Xotira murakkabligi: O(1).\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>\nusing namespace std;\n\n// Iterativ usul\nint BinarySearchIter(int A[], int n, int data) {\n    int low = 0, high = n - 1;              // qidiruv çegaralari\n    while (low <= high) {\n        int mid = (low + high) / 2;         // örta element indeksi\n        if (A[mid] == data) return mid;     // topildi\n        if (A[mid] < data) low = mid + 1;   // öng yarmida davom etamiz\n        else high = mid - 1;                // çap yarmida davom etamiz\n    }\n    return -1;                              // topilmadi\n}\n\nint main() {\n    int A[] = {3, 7, 11, 15, 19, 23, 29, 35};   // saralangan massiv\n    int n = sizeof(A) / sizeof(A[0]);\n\n    cout << \"19 ning indeksi: \" << BinarySearchIter(A, n, 19) << endl;   // 4\n    cout << \"3 ning indeksi:  \" << BinarySearchIter(A, n, 3) << endl;    // 0\n    cout << \"5 ning indeksi:  \" << BinarySearchIter(A, n, 5) << endl;    // -1 (yöq)\n    return 0;\n}\n"
                }
            },
            {
                "id": "binary_rec",
                "title": {
                    "uz": "Binar qidiruv (rekursiv)"
                },
                "type": "searching",
                "desc": {
                    "uz": "Binar qidiruvning rekursiv usuli: funksiya qidiruv maydonining tegişli yarmi uçun öz-özini qayta çaqiradi. Vaqt murakkabligi: O(log n). Xotira: O(log n)."
                },
                "code": {
                    "uz": "// *********************************************************\n// 4-misol. Binar (ikkilik) qidiruv - rekursiv usul\n// *********************************************************\n// Iterativ usul bilan bir xil ğoya, lekin funksiya özini qidiruv maydonining\n// yarmi uçun qayta çaqiradi. Asosiy holat: low > high (element yöq).\n// Vaqt murakkabligi: O(log n). Xotira: O(log n) (rekursiya steki).\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>\nusing namespace std;\n\n// Rekursiv usul\nint BinarySearchRec(int A[], int low, int high, int data) {\n    if (low > high) return -1;                          // asosiy holat: topilmadi\n    int mid = (low + high) / 2;\n    if (A[mid] == data) return mid;                     // topildi\n    if (A[mid] < data)\n        return BinarySearchRec(A, mid + 1, high, data); // öng yarmi\n    return BinarySearchRec(A, low, mid - 1, data);      // çap yarmi\n}\n\nint main() {\n    int A[] = {3, 7, 11, 15, 19, 23, 29, 35};   // saralangan massiv\n    int n = sizeof(A) / sizeof(A[0]);\n\n    cout << \"19 ning indeksi: \" << BinarySearchRec(A, 0, n - 1, 19) << endl;   // 4\n    cout << \"35 ning indeksi: \" << BinarySearchRec(A, 0, n - 1, 35) << endl;   // 7\n    cout << \"5 ning indeksi:  \" << BinarySearchRec(A, 0, n - 1, 5) << endl;    // -1 (yöq)\n    return 0;\n}\n"
                }
            },
            {
                "id": "interpolation",
                "title": {
                    "uz": "Interpolyatsion qidiriş"
                },
                "type": "searching",
                "desc": {
                    "uz": "Binar qidiruvning takomillaşgan turi: bir tekis taqsimlangan saralangan massivda elementning taxminiy örnini hisoblaydi. Örtaça: O(log log n), Eng yomon: O(n)."
                },
                "code": {
                    "uz": "// *********************************************************\n// 5-misol. Interpolyatsion qidiriş (Interpolation Searç)\n// *********************************************************\n// Binar qidiruvning takomillaşgani: örta element örniga qiymatlar taqsimotiga\n// qarab elementning taxminiy örni hisoblanadi:\n//     mid = low + (high-low) * (data-A[low]) / (A[high]-A[low])\n// Bir tekis taqsimlangan saralangan massivlarda eng tez işlaydi.\n// Örtaça holat: O(log log n). Eng yomon holat: O(n).\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>\nusing namespace std;\n\n// Interpolyatsion qidiriş\nint InterpolationSearch(int A[], int n, int data) {\n    int low = 0, high = n - 1;\n    while (low <= high && data >= A[low] && data <= A[high]) {\n        // Barça elementlar teng bölsa A[high]-A[low] = 0 böladi va nolga böliş\n        // xatosi yuz beradi - şuning uçun bu holatni alohida tekşiramiz\n        if (A[high] == A[low]) return (A[low] == data) ? low : -1;\n\n        int mid = low + (high - low) * (data - A[low]) / (A[high] - A[low]);\n        if (A[mid] == data) return mid;     // topildi\n        if (A[mid] < data) low = mid + 1;\n        else high = mid - 1;\n    }\n    return -1;                              // topilmadi\n}\n\nint main() {\n    int A[] = {10, 20, 30, 40, 50, 60, 70, 80, 90, 100};   // bir tekis taqsimlangan\n    int n = sizeof(A) / sizeof(A[0]);\n\n    cout << \"70 ning indeksi: \" << InterpolationSearch(A, n, 70) << endl;    // 6\n    cout << \"10 ning indeksi: \" << InterpolationSearch(A, n, 10) << endl;    // 0\n    cout << \"55 ning indeksi: \" << InterpolationSearch(A, n, 55) << endl;    // -1 (yöq)\n\n    int B[] = {5, 5, 5, 5};                                // barça elementlar teng\n    cout << \"5 ning indeksi (teng elementlar): \" << InterpolationSearch(B, 4, 5) << endl;   // 0\n    return 0;\n}\n"
                }
            }
        ]
    },
    {
        "id": "non_binary_tree",
        "title": {
            "uz": "No-binar daraxtlar"
        },
        "icon": "🌳",
        "subtopics": [
            {
                "id": "trie",
                "title": {
                    "uz": "Trie (Prefiks daraxti)"
                },
                "type": "trie",
                "desc": {
                    "uz": "Trie — satrlarni (sözlarni) tezkor qidiriş va saqlaş uçun möljallangan no-binar daraxt. Luğatlarda va avtomatik töldirişda (autocomplete) keng işlatiladi."
                },
                "code": {
                    "uz": "// *********************************************************\n// Trie (Prefiks daraxti)\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>\n#include <string>\nusing namespace std;\n\nconst int ALPHABET_SIZE = 26;\n\nstruct TrieNode {\n    TrieNode *children[ALPHABET_SIZE] = {nullptr};\n    bool isEndOfWord = false;\n};\n\nvoid Insert(TrieNode *root, string key) {\n    TrieNode *curr = root;\n    for (char c : key) {\n        int idx = c - 'a';\n        if (!curr->children[idx]) curr->children[idx] = new TrieNode();\n        curr = curr->children[idx];\n    }\n    curr->isEndOfWord = true;\n}\n\nbool Search(TrieNode *root, string key) {\n    TrieNode *curr = root;\n    for (char c : key) {\n        int idx = c - 'a';\n        if (!curr->children[idx]) return false;\n        curr = curr->children[idx];\n    }\n    return (curr && curr->isEndOfWord);\n}\n\nint main() {\n    TrieNode *root = new TrieNode();\n    Insert(root, \"olma\");\n    Insert(root, \"olmos\");\n\n    cout << \"olma bormi? \" << (Search(root, \"olma\") ? \"Ha\" : \"Yo'q\") << endl;\n    cout << \"nok bormi? \" << (Search(root, \"nok\") ? \"Ha\" : \"Yo'q\") << endl;\n    return 0;\n}"
                }
            }
        ]
    },
    {
        "id": "hashing",
        "title": {
            "uz": "Xeşlaş"
        },
        "icon": "🔑",
        "subtopics": [
            {
                "id": "open_addressing",
                "title": {
                    "uz": "Oçiq adreslaş (Linear Probing)"
                },
                "type": "hashing",
                "desc": {
                    "uz": "Kolliziyani oçiq adreslaş usuli: element tuşişi kerak bölgan katak band bölsa, keyingi kataklar ketma-ket (çiziqli) tekşirilib, birinçi böş katakka joylaştiriladi."
                },
                "code": {
                    "uz": "// *********************************************************\n// 1-misol. Xeş-jadval: kolliziyani oçiq adreslaş usuli bilan hal qiliş\n// *********************************************************\n// Barça elementlar jadvalning özida saqlanadi. Element tuşişi kerak bölgan katak band bölsa,\n// keyingi kataklar ketma-ket (çiziqli) tekşirilib, birinçi böş katakka joylaştiriladi.\n// Xeş funksiya: h(x) = x mod tableSize. Jadval tölib qolsa, element qöşilmaydi.\n// Slayd 22 misoli: 7, 54, 20, 1, 45, 32 raqamlari, söng 50 va 33.\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>\nusing namespace std;\n\nconst int tableSize = 10;          // jadval ölçami (slaydda size deb nomlangan)\n\nstruct Element {\n    int item;                      // saqlanayotgan qiymat\n    bool empty;                    // katak böşmi?\n};\n\nElement hashtable[tableSize];\n\n// Xeş funksiya: h(x) = x mod tableSize\nint hfunc(int x) {\n    return x % tableSize;\n}\n\n// Jadvalni tozalaş: barça kataklar böş\nvoid init() {\n    for (int i = 0; i < tableSize; i++) {\n        hashtable[i].empty = true;\n    }\n}\n\n// x uçun böş katak topiş: h(x) dan başlab, keyingi kataklar aylana böylab tekşiriladi\nint getEmptyPosition(int x) {\n    int h = hfunc(x);\n    int i = h;\n    int trials = 0;\n    while (trials < tableSize) {\n        if (hashtable[i].empty) {\n            return i;              // böş katak topildi\n        }\n        i = (i + 1) % tableSize;   // keyingi katak (oxiridan boşiga qaytadi)\n        trials++;\n    }\n    return -1;                     // jadval tölgan\n}\n\n// Elementni kiritiş\nvoid add(int x) {\n    int pos = getEmptyPosition(x);\n    if (pos == -1) {\n        cout << \"No place\\n\";      // böş joy yöq\n    } else {\n        hashtable[pos].item = x;\n        hashtable[pos].empty = false;\n    }\n}\n\n// Jadvaldagi elementlarni çiqariş (böş kataklar ötkazib yuboriladi)\nvoid displayTable() {\n    for (int i = 0; i < tableSize; i++) {\n        if (!hashtable[i].empty) {\n            cout << hashtable[i].item << \" \";\n        }\n    }\n    cout << endl;\n}\n\n// Jadvalning har bir katagini çiqariş (böş katak = -1)\nvoid traceTable() {\n    for (int i = 0; i < tableSize; i++) {\n        if (!hashtable[i].empty) {\n            cout << hashtable[i].item << \" \";\n        } else {\n            cout << -1 << \" \";\n        }\n    }\n    cout << endl;\n}\n\nint main() {\n    init();\n    // Slayd 22 misoli: h(x) = x mod 10\n    int a[] = {7, 54, 20, 1, 45, 32};\n    for (int x : a) add(x);\n\n    cout << \"Başlanğiç jadval:\" << endl;\n    displayTable();                // 20 1 32 54 45 7\n    traceTable();                  // 20 1 32 -1 54 45 -1 7 -1 -1\n\n    add(50);                       // h=0 band, 1 band, 2 band -> 3-katakka tuşadi\n    add(33);                       // h=3 band, 4 band, 5 band -> 6-katakka tuşadi\n\n    cout << \"50 va 33 qöşilgandan keyin:\" << endl;\n    displayTable();                // 20 1 32 50 54 45 33 7\n    traceTable();                  // 20 1 32 50 54 45 33 7 -1 -1\n    return 0;\n}\n"
                }
            },
            {
                "id": "chaining",
                "title": {
                    "uz": "Zanjirlaş usuli (Chaining)"
                },
                "type": "hashing",
                "desc": {
                    "uz": "Xeşlaşda kolliziyalarni (bir xil xeş qiymat) bartaraf etiş uçun har bir slotda boğlamli röyxat (çain) hosil qilinadi."
                },
                "code": {
                    "uz": "// *********************************************************\n// 2-misol. Xeş-jadval: kolliziyani zanjirlaş usuli bilan hal qiliş\n// *********************************************************\n// Jadvalning har bir katagi bir boğlamli röyxat (zanjir) boşiga körsatkiç saqlaydi.\n// Bir xil xeş qiymatiga ega elementlar şu katakning zanjiriga ulanadi.\n// Xeş funksiya: h(x) = x mod tableSize. Slayd 23 misoli: 7, 54, 20, 1, 45, 32, 10, 44.\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>\nusing namespace std;\n\nconst int tableSize = 10;          // jadval ölçami (slayd 23 misolidagi kabi 5 ham qilib köriş mumkin)\n\n// Zanjir elementi (bir boğlamli röyxat tuguni)\nstruct Element {\n    int item;\n    Element* next;\n};\n\nElement* hashtable[tableSize];     // har bir katak - zanjir boşiga körsatkiç\n\n// Jadvalni tozalaş: barça zanjirlar böş\nvoid init() {\n    for (int i = 0; i < tableSize; i++) {\n        hashtable[i] = NULL;\n    }\n}\n\n// Yangi zanjir elementi yaratiş\nElement* createElement(int x) {\n    Element* newElement = new Element;\n    newElement->item = x;\n    newElement->next = NULL;\n    return newElement;\n}\n\n// Xeş funksiya: h(x) = x mod tableSize\nint hfunc(int x) {\n    return x % tableSize;\n}\n\n// Elementni kiritiş: mos zanjirning oxiriga qöşiladi\nvoid add(int x) {\n    int h = hfunc(x);\n    if (hashtable[h] == NULL) {\n        hashtable[h] = createElement(x);       // zanjir böş edi\n    } else {\n        Element* temp = hashtable[h];\n        while (temp->next != NULL) {\n            temp = temp->next;                 // zanjir oxirigaça\n        }\n        temp->next = createElement(x);\n    }\n}\n\n// Bitta zanjirni çiqariş\nvoid displayChain(Element* chain) {\n    Element* temp = chain;\n    while (temp != NULL) {\n        cout << temp->item << \" \";\n        temp = temp->next;\n    }\n}\n\n// Barça zanjirlardagi elementlarni ketma-ket çiqariş\nvoid displayTable() {\n    for (int i = 0; i < tableSize; i++) {\n        displayChain(hashtable[i]);\n    }\n    cout << endl;\n}\n\n// Har bir katakni zanjiri bilan çiqariş: \"indeks -> elementlar\"\nvoid traceTable() {\n    for (int i = 0; i < tableSize; i++) {\n        cout << i << \" -> \";\n        displayChain(hashtable[i]);\n        cout << endl;\n    }\n}\n\n// Xotirani böşatiş\nvoid freeTable() {\n    for (int i = 0; i < tableSize; i++) {\n        Element* temp = hashtable[i];\n        while (temp != NULL) {\n            Element* nxt = temp->next;\n            delete temp;\n            temp = nxt;\n        }\n        hashtable[i] = NULL;\n    }\n}\n\nint main() {\n    init();\n    // Slayd 23 misoli: 7, 54, 20, 1, 45, 32, 10, 44\n    int a[] = {7, 54, 20, 1, 45, 32, 10, 44};\n    for (int x : a) add(x);\n\n    displayTable();                // 20 10 1 32 54 44 45 7  (tableSize = 10 bölganda)\n    traceTable();\n    freeTable();\n    return 0;\n}\n"
                }
            }
        ]
    },
    {
        "id": "graphs",
        "title": {
            "uz": "Graflar"
        },
        "icon": "🕸️",
        "subtopics": [
            {
                "id": "adj_matrix",
                "title": {
                    "uz": "Qöşnilik matritsasi"
                },
                "type": "graph",
                "desc": {
                    "uz": "Graf — tugunlar (uçlar) va ularni boğlovçi qirralar töplami. Qöşnilik matritsasida N x N jadvalda qirralar 1 va 0 lar bilan ifodalanadi."
                },
                "code": {
                    "uz": "// *********************************************************\n// Qöşnilik matritsasi\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>\nusing namespace std;\n\nconst int V = 4;\n\nvoid addEdge(int mat[V][V], int i, int j) {\n    mat[i][j] = 1;\n    mat[j][i] = 1; // yönaltirilmagan graf\n}\n\nint main() {\n    int mat[V][V] = {0};\n    addEdge(mat, 0, 1);\n    addEdge(mat, 0, 2);\n    addEdge(mat, 1, 2);\n    addEdge(mat, 2, 3);\n\n    cout << \"Qo'shnilik matritsasi:\" << endl;\n    for (int i = 0; i < V; i++) {\n        for (int j = 0; j < V; j++) cout << mat[i][j] << \" \";\n        cout << endl;\n    }\n    return 0;\n}"
                }
            },
            {
                "id": "adj_list",
                "title": {
                    "uz": "Qöşnilik röyxati"
                },
                "type": "graph",
                "desc": {
                    "uz": "Qöşnilik röyxati — har bir tugun uçun unga qöşni bölgan barça tugunlar röyxatini (vektor yoki zanjir) saqlaydi. Xotirani O(V + E) tejamkor işlatadi."
                },
                "code": {
                    "uz": "// *********************************************************\n// Qöşnilik röyxati\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>\n#include <vector>\nusing namespace std;\n\nvoid addEdge(vector<vector<int>> &adj, int u, int v) {\n    adj[u].push_back(v);\n    adj[v].push_back(u);\n}\n\nint main() {\n    int V = 4;\n    vector<vector<int>> adj(V);\n    addEdge(adj, 0, 1);\n    addEdge(adj, 0, 2);\n    addEdge(adj, 1, 2);\n    addEdge(adj, 2, 3);\n\n    cout << \"Qo'shnilik ro'yxati:\" << endl;\n    for (int i = 0; i < V; i++) {\n        cout << i << \" -> \";\n        for (int neighbor : adj[i]) cout << neighbor << \" \";\n        cout << endl;\n    }\n    return 0;\n}"
                }
            },
            {
                "id": "bfs",
                "title": {
                    "uz": "Kenglik böyiça (BFS)"
                },
                "type": "graph",
                "desc": {
                    "uz": "BFS (Breadth First Searç) — navbat (Queue) yordamida graf tugunlarini qatlam-baqatlam (daraja böyiça) aylanib çiqadi."
                },
                "code": {
                    "uz": "// *********************************************************\n// Kenglik böyiça (BFS)\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>\n#include <vector>\n#include <queue>\nusing namespace std;\n\nvoid BFS(int start, vector<vector<int>> &adj, int V) {\n    vector<bool> visited(V, false);\n    queue<int> q;\n\n    visited[start] = true;\n    q.push(start);\n\n    cout << \"BFS ketma-ketligi: \";\n    while (!q.empty()) {\n        int u = q.front(); q.pop();\n        cout << u << \" \";\n\n        for (int v : adj[u]) {\n            if (!visited[v]) {\n                visited[v] = true;\n                q.push(v);\n            }\n        }\n    }\n    cout << endl;\n}\n\nint main() {\n    int V = 5;\n    vector<vector<int>> adj(V);\n    adj[0] = {1, 2};\n    adj[1] = {0, 3};\n    adj[2] = {0, 4};\n    adj[3] = {1};\n    adj[4] = {2};\n\n    BFS(0, adj, V); // 0 1 2 3 4\n    return 0;\n}"
                }
            },
            {
                "id": "dfs",
                "title": {
                    "uz": "Çuqurlik böyiça (DFS)"
                },
                "type": "graph",
                "desc": {
                    "uz": "DFS (Depth First Searç) — rekursiya yoki stek yordamida grafning bir tarmoği böylab eng çuqur nuqtasigaça boradi, söng orqaga qaytadi."
                },
                "code": {
                    "uz": "// *********************************************************\n// Çuqurlik böyiça (DFS)\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>\n#include <vector>\nusing namespace std;\n\nvoid DFSUtil(int u, vector<vector<int>> &adj, vector<bool> &visited) {\n    visited[u] = true;\n    cout << u << \" \";\n    for (int v : adj[u]) {\n        if (!visited[v]) DFSUtil(v, adj, visited);\n    }\n}\n\nvoid DFS(int start, vector<vector<int>> &adj, int V) {\n    vector<bool> visited(V, false);\n    cout << \"DFS ketma-ketligi: \";\n    DFSUtil(start, adj, visited);\n    cout << endl;\n}\n\nint main() {\n    int V = 5;\n    vector<vector<int>> adj(V);\n    adj[0] = {1, 2};\n    adj[1] = {0, 3};\n    adj[2] = {0, 4};\n    adj[3] = {1};\n    adj[4] = {2};\n\n    DFS(0, adj, V);\n    return 0;\n}"
                }
            },
            {
                "id": "dijkstra",
                "title": {
                    "uz": "Deykstra algoritmi (Dijkstra)"
                },
                "type": "graph",
                "desc": {
                    "uz": "Vaznli grafda bitta boşlanğiç uçdan barça uçlargaça eng arzon (eng qisqa) yöllarni topadi. Manfiy bölmagan vaznli qirralarda oçköz (greedy) tamoyilda işlaydi."
                },
                "code": {
                    "uz": "// *********************************************************\n// 3-misol. Deykstra algoritmi (Dijkstra's algorithm)\n// *********************************************************\n// Vaznli grafda bitta boşlanğiç uçdan barça uçlargaça eng arzon (eng qisqa) yöllarni topadi.\n// Şart: barça qirralar vazni manfiy emas (>= 0). Ğoya (oçköz / greedy): har qadamda hali\n// körilmagan uçlar içida masofasi eng kiçigi tanlanadi va uning qöşnilari yangilanadi (relaxation).\n// Priority queue (min-heap) bilan vaqt murakkabligi: O((V + E) log V).\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>\n#include <vector>\n#include <queue>\n#include <algorithm>\nusing namespace std;\n\nconst int N = 6;                       // uçlar soni: A, B, C, D, E, F\nconst char name[N] = {'A','B','C','D','E','F'};\nconst int INF = 1000000000;            // \"çeksizlik\" (yöl yöq)\n\n// Yönaltirilgan vaznli graf (qirralar: dan, ga, vazn)\nstruct Edge { int from, to, w; };\nconst Edge edges[] = {\n    {0,1,2}, {0,2,6},                  // A->B (2), A->C (6)\n    {1,2,3}, {1,3,4},                  // B->C (3), B->D (4)\n    {2,3,5}, {2,4,6},                  // C->D (5), C->E (6)\n    {3,5,5}, {4,5,0}                   // D->F (5), E->F (0)\n};\nconst int M = sizeof(edges) / sizeof(edges[0]);   // qirralar soni\n\nvector<pair<int,int>> adj[N];          // boğlanişlar röyxati: adj[u] = {(v, w), ...}\n\n// s dan barça uçlargaça eng qisqa masofalar (dist) va yöl (prev) ni topadi\nvoid dijkstra(int s, int dist[], int prev[]) {\n    for (int i = 0; i < N; i++) { dist[i] = INF; prev[i] = -1; }\n    dist[s] = 0;                       // boşlanğiç uçgaça masofa 0\n\n    // min-heap: (masofa, uç) juftliklari, eng kiçik masofa tepada\n    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<pair<int,int>>> pq;\n    pq.push({0, s});\n\n    while (!pq.empty()) {\n        int d = pq.top().first;\n        int u = pq.top().second;\n        pq.pop();\n        if (d > dist[u]) continue;     // eskirgan yozuv - ötkazib yuboramiz\n\n        for (auto e : adj[u]) {        // u ning barça qöşnilari\n            int v = e.first, w = e.second;\n            if (dist[u] + w < dist[v]) {   // qisqaroq yöl topildi (relaxation)\n                dist[v] = dist[u] + w;\n                prev[v] = u;\n                pq.push({dist[v], v});\n            }\n        }\n    }\n}\n\n// s dan t gaça yölni prev böyiça tiklab çiqariş\nvoid printPath(int t, int prev[]) {\n    vector<int> path;\n    for (int v = t; v != -1; v = prev[v]) path.push_back(v);\n    reverse(path.begin(), path.end());\n    for (size_t i = 0; i < path.size(); i++) {\n        cout << name[path[i]] << (i + 1 < path.size() ? \" -> \" : \"\");\n    }\n}\n\nint main() {\n    for (int i = 0; i < M; i++) adj[edges[i].from].push_back({edges[i].to, edges[i].w});\n\n    int dist[N], prev[N];\n    dijkstra(0, dist, prev);           // A uçidan boşlaymiz\n\n    cout << \"A dan eng qisqa masofalar:\" << endl;\n    for (int i = 0; i < N; i++) {\n        cout << \"  \" << name[i] << \": \";\n        if (dist[i] == INF) cout << \"yöq\";\n        else { cout << dist[i] << \"   yöl: \"; printPath(i, prev); }\n        cout << endl;\n    }\n    return 0;\n}\n"
                }
            },
            {
                "id": "floyd_warshall",
                "title": {
                    "uz": "Floyd-Varşall algoritmi"
                },
                "type": "graph",
                "desc": {
                    "uz": "Grafdagi barça juft uçlar orasidagi eng qisqa masofalarni topadi (all-pairs shortest paths). Dinamik dasturlaş tamoyiliga asoslangan (O(V^3))."
                },
                "code": {
                    "uz": "// *********************************************************\n// 4-misol. Floyd-Varşall algoritmi (Floyd-Warshall algorithm)\n// *********************************************************\n// Barça juft uçlar orasidagi eng qisqa masofalarni topadi (all-pairs shortest paths).\n// Ğoya (dinamik dasturlaş): har bir k uçi uçun i dan j gaça yölni k orqali ötkazib\n// qisqartiriş mumkinmi tekşiriladi: d[i][j] = min(d[i][j], d[i][k] + d[k][j]).\n// Manfiy vaznli qirralar bölişi mumkin, lekin manfiy sikl bölmasligi kerak.\n// Vaqt murakkabligi: O(V^3), xotira: O(V^2).\n//\n// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/\n// *********************************************************\n\n#include <iostream>\n#include <iomanip>\nusing namespace std;\n\nconst int N = 6;                       // uçlar soni: A, B, C, D, E, F\nconst char name[N] = {'A','B','C','D','E','F'};\nconst int INF = 1000000000;            // \"çeksizlik\" (yöl yöq)\n\n// Yönaltirilgan vaznli graf (qirralar: dan, ga, vazn)\nstruct Edge { int from, to, w; };\nconst Edge edges[] = {\n    {0,1,2}, {0,2,6},                  // A->B (2), A->C (6)\n    {1,2,3}, {1,3,4},                  // B->C (3), B->D (4)\n    {2,3,5}, {2,4,6},                  // C->D (5), C->E (6)\n    {3,5,5}, {4,5,0}                   // D->F (5), E->F (0)\n};\nconst int M = sizeof(edges) / sizeof(edges[0]);   // qirralar soni\n\nint d[N][N];                           // d[i][j] - i dan j gaça eng qisqa masofa\n\nvoid printMatrix(const char* title) {\n    cout << title << endl << \"     \";\n    for (int j = 0; j < N; j++) cout << setw(4) << name[j];\n    cout << endl;\n    for (int i = 0; i < N; i++) {\n        cout << setw(3) << name[i] << \"  \";\n        for (int j = 0; j < N; j++) {\n            if (d[i][j] == INF) cout << setw(4) << \"INF\";\n            else cout << setw(4) << d[i][j];\n        }\n        cout << endl;\n    }\n}\n\nvoid floydWarshall() {\n    // 1) boşlanğiç matritsa: d[i][i] = 0, qirra bölsa uning vazni, bölmasa INF\n    for (int i = 0; i < N; i++)\n        for (int j = 0; j < N; j++)\n            d[i][j] = (i == j) ? 0 : INF;\n    for (int e = 0; e < M; e++)\n        d[edges[e].from][edges[e].to] = edges[e].w;\n\n    // 2) k - oraliq uç; barça (i, j) juftliklar uçun k orqali yölni sinab köramiz\n    for (int k = 0; k < N; k++) {\n        for (int i = 0; i < N; i++) {\n            for (int j = 0; j < N; j++) {\n                if (d[i][k] != INF && d[k][j] != INF && d[i][k] + d[k][j] < d[i][j]) {\n                    d[i][j] = d[i][k] + d[k][j];       // k orqali qisqaroq yöl topildi\n                }\n            }\n        }\n    }\n}\n\nint main() {\n    floydWarshall();\n    printMatrix(\"Eng qisqa masofalar matritsasi:\");\n    return 0;\n}\n"
                }
            }
        ]
    }
];
