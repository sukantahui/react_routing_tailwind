#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int key, height; struct Node *left, *right; } Node;

Node *mk(int k) { Node *n = malloc(sizeof(Node)); n->key=k; n->height=1; n->left=n->right=NULL; return n; }
int computeHeightAndReport(Node *r) {
    if (!r) return 0;
    int lh = computeHeightAndReport(r->left);
    int rh = computeHeightAndReport(r->right);
    r->height = 1 + (lh > rh ? lh : rh);
    int bf = lh - rh;
    printf("Node %2d | Height=%d | BF=%+d %s\n", r->key, r->height, bf, (bf > 1 || bf < -1) ? "[IMBALANCE!]" : "[OK]");
    return r->height;
}

int main(void) {
    Node *root = mk(50);
    root->left = mk(30); root->right = mk(70);
    root->left->left = mk(20); root->left->left->left = mk(10);
    computeHeightAndReport(root);
    return 0;
}
