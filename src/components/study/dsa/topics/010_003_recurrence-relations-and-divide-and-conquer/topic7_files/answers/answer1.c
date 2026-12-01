#include <stdio.h>

long long sim_case1(int n, long long *leaf_count) {
    if (n <= 1) {
        (*leaf_count)++;
        return 1;
    }
    long long work = n;
    for (int i = 0; i < 4; i++) {
        work += sim_case1(n / 2, leaf_count);
    }
    return work;
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT REC_001: MASTER THEOREM CASE 1 SIMULATOR\n");
    printf("   Recurrence: T(n) = 4T(n/2) + O(n) -> Theta(n^2)\n");
    printf("============================================================\n");
    int sizes[] = {4, 8, 16, 32, 64};
    int count = sizeof(sizes) / sizeof(sizes[0]);
    for (int i = 0; i < count; i++) {
        int n = sizes[i];
        long long leaves = 0;
        long long total = sim_case1(n, &leaves);
        printf("n = %-3d | Leaves = %-6lld | Total Work = %-7lld | n^2 = %d\n",
               n, leaves, total, n * n);
    }
    return 0;
}