#include <stdio.h>
#include <stdlib.h>

typedef struct AVLNode { int key, height; struct AVLNode *left, *right; } AVLNode;
int h(AVLNode *n) { return n ? n->height : 0; }
int mx(int a, int b) { return a > b ? a : b; }
AVLNode *mk(int k) { AVLNode *n = malloc(sizeof(AVLNode)); n->key=k; n->height=1; n->left=n->right=NULL; return n; }

AVLNode *rightRotate(AVLNode *y) {
    AVLNode *x = y->left;
    AVLNode *T2 = x->right;
    x->right = y;
    y->left = T2;
    y->height = 1 + mx(h(y->left), h(y->right));
    x->height = 1 + mx(h(x->left), h(x->right));
    return x;
}

int main(void) {
    AVLNode *y = mk(30); y->left = mk(20); y->left->left = mk(10); y->left->right = mk(25);
    y->left->height = 2; y->height = 3;
    y = rightRotate(y);
    printf("New Root=%d, y=%d, T2=%d\n", y->key, y->right->key, y->right->left->key);
    return 0;
}
