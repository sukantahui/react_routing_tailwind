#include <stdio.h>
#include <stdlib.h>

typedef struct Node { int key; struct Node *left, *right; } Node;
Node *mk(int k) { Node *n = malloc(sizeof(Node)); n->key=k; n->left=n->right=NULL; return n; }

/* Returns exact height if balanced, or -1 immediately on first imbalance (O(N) time) */
int checkBalancedFast(Node *r) {
    if (!r) return 0;
    int lh = checkBalancedFast(r->left);
    if (lh == -1) return -1;
    int rh = checkBalancedFast(r->right);
    if (rh == -1) return -1;
    if (abs(lh - rh) > 1) return -1;
    return 1 + (lh > rh ? lh : rh);
}

int main(void) {
    Node *ok = mk(20); ok->left = mk(10); ok->right = mk(30);
    Node *bad = mk(10); bad->right = mk(20); bad->right->right = mk(30);
    printf("Tree 1 balanced? %s\n", checkBalancedFast(ok) != -1 ? "YES" : "NO");
    printf("Tree 2 balanced? %s\n", checkBalancedFast(bad) != -1 ? "YES" : "NO");
    return 0;
}
