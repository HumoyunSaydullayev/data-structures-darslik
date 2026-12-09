// *********************************************************
// 2-misol. 1 dan n gaça sonlar yiğindisi (rekursiv usul)
// *********************************************************
// Sum(n) = n + Sum(n-1) - funksiya özini argumentini kamaytirib çaqiradi.
// Rekursiyani töxtatiş uçun albatta asosiy holat (base case) kerak: n == 1.
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
using namespace std;

// Rekursiv yiğindi
int Sum(int n) {
    if (n == 1) return 1;         // asosiy holat: rekursiya şu yerda töxtaydi
    return n + Sum(n - 1);        // rekursiv holat: özini n-1 bilan çaqiradi
}

int Sum_kuzatuv(int n) {
    cout << " n=" << n << " uchun chaqirish" << endl;
    if (n == 1) {
        cout << " Qaytariladigan qiymat: 1" << endl;
        return 1;                 // asosiy holat
    }
    int s = n + Sum_kuzatuv(n - 1);       // rekursiv çaqiruv - natija qaytgunça kutiladi
    cout << " Qaytariladigan qiymat: " << s << endl;
    return s;
}

int main() {
    int n;
    cout << "Qiymat kiriting n: ";
    cin >> n;
    cout << "Yig'indi: " << Sum(n) << endl;

    int natija = Sum_kuzatuv(n);          // avval hisoblaymiz (kuzatuv çiqişi şu yerda bosiladi)
    cout << "Yig'indi: " << natija << endl;
    return 0;
}
