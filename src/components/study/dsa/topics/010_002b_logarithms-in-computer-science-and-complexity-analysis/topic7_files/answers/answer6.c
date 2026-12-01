#include <stdio.h>

long long power_fast(long long base, long long exp, int *out_steps) {
    long long res = 1;
    *out_steps = 0;
    while (exp > 0) {
        (*out_steps)++;
        if (exp & 1) res *= base;
        base *= base;
        exp >>= 1;
    }
    return res;
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT LOG_006: FAST BINARY EXPONENTIATION (SQUARING)\n");
    printf("============================================================\n");
    long long exponents[] = {8, 16, 64, 256, 1024, 65536, 1000000};
    int count = sizeof(exponents) / sizeof(exponents[0]);
    for (int i = 0; i < count; i++) {
        int steps = 0;
        power_fast(2, exponents[i], &steps);
        printf("Exp = %-8lld | Multiplications = %-2d (O(log Exp))\n", exponents[i], steps);
    }
    return 0;
}