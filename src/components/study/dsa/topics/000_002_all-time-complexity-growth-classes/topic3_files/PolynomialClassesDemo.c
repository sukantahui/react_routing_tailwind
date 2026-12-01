#include <stdio.h>

/*
 * Topic 3 Demo: O(N^2) Pair Counting & O(N^3) Matrix Multiply + Floyd-Warshall Order
 */

long countInvertedPairs(const int arr[], int n) {
    long inversions = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (arr[i] > arr[j]) inversions++;
        }
    }
    return inversions; /* Exact N*(N-1)/2 checks -> Theta(N^2) */
}

void floydWarshall3x3(int dist[3][3]) {
    int n = 3;
    /* CRITICAL INVARIANT: intermediate vertex `k` MUST be the OUTERMOST loop! */
    for (int k = 0; k < n; k++) {
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (dist[i][k] + dist[k][j] < dist[i][j]) {
                    dist[i][j] = dist[i][k] + dist[k][j];
                }
            }
        }
    } /* Strict N * N * N iterations -> Theta(N^3) */
}

int main(void) {
    int arr[] = {5, 3, 2, 4, 1};
    printf("O(N^2) Brute Inversions in [5,3,2,4,1]: %ld (10 pairs checked)\n",
           countInvertedPairs(arr, 5));

    int INF = 99999;
    int g[3][3] = {
        {0, 4, 11},
        {6, 0, 2},
        {3, INF, 0}
    };
    floydWarshall3x3(g);
    printf("O(N^3) Floyd-Warshall Shortest 0->2 = %d (via 0->1->2 = 4+2=6!)\n", g[0][2]);
    return 0;
}
