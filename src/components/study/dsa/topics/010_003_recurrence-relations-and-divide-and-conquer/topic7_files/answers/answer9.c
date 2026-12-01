#include <stdio.h>
#include <math.h>

long long akra_bazzi_sim(int n) {
    if (n <= 2) return 1;
    return n + akra_bazzi_sim(n / 3) + akra_bazzi_sim(2 * n / 3);
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT REC_009: AKRA-BAZZI UNEQUAL SPLIT SIMULATOR\n");
    printf("   Recurrence: T(n) = T(n/3) + T(2n/3) + n -> Theta(n log n)\n");
    printf("============================================================\n");
    int sizes[] = {27, 81, 243, 729, 2187};
    int count = sizeof(sizes) / sizeof(sizes[0]);
    for (int i = 0; i < count; i++) {
        int n = sizes[i];
        long long steps = akra_bazzi_sim(n);
        double theoretical = n * log(n);
        printf("n = %-4d | Steps = %-7lld | n*ln(n) = %-7.0f | Ratio = %.2f\n",
               n, steps, theoretical, (double)steps / theoretical);
    }
    return 0;
}