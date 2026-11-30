#include <stdio.h>
#include <stdlib.h>

/*
 * Monotonic Decreasing Stack Pattern: Next Greater Element (NGE)
 * -------------------------------------------------------------
 * Invariant: Indices on `stack` always correspond to array values in
 * non-increasing order from bottom to top:
 *   arr[stack[0]] >= arr[stack[1]] >= ... >= arr[stack[top]]
 *
 * Whenever a larger element arr[i] arrives, it resolves the Next Greater
 * Element for every smaller element waiting on top of the stack.
 *
 * Time Complexity : O(n) amortized (each index pushed once, popped once)
 * Space Complexity: O(n) auxiliary space for the index stack
 */
int *find_next_greater_elements(const int *arr, int n) {
    if (n <= 0 || arr == NULL) {
        return NULL;
    }

    int *nge = (int *)malloc((size_t)n * sizeof(int));
    int *stack = (int *)malloc((size_t)n * sizeof(int));
    if (nge == NULL || stack == NULL) {
        free(nge);
        free(stack);
        fprintf(stderr, "Memory allocation failed.\n");
        return NULL;
    }

    int top = -1;
    int push_count = 0;
    int pop_count = 0;

    for (int i = 0; i < n; i++) {
        /* Pop all waiting indices whose value is strictly smaller than arr[i] */
        while (top >= 0 && arr[stack[top]] < arr[i]) {
            int resolved_idx = stack[top--];
            nge[resolved_idx] = arr[i];
            pop_count++;
        }

        /* Push current index; monotonic decreasing invariant is preserved */
        stack[++top] = i;
        push_count++;
    }

    /* Any index still left on the stack has no greater element to its right */
    while (top >= 0) {
        int leftover_idx = stack[top--];
        nge[leftover_idx] = -1;
        pop_count++;
    }

    printf("  [Ops Summary] n=%d -> pushes=%d, pops=%d (total=%d <= 2n)\n",
           n, push_count, pop_count, push_count + pop_count);

    free(stack);
    return nge;
}

static void run_case(const char *label, const int *arr, int n) {
    printf("=== %s ===\n", label);
    printf("  Input : [");
    for (int i = 0; i < n; i++) {
        printf("%d%s", arr[i], (i + 1 < n) ? ", " : "");
    }
    printf("]\n");

    int *nge = find_next_greater_elements(arr, n);
    if (nge == NULL) {
        return;
    }

    printf("  NGE   : [");
    for (int i = 0; i < n; i++) {
        printf("%d%s", nge[i], (i + 1 < n) ? ", " : "");
    }
    printf("]\n\n");

    free(nge);
}

int main(void) {
    int sample1[] = {4, 5, 2, 10, 8};
    run_case("Classic Example", sample1, (int)(sizeof(sample1) / sizeof(sample1[0])));

    int sample2[] = {13, 7, 6, 12};
    run_case("Delayed Resolution", sample2, (int)(sizeof(sample2) / sizeof(sample2[0])));

    int sample3[] = {9, 7, 5, 3, 1};
    run_case("Strictly Decreasing (All -1)", sample3, (int)(sizeof(sample3) / sizeof(sample3[0])));

    int sample4[] = {5, 5, 10, 10};
    run_case("Duplicate Values (Strict > Check)", sample4, (int)(sizeof(sample4) / sizeof(sample4[0])));

    int sample5[] = {42};
    run_case("Single Element", sample5, (int)(sizeof(sample5) / sizeof(sample5[0])));

    return 0;
}
