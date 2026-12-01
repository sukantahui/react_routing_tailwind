/*
 * Topic 0: AVL Fundamentals, Balance Factor & Minimum Nodes Proof
 * Coder & AccoTax, Barrackpore | Mentor: Sukanta Hui
 */
#include <stdio.h>
#include <stdlib.h>

typedef struct AVLNode {
    int key;
    int height;          /* Leaf = 1, NULL = 0 */
    struct AVLNode *left;
    struct AVLNode *right;
} AVLNode;

int height(AVLNode *n) { return n ? n->height : 0; }
int getBalance(AVLNode *n) { return n ? height(n->left) - height(n->right) : 0; }

AVLNode *newNode(int key) {
    AVLNode *n = (AVLNode *)malloc(sizeof(AVLNode));
    n->key = key; n->height = 1; n->left = n->right = NULL;
    return n;
}

/* Minimum-node Fibonacci AVL builder: N(h) = N(h-1) + N(h-2) + 1 */
AVLNode *buildMinAVL(int h, int *counter) {
    if (h <= 0) return NULL;
    if (h == 1) return newNode((*counter)++ * 10);
    AVLNode *left = buildMinAVL(h - 1, counter);
    AVLNode *root = newNode((*counter)++ * 10);
    AVLNode *right = buildMinAVL(h - 2, counter);
    root->left = left;
    root->right = right;
    int lh = height(left), rh = height(right);
    root->height = 1 + (lh > rh ? lh : rh);
    return root;
}

void printBF(AVLNode *r) {
    if (!r) return;
    printBF(r->left);
    printf("Node %2d | Height=%d | BF=%+d\n", r->key, r->height, getBalance(r));
    printBF(r->right);
}

int main(void) {
    int c = 1;
    AVLNode *fib4 = buildMinAVL(4, &c);
    printf("=== Minimum-Node AVL Tree (Height 4 -> 7 Nodes) ===\n");
    printBF(fib4);
    return 0;
}
