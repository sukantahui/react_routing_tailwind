#include <stdio.h>
#include <math.h>

long long sim_case2(int n, int depth) {
    if (n <= 1) return 1;
    return n + 2 * sim_case2(n / 2, depth + 1);
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT REC_002: MASTER THEOREM CASE 2 SIMULATOR\n");
    printf("   Recurrence: T(n) = 2T(n/2) + O(n) -> Theta(n log n)\n");
    printf("============================================================\n");
    int sizes[] = {8, 16, 32, 64, 128, 256, 512, 1024};
    int count = sizeof(sizes) / sizeof(sizes[0]);
    for (int i = 0; i < count; i++) {
        int n = sizes[i];
        long long total = sim_case2(n, 0);
        double theoretical = n * log2(n);
        printf("n = %-4d | Total Work = %-7lld | n*log2(n) = %-7.0f | Ratio = %.2f\n",
               n, total, theoretical, (double)total / theoretical);
    }
    return 0;
}