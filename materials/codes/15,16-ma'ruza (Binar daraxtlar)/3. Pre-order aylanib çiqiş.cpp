// *********************************************************
// Pre-order aylanib çiqiş: Root -> Left -> Right
// Daraxtning nusxasini yaratiş uçun foydali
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

// Pre-order Traversal (Root, Left, Right)
void preOrderTraversal(Node* root) {            
    if (root == nullptr) {                      
        return;                                 
    }                                          
    cout << root->data << " ";      // avval ildiz qiymatini çiqaramiz
    preOrderTraversal(root->left);  // keyin çap kiçik daraxtni aylanamiz
    preOrderTraversal(root->right); // oxirida öng kiçik daraxtni aylanamiz
}                                               

int main() {                                    
    Node* root = new Node(5);                   // ildiz tuguni: qiymati 5
    root->left = new Node(3);                   // ildizning çap bolasi: 3
    root->right = new Node(7);                  // ildizning öng bolasi: 7
    root->left->left = new Node(2);             // 3 ning çap bolasi: 2
    root->left->right = new Node(4);            // 3 ning öng bolasi: 4
    root->right->left = new Node(6);            // 7 ning çap bolasi: 6
    root->right->right = new Node(8);           // 7 ning öng bolasi: 8

    cout << "Pre-order Traversal: ";            
    preOrderTraversal(root);                    // daraxtni çiqaramiz: 5 3 2 4 7 6 8
    return 0;                                   
}                                               
