#include <stdio.h>

void profile_amortized_two_pointer(int n) {
    int outer_steps = 0;
    int inner_steps = 0;
    
    int right = 0;
    for (int left = 0; left < n; left++) {
        outer_steps++;
        while (right < n && (right - left) < 5) {
            inner_steps++;
            right++;
        }
    }
    
    printf("N = %-4d | Outer Steps = %-4d | Inner Steps Total = %-4d | Total = %-4d\n",
           n, outer_steps, inner_steps, outer_steps + inner_steps);
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT LOOP_010: AMORTIZED TWO-POINTER LINEAR SCAN\n");
    printf("============================================================\n");
    
    int tests[] = {20, 50, 100, 200, 500};
    int count = sizeof(tests) / sizeof(tests[0]);
    
    for (int t = 0; t < count; t++) {
        profile_amortized_two_pointer(tests[t]);
    }
    
    printf("\nConclusion: Inner while loop never resets -> Total steps = O(N)!\n");
    return 0;
}