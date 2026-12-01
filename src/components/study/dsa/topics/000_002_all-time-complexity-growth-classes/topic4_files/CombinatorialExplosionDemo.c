#include <stdio.h>

/*
 * Topic 4 Demo: Combinatorial Explosion — O(2^N), O(phi^N) & O(N!) in C
 */

long naiveFibCalls = 0;
long fibNaive(int n) {
    naiveFibCalls++;
    if (n <= 1) return n;
    return fibNaive(n - 1) + fibNaive(n - 2); /* Exponential O(1.618^n)! */
}

long permCount = 0;
void countPermutations(int idx, int n) {
    if (idx == n) {
        permCount++;
        return;
    }
    for (int j = idx; j < n; j++) {
        countPermutations(idx + 1, n); /* N * (N-1) * ... * 1 = N! */
    }
}

void printSubsetsO2n(const int arr[], int n) {
    int total = 1 << n; /* 2^n bitmasks! */
    printf("All %d subsets of size-%d set:\n", total, n);
    for (int mask = 0; mask < total; mask++) {
        printf("{");
        int first = 1;
        for (int i = 0; i < n; i++) {
            if (mask & (1 << i)) {
                if (!first) printf(",");
                printf("%d", arr[i]);
                first = 0;
            }
        }
        printf("} ");
    }
    printf("\n");
}

int main(void) {
    fibNaive(25);
    printf("Naive Fib(25) triggered %ld recursive calls (~O(1.618^N))!\n", naiveFibCalls);

    countPermutations(0, 8);
    printf("All permutations for N=8 visited %ld leaves (exact 8! = 40,320)!\n", permCount);

    int s[] = {10, 20, 30};
    printSubsetsO2n(s, 3);
    return 0;
}
