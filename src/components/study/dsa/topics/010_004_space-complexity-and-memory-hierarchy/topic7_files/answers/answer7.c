#include <stdio.h>
#include <stddef.h>

struct Naive {
    char a;    // 1 byte + 3 padding
    int b;     // 4 bytes
    char c;    // 1 byte + 7 padding
    double d;  // 8 bytes
};

struct Optimized {
    double d;  // 8 bytes
    int b;     // 4 bytes
    char a;    // 1 byte
    char c;    // 1 byte + 2 padding
};

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT SPACE_007: STRUCT PADDING & ALIGNMENT ANALYZER\n");
    printf("============================================================\n");
    printf("Naive Struct Size    : %zu bytes (Data: 14B, Waste: %zuB)\n", 
           sizeof(struct Naive), sizeof(struct Naive) - 14);
    printf("Optimized Struct Size: %zu bytes (Data: 14B, Waste: %zuB)\n", 
           sizeof(struct Optimized), sizeof(struct Optimized) - 14);
    return 0;
}