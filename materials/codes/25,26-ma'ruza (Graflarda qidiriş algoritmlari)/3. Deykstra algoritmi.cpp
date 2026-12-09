// *********************************************************
// 3-misol. Deykstra algoritmi (Dijkstra's algorithm)
// *********************************************************
// Vaznli grafda bitta boşlanğiç uçdan barça uçlargaça eng arzon (eng qisqa) yöllarni topadi.
// Şart: barça qirralar vazni manfiy emas (>= 0). Ğoya (oçköz / greedy): har qadamda hali
// körilmagan uçlar içida masofasi eng kiçigi tanlanadi va uning qöşnilari yangilanadi (relaxation).
// Priority queue (min-heap) bilan vaqt murakkabligi: O((V + E) log V).
//
// Interaktiv öquv platforma (vizualizatsiya): https://dsa-learnvisualizer.netlify.app/
// *********************************************************

#include <iostream>
#include <vector>
#include <queue>
#include <algorithm>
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

vector<pair<int,int>> adj[N];          // boğlanişlar röyxati: adj[u] = {(v, w), ...}

// s dan barça uçlargaça eng qisqa masofalar (dist) va yöl (prev) ni topadi
void dijkstra(int s, int dist[], int prev[]) {
    for (int i = 0; i < N; i++) { dist[i] = INF; prev[i] = -1; }
    dist[s] = 0;                       // boşlanğiç uçgaça masofa 0

    // min-heap: (masofa, uç) juftliklari, eng kiçik masofa tepada
    priority_queue<pair<int,int>, vector<pair<int,int>>, greater<pair<int,int>>> pq;
    pq.push({0, s});

    while (!pq.empty()) {
        int d = pq.top().first;
        int u = pq.top().second;
        pq.pop();
        if (d > dist[u]) continue;     // eskirgan yozuv - ötkazib yuboramiz

        for (auto e : adj[u]) {        // u ning barça qöşnilari
            int v = e.first, w = e.second;
            if (dist[u] + w < dist[v]) {   // qisqaroq yöl topildi (relaxation)
                dist[v] = dist[u] + w;
                prev[v] = u;
                pq.push({dist[v], v});
            }
        }
    }
}

// s dan t gaça yölni prev böyiça tiklab çiqariş
void printPath(int t, int prev[]) {
    vector<int> path;
    for (int v = t; v != -1; v = prev[v]) path.push_back(v);
    reverse(path.begin(), path.end());
    for (size_t i = 0; i < path.size(); i++) {
        cout << name[path[i]] << (i + 1 < path.size() ? " -> " : "");
    }
}

int main() {
    for (int i = 0; i < M; i++) adj[edges[i].from].push_back({edges[i].to, edges[i].w});

    int dist[N], prev[N];
    dijkstra(0, dist, prev);           // A uçidan boşlaymiz

    cout << "A dan eng qisqa masofalar:" << endl;
    for (int i = 0; i < N; i++) {
        cout << "  " << name[i] << ": ";
        if (dist[i] == INF) cout << "yöq";
        else { cout << dist[i] << "   yöl: "; printPath(i, prev); }
        cout << endl;
    }
    return 0;
}
