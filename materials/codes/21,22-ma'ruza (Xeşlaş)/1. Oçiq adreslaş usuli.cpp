// *********************************************************
// 1-misol. Xeş-jadval: kolliziyani oçiq adreslaş usuli bilan hal qiliş
// *********************************************************
// Barça elementlar jadvalning özida saqlanadi. Element tuşişi kerak bölgan katak band bölsa,
// keyingi kataklar ketma-ket (çiziqli) tekşirilib, birinçi böş katakka joylaştiriladi.
// Xeş funksiya: h(x) = x mod tableSize. Jadval tölib qolsa, element qöşilmaydi.
// Slayd 22 misoli: 7, 54, 20, 1, 45, 32 raqamlari, söng 50 va 33.
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
using namespace std;

const int tableSize = 10;          // jadval ölçami (slaydda size deb nomlangan)

struct Element {
    int item;                      // saqlanayotgan qiymat
    bool empty;                    // katak böşmi?
};

Element hashtable[tableSize];

// Xeş funksiya: h(x) = x mod tableSize
int hfunc(int x) {
    return x % tableSize;
}

// Jadvalni tozalaş: barça kataklar böş
void init() {
    for (int i = 0; i < tableSize; i++) {
        hashtable[i].empty = true;
    }
}

// x uçun böş katak topiş: h(x) dan başlab, keyingi kataklar aylana böylab tekşiriladi
int getEmptyPosition(int x) {
    int h = hfunc(x);
    int i = h;
    int trials = 0;
    while (trials < tableSize) {
        if (hashtable[i].empty) {
            return i;              // böş katak topildi
        }
        i = (i + 1) % tableSize;   // keyingi katak (oxiridan boşiga qaytadi)
        trials++;
    }
    return -1;                     // jadval tölgan
}

// Elementni kiritiş
void add(int x) {
    int pos = getEmptyPosition(x);
    if (pos == -1) {
        cout << "No place\n";      // böş joy yöq
    } else {
        hashtable[pos].item = x;
        hashtable[pos].empty = false;
    }
}

// Jadvaldagi elementlarni çiqariş (böş kataklar ötkazib yuboriladi)
void displayTable() {
    for (int i = 0; i < tableSize; i++) {
        if (!hashtable[i].empty) {
            cout << hashtable[i].item << " ";
        }
    }
    cout << endl;
}

// Jadvalning har bir katagini çiqariş (böş katak = -1)
void traceTable() {
    for (int i = 0; i < tableSize; i++) {
        if (!hashtable[i].empty) {
            cout << hashtable[i].item << " ";
        } else {
            cout << -1 << " ";
        }
    }
    cout << endl;
}

int main() {
    init();
    // Slayd 22 misoli: h(x) = x mod 10
    int a[] = {7, 54, 20, 1, 45, 32};
    for (int x : a) add(x);

    cout << "Başlanğiç jadval:" << endl;
    displayTable();                // 20 1 32 54 45 7
    traceTable();                  // 20 1 32 -1 54 45 -1 7 -1 -1

    add(50);                       // h=0 band, 1 band, 2 band -> 3-katakka tuşadi
    add(33);                       // h=3 band, 4 band, 5 band -> 6-katakka tuşadi

    cout << "50 va 33 qöşilgandan keyin:" << endl;
    displayTable();                // 20 1 32 50 54 45 33 7
    traceTable();                  // 20 1 32 50 54 45 33 7 -1 -1
    return 0;
}
