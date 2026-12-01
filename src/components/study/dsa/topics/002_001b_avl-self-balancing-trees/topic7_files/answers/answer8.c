#include <stdio.h>
#include <stdlib.h>
#include <limits.h>
#include <stdbool.h>

typedef struct AVLNode { int key, height; struct AVLNode *left, *right; } AVLNode;
AVLNode *mk(int k) { AVLNode *n = malloc(sizeof(AVLNode)); n->key=k; n->height=1; n->left=n->right=NULL; return n; }

bool validateAVL(AVLNode *r, long minB, long maxB, int *outHeight) {
    if (!r) { *outHeight = 0; return true; }
    if (r->key <= minB || r->key >= maxB) return false;
    int lh = 0, rh = 0;
    if (!validateAVL(r->left, minB, r->key, &lh)) return false;
    if (!validateAVL(r->right, r->key, maxB, &rh)) return false;
    if (abs(lh - rh) > 1) return false;
    *outHeight = 1 + (lh > rh ? lh : rh);
    return r->height == *outHeight;
}

int main(void) {
    AVLNode *ok = mk(20); ok->left = mk(10); ok->right = mk(30); ok->height = 2;
    int h = 0;
    printf("Valid AVL? %s\n", validateAVL(ok, LONG_MIN, LONG_MAX, &h) ? "YES" : "NO");
    return 0;
}
