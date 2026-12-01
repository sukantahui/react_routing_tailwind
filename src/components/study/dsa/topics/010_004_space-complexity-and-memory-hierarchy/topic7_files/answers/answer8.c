#include <stdio.h>
#include <math.h>

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT SPACE_008: SORTING AUXILIARY MEMORY AUDIT\n");
    printf("============================================================\n");
    int sizes[] = {1000, 10000, 100000, 1000000};
    int count = sizeof(sizes) / sizeof(sizes[0]);
    for (int i = 0; i < count; i++) {
        int n = sizes[i];
        size_t merge_aux = (size_t)n * sizeof(int);
        size_t quick_aux = (size_t)ceil(log2(n)) * 64; // stack frames
        printf("N = %-7d | MergeSort Aux: %8zu KB | QuickSort Aux: %4zu bytes\n",
               n, merge_aux / 1024, quick_aux);
    }
    return 0;
}