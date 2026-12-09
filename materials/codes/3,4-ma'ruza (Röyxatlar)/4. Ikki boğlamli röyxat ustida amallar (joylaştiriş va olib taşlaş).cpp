// *********************************************************
// 4-misol. Ikki boğlamli röyxat ustida amallar (joylaştiriş va olib taşlaş)
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>   // cout uçun
using namespace std;

// Ikki boğlamli röyxat tuguni
struct DlistNode {
    int data;             // tugundagi qiymat
    DlistNode *next;      // keyingi tugunga körsatkiç
    DlistNode *prev;      // oldingi tugunga körsatkiç
};

// Röyxatni boşidan oxiriga qarab çiqariş
void PrintForward(DlistNode *head) {
    for (DlistNode *p = head; p; p = p->next)
        cout << p->data << " ";
    cout << endl;
}

// Röyxatni oxiridan boşiga qarab çiqariş
void PrintBackward(DlistNode *tail) {
    for (DlistNode *p = tail; p; p = p->prev)
        cout << p->data << " ";
    cout << endl;
}

// Ikki boğlamli röyxat boşiga tugun joylaştiriş
void InsertHeadNodeDL(DlistNode *&head, int d) {
    DlistNode *newNode = new DlistNode;
    newNode->data = d;
    newNode->next = head;         // yangi tugun eski boşga ulanadi
    newNode->prev = 0;            // yangi boşning oldida tugun yöq
    head->prev = newNode;         // eski boş orqaga yangi tugunga ulanadi
    head = newNode;               // yangi tugun endi röyxat boşi
    return;
}

// Ikki boğlamli röyxat oxiriga tugun joylaştiriş
void InsertTailNodeDL(DlistNode *&tail, int d) {
    DlistNode *newNode = new DlistNode;
    newNode->data = d;
    newNode->next = 0;            // yangi oxirgi tugundan keyin tugun yöq
    newNode->prev = tail;         // yangi tugun orqaga eski oxirgiga ulanadi
    tail->next = newNode;         // eski oxirgi yangi tugunga ulanadi
    tail = newNode;               // yangi tugun endi röyxat oxiri
    return;
}

// Ikki boğlamli röyxat örtasiga yangi tugun joylaştiriş
void InsertPosNodeDL(DlistNode *head, int d, int pos) {
    int k = 1;
    DlistNode *p = head;
    DlistNode *newNode = new DlistNode;
    newNode->data = d;
    while (k < pos) { k++; p = p->next; }   // pos-örindagi tugunga boramiz
    newNode->next = p->next;      // yangi tugun keyingisiga ulanadi
    newNode->prev = p;            // yangi tugun orqaga p ga ulanadi
    p->next->prev = newNode;      // keyingi tugun orqaga yangi tugunga ulanadi
    p->next = newNode;            // p oldinga yangi tugunga ulanadi
    return;
}

// Ikki boğlamli röyxatning boş tugunini olib taşlaş
void DeleteHeadNodeDL(DlistNode *&head) {
    DlistNode *tmp = head;        // öçiriladigan tugunni eslab qolamiz
    head = head->next;            // boş keyingi tugunga ötadi
    head->prev = 0;               // yangi boşning oldida tugun yöq
    delete tmp;
    return;
}

// Ikki boğlamli röyxatning oxirgi tugunini olib taşlaş
void DeleteTailNodeDL(DlistNode *&tail) {
    DlistNode *tmp = tail;        // öçiriladigan tugunni eslab qolamiz
    tail = tail->prev;            // oxirgi tugun bitta orqaga suriladi
    tail->next = 0;               // yangi oxirgidan keyin tugun yöq
    delete tmp;
    return;
}

// Ikki boğlamli röyxatning berilgan pozitsiyadagi tugunini olib taşlaş (faqat örtadagi tugun uçun)
void DeletePosNodeDL(DlistNode *head, int pos) {
    int k = 1;
    DlistNode *tmp = head;
    while (k < pos) { k++; tmp = tmp->next; }   // pos-örindagi tugunga boramiz
    tmp->prev->next = tmp->next;  // oldingi tugun keyingisiga ulanadi
    tmp->next->prev = tmp->prev;  // keyingi tugun oldingisiga ulanadi
    delete tmp;
    return;
}

int main() {
    DlistNode *head = new DlistNode;   // birinçi tugun
    head->data = 20;
    head->next = head->prev = 0;
    DlistNode *tail = head;            // bitta tugun bölgani uçun boşi ham, oxiri ham şu

    InsertHeadNodeDL(head, 10);        // 10 20
    InsertTailNodeDL(tail, 30);        // 10 20 30
    InsertTailNodeDL(tail, 40);        // 10 20 30 40
    InsertPosNodeDL(head, 25, 2);      // 2-tugun (20) dan keyin: 10 20 25 30 40
    PrintForward(head);                // 10 20 25 30 40
    PrintBackward(tail);               // 40 30 25 20 10

    DeletePosNodeDL(head, 3);          // 3-tugun (25) olib taşlanadi: 10 20 30 40
    DeleteHeadNodeDL(head);            // 20 30 40
    DeleteTailNodeDL(tail);            // 20 30
    PrintForward(head);                // 20 30
    PrintBackward(tail);               // 30 20

    // Xotirani böşatiş
    while (head) {
        DlistNode *tmp = head->next;
        delete head;
        head = tmp;
    }
    return 0;
}
