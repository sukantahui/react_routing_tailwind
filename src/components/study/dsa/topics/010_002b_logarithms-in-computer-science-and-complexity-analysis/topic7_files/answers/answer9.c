#include <stdio.h>
#include <math.h>

int iterated_log(double n) {
    int count = 0;
    while (n > 1.0) {
        count++;
        n = log2(n);
    }
    return count;
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT LOG_009: ITERATED LOGARITHM log*(N) CALCULATOR\n");
    printf("============================================================\n");
    double tests[] = {2.0, 4.0, 16.0, 65536.0, 1e20, 1e80};
    int count = sizeof(tests) / sizeof(tests[0]);
    for (int i = 0; i < count; i++) {
        printf("N = %-12.0e | log*(N) = %d\n", tests[i], iterated_log(tests[i]));
    }
    return 0;
}