#include <stdio.h>

long long factorial(int n) {
    long long res = 1;
    for (int i = 2; i <= n; i++) res *= i;
    return res;
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT COMP_002: TSP FACTORIAL PERMUTATION EXPLORER\n");
    printf("============================================================\n");
    for (int n = 4; n <= 14; n += 2) {
        printf("Cities N = %2d | Distinct TSP Tours ((N-1)!): %12lld\n", n, factorial(n - 1));
    }
    return 0;
}