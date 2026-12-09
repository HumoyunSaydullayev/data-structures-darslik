// *********************************************************
// 2-misol. Xeş-jadval: kolliziyani zanjirlaş usuli bilan hal qiliş
// *********************************************************
// Jadvalning har bir katagi bir boğlamli röyxat (zanjir) boşiga körsatkiç saqlaydi.
// Bir xil xeş qiymatiga ega elementlar şu katakning zanjiriga ulanadi.
// Xeş funksiya: h(x) = x mod tableSize. Slayd 23 misoli: 7, 54, 20, 1, 45, 32, 10, 44.
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
using namespace std;

const int tableSize = 10;          // jadval ölçami (slayd 23 misolidagi kabi 5 ham qilib köriş mumkin)

// Zanjir elementi (bir boğlamli röyxat tuguni)
struct Element {
    int item;
    Element* next;
};

Element* hashtable[tableSize];     // har bir katak - zanjir boşiga körsatkiç

// Jadvalni tozalaş: barça zanjirlar böş
void init() {
    for (int i = 0; i < tableSize; i++) {
        hashtable[i] = NULL;
    }
}

// Yangi zanjir elementi yaratiş
Element* createElement(int x) {
    Element* newElement = new Element;
    newElement->item = x;
    newElement->next = NULL;
    return newElement;
}

// Xeş funksiya: h(x) = x mod tableSize
int hfunc(int x) {
    return x % tableSize;
}

// Elementni kiritiş: mos zanjirning oxiriga qöşiladi
void add(int x) {
    int h = hfunc(x);
    if (hashtable[h] == NULL) {
        hashtable[h] = createElement(x);       // zanjir böş edi
    } else {
        Element* temp = hashtable[h];
        while (temp->next != NULL) {
            temp = temp->next;                 // zanjir oxirigaça
        }
        temp->next = createElement(x);
    }
}

// Bitta zanjirni çiqariş
void displayChain(Element* chain) {
    Element* temp = chain;
    while (temp != NULL) {
        cout << temp->item << " ";
        temp = temp->next;
    }
}

// Barça zanjirlardagi elementlarni ketma-ket çiqariş
void displayTable() {
    for (int i = 0; i < tableSize; i++) {
        displayChain(hashtable[i]);
    }
    cout << endl;
}

// Har bir katakni zanjiri bilan çiqariş: "indeks -> elementlar"
void traceTable() {
    for (int i = 0; i < tableSize; i++) {
        cout << i << " -> ";
        displayChain(hashtable[i]);
        cout << endl;
    }
}

// Xotirani böşatiş
void freeTable() {
    for (int i = 0; i < tableSize; i++) {
        Element* temp = hashtable[i];
        while (temp != NULL) {
            Element* nxt = temp->next;
            delete temp;
            temp = nxt;
        }
        hashtable[i] = NULL;
    }
}

int main() {
    init();
    // Slayd 23 misoli: 7, 54, 20, 1, 45, 32, 10, 44
    int a[] = {7, 54, 20, 1, 45, 32, 10, 44};
    for (int x : a) add(x);

    displayTable();                // 20 10 1 32 54 44 45 7  (tableSize = 10 bölganda)
    traceTable();
    freeTable();
    return 0;
}
