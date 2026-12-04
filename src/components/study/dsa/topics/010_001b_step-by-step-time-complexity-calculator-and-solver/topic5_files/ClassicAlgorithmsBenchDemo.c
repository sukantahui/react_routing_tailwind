#include <stdio.h>
#include <stdlib.h>

/*
 * Topic 5 Demo: Step-Count Verification of Classic DSA Algorithms
 *   1. Bubble Sort (early-exit sorted vs reverse worst case)
 *   2. Heapify Bottom-Up Build O(N) vs Heap Extract-All O(N log N)
 */

long bubbleEarlyOps(int a[], int n) {
    long cmp = 0;
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - 1 - i; j++) {
            cmp++;
            if (a[j] > a[j + 1]) {
                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
                swapped = 1;
            }
        }
        if (!swapped) break;
    }
    return cmp;
}

long siftDownOps = 0;
void siftDown(int a[], int n, int i) {
    while (1) {
        int largest = i, l = 2 * i + 1, r = 2 * i + 2;
        siftDownOps++;
        if (l < n && a[l] > a[largest]) largest = l;
        if (r < n && a[r] > a[largest]) largest = r;
        if (largest == i) break;
        int t = a[i]; a[i] = a[largest]; a[largest] = t;
        i = largest;
    }
}

int main(void) {
    int n = 100;
    int *sorted = (int *)malloc((size_t)n * sizeof(int));
    int *rev = (int *)malloc((size_t)n * sizeof(int));
    for (int i = 0; i < n; i++) { sorted[i] = i; rev[i] = n - i; }

    printf("1) Bubble Sort Early-Exit BEST Case (n=%d):  %ld cmps -> O(n)\n",
           n, bubbleEarlyOps(sorted, n));
    printf("2) Bubble Sort Early-Exit WORST Case (n=%d): %ld cmps -> O(n^2) [n(n-1)/2=%d]\n",
           n, bubbleEarlyOps(rev, n), n * (n - 1) / 2);

    /* Heap Sort Phase A (Build Heap O(N)) + Phase B (N extracts O(N log N)) */
    siftDownOps = 0;
    for (int i = n / 2 - 1; i >= 0; i--) siftDown(rev, n, i);
    printf("3) HeapSort Build-Heap Phase (n=%d):         %ld sift steps (~<= 2n -> O(n)!)\n",
           n, siftDownOps);

    siftDownOps = 0;
    for (int end = n - 1; end > 0; end--) {
        int t = rev[0]; rev[0] = rev[end]; rev[end] = t;
        siftDown(rev, end, 0);
    }
    printf("4) HeapSort Extract Phase (n=%d):            %ld sift steps (~n log2 n -> O(n log n)!)\n",
           n, siftDownOps);

    free(sorted);
    free(rev);
    return 0;
}
