// *********************************************************
// 4-misol. Binar (ikkilik) qidiruv - rekursiv usul
// *********************************************************
// Iterativ usul bilan bir xil ğoya, lekin funksiya özini qidiruv maydonining
// yarmi uçun qayta çaqiradi. Asosiy holat: low > high (element yöq).
// Vaqt murakkabligi: O(log n). Xotira: O(log n) (rekursiya steki).
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
using namespace std;

// Rekursiv usul
int BinarySearchRec(int A[], int low, int high, int data) {
    if (low > high) return -1;                          // asosiy holat: topilmadi
    int mid = (low + high) / 2;
    if (A[mid] == data) return mid;                     // topildi
    if (A[mid] < data)
        return BinarySearchRec(A, mid + 1, high, data); // öng yarmi
    return BinarySearchRec(A, low, mid - 1, data);      // çap yarmi
}

int main() {
    int A[] = {3, 7, 11, 15, 19, 23, 29, 35};   // saralangan massiv
    int n = sizeof(A) / sizeof(A[0]);

    cout << "19 ning indeksi: " << BinarySearchRec(A, 0, n - 1, 19) << endl;   // 4
    cout << "35 ning indeksi: " << BinarySearchRec(A, 0, n - 1, 35) << endl;   // 7
    cout << "5 ning indeksi:  " << BinarySearchRec(A, 0, n - 1, 5) << endl;    // -1 (yöq)
    return 0;
}
