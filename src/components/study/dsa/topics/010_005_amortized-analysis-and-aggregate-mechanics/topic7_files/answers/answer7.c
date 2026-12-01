#include <stdio.h>

int parent[1000];

int find_with_compression(int i, int *hops) {
    (*hops)++;
    if (parent[i] == i) return i;
    return parent[i] = find_with_compression(parent[i], hops);
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT AMORT_007: DSU PATH COMPRESSION AMORTIZED PROFILER\n");
    printf("============================================================\n");
    int n = 100;
    for (int i = 0; i < n; i++) parent[i] = (i == n - 1) ? n - 1 : i + 1; // Chain
    int hops1 = 0;
    find_with_compression(0, &hops1);
    printf("First Find Query (Cold Chain) : %d pointer hops\n", hops1);
    int hops2 = 0;
    find_with_compression(0, &hops2);
    printf("Second Find Query (Compressed): %d pointer hops (O(1) flat!)\n", hops2);
    return 0;
}