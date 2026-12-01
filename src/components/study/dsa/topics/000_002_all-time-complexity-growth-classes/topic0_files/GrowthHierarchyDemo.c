#include <stdio.h>
#include <math.h>

/*
 * Topic 0 Demo: Operation Growth Table Across All Complexity Tiers
 * Rule of Thumb: A modern C program executes ~10^8 primitive ops per 1 second.
 */

int main(void) {
    int ns[] = {10, 20, 50, 100, 1000, 100000};
    int k = 6;

    printf("%-8s | %-6s | %-8s | %-10s | %-12s | %-14s | %-14s\n",
           "N", "O(1)", "O(logN)", "O(sqrt N)", "O(N)", "O(N log N)", "O(N^2)");
    printf("---------+--------+----------+------------+--------------+----------------+----------------\n");

    for (int i = 0; i < k; i++) {
        double n = ns[i];
        printf("%-8.0f | %-6d | %-8.1f | %-10.1f | %-12.0f | %-14.0f | %-14.0f\n",
               n, 1, log2(n), sqrt(n), n, n * log2(n), n * n);
    }

    printf("\nNotice how 2^N explodes: 2^10 = 1,024; 2^20 = 1,048,576; 2^30 = 1,073,741,824 (~10 sec)!\n");
    printf("And N! explodes even faster: 10! = 3,628,800; 13! = 6,227,020,800 (~62 sec); 20! = 2.4e18 (~770 yrs)!\n");
    return 0;
}
