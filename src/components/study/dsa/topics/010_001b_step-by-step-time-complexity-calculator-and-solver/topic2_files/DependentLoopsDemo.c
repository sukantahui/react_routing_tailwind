#include <stdio.h>

/*
 * Topic 2 Demo: Dependent Loops — Triangular, Cubic Pyramid, Sqrt Sum & Harmonic
 */

int main(void) {
    int n = 100;
    long tri = 0, harm = 0, sqrtSteps = 0;

    /* Pattern 1: Triangular Dependent Loop -> 1 + 2 + ... + n = n(n+1)/2 = Theta(n^2) */
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            tri++;
        }
    }

    /* Pattern 2: Harmonic Step Loop -> n/1 + n/2 + ... + n/n = Theta(n log n) */
    for (int i = 1; i <= n; i++) {
        for (int j = i; j <= n; j += i) {
            harm++;
        }
    }

    /* Pattern 3: Cumulative Triangular Threshold (while sum <= n) -> Theta(sqrt(n))! */
    int i = 0, sum = 0;
    while (sum <= n) {
        i++;
        sum += i; /* k*(k+1)/2 > n  =>  k ≈ sqrt(2*n) = Theta(sqrt(n))! */
        sqrtSteps++;
    }

    printf("n = %d\n", n);
    printf("1) Triangular (j <= i):       %ld iterations  [Formula n(n+1)/2 = %d -> Theta(n^2)]\n",
           tri, n * (n + 1) / 2);
    printf("2) Harmonic (j += i):         %ld iterations  [~n ln(n) -> Theta(n log n)]\n", harm);
    printf("3) Accumulator (sum += ++i):  %ld iterations  [~sqrt(2n) = ~14 -> Theta(sqrt(n))]\n",
           sqrtSteps);
    return 0;
}
