#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define ALPHABET_SIZE 256

typedef struct HuffmanNode {
    unsigned char ch;
    int freq;
    int isLeaf;
    struct HuffmanNode *left;
    struct HuffmanNode *right;
} HuffmanNode;

typedef struct {
    int size;
    int capacity;
    HuffmanNode **array;
} MinHeap;

static HuffmanNode *createNode(unsigned char ch, int freq, int isLeaf,
                               HuffmanNode *left, HuffmanNode *right) {
    HuffmanNode *node = (HuffmanNode *)malloc(sizeof(*node));
    if (!node) {
        fprintf(stderr, "Memory allocation failed for HuffmanNode.\n");
        exit(EXIT_FAILURE);
    }
    node->ch = ch;
    node->freq = freq;
    node->isLeaf = isLeaf;
    node->left = left;
    node->right = right;
    return node;
}

static MinHeap *createMinHeap(int capacity) {
    MinHeap *heap = (MinHeap *)malloc(sizeof(*heap));
    if (!heap) {
        fprintf(stderr, "Memory allocation failed for MinHeap.\n");
        exit(EXIT_FAILURE);
    }
    heap->size = 0;
    heap->capacity = capacity > 0 ? capacity : 1;
    heap->array = (HuffmanNode **)malloc((size_t)heap->capacity * sizeof(*heap->array));
    if (!heap->array) {
        fprintf(stderr, "Memory allocation failed for MinHeap array.\n");
        free(heap);
        exit(EXIT_FAILURE);
    }
    return heap;
}

static void swapNodes(HuffmanNode **a, HuffmanNode **b) {
    HuffmanNode *tmp = *a;
    *a = *b;
    *b = tmp;
}

static void minHeapify(MinHeap *heap, int idx) {
    int smallest = idx;
    int left = 2 * idx + 1;
    int right = 2 * idx + 2;

    if (left < heap->size && heap->array[left]->freq < heap->array[smallest]->freq) {
        smallest = left;
    }
    if (right < heap->size && heap->array[right]->freq < heap->array[smallest]->freq) {
        smallest = right;
    }
    if (smallest != idx) {
        swapNodes(&heap->array[idx], &heap->array[smallest]);
        minHeapify(heap, smallest);
    }
}

static HuffmanNode *extractMin(MinHeap *heap) {
    if (heap->size <= 0) {
        return NULL;
    }
    HuffmanNode *minNode = heap->array[0];
    heap->array[0] = heap->array[heap->size - 1];
    heap->size--;
    if (heap->size > 0) {
        minHeapify(heap, 0);
    }
    return minNode;
}

static void insertMinHeap(MinHeap *heap, HuffmanNode *node) {
    if (heap->size >= heap->capacity) {
        fprintf(stderr, "MinHeap capacity overflow.\n");
        exit(EXIT_FAILURE);
    }
    int i = heap->size;
    heap->array[i] = node;
    heap->size++;

    while (i > 0) {
        int parent = (i - 1) / 2;
        if (heap->array[parent]->freq <= heap->array[i]->freq) {
            break;
        }
        swapNodes(&heap->array[parent], &heap->array[i]);
        i = parent;
    }
}

static void buildMinHeap(MinHeap *heap) {
    for (int i = (heap->size / 2) - 1; i >= 0; i--) {
        minHeapify(heap, i);
    }
}

static void generateCodes(const HuffmanNode *root, char *buffer, int depth,
                          char *codeTable[ALPHABET_SIZE], int tracePrint) {
    if (!root) {
        return;
    }

    if (root->isLeaf) {
        /* Corner case: single unique symbol gets code "0" (1 bit) */
        if (depth == 0) {
            buffer[0] = '0';
            buffer[1] = '\0';
        } else {
            buffer[depth] = '\0';
        }

        size_t len = strlen(buffer);
        codeTable[root->ch] = (char *)malloc(len + 1);
        if (!codeTable[root->ch]) {
            fprintf(stderr, "Memory allocation failed for code string.\n");
            exit(EXIT_FAILURE);
        }
        memcpy(codeTable[root->ch], buffer, len + 1);

        if (tracePrint) {
            if (root->ch == ' ') {
                printf("  ' ' (space) | freq = %3d | code = %-10s | len = %zu bits\n",
                       root->freq, codeTable[root->ch], len);
            } else {
                printf("  '%c'         | freq = %3d | code = %-10s | len = %zu bits\n",
                       root->ch, root->freq, codeTable[root->ch], len);
            }
        }
        return;
    }

    buffer[depth] = '0';
    generateCodes(root->left, buffer, depth + 1, codeTable, tracePrint);

    buffer[depth] = '1';
    generateCodes(root->right, buffer, depth + 1, codeTable, tracePrint);
}

static HuffmanNode *buildHuffmanTreeFromFreqs(const unsigned char symbols[],
                                              const int freqs[], int count,
                                              int traceMerges) {
    if (count <= 0) {
        return NULL;
    }

    MinHeap *heap = createMinHeap(count);
    for (int i = 0; i < count; i++) {
        heap->array[i] = createNode(symbols[i], freqs[i], 1, NULL, NULL);
    }
    heap->size = count;
    buildMinHeap(heap);

    int step = 1;
    while (heap->size > 1) {
        HuffmanNode *left = extractMin(heap);
        HuffmanNode *right = extractMin(heap);
        HuffmanNode *merged = createNode('*', left->freq + right->freq, 0, left, right);
        insertMinHeap(heap, merged);

        if (traceMerges) {
            char lLabel = left->isLeaf ? (char)left->ch : '*';
            char rLabel = right->isLeaf ? (char)right->ch : '*';
            printf("  Merge %d: (%c:%d) + (%c:%d) -> internal(*:%d) | heap size = %d\n",
                   step++, lLabel, left->freq, rLabel, right->freq,
                   merged->freq, heap->size);
        }
    }

    HuffmanNode *root = extractMin(heap);
    free(heap->array);
    free(heap);
    return root;
}

static void freeHuffmanTree(HuffmanNode *root) {
    if (!root) {
        return;
    }
    freeHuffmanTree(root->left);
    freeHuffmanTree(root->right);
    free(root);
}

static void freeCodeTable(char *codeTable[ALPHABET_SIZE]) {
    for (int i = 0; i < ALPHABET_SIZE; i++) {
        free(codeTable[i]);
        codeTable[i] = NULL;
    }
}

static void runClrsBenchmark(void) {
    printf("=== PART 1: Classic CLRS Huffman Construction Trace ===\n");
    const unsigned char symbols[] = {'a', 'b', 'c', 'd', 'e', 'f'};
    const int freqs[] = {5, 9, 12, 13, 16, 45};
    const int count = (int)(sizeof(symbols) / sizeof(symbols[0]));

    HuffmanNode *root = buildHuffmanTreeFromFreqs(symbols, freqs, count, 1);

    char *codeTable[ALPHABET_SIZE] = {NULL};
    char buffer[ALPHABET_SIZE + 1];
    printf("\nGenerated Prefix-Free Codes:\n");
    generateCodes(root, buffer, 0, codeTable, 1);

    int totalChars = 0;
    int huffmanBits = 0;
    for (int i = 0; i < count; i++) {
        int f = freqs[i];
        int len = (int)strlen(codeTable[symbols[i]]);
        totalChars += f;
        huffmanBits += f * len;
    }

    int fixed3Bits = totalChars * 3;
    int ascii8Bits = totalChars * 8;
    double savingsVsFixed = 100.0 * (fixed3Bits - huffmanBits) / fixed3Bits;
    double savingsVsAscii = 100.0 * (ascii8Bits - huffmanBits) / ascii8Bits;

    printf("\nBit Savings Summary (Total symbols = %d):\n", totalChars);
    printf("  8-bit ASCII fixed   : %d bits\n", ascii8Bits);
    printf("  3-bit fixed (6 sym) : %d bits\n", fixed3Bits);
    printf("  Huffman variable    : %d bits (saves %.1f%% vs 3-bit, %.1f%% vs ASCII)\n\n",
           huffmanBits, savingsVsFixed, savingsVsAscii);

    freeCodeTable(codeTable);
    freeHuffmanTree(root);
}

static void runStringRoundTrip(const char *text) {
    printf("=== PART 2: Frequency Count, Encode & Decode Round-Trip ===\n");
    printf("Input Text (%zu chars): \"%s\"\n", strlen(text), text);

    int freqMap[ALPHABET_SIZE] = {0};
    size_t textLen = strlen(text);
    for (size_t i = 0; i < textLen; i++) {
        /* Cast to unsigned char prevents negative array indexing for bytes >= 128 */
        freqMap[(unsigned char)text[i]]++;
    }

    unsigned char symbols[ALPHABET_SIZE];
    int freqs[ALPHABET_SIZE];
    int uniqueCount = 0;
    for (int i = 0; i < ALPHABET_SIZE; i++) {
        if (freqMap[i] > 0) {
            symbols[uniqueCount] = (unsigned char)i;
            freqs[uniqueCount] = freqMap[i];
            uniqueCount++;
        }
    }

    HuffmanNode *root = buildHuffmanTreeFromFreqs(symbols, freqs, uniqueCount, 0);
    if (!root) {
        printf("Empty input string: nothing to encode.\n");
        return;
    }

    char *codeTable[ALPHABET_SIZE] = {NULL};
    char scratch[ALPHABET_SIZE + 1];
    printf("\nPrefix Codebook (%d unique symbols):\n", uniqueCount);
    generateCodes(root, scratch, 0, codeTable, 1);

    size_t encodedBitsLen = 0;
    for (size_t i = 0; i < textLen; i++) {
        encodedBitsLen += strlen(codeTable[(unsigned char)text[i]]);
    }

    char *encoded = (char *)malloc(encodedBitsLen + 1);
    char *decoded = (char *)malloc(textLen + 1);
    if (!encoded || !decoded) {
        fprintf(stderr, "Memory allocation failed for bit buffers.\n");
        free(encoded);
        free(decoded);
        freeCodeTable(codeTable);
        freeHuffmanTree(root);
        exit(EXIT_FAILURE);
    }

    size_t writePos = 0;
    for (size_t i = 0; i < textLen; i++) {
        const char *code = codeTable[(unsigned char)text[i]];
        size_t clen = strlen(code);
        memcpy(encoded + writePos, code, clen);
        writePos += clen;
    }
    encoded[writePos] = '\0';

    /* Decode bit-by-bit by walking the Huffman tree from root to leaf */
    size_t outPos = 0;
    const HuffmanNode *curr = root;
    for (size_t i = 0; i < encodedBitsLen; i++) {
        if (root->isLeaf) {
            decoded[outPos++] = (char)root->ch;
            continue;
        }
        curr = (encoded[i] == '0') ? curr->left : curr->right;
        if (curr->isLeaf) {
            decoded[outPos++] = (char)curr->ch;
            curr = root;
        }
    }
    decoded[outPos] = '\0';

    printf("\nEncoded Bitstream (%zu bits vs %zu ASCII bits):\n  %s\n",
           encodedBitsLen, textLen * 8, encoded);
    printf("Decoded Text:\n  \"%s\"\n", decoded);
    printf("Lossless Integrity Check: %s\n",
           strcmp(text, decoded) == 0 ? "PASS (exact byte match)" : "FAIL");

    free(encoded);
    free(decoded);
    freeCodeTable(codeTable);
    freeHuffmanTree(root);
}

int main(void) {
    runClrsBenchmark();
    runStringRoundTrip("BARRACKPORE LAB HUFFMAN");
    return 0;
}
