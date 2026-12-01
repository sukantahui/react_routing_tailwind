#include <stdio.h>
#include <stdbool.h>

bool is_prime_sqrt_step_counter(int n, int *out_steps) {
    *out_steps = 0;
    if (n <= 1) return false;
    for (int i = 2; (long long)i * i <= n; i++) {
        (*out_steps)++;
        if (n % i == 0) return false;
    }
    return true;
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT LOOP_005: SQUARE ROOT PRIMALITY STEP COUNTER\n");
    printf("============================================================\n");
    
    int test_primes[] = {29, 997, 10007, 100003, 1000003};
    int count = sizeof(test_primes) / sizeof(test_primes[0]);
    
    for (int t = 0; t < count; t++) {
        int n = test_primes[t];
        int steps = 0;
        bool res = is_prime_sqrt_step_counter(n, &steps);
        printf("N = %-8d | Prime = %s | Steps Run = %-5d | Max Naive = %-8d\n",
               n, res ? "YES" : "NO", steps, n - 2);
    }
    
    printf("\nConclusion: Steps <= sqrt(N), slashing millions of operations!\n");
    return 0;
}