/*
 * Topic 2: AVL Double Rotations — LR (Left-Right) & RL (Right-Left)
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

/* LR Double Rotation: Step 1 LeftRotate(child), Step 2 RightRotate(z) */
AVLNode *fixLR(AVLNode *z) {
    z->left = leftRotate(z->left); /* Straightens zig-zag into LL! */
    return rightRotate(z);         /* Lifts middle grandchild to Root */
}

/* RL Double Rotation: Step 1 RightRotate(child), Step 2 LeftRotate(z) */
AVLNode *fixRL(AVLNode *z) {
    z->right = rightRotate(z->right); /* Straightens zig-zag into RR! */
    return leftRotate(z);             /* Lifts middle grandchild to Root */
}

void inorder(AVLNode *r) { if (!r) return; inorder(r->left); printf("%d ", r->key); inorder(r->right); }

int main(void) {
    /* LR Zig-Zag: 30 -> left 10 -> right 20 (with subtrees 15 & 25) */
    AVLNode *z = mk(30);
    z->left = mk(10);
    z->left->right = mk(20);
    z->left->height = 2; z->height = 3;

    printf("Before LR fix (Root=%d): Inorder = ", z->key); inorder(z); printf("\n");
    z = fixLR(z);
    printf("After  LR fix (New Root=%d, L=%d, R=%d): Inorder = ",
           z->key, z->left->key, z->right->key);
    inorder(z); printf("\n");
    return 0;
}
