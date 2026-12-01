#include <stdio.h>

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT COMP_005: 0/1 KNAPSACK PSEUDO-POLYNOMIAL\n");
    printf("============================================================\n");
    int n = 20, w = 10000;
    long long dp_ops = (long long)n * w;
    long long brute_ops = 1LL << n;
    printf("Items N = %d, Capacity W = %d\n", n, w);
    printf("Brute Force (2^N) Ops: %lld\n", brute_ops);
    printf("DP Grid (N * W) Ops  : %lld\n", dp_ops);
    printf("Notice: W is a numeric value, not input bit length -> Pseudo-Polynomial!\n");
    return 0;
}