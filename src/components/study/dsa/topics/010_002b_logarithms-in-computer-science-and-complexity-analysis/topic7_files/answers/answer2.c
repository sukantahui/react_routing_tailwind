#include <stdio.h>
#include <math.h>

void compare_bases(double n) {
    double l2 = log2(n);
    double l10 = log10(n);
    double ln_val = log(n);
    printf("N = %-9.0f | log2 = %-6.2f | log10 = %-5.2f | ln = %-6.2f | Ratio(log2/log10) = %.4f\n",
           n, l2, l10, ln_val, l2 / l10);
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT LOG_002: CHANGE-OF-BASE THEOREM COMPARATOR\n");
    printf("============================================================\n");
    double tests[] = {10.0, 100.0, 1000.0, 10000.0, 100000.0, 1000000.0};
    int count = sizeof(tests) / sizeof(tests[0]);
    for (int i = 0; i < count; i++) compare_bases(tests[i]);
    return 0;
}