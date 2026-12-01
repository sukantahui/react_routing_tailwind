#include <stdio.h>
#include <stdlib.h>

/*
 * Topic 3 Demo: Complexity Upgrade Case Study — Two Sum & Prefix Sums
 * Problem 1: Count pairs (i < j) with a[i] + a[j] == K
 *   V1: O(N^2) Time, O(1) Space
 *   V2: O(N log N) Time (Sort + Two Pointer), O(1) Space
 * Problem 2: Range Sum Queries
 *   V1: O(Q * N) brute force vs V2: O(N + Q) Prefix Sum!
 */

int cmpInt(const void *a, const void *b) {
    int va = *(const int *)a, vb = *(const int *)b;
    return (va > vb) - (va < vb);
}

int twoSumSortedTwoPtr(int arr[], int n, int target) {
    qsort(arr, (size_t)n, sizeof(int), cmpInt); /* O(N log N) */
    int l = 0, r = n - 1, found = 0;
    while (l < r) { /* O(N) */
        int s = arr[l] + arr[r];
        if (s == target) { found = 1; break; }
        if (s < target) l++;
        else r--;
    }
    return found;
}

int main(void) {
    int nums[] = {14, 7, 23, 2, 11, 15};
    printf("Two-Sum target=9 via Sort+TwoPointer O(N log N): %s\n",
           twoSumSortedTwoPtr(nums, 6, 9) ? "FOUND (2 + 7)" : "NONE");

    /* Range Sum O(N + Q) via Prefix Sum */
    int a[] = {5, 3, 8, 1, 9, 4};
    int pref[7] = {0};
    for (int i = 0; i < 6; i++) pref[i + 1] = pref[i] + a[i]; /* O(N) build */

    /* Answer Q arbitrary [L..R] queries in O(1) each! */
    printf("Range Sum [1..4] = %d (instant O(1) after O(N) build!)\n", pref[5] - pref[1]);
    return 0;
}
