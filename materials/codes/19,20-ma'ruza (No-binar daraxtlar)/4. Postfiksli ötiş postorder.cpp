// *********************************************************
// 4-misol. No binar daraxtlarda ötiş: postfiksli tartib (postorder)
// *********************************************************
// Avval tugunning barça bolalari, keyin tugunning özi (visit) qayta işlanadi.
// Slayddagi daraxt uçun natija: E B C F G H J D A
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

// Postfiksli ötiş
void postorder(Node *p) {
    if (p == nullptr) return;
    postorder(p->leftmostChild);       // avval bolalari
    visit(p);                          // keyin tugunning özi
    postorder(p->rightSibling);        // söng keyingi aka/uka
}

void postorder(Tree T) {
    postorder(T.root);
}

int main() {
    Tree T = buildTree();
    cout << "Postfiksli tartib: ";
    postorder(T);
    cout << endl;                      // E B C F G H J D A
    freeTree(T.root);
    return 0;
}
