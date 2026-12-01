#include <stdio.h>
#include <stdint.h>
#include <math.h>

void profile_bit_length(uint64_t n) {
    int shift_bits = 0;
    uint64_t temp = n;
    while (temp > 0) {
        shift_bits++;
        temp >>= 1;
    }
    int log_bits = (n > 0) ? (int)floor(log2(n)) + 1 : 0;
    printf("N = %-10llu | Shift Count = %-2d | floor(log2 N)+1 = %-2d | Match = %s\n",
           (unsigned long long)n, shift_bits, log_bits, (shift_bits == log_bits ? "YES" : "NO"));
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT LOG_003: INTEGER BIT WIDTH CALCULATOR\n");
    printf("============================================================\n");
    uint64_t tests[] = {1, 7, 8, 255, 256, 1023, 65535, 1000000, 4294967295ULL};
    int count = sizeof(tests) / sizeof(tests[0]);
    for (int i = 0; i < count; i++) profile_bit_length(tests[i]);
    return 0;
}