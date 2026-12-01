/**
 * ============================================================================
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)
 * Mentor: Sukanta Hui
 * Topic 5: Finding Top-K Largest Elements in a Stream using a Min-Heap of size K
 * Module: Heaps, Priority Queues & Huffman Coding
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

typedef struct {
    int *data;
    int size;
    int capacity;
} MinHeap;

static void swapInt(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

static MinHeap *createMinHeap(int k) {
    if (k <= 0) {
        return NULL;
    }

    MinHeap *heap = (MinHeap *)malloc(sizeof(*heap));
    if (!heap) {
        fprintf(stderr, "Error: Failed to allocate MinHeap struct.\n");
        exit(EXIT_FAILURE);
    }

    heap->data = (int *)malloc((size_t)k * sizeof(*heap->data));
    if (!heap->data) {
        free(heap);
        fprintf(stderr, "Error: Failed to allocate MinHeap array.\n");
        exit(EXIT_FAILURE);
    }

    heap->size = 0;
    heap->capacity = k;
    return heap;
}

static void destroyMinHeap(MinHeap **heapRef) {
    if (!heapRef || !*heapRef) {
        return;
    }
    free((*heapRef)->data);
    (*heapRef)->data = NULL;
    (*heapRef)->size = 0;
    (*heapRef)->capacity = 0;
    free(*heapRef);
    *heapRef = NULL;
}

static void heapifyUp(MinHeap *heap, int index) {
    while (index > 0) {
        int parent = (index - 1) / 2;
        if (heap->data[parent] <= heap->data[index]) {
            break;
        }
        swapInt(&heap->data[parent], &heap->data[index]);
        index = parent;
    }
}

static void heapifyDown(MinHeap *heap, int index) {
    while (true) {
        int smallest = index;
        int left = 2 * index + 1;
        int right = 2 * index + 2;

        if (left < heap->size && heap->data[left] < heap->data[smallest]) {
            smallest = left;
        }
        if (right < heap->size && heap->data[right] < heap->data[smallest]) {
            smallest = right;
        }
        if (smallest == index) {
            break;
        }
        swapInt(&heap->data[index], &heap->data[smallest]);
        index = smallest;
    }
}

static void printHeapState(const MinHeap *heap) {
    printf("[");
    for (int i = 0; i < heap->size; i++) {
        printf("%d", heap->data[i]);
        if (i < heap->size - 1) {
            printf(", ");
        }
    }
    printf("]");
}

static void processStreamValue(MinHeap *heap, int value, int stepNum) {
    if (!heap || heap->capacity <= 0) {
        return;
    }

    printf("Step %d | Incoming = %3d | ", stepNum, value);

    if (heap->size < heap->capacity) {
        heap->data[heap->size] = value;
        heap->size++;
        heapifyUp(heap, heap->size - 1);
        printf("FILL   (size %d/%d)   -> Heap: ", heap->size, heap->capacity);
        printHeapState(heap);
        printf(" (Gatekeeper = %d)\n", heap->data[0]);
    } else if (value > heap->data[0]) {
        int evicted = heap->data[0];
        heap->data[0] = value;
        heapifyDown(heap, 0);
        printf("EVICT  (%3d < %3d)  -> Heap: ", evicted, value);
        printHeapState(heap);
        printf(" (New Gatekeeper = %d)\n", heap->data[0]);
    } else {
        printf("REJECT (%3d <= %3d) -> Heap: ", value, heap->data[0]);
        printHeapState(heap);
        printf(" (O(1) skip, 0 swaps)\n");
    }
}

static void printTopKDescending(const MinHeap *heap) {
    if (!heap || heap->size == 0) {
        printf("Top-K result: (empty)\n");
        return;
    }

    /* Copy into a temporary MinHeap so original state stays non-destructive */
    MinHeap *copy = createMinHeap(heap->size);
    for (int i = 0; i < heap->size; i++) {
        copy->data[i] = heap->data[i];
    }
    copy->size = heap->size;

    int count = copy->size;
    int *sortedAsc = (int *)malloc((size_t)count * sizeof(*sortedAsc));
    if (!sortedAsc) {
        destroyMinHeap(&copy);
        fprintf(stderr, "Error: Failed to allocate output buffer.\n");
        exit(EXIT_FAILURE);
    }

    for (int i = 0; i < count; i++) {
        sortedAsc[i] = copy->data[0];
        copy->data[0] = copy->data[copy->size - 1];
        copy->size--;
        if (copy->size > 0) {
            heapifyDown(copy, 0);
        }
    }

    printf("Top-%d Largest (Descending): [", count);
    for (int i = count - 1; i >= 0; i--) {
        printf("%d", sortedAsc[i]);
        if (i > 0) {
            printf(", ");
        }
    }
    printf("]\n");

    free(sortedAsc);
    sortedAsc = NULL;
    destroyMinHeap(&copy);
}

static void runStreamScenario(const char *label, const int *stream, int n, int k) {
    printf("=== %s (K = %d, Stream Length = %d) ===\n", label, k, n);

    MinHeap *mh = createMinHeap(k);
    if (!mh) {
        printf("Invalid K (%d): skipping stream.\n\n", k);
        return;
    }

    for (int i = 0; i < n; i++) {
        processStreamValue(mh, stream[i], i + 1);
    }

    printf("Final Min-Heap Array: ");
    printHeapState(mh);
    printf("\n");
    printTopKDescending(mh);
    printf("\n");

    destroyMinHeap(&mh);
}

int main(void) {
    printf("=================================================================\n");
    printf("     CODER & ACCOTAX - DATA STRUCTURES & ALGORITHMS IN C         \n");
    printf("     Topic 5: Top-K Largest in a Stream via Size-K Min-Heap      \n");
    printf("     Mentor: Sukanta Hui | Barrackpore Lab Demonstration         \n");
    printf("=================================================================\n\n");

    int mainStream[] = {12, 5, 40, 8, 99, 23, 60};
    int mainLen = (int)(sizeof(mainStream) / sizeof(mainStream[0]));
    runStreamScenario("Live Stream Simulation", mainStream, mainLen, 3);

    int rejectionStream[] = {50, 20, 80, 10, 20, 95, 15};
    int rejLen = (int)(sizeof(rejectionStream) / sizeof(rejectionStream[0]));
    runStreamScenario("O(1) Rejection & Duplicate Gatekeeper Test", rejectionStream, rejLen, 3);

    int shortStream[] = {-12, -3};
    int shortLen = (int)(sizeof(shortStream) / sizeof(shortStream[0]));
    runStreamScenario("Corner Case: Stream Shorter Than K & Negatives", shortStream, shortLen, 4);

    return 0;
}
