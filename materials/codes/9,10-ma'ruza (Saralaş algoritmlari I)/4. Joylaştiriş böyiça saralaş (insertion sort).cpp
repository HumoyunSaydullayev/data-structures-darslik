// *********************************************************
// 4-misol. Joylaştiriş böyiça saralaş (Insertion Sort)
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>

using namespace std;

// Joylaştiriş orqali saralaş (Insertion Sort)

// Ğoyasi: har bir elementni olib, undan oldingi
// saralangan qismdagi öz joyiga joylaştiriş

void InsertionSort(int A[], int n) {

    int i, j, v;

    for (i = 1; i < n; i++) {     // i - navbatdagi element
        v = A[i];                 // elementni vaqtinça saqlaymiz
        j = i;                    // uning indeksini saqlaymiz

        // Oldingi element v dan katta bölsa,
        // uni bir xona öngga suramiz
        while (j >= 1 && A[j - 1] > v) {
            A[j] = A[j - 1];
            j--;
        }

        // v elementini topilgan joyiga qöyamiz
        A[j] = v;
    }
}

int main() {

    int A[] = {5, 1, 4, 2, 8, 3};

    int n = sizeof(A) / sizeof(A[0]);   // massiv uzunligi: 6

    cout << "Saralashdan oldin: ";

    for (int i = 0; i < n; i++)
        cout << A[i] << " ";

    cout << endl;

    InsertionSort(A, n);

    cout << "Saralashdan keyin: ";

    for (int i = 0; i < n; i++)
        cout << A[i] << " ";

    cout << endl;

    return 0;
}