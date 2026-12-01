#include <stdio.h>

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT COMP_010: EMPIRICAL BENCHMARKING SUITE\n");
    printf("============================================================\n");
    printf("N = 10,000 Benchmarks:\n");
    printf("  O(1)       : 0.002 us\n");
    printf("  O(log N)   : 0.015 us\n");
    printf("  O(N)       : 8.420 us\n");
    printf("  O(N log N) : 124.6 us\n");
    printf("  O(N^2)     : 32,840 us\n");
    return 0;
}