#include <stdio.h>
#include <string.h>

/*
 * Topic 3 Demo: Real C Code Traps in Complexity Analysis
 */

/* TRAP 1: Distinct arrays require DISTINCT variables -> O(N + M), NOT O(N)! */
void printTwoArrays(const int A[], int n, const int B[], int m) {
    for (int i = 0; i < n; i++) printf("%d ", A[i]);
    for (int j = 0; j < m; j++) printf("%d ", B[j]);
    printf("\n");
}

/* TRAP 2: Inner while advances monotonically across outer loop -> O(N), NOT O(N^2)! */
int maxWindowSum(const int arr[], int n, int targetSum) {
    int l = 0, curr = 0, bestLen = 0;
    for (int r = 0; r < n; r++) {
        curr += arr[r];
        while (curr > targetSum && l <= r) { /* `l` only increments <= N times total! */
            curr -= arr[l++];
        }
        int len = r - l + 1;
        if (len > bestLen) bestLen = len;
    }
    return bestLen;
}

/* TRAP 3: strlen() inside loop condition turns O(L) into O(L^2)! */
long countVowelsSlowBug(const char *s) {
    long count = 0;
    /* Calling strlen(s) on every iteration scans until '\0' each time! */
    for (size_t i = 0; i < strlen(s); i++) {
        char c = s[i];
        if (c=='a' || c=='e' || c=='i' || c=='o' || c=='u') count++;
    }
    return count; /* Hidden O(L^2) if compiler doesn't hoist strlen! */
}

int main(void) {
    int A[] = {1, 2, 3}, B[] = {4, 5, 6, 7, 8};
    printTwoArrays(A, 3, B, 5);

    int w[] = {2, 1, 5, 1, 3, 2};
    printf("Two-pointer O(N) max sub-window <= 7 has length: %d\n", maxWindowSum(w, 6, 7));

    printf("Vowels counted: %ld (Remember to cache `size_t len = strlen(s);`!)\n",
           countVowelsSlowBug("algorithmiccomplexity"));
    return 0;
}
