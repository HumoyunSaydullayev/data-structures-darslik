// *********************************************************
// 2-misol. Dinamik siklik massiv yordamida navbatni amalga oşiriş
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>   // cout uçun
#include <climits>    // INT_MIN uçun
using namespace std;

// Siklik navbat strukturasi: dinamik massiv asosida
struct DinArrayQueue {
    int size;           // massivning hozirgi siğimi
    int front, back;    // boşi va oxiri indekslari (böş bölsa ikkalasi -1)
    int *array;         // dinamik massivga körsatkiç
};

// Böş navbat yaratiş
DinArrayQueue CreateDinArrayQueue() {
    DinArrayQueue S;
    S.size = 1;              // boşlanğiç siğim: 1 ta joy
    S.front = S.back = -1;   // navbat böş
    S.array = new int[S.size]; // 1 ta int uçun xotira ajratamiz
    return S;
}

// Navbat böşmi?
bool IsEmptyQueue(DinArrayQueue S) {
    return S.front == -1;
}

// Navbat tölami? (back dan keyingi joy front bölsa)
bool IsFullQueue(DinArrayQueue S) {
    return (S.back + 1) % S.size == S.front;
}

// Navbatdagi elementlar soni
int QueueSize(DinArrayQueue S) {
    if (IsEmptyQueue(S)) return 0;
    return (S.back - S.front + S.size) % S.size + 1;
}

// Navbat siğimini 2 marta oşiriş
void ResizeQueue(DinArrayQueue &S) {
    int count = QueueSize(S);          // eski navbatdagi elementlar soni
    int n = S.size * 2;                // yangi siğim
    int *dst = new int[n];             // yangi, kattaroq massiv

    // Elementlarni front dan boşlab, tartib bilan yangi massivga köçiramiz
    int i = S.front;
    for (int c = 0; c < count; c++) {
        dst[c] = S.array[i];
        i = (i + 1) % S.size;          // eski massiv böyiça siklik siljiş
    }

    delete[] S.array;                  // eski massiv xotirasini böşatamiz
    S.array = dst;                     // körsatkiçni yangisiga ötkazamiz
    S.size = n;                        // siğimni yangilaymiz
    S.front = 0;                       // yangi massivda boşi 0-indeksda
    S.back = count - 1;                // oxiri esa element sonidan bitta kam
}

// Navbat oxiriga element qöşiş
void EnQueue(DinArrayQueue &S, int d) {
    if (IsFullQueue(S))
        ResizeQueue(S);                // joy qolmasa, siğimni oşiramiz
    S.back = (S.back + 1) % S.size;    // back ni siklik ravişda suramiz
    S.array[S.back] = d;               // qiymatni yozamiz
    if (S.front == -1) S.front = S.back; // birinçi element bölsa, front ham unga qöyiladi
}

// Navbat boşidagi elementni olib taşlaş va qaytariş
int DeQueue(DinArrayQueue &S) {
    if (IsEmptyQueue(S)) {
        cout << "navbat bo'sh\n";
        return INT_MIN;                // xatolik belgisi
    }
    int d = S.array[S.front];          // boşidagi qiymatni saqlaymiz
    if (S.front == S.back)
        S.front = S.back = -1;         // oxirgi element edi: navbat böşaydi
    else
        S.front = (S.front + 1) % S.size; // front ni siklik ravişda suramiz
    return d;
}

// Navbat boşidagi elementni öçirmasdan köriş
int Front(DinArrayQueue S) {
    if (IsEmptyQueue(S)) {
        cout << "navbat bo'sh\n";
        return INT_MIN;
    }
    return S.array[S.front];
}

// Navbatni öçiriş
void DeleteQueue(DinArrayQueue &S) {
    if (S.array) delete[] S.array;
    S.array = nullptr;
    S.size = 0;
    S.front = S.back = -1;
}

int main() {
    DinArrayQueue Q = CreateDinArrayQueue();

    for (int i = 1; i <= 6; i++)
        EnQueue(Q, i * 10);            // 10 20 30 40 50 60

    cout << QueueSize(Q) << endl;      // 6
    cout << "size=" << Q.size << endl; // 8 (1->2->4->8)

    cout << DeQueue(Q) << endl;        // 10
    cout << DeQueue(Q) << endl;        // 20
    cout << Front(Q) << endl;          // 30

    DeleteQueue(Q);
    return 0;
}