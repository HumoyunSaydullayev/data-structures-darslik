// *********************************************************
// 5-misol. Interpolyatsion qidiriş (Interpolation Searç)
// *********************************************************
// Binar qidiruvning takomillaşgani: örta element örniga qiymatlar taqsimotiga
// qarab elementning taxminiy örni hisoblanadi:
//     mid = low + (high-low) * (data-A[low]) / (A[high]-A[low])
// Bir tekis taqsimlangan saralangan massivlarda eng tez işlaydi.
// Örtaça holat: O(log log n). Eng yomon holat: O(n).
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
using namespace std;

// Interpolyatsion qidiriş
int InterpolationSearch(int A[], int n, int data) {
    int low = 0, high = n - 1;
    while (low <= high && data >= A[low] && data <= A[high]) {
        // Barça elementlar teng bölsa A[high]-A[low] = 0 böladi va nolga böliş
        // xatosi yuz beradi - şuning uçun bu holatni alohida tekşiramiz
        if (A[high] == A[low]) return (A[low] == data) ? low : -1;

        int mid = low + (high - low) * (data - A[low]) / (A[high] - A[low]);
        if (A[mid] == data) return mid;     // topildi
        if (A[mid] < data) low = mid + 1;
        else high = mid - 1;
    }
    return -1;                              // topilmadi
}

int main() {
    int A[] = {10, 20, 30, 40, 50, 60, 70, 80, 90, 100};   // bir tekis taqsimlangan
    int n = sizeof(A) / sizeof(A[0]);

    cout << "70 ning indeksi: " << InterpolationSearch(A, n, 70) << endl;    // 6
    cout << "10 ning indeksi: " << InterpolationSearch(A, n, 10) << endl;    // 0
    cout << "55 ning indeksi: " << InterpolationSearch(A, n, 55) << endl;    // -1 (yöq)

    int B[] = {5, 5, 5, 5};                                // barça elementlar teng
    cout << "5 ning indeksi (teng elementlar): " << InterpolationSearch(B, 4, 5) << endl;   // 0
    return 0;
}
