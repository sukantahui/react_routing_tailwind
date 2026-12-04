#include <stdio.h>

/*
 * Topic 1 Demo: Sum Rule (Sequential) + Product Rule (Nested) + Branch Max Rule
 */

int main(void) {
    int n = 10, m = 4;
    long opsSeq = 0, opsNested = 0, opsBranch = 0;

    /* 1. SEQUENTIAL BLOCKS (ADD / MAX RULE): O(n) + O(m) = O(n + m) */
    for (int i = 0; i < n; i++) opsSeq++;
    for (int j = 0; j < m; j++) opsSeq++;
    printf("Sequential A[n=%d] then B[m=%d]: %ld steps -> O(n + m)\n", n, m, opsSeq);

    /* 2. INDEPENDENT NESTED LOOPS (PRODUCT RULE): O(n) * O(m) = O(n * m) */
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < m; j++) {
            opsNested++;
        }
    }
    printf("Nested A[n=%d] x B[m=%d]:      %ld steps -> O(n * m)\n", n, m, opsNested);

    /* 3. IF-ELSE WORST-CASE BRANCH: O(1) vs O(n^2) => max = O(n^2) */
    int mode = 1; /* 0 = fast branch O(1), 1 = heavy branch O(n^2) */
    if (mode == 0) {
        opsBranch = 1;
    } else {
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                opsBranch++;
    }
    printf("if-else branch worst case (n=%d): %ld steps -> O(max(1, n^2)) = O(n^2)\n",
           n, opsBranch);
    return 0;
}
