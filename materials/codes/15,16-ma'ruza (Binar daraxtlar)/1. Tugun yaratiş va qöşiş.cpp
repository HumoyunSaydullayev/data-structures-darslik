// *********************************************************
// Binar daraxt tuguni (BTNode) strukturasi, tugun qöşiş va in-order çiqariş
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>                 
using namespace std;                

// Binar daraxt tuguni strukturasi
struct BTNode {                     // daraxtning bitta tugunini tasvirlovçi struktura
    int data;                       // tugunda saqlanadigan butun son (qiymat)
    BTNode *left, *right;           // çap va öng bolaga işora qiluvçi körsatkiçlar
    BTNode(int val) : data(val), left(nullptr), right(nullptr) {}  // konstruktor: qiymatni örnatadi, bolalarni böş (nullptr) qiladi
};                                  

// Binar daraxtga tugun qöşiş funksiyasi
BTNode* insertNode(BTNode* root, int val) {     // root - joriy tugun, val - qöşiladigan qiymat; yangi ildizni qaytaradi
    if (!root) return new BTNode(val);          // agar joy böş bölsa, şu yerda yangi tugun yaratib qaytaramiz
    if (val < root->data) root->left = insertNode(root->left, val);   // qiymat kiçik bölsa, çap kiçik daraxtga qöşamiz
    else root->right = insertNode(root->right, val);                  // aks holda (katta yoki teng) öng kiçik daraxtga qöşamiz
    return root;                                // ildiz körsatkiçini özgarişsiz qaytaramiz
}                                               

// In-order aylanib çiqiş (left, root, right)
void inorderTraversal(BTNode* root) {           // daraxtni çap -> ildiz -> öng tartibida çiqaradi
    if (!root) return;                          // tugun böş bölsa, rekursiyani töxtatamiz (tayanç şart)
    inorderTraversal(root->left);               // avval çap kiçik daraxtni aylanib çiqamiz
    cout << root->data << " ";                  // keyin joriy tugun qiymatini çiqaramiz
    inorderTraversal(root->right);              // oxirida öng kiçik daraxtni aylanib çiqamiz
}                                               

int main() {                                    
    BTNode* root = nullptr;                     
    root = insertNode(root, 50);                // 50 ni qöşamiz, u daraxtning ildizi böladi
    insertNode(root, 30);                       // 30 < 50, şuning uçun ildizning çap bolasi böladi
    insertNode(root, 70);                       // 70 > 50, ildizning öng bolasi böladi
    insertNode(root, 20);                       // 20 < 50 va 20 < 30, 30 ning çap bolasi böladi
    insertNode(root, 40);                       // 40 < 50 va 40 > 30, 30 ning öng bolasi böladi
    insertNode(root, 60);                       // 60 > 50 va 60 < 70, 70 ning çap bolasi böladi
    insertNode(root, 80);                       // 80 > 50 va 80 > 70, 70 ning öng bolasi böladi

    cout << "Inorder traversal: ";              // sarlavha matnini ekranga çiqaramiz
    inorderTraversal(root);                     // daraxtni in-order tartibida çiqaramiz (ösiş tartibida)
    cout << endl;                               // yangi qatorga ötamiz
    return 0;                                   
}                                               
