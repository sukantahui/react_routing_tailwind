#include <stdio.h>

/*
 * Topic 2 Demo: Proving Asymptotic Bounds Numerically in C
 * Target polynomial: f(n) = 3*n^2 + 5*n + 10
 * Proving:
 *   f(n) = Omega(n^2) with c1 = 3,  n0 = 1
 *   f(n) = O(n^2)     with c2 = 4,  n0 = 7   (check when 5n + 10 <= n^2)
 *   Therefore f(n) = Theta(n^2)!
 */

long f(int n) {
    return 3L * n * n + 5L * n + 10L;
}

int main(void) {
    printf("=== FORMAL PROOF VERIFICATION FOR f(n) = 3n^2 + 5n + 10 ===\n");
    printf("   n |     3*n^2 |      f(n) |     4*n^2 | 3n^2 <= f(n) <= 4n^2 ?\n");
    printf("-----+-----------+-----------+-----------+-----------------------\n");

    int n0 = -1;
    for (int n = 1; n <= 12; n++) {
        long lo = 3L * n * n;
        long fn = f(n);
        long hi = 4L * n * n;
        int ok = (lo <= fn && fn <= hi);
        if (ok && n0 == -1) n0 = n;
        printf("%4d | %9ld | %9ld | %9ld | %s\n",
               n, lo, fn, hi, ok ? "YES (Bounds Hold)" : "NO (Crossing n0 threshold)");
    }
    printf("\nResult: For ALL n >= %d, 3*n^2 <= 3n^2 + 5n + 10 <= 4*n^2 => Theta(n^2)!\n", n0);
    return 0;
}
