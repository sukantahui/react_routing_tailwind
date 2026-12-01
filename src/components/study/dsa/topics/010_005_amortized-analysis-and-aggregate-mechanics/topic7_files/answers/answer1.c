#include <stdio.h>

void profile_vector_growth(int n) {
    long long total_copies = 0;
    int cap = 1;
    for (int size = 1; size <= n; size++) {
        if (size > cap) {
            total_copies += (size - 1);
            cap *= 2;
        }
    }
    long long total_ops = n + total_copies;
    printf("N = %-5d | Realloc Copies = %-5lld | Total Ops = %-6lld | Amortized/Insert = %.2f\n",
           n, total_copies, total_ops, (double)total_ops / n);
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT AMORT_001: DYNAMIC VECTOR AGGREGATE METHOD\n");
    printf("============================================================\n");
    int sizes[] = {64, 256, 1024, 4096, 16384, 65536};
    int count = sizeof(sizes) / sizeof(sizes[0]);
    for (int i = 0; i < count; i++) profile_vector_growth(sizes[i]);
    return 0;
}