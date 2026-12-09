// *********************************************************
// 4-misol. Faktorial n! (rekursiv usul)
// *********************************************************
// n! = n * (n-1)!, 0! = 1.
// Faktorialni hisoblaş rekursiyaning klassik namunasidir.
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
using namespace std;

int Factorial(int n) {
    if (n == 0) return 1;         // asosiy holat: 0! = 1
    return n * Factorial(n - 1);  // rekursiv holat
}

int main() {
    int n;
    cout << "Qiymat kiriting n: ";
    cin >> n;
    cout << n << "! = " << Factorial(n) << endl;
    return 0;
}
