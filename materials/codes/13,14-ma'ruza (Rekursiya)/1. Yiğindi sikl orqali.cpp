// *********************************************************
// 1-misol. 1 dan n gaça sonlar yiğindisi (tsikl orqali, rekursiyasiz)
// *********************************************************
// Rekursiv usul bilan soliştiriş uçun avval oddiy tsiklli yeçimlar:
// for va while operatorlari yordamida 1+2+...+n yiğindisi hisoblanadi.
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
using namespace std;

// for tsikli orqali yiğindi
int SumFor(int n) {
    int s = 0;
    for (int i = 1; i <= n; i++)
        s += i;                   // har bir i ni yiğindiga qöşamiz
    return s;
}

// while tsikli orqali yiğindi
int SumWhile(int n) {
    int s = 0;
    while (n) {                   // n 0 bölgunça
        s += n;
        --n;
    }
    return s;
}

int main() {
    int n;
    cout << "Qiymat kiriting n: ";
    cin >> n;
    cout << "for orqali:   " << SumFor(n) << endl;
    cout << "while orqali: " << SumWhile(n) << endl;
    return 0;
}
