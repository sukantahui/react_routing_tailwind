#include <stdio.h>

void *base_stack = NULL;

void check_canary(int depth) {
    int local = 0;
    long long used = (char *)base_stack - (char *)&local;
    if (depth % 1000 == 0) {
        printf("Depth %5d | Stack Consumed: %6lld KB\n", depth, used / 1024);
    }
    if (depth < 5000) check_canary(depth + 1);
}

int main(void) {
    int main_local = 0;
    base_stack = (void *)&main_local;
    printf("============================================================\n");
    printf("   PROJECT SPACE_005: STACK HIGH-WATER MARK CANARY\n");
    printf("============================================================\n");
    check_canary(1);
    return 0;
}