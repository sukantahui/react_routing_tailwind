#include <stdio.h>

/*
 * Topic 1 Demo: Verifying Recurrence Costs & Amortized Binary Counter Potential
 */

long recDivideBinaryCount = 0;
/* T(n) = 2*T(n/2) + O(1) -> Master Case 1 -> Theta(n)! */
long sumDivideTree(const int a[], int l, int r) {
    recDivideBinaryCount++;
    if (l == r) return a[l];
    int m = (l + r) / 2;
    return sumDivideTree(a, l, m) + sumDivideTree(a, m + 1, r);
}

/* Amortized Binary Counter Increment (Worst single op = O(log N), Amortized = O(1)) */
void simulateBinaryCounter(int increments) {
    int bits[32] = {0};
    long totalFlips = 0;
    for (int step = 0; step < increments; step++) {
        int i = 0;
        while (bits[i] == 1) {
            bits[i] = 0;
            totalFlips++;
            i++;
        }
        bits[i] = 1;
        totalFlips++;
    }
    printf("Binary Counter %d increments -> %ld total bit flips (Amortized = %.2f flips/op -> O(1)!)\n",
           increments, totalFlips, (double)totalFlips / increments);
}

int main(void) {
    int a[64] = {0};
    sumDivideTree(a, 0, 63);
    printf("T(n) = 2T(n/2) + 1 at n=64 visited %ld nodes (exact 2n - 1 = 127 -> Theta(n)!)\n",
           recDivideBinaryCount);
    simulateBinaryCounter(1024);
    return 0;
}
