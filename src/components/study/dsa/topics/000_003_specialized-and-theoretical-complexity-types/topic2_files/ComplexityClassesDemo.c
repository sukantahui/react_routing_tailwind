#include <stdio.h>

/*
 * Topic 2 Demo: P vs NP Verification Intuition & Pseudo-Polynomial 0/1 Knapsack
 */

/* O(N) Polynomial Verifier for Subset Sum (Proof that Subset Sum is in NP!) */
int verifySubsetSumCertificate(const int set[], int n, const int chosen[], int target) {
    int sum = 0;
    for (int i = 0; i < n; i++) {
        if (chosen[i]) sum += set[i];
    }
    return sum == target; /* Verified in O(N) even though finding took O(2^N)! */
}

/* Pseudo-Polynomial 0/1 Knapsack DP: O(n * W) */
int knapsackDP(const int wt[], const int val[], int n, int W) {
    int dp[101] = {0};
    for (int i = 0; i < n; i++) {
        for (int w = W; w >= wt[i]; w--) {
            int cand = dp[w - wt[i]] + val[i];
            if (cand > dp[w]) dp[w] = cand;
        }
    }
    return dp[W]; /* Looks polynomial in W, yet W = 2^bits(W) -> Pseudo-Polynomial! */
}

int main(void) {
    int nums[] = {3, 34, 4, 12, 5, 2};
    int cert[] = {0, 0, 1, 0, 1, 0}; /* Subset {4, 5} summing to 9 */
    printf("Subset Sum verifier (in P = O(N)): %s\n",
           verifySubsetSumCertificate(nums, 6, cert, 9) ? "VALID CERTIFICATE" : "INVALID");

    int wt[] = {2, 3, 4}, val[] = {4, 5, 6};
    printf("0/1 Knapsack Pseudo-Poly DP O(n*W) (W=5): max value = %d\n",
           knapsackDP(wt, val, 3, 5));
    return 0;
}
