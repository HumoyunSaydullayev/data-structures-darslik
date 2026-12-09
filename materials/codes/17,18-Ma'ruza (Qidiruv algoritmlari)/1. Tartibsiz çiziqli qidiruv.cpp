// *********************************************************
// 1-misol. Tartibsiz çiziqli qidiruv (Linear Searç)
// *********************************************************
// Massiv elementlari tartiblanmagan bölsa, qidirilayotgan elementni topiş uçun
// massiv boşidan oxirigaça har bir element ketma-ket tekşiriladi.
// Topilsa - indeks, topilmasa - -1 qaytariladi.
// Vaqt murakkabligi: O(n). Xotira murakkabligi: O(1).
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
using namespace std;

// Tartibsiz çiziqli qidiruv
int LinearSearch(int A[], int n, int data) {
    for (int i = 0; i < n; i++) {
        if (A[i] == data) return i;     // topildi - indeksni qaytaramiz
    }
    return -1;                          // massiv oxirigaça topilmadi
}

int main() {
    int A[] = {8, 15, 23, 4, 42, 16, 7};
    int n = sizeof(A) / sizeof(A[0]);

    cout << "23 ning indeksi: " << LinearSearch(A, n, 23) << endl;   // 2
    cout << "7 ning indeksi:  " << LinearSearch(A, n, 7) << endl;    // 6
    cout << "99 ning indeksi: " << LinearSearch(A, n, 99) << endl;   // -1 (yöq)
    return 0;
}
