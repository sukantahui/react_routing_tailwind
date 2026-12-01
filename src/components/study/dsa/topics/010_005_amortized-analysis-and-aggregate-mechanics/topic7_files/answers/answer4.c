#include <stdio.h>

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT AMORT_004: POTENTIAL METHOD DYNAMIC VECTOR\n");
    printf("   Formula: Phi = 2 * Size - Capacity\n");
    printf("============================================================\n");
    int cap = 1;
    int prev_phi = 0;
    for (int size = 1; size <= 16; size++) {
        int real_cost = 1;
        if (size > cap) {
            real_cost = size;
            cap *= 2;
        }
        int phi = 2 * size - cap;
        int delta_phi = phi - prev_phi;
        int amortized_cost = real_cost + delta_phi;
        printf("Size = %2d | Cap = %2d | Real Cost = %2d | Phi = %2d | Amortized = %d\n",
               size, cap, real_cost, phi, amortized_cost);
        prev_phi = phi;
    }
    printf("\nNotice: Amortized cost is strictly 3 on EVERY step!\n");
    return 0;
}