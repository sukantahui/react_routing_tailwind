#include <stdio.h>

void profile_triangular_loop(int n) {
    long long step_count = 0;
    for (int i = 0; i < n - 1; i++) {
        for (int j = i + 1; j < n; j++) {
            step_count++;
        }
    }
    long long theoretical = (long long)n * (n - 1) / 2;
    printf("N = %-4d | Steps = %-6lld | Gauss N(N-1)/2 = %-6lld | Match = %s\n",
           n, step_count, theoretical, (step_count == theoretical ? "YES" : "NO"));
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT LOOP_003: GAUSSIAN TRIANGULAR STEP COUNTER\n");
    printf("============================================================\n");
    
    int tests[] = {5, 10, 20, 50, 100};
    int count = sizeof(tests) / sizeof(tests[0]);
    
    for (int t = 0; t < count; t++) {
        profile_triangular_loop(tests[t]);
    }
    
    printf("\nConclusion: Triangular loops execute N(N-1)/2 steps -> Theta(N^2).\n");
    return 0;
}