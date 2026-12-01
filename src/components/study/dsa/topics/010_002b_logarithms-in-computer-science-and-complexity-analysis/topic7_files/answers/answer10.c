#include <stdio.h>
#include <math.h>

void profile_merge_sort_passes(int n) {
    int depth = (int)ceil(log2(n));
    long long total_work = (long long)n * depth;
    printf("N = %-6d | Levels = %-2d | Total Work = %-10lld (N * log2 N)\n",
           n, depth, total_work);
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT LOG_010: DIVIDE-AND-CONQUER N log N ACCUMULATOR\n");
    printf("============================================================\n");
    int sizes[] = {16, 64, 256, 1024, 4096, 16384, 65536};
    int count = sizeof(sizes) / sizeof(sizes[0]);
    for (int i = 0; i < count; i++) profile_merge_sort_passes(sizes[i]);
    return 0;
}