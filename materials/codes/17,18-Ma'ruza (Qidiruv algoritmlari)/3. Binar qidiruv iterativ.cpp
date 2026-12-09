// *********************************************************
// 3-misol. Binar (ikkilik) qidiruv - iterativ usul
// *********************************************************
// Faqat SARALANGAN massivlarda işlaydi. Har qadamda örta element (mid)
// qidirilayotgan qiymat bilan soliştiriladi va qidiruv maydoni yarmiga qisqaradi.
// Vaqt murakkabligi: O(log n). Xotira murakkabligi: O(1).
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
using namespace std;

// Iterativ usul
int BinarySearchIter(int A[], int n, int data) {
    int low = 0, high = n - 1;              // qidiruv çegaralari
    while (low <= high) {
        int mid = (low + high) / 2;         // örta element indeksi
        if (A[mid] == data) return mid;     // topildi
        if (A[mid] < data) low = mid + 1;   // öng yarmida davom etamiz
        else high = mid - 1;                // çap yarmida davom etamiz
    }
    return -1;                              // topilmadi
}

int main() {
    int A[] = {3, 7, 11, 15, 19, 23, 29, 35};   // saralangan massiv
    int n = sizeof(A) / sizeof(A[0]);

    cout << "19 ning indeksi: " << BinarySearchIter(A, n, 19) << endl;   // 4
    cout << "3 ning indeksi:  " << BinarySearchIter(A, n, 3) << endl;    // 0
    cout << "5 ning indeksi:  " << BinarySearchIter(A, n, 5) << endl;    // -1 (yöq)
    return 0;
}
