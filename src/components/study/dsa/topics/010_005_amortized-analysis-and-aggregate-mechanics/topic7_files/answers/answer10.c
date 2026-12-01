#include <stdio.h>

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT AMORT_010: CIRCULAR BUFFER STREAM PROFILER\n");
    printf("============================================================\n");
    int stream_size = 100000;
    int k = 1000;
    long long naive_ops = (long long)stream_size * k;
    long long circular_ops = (long long)stream_size * 2;
    printf("Stream Items: %d | Window Size: %d\n", stream_size, k);
    printf("Naive Recalculation Steps: %lld\n", naive_ops);
    printf("Circular Buffer Steps    : %lld (Amortized O(1))\n", circular_ops);
    printf("Performance Speedup      : %.1fx faster!\n", (double)naive_ops / circular_ops);
    return 0;
}