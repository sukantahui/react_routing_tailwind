#include <stdio.h>

void profile_cubic_loop(int n) {
    long long step_count = 0;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            for (int k = 0; k < n; k++) {
                step_count++;
            }
        }
    }
    long long expected = (long long)n * n * n;
    printf("N = %-4d | Steps = %-10lld | N^3 = %-10lld | Match = %s\n",
           n, step_count, expected, (step_count == expected ? "YES" : "NO"));
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT LOOP_009: TRIPLE NESTED CUBIC LOOP ACCUMULATOR\n");
    printf("============================================================\n");
    
    int tests[] = {5, 10, 20, 50, 100};
    int count = sizeof(tests) / sizeof(tests[0]);
    
    for (int t = 0; t < count; t++) {
        profile_cubic_loop(tests[t]);
    }
    
    printf("\nNotice: Doubling N multiplies execution steps by 8x! Theta(N^3).\n");
    return 0;
}