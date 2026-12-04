#include <stdio.h>

/*
 * Topic 0 Demo: Exact Line-by-Line Frequency Count Verification
 * Computes sum of array[0..n-1] and instruments each line's exact count!
 * Notice:
 *   Line A (sum = 0)             -> runs 1 time
 *   Line B (loop condition i<n)  -> runs (n + 1) times! (extra failing check at i == n)
 *   Line C (sum += arr[i])       -> runs n times
 *   Line D (return sum)          -> runs 1 time
 */

int arraySumInstrumented(const int arr[], int n,
                         int *cInit, int *cCond, int *cBody, int *cRet) {
    int sum = 0; (*cInit)++;
    int i = 0;
    while (1) {
        (*cCond)++;
        if (!(i < n)) break;
        sum += arr[i]; (*cBody)++;
        i++;
    }
    (*cRet)++;
    return sum;
}

int main(void) {
    int arr[] = {10, 20, 30, 40, 50};
    int n = 5;
    int c1 = 0, c2 = 0, c3 = 0, c4 = 0;

    int ans = arraySumInstrumented(arr, n, &c1, &c2, &c3, &c4);

    printf("=== LINE-BY-LINE FREQUENCY VERIFICATION (n = %d) ===\n", n);
    printf("Line 1 (int sum = 0):    %d time   [Formula: 1]\n", c1);
    printf("Line 2 (check i < n):    %d times  [Formula: n + 1 = %d]\n", c2, n + 1);
    printf("Line 3 (sum += arr[i]):  %d times  [Formula: n = %d]\n", c3, n);
    printf("Line 4 (return sum):     %d time   [Formula: 1]\n", c4);
    printf("Total T(n) = 1 + (n+1) + n + 1 = 2n + 3 = %d ops -> Theta(n)! (sum=%d)\n",
           c1 + c2 + c3 + c4, ans);
    return 0;
}
