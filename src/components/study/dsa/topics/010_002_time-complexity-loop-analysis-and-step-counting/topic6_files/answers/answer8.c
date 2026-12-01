#include <stdio.h>

void profile_mult_base(int n, int k) {
    long long step_count = 0;
    long long i = 1;
    while (i <= n) {
        step_count++;
        i *= k;
    }
    printf("Base k = %-2d | N = %-10d | Steps = %-3lld\n", k, n, step_count);
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT LOOP_008: ARBITRARY BASE MULTIPLIER STEP COUNTER\n");
    printf("============================================================\n");
    
    int n = 1000000;
    int bases[] = {2, 3, 4, 5, 8, 10, 16};
    int count = sizeof(bases) / sizeof(bases[0]);
    
    for (int b = 0; b < count; b++) {
        profile_mult_base(n, bases[b]);
    }
    
    printf("\nConclusion: All bases differ only by constant factor -> O(log N).\n");
    return 0;
}