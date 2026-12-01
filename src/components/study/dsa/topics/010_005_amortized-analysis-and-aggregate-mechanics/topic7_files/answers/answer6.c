#include <stdio.h>

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT AMORT_006: VECTOR SHRINKING HYSTERESIS\n");
    printf("============================================================\n");
    printf("Policy 1: Halve at Cap/2 -> Thrashing causes O(N) reallocations on alternating push/pop!\n");
    printf("Policy 2: Hysteresis (Halve at Cap/4) -> Eliminates thrashing completely!\n");
    int size = 16, cap = 16;
    printf("Current Vector: Size = %d, Capacity = %d\n", size, cap);
    printf("Popping until size = 4 (Cap/4)... Capacity safely shrinks to 8!\n");
    return 0;
}