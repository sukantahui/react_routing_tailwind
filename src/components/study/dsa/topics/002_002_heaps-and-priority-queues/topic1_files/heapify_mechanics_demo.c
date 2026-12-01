#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <limits.h>

typedef struct {
    int *data;
    int size;
    int capacity;
} MinHeap;

static void swap_int(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

MinHeap *create_min_heap(int capacity) {
    if (capacity <= 0) {
        return NULL;
    }
    MinHeap *heap = (MinHeap *)malloc(sizeof(*heap));
    if (!heap) {
        return NULL;
    }
    heap->data = (int *)malloc((size_t)capacity * sizeof(*(heap->data)));
    if (!heap->data) {
        free(heap);
        return NULL;
    }
    heap->size = 0;
    heap->capacity = capacity;
    return heap;
}

void destroy_min_heap(MinHeap **heap_ref) {
    if (!heap_ref || !(*heap_ref)) {
        return;
    }
    free((*heap_ref)->data);
    (*heap_ref)->data = NULL;
    free(*heap_ref);
    *heap_ref = NULL;
}

void print_heap_array(const MinHeap *heap, const char *label) {
    printf("  %s [size=%d]: [", label, heap->size);
    for (int i = 0; i < heap->size; ++i) {
        printf("%d%s", heap->data[i], (i + 1 < heap->size) ? ", " : "");
    }
    printf("]\n");
}

bool verify_min_heap_invariant(const MinHeap *heap) {
    for (int i = 0; i < heap->size; ++i) {
        int left = 2 * i + 1;
        int right = 2 * i + 2;
        if (left < heap->size && heap->data[i] > heap->data[left]) {
            return false;
        }
        if (right < heap->size && heap->data[i] > heap->data[right]) {
            return false;
        }
    }
    return true;
}

/*
 * Heapify-Up (Sift-Up / Bubble-Up):
 * Restores Min-Heap order after appending a new key at index `idx`.
 * Stops when `idx == 0` (reached root) or `parent <= child`.
 */
void heapify_up(MinHeap *heap, int idx, bool trace) {
    while (idx > 0) {
        int parent = (idx - 1) / 2;
        if (trace) {
            printf("    [Heapify-Up] compare child[%d]=%d with parent[%d]=%d -> ",
                   idx, heap->data[idx], parent, heap->data[parent]);
        }
        if (heap->data[idx] < heap->data[parent]) {
            if (trace) {
                printf("SWAP (%d <-> %d)\n", heap->data[idx], heap->data[parent]);
            }
            swap_int(&heap->data[idx], &heap->data[parent]);
            idx = parent;
        } else {
            if (trace) {
                printf("STOP (invariant restored)\n");
            }
            break;
        }
    }
    if (trace && idx == 0) {
        printf("    [Heapify-Up] reached root index [0], STOP\n");
    }
}

/*
 * Heapify-Down (Sift-Down / Sink-Down):
 * Restores Min-Heap order starting at `idx` (typically 0 after Pop-Min).
 * Always picks the SMALLER valid child before deciding whether to swap.
 */
void heapify_down(MinHeap *heap, int idx, bool trace) {
    while (true) {
        int left = 2 * idx + 1;
        int right = 2 * idx + 2;
        int smallest = idx;

        if (left < heap->size && heap->data[left] < heap->data[smallest]) {
            smallest = left;
        }
        if (right < heap->size && heap->data[right] < heap->data[smallest]) {
            smallest = right;
        }

        if (trace) {
            printf("    [Heapify-Down] at[%d]=%d", idx, heap->data[idx]);
            if (left < heap->size) {
                printf(", left[%d]=%d", left, heap->data[left]);
            }
            if (right < heap->size) {
                printf(", right[%d]=%d", right, heap->data[right]);
            }
            printf(" -> ");
        }

        if (smallest != idx) {
            if (trace) {
                printf("SWAP with smallest[%d]=%d\n", smallest, heap->data[smallest]);
            }
            swap_int(&heap->data[idx], &heap->data[smallest]);
            idx = smallest;
        } else {
            if (trace) {
                printf("STOP (parent <= valid children)\n");
            }
            break;
        }
    }
}

bool heap_push(MinHeap *heap, int value, bool trace) {
    if (!heap || heap->size >= heap->capacity) {
        if (trace) {
            printf("PUSH(%d): FAILED (heap full or NULL)\n", value);
        }
        return false;
    }

    int insert_idx = heap->size;
    heap->data[insert_idx] = value;
    heap->size++;

    if (trace) {
        printf("\nPUSH(%d): placed at tail index [%d]\n", value, insert_idx);
        print_heap_array(heap, "Before Heapify-Up");
    }

    heapify_up(heap, insert_idx, trace);

    if (trace) {
        print_heap_array(heap, "After  Heapify-Up");
        printf("  Invariant valid: %s\n",
               verify_min_heap_invariant(heap) ? "YES" : "NO");
    }
    return true;
}

bool heap_pop_min(MinHeap *heap, int *out_min, bool trace) {
    if (!heap || heap->size <= 0) {
        if (trace) {
            printf("\nPOP_MIN(): FAILED (heap underflow)\n");
        }
        return false;
    }

    int min_val = heap->data[0];
    if (out_min) {
        *out_min = min_val;
    }

    if (trace) {
        printf("\nPOP_MIN(): extracted root[0]=%d\n", min_val);
    }

    heap->size--;
    if (heap->size > 0) {
        int moved_leaf = heap->data[heap->size];
        heap->data[0] = moved_leaf;
        if (trace) {
            printf("  Moved last leaf %d -> root[0], shrunk size to %d\n",
                   moved_leaf, heap->size);
            print_heap_array(heap, "Before Heapify-Down");
        }
        heapify_down(heap, 0, trace);
    } else if (trace) {
        printf("  Heap had 1 element; now empty (no Heapify-Down needed)\n");
    }

    if (trace) {
        print_heap_array(heap, "After  Heapify-Down");
        printf("  Invariant valid: %s\n",
               verify_min_heap_invariant(heap) ? "YES" : "NO");
    }
    return true;
}

int main(void) {
    MinHeap *heap = create_min_heap(16);
    if (!heap) {
        fprintf(stderr, "Allocation failure\n");
        return 1;
    }

    printf("=== Min-Heap Push (Heapify-Up) & Pop-Min (Heapify-Down) Demo ===\n");

    int inputs[] = {35, 20, 42, 15, 30, 8, 20};
    int n = (int)(sizeof(inputs) / sizeof(inputs[0]));

    for (int i = 0; i < n; ++i) {
        heap_push(heap, inputs[i], true);
    }

    printf("\n--- Extracting all minimums in ascending priority order ---\n");
    int extracted = INT_MIN;
    while (heap_pop_min(heap, &extracted, true)) {
        printf("  -> Popped value delivered to caller: %d\n", extracted);
    }

    /* Edge case: pop from empty heap */
    heap_pop_min(heap, &extracted, true);

    destroy_min_heap(&heap);
    printf("\nAll heap memory freed cleanly (heap == %s).\n",
           heap == NULL ? "NULL" : "NON-NULL");
    return 0;
}
