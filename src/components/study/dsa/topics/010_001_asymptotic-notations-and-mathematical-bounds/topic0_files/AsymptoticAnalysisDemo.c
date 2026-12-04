/**
 * ============================================================================
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)
 * Mentor: Sukanta Hui
 * Topic 0: Empirical Benchmarking Pitfalls vs Asymptotic Growth Model (RAM)
 * File: AsymptoticAnalysisDemo.c
 * ============================================================================
 * Compile with:
 *   gcc -O0 AsymptoticAnalysisDemo.c -o demo_O0 && ./demo_O0
 *   gcc -O3 AsymptoticAnalysisDemo.c -o demo_O3 && ./demo_O3
 * Notice how Empirical clock() time changes drastically with -O0 vs -O3,
 * while the Asymptotic RAM Step Count T(n) remains invariant!
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <time.h>

/* Prevent compiler Dead-Code Elimination during empirical timing */
static volatile long long sink = 0;

/* Algorithm A: Linear O(n) with high constant (1000 * n steps model) */
long long algorithmLinearHighConst(int n, long long *ramSteps) {
    long long acc = 0;
    *ramSteps = 0;
    for (int i = 0; i < n; i++) {
        for (int k = 0; k < 200; k++) { /* Fixed 200 inner ops per element -> still O(n)! */
            acc += (i ^ k) & 1;
            (*ramSteps)++;
        }
    }
    return acc;
}

/* Algorithm B: Quadratic O(n^2) with low constant (n^2 steps) */
long long algorithmQuadraticLowConst(int n, long long *ramSteps) {
    long long acc = 0;
    *ramSteps = 0;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            acc += (i + j) & 1;
            (*ramSteps)++;
        }
    }
    return acc;
}

double elapsedMs(clock_t start, clock_t end) {
    return ((double)(end - start) * 1000.0) / CLOCKS_PER_SEC;
}

int main(void) {
    int sizes[] = {50, 200, 500, 2000};
    int count = sizeof(sizes) / sizeof(sizes[0]);

    printf("===========================================================================\n");
    printf(" EMPIRICAL BENCHMARK (clock) VS ASYMPTOTIC RAM STEP MODEL\n");
    printf(" Small-N Crossover Example: Alg A (200*N = O(N)) vs Alg B (N^2 = O(N^2))\n");
    printf("===========================================================================\n\n");
    printf("  N    | Alg A Steps | Alg A Time(ms) | Alg B Steps | Alg B Time(ms) | Winner\n");
    printf("-------+-------------+----------------+-------------+----------------+--------\n");

    for (int idx = 0; idx < count; idx++) {
        int n = sizes[idx];
        long long stepsA = 0, stepsB = 0;

        clock_t t1 = clock();
        sink = algorithmLinearHighConst(n, &stepsA);
        clock_t t2 = clock();

        clock_t t3 = clock();
        sink = algorithmQuadraticLowConst(n, &stepsB);
        clock_t t4 = clock();

        double msA = elapsedMs(t1, t2);
        double msB = elapsedMs(t3, t4);
        const char *winner = (stepsA < stepsB) ? "Alg A O(N)" :
                             (stepsB < stepsA) ? "Alg B O(N^2)" : "TIE (n0=200)";

        printf("%6d | %11lld | %14.3f | %11lld | %14.3f | %s\n",
               n, stepsA, msA, stepsB, msB, winner);
    }

    printf("\nKEY TAKEAWAY:\n");
    printf("1) At N = 50 (< 200), O(N^2) looks FASTER empirically (2,500 vs 10,000 steps)!\n");
    printf("2) Above crossover N0 = 200, O(N) crushes O(N^2) regardless of CPU speed.\n");
    printf("3) Wall-clock ms fluctuates with CPU frequency, cache, and -O0/-O3 flags,\n");
    printf("   whereas RAM Step Counts stay identical on EVERY computer in the world!\n");
    return 0;
}
