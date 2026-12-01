#include <stdio.h>
#include <stdlib.h>

typedef struct AVLNode { int key, height, size; struct AVLNode *left, *right; } AVLNode;
int h(AVLNode *n) { return n ? n->height : 0; }
int sz(AVLNode *n) { return n ? n->size : 0; }
int mx(int a, int b) { return a > b ? a : b; }
void pull(AVLNode *n) {
    n->height = 1 + mx(h(n->left), h(n->right));
    n->size   = 1 + sz(n->left) + sz(n->right);
}
AVLNode *mk(int k) { AVLNode *n = malloc(sizeof(AVLNode)); n->key=k; n->height=1; n->size=1; n->left=n->right=NULL; return n; }

AVLNode *rr(AVLNode *y) { AVLNode *x=y->left,*t=x->right; x->right=y; y->left=t; pull(y); pull(x); return x; }
AVLNode *lr(AVLNode *x) { AVLNode *y=x->right,*t=y->left; y->left=x; x->right=t; pull(x); pull(y); return y; }

AVLNode *ins(AVLNode *n, int k) {
    if (!n) return mk(k);
    if (k < n->key) n->left = ins(n->left, k);
    else if (k > n->key) n->right = ins(n->right, k);
    pull(n);
    int bf = h(n->left) - h(n->right);
    if (bf > 1 && k < n->left->key) return rr(n);
    if (bf < -1 && k > n->right->key) return lr(n);
    if (bf > 1 && k > n->left->key) { n->left = lr(n->left); return rr(n); }
    if (bf < -1 && k < n->right->key) { n->right = rr(n->right); return lr(n); }
    return n;
}

int kthSmallest(AVLNode *r, int k) {
    if (!r || k < 1 || k > sz(r)) return -1;
    int leftCount = sz(r->left);
    if (k == leftCount + 1) return r->key;
    if (k <= leftCount) return kthSmallest(r->left, k);
    return kthSmallest(r->right, k - leftCount - 1);
}

int main(void) {
    int a[] = {50, 20, 40, 10, 30, 60};
    AVLNode *root = NULL;
    for (int i = 0; i < 6; i++) root = ins(root, a[i]);
    printf("4th smallest element = %d (in O(log N) time!)\n", kthSmallest(root, 4));
    return 0;
}
