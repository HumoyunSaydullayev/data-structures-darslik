// *********************************************************
// 5-misol. Anagrammalar (söz harflarining barça örin almaştirişlari)
// *********************************************************
// n harfli söz uçun:
//  1) öng tomondagi n-1 ta harf uçun anagrammalar quriladi (rekursiya),
//  2) barça n ta harf siklik ravişda siljitiladi (rotate),
//  3) bu amallar n marta takrorlanadi.
// Anagrammalar soni harflar sonining faktorialiga teng (cat uçun 3! = 6).
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
#include <cstring>
using namespace std;

char arrChar[100];    // anagramma tuziladigan harflar massivi
int wordSize;         // sözning uzunligi

// Oxirgi newSize ta harfni siklik siljitiş: birinçi harf oxiriga ötadi
void rotate(int newSize) {
    int j;
    int position = wordSize - newSize;
    char temp = arrChar[position];
    for (j = position + 1; j < wordSize; j++)
        arrChar[j - 1] = arrChar[j];
    arrChar[j - 1] = temp;
}

// Hozirgi harflar ketma-ketligini ekranga çiqariş
void displayWord() {
    for (int j = 0; j < wordSize; j++) cout << arrChar[j];
    cout << endl;
}

// Rekursiv funksiya: oxirgi newSize ta harf uçun barça anagrammalarni çiqaradi
void Anagram(int newSize) {
    if (newSize == 1) return;                 // asosiy holat: bitta harf
    for (int j = 0; j < newSize; j++) {
        Anagram(newSize - 1);                 // qolgan harflar uçun anagrammalar
        if (newSize == 2) displayWord();      // ikkita harf qolganda natijani çiqaramiz
        rotate(newSize);                      // harflarni siljitamiz
    }
}

int main() {
    char str[100];
    cout << "So'z kiriting: ";
    cin.getline(str, 100);
    wordSize = strlen(str);
    for (int j = 0; j < wordSize; j++) arrChar[j] = str[j];
    Anagram(wordSize);
    return 0;
}
