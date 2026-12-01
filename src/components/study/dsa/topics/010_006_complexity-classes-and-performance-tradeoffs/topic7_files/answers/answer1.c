#include <stdio.h>
#include <stdbool.h>

bool verify_subset_sum(const int *subset, int k, int target_sum) {
    int sum = 0;
    for (int i = 0; i < k; i++) sum += subset[i];
    return sum == target_sum;
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT COMP_001: P VS NP CERTIFICATE VERIFIER\n");
    printf("============================================================\n");
    int certificate[] = {12, -7, -3, -2};
    int k = 4;
    bool valid = verify_subset_sum(certificate, k, 0);
    printf("Certificate: [12, -7, -3, -2]\n");
    printf("Verification in O(K) = %d operations: %s\n", k, valid ? "VALID" : "INVALID");
    return 0;
}