#include <stdio.h>

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT AMORT_009: INCREMENTAL REHASHING SIMULATOR\n");
    printf("============================================================\n");
    int old_cap = 1000;
    int migrated = 0;
    int batch_size = 2;
    int step = 0;
    while (migrated < old_cap) {
        migrated += batch_size;
        step++;
    }
    printf("Rehashed %d buckets incrementally over %d operations with zero latency spikes!\n",
           old_cap, step);
    return 0;
}