// *********************************************************
// 2-misol. Tezkor saralaş algoritmi (QuickSort)
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
using namespace std;

// Ikkita elementning joyini almaştiriş
void exch(int &a, int &b) {
    int t = a;
    a = b;
    b = t;
}

// Massivni tayanç (pivot) element A[r] asosida ikki qismga ajratiş:
// çap qismdagi elementlar tayançdan kiçik, öng qismdagilar katta böladi.
// Qaytaradi: tayanç elementning yakuniy (töğri) örni.
int Partition(int A[], int l, int r) {
    int i = l - 1, j = r;
    int v = A[r];                              // tayanç element - qism massivning oxirgi elementi
    for (;;) {
        while (A[++i] < v);                     // çapdan: tayançdan katta elementni qidiriş
        while (v < A[--j]) if (j == l) break;    // öngdan: tayançdan kiçik elementni qidiriş
        if (i >= j) break;                       // körsatkiçlar kesişsa, töxtatiş
        exch(A[i], A[j]);
    }
    exch(A[i], A[r]);                            // tayanç elementni öz örniga qöyiş
    return i;
}

// Tezkor saralaş (Quicksort): "böl va hukmronlik qil" strategiyasiga asoslangan.
// 1) Böliş: Partition() massivni ikkiga ajratadi.
// 2) Hukmronlik qiliş: ikkala qism rekursiv tarzda saralanadi.
// 3) Kombinatsiya: qismlar allaqaçon öz örnida bölgani uçun qöşimça amal kerak emas.
void QuickSort(int A[], int l, int r) {
    if (r > l) {
        int q = Partition(A, l, r);
        QuickSort(A, l, q - 1);
        QuickSort(A, q + 1, r);
    }
}

void Print(int A[], int n) {
    for (int i = 0; i < n; i++) cout << A[i] << " ";
    cout << endl;
}

int main() {
    int A[] = {43, 69, 63, 12, 94, 27, 78, 3, 50, 36};
    int n = sizeof(A) / sizeof(A[0]);

    cout << "Saralanmagan massiv: "; Print(A, n);
    QuickSort(A, 0, n - 1);
    cout << "Saralangan massiv:   "; Print(A, n);
    return 0;
}
