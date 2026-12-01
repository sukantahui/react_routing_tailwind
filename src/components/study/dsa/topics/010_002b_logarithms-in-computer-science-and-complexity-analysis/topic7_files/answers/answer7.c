#include <stdio.h>
#include <math.h>

void profile_double_log(double n) {
    double current = n;
    int steps = 0;
    while (current > 2.0) {
        steps++;
        current = sqrt(current);
    }
    printf("N = %-15.0f | Steps = %-2d | log2(log2(N)) = %-5.2f\n",
           n, steps, log2(log2(n)));
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT LOG_007: DOUBLE LOGARITHMIC STEP SIMULATION\n");
    printf("============================================================\n");
    double tests[] = {16.0, 256.0, 65536.0, 4294967296.0, 1.8446744073709552e+19};
    int count = sizeof(tests) / sizeof(tests[0]);
    for (int i = 0; i < count; i++) profile_double_log(tests[i]);
    return 0;
}