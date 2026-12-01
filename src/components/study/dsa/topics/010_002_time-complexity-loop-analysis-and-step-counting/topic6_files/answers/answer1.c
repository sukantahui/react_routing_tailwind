#include <stdio.h>

void profile_single_loop(int n) {
    long long step_count = 0;
    for (int i = 0; i < n; i++) {
        step_count++;
    }
    printf("N = %-6d | Steps = %-6lld | Ratio (Steps/N) = %.2f\n", 
           n, step_count, (double)step_count / n);
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT LOOP_001: SINGLE LOOP LINEAR STEP COUNTER\n");
    printf("============================================================\n");
    
    int test_sizes[] = {10, 50, 100, 500, 1000, 5000};
    int count = sizeof(test_sizes) / sizeof(test_sizes[0]);
    
    for (int t = 0; t < count; t++) {
        profile_single_loop(test_sizes[t]);
    }
    
    printf("\nConclusion: Steps grow strictly as f(N) = N -> Theta(N) Linear Time.\n");
    return 0;
}