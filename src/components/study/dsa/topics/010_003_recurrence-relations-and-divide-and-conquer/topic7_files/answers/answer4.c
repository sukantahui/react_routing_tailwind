#include <stdio.h>

int trace_binary_search(int n, int call_depth) {
    printf("  Depth %2d: Subproblem size n = %-6d\n", call_depth, n);
    if (n <= 1) return 1;
    return 1 + trace_binary_search(n / 2, call_depth + 1);
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT REC_004: BINARY SEARCH RECURRENCE TRACER\n");
    printf("   Recurrence: T(n) = T(n/2) + O(1) -> Theta(log n)\n");
    printf("============================================================\n");
    int n = 1024;
    printf("Tracing for n = %d:\n", n);
    int calls = trace_binary_search(n, 1);
    printf("Total Calls Executed: %d\n", calls);
    return 0;
}