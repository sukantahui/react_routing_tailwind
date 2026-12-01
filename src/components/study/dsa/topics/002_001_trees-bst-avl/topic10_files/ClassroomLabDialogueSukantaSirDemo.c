/**
 * ============================================================================
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)
 * Mentor: Sukanta Hui
 * Topic 6: Classroom Lab Dialogue — AVL Height Caching vs Dynamic Recalculation
 * Module: Binary Trees, BST & AVL Self-Balancing Trees
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>

/* Optimal field ordering on 64-bit LP64: 4 + 4 + 8 + 8 = 24 bytes (zero padding!) */
typedef struct AVLNode {
    int key;
    int height;
    struct AVLNode *left;
    struct AVLNode *right;
} AVLNode;

/* Global operation counters for empirical complexity comparison */
static long long g_cached_reads = 0;
static long long g_naive_visits = 0;

static int max_int(int a, int b) {
    return (a > b) ? a : b;
}

static AVLNode *create_node(int key) {
    AVLNode *node = (AVLNode *)malloc(sizeof(*node));
    if (!node) {
        fprintf(stderr, "Memory allocation failed for key %d\n", key);
        exit(EXIT_FAILURE);
    }
    node->key = key;
    node->height = 1; /* Convention: NULL height = 0, Leaf height = 1 */
    node->left = NULL;
    node->right = NULL;
    return node;
}

/* -------------------------------------------------------------------------
 * Approach 1: O(1) Cached Height Lookup
 * ------------------------------------------------------------------------- */
static int cached_height(const AVLNode *node) {
    g_cached_reads++;
    return node ? node->height : 0;
}

static int cached_balance_factor(const AVLNode *node) {
    if (!node) return 0;
    return cached_height(node->left) - cached_height(node->right);
}

/* -------------------------------------------------------------------------
 * Approach 2: Naive O(N) Recursive Height Recalculation (No height cache)
 * ------------------------------------------------------------------------- */
static int naive_recalc_height(const AVLNode *node) {
    int lh, rh;
    g_naive_visits++;
    if (!node) return 0;
    lh = naive_recalc_height(node->left);
    rh = naive_recalc_height(node->right);
    return 1 + max_int(lh, rh);
}

static int naive_balance_factor(const AVLNode *node) {
    if (!node) return 0;
    return naive_recalc_height(node->left) - naive_recalc_height(node->right);
}

/* -------------------------------------------------------------------------
 * AVL Rotations — Notice the strict child-before-parent height update order!
 * ------------------------------------------------------------------------- */
static AVLNode *right_rotate(AVLNode *y) {
    AVLNode *x = y->left;
    AVLNode *t2 = x->right;

    x->right = y;
    y->left = t2;

    /* y is now a child of x: MUST update y->height BEFORE x->height */
    y->height = 1 + max_int(cached_height(y->left), cached_height(y->right));
    x->height = 1 + max_int(cached_height(x->left), cached_height(x->right));
    return x;
}

static AVLNode *left_rotate(AVLNode *x) {
    AVLNode *y = x->right;
    AVLNode *t2 = y->left;

    y->left = x;
    x->right = t2;

    /* x is now a child of y: MUST update x->height BEFORE y->height */
    x->height = 1 + max_int(cached_height(x->left), cached_height(x->right));
    y->height = 1 + max_int(cached_height(y->left), cached_height(y->right));
    return y;
}

/* Standard Cached-Height AVL Insertion: O(log N) */
static AVLNode *insert_avl_cached(AVLNode *node, int key) {
    int bf;
    if (!node) return create_node(key);

    if (key < node->key) {
        node->left = insert_avl_cached(node->left, key);
    } else if (key > node->key) {
        node->right = insert_avl_cached(node->right, key);
    } else {
        return node; /* Duplicate keys ignored */
    }

    node->height = 1 + max_int(cached_height(node->left), cached_height(node->right));
    bf = cached_balance_factor(node);

    /* LL Case */
    if (bf > 1 && key < node->left->key) {
        return right_rotate(node);
    }
    /* RR Case */
    if (bf < -1 && key > node->right->key) {
        return left_rotate(node);
    }
    /* LR Case */
    if (bf > 1 && key > node->left->key) {
        node->left = left_rotate(node->left);
        return right_rotate(node);
    }
    /* RL Case */
    if (bf < -1 && key < node->right->key) {
        node->right = right_rotate(node->right);
        return left_rotate(node);
    }
    return node;
}

/* Naive-Height AVL Insertion: simulates calling naive_balance_factor() */
static AVLNode *insert_avl_naive(AVLNode *node, int key) {
    int bf;
    if (!node) return create_node(key);

    if (key < node->key) {
        node->left = insert_avl_naive(node->left, key);
    } else if (key > node->key) {
        node->right = insert_avl_naive(node->right, key);
    } else {
        return node;
    }

    /* Recomputes heights recursively from scratch at EVERY ancestor! */
    bf = naive_balance_factor(node);

    if (bf > 1 && key < node->left->key) {
        return right_rotate(node);
    }
    if (bf < -1 && key > node->right->key) {
        return left_rotate(node);
    }
    if (bf > 1 && key > node->left->key) {
        node->left = left_rotate(node->left);
        return right_rotate(node);
    }
    if (bf < -1 && key < node->right->key) {
        node->right = right_rotate(node->right);
        return left_rotate(node);
    }
    return node;
}

/* Verify AVL invariant and cached height accuracy */
static int verify_avl_tree(const AVLNode *node, int *ok) {
    int lh, rh, bf;
    if (!node) return 0;
    lh = verify_avl_tree(node->left, ok);
    rh = verify_avl_tree(node->right, ok);
    bf = lh - rh;
    if (bf < -1 || bf > 1 || node->height != 1 + max_int(lh, rh)) {
        *ok = 0;
    }
    return 1 + max_int(lh, rh);
}

static void free_avl_tree(AVLNode **root_ref) {
    if (!root_ref || !(*root_ref)) return;
    free_avl_tree(&((*root_ref)->left));
    free_avl_tree(&((*root_ref)->right));
    free(*root_ref);
    *root_ref = NULL;
}

static void run_benchmark(int n) {
    AVLNode *cached_root = NULL;
    AVLNode *naive_root = NULL;
    int i;
    int ok = 1;
    long long cached_ops, naive_ops;
    double ratio;

    g_cached_reads = 0;
    for (i = 1; i <= n; i++) {
        cached_root = insert_avl_cached(cached_root, i);
    }
    cached_ops = g_cached_reads;
    verify_avl_tree(cached_root, &ok);

    g_naive_visits = 0;
    for (i = 1; i <= n; i++) {
        naive_root = insert_avl_naive(naive_root, i);
    }
    naive_ops = g_naive_visits;

    ratio = (cached_ops > 0) ? ((double)naive_ops / (double)cached_ops) : 0.0;

    printf("N = %4d | Tree Height = %2d | Cached O(1) Reads = %7lld | Naive O(N) Visits = %10lld | Slowdown = %6.1fx | AVL Valid: %s\n",
           n,
           cached_root ? cached_root->height : 0,
           cached_ops,
           naive_ops,
           ratio,
           ok ? "YES" : "NO");

    free_avl_tree(&cached_root);
    free_avl_tree(&naive_root);
}

int main(void) {
    int sizes[] = {15, 63, 255, 1023, 2047};
    int count = (int)(sizeof(sizes) / sizeof(sizes[0]));
    int i;

    printf("=============================================================================================================\n");
    printf("   CODER & ACCOTAX (BARRACKPORE LAB) - AVL CACHED node->height vs NAIVE RECURSIVE RECALCULATION BENCHMARK    \n");
    printf("   Mentor: Sukanta Hui | Struct AVLNode Size = %u bytes\n", (unsigned)sizeof(AVLNode));
    printf("=============================================================================================================\n\n");

    for (i = 0; i < count; i++) {
        run_benchmark(sizes[i]);
    }

    printf("\nKey Observation:\n");
    printf("  - Cached node->height keeps every insert O(log N) -> N inserts take O(N log N) total work.\n");
    printf("  - Naive recursive height recalculation turns every insert into O(N) -> N inserts explode to O(N^2)!\n");
    printf("  - All heap memory cleanly deallocated via free_avl_tree(&root).\n");

    return 0;
}
