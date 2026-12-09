// *********************************************************
// 5-misol. Sanaş orqali saralaş (Counting Sort)
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
using namespace std;

// Sanaş orqali saralaş (Counting Sort): har bir qiymat massivda neçta
// marta uçraşini sanab, şu asosda elementlarni töğri örinlarga
// joylaştiradi. Massiv elementlari kiçik va manfiy bölmagan (0..max)
// butun sonlar bölganda juda samarali işlaydi, çiziqli vaqt O(n+max) talab qiladi.
void countSort(int array[], int size) {
    // count massivining ölçami kamida (max+1) bölişi kerak, lekin
    // C++ da massiv ölçamini dinamik aniqlab bölmaydi, şuning uçun
    // statik (yetarliça katta) ölçam beramiz.
    int output[100];
    int count[100] = {0};
    int max = array[0];

    // Massivdagi eng katta elementni topiş
    for (int i = 1; i < size; i++) {
        if (array[i] > max)
            max = array[i];
    }

    // Har bir elementning neçta marta uçraganini sanaş
    for (int i = 0; i < size; i++) {
        count[array[i]]++;
    }

    // Kumulyativ (yiğindi) sonlarni hisoblaş - bu har bir qiymat
    // natijaviy massivda qaysi oxirgi örinni egallaşini bildiradi
    for (int i = 1; i <= max; i++) {
        count[i] += count[i - 1];
    }

    // Asl massiv elementlarini (oxiridan boşlab, turğunlikni saqlagan
    // holda) kumulyativ sonlar yordamida output massivga joylaştiriş
    for (int i = size - 1; i >= 0; i--) {
        output[count[array[i]] - 1] = array[i];
        count[array[i]]--;
    }

    // Saralangan natijani asl massivga köçiriş
    for (int i = 0; i < size; i++) {
        array[i] = output[i];
    }
}

void printArray(int array[], int size) {
    for (int i = 0; i < size; i++)
        cout << array[i] << " ";
    cout << endl;
}

int main() {
    int array[] = {4, 2, 2, 8, 3, 3, 1};
    int n = sizeof(array) / sizeof(array[0]);

    cout << "Saralanmagan massiv: "; printArray(array, n);
    countSort(array, n);
    cout << "Saralangan massiv:   "; printArray(array, n);
    return 0;
}
