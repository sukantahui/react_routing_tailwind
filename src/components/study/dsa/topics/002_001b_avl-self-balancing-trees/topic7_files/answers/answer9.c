#include <stdio.h>
#include <stdlib.h>

typedef struct AVLNode { int key, height; struct AVLNode *left, *right; } AVLNode;
int h(AVLNode *n) { return n ? n->height : 0; }
int mx(int a, int b) { return a > b ? a : b; }
AVLNode *mk(int k) { AVLNode *n = malloc(sizeof(AVLNode)); n->key=k; n->height=1; n->left=n->right=NULL; return n; }
AVLNode *rr(AVLNode *y) { AVLNode *x=y->left,*t=x->right; x->right=y; y->left=t; y->height=1+mx(h(y->left),h(y->right)); x->height=1+mx(h(x->left),h(x->right)); return x; }
AVLNode *lr(AVLNode *x) { AVLNode *y=x->right,*t=y->left; y->left=x; x->right=t; x->height=1+mx(h(x->left),h(x->right)); y->height=1+mx(h(y->left),h(y->right)); return y; }

AVLNode *ins(AVLNode *n, int k) {
    if (!n) return mk(k);
    if (k < n->key) n->left = ins(n->left, k);
    else if (k > n->key) n->right = ins(n->right, k);
    n->height = 1 + mx(h(n->left), h(n->right));
    int bf = h(n->left) - h(n->right);
    if (bf > 1 && k < n->left->key) return rr(n);
    if (bf < -1 && k > n->right->key) return lr(n);
    if (bf > 1 && k > n->left->key) { n->left = lr(n->left); return rr(n); }
    if (bf < -1 && k < n->right->key) { n->right = rr(n->right); return lr(n); }
    return n;
}

int main(void) {
    AVLNode *root = NULL;
    for (int i = 1; i <= 1023; i++) root = ins(root, i);
    printf("Sorted 1..1023 AVL Height = %d (vs 1023 in plain BST!)\n", root->height);
    return 0;
}
