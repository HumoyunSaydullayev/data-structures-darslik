// *********************************************************
// 3-misol. Tanlaş böyiça saralaş (Selection Sort)
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
using namespace std;

// Tanlaş orqali saralaş (Selection Sort)
// Ğoyasi: har bosqiçda saralanmagan qismdan eng kiçik elementni topib,
// uni saralanmagan qismning boşiga qöyiş
void SelectionSort(int A[], int n) {
    int i, j, min, tmp;

    for (i = 0; i < n; i++) {           // i - saralangan qismning çegarasi
        min = i;                        // dastlab i-elementni eng kiçik deb olamiz

        for (j = i + 1; j < n; j++)     // qolgan (saralanmagan) qismni qidiramiz
            if (A[j] < A[min])          // eng kiçik elementni topamiz
                min = j;                // topilgan indeksni eslab qolamiz

        // içki sikl tugagaç, eng kiçik elementni i-öringa qöyamiz
        tmp = A[min];
        A[min] = A[i];
        A[i] = tmp;
    }
}

int main() {
    int A[] = {5, 1, 4, 2, 8, 3};
    int n = sizeof(A) / sizeof(A[0]);   // massiv uzunligi: 6

    cout << "Saralashdan oldin: ";
    for (int i = 0; i < n; i++)
        cout << A[i] << " ";
    cout << endl;

    SelectionSort(A, n);

    cout << "Saralashdan keyin: ";
    for (int i = 0; i < n; i++)
        cout << A[i] << " ";
    cout << endl;

    return 0;
}