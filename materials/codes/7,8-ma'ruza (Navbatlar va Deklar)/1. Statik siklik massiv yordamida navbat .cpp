// *********************************************************
// 1-misol. Statik siklik massiv yordamida navbatni amalga oşiriş
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>   // cout uçun
#include <climits>    // INT_MIN uçun
using namespace std;

#define MAXSIZE 10    // navbatning maksimal siğimi

// Siklik navbat strukturasi: statik massiv asosida
struct ArrayQueue {
    int size;              // maksimal siğim
    int front, back;       // boşi va oxiri indekslari (böş bölsa ikkalasi -1)
    int array[MAXSIZE];    // elementlar massivi
};

// Böş navbat yaratiş
ArrayQueue CreateArrQueue() {
    ArrayQueue S;
    S.size = MAXSIZE;
    S.front = S.back = -1;   // -1 = navbat böş
    return S;
}

// Navbat böşmi?
bool IsEmptyQueue(ArrayQueue S) {
    return S.front == -1;
}

// Navbat tölami? (back dan keyingi joy front bölsa)
bool IsFullQueue(ArrayQueue S) {
    return (S.back + 1) % S.size == S.front;   // % : massiv oxiridan boşiga qaytiş
}

// Navbatdagi elementlar soni
int QueueSize(ArrayQueue S) {
    if (IsEmptyQueue(S)) return 0;
    return (S.back - S.front + S.size) % S.size + 1;
}

// Navbat oxiriga element qöşiş
void EnQueue(ArrayQueue &S, int d) {
    if (IsFullQueue(S)) {
        cout << "navbat to'la\n";
    } else {
        S.back = (S.back + 1) % S.size;   // back ni siklik ravişda oldinga suramiz
        S.array[S.back] = d;              // qiymatni yozamiz
        if (S.front == -1) S.front = S.back;   // birinçi element bölsa, front ham unga qöyiladi
    }
}

// Navbat boşidagi elementni olib taşlaş va qaytariş
int DeQueue(ArrayQueue &S) {
    if (IsEmptyQueue(S)) {
        cout << "navbat bo'sh\n";
        return INT_MIN;                   // xatolik belgisi
    }
    int d = S.array[S.front];             // boşidagi qiymatni saqlaymiz
    if (S.front == S.back)
        S.front = S.back = -1;            // oxirgi element edi: navbat böşaydi
    else
        S.front = (S.front + 1) % S.size; // front ni siklik ravişda oldinga suramiz
    return d;
}

// Navbat boşidagi elementni öçirmasdan köriş
int Front(ArrayQueue S) {
    if (IsEmptyQueue(S)) {
        cout << "navbat bo'sh\n";
        return INT_MIN;
    }
    return S.array[S.front];
}

int main() {
    ArrayQueue Q = CreateArrQueue();

    for (int i = 1; i <= 5; i++)
        EnQueue(Q, i * 10);               // 10 20 30 40 50

    cout << QueueSize(Q) << endl;         // 5
    cout << DeQueue(Q) << endl;           // 10
    cout << DeQueue(Q) << endl;           // 20
    cout << Front(Q) << endl;             // 30

    for (int i = 6; i <= 12; i++)
        EnQueue(Q, i * 10);               // 60 ... 120 (back massiv boşiga qaytadi)

    cout << QueueSize(Q) << endl;         // 10 (töla)
    EnQueue(Q, 130);                      // "navbat töla"

    while (!IsEmptyQueue(Q))
        cout << DeQueue(Q) << " ";        // 30 40 ... 120
    cout << endl;

    cout << DeQueue(Q) << endl;           // "navbat böş", INT_MIN
    return 0;
}