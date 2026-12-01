#include <stdio.h>

long long linear_decrement_sim(int n) {
    if (n <= 1) return 1;
    return n + linear_decrement_sim(n - 1);
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT REC_008: LINEAR REDUCTION RECURRENCE\n");
    printf("   Recurrence: T(n) = T(n-1) + O(n) -> Theta(n^2)\n");
    printf("============================================================\n");
    int sizes[] = {10, 20, 50, 100, 200};
    int count = sizeof(sizes) / sizeof(sizes[0]);
    for (int i = 0; i < count; i++) {
        int n = sizes[i];
        long long steps = linear_decrement_sim(n);
        long long expected = (long long)n * (n + 1) / 2;
        printf("n = %-3d | Steps = %-6lld | Gauss n(n+1)/2 = %-6lld | Match = %s\n",
               n, steps, expected, (steps == expected ? "YES" : "NO"));
    }
    return 0;
}