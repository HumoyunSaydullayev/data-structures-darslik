// *********************************************************
// 2-misol. Dinamik massiv asosida stek (stack) ma'lumotlar tuzilmasi
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>   // cout uçun
#include <climits>    // INT_MIN uçun
using namespace std;

// Stek strukturasi: dinamik massiv asosida
struct DArrStack {
    int size;   // massivning hozirgi siğimi (neçta joy bor)
    int top;    // tepadagi elementning indeksi (böş bölsa -1)
    int *st;    // dinamik massivga körsatkiç (xotira new bilan ajratiladi)
};

// Böş stek yaratiş
DArrStack CreateStack() {
    DArrStack S;
    S.size = 1;          // boşlanğiç siğim: 1 ta joy
    S.top = -1;          // stek böş
    S.st = new int[1];   // 1 ta int uçun xotira ajratamiz
    return S;
}

// Stek böşmi?
bool IsEmptyStack(DArrStack S) {
    return S.top == -1;
}

// Stek tölami? (top oxirgi indeksda bölsa)
bool IsFullStack(DArrStack S) {
    return S.top == S.size - 1;
}

// Stek siğimini 2 marta oşiriş
void DoubleStack(DArrStack &S) {
    int n = S.size * 2;                  // yangi siğim
    int *dst = new int[n];               // yangi, kattaroq massiv
    for (int i = 0; i < S.size; i++)     // eski elementlarning HAMMASINI köçiramiz
        dst[i] = S.st[i];
    S.size = n;                          // siğimni yangilaymiz
    delete[] S.st;                       // eski massiv xotirasini böşatamiz
    S.st = dst;                          // körsatkiçni yangi massivga ötkazamiz
}

// Stekka element qöşiş
void Push(DArrStack &S, int d) {
    if (IsFullStack(S))                  // joy qolmagan bölsa,
        DoubleStack(S);                  // siğimni 2 marta oşiramiz
    S.st[++S.top] = d;                   // avval top ni oşiramiz, keyin yozamiz
}

// Tepadagi elementni olib taşlaş va qiymatini qaytariş
int Pop(DArrStack &S) {
    if (IsEmptyStack(S)) {
        cout << "stek bo'sh\n";          // underflow
        return INT_MIN;                  // xatolik belgisi
    }
    return S.st[S.top--];                // avval qaytaramiz, keyin top ni kamaytiramiz
}

// Elementlar soni (top indeks, şuning uçun +1)
int Size(DArrStack S) {
    return S.top + 1;
}

// Tepadagi elementni öçirmasdan köriş
int Top(DArrStack S) {
    if (IsEmptyStack(S)) {
        cout << "stek bo'sh\n";
        return INT_MIN;
    }
    return S.st[S.top];
}

// Stekni öçiriş (xotirani qaytariş)
void DeleteStack(DArrStack &S) {
    if (S.st) delete[] S.st;             // dinamik massiv xotirasini böşatamiz
    S.st = nullptr;                      // osilib qolgan körsatkiçdan saqlaniş
    S.size = 0;
    S.top = -1;
}

// Asosiy dastur
int main() {
    DArrStack ST = CreateStack();

    for (int i = 1; i < 512; i *= 2)     // 1, 2, 4, ..., 256 (jami 9 ta)
        Push(ST, i);

    cout << Size(ST) << endl;            // 9

    int n = Size(ST);                    // sonni oldindan saqlab olamiz
    for (int i = 1; i <= n; i++)
        cout << Pop(ST) << " ";          // 256 128 64 ... 1
    cout << "size=" << ST.size << endl;  // siğim: 16 (1→2→4→8→16)

    cout << Pop(ST) << endl;             // stek böş: xabar va INT_MIN
    DeleteStack(ST);
    return 0;
}