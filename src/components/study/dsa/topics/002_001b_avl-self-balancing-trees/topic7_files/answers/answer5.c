#include <stdio.h>
#include <stdlib.h>

typedef struct AVLNode { int key, height; struct AVLNode *left, *right; } AVLNode;
int h(AVLNode *n) { return n ? n->height : 0; }
int mx(int a, int b) { return a > b ? a : b; }
int bf(AVLNode *n) { return n ? h(n->left) - h(n->right) : 0; }
AVLNode *mk(int k) { AVLNode *n = malloc(sizeof(AVLNode)); n->key=k; n->height=1; n->left=n->right=NULL; return n; }
AVLNode *rr(AVLNode *y) { AVLNode *x=y->left,*t=x->right; x->right=y; y->left=t; y->height=1+mx(h(y->left),h(y->right)); x->height=1+mx(h(x->left),h(x->right)); return x; }
AVLNode *lr(AVLNode *x) { AVLNode *y=x->right,*t=y->left; y->left=x; x->right=t; x->height=1+mx(h(x->left),h(x->right)); y->height=1+mx(h(y->left),h(y->right)); return y; }

AVLNode *insertAVL(AVLNode *n, int key) {
    if (!n) return mk(key);
    if (key < n->key) n->left = insertAVL(n->left, key);
    else if (key > n->key) n->right = insertAVL(n->right, key);
    else return n;
    n->height = 1 + mx(h(n->left), h(n->right));
    int b = bf(n);
    if (b > 1 && key < n->left->key)  { printf("RR at %d\n", n->key); return rr(n); }
    if (b < -1 && key > n->right->key){ printf("LR at %d\n", n->key); return lr(n); }
    if (b > 1 && key > n->left->key)  { printf("LR Double at %d\n", n->key); n->left = lr(n->left); return rr(n); }
    if (b < -1 && key < n->right->key){ printf("RL Double at %d\n", n->key); n->right = rr(n->right); return lr(n); }
    return n;
}

int main(void) {
    int a[] = {10, 20, 30, 40, 50, 25};
    AVLNode *root = NULL;
    for (int i = 0; i < 6; i++) root = insertAVL(root, a[i]);
    printf("Final Root: %d (Height=%d)\n", root->key, root->height);
    return 0;
}
