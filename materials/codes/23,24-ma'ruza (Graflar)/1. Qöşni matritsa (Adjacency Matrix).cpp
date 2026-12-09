// *********************************************************
// 1-misol. Grafni qöşni matritsa (Adjacency Matrix) orqali tasvirlaş
// *********************************************************
// V ta uçli graf V x V ölçamli matritsa bilan beriladi: i va j uçlar orasida qirra
// mavjud bölsa matritsa[i][j] = 1, aks holda 0. Yönaltirilmagan graf uçun matritsa
// simmetrik böladi (a[i][j] == a[j][i]). Xotira: O(|V|^2).
// Misol: 4 ta uç (A=0, B=1, C=2, D=3) va qirralar A-B, B-C, C-D, D-A.
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
#include <vector>
using namespace std;

// Qöşni matritsani ekranga çiqariş
void printAdjacencyMatrix(const vector<vector<int>>& matrix) {
    int n = matrix.size();
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            cout << matrix[i][j] << " ";
        }
        cout << endl;
    }
}

int main() {
    int n = 4; // uçlar soni
    vector<vector<int>> adjMatrix(n, vector<int>(n, 0));

    // Boğlanişlarni qöşamiz (yönaltirilmagan graf: ikkala yönalişda)
    adjMatrix[0][1] = 1; // A - B
    adjMatrix[1][0] = 1;
    adjMatrix[1][2] = 1; // B - C
    adjMatrix[2][1] = 1;
    adjMatrix[2][3] = 1; // C - D
    adjMatrix[3][2] = 1;
    adjMatrix[3][0] = 1; // D - A
    adjMatrix[0][3] = 1;

    cout << "Qöşni matritsa:" << endl;
    printAdjacencyMatrix(adjMatrix);

    return 0;
}
