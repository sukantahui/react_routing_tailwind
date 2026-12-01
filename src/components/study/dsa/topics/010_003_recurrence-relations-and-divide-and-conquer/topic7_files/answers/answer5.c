#include <stdio.h>

long long fib_counter(int n, long long *calls) {
    (*calls)++;
    if (n <= 1) return n;
    return fib_counter(n - 1, calls) + fib_counter(n - 2, calls);
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT REC_005: NAIVE FIBONACCI CALL EXPLOSION\n");
    printf("   Recurrence: T(n) = T(n-1) + T(n-2) + 1 -> O(2^n)\n");
    printf("============================================================\n");
    for (int n = 5; n <= 30; n += 5) {
        long long calls = 0;
        long long val = fib_counter(n, &calls);
        printf("n = %-2d | Fib(n) = %-10lld | Recursive Calls = %-10lld\n",
               n, val, calls);
    }
    return 0;
}