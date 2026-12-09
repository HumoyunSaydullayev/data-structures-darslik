// *********************************************************
// 3-misol.Röyxat asosida stek (stack) ma'lumotlar tuzilmasi
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>   // cout uçun
#include <climits>    // INT_MIN uçun
using namespace std;

// Stek tuguni (boğlangan röyxat elementi)
struct Stack {
    int data;       // tugundagi qiymat
    Stack *next;    // keyingi (pastdagi) tugunga körsatkiç
};

// Stekka element qöşiş (röyxat boşiga)
void Push(Stack *&top, int d) {   // *& : top ning özi özgaradi
    Stack *tmp = new Stack;       // yangi tugun uçun xotira ajratamiz
    tmp->data = d;                // qiymatni yozamiz
    if (!top) tmp->next = 0;      // stek böş bölsa, keyingi tugun yöq
    else tmp->next = top;         // aks holda eski tepaga ulaymiz
    top = tmp;                    // yangi tugun endi tepa
}

// Stek böşmi?
bool IsEmptyStack(Stack *top) {
    return top == 0;              // top böş körsatkiç bölsa, stek böş
}

// Tepadagi elementni olib taşlaş va qiymatini qaytariş
int Pop(Stack *&top) {
    if (!top) return INT_MIN;     // stek böş: xatolik belgisi
    Stack *tmp;
    int data;
    data = top->data;             // qiymatni saqlab olamiz
    tmp = top;                    // öçiriladigan tugunni eslab qolamiz
    top = top->next;              // tepani keyingi tugunga ötkazamiz
    delete tmp;                   // eski tepa tugunni öçiramiz
    return data;
}

// Tepadagi elementni öçirmasdan köriş
int Top(Stack *top) {
    if (!top) return INT_MIN;     // stek böş
    return top->data;
}

// Butun stekni öçiriş (barça tugunlar xotirasini qaytariş)
void DeleteStack(Stack *&top) {
    Stack *tmp, *p;
    p = top;
    while (p) {                   // hamma tugun böylab yuramiz
        tmp = p;                  // joriy tugunni eslab qolamiz
        p = p->next;              // keyingisiga ötamiz
        delete tmp;               // joriy tugunni öçiramiz
    }
    top = 0;                      // top ni böşatamiz (osilib qolmasligi uçun)
}

// Elementlar sonini hisoblaş (butun röyxatni aylanib çiqadi)
int Size(Stack *top) {
    int k = 0;
    Stack *p = top;
    while (p) {                   // har bir tugun uçun
        k++;                      // hisoblagiçni oşiramiz
        p = p->next;
    }
    return k;
}

// Stekni ekranga çiqariş (tepadan pastga)
void Print(Stack *top) {
    Stack *p = top;
    while (p) {
        cout << p->data << " ";
        p = p->next;
    }
    cout << endl;
}

// Asosiy dastur
int main() {
    Stack *ST = 0;                      // böş stek

    for (int i = 1; i < 10; i++)
        Push(ST, i * 2);                // 2, 4, 6, ..., 18 (jami 9 ta)

    cout << Size(ST) << endl;           // 9
    Print(ST);                          // 18 16 14 12 10 8 6 4 2

    Pop(ST); Pop(ST);                   // 18 va 16 olib taşlanadi
    Print(ST);                          // 14 12 10 8 6 4 2

    DeleteStack(ST);                    // barça xotirani böşatamiz
    return 0;
}