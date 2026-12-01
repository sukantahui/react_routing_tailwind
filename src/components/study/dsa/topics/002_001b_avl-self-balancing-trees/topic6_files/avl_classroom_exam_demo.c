/*
 * Topic 6: Classroom Exam Walkthrough — Classic Sequence [21, 26, 30, 9, 4, 14, 28, 18, 15, 10, 2, 3, 7]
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
    if (bf > 1 && key < n->left->key)  { printf("  -> LL RightRotate(%d)\n", n->key); return rr(n); }
    if (bf < -1 && key > n->right->key){ printf("  -> RR LeftRotate(%d)\n", n->key);  return lr(n); }
    if (bf > 1 && key > n->left->key)  { printf("  -> LR at %d\n", n->key); n->left = lr(n->left); return rr(n); }
    if (bf < -1 && key < n->right->key){ printf("  -> RL at %d\n", n->key); n->right = rr(n->right); return lr(n); }
    return n;
}
void preorder(AVLNode *r) { if (!r) return; printf("%d ", r->key); preorder(r->left); preorder(r->right); }
void inorder(AVLNode *r)  { if (!r) return; inorder(r->left); printf("%d ", r->key); inorder(r->right); }

int main(void) {
    int seq[] = {21, 26, 30, 9, 4, 14, 28, 18, 15, 10, 2, 3, 7};
    int n = sizeof(seq) / sizeof(seq[0]);
    AVLNode *root = NULL;

    printf("=== University Exam Sequence Trace ===\n");
    for (int i = 0; i < n; i++) {
        printf("Step %2d: Insert %d\n", i + 1, seq[i]);
        root = insertAVL(root, seq[i]);
    }
    printf("\nFinal Root = %d, Height = %d\n", root->key, root->height);
    printf("Inorder : "); inorder(root); printf("\n");
    printf("Preorder: "); preorder(root); printf("\n");
    return 0;
}
