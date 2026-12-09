// *********************************************************
// 1-misol. Statik massiv asosida stek (stack) ma'lumotlar tuzilmasi
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>   // cout (ekranga çiqariş) uçun
#include <climits>    // INT_MIN (xatolik belgisi sifatida) uçun
using namespace std;

#define MAXSIZE 10    // stekning maksimal siğimi (10 ta joy)

// Stek strukturasi: statik massiv asosida
struct ArrStack {
    int size;         // maksimal siğim (neçta joy bor)
    int top;          // tepadagi elementning INDEKSI (böş bölsa -1)
    int st[MAXSIZE];  // elementlar saqlanadigan massiv
};

// Böş stek yaratiş
ArrStack CreateStack() {
    ArrStack S;
    S.size = MAXSIZE; // siğimni belgilaymiz
    S.top = -1;       // -1 = hozirça heç qanday element yöq
    return S;
}

// Stek böşmi? (top -1 bölsa, element yöq)
bool IsEmptyStack(ArrStack S) { return S.top == -1; }

// Stek tölami? (top oxirgi indeksda bölsa: size - 1)
bool IsFullStack(ArrStack S)  { return S.top == S.size - 1; }

// Stekka element qöşiş
void Push(ArrStack &S, int d) {   // & orqali original stek özgaradi
    if (IsFullStack(S))
        cout << "stek to'la\n";   // overflow: joy qolmagan
    else
        S.st[++S.top] = d;        // avval top ni 1 ga oşiramiz, keyin d ni yozamiz
}

// Stekdan tepadagi elementni olib taşlaş va qiymatini qaytariş
int Pop(ArrStack &S) {
    if (IsEmptyStack(S)) {
        cout << "stek bo'sh\n";   // underflow: olinadigan element yöq
        return INT_MIN;           // xatolik belgisi
    }
    return S.st[S.top--];         // avval qiymatni qaytaramiz, keyin top ni 1 ga kamaytiramiz
}

// Stekdagi elementlar soni (top indeks, şuning uçun +1)
int Size(ArrStack S) { return S.top + 1; }

// Tepadagi elementni öçirmasdan faqat köriş (peek)
int Top(ArrStack S) {
    if (IsEmptyStack(S)) {
        cout << "stek bo'sh\n";
        return INT_MIN;           // xatolik belgisi
    }
    return S.st[S.top];           // top indeksidagi qiymat
}

int main() {
    ArrStack S = CreateStack();   // böş stek yaratildi

    Push(S, 5);                   // stek: [5]
    Push(S, 8);                   // stek: [5, 8]
    Push(S, 3);                   // stek: [5, 8, 3]

    cout << Pop(S) << endl;       // 3 ni olib taşlaydi va çiqaradi -> stek: [5, 8]
    cout << Top(S) << endl;       // 8 (tepadagi element, öçirilmaydi)
    cout << Size(S) << endl;      // 2 (ikkita element bor)
}