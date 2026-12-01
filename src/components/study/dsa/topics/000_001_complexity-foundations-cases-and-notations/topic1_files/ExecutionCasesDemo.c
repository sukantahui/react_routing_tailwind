#include <stdio.h>
#include <stdlib.h>

/*
 * Topic 1 Demo: Best Case, Average Case, Worst Case & Amortized Complexity
 */

int linearSearch(const int arr[], int n, int target, int *comparisons) {
    *comparisons = 0;
    for (int i = 0; i < n; i++) {
        (*comparisons)++;
        if (arr[i] == target) return i;
    }
    return -1;
}

typedef struct {
    int *data;
    int size;
    int capacity;
    long totalCopies;
} DynArray;

void pushBack(DynArray *da, int val) {
    if (da->size == da->capacity) {
        int newCap = da->capacity * 2;
        int *next = (int *)malloc((size_t)newCap * sizeof(int));
        if (!next) return;
        for (int i = 0; i < da->size; i++) {
            next[i] = da->data[i];
            da->totalCopies++;  /* Expensive O(N) spike ONLY on power-of-2 size */
        }
        free(da->data);
        da->data = next;
        da->capacity = newCap;
    }
    da->data[da->size++] = val;
    da->totalCopies++; /* 1 write for the pushed element */
}

int main(void) {
    int arr[] = {10, 20, 30, 40, 50, 60, 70, 80};
    int n = 8, cmp = 0;

    linearSearch(arr, n, 10, &cmp);
    printf("Linear Search BEST Case (target=10 at index 0):    %d comparison -> Omega(1)\n", cmp);

    linearSearch(arr, n, 99, &cmp);
    printf("Linear Search WORST Case (target=99 missing):      %d comparisons -> O(N)\n", cmp);
    printf("Linear Search AVERAGE Case (uniform hit):          %.2f comparisons -> Theta(N)\n",
           (n + 1) / 2.0);

    DynArray da = { (int *)malloc(sizeof(int)), 0, 1, 0 };
    int pushes = 64;
    for (int i = 1; i <= pushes; i++) pushBack(&da, i);
    printf("\nDynamic Array Doubling (%d pushes):\n", pushes);
    printf("Total element writes/copies = %ld (Amortized per push = %.2f -> O(1)!)\n",
           da.totalCopies, (double)da.totalCopies / pushes);

    free(da.data);
    return 0;
}
