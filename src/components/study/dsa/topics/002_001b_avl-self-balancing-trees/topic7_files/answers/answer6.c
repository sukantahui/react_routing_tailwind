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
    if (b > 1 && key < n->left->key) return rr(n);
    if (b < -1 && key > n->right->key) return lr(n);
    if (b > 1 && key > n->left->key) { n->left = lr(n->left); return rr(n); }
    if (b < -1 && key < n->right->key) { n->right = rr(n->right); return lr(n); }
    return n;
}

AVLNode *minVal(AVLNode *n) { while (n->left) n = n->left; return n; }

AVLNode *deleteAVL(AVLNode *r, int key) {
    if (!r) return NULL;
    if (key < r->key) r->left = deleteAVL(r->left, key);
    else if (key > r->key) r->right = deleteAVL(r->right, key);
    else {
        if (!r->left || !r->right) { AVLNode *t = r->left ? r->left : r->right; free(r); return t; }
        AVLNode *s = minVal(r->right);
        r->key = s->key;
        r->right = deleteAVL(r->right, s->key);
    }
    r->height = 1 + mx(h(r->left), h(r->right));
    int b = bf(r);
    if (b > 1 && bf(r->left) >= 0) return rr(r);
    if (b > 1 && bf(r->left) < 0)  { r->left = lr(r->left); return rr(r); }
    if (b < -1 && bf(r->right) <= 0) return lr(r);
    if (b < -1 && bf(r->right) > 0)  { r->right = rr(r->right); return lr(r); }
    return r;
}

void inorder(AVLNode *r) { if (!r) return; inorder(r->left); printf("%d(BF=%+d) ", r->key, bf(r)); inorder(r->right); }

int main(void) {
    int a[] = {50, 30, 70, 20, 40, 60, 80, 10, 35, 45, 75, 5};
    AVLNode *root = NULL;
    for (int i = 0; i < 12; i++) root = insertAVL(root, a[i]);
    root = deleteAVL(root, 75);
    root = deleteAVL(root, 60);
    inorder(root); printf("\n");
    return 0;
}
