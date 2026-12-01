#include <stdio.h>
#include <stdlib.h>

/*
 * Topic 0 Demo: Comparing Time Complexity vs Auxiliary Space vs Input Space
 * Task: Reverse an integer array of size N
 * Method 1: In-Place Two-Pointer Swap  -> Time O(N), Auxiliary Space O(1)
 * Method 2: Out-of-Place Copy Buffer   -> Time O(N), Auxiliary Space O(N)
 */

void reverseInPlace(int arr[], int n, long *opsOut) {
    int left = 0;           /* 4 bytes on stack */
    int right = n - 1;      /* 4 bytes on stack */
    while (left < right) {
        int temp = arr[left];   /* 4 bytes on stack */
        arr[left] = arr[right];
        arr[right] = temp;
        left++;
        right--;
        (*opsOut)++;
    }
}

int *reverseWithCopy(const int arr[], int n, long *opsOut, size_t *auxBytesOut) {
    *auxBytesOut = (size_t)n * sizeof(int);
    int *copy = (int *)malloc(*auxBytesOut);  /* O(N) heap allocation */
    if (!copy) return NULL;

    for (int i = 0; i < n; i++) {
        copy[i] = arr[n - 1 - i];
        (*opsOut)++;
    }
    return copy;
}

/* Recursive Sum: Time O(N), Auxiliary Call-Stack Space O(N)! */
long sumRecursive(const int arr[], int n, int depth, int *maxDepth) {
    if (depth > *maxDepth) *maxDepth = depth;
    if (n <= 0) return 0;
    return arr[n - 1] + sumRecursive(arr, n - 1, depth + 1, maxDepth);
}

int main(void) {
    int n = 1000;
    int *data = (int *)malloc((size_t)n * sizeof(int));
    if (!data) return 1;
    for (int i = 0; i < n; i++) data[i] = i + 1;

    long inPlaceOps = 0, copyOps = 0;
    size_t copyAuxBytes = 0;
    int maxStackDepth = 0;

    reverseInPlace(data, n, &inPlaceOps);
    int *copied = reverseWithCopy(data, n, &copyOps, &copyAuxBytes);
    long total = sumRecursive(data, n, 1, &maxStackDepth);

    printf("=== TIME VS SPACE COMPLEXITY LAB (N = %d) ===\n", n);
    printf("Input Space (data array):     %zu bytes (O(N))\n", (size_t)n * sizeof(int));
    printf("Method 1 In-Place Reverse:    ops=%ld, Aux Space ~ 16 bytes -> O(1)\n", inPlaceOps);
    printf("Method 2 Out-of-Place Copy:   ops=%ld, Aux Space = %zu bytes -> O(N)\n", copyOps, copyAuxBytes);
    printf("Recursive Sum:                sum=%ld, Call Stack Depth=%d frames -> Aux O(N)\n",
           total, maxStackDepth);

    free(copied);
    copied = NULL;
    free(data);
    data = NULL;
    return 0;
}
