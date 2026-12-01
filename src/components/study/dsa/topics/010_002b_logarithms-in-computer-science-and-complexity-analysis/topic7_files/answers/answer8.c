#include <stdio.h>

int heap_bubble_up_steps(int n) {
    int idx = n - 1;
    int steps = 0;
    while (idx > 0) {
        steps++;
        idx = (idx - 1) / 2;
    }
    return steps;
}

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT LOG_008: HEAP TREE DEPTH & BUBBLE-UP STEPS\n");
    printf("============================================================\n");
    int sizes[] = {7, 15, 31, 63, 127, 255, 511, 1023, 65535};
    int count = sizeof(sizes) / sizeof(sizes[0]);
    for (int i = 0; i < count; i++) {
        int n = sizes[i];
        printf("Heap Nodes N = %-6d | Worst-Case Bubble-Up Steps = %-2d\n",
               n, heap_bubble_up_steps(n));
    }
    return 0;
}