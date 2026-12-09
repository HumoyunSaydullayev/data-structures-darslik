// *********************************************************
// 2-misol. Bir boğlamli röyxat ustida amallar (uzunlik, joylaştiriş, olib taşlaş)
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>   // cout uçun
using namespace std;

// Bir boğlamli röyxat tuguni
struct Node {
    int data;       // tugundagi qiymat
    Node *next;     // keyingi tugunga körsatkiç
};

// Röyxatni bosib ötiş: tugunlar sonini hisoblaş
int ListLength(Node *head) {
    int count = 0;
    Node *p = head;
    while (p) {                   // har bir tugun uçun
        count++;                  // hisoblagiçni oşiramiz
        p = p->next;              // keyingi tugunga ötamiz
    }
    return count;
}

// Röyxatni ekranga çiqariş
void Print(Node *head) {
    Node *p = head;
    while (p) {
        cout << p->data << " ";
        p = p->next;
    }
    cout << endl;
}

// pos-öringa yangi tugun joylaştiriş (pos = 1 bölsa, röyxat boşiga)
void InsertNodeLL(Node *&head, int d, int pos) {   // *& : head ning özi özgarişi mumkin
    int k = 1;
    Node *p, *q, *newNode;
    newNode = new Node;           // yangi tugun uçun xotira ajratamiz
    newNode->data = d;            // qiymatni yozamiz
    p = head;
    if (pos == 1) {               // röyxat boşiga joylaştiriş
        newNode->next = p;        // yangi tugun eski boşga ulanadi
        head = newNode;           // yangi tugun endi röyxat boşi
    } else {                      // röyxat örtasiga yoki oxiriga joylaştiriş
        while ((p != 0) && (k < pos)) {
            k++; q = p; p = p->next;   // q: pos-örindan oldingi tugun
        }
        q->next = newNode;        // oldingi tugun yangi tugunga ulanadi
        newNode->next = p;        // yangi tugun keyingi tugunga ulanadi
    }
}

// pos-örindagi tugunni olib taşlaş (pos röyxat uzunligidan oşmasligi kerak)
void DeleteNodeLL(Node *&head, int pos) {
    int k = 1;
    Node *p, *q;
    p = head;
    if (pos == 1) {               // röyxat boşini olib taşlaş
        head = head->next;        // boş keyingi tugunga ötadi
        delete p;
    } else {
        while ((p != 0) && (k < pos)) {
            k++; q = p; p = p->next;   // q: öçiriladigan tugundan oldingisi
        }
        q->next = p->next;        // oldingi tugun keyingisiga ulanadi
        delete p;                 // tugunni öçiramiz
    }
}

// Röyxatdagi barça tugunlarni olib taşlaş
void DeleteLL(Node *&head) {      // *& : head 0 bölişi çaqiruvçiga ham ta'sir qiladi
    Node *p, *q;
    p = head;
    while (p) {
        q = p->next;              // keyingi tugunni eslab qolamiz
        delete p;                 // joriy tugunni öçiramiz
        p = q;
    }
    head = 0;                     // röyxat böş
}

int main() {
    Node *head = 0;               // böş röyxat

    InsertNodeLL(head, 30, 1);    // 30
    InsertNodeLL(head, 20, 1);    // 20 30
    InsertNodeLL(head, 10, 1);    // 10 20 30
    InsertNodeLL(head, 15, 2);    // 10 15 20 30   (2-öringa)
    InsertNodeLL(head, 40, 5);    // 10 15 20 30 40 (oxiriga)
    Print(head);                  // 10 15 20 30 40
    cout << ListLength(head) << endl;   // 5

    DeleteNodeLL(head, 1);        // boşini olib taşlaymiz: 15 20 30 40
    DeleteNodeLL(head, 3);        // 3-tugunni (30) olib taşlaymiz: 15 20 40
    Print(head);                  // 15 20 40

    DeleteLL(head);               // barça xotirani böşatamiz
    cout << ListLength(head) << endl;   // 0
    return 0;
}