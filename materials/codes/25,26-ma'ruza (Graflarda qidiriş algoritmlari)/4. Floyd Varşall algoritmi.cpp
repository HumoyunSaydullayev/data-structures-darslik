// *********************************************************
// 4-misol. Floyd-Varşall algoritmi (Floyd-Warshall algorithm)
// *********************************************************
// Barça juft uçlar orasidagi eng qisqa masofalarni topadi (all-pairs shortest paths).
// Ğoya (dinamik dasturlaş): har bir k uçi uçun i dan j gaça yölni k orqali ötkazib
// qisqartiriş mumkinmi tekşiriladi: d[i][j] = min(d[i][j], d[i][k] + d[k][j]).
// Manfiy vaznli qirralar bölişi mumkin, lekin manfiy sikl bölmasligi kerak.
// Vaqt murakkabligi: O(V^3), xotira: O(V^2).
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
#include <iomanip>
using namespace std;

const int N = 6;                       // uçlar soni: A, B, C, D, E, F
const char name[N] = {'A','B','C','D','E','F'};
const int INF = 1000000000;            // "çeksizlik" (yöl yöq)

// Yönaltirilgan vaznli graf (qirralar: dan, ga, vazn)
struct Edge { int from, to, w; };
const Edge edges[] = {
    {0,1,2}, {0,2,6},                  // A->B (2), A->C (6)
    {1,2,3}, {1,3,4},                  // B->C (3), B->D (4)
    {2,3,5}, {2,4,6},                  // C->D (5), C->E (6)
    {3,5,5}, {4,5,0}                   // D->F (5), E->F (0)
};
const int M = sizeof(edges) / sizeof(edges[0]);   // qirralar soni

int d[N][N];                           // d[i][j] - i dan j gaça eng qisqa masofa

void printMatrix(const char* title) {
    cout << title << endl << "     ";
    for (int j = 0; j < N; j++) cout << setw(4) << name[j];
    cout << endl;
    for (int i = 0; i < N; i++) {
        cout << setw(3) << name[i] << "  ";
        for (int j = 0; j < N; j++) {
            if (d[i][j] == INF) cout << setw(4) << "INF";
            else cout << setw(4) << d[i][j];
        }
        cout << endl;
    }
}

void floydWarshall() {
    // 1) boşlanğiç matritsa: d[i][i] = 0, qirra bölsa uning vazni, bölmasa INF
    for (int i = 0; i < N; i++)
        for (int j = 0; j < N; j++)
            d[i][j] = (i == j) ? 0 : INF;
    for (int e = 0; e < M; e++)
        d[edges[e].from][edges[e].to] = edges[e].w;

    // 2) k - oraliq uç; barça (i, j) juftliklar uçun k orqali yölni sinab köramiz
    for (int k = 0; k < N; k++) {
        for (int i = 0; i < N; i++) {
            for (int j = 0; j < N; j++) {
                if (d[i][k] != INF && d[k][j] != INF && d[i][k] + d[k][j] < d[i][j]) {
                    d[i][j] = d[i][k] + d[k][j];       // k orqali qisqaroq yöl topildi
                }
            }
        }
    }
}

int main() {
    floydWarshall();
    printMatrix("Eng qisqa masofalar matritsasi:");
    return 0;
}
