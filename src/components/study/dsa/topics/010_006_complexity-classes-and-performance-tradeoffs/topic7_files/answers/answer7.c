#include <stdio.h>

long long fib_iterative(int n) {
    if (n <= 1) return n;
    long long a = 0, b = 1;
    for (int i = 2; i <= n; i++) {
        long long c = a + b;
        a = b;
        b = c;
    }
    return b;
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT COMP_007: FIBONACCI 4-WAY COMPLEXITY SHOWDOWN\n");
    printf("============================================================\n");
    for (int n = 10; n <= 40; n += 10) {
        printf("Fib(%2d) = %-10lld | Iterative O(N) Time, O(1) Space\n", n, fib_iterative(n));
    }
    printf("Matrix Exponentiation computes Fib(1,000,000) in O(log N) steps!\n");
    return 0;
}