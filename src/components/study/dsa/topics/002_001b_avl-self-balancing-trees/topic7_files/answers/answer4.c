#include <stdio.h>
#include <stdlib.h>

typedef struct AVLNode { int key, height; struct AVLNode *left, *right; } AVLNode;
int h(AVLNode *n) { return n ? n->height : 0; }
int mx(int a, int b) { return a > b ? a : b; }
AVLNode *mk(int k) { AVLNode *n = malloc(sizeof(AVLNode)); n->key=k; n->height=1; n->left=n->right=NULL; return n; }

AVLNode *rightRotate(AVLNode *y) { AVLNode *x=y->left,*t=x->right; x->right=y; y->left=t; y->height=1+mx(h(y->left),h(y->right)); x->height=1+mx(h(x->left),h(x->right)); return x; }
AVLNode *leftRotate(AVLNode *x) { AVLNode *y=x->right,*t=y->left; y->left=x; x->right=t; x->height=1+mx(h(x->left),h(x->right)); y->height=1+mx(h(y->left),h(y->right)); return y; }

AVLNode *fixLR(AVLNode *z) { z->left = leftRotate(z->left); return rightRotate(z); }
AVLNode *fixRL(AVLNode *z) { z->right = rightRotate(z->right); return leftRotate(z); }

int main(void) {
    AVLNode *z = mk(30); z->left = mk(10); z->left->right = mk(20); z->left->height = 2; z->height = 3;
    z = fixLR(z);
    printf("After LR -> Root=%d, Left=%d, Right=%d\n", z->key, z->left->key, z->right->key);
    return 0;
}
