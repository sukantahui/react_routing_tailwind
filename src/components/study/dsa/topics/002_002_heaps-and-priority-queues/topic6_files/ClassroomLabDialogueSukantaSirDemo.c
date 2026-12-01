/**
 * ============================================================================
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)
 * Mentor: Sukanta Hui
 * Topic : Array-Backed Heaps vs Pointer-Linked Binary Trees (Cache Locality)
 * Module: Heaps, Priority Queues & Huffman Coding
 * ============================================================================
 */

#include <stddef.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>

typedef struct PtrTreeNode {
    int key;
    struct PtrTreeNode *left;
    struct PtrTreeNode *right;
} PtrTreeNode;

typedef struct PtrTreeNodeParent {
    int key;
    struct PtrTreeNodeParent *left;
    struct PtrTreeNodeParent *right;
    struct PtrTreeNodeParent *parent;
} PtrTreeNodeParent;

static void swap_int(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

static void max_heap_sift_down(int *arr, size_t n, size_t idx, int trace) {
    while (1) {
        size_t largest = idx;
        size_t left = 2 * idx + 1;
        size_t right = 2 * idx + 2;

        if (left < n && arr[left] > arr[largest]) {
            largest = left;
        }
        if (right < n && arr[right] > arr[largest]) {
            largest = right;
        }
        if (largest == idx) {
            break;
        }
        if (trace) {
            size_t cl_parent = idx / 16;
            size_t cl_child = largest / 16;
            printf("  Sift-Down: swap arr[%zu]=%d (CL#%zu) <-> arr[%zu]=%d (CL#%zu) [%s]\n",
                   idx, arr[idx], cl_parent,
                   largest, arr[largest], cl_child,
                   (cl_parent == cl_child) ? "SAME L1 CACHE LINE" : "CROSS CACHE LINE");
        }
        swap_int(&arr[idx], &arr[largest]);
        idx = largest;
    }
}

static void build_max_heap_floyd(int *arr, size_t n) {
    if (n < 2) {
        return;
    }
    for (size_t i = n / 2; i > 0; --i) {
        max_heap_sift_down(arr, n, i - 1, 0);
    }
}

static PtrTreeNode *build_ptr_tree_from_heap(const int *arr, size_t n, size_t idx) {
    if (idx >= n) {
        return NULL;
    }
    PtrTreeNode *node = (PtrTreeNode *)malloc(sizeof(*node));
    if (!node) {
        fprintf(stderr, "Allocation failed for PtrTreeNode at index %zu\n", idx);
        exit(EXIT_FAILURE);
    }
    node->key = arr[idx];
    node->left = build_ptr_tree_from_heap(arr, n, 2 * idx + 1);
    node->right = build_ptr_tree_from_heap(arr, n, 2 * idx + 2);
    return node;
}

static void free_ptr_tree(PtrTreeNode *root) {
    if (!root) {
        return;
    }
    free_ptr_tree(root->left);
    free_ptr_tree(root->right);
    free(root);
}

static void print_memory_and_cache_report(size_t n) {
    size_t array_bytes = n * sizeof(int);
    size_t ptr_struct_bytes = n * sizeof(PtrTreeNode);
    size_t ptr_parent_bytes = n * sizeof(PtrTreeNodeParent);
    size_t cache_lines = (array_bytes + 63) / 64;

    printf("1. STRUCT SIZE & PADDING AUDIT (%zu-bit pointer target):\n", sizeof(void *) * 8);
    printf("   sizeof(int)               = %zu bytes (0 bytes pointer overhead)\n", sizeof(int));
    printf("   sizeof(PtrTreeNode)       = %zu bytes (key@%zu, left@%zu, right@%zu)\n",
           sizeof(PtrTreeNode),
           offsetof(PtrTreeNode, key),
           offsetof(PtrTreeNode, left),
           offsetof(PtrTreeNode, right));
    printf("   sizeof(PtrTreeNodeParent) = %zu bytes (adds parent* pointer)\n\n",
           sizeof(PtrTreeNodeParent));

    printf("2. MEMORY FOOTPRINT FOR N = %zu ELEMENTS:\n", n);
    printf("   Array-Backed Heap         = %zu bytes (%zu x 64-byte L1 cache lines)\n",
           array_bytes, cache_lines);
    printf("   Pointer Tree (2 ptrs)     = %zu bytes (%.1fx raw struct RAM, excluding malloc headers)\n",
           ptr_struct_bytes, (double)ptr_struct_bytes / (double)array_bytes);
    printf("   Pointer Tree (3 ptrs)     = %zu bytes (%.1fx raw struct RAM, excluding malloc headers)\n\n",
           ptr_parent_bytes, (double)ptr_parent_bytes / (double)array_bytes);
}

int main(void) {
    const size_t n = 15;
    int initial[] = {20, 45, 35, 90, 60, 50, 70, 10, 30, 55, 15, 25, 40, 80, 65};

    printf("=================================================================\n");
    printf("   CODER & ACCOTAX - BARRACKPORE LAB CACHE LOCALITY BENCHMARK    \n");
    printf("   Mentor: Sukanta Hui | Array-Backed Heap vs Pointer-Linked Tree\n");
    printf("=================================================================\n\n");

    print_memory_and_cache_report(n);

    int *heap = (int *)malloc(n * sizeof(*heap));
    if (!heap) {
        fprintf(stderr, "Failed to allocate heap array\n");
        return EXIT_FAILURE;
    }
    for (size_t i = 0; i < n; ++i) {
        heap[i] = initial[i];
    }

    build_max_heap_floyd(heap, n);

    printf("3. CONTIGUOUS ARRAY ADDRESSES (First 8 elements share ONE 64B cache line):\n");
    for (size_t i = 0; i < 8; ++i) {
        printf("   arr[%zu] = %2d @ %p (offset +%zuB)\n",
               i, heap[i], (const void *)&heap[i],
               (size_t)((const char *)&heap[i] - (const char *)&heap[0]));
    }
    printf("\n");

    PtrTreeNode *tree_root = build_ptr_tree_from_heap(heap, n, 0);
    printf("4. SCATTERED POINTER-LINKED TREE NODES (Separate malloc per node):\n");
    printf("   root     (%2d) @ %p\n", tree_root->key, (const void *)tree_root);
    printf("   root->L  (%2d) @ %p (delta = %td bytes)\n",
           tree_root->left->key, (const void *)tree_root->left,
           (const char *)tree_root->left - (const char *)tree_root);
    printf("   root->R  (%2d) @ %p (delta = %td bytes)\n\n",
           tree_root->right->key, (const void *)tree_root->right,
           (const char *)tree_root->right - (const char *)tree_root);

    printf("5. TRACE EXTRACT-MAX SIFT-DOWN (Replace root with last leaf %d):\n", heap[n - 1]);
    heap[0] = heap[n - 1];
    max_heap_sift_down(heap, n - 1, 0, 1);

    free_ptr_tree(tree_root);
    tree_root = NULL;
    free(heap);
    heap = NULL;

    printf("\nCleanup complete: all heap buffers and tree nodes freed cleanly.\n");
    return EXIT_SUCCESS;
}
