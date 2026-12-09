// *********************************************************
// Post-order aylanib çiqiş: Left -> Right -> Root
// Daraxtni öçirişda foydali (avval farzandlar, keyin ildiz)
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

// Post-order Traversal (Left, Right, Root)
void postOrderTraversal(Node* root) {           
    if (root == nullptr) {                      
        return;                                
    }                                           
    postOrderTraversal(root->left);  // avval çap kiçik daraxtni aylanamiz
    postOrderTraversal(root->right); // keyin öng kiçik daraxtni aylanamiz
    cout << root->data << " ";       // oxirida ildiz qiymatini çiqaramiz
}                                               

int main() {                                    
    Node* root = new Node(5);                   // ildiz tuguni: qiymati 5
    root->left = new Node(3);                   // ildizning çap bolasi: 3
    root->right = new Node(7);                  // ildizning öng bolasi: 7
    root->left->left = new Node(2);             // 3 ning çap bolasi: 2
    root->left->right = new Node(4);            // 3 ning öng bolasi: 4
    root->right->left = new Node(6);            // 7 ning çap bolasi: 6
    root->right->right = new Node(8);           // 7 ning öng bolasi: 8

    cout << "Post-order Traversal: ";           
    postOrderTraversal(root);                   // daraxtni çiqaramiz: 2 4 3 6 8 7 5
    return 0;                                   
}                                               
