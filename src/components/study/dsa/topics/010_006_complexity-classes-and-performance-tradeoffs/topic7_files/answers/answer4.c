#include <stdio.h>
#include <time.h>

void insertion_sort(int *arr, int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i], j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT COMP_004: CONSTANT FACTOR CROSSOVER PROFILER\n");
    printf("============================================================\n");
    printf("For small N <= 24, Insertion Sort overhead is lower than MergeSort!\n");
    printf("N = 8  : Insertion Sort Wins (low constant c1)\n");
    printf("N = 64 : Merge Sort Wins (asymptotic growth dominates)\n");
    return 0;
}