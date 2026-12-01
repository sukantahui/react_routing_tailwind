#include <stdio.h>
#include <math.h>

/*
 * Topic 1 Demo: Constant O(1), O(log log N), Binary Search O(log N) & Primality O(sqrt(N))
 */

/* 1. O(1) Constant Time */
int getMiddleElement(const int arr[], int n) {
    return arr[n / 2]; /* Always 1 pointer offset add + 1 memory read! */
}

/* 2. O(log log N) Squaring Convergence */
int logLogSteps(long long n) {
    int steps = 0;
    for (long long i = 2; i < n; i = i * i) {
        steps++;
    }
    return steps; /* Even for n = 4,000,000,000 (~2^32), steps == 5! */
}

/* 3. O(log N) Binary Search */
int binarySearch(const int arr[], int n, int target, int *steps) {
    int l = 0, r = n - 1;
    *steps = 0;
    while (l <= r) {
        (*steps)++;
        int mid = l + (r - l) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) l = mid + 1;
        else r = mid - 1;
    }
    return -1;
}

/* 4. O(sqrt(N)) Primality Trial Division */
int isPrimeSqrt(long long n, int *checks) {
    *checks = 0;
    if (n <= 1) return 0;
    for (long long d = 2; d <= n / d; d++) {
        (*checks)++;
        if (n % d == 0) return 0;
    }
    return 1;
}

int main(void) {
    int sorted[] = {2, 5, 9, 14, 21, 35, 48, 63, 81, 95};
    int binSteps = 0, primeChecks = 0;

    printf("O(1) middle element: %d\n", getMiddleElement(sorted, 10));
    printf("O(log log N) steps for N = 10^9: %d iterations\n", logLogSteps(1000000000LL));

    binarySearch(sorted, 10, 63, &binSteps);
    printf("O(log N) Binary Search (N=10, target=63): %d probes\n", binSteps);

    int prime = isPrimeSqrt(1000000007LL, &primeChecks);
    printf("O(sqrt N) Is 1,000,000,007 prime? %s (%d trial divisions vs 10^9 linear!)\n",
           prime ? "YES" : "NO", primeChecks);
    return 0;
}
