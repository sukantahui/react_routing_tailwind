#include <stdio.h>

int linear_search_step_counter(const int *arr, int n, int key, int *out_steps) {
    *out_steps = 0;
    for (int i = 0; i < n; i++) {
        (*out_steps)++;
        if (arr[i] == key) {
            return i; // Early exit break!
        }
    }
    return -1; // Not found
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT LOOP_007: EARLY-EXIT BREAK CONDITION DIAGNOSTICS\n");
    printf("============================================================\n");
    
    int n = 1000;
    int arr[1000];
    for (int i = 0; i < n; i++) arr[i] = i * 2;
    
    int steps;
    linear_search_step_counter(arr, n, arr[0], &steps);
    printf("Best Case  (Key at Index 0)   : Steps = %-4d | Omega(1)\n", steps);
    
    linear_search_step_counter(arr, n, arr[n / 2], &steps);
    printf("Average Case (Key at Index N/2) : Steps = %-4d | Theta(N/2)\n", steps);
    
    linear_search_step_counter(arr, n, 999999, &steps);
    printf("Worst Case (Key Missing)      : Steps = %-4d | O(N)\n", steps);
    
    return 0;
}