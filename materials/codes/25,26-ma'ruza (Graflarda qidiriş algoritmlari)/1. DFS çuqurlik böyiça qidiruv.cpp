// *********************************************************
// 1-misol. Çuqurlik böyiça qidiruv (Depth-First Search - DFS)
// *********************************************************
// Boşlanğiç uçdan boşlab har safar hali körilmagan qöşni uçga ötiladi. Berk köçaga
// kirilganda (körilmagan qöşni qolmaganda) stekdan oldingi uçga qaytiladi.
// Graf boğlanişlar matritsasi orqali beriladi. Vaqt murakkabligi: matritsa bilan O(n^2),
// boğlanişlar röyxati bilan O(n + m).
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
#include <stack>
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

// DFS: start uçdan boşlab uçlarni köriş tartibini çiqaradi
void DFS(int start) {
    bool visited[N] = { false };   // taşrif buyurilgan uçlar
    stack<int> st;                 // stek: qaytiş yölini saqlaydi

    visited[start] = true;
    st.push(start);
    cout << name[start] << " ";

    while (!st.empty()) {          // stek böşamagunça
        int v = st.top();          // stek boşidagi uç
        int u = -1;
        for (int j = 0; j < N; j++) {
            if (adj[v][j] == 1 && !visited[j]) {   // körilmagan birinçi qöşni
                u = j;
                break;
            }
        }
        if (u == -1) {
            st.pop();              // berk köça: bitta qadam orqaga qaytamiz
        } else {
            visited[u] = true;     // yangi uçga ötamiz
            cout << name[u] << " ";
            st.push(u);
        }
    }
    cout << endl;
}

int main() {
    cout << "DFS tartibi (A dan boşlab): ";
    DFS(0);                        // A B E G F C D
    return 0;
}
