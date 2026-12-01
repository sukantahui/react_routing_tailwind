#include <stdio.h>

long long strassen_sim(int n) {
    if (n <= 1) return 1;
    return (long long)n * n + 7 * strassen_sim(n / 2);
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT REC_007: STRASSEN MATRIX MULTIPLICATION\n");
    printf("   Recurrence: T(n) = 7T(n/2) + O(n^2) -> Theta(n^2.807)\n");
    printf("============================================================\n");
    int sizes[] = {4, 8, 16, 32, 64, 128, 256};
    int count = sizeof(sizes) / sizeof(sizes[0]);
    for (int i = 0; i < count; i++) {
        int n = sizes[i];
        long long steps = strassen_sim(n);
        long long cubic = (long long)n * n * n;
        printf("Matrix Size = %-3d | Strassen = %-10lld | Standard(n^3) = %-10lld\n",
               n, steps, cubic);
    }
    return 0;
}