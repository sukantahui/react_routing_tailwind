/*
 * Topic 4: AVL Deletion & Multi-Rotation Rebalancing (L0, L+1, L-1, R0, R-1, R+1)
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

AVLNode *insertAVL(AVLNode *n, int key) {
    if (!n) return mk(key);
    if (key < n->key) n->left = insertAVL(n->left, key);
    else if (key > n->key) n->right = insertAVL(n->right, key);
    else return n;
    n->height = 1 + maxInt(h(n->left), h(n->right));
    int bf = getBF(n);
    if (bf > 1 && key < n->left->key) return rightRotate(n);
    if (bf < -1 && key > n->right->key) return leftRotate(n);
    if (bf > 1 && key > n->left->key) { n->left = leftRotate(n->left); return rightRotate(n); }
    if (bf < -1 && key < n->right->key) { n->right = rightRotate(n->right); return leftRotate(n); }
    return n;
}

AVLNode *minNode(AVLNode *n) { while (n && n->left) n = n->left; return n; }

/* AVL Deletion: Uses child Balance Factor (L0/L+1/L-1, R0/R-1/R+1) and may cascade O(log N) rotations! */
AVLNode *deleteAVL(AVLNode *root, int key) {
    if (!root) return NULL;

    if (key < root->key) root->left = deleteAVL(root->left, key);
    else if (key > root->key) root->right = deleteAVL(root->right, key);
    else {
        if (!root->left || !root->right) {
            AVLNode *tmp = root->left ? root->left : root->right;
            free(root);
            return tmp;
        }
        AVLNode *succ = minNode(root->right);
        root->key = succ->key;
        root->right = deleteAVL(root->right, succ->key);
    }

    root->height = 1 + maxInt(h(root->left), h(root->right));
    int bf = getBF(root);

    /* Left-heavy after deletion from right subtree (L0, L+1, L-1) */
    if (bf > 1 && getBF(root->left) >= 0) {
        printf("  [Delete L0/L+1] RightRotate(%d)\n", root->key);
        return rightRotate(root);
    }
    if (bf > 1 && getBF(root->left) < 0) {
        printf("  [Delete L-1 (LR)] LeftRotate(%d) + RightRotate(%d)\n", root->left->key, root->key);
        root->left = leftRotate(root->left);
        return rightRotate(root);
    }
    /* Right-heavy after deletion from left subtree (R0, R-1, R+1) */
    if (bf < -1 && getBF(root->right) <= 0) {
        printf("  [Delete R0/R-1] LeftRotate(%d)\n", root->key);
        return leftRotate(root);
    }
    if (bf < -1 && getBF(root->right) > 0) {
        printf("  [Delete R+1 (RL)] RightRotate(%d) + LeftRotate(%d)\n", root->right->key, root->key);
        root->right = rightRotate(root->right);
        return leftRotate(root);
    }
    return root;
}

void inorder(AVLNode *r) { if (!r) return; inorder(r->left); printf("%d ", r->key); inorder(r->right); }

int main(void) {
    int keys[] = {50, 30, 70, 20, 40, 60, 80, 10, 35, 45, 75, 5};
    AVLNode *root = NULL;
    for (int i = 0; i < 12; i++) root = insertAVL(root, keys[i]);

    printf("Delete 75 (Triggers rebalancing up the tree!):\n");
    root = deleteAVL(root, 75);
    printf("Delete 60:\n");
    root = deleteAVL(root, 60);

    printf("Inorder after deletions: "); inorder(root); printf("\n");
    return 0;
}
