// *********************************************************
// 3-misol. Optimal tezkor saralaş algoritmi (QuickSort)
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
using namespace std;

void exch(int &a, int &b) {
    int t = a;
    a = b;
    b = t;
}

// a va b ni taqqoslab, kerak bölsa joyini almaştiradi (compare-exçange)
void comexch(int &a, int &b) {
    if (b < a) exch(a, b);
}

// Uçta elementning (çap, örta, öng) medianasini tanlab, uni A[r-1]
// öringa qöyadi. Bu tayanç elementni yomon holatlardan (masalan,
// deyarli saralangan massiv) himoya qiladi.
void median3(int A[], int l, int r) {
    int q = (l + r) / 2;
    comexch(A[l], A[q]);
    comexch(A[l], A[r]);
    comexch(A[q], A[r]);
    exch(A[q], A[r - 1]);
}

int Partition(int A[], int l, int r) {
    int i = l - 1, j = r;
    int v = A[r];
    for (;;) {
        while (A[++i] < v);
        while (v < A[--j]) if (j == l) break;
        if (i >= j) break;
        exch(A[i], A[j]);
    }
    exch(A[i], A[r]);
    return i;
}

// Kiçik massivlar uçun oddiy joylaştiriş orqali saralaş (insertion sort) -
// qisqa qism massivlarda tezkor saralaşga qaraganda samaraliroq işlaydi
void InsertionSort(int A[], int n) {
    for (int i = 1; i < n; i++) {
        int v = A[i];
        int j = i;
        while (j > 0 && A[j - 1] > v) {
            A[j] = A[j - 1];
            j--;
        }
        A[j] = v;
    }
}

// Optimal tezkor saralaş: M elementdan kiçik (yoki teng) qism massivlarni
// saralamasdan qoldiradi, çunki ularni keyinroq InsertionSort bilan
// tozalaş tezkor saralaşning rekursiya xarajatlaridan köra arzonroq.
static const int M = 10;
void QuickSort(int A[], int l, int r) {
    if (r - l <= M) return;
    median3(A, l, r);
    int q = Partition(A, l + 1, r - 1);
    QuickSort(A, l, q - 1);
    QuickSort(A, q + 1, r);
}

// Avval QuickSort yirik bölaklarni qisman saralaydi (M dan katta qismlarni),
// söng deyarli saralangan butun massiv InsertionSort bilan yakunlanadi
void SQuickSort(int A[], int l, int r) {
    QuickSort(A, l, r);
    InsertionSort(A, r - l + 1);
}

void Print(int A[], int n) {
    for (int i = 0; i < n; i++) cout << A[i] << " ";
    cout << endl;
}

int main() {
    int A[] = {43, 69, 63, 12, 94, 27, 78, 3, 50, 36, 85, 19, 7, 58, 31};
    int n = sizeof(A) / sizeof(A[0]);

    cout << "Saralanmagan massiv: "; Print(A, n);
    SQuickSort(A, 0, n - 1);
    cout << "Saralangan massiv:   "; Print(A, n);
    return 0;
}
