#include <stdio.h>
#include <stdlib.h>
#include <limits.h>

typedef struct AVLNode {
    int key;
    int height; // Convention: NULL = 0, Leaf = 1
    struct AVLNode *left, *right;
} AVLNode;

static int h(const AVLNode *n) { return n ? n->height : 0; }
static int max2(int a, int b) { return a > b ? a : b; }

static AVLNode* newNode(int k) {
    AVLNode *n = (AVLNode*)malloc(sizeof(AVLNode));
    n->key = k; n->height = 1; n->left = n->right = NULL;
    return n;
}

// Strict O(N) Invariant Verifier for Unit Tests & Interviews
int auditAVLInvariant(const AVLNode *n, long minVal, long maxVal) {
    if (!n) return 1;

    // 1. Check strict BST ordering
    if (n->key <= minVal || n->key >= maxVal) {
        printf("BST VIOLATION at node %d!\n", n->key);
        return 0;
    }

    // 2. Check cached height matches true subtree height
    int expectedH = 1 + max2(h(n->left), h(n->right));
    if (n->height != expectedH) {
        printf("STALE HEIGHT BUG at node %d: stored=%d expected=%d\n", n->key, n->height, expectedH);
        return 0;
    }

    // 3. Check AVL Balance Factor bound |BF| <= 1
    int bf = h(n->left) - h(n->right);
    if (bf < -1 || bf > 1) {
        printf("AVL IMBALANCE at node %d: BF=%d\n", n->key, bf);
        return 0;
    }

    return auditAVLInvariant(n->left, minVal, n->key) &&
           auditAVLInvariant(n->right, n->key, maxVal);
}

int main(void) {
    // Valid sample tree: root=20(h=2), left=10(h=1), right=30(h=1)
    AVLNode *root = newNode(20);
    root->left = newNode(10);
    root->right = newNode(30);
    root->height = 2;

    printf("Strict Audit Result: %s\n",
           auditAVLInvariant(root, LONG_MIN, LONG_MAX) ? "PASSED (Valid AVL)" : "FAILED");

    free(root->left);
    free(root->right);
    free(root);
    return 0;
}
