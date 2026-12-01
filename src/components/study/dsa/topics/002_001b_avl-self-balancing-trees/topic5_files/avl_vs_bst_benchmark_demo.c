/*
 * Topic 5: AVL Memory Layout, Height Caching Benchmark & BST Height Comparison
 * Coder & AccoTax, Barrackpore | Mentor: Sukanta Hui
 */
#include <stdio.h>
#include <stdlib.h>

/* Optimal 24-byte 64-bit struct (4B key + 4B height + 8B left + 8B right = 0 padding!) */
typedef struct AVLNode {
    int key;
    int height;
    struct AVLNode *left;
    struct AVLNode *right;
} AVLNode;

/* Bad padding 32-byte struct (4B + 4B pad + 8B + 4B + 4B pad + 8B) */
typedef struct BadAVLNode {
    int key;
    struct BadAVLNode *left;
    int height;
    struct BadAVLNode *right;
} BadAVLNode;

int h(AVLNode *n) { return n ? n->height : 0; }
int maxInt(int a, int b) { return a > b ? a : b; }
AVLNode *mk(int k) {
    AVLNode *n = (AVLNode *)malloc(sizeof(AVLNode));
    n->key = k; n->height = 1; n->left = n->right = NULL;
    return n;
}

AVLNode *rr(AVLNode *y) {
    AVLNode *x = y->left, *T2 = x->right;
    x->right = y; y->left = T2;
    y->height = 1 + maxInt(h(y->left), h(y->right));
    x->height = 1 + maxInt(h(x->left), h(x->right));
    return x;
}

AVLNode *lr(AVLNode *x) {
    AVLNode *y = x->right, *T2 = y->left;
    y->left = x; x->right = T2;
    x->height = 1 + maxInt(h(x->left), h(x->right));
    y->height = 1 + maxInt(h(y->left), h(y->right));
    return y;
}

AVLNode *insertAVL(AVLNode *n, int key) {
    if (!n) return mk(key);
    if (key < n->key) n->left = insertAVL(n->left, key);
    else if (key > n->key) n->right = insertAVL(n->right, key);
    else return n;
    n->height = 1 + maxInt(h(n->left), h(n->right));
    int bf = h(n->left) - h(n->right);
    if (bf > 1 && key < n->left->key) return rr(n);
    if (bf < -1 && key > n->right->key) return lr(n);
    if (bf > 1 && key > n->left->key) { n->left = lr(n->left); return rr(n); }
    if (bf < -1 && key < n->right->key) { n->right = rr(n->right); return lr(n); }
    return n;
}

int main(void) {
    printf("=== AVL Memory & Height Comparison (Sorted 1..1023) ===\n");
    printf("Optimal AVLNode size : %zu bytes (Zero padding!)\n", sizeof(AVLNode));
    printf("Unaligned struct size: %zu bytes (Wastes 8 bytes/node!)\n\n", sizeof(BadAVLNode));

    AVLNode *root = NULL;
    for (int i = 1; i <= 1023; i++) root = insertAVL(root, i);

    printf("Inserted 1,023 sorted keys [1..1023]:\n");
    printf("  Plain Skewed BST height = 1023 levels (O(N) worst case)\n");
    printf("  AVL Balanced Tree height= %d levels   (O(log N) guaranteed!)\n", root->height);
    return 0;
}
