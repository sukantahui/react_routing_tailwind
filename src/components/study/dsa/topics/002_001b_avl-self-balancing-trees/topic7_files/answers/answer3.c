#include <stdio.h>
#include <stdlib.h>

typedef struct AVLNode { int key, height; struct AVLNode *left, *right; } AVLNode;
int h(AVLNode *n) { return n ? n->height : 0; }
int mx(int a, int b) { return a > b ? a : b; }
AVLNode *mk(int k) { AVLNode *n = malloc(sizeof(AVLNode)); n->key=k; n->height=1; n->left=n->right=NULL; return n; }

AVLNode *leftRotate(AVLNode *x) {
    AVLNode *y = x->right;
    AVLNode *T2 = y->left;
    y->left = x;
    x->right = T2;
    x->height = 1 + mx(h(x->left), h(x->right));
    y->height = 1 + mx(h(y->left), h(y->right));
    return y;
}

int main(void) {
    AVLNode *x = mk(10); x->right = mk(20); x->right->left = mk(15); x->right->right = mk(30);
    x->right->height = 2; x->height = 3;
    x = leftRotate(x);
    printf("New Root=%d, x=%d, T2=%d\n", x->key, x->left->key, x->left->right->key);
    return 0;
}
