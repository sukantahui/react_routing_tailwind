#include <stdio.h>
#include <stdlib.h>

/*
 * Topic 0 Demo: Space Complexity Tiers from O(1) to O(N^2) in C
 */

/* O(1) Auxiliary Space: Iterative Fibonacci */
long fibSpaceO1(int n) {
    if (n <= 1) return n;
    long a = 0, b = 1;
    for (int i = 2; i <= n; i++) {
        long c = a + b;
        a = b;
        b = c;
    }
    return b; /* Only 4 fixed scalar vars = 32 bytes -> O(1)! */
}

/* O(log N) Auxiliary Stack Space: Binary Search Recursive */
int bsearchRec(const int arr[], int l, int r, int key, int depth, int *maxDepth) {
    if (depth > *maxDepth) *maxDepth = depth;
    if (l > r) return -1;
    int m = l + (r - l) / 2;
    if (arr[m] == key) return m;
    if (arr[m] < key) return bsearchRec(arr, m + 1, r, key, depth + 1, maxDepth);
    return bsearchRec(arr, l, m - 1, key, depth + 1, maxDepth);
}

/* O(N) vs O(N^2) Memory footprint check */
int main(void) {
    int n = 1000;
    printf("O(1) Aux Space Fib(30) = %ld (~32 bytes)\n", fibSpaceO1(30));

    int arr[1024];
    for (int i = 0; i < 1024; i++) arr[i] = i * 2;
    int maxD = 0;
    bsearchRec(arr, 0, 1023, 1998, 1, &maxD);
    printf("O(log N) Recursive Binary Search (N=1024): Peak stack depth = %d frames\n", maxD);

    size_t linearBytes = (size_t)n * sizeof(int);
    size_t quadBytes = (size_t)n * (size_t)n * sizeof(int);
    printf("For N = %d ints: O(N) table = %zu KB | O(N^2) matrix = %.2f MB\n",
           n, linearBytes / 1024, quadBytes / (1024.0 * 1024.0));
    return 0;
}
