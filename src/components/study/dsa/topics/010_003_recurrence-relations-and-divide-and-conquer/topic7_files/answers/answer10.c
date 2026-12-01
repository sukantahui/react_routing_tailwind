#include <stdio.h>
#include <math.h>

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT REC_010: QUICKSORT RECURRENCE COMPARATOR\n");
    printf("============================================================\n");
    int sizes[] = {100, 500, 1000, 2000, 5000};
    int count = sizeof(sizes) / sizeof(sizes[0]);
    for (int i = 0; i < count; i++) {
        int n = sizes[i];
        long long best = (long long)(n * log2(n));
        long long worst = (long long)n * (n + 1) / 2;
        printf("n = %-4d | Best (n log2 n) = %-7lld | Worst (n(n+1)/2) = %-10lld | Ratio = %.1fx\n",
               n, best, worst, (double)worst / best);
    }
    return 0;
}