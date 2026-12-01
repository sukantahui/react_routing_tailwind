#include <stdio.h>

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT COMP_009: 3-SAT BITMASKING EVALUATOR\n");
    printf("============================================================\n");
    int n = 8;
    int assignments = 1 << n;
    printf("Variables N = %d -> Truth Assignments = %d (2^N)\n", n, assignments);
    printf("Cook's Theorem (1971): 3-SAT is fundamentally NP-Complete.\n");
    return 0;
}