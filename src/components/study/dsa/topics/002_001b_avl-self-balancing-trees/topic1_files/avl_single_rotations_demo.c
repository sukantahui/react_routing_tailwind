/*
 * Topic 1: AVL Single Rotations — LL (Right Rotate) & RR (Left Rotate)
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
AVLNode *mk(int k) {
    AVLNode *n = (AVLNode *)malloc(sizeof(AVLNode));
    n->key = k; n->height = 1; n->left = n->right = NULL;
    return n;
}

/* LL Case Fix: Single Right Rotation around unbalanced node y */
AVLNode *rightRotate(AVLNode *y) {
    AVLNode *x  = y->left;
    AVLNode *T2 = x->right;

    /* 1. Perform rotation */
    x->right = y;
    y->left  = T2;

    /* 2. CRITICAL: Update child y->height BEFORE parent x->height! */
    y->height = 1 + maxInt(h(y->left), h(y->right));
    x->height = 1 + maxInt(h(x->left), h(x->right));
    return x;
}

/* RR Case Fix: Single Left Rotation around unbalanced node x */
AVLNode *leftRotate(AVLNode *x) {
    AVLNode *y  = x->right;
    AVLNode *T2 = y->left;

    y->left  = x;
    x->right = T2;

    x->height = 1 + maxInt(h(x->left), h(x->right));
    y->height = 1 + maxInt(h(y->left), h(y->right));
    return y;
}

void inorder(AVLNode *r) { if (!r) return; inorder(r->left); printf("%d ", r->key); inorder(r->right); }

int main(void) {
    /* LL Case: [30 -> left 20 -> left 10] with middle subtree T2=25 */
    AVLNode *y = mk(30);
    y->left = mk(20);
    y->left->left = mk(10);
    y->left->right = mk(25);
    y->left->height = 2; y->height = 3;

    printf("Before RightRotate Inorder: "); inorder(y); printf("\n");
    y = rightRotate(y);
    printf("After  RightRotate (New Root=%d) Inorder: ", y->key); inorder(y); printf("\n");
    return 0;
}
