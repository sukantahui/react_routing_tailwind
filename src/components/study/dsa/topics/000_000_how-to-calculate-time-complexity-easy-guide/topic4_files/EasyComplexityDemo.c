#include <stdio.h>

// Run & inspect exact step counts for O(1), O(log n), O(n), O(sqrt(n)), and O(n^2)
int main(void) {
    int n = 16;

    // 1. O(1) - Constant steps
    int cOps = 1;

    // 2. O(log n) - Halving loop
    int logOps = 0;
    for (int i = n; i >= 1; i /= 2) logOps++;

    // 3. O(sqrt(n)) - Square root check
    int sqrtOps = 0;
    for (int i = 1; i * i <= n; i++) sqrtOps++;

    // 4. O(n) - Single linear loop
    int linOps = 0;
    for (int i = 0; i < n; i++) linOps++;

    // 5. O(n^2) - Triangle nested loop
    int triOps = 0;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j <= i; j++) triOps++;
    }

    printf("Input n = %d\n", n);
    printf("O(1)      steps = %d\n", cOps);
    printf("O(log n)  steps = %d\n", logOps);
    printf("O(sqrt n) steps = %d\n", sqrtOps);
    printf("O(n)      steps = %d\n", linOps);
    printf("O(n^2)    steps = %d\n", triOps);
    return 0;
}
