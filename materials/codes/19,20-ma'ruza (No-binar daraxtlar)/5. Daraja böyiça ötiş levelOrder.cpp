// *********************************************************
// 5-misol. No binar daraxtlarda ötiş: daraja böyiça (level order)
// *********************************************************
// Daraxt darajama-daraja (ildizdan pastga, har bir darajada çapdan öngga) aylanib çiqiladi.
// Navbat (queue) işlatiladi: tugun navbatdan olinadi, qayta işlanadi va bolalari navbat oxiriga qöşiladi.
// Slayddagi daraxt uçun natija: A B C D E F G H J
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
#include <queue>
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

// Daraja böyiça ötiş
void levelOrder(Tree T) {
    queue<Node*> Q;
    Q.push(T.root);                                  // ildizni navbatga qöyamiz
    while (!Q.empty()) {
        Node *p = Q.front();                         // navbatdan olamiz
        Q.pop();
        visit(p);
        for (Node *c = p->leftmostChild; c != nullptr; c = c->rightSibling)
            Q.push(c);                               // bolalarini navbat oxiriga qöşamiz
    }
}

int main() {
    Tree T = buildTree();
    cout << "Daraja böyiça: ";
    levelOrder(T);
    cout << endl;                      // A B C D E F G H J
    freeTree(T.root);
    return 0;
}
