#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

typedef enum {
    HEAP_MIN = 0,
    HEAP_MAX = 1
} HeapType;

typedef struct {
    int *data;
    int size;
    int capacity;
    HeapType type;
} BinaryHeap;

/* ============================================================================
 * Zero-Based Indexing Math Helpers
 * ============================================================================ */
static int parentIndex(int i) {
    /*
     * WARNING: Only valid when i > 0!
     * For i == 0 (root), (0 - 1) / 2 in C truncates toward zero to 0,
     * NOT -1. Always check hasParent(i) before calling parentIndex(i).
     */
    return (i - 1) / 2;
}

static int leftChildIndex(int i) {
    return 2 * i + 1;
}

static int rightChildIndex(int i) {
    return 2 * i + 2;
}

static bool hasParent(int i) {
    return i > 0;
}

static bool hasLeftChild(int i, int size) {
    /* Overflow-safe check equivalent to (2 * i + 1 < size) for i >= 0 */
    return i >= 0 && i < (size - 1) / 2 + ((size - 1) % 2);
}

static bool hasRightChild(int i, int size) {
    return i >= 0 && rightChildIndex(i) < size;
}

static bool isLeafNode(int i, int size) {
    /* Every index in [size / 2 .. size - 1] has no children */
    return i >= size / 2 && i < size;
}

/* ============================================================================
 * Dynamic Heap Allocation & Cleanup (Zero Leaks)
 * ============================================================================ */
static BinaryHeap *createHeap(int initialCapacity, HeapType type) {
    if (initialCapacity < 1) {
        initialCapacity = 4;
    }

    BinaryHeap *heap = (BinaryHeap *)malloc(sizeof(*heap));
    if (!heap) {
        fprintf(stderr, "Error: Failed to allocate BinaryHeap struct.\n");
        return NULL;
    }

    heap->data = (int *)malloc((size_t)initialCapacity * sizeof(*heap->data));
    if (!heap->data) {
        fprintf(stderr, "Error: Failed to allocate heap array buffer.\n");
        free(heap);
        return NULL;
    }

    heap->size = 0;
    heap->capacity = initialCapacity;
    heap->type = type;
    return heap;
}

static void destroyHeap(BinaryHeap **heapPtr) {
    if (!heapPtr || !*heapPtr) {
        return;
    }
    free((*heapPtr)->data);
    (*heapPtr)->data = NULL;
    free(*heapPtr);
    *heapPtr = NULL;
}

static bool ensureCapacity(BinaryHeap *heap) {
    if (heap->size < heap->capacity) {
        return true;
    }
    int newCapacity = heap->capacity * 2;
    int *resized = (int *)realloc(heap->data, (size_t)newCapacity * sizeof(*heap->data));
    if (!resized) {
        fprintf(stderr, "Error: realloc failed while expanding heap.\n");
        return false;
    }
    heap->data = resized;
    heap->capacity = newCapacity;
    return true;
}

static void swapInt(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

static bool violatesHeapOrder(HeapType type, int parentVal, int childVal) {
    if (type == HEAP_MIN) {
        return childVal < parentVal;
    }
    return childVal > parentVal;
}

static bool insertHeap(BinaryHeap *heap, int value) {
    if (!heap || !ensureCapacity(heap)) {
        return false;
    }

    int idx = heap->size;
    heap->data[idx] = value;
    heap->size++;

    /* Sift-Up using parentIndex(idx) = (idx - 1) / 2 */
    while (hasParent(idx)) {
        int p = parentIndex(idx);
        if (violatesHeapOrder(heap->type, heap->data[p], heap->data[idx])) {
            swapInt(&heap->data[p], &heap->data[idx]);
            idx = p;
        } else {
            break;
        }
    }
    return true;
}

/* ============================================================================
 * Inspection & Verification Utilities
 * ============================================================================ */
static bool verifyHeapProperty(const BinaryHeap *heap) {
    /* Only internal nodes [0 .. size/2 - 1] have children to verify */
    for (int i = 0; i < heap->size / 2; i++) {
        int l = leftChildIndex(i);
        int r = rightChildIndex(i);

        if (l < heap->size && violatesHeapOrder(heap->type, heap->data[i], heap->data[l])) {
            return false;
        }
        if (r < heap->size && violatesHeapOrder(heap->type, heap->data[i], heap->data[r])) {
            return false;
        }
    }
    return true;
}

static void printArrayAndLevels(const BinaryHeap *heap) {
    printf("1D Contiguous Array [0..%d]:\n  Index: ", heap->size - 1);
    for (int i = 0; i < heap->size; i++) {
        printf("%4d ", i);
    }
    printf("\n  Value: ");
    for (int i = 0; i < heap->size; i++) {
        printf("%4d ", heap->data[i]);
    }
    printf("\n\nLevel-by-Level Tree View:\n");

    int level = 0;
    int levelStart = 0;
    while (levelStart < heap->size) {
        int levelCount = 1 << level;
        int levelEnd = levelStart + levelCount;
        if (levelEnd > heap->size) {
            levelEnd = heap->size;
        }
        printf("  Level %d: ", level);
        for (int i = levelStart; i < levelEnd; i++) {
            printf("[%d]=%d  ", i, heap->data[i]);
        }
        printf("\n");
        levelStart = levelEnd;
        level++;
    }
    printf("\n");
}

static void printIndexMappingTable(const BinaryHeap *heap) {
    printf("Zero-Based Index Mapping Table (N = %d, Internal: 0..%d, Leaves: %d..%d)\n",
           heap->size, (heap->size / 2) - 1, heap->size / 2, heap->size - 1);
    printf("--------------------------------------------------------------------------\n");
    printf("%-6s %-7s %-10s %-14s %-14s %-14s\n",
           "Idx i", "Value", "Role", "Parent(i-1)/2", "Left(2i+1)", "Right(2i+2)");
    printf("--------------------------------------------------------------------------\n");

    for (int i = 0; i < heap->size; i++) {
        const char *role = (i == 0) ? "ROOT" : (isLeafNode(i, heap->size) ? "LEAF" : "INTERNAL");

        printf("%-6d %-7d %-10s ", i, heap->data[i], role);

        if (hasParent(i)) {
            int p = parentIndex(i);
            printf("[%d]=%-10d ", p, heap->data[p]);
        } else {
            printf("%-14s ", "NONE (Root)");
        }

        if (hasLeftChild(i, heap->size)) {
            int l = leftChildIndex(i);
            printf("[%d]=%-10d ", l, heap->data[l]);
        } else {
            printf("%-14s ", "OUT_OF_BOUNDS");
        }

        if (hasRightChild(i, heap->size)) {
            int r = rightChildIndex(i);
            printf("[%d]=%-10d\n", r, heap->data[r]);
        } else {
            printf("%-14s\n", "OUT_OF_BOUNDS");
        }
    }
    printf("--------------------------------------------------------------------------\n\n");
}

int main(void) {
    printf("=== Binary Heap Representation in 1D Arrays (0-Based Indexing) ===\n\n");

    int sampleKeys[] = {42, 18, 35, 7, 29, 55, 12, 64, 21, 9};
    int count = (int)(sizeof(sampleKeys) / sizeof(sampleKeys[0]));

    BinaryHeap *minHeap = createHeap(4, HEAP_MIN);
    if (!minHeap) {
        return EXIT_FAILURE;
    }

    for (int i = 0; i < count; i++) {
        if (!insertHeap(minHeap, sampleKeys[i])) {
            destroyHeap(&minHeap);
            return EXIT_FAILURE;
        }
    }

    printf("[Min-Heap] Valid Heap Invariant: %s\n",
           verifyHeapProperty(minHeap) ? "PASS" : "FAIL");
    printArrayAndLevels(minHeap);
    printIndexMappingTable(minHeap);

    /* Demonstrate the (-1) / 2 trap safely */
    printf("[Corner Case Check] Raw C expression (0 - 1) / 2 = %d (truncates toward 0!)\n",
           (0 - 1) / 2);
    printf("Always guard root checks with hasParent(i) -> (i > 0).\n\n");

    BinaryHeap *maxHeap = createHeap(4, HEAP_MAX);
    if (!maxHeap) {
        destroyHeap(&minHeap);
        return EXIT_FAILURE;
    }

    for (int i = 0; i < count; i++) {
        if (!insertHeap(maxHeap, sampleKeys[i])) {
            destroyHeap(&minHeap);
            destroyHeap(&maxHeap);
            return EXIT_FAILURE;
        }
    }

    printf("[Max-Heap] Valid Heap Invariant: %s\n",
           verifyHeapProperty(maxHeap) ? "PASS" : "FAIL");
    printArrayAndLevels(maxHeap);

    /* Deterministic cleanup */
    destroyHeap(&minHeap);
    destroyHeap(&maxHeap);
    printf("All heap buffers freed cleanly (minHeap=%p, maxHeap=%p).\n",
           (void *)minHeap, (void *)maxHeap);

    return EXIT_SUCCESS;
}
