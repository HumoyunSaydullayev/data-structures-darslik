// *********************************************************
// 2-misol. Yaxşilangan pufakçali saralaş (Bubble Sort)
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
using namespace std;

// Yaxşilangan pufakçali saralaş (erta töxtaş bilan)
// Agar biror ötişda almaştiriş bölmasa, massiv allaqaçon saralangan,
// şuning uçun sikl darhol töxtaydi
void BubbleSort(int A[], int n) {
    int tmp, k, swp = 1;   // swp - şu ötişda almaştiriş bölganini bildiradi

    for (k = n - 1; k >= 0 && swp; k--) {   // swp = 0 bölsa, sikl töxtaydi
        swp = 0;                            // har yangi ötişda qayta 0 ga tenglaymiz
        for (int i = 0; i <= k - 1; i++)
            if (A[i] > A[i + 1]) {
                tmp = A[i];
                A[i] = A[i + 1];
                A[i + 1] = tmp;
                swp = 1;                     // almaştiriş böldi, demak hali saralanmagan
            }
    }
}

int main() {
    int A[] = {1, 2, 3, 4, 5};   // allaqaçon saralangan massiv (eng yaxşi holat)
    int n = sizeof(A) / sizeof(A[0]);

    BubbleSort(A, n);

    for (int i = 0; i < n; i++)
        cout << A[i] << " ";
    cout << endl;

    return 0;
}