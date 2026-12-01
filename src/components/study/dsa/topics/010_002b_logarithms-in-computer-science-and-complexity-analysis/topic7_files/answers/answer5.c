#include <stdio.h>
#include <math.h>

void profile_tree_height(int h) {
    long long capacity = (1LL << (h + 1)) - 1;
    int calculated_h = (int)ceil(log2(capacity + 1)) - 1;
    printf("Height h = %-2d | Max Capacity N = %-12lld | Inverted h = %-2d\n",
           h, capacity, calculated_h);
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT LOG_005: PERFECT BINARY TREE HEIGHT & CAPACITY\n");
    printf("============================================================\n");
    for (int h = 1; h <= 15; h++) profile_tree_height(h);
    return 0;
}