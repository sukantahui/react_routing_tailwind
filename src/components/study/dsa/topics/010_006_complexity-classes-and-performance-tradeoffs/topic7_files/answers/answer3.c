#include <stdio.h>

int lookup_table[256];

int main(void) {
    printf("============================================================\n");
    printf("   PROJECT COMP_003: SPACE-TIME TRADEOFF (LOOKUP TABLE)\n");
    printf("============================================================\n");
    const char *text = "ABRACADABRA_BARRACKPORE_CODER_ACCOTAX";
    for (int i = 0; text[i] != '\0'; i++) {
        lookup_table[(unsigned char)text[i]]++; // O(1) time
    }
    printf("Character 'A' Frequency: %d (O(1) query time via 256-byte table)\n", lookup_table['A']);
    printf("Character 'B' Frequency: %d\n", lookup_table['B']);
    return 0;
}