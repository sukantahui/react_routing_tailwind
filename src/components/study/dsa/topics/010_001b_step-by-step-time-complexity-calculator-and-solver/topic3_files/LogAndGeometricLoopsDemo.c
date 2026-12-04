#include <stdio.h>

/*
 * Topic 3 Demo: Multiplicative, Dividing, Geometric Decay & Squaring Loops
 */

int main(void) {
    int n = 1024;
    long c1 = 0, c2 = 0, c3 = 0, c4 = 0, c5 = 0;

    /* 1. Single Multiplicative: 1 -> 2 -> 4 -> ... -> n => Theta(log n) */
    for (int i = 1; i < n; i *= 2) c1++;

    /* 2. Geometric Decay Nested: j runs i times while i halves => n+n/2+... = Theta(n) */
    for (int i = n; i > 0; i /= 2)
        for (int j = 0; j < i; j++) c2++;

    /* 3. Non-Decaying Nested Log: j runs n times while i doubles => Theta(n log n) */
    for (int i = 1; i < n; i *= 2)
        for (int j = 0; j < n; j++) c3++;

    /* 4. Squaring Loop: 2 -> 4 -> 16 -> 256 -> ... => Theta(log log n) */
    for (long long i = 2; i < 1000000000LL; i = i * i) c4++;

    /* 5. Geometric Growth Nested: 1 + 2 + 4 + ... + n = 2n - 1 => Theta(n) */
    for (int i = 1; i <= n; i *= 2)
        for (int j = 0; j < i; j++) c5++;

    printf("n = %d\n", n);
    printf("1) Simple i *= 2:                %ld ops  [log2(1024) = 10 -> Theta(log n)]\n", c1);
    printf("2) Decaying j < i inside i /= 2: %ld ops  [<= 2n = 2048 -> Theta(n)]\n", c2);
    printf("3) Full j < n inside i *= 2:     %ld ops [10 * 1024 -> Theta(n log n)]\n", c3);
    printf("4) Squaring i=i*i (N = 10^9):    %ld ops   [log2(log2 10^9) -> Theta(log log n)]\n", c4);
    printf("5) Expanding j < i inside i *= 2:%ld ops  [2n - 1 = 2047 -> Theta(n)]\n", c5);
    return 0;
}
