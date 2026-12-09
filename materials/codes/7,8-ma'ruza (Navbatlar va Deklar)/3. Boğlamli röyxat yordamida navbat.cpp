// *********************************************************
// 3-misol. Bir boğlangan röyxat yordamida navbatni amalga oşiriş
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>   // cout uçun
using namespace std;

// Röyxat tuguni
struct ListNode {
    int data;          // tugundagi qiymat
    ListNode *next;    // keyingi tugunga körsatkiç
};

// Navbat strukturasi: front (boşi) va back (oxiri) ga körsatkiçlar
struct Queue {
    ListNode *front;   // navbat boşidagi tugun
    ListNode *back;    // navbat oxiridagi tugun
};

// Böş navbat yaratiş
Queue* CreateQueue() {
    Queue *Q = new Queue;      // Queue strukturasi uçun xotira
    Q->front = Q->back = 0;    // ikkalasi ham böş
    return Q;
}

// Navbat böşmi?
bool IsEmptyQueue(Queue *Q) {
    return Q->front == 0;
}

// Navbat oxiriga element qöşiş
void EnQueue(Queue *&Q, int d) {
    ListNode *tmp = new ListNode;   // yangi tugun
    tmp->data = d;
    tmp->next = 0;                  // u oxirgi böladi, next yöq

    if (Q->back)                    // navbat böş bölmasa,
        Q->back->next = tmp;        // eski oxirini yangisiga ulaymiz
    Q->back = tmp;                  // yangi tugun endi oxiri

    if (!Q->front)                  // agar navbat böş edi,
        Q->front = Q->back;         // front ham şu tugunga tenglaşadi
}

// Navbat boşidagi elementni olib taşlaş va qaytariş
int DeQueue(Queue *&Q) {
    ListNode *tmp;
    int data = 0;
    if (IsEmptyQueue(Q)) {
        cout << "navbat bo'sh\n";
        return 0;
    } else {
        data = Q->front->data;      // qiymatni saqlaymiz
        tmp = Q->front;             // öçiriladigan tugunni eslab qolamiz
        Q->front = Q->front->next;  // front ni keyingi tugunga ötkazamiz
        delete tmp;                 // eski boşini öçiramiz
        if (!Q->front) Q->back = 0; // navbat böşab qolgan bölsa, back ham 0
        return data;
    }
}

// Navbat boşidagi elementni öçirmasdan köriş
int Front(Queue *Q) {
    if (IsEmptyQueue(Q)) {
        cout << "navbat bo'sh\n";
        return 0;
    } else
        return Q->front->data;
}

// Navbatni butunlay öçiriş
void DeleteQueue(Queue *&Q) {
    ListNode *tmp, *p = Q->front;
    while (p) {                 // har bir tugun böylab yuramiz
        tmp = p;
        p = p->next;
        delete tmp;
    }
    delete Q;                   // Queue strukturasining özini ham öçiramiz
}

// Navbatdagi elementlar sonini hisoblaş
int SizeQueue(Queue *Q) {
    int k = 0;
    ListNode *p = Q->front;
    while (p) {
        k++;
        p = p->next;
    }
    return k;
}

// Navbatni ekranga çiqariş (boşidan oxirigaça)
void PrintQueue(Queue *Q) {
    ListNode *p = Q->front;
    while (p) {
        cout << p->data << " ";
        p = p->next;
    }
    cout << endl;
}

int main() {
    Queue *Que = CreateQueue();     // böş navbat yaratamiz

    int a[] = {5, 4, 7, -5, 4, 2};  // massiv, 6 ta element
    int n = sizeof(a) / sizeof(a[0]); // massiv uzunligi (6)

    for (int i = 0; i < n; i++)     // hamma elementni navbatga qöşamiz
        EnQueue(Que, a[i]);

    cout << SizeQueue(Que) << endl; // 6
    PrintQueue(Que);                // 5 4 7 -5 4 2

    DeQueue(Que);
    DeQueue(Que);
    PrintQueue(Que);                // 7 -5 4 2

    DeleteQueue(Que);
    return 0;
}