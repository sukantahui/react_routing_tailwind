#include <stdio.h>
#include <stdlib.h>

void reverse_in_place(int *arr, int n) {
    int left = 0, right = n - 1;
    while (left < right) {
        int temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        left++;
        right--;
    }
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT SPACE_002: IN-PLACE VS AUXILIARY BUFFER\n");
    printf("============================================================\n");
    int n = 100000;
    size_t in_place_aux = sizeof(int) * 3; // left, right, temp
    size_t out_of_place_aux = (size_t)n * sizeof(int);
    printf("Input Array Size N = %d (%zu KB)\n", n, (n * sizeof(int)) / 1024);
    printf("Out-of-Place Auxiliary Buffer: %zu bytes (%zu KB) -> O(N)\n", out_of_place_aux, out_of_place_aux / 1024);
    printf("In-Place Auxiliary Memory    : %zu bytes -> O(1)\n", in_place_aux);
    return 0;
}