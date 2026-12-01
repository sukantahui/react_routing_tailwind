#include <stdio.h>

long long sim_case3(int n) {
    if (n <= 1) return 1;
    return n + 2 * sim_case3(n / 4);
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT REC_003: MASTER THEOREM CASE 3 SIMULATOR\n");
    printf("   Recurrence: T(n) = 2T(n/4) + O(n) -> Theta(n)\n");
    printf("============================================================\n");
    int sizes[] = {16, 64, 256, 1024, 4096, 16384};
    int count = sizeof(sizes) / sizeof(sizes[0]);
    for (int i = 0; i < count; i++) {
        int n = sizes[i];
        long long total = sim_case3(n);
        printf("n = %-5d | Total Work = %-7lld | Ratio (Work/n) = %.2f\n",
               n, total, (double)total / n);
    }
    return 0;
}