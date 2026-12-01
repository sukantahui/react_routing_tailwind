#include <stdio.h>
#include <time.h>
#define N 1024

int grid[N][N];

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT SPACE_006: MATRIX CACHE STRIDE BENCHMARK\n");
    printf("============================================================\n");
    clock_t start = clock();
    long long sum1 = 0;
    for (int i = 0; i < N; i++)
        for (int j = 0; j < N; j++)
            sum1 += grid[i][j];
    clock_t end = clock();
    double time_row = (double)(end - start) / CLOCKS_PER_SEC;

    start = clock();
    long long sum2 = 0;
    for (int j = 0; j < N; j++)
        for (int i = 0; i < N; i++)
            sum2 += grid[i][j];
    end = clock();
    double time_col = (double)(end - start) / CLOCKS_PER_SEC;

    printf("Row-Major Time   : %.4f sec (Spatial locality cache hits)\n", time_row);
    printf("Column-Major Time: %.4f sec (Cache line stride misses)\n", time_col);
    return 0;
}