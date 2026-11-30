#include <stdio.h>
#include <stdlib.h>

typedef struct {
    long long swaps;
    long long comparisons;
} BuildMetrics;

static void swap_int(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

/*
 * Bottom-up sift-down (heapify-down) for a 0-based Max-Heap.
 * Restores the max-heap invariant for subtree rooted at index `i`.
 */
static void sift_down(int *arr, int n, int i, BuildMetrics *metrics) {
    while (1) {
        int left = 2 * i + 1;
        int right = 2 * i + 2;
        int largest = i;

        if (left < n) {
            metrics->comparisons++;
            if (arr[left] > arr[largest]) {
                largest = left;
            }
        }

        if (right < n) {
            metrics->comparisons++;
            if (arr[right] > arr[largest]) {
                largest = right;
            }
        }

        if (largest == i) {
            break;
        }

        swap_int(&arr[i], &arr[largest]);
        metrics->swaps++;
        i = largest;
    }
}

/*
 * Floyd's Bottom-Up O(n) Build-Heap:
 * Leaves reside at indices [n/2 .. n-1] and already satisfy the heap property
 * (height = 0). We sift down only internal nodes from (n/2 - 1) down to 0.
 */
static void build_heap_bottom_up(int *arr, int n, BuildMetrics *metrics) {
    int i;
    metrics->swaps = 0;
    metrics->comparisons = 0;

    if (arr == NULL || n <= 1) {
        return;
    }

    for (i = (n / 2) - 1; i >= 0; i--) {
        sift_down(arr, n, i, metrics);
    }
}

/*
 * Naive Top-Down O(n log n) Build-Heap via repeated sift-up insertions:
 * Included as a baseline benchmark against Floyd's O(n) algorithm.
 */
static void build_heap_top_down(int *arr, int n, BuildMetrics *metrics) {
    int k;
    metrics->swaps = 0;
    metrics->comparisons = 0;

    if (arr == NULL || n <= 1) {
        return;
    }

    for (k = 1; k < n; k++) {
        int curr = k;
        while (curr > 0) {
            int parent = (curr - 1) / 2;
            metrics->comparisons++;
            if (arr[curr] > arr[parent]) {
                swap_int(&arr[curr], &arr[parent]);
                metrics->swaps++;
                curr = parent;
            } else {
                break;
            }
        }
    }
}

static int verify_max_heap(const int *arr, int n) {
    int i;
    for (i = 0; i <= (n / 2) - 1; i++) {
        int left = 2 * i + 1;
        int right = 2 * i + 2;
        if (left < n && arr[i] < arr[left]) {
            return 0;
        }
        if (right < n && arr[i] < arr[right]) {
            return 0;
        }
    }
    return 1;
}

static void print_array(const char *label, const int *arr, int n) {
    int i;
    printf("%s [", label);
    for (i = 0; i < n; i++) {
        printf("%d%s", arr[i], (i + 1 < n) ? ", " : "");
    }
    printf("]\n");
}

int main(void) {
    int sample_n = 15;
    int *sample_bu = NULL;
    int *sample_td = NULL;
    int sizes[] = {15, 31, 63, 255, 1023, 4095, 16383};
    int num_sizes = (int)(sizeof(sizes) / sizeof(sizes[0]));
    int s_idx;
    int i;
    BuildMetrics bu_metrics;
    BuildMetrics td_metrics;

    printf("=== Floyd's Bottom-Up O(n) Build-Heap Demo ===\n");
    printf("Worst-case input: strictly ascending array [1, 2, ..., N]\n\n");

    sample_bu = (int *)malloc((size_t)sample_n * sizeof(*sample_bu));
    sample_td = (int *)malloc((size_t)sample_n * sizeof(*sample_td));
    if (sample_bu == NULL || sample_td == NULL) {
        fprintf(stderr, "Memory allocation failed.\n");
        free(sample_bu);
        free(sample_td);
        return 1;
    }

    for (i = 0; i < sample_n; i++) {
        sample_bu[i] = i + 1;
        sample_td[i] = i + 1;
    }

    print_array("Initial unsorted (N=15):", sample_bu, sample_n);
    build_heap_bottom_up(sample_bu, sample_n, &bu_metrics);
    build_heap_top_down(sample_td, sample_n, &td_metrics);

    print_array("Bottom-Up Max-Heap:     ", sample_bu, sample_n);
    printf("Valid Max-Heap? %s\n", verify_max_heap(sample_bu, sample_n) ? "YES" : "NO");
    printf("N=15 Bottom-Up -> Swaps: %lld, Comparisons: %lld (Leaves skipped: %d)\n",
           bu_metrics.swaps, bu_metrics.comparisons, sample_n - (sample_n / 2));
    printf("N=15 Top-Down  -> Swaps: %lld, Comparisons: %lld\n\n",
           td_metrics.swaps, td_metrics.comparisons);

    free(sample_bu);
    sample_bu = NULL;
    free(sample_td);
    sample_td = NULL;

    printf("%-8s | %-12s | %-11s | %-13s | %-12s | %-11s\n",
           "N", "BU Swaps", "BU Swaps/N", "BU Comps/N", "TD Swaps", "TD Swaps/N");
    printf("---------+--------------+-------------+---------------+--------------+------------\n");

    for (s_idx = 0; s_idx < num_sizes; s_idx++) {
        int n = sizes[s_idx];
        int *arr_bu = (int *)malloc((size_t)n * sizeof(*arr_bu));
        int *arr_td = (int *)malloc((size_t)n * sizeof(*arr_td));

        if (arr_bu == NULL || arr_td == NULL) {
            fprintf(stderr, "Memory allocation failed for N=%d.\n", n);
            free(arr_bu);
            free(arr_td);
            return 1;
        }

        for (i = 0; i < n; i++) {
            arr_bu[i] = i + 1;
            arr_td[i] = i + 1;
        }

        build_heap_bottom_up(arr_bu, n, &bu_metrics);
        build_heap_top_down(arr_td, n, &td_metrics);

        if (!verify_max_heap(arr_bu, n) || !verify_max_heap(arr_td, n)) {
            fprintf(stderr, "Heap invariant verification failed for N=%d!\n", n);
            free(arr_bu);
            free(arr_td);
            return 1;
        }

        printf("%-8d | %-12lld | %-11.4f | %-13.4f | %-12lld | %-11.4f\n",
               n,
               bu_metrics.swaps,
               (double)bu_metrics.swaps / (double)n,
               (double)bu_metrics.comparisons / (double)n,
               td_metrics.swaps,
               (double)td_metrics.swaps / (double)n);

        free(arr_bu);
        arr_bu = NULL;
        free(arr_td);
        arr_td = NULL;
    }

    printf("\nNotice: Bottom-Up Swaps/N stays <= 1.0 (and Comps/N <= 2.0) -> O(N)!\n");
    printf("        Top-Down Swaps/N grows linearly with log2(N)       -> O(N log N)!\n");
    return 0;
}
