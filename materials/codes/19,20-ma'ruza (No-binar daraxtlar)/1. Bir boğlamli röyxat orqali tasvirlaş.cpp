// *********************************************************
// 1-misol. No binar daraxt: bir boğlamli röyxat orqali tasvirlaş
// *********************************************************
// Har bir tugunning bolalari soni çeklanmagan, şuning uçun tugunda bolalarga alohida
// körsatkiç saqlab bölmaydi. Yeçim: tugunda faqat eng çap bolaga (leftmostChild)
// va keyingi aka/ukaga (rightSibling) körsatkiç saqlanadi - bolalar bir boğlamli röyxat hosil qiladi.
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
using namespace std;

typedef char ElementType;

// Daraxt tuguni: "çap bola - öng aka/uka" usuli (har bir tugun uçun 3 ta körsatkiç)
struct Node {
    ElementType data;
    Node *parent, *leftmostChild, *rightSibling;
    // leftmostChild - eng çap (birinçi) bola, rightSibling - keyingi aka/uka
    Node(ElementType d) : data(d), parent(nullptr), leftmostChild(nullptr), rightSibling(nullptr) {}
};

struct Tree {
    Node *root;
};

// p tugunning bolalari röyxati oxiriga yangi bola qöşiş
Node* addChild(Node *p, ElementType d) {
    Node *c = new Node(d);
    c->parent = p;
    if (p->leftmostChild == nullptr) p->leftmostChild = c;     // birinçi bola
    else {
        Node *s = p->leftmostChild;
        while (s->rightSibling) s = s->rightSibling;           // oxirgi bolagaça
        s->rightSibling = c;
    }
    return c;
}

// Slayddagi daraxtni yaratiş: A -> (B -> E), C, D -> (F, G, H, J)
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

// Daraxt xotirasini böşatiş
void freeTree(Node *p) {
    if (p == nullptr) return;
    freeTree(p->leftmostChild);
    freeTree(p->rightSibling);
    delete p;
}

void visit(Node *p) { cout << p->data << " "; }

int main() {
    Tree T = buildTree();

    // A ning bolalarini çiqaramiz: eng çap bolasidan boşlab rightSibling böylab
    cout << "A ning bolalari: ";
    for (Node *c = T.root->leftmostChild; c != nullptr; c = c->rightSibling)
        visit(c);
    cout << endl;                                    // B C D

    Node *D = T.root->leftmostChild->rightSibling->rightSibling;
    cout << "D ning bolalari: ";
    for (Node *c = D->leftmostChild; c != nullptr; c = c->rightSibling)
        visit(c);
    cout << endl;                                    // F G H J

    cout << "E ning otasi: " << T.root->leftmostChild->leftmostChild->parent->data << endl;   // B

    freeTree(T.root);
    return 0;
}
