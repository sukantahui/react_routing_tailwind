#include <stdio.h>
#include <stdlib.h>

/*
 * Topic 2 Demo: O(N) Kadane Max Subarray & O(N log log N) Sieve of Eratosthenes
 */

int kadaneMaxSubarray(const int arr[], int n) {
    int curr = arr[0], best = arr[0];
    for (int i = 1; i < n; i++) {
        curr = (arr[i] > curr + arr[i]) ? arr[i] : curr + arr[i];
        if (curr > best) best = curr;
    }
    return best; /* Strictly 1 pass -> O(N) Time, O(1) Aux Space! */
}

int countPrimesSieve(int n, long *innerOps) {
    char *isComposite = (char *)calloc((size_t)(n + 1), sizeof(char));
    if (!isComposite) return 0;

    *innerOps = 0;
    for (int p = 2; (long long)p * p <= n; p++) {
        if (!isComposite[p]) {
            for (int m = p * p; m <= n; m += p) {
                isComposite[m] = 1;
                (*innerOps)++;
            }
        }
    }

    int count = 0;
    for (int i = 2; i <= n; i++) if (!isComposite[i]) count++;
    free(isComposite);
    return count; /* O(N log log N) Time, O(N) Space! */
}

int main(void) {
    int a[] = {-2, 1, -3, 4, -1, 2, 1, -5, 4};
    printf("O(N) Kadane Max Subarray Sum = %d\n", kadaneMaxSubarray(a, 9));

    long ops = 0;
    int primes = countPrimesSieve(100000, &ops);
    printf("O(N log log N) Sieve up to 100,000: %d primes found in %ld inner steps (~N * 1.13!)\n",
           primes, ops);
    return 0;
}
