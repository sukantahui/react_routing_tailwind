#include <stdio.h>
#include <math.h>

void profile_log_loop(int n) {
    long long step_count = 0;
    long long i = 1;
    while (i <= n) {
        step_count++;
        i *= 2;
    }
    int expected = (n > 0) ? (int)floor(log2(n)) + 1 : 0;
    printf("N = %-10d | Steps = %-3lld | floor(log2(N))+1 = %-3d | Match = %s\n",
           n, step_count, expected, (step_count == expected ? "YES" : "NO"));
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT LOOP_004: MULTIPLICATIVE LOGARITHMIC STEP COUNTER\n");
    printf("============================================================\n");
    
    int tests[] = {8, 16, 64, 1024, 65536, 1000000};
    int count = sizeof(tests) / sizeof(tests[0]);
    
    for (int t = 0; t < count; t++) {
        profile_log_loop(tests[t]);
    }
    
    printf("\nNotice: For N = 1,000,000, only 20 steps are required! O(log N).\n");
    return 0;
}