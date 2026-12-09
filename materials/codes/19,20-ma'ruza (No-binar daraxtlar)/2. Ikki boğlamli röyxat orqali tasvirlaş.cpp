// *********************************************************
// 2-misol. No binar daraxt: ikki boğlamli röyxat orqali tasvirlaş
// *********************************************************
// Bir boğlamli usulning kengaytmasi: tugunda qöşimça ravişda eng öng bolaga
// (rightmostChild) va oldingi aka/ukaga (leftSibling) körsatkiç ham saqlanadi.
// Şunda bolalar röyxatiga oxiridan ham, boşidan ham kiriş mumkin va
// yangi bola qöşiş O(1) vaqtda bajariladi.
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
using namespace std;

typedef char ElementType;

// Daraxt tuguni: ikki boğlamli bolalar röyxati
struct Node {
    ElementType data;
    Node *parent, *leftmostChild, *rightmostChild;
    Node *leftSibling, *rightSibling;
    Node(ElementType d) : data(d), parent(nullptr), leftmostChild(nullptr),
                          rightmostChild(nullptr), leftSibling(nullptr), rightSibling(nullptr) {}
};

struct Tree {
    Node *root;
};

// p tugunning bolalari röyxati oxiriga yangi bola qöşiş - O(1)
Node* addChild(Node *p, ElementType d) {
    Node *c = new Node(d);
    c->parent = p;
    if (p->leftmostChild == nullptr) {                 // birinçi bola
        p->leftmostChild = p->rightmostChild = c;
    } else {
        c->leftSibling = p->rightmostChild;            // oldingi aka/uka
        p->rightmostChild->rightSibling = c;
        p->rightmostChild = c;                         // endi eng öng bola şu
    }
    return c;
}

Tree buildTree() {
    Tree T;
    T.root = new Node('A');
    Node *B = addChild(T.root, 'B');
    addChild(T.root, 'C');
    Node *D = addChild(T.root, 'D');
    addChild(B, 'E');
    addChild(D, 'F'); addChild(D, 'G'); addChild(D, 'H'); addChild(D, 'J');
    return T;
}

void freeTree(Node *p) {
    if (p == nullptr) return;
    freeTree(p->leftmostChild);
    freeTree(p->rightSibling);
    delete p;
}

int main() {
    Tree T = buildTree();

    cout << "A ning bolalari (çapdan öngga):  ";
    for (Node *c = T.root->leftmostChild; c != nullptr; c = c->rightSibling)
        cout << c->data << " ";
    cout << endl;                                      // B C D

    cout << "A ning bolalari (öngdan çapga):  ";
    for (Node *c = T.root->rightmostChild; c != nullptr; c = c->leftSibling)
        cout << c->data << " ";
    cout << endl;                                      // D C B

    freeTree(T.root);
    return 0;
}
