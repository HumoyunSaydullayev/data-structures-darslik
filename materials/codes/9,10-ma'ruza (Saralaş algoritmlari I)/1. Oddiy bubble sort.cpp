// *********************************************************
// 1-misol. Oddiy pufakçali saralaş (Bubble Sort)
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
using namespace std;

// Oddiy pufakçali saralaş
// Eng yaxşi holatda ham O(n^2), çunki massiv saralangan bölsa ham
// barça soliştirişlar bajariladi
void BubbleSort(int A[], int n) {
    int tmp;
    // k - har bosqiçda soliştiriladigan qismning oxirgi indeksi
    // har ötişda eng katta element oxiriga "kötariladi", şuning uçun k kamayadi
    for (int k = n - 1; k >= 0; k--)
        for (int i = 0; i <= k - 1; i++)
            if (A[i] > A[i + 1]) {       // qöşni elementlar tartibsiz bölsa
                tmp = A[i];              // ularni almaştiramiz
                A[i] = A[i + 1];
                A[i + 1] = tmp;
            }
}

int main() {
    int A[] = {5, 1, 4, 2, 8};
    int n = sizeof(A) / sizeof(A[0]);   // massiv uzunligi: 5

    BubbleSort(A, n);

    for (int i = 0; i < n; i++)
        cout << A[i] << " ";
    cout << endl;

    return 0;
}