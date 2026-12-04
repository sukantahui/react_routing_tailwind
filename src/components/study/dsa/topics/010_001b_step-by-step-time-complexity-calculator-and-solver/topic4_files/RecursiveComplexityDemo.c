#include <stdio.h>

/*
 * Topic 4 Demo: Instrumenting Recursive Call Counts Across 4 Classic Shapes
 *   1. Linear T(n) = T(n-1) + 1          -> n calls     (Theta(n))
 *   2. Binary Halving T(n) = T(n/2) + 1  -> log2(n)     (Theta(log n))
 *   3. Two-Branch Half T(n)=2T(n/2)+1    -> 2n - 1      (Theta(n))
 *   4. Exponential T(n) = 2T(n-1) + 1    -> 2^n - 1     (Theta(2^n))
 */

long calls = 0;

long factRec(int n) {
    calls++;
    if (n <= 1) return 1;
    return n * factRec(n - 1);
}

int binSearchRec(int l, int r, int target) {
    calls++;
    if (l > r) return -1;
    int m = l + (r - l) / 2;
    if (m == target) return m;
    if (target < m) return binSearchRec(l, m - 1, target);
    return binSearchRec(m + 1, r, target);
}

long treeTwoHalf(int n) {
    calls++;
    if (n <= 1) return 1;
    return treeTwoHalf(n / 2) + treeTwoHalf(n / 2);
}

void hanoiCount(int n) {
    if (n == 0) return;
    hanoiCount(n - 1);
    calls++;
    hanoiCount(n - 1);
}

int main(void) {
    int n = 16;

    calls = 0; factRec(n);
    printf("1) T(n)=T(n-1)+1   at n=%d -> %ld calls  [Theta(n)]\n", n, calls);

    calls = 0; binSearchRec(0, n - 1, -1);
    printf("2) T(n)=T(n/2)+1   at n=%d -> %ld calls   [Theta(log n)]\n", n, calls);

    calls = 0; treeTwoHalf(n);
    printf("3) T(n)=2T(n/2)+1  at n=%d -> %ld calls  [2n-1 = 31 -> Theta(n)]\n", n, calls);

    calls = 0; hanoiCount(n);
    printf("4) T(n)=2T(n-1)+1  at n=%d -> %ld moves  [2^16 - 1 = 65535 -> Theta(2^n)]\n", n, calls);
    return 0;
}
