#include <stdio.h>
#include <math.h>

long long karatsuba_sim(int n) {
    if (n <= 1) return 1;
    return n + 3 * karatsuba_sim(n / 2);
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT REC_006: KARATSUBA MULTIPLICATION RECURRENCE\n");
    printf("   Recurrence: T(n) = 3T(n/2) + O(n) -> Theta(n^1.585)\n");
    printf("============================================================\n");
    int sizes[] = {8, 16, 32, 64, 128, 256, 512, 1024};
    int count = sizeof(sizes) / sizeof(sizes[0]);
    for (int i = 0; i < count; i++) {
        int n = sizes[i];
        long long steps = karatsuba_sim(n);
        long long schoolbook = (long long)n * n;
        printf("Digits = %-4d | Karatsuba = %-8lld | Schoolbook(n^2) = %-10lld | Speedup = %.1fx\n",
               n, steps, schoolbook, (double)schoolbook / steps);
    }
    return 0;
}