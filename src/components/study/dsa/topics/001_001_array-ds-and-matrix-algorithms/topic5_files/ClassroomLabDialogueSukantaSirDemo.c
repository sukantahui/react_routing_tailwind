#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>

/*
 * Topic 5 Demo:
 * Classroom Lab Dialogue — Sukanta Sir & Barrackpore Students
 * Equivalence of arr[i], *(arr + i), *(i + arr), and i[arr] in C
 */

static void print_equivalence_table(const int *base, size_t n, const char *label) {
    printf("=== %s (Base Address: %p, sizeof(int) = %lu bytes) ===\n",
           label, (const void *)base, (unsigned long)sizeof(int));
    printf("%-5s %-18s %-10s %-12s %-12s %-12s %-10s\n",
           "i", "Address", "Offset(B)", "base[i]", "*(base+i)", "*(i+base)", "i[base]");
    printf("-------------------------------------------------------------------------------------\n");

    for (size_t i = 0; i < n; i++) {
        uintptr_t base_addr = (uintptr_t)base;
        uintptr_t elem_addr = (uintptr_t)(base + i);
        unsigned long byte_offset = (unsigned long)(elem_addr - base_addr);

        printf("%-5lu %-18p +%-9lu %-12d %-12d %-12d %-10d\n",
               (unsigned long)i,
               (const void *)(base + i),
               byte_offset,
               base[i],
               *(base + i),
               *(i + base),
               i[base]);
    }
    printf("\n");
}

int main(void) {
    /* 1. Stack-allocated array */
    int arr[5] = {15, 30, 45, 60, 75};
    size_t n = sizeof(arr) / sizeof(arr[0]);

    printf("Barrackpore Lab Experiment: Array-Pointer Equivalence\n");
    printf("Rule from C Standard (6.5.2.1): E1[E2] is defined as (*((E1) + (E2)))\n\n");

    print_equivalence_table(arr, n, "Stack Array: int arr[5]");

    /* 2. Proving write-equivalence too: modifying via i[arr] */
    printf("Writing 999 using 2[arr] = 999 (Swadeep's test)...\n");
    2[arr] = 999;
    printf("Reading back all 4 forms at index 2 -> arr[2]=%d, *(arr+2)=%d, *(2+arr)=%d, 2[arr]=%d\n\n",
           arr[2], *(arr + 2), *(2 + arr), 2[arr]);

    /* 3. Precedence Trap: *arr + 2 vs *(arr + 2) */
    printf("Precedence Trap Check (Tuhina's question):\n");
    printf("  *(arr + 2) = %d  (dereferences element at index 2)\n", *(arr + 2));
    printf("  *arr + 2   = %d  (takes arr[0] = %d and adds integer 2!)\n\n",
           *arr + 2, arr[0]);

    /* 4. Array decay vs &arr (whole-array pointer) */
    int *p = arr;
    printf("Array Decay & Pointer Arithmetic Scaling:\n");
    printf("  sizeof(arr) = %lu bytes (entire 5-int array)\n", (unsigned long)sizeof(arr));
    printf("  sizeof(p)   = %lu bytes (pointer variable only)\n", (unsigned long)sizeof(p));
    printf("  arr     = %p, arr + 1  = %p  (jumps +sizeof(int)  = +%lu bytes)\n",
           (void *)arr, (void *)(arr + 1), (unsigned long)sizeof(int));
    printf("  &arr    = %p, &arr + 1 = %p  (jumps +sizeof(arr) = +%lu bytes)\n\n",
           (void *)&arr, (void *)(&arr + 1), (unsigned long)sizeof(arr));

    /* 5. Heap-allocated array: exact same 4 forms work on int *heapArr */
    int *heapArr = (int *)malloc(4 * sizeof(int));
    if (heapArr == NULL) {
        fprintf(stderr, "Memory allocation failed.\n");
        return 1;
    }

    for (size_t i = 0; i < 4; i++) {
        i[heapArr] = (int)((i + 1) * 100);
    }

    print_equivalence_table(heapArr, 4, "Heap Array: malloc(4 * sizeof(int))");

    free(heapArr);
    heapArr = NULL;

    printf("Heap memory freed cleanly. Lab session complete!\n");
    return 0;
}
