// *********************************************************
// 1-misol. Bir boğlamli röyxat yaratiş va çop etiş
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>   // cin, cout uçun
using namespace std;

// Bir boğlamli röyxat tuguni
struct Node {
    int data;       // tugundagi qiymat
    Node *next;     // keyingi tugunga körsatkiç (oxirgisida 0)
};

int main() {
    int n;
    Node *head = new Node;   // birinçi tugun (röyxat boşi)
    Node *p = head;          // joriy tugun

    cin >> n;                // elementlar sonini kiritiş
    cin >> p->data;          // birinçi tugunning qiymatini kiritiş

    // Qolgan tugunlarni kiritiş
    for (int i = 0; i < n - 1; i++) {
        p->next = new Node;  // yangi tugun yaratib, röyxat oxiriga ulaymiz
        p = p->next;         // yangi tugunga ötamiz
        cin >> p->data;      // qiymatini kiritamiz
    }
    p->next = 0;             // oxirgi tugun: keyingisi yöq

    // Röyxatni çop etiş
    p = head;
    while (p) {
        cout << p->data << " ";
        p = p->next;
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