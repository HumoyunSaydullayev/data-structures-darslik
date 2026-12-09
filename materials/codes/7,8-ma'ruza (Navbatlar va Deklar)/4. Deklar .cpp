// *********************************************************
// 4-misol. Dek (Double-ended Queue) ma'lumotlar tuzilmasi
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
using namespace std;

#define MAXSIZE 10

// ===================== STRUKTURA =====================
struct Deque {
    int arr[MAXSIZE];
    int front, rear;
    int size;   // joriy elementlar soni
};

// Böş dek yaratiş
Deque CreateDeque() {
    Deque D;
    D.front = 0;
    D.rear = -1;
    D.size = 0;
    return D;
}

// Yordamçi tekşiruvlar
bool isEmpty(Deque D) {
    return D.size == 0;
}

bool isFull(Deque D) {
    return D.size == MAXSIZE;
}

// ===================== QÖŞIŞ AMALLARI =====================

// Old (front) qismiga qöşiş
void insertFront(Deque &D, int x) {
    if (isFull(D)) {
        cout << "Dek to'la!\n";
        return;
    }
    D.front = (D.front - 1 + MAXSIZE) % MAXSIZE;
    D.arr[D.front] = x;
    D.size++;
}

// Orqa (rear) qismiga qöşiş
void insertRear(Deque &D, int x) {
    if (isFull(D)) {
        cout << "Dek to'la!\n";
        return;
    }
    D.rear = (D.rear + 1) % MAXSIZE;
    D.arr[D.rear] = x;
    D.size++;
}

// ===================== OLIB TAŞLAŞ AMALLARI =====================

// Old qismidan olib taşlaş
int deleteFront(Deque &D) {
    if (isEmpty(D)) {
        cout << "Dek bo'sh!\n";
        return -1;
    }
    int x = D.arr[D.front];
    D.front = (D.front + 1) % MAXSIZE;
    D.size--;
    return x;
}

// Orqa qismidan olib taşlaş
int deleteRear(Deque &D) {
    if (isEmpty(D)) {
        cout << "Dek bo'sh!\n";
        return -1;
    }
    int x = D.arr[D.rear];
    D.rear = (D.rear - 1 + MAXSIZE) % MAXSIZE;
    D.size--;
    return x;
}

// ===================== KÖRIŞ AMALLARI =====================

int getFront(Deque D) {
    if (isEmpty(D)) {
        cout << "Dek bo'sh!\n";
        return -1;
    }
    return D.arr[D.front];
}

int getRear(Deque D) {
    if (isEmpty(D)) {
        cout << "Dek bo'sh!\n";
        return -1;
    }
    return D.arr[D.rear];
}

// Dekni çop etiş (debug uçun)
void printDeque(Deque D) {
    cout << "Dek: ";
    for (int i = 0, idx = D.front; i < D.size; i++) {
        cout << D.arr[idx] << " ";
        idx = (idx + 1) % MAXSIZE;
    }
    cout << endl;
}

// ===================== TEST DASTURI =====================
int main() {
    Deque D = CreateDeque();

    insertRear(D, 10);   // [10]
    insertRear(D, 20);   // [10, 20]
    insertFront(D, 5);   // [5, 10, 20]
    insertFront(D, 1);   // [1, 5, 10, 20]
    printDeque(D);

    cout << "Front: " << getFront(D) << endl;  // 1
    cout << "Rear: "  << getRear(D)  << endl;  // 20

    cout << "deleteFront(): " << deleteFront(D) << endl; // 1
    cout << "deleteRear(): "  << deleteRear(D)  << endl; // 20
    printDeque(D);  // [5, 10]

    cout << "Size: " << D.size << endl; // 2

    return 0;
}