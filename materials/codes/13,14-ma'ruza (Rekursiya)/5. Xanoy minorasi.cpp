// *********************************************************
// 6-misol. Xanoy minorasi (Hanoi Towers)
// *********************************************************
// Uçta tayoqça (from, inter, to) va n ta disk. Qoidalar:
//  - bir vaqtda faqat bitta diskni köçiriş mumkin,
//  - kiçik disk ustiga katta diskni qöyib bölmaydi.
// Algoritm: 1) n-1 ta diskni from -> inter ga, 2) n-diskni from -> to ga,
// 3) n-1 ta diskni inter -> to ga köçiriş. 3 ta disk uçun 7 ta harakat kerak.
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
using namespace std;

void Hanoy(int n, char from, char inter, char to) {
    if (n == 1)
        cout << "1-diskni " << from << " dan " << to << " ga ko'chiring" << endl;
    else {
        Hanoy(n - 1, from, to, inter);        // from --> inter
        cout << n << "-diskni " << from << " dan " << to << " ga ko'chiring" << endl;
        Hanoy(n - 1, inter, from, to);        // inter --> to
    }
}

int main() {
    int nDisks = 3;
    Hanoy(nDisks, 'A', 'B', 'C');
    return 0;
}
