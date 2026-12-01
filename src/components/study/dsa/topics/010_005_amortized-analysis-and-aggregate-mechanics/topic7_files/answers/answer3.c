#include <stdio.h>

void profile_binary_counter(int n) {
    long long total_flips = 0;
    for (int i = 1; i <= n; i++) {
        int temp = i;
        while (temp % 2 == 0) {
            total_flips++;
            temp /= 2;
        }
        total_flips++; // the 0 that turned to 1
    }
    printf("N = %-6d | Total Bit Flips = %-7lld | Average Flips/Inc = %.3f (< 2.0)\n",
           n, total_flips, (double)total_flips / n);
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT AMORT_003: BINARY COUNTER BIT-FLIP ANALYZER\n");
    printf("============================================================\n");
    int sizes[] = {16, 64, 256, 1024, 4096, 16384};
    int count = sizeof(sizes) / sizeof(sizes[0]);
    for (int i = 0; i < count; i++) profile_binary_counter(sizes[i]);
    return 0;
}