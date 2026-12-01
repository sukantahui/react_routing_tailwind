#include <stdio.h>
#include <math.h>

void profile_harmonic_sieve(int n) {
    long long total_steps = 0;
    for (int i = 2; i <= n; i++) {
        for (int j = i; j <= n; j += i) {
            total_steps++;
        }
    }
    double theoretical = n * log(n);
    printf("N = %-6d | Steps = %-8lld | N*ln(N) = %-8.0f | Ratio = %.2f\n",
           n, total_steps, theoretical, (double)total_steps / theoretical);
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT LOOP_006: HARMONIC SERIES STEP PROFILER\n");
    printf("============================================================\n");
    
    int tests[] = {100, 500, 1000, 5000, 10000};
    int count = sizeof(tests) / sizeof(tests[0]);
    
    for (int t = 0; t < count; t++) {
        profile_harmonic_sieve(tests[t]);
    }
    
    printf("\nConclusion: Sum_{i=2}^N (N/i) scales strictly as Theta(N log N).\n");
    return 0;
}