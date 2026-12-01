#include <stdio.h>

void measure_stack_depth(int depth, void *parent_addr) {
    int local_var = depth;
    long long delta = (parent_addr == NULL) ? 0 : (char *)parent_addr - (char *)&local_var;
    printf("Depth %2d | Frame Address: %p | Delta: %4lld bytes\n", depth, (void *)&local_var, delta);
    if (depth < 5) {
        measure_stack_depth(depth + 1, (void *)&local_var);
    }
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT SPACE_001: RECURSION STACK FRAME METER\n");
    printf("============================================================\n");
    measure_stack_depth(1, NULL);
    printf("Notice: Stack frames occupy ~32-64 bytes each, scaling as O(N)!\n");
    return 0;
}