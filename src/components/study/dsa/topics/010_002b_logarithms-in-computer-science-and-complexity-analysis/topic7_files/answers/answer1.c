#include <stdio.h>
#include <math.h>

void profile_halving(long long n) {
    long long current = n;
    int steps = 0;
    while (current > 1) {
        steps++;
        current /= 2;
    }
    printf("N = %-10lld | Steps = %-3d | floor(log2(N)) = %-3.0f\n",
           n, steps, floor(log2(n)));
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT LOG_001: BINARY HALVING DEPTH COUNTER\n");
    printf("============================================================\n");
    long long tests[] = {16, 64, 1024, 65536, 1000000, 1073741824};
    int count = sizeof(tests) / sizeof(tests[0]);
    for (int i = 0; i < count; i++) profile_halving(tests[i]);
    return 0;
}