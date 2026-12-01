#include <stdio.h>
#include <stdlib.h>

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT SPACE_004: HEAP ALLOCATION OVERHEAD PROFILER\n");
    printf("============================================================\n");
    int *p1 = (int *)malloc(sizeof(int));
    int *p2 = (int *)malloc(sizeof(int));
    int *p3 = (int *)malloc(sizeof(int));
    long long stride1 = (char *)p2 - (char *)p1;
    long long stride2 = (char *)p3 - (char *)p2;
    printf("Pointer 1: %p\nPointer 2: %p (Stride = %lld bytes)\nPointer 3: %p (Stride = %lld bytes)\n",
           (void *)p1, (void *)p2, stride1, (void *)p3, stride2);
    printf("Notice: Requesting 4 bytes consumes 32 bytes on heap due to glibc chunk headers!\n");
    free(p1); free(p2); free(p3);
    return 0;
}