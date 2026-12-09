// *********************************************************
// In-order aylanib çiqiş: Left -> Root -> Right
// BST da ma'lumotlarni tartiblangan holda oliş uçun işlatiladi
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>                 
using namespace std;                

struct Node {                       
    int data;                       // tugundagi qiymat
    Node* left;                     // çap bolaga körsatkiç
    Node* right;                    // öng bolaga körsatkiç

    Node(int value) {               // konstruktor: yangi tugun yaratilganda işlaydi
        data = value;               // berilgan qiymatni tugunga yozamiz
        left = nullptr;             // çap bola hozirça yöq
        right = nullptr;            // öng bola hozirça yöq
    }                               
};                                  

// In-order Traversal (Left, Root, Right)
void inOrderTraversal(Node* root) {             
    if (root == nullptr) {                      // agar tugun mavjud bölmasa
        return;                                 // funksiyadan çiqamiz (rekursiya töxtaydi)
    }                                           
    inOrderTraversal(root->left);   // çap kiçik daraxtni aylanamiz
    cout << root->data << " ";      // ildiz qiymatini çiqaramiz
    inOrderTraversal(root->right);  // öng kiçik daraxtni aylanamiz
}                                               

int main() {                                    
    //binar daraxt yaratamiz
    Node* root = new Node(5);                   // ildiz tuguni: qiymati 5
    root->left = new Node(3);                   // ildizning çap bolasi: 3
    root->right = new Node(7);                  // ildizning öng bolasi: 7
    root->left->left = new Node(2);             // 3 ning çap bolasi: 2
    root->left->right = new Node(4);            // 3 ning öng bolasi: 4
    root->right->left = new Node(6);            // 7 ning çap bolasi: 6
    root->right->right = new Node(8);           // 7 ning öng bolasi: 8

    // in-order aylanib çiqiş
    cout << "In-order Traversal: ";             
    inOrderTraversal(root);                     // daraxtni çiqaramiz: 2 3 4 5 6 7 8
    return 0;                                   
}                                               
