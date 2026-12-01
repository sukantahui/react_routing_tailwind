#include <stdio.h>

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT SPACE_010: DYNAMIC VECTOR EXPANSION SLACK\n");
    printf("============================================================\n");
    int cap = 1;
    for (int size = 1; size <= 65; size++) {
        if (size > cap) cap *= 2;
        if (size == 1 || size == 2 || size == 4 || size == 8 || size == 16 || size == 33 || size == 65) {
            printf("Size = %2d | Capacity = %2d | Slack Waste = %2d slots (%.1f%%)\n",
                   size, cap, cap - size, (double)(cap - size) / cap * 100.0);
        }
    }
    return 0;
}