/*
 * Topic 3: Complete AVL Insertion in C (LL, RR, LR, RL Auto-Rebalancing)
 * Coder & AccoTax, Barrackpore | Mentor: Sukanta Hui
 */
#include <stdio.h>
#include <stdlib.h>

typedef struct AVLNode {
    int key, height;
    struct AVLNode *left, *right;
} AVLNode;

int h(AVLNode *n) { return n ? n->height : 0; }
int maxInt(int a, int b) { return a > b ? a : b; }
int getBF(AVLNode *n) { return n ? h(n->left) - h(n->right) : 0; }

AVLNode *mk(int k) {
    AVLNode *n = (AVLNode *)malloc(sizeof(AVLNode));
    n->key = k; n->height = 1; n->left = n->right = NULL;
    return n;
}

AVLNode *rightRotate(AVLNode *y) {
    AVLNode *x = y->left, *T2 = x->right;
    x->right = y; y->left = T2;
    y->height = 1 + maxInt(h(y->left), h(y->right));
    x->height = 1 + maxInt(h(x->left), h(x->right));
    return x;
}

AVLNode *leftRotate(AVLNode *x) {
    AVLNode *y = x->right, *T2 = y->left;
    y->left = x; x->right = T2;
    x->height = 1 + maxInt(h(x->left), h(x->right));
    y->height = 1 + maxInt(h(y->left), h(y->right));
    return y;
}

/* Complete AVL Insertion: At most ONE single or double rotation per insert! */
AVLNode *insertAVL(AVLNode *node, int key) {
    if (!node) return mk(key);
    if (key < node->key) node->left = insertAVL(node->left, key);
    else if (key > node->key) node->right = insertAVL(node->right, key);
    else return node; /* Duplicate keys ignored */

    node->height = 1 + maxInt(h(node->left), h(node->right));
    int bf = getBF(node);

    /* 4 Rotation Cases checked bottom-up on unwind */
    if (bf > 1 && key < node->left->key)  { printf("  [LL] RightRotate(%d)\n", node->key); return rightRotate(node); }
    if (bf < -1 && key > node->right->key){ printf("  [RR] LeftRotate(%d)\n", node->key);  return leftRotate(node); }
    if (bf > 1 && key > node->left->key)  { printf("  [LR] LeftRotate(%d) + RightRotate(%d)\n", node->left->key, node->key); node->left = leftRotate(node->left); return rightRotate(node); }
    if (bf < -1 && key < node->right->key){ printf("  [RL] RightRotate(%d) + LeftRotate(%d)\n", node->right->key, node->key); node->right = rightRotate(node->right); return leftRotate(node); }
    return node;
}

void preorder(AVLNode *r) { if (!r) return; printf("%d ", r->key); preorder(r->left); preorder(r->right); }

int main(void) {
    int seq[] = {10, 20, 30, 40, 50, 25};
    AVLNode *root = NULL;
    for (int i = 0; i < 6; i++) {
        printf("Insert %d:\n", seq[i]);
        root = insertAVL(root, seq[i]);
    }
    printf("\nFinal Preorder: "); preorder(root); printf("\n");
    return 0;
}
