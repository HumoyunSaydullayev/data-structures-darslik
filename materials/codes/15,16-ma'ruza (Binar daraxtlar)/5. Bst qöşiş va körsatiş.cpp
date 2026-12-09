// *********************************************************
// Binary Searç Tree (BST): yangi qiymat qöşiş va in-order bilan körsatiş
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>                 
using namespace std;                

struct Node {                       
    int data;                       
    Node* left;                     
    Node* right;                    

    Node(int value) {               
        data = value;               
        left = nullptr;             
        right = nullptr;            
    }                              
};                                  

// Function to insert a new value in BST
Node* insert(Node* root, int value) {           
    if (root == nullptr) {                      
        return new Node(value);  //şu yerda yangi tugun yaratib qaytaramiz
    }                                           
    if (value < root->data) {                   // qiymat joriy tugundan kiçik bölsa
        root->left = insert(root->left, value); //çap kiçik daraxtga qöşamiz
    } else {                                    
        root->right = insert(root->right, value);// öng kiçik daraxtga qöşamiz
    }                                           
    return root;                                
}                                               

// In-order Traversal to display the BST
void inOrderTraversal(Node* root) {             
    if (root == nullptr) {                      
        return;                                 
    }                                           
    inOrderTraversal(root->left);   // avval çap kiçik daraxtni aylanamiz
    cout << root->data << " ";      // keyin ildiz qiymatini çiqaramiz
    inOrderTraversal(root->right);  // oxirida öng kiçik daraxtni aylanamiz
}                                               

int main() {                                    
    Node* root = nullptr;                       
    root = insert(root, 5);                     // 5 ildiz böladi
    root = insert(root, 3);                     // 3 < 5, ildizning çap bolasi
    root = insert(root, 7);                     // 7 > 5, ildizning öng bolasi
    root = insert(root, 2);                     // 2 < 5 va 2 < 3, 3 ning çap bolasi
    root = insert(root, 4);                     // 4 < 5 va 4 > 3, 3 ning öng bolasi
    root = insert(root, 6);                     // 6 > 5 va 6 < 7, 7 ning çap bolasi
    root = insert(root, 8);                     // 8 > 5 va 8 > 7, 7 ning öng bolasi

    cout << "BST after insertion (In-order Traversal): ";  
    inOrderTraversal(root);                     // tugunlarni ösiş tartibida çiqaramiz: 2 3 4 5 6 7 8
    return 0;                                   
}                                               
