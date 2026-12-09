// *********************************************************
// 2-misol. Kenglik böyiça qidiruv (Breadth-First Search - BFS)
// *********************************************************
// Boşlanğiç uçdan boşlab avval unga qöşni barça uçlar, söng ularning qöşnilari va
// hokazo tarzda daraja-daraja kezib çiqiladi. Navbat (queue) işlatiladi: uç navbatdan olinadi,
// uning körilmagan qöşnilari belgilanib navbat oxiriga qöşiladi.
// // Vaqt murakkabligi: matritsa bilan O(n^2), boğlanişlar röyxati bilan O(n + m).
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
#include <queue>
using namespace std;

const int N = 7;                       // uçlar soni: A, B, C, D, E, F, G
const char name[N] = {'A','B','C','D','E','F','G'};

// Yönaltirilmagan graf: boğlanişlar matritsasi (adj[i][j] = 1, agar i va j orasida qirra bölsa)
// Qirralar: A-B, A-C, A-D, B-E, C-F, D-F, E-G, F-G
int adj[N][N] = {
    //A  B  C  D  E  F  G
    { 0, 1, 1, 1, 0, 0, 0 },   // A
    { 1, 0, 0, 0, 1, 0, 0 },   // B
    { 1, 0, 0, 0, 0, 1, 0 },   // C
    { 1, 0, 0, 0, 0, 1, 0 },   // D
    { 0, 1, 0, 0, 0, 0, 1 },   // E
    { 0, 0, 1, 1, 0, 0, 1 },   // F
    { 0, 0, 0, 0, 1, 1, 0 }    // G
};

// BFS: start uçdan boşlab uçlarni köriş tartibini çiqaradi
void BFS(int start) {
    bool visited[N] = { false };
    queue<int> q;                  // navbat

    visited[start] = true;
    q.push(start);

    cout << "Tartib: ";
    while (!q.empty()) {           // navbat böşamagunça
        int v = q.front();         // navbat boşidagi uç
        q.pop();
        cout << name[v] << " ";
        for (int j = 0; j < N; j++) {
            if (adj[v][j] == 1 && !visited[j]) {   // körilmagan qöşnilar
                visited[j] = true;
                q.push(j);         // navbat oxiriga qöşamiz
            }
        }
    }
    cout << endl;
}

int main() {
    BFS(0);                        // Tartib: A B C D E F G
    return 0;
}
