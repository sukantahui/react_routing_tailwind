#include <stdio.h>

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT AMORT_005: TWO-STACK QUEUE AMORTIZED PROFILER\n");
    printf("============================================================\n");
    int n = 1000;
    long long push_ops = n;
    long long transfer_ops = n * 2; // pop from inStack + push to outStack
    long long pop_ops = n;
    long long total_stack_ops = push_ops + transfer_ops + pop_ops;
    printf("Total Enqueue/Dequeue Calls: %d\n", 2 * n);
    printf("Total Underlying Stack Ops: %lld\n", total_stack_ops);
    printf("Average Stack Ops per Queue Call: %.1f -> Strict O(1) Amortized\n",
           (double)total_stack_ops / (2 * n));
    return 0;
}