#include <stdio.h>
#include <stdlib.h>

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT SPACE_009: BITSET 8X SPACE COMPRESSION\n");
    printf("============================================================\n");
    int n = 1000000;
    size_t bool_array_bytes = n * sizeof(char);
    size_t bitset_bytes = (n + 7) / 8;
    printf("Total Flags: %d\n", n);
    printf("Standard char array: %zu bytes (%zu KB)\n", bool_array_bytes, bool_array_bytes / 1024);
    printf("Packed Bitset      : %zu bytes (%zu KB)\n", bitset_bytes, bitset_bytes / 1024);
    printf("Compression Ratio  : %.1fx memory reduction!\n", (double)bool_array_bytes / bitset_bytes);
    return 0;
}