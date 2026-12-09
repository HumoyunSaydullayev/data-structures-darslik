// *********************************************************
// 2-misol. Tartiblangan (saralangan) çiziqli qidiruv
// *********************************************************
// Massiv ösiş tartibida saralangan bölsa, A[i] qidirilayotgan qiymatdan
// katta bölişi bilan qidiruv töxtatiladi (erta töxtaş) - bu holda element yöq.
// Eng yomon holat vaqti: O(n). Xotira murakkabligi: O(1).
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
using namespace std;

// Saralangan massivda çiziqli qidiruv
int OrderSearch(int A[], int n, int data) {
    for (int i = 0; i < n; i++) {
        if (A[i] > data) return -1;     // erta töxtaş: undan keyingilari yanada katta
        if (A[i] == data) return i;     // topildi
    }
    return -1;
}

int main() {
    int A[] = {4, 7, 9, 15, 23, 30};    // ösiş tartibida saralangan
    int n = sizeof(A) / sizeof(A[0]);

    cout << "15 ning indeksi: " << OrderSearch(A, n, 15) << endl;   // 3
    cout << "12 ning indeksi: " << OrderSearch(A, n, 12) << endl;   // -1 (A[3]=15 > 12 da töxtaydi)
    cout << "30 ning indeksi: " << OrderSearch(A, n, 30) << endl;   // 5
    return 0;
}
