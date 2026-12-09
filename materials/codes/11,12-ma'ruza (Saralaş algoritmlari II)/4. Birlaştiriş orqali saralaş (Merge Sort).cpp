// *********************************************************
// 4-misol. Birlaştiriş orqali saralaş (Merge Sort)
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
using namespace std;

// Ikkita ketma-ket joylaşgan, alohida saralangan qism massivni
// (A[left..mid-1] va A[mid..right]) bitta saralangan qismga birlaştiradi.
// tmp[] - vaqtinçalik yordamçi massiv.
void Merge(int A[], int tmp[], int left, int mid, int right) {
    int start = left;                 // asl çegarani eslab qolamiz - oxirida kerak böladi
    int left_end = mid - 1;
    int pos = left;

    while ((left <= left_end) && (mid <= right)) {
        if (A[left] <= A[mid]) tmp[pos++] = A[left++];
        else                   tmp[pos++] = A[mid++];
    }
    while (left <= left_end) tmp[pos++] = A[left++];   // çap qismdan qolganlari
    while (mid <= right)     tmp[pos++] = A[mid++];     // öng qismdan qolganlari

    // vaqtinçalik massivdagi natijani asl massivga qaytarib köçiriş
    for (int i = start; i <= right; i++) A[i] = tmp[i];
}

// Birlaştiriş orqali saralaş (Merge Sort): massiv ikkiga bölinadi,
// har bir yarmi rekursiv tarzda saralanadi, söng Merge() bilan birlaştiriladi
void MergeSort(int A[], int tmp[], int left, int right) {
    if (right > left) {
        int mid = (right + left) / 2;
        MergeSort(A, tmp, left, mid);
        MergeSort(A, tmp, mid + 1, right);
        Merge(A, tmp, left, mid + 1, right);
    }
}

void Print(int A[], int n) {
    for (int i = 0; i < n; i++) cout << A[i] << " ";
    cout << endl;
}

int main() {
    int A[] = {23, 47, 81, 95, 7, 14, 39, 55, 62, 74};
    int n = sizeof(A) / sizeof(A[0]);
    int tmp[10];

    cout << "Saralanmagan massiv: "; Print(A, n);
    MergeSort(A, tmp, 0, n - 1);
    cout << "Saralangan massiv:   "; Print(A, n);
    return 0;
}
