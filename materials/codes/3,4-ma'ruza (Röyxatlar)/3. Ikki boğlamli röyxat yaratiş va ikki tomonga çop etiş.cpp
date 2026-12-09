// *********************************************************
// 3-misol. Ikki boğlamli röyxat yaratiş va ikki tomonga çop etiş
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>   // cin, cout uçun
using namespace std;

Ikki bog'lamli ro'yxat tuguni
struct DlistNode {
    int data;             // tugundagi qiymat
    DlistNode *next;      // keyingi tugunga körsatkiç
    DlistNode *prev;      // oldingi tugunga körsatkiç
};

int main() {
    int n;
    DlistNode *head = new DlistNode;   // boş tugun
    DlistNode *tail = head;            // oxirgi tugun (hozirça boş tugunning özi)
    head->prev = 0;                    // boşning oldida tugun yöq
    tail->next = 0;
    DlistNode *p = head;               // joriy tugun

    cin >> n;                          // elementlar sonini kiritiş
    cin >> p->data;                    // birinçi tugunning qiymatini kiritiş

    // Qolgan tugunlarni kiritiş
    for (int i = 0; i < n - 1; i++) {
        p->next = new DlistNode;       // yangi tugunni oxiriga ulaymiz
        p->next->prev = p;             // yangi tugun orqaga eski tugunga ulanadi
        p = p->next;                   // yangi tugunga ötamiz
        cin >> p->data;                // qiymatini kiritamiz
    }
    p->next = 0;                       // oxirgi tugundan keyin tugun yöq
    tail = p;                          // tail oxirgi tugunni körsatadi

    // Boşidan boşlab bosmaga çiqariş
    p = head;
    while (p) {
        cout << p->data << " ";
        p = p->next;
    }
    cout << endl;

    // Oxiridan boşlab bosmaga çiqariş
    p = tail;
    while (p) {
        cout << p->data << " ";
        p = p->prev;
    }
    cout << endl;

    // Xotirani böşatiş
    while (head) {
        p = head->next;
        delete head;
        head = p;
    }
    return 0;
}