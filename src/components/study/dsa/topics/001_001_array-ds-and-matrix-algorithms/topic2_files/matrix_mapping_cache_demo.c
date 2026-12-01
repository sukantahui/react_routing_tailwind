#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <time.h>

/*
 * Topic 2: Multi-Dimensional Arrays — Row-Major vs Column-Major Mapping
 *          and L1/L2 Cache Line Optimization
 *
 * Demonstrates:
 *  1. Exact 2D-to-1D offset formulas for Row-Major (C/C++/Python) vs
 *     Column-Major (Fortran/MATLAB/Julia).
 *  2. Base + offset byte address arithmetic verified against actual C pointers.
 *  3. L1 Cache-Line traversal benchmark: sequential row-wise walk vs
 *     strided column-wise walk on a heap-allocated flat matrix.
 */

#define DEMO_ROWS 3
#define DEMO_COLS 4

#define BENCH_ROWS 2048
#define BENCH_COLS 2048
#define CACHE_LINE_BYTES 64

static size_t row_major_index(size_t row, size_t col, size_t num_cols) {
    return row * num_cols + col;
}

static size_t col_major_index(size_t row, size_t col, size_t num_rows) {
    return col * num_rows + row;
}

static void print_mapping_demo(void) {
    int matrix[DEMO_ROWS][DEMO_COLS] = {
        {10, 20, 30, 40},
        {50, 60, 70, 80},
        {90, 100, 110, 120}
    };

    uintptr_t base_addr = (uintptr_t)&matrix[0][0];
    size_t elem_size = sizeof(int);

    printf("=================================================================\n");
    printf("1. ROW-MAJOR VS COLUMN-MAJOR MAPPING DEMO (3 x 4 int matrix)\n");
    printf("=================================================================\n");
    printf("Base address (&matrix[0][0]) = %p | sizeof(int) = %lu bytes\n\n",
           (const void *)&matrix[0][0], (unsigned long)elem_size);

    printf("C stores 2D arrays in ROW-MAJOR order:\n");
    printf("  flat_index = (row * COLS) + col\n");
    printf("  address    = Base + ((row * COLS) + col) * sizeof(int)\n\n");

    for (size_t r = 0; r < DEMO_ROWS; r++) {
        for (size_t c = 0; c < DEMO_COLS; c++) {
            size_t rm_idx = row_major_index(r, c, DEMO_COLS);
            size_t cm_idx = col_major_index(r, c, DEMO_ROWS);
            uintptr_t actual_addr = (uintptr_t)&matrix[r][c];
            uintptr_t formula_addr = base_addr + rm_idx * elem_size;

            printf("  Cell(%lu,%lu)=%3d | RowMajor idx=%2lu | ColMajor idx=%2lu | "
                   "Offset=+%2luB | Formula==Actual: %s\n",
                   (unsigned long)r, (unsigned long)c, matrix[r][c],
                   (unsigned long)rm_idx, (unsigned long)cm_idx,
                   (unsigned long)(rm_idx * elem_size),
                   (actual_addr == formula_addr) ? "YES" : "NO");
        }
    }

    printf("\nNotice how Row-Major places row 0 consecutively (0,1,2,3),\n");
    printf("while Column-Major places column 0 consecutively (0,3,6,9) in 1D RAM.\n\n");
}

static void run_cache_benchmark(void) {
    size_t total = (size_t)BENCH_ROWS * (size_t)BENCH_COLS;
    int *flat = (int *)malloc(total * sizeof(int));
    if (!flat) {
        fprintf(stderr, "Memory allocation failed for %lu ints.\n", (unsigned long)total);
        return;
    }

    for (size_t i = 0; i < total; i++) {
        flat[i] = (int)(i % 100);
    }

    printf("=================================================================\n");
    printf("2. L1/L2 CACHE-LINE BENCHMARK (%d x %d = %.2f MB matrix)\n",
           BENCH_ROWS, BENCH_COLS,
           (double)(total * sizeof(int)) / (1024.0 * 1024.0));
    printf("=================================================================\n");
    printf("1 cache line = %d bytes = %lu ints fetched per RAM miss.\n\n",
           CACHE_LINE_BYTES, (unsigned long)(CACHE_LINE_BYTES / sizeof(int)));

    /* A. Cache-Friendly Sequential Row-Major Traversal (Stride = 1 int = 4B) */
    volatile unsigned long sum_row = 0;
    clock_t t1 = clock();
    for (size_t r = 0; r < BENCH_ROWS; r++) {
        size_t row_offset = r * BENCH_COLS;
        for (size_t c = 0; c < BENCH_COLS; c++) {
            sum_row += (unsigned long)flat[row_offset + c];
        }
    }
    clock_t t2 = clock();
    double row_ms = ((double)(t2 - t1) * 1000.0) / CLOCKS_PER_SEC;

    /* B. Cache-Hostile Strided Column-Major Traversal (Stride = 2048 ints = 8192B) */
    volatile unsigned long sum_col = 0;
    clock_t t3 = clock();
    for (size_t c = 0; c < BENCH_COLS; c++) {
        for (size_t r = 0; r < BENCH_ROWS; r++) {
            sum_col += (unsigned long)flat[r * BENCH_COLS + c];
        }
    }
    clock_t t4 = clock();
    double col_ms = ((double)(t4 - t3) * 1000.0) / CLOCKS_PER_SEC;

    printf("  [Row-wise Inner Loop]  Stride = 4 bytes   | Sum = %lu | Time = %.2f ms\n",
           (unsigned long)sum_row, row_ms);
    printf("  [Col-wise Inner Loop]  Stride = %lu bytes | Sum = %lu | Time = %.2f ms\n",
           (unsigned long)((size_t)BENCH_COLS * sizeof(int)),
           (unsigned long)sum_col, col_ms);

    if (row_ms > 0.0) {
        printf("  Speedup (Row-Major spatial locality): %.2fx faster!\n", col_ms / row_ms);
    }

    free(flat);
    flat = NULL;
}

int main(void) {
    print_mapping_demo();
    run_cache_benchmark();
    return 0;
}
