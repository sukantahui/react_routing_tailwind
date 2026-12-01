#include <stdio.h>

long long fact_tail(int n, long long acc) {
    if (n <= 1) return acc;
    return fact_tail(n - 1, acc * n); // Tail call!
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT SPACE_003: TAIL CALL OPTIMIZATION (TCO)\n");
    printf("============================================================\n");
    for (int n = 1; n <= 10; n++) {
        printf("Fact(%2d) = %lld (Accumulator pattern allows single stack frame)\n", n, fact_tail(n, 1));
    }
    return 0;
}