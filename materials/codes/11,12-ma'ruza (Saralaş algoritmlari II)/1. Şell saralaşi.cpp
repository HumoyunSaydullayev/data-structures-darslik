// *********************************************************
// 1-misol. Şell saralaşi (Şell Sort)
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
using namespace std;

// Şell saralaş (Şell Sort) - h-oraliq (gap) yordamida bir-biridan
// uzoqda joylaşgan elementlarni taqqoslab tartiblaydigan algoritm.
// h qadam-baqadam kamaytirilib, oxirida h=1 bölganda oddiy
// joylaştiriş orqali saralaşga (insertion sort) ötiladi.
void ShellSort(int A[], int n) {
    int i, j, h, v;
    h = 1;
    while (h <= n / 3) h = h * 3 + 1;        // boşlanğiç h ni topiş (Knuth ketma-ketligi)
    while (h > 0) {
        for (i = h; i < n; i++) {
            v = A[i];
            j = i;
            // avval çegarani (j>h-1), keyin qiymatni tekşiramiz - aks holda
            // A[j-h] manfiy indeksga çiqib ketişi mumkin edi
            while (j > h - 1 && A[j - h] >= v) {
                A[j] = A[j - h];
                j -= h;
            }
            A[j] = v;
        }
        h /= 3;                              // oraliqni kamaytiriş
    }
}

void Print(int A[], int n) {
    for (int i = 0; i < n; i++) cout << A[i] << " ";
    cout << endl;
}

int main() {
    int A[] = {59, 20, 17, 13, 28, 14, 23, 83, 36, 98, 11, 70, 65, 41, 42, 15};
    int n = sizeof(A) / sizeof(A[0]);

    cout << "Saralanmagan massiv: "; Print(A, n);
    ShellSort(A, n);
    cout << "Saralangan massiv:   "; Print(A, n);
    return 0;
}
