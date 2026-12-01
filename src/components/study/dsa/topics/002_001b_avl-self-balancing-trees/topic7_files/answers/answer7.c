#include <stdio.h>
#include <stdlib.h>

typedef struct AVLNode { int key, height; struct AVLNode *left, *right; } AVLNode;
int h(AVLNode *n) { return n ? n->height : 0; }
AVLNode *mk(int k) { AVLNode *n = malloc(sizeof(AVLNode)); n->key=k; n->height=1; n->left=n->right=NULL; return n; }

AVLNode *buildMinAVL(int height, int *cnt) {
    if (height <= 0) return NULL;
    if (height == 1) return mk((*cnt)++ * 10);
    AVLNode *l = buildMinAVL(height - 1, cnt);
    AVLNode *root = mk((*cnt)++ * 10);
    AVLNode *r = buildMinAVL(height - 2, cnt);
    root->left = l; root->right = r;
    root->height = 1 + (h(l) > h(r) ? h(l) : h(r));
    return root;
}

int count(AVLNode *r) { return r ? 1 + count(r->left) + count(r->right) : 0; }

int main(void) {
    int c = 1;
    AVLNode *root = buildMinAVL(5, &c);
    printf("Min-AVL Height 5 has %d nodes (N(5)=12)!\n", count(root));
    return 0;
}
