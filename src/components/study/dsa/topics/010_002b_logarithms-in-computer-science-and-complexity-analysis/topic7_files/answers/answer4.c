#include <stdio.h>

int binary_search_counter(const int *arr, int n, int key, int *out_steps) {
    int low = 0, high = n - 1;
    *out_steps = 0;
    while (low <= high) {
        (*out_steps)++;
        int mid = low + (high - low) / 2;
        if (arr[mid] == key) return mid;
        if (arr[mid] < key) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT LOG_004: BINARY SEARCH COMPARISON STEP COUNTER\n");
    printf("============================================================\n");
    int sizes[] = {100, 1000, 10000, 100000, 1000000};
    int count = sizeof(sizes) / sizeof(sizes[0]);
    for (int i = 0; i < count; i++) {
        int n = sizes[i];
        int steps = 0;
        int low = 0, high = n - 1;
        while (low <= high) {
            steps++;
            int mid = low + (high - low) / 2;
            low = mid + 1; // force worst case path
        }
        printf("Array Size N = %-7d | Max Binary Search Steps = %-2d\n", n, steps);
    }
    return 0;
}