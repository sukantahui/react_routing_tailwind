#include <stdio.h>
#include <stdlib.h>

typedef struct OsAVLNode {
    int key;
    int height;
    int size; // Augmented field: total nodes in subtree rooted here
    struct OsAVLNode *left;
    struct OsAVLNode *right;
} OsAVLNode;

static int maxInt(int a, int b) { return a > b ? a : b; }
static int getH(const OsAVLNode *n) { return n ? n->height : 0; }
static int getSize(const OsAVLNode *n) { return n ? n->size : 0; }

// CRITICAL RULE: Recompute BOTH height AND size on every node mutation/rotation!
static void updateStats(OsAVLNode *n) {
    if (!n) return;
    n->height = 1 + maxInt(getH(n->left), getH(n->right));
    n->size   = 1 + getSize(n->left) + getSize(n->right);
}

static int getBF(const OsAVLNode *n) {
    return n ? getH(n->left) - getH(n->right) : 0;
}

static OsAVLNode* createNode(int key) {
    OsAVLNode *n = (OsAVLNode*)malloc(sizeof(OsAVLNode));
    n->key = key;
    n->height = 1;
    n->size = 1;
    n->left = n->right = NULL;
    return n;
}

static OsAVLNode* rotateRight(OsAVLNode *z) {
    OsAVLNode *y = z->left;
    OsAVLNode *T3 = y->right;
    y->right = z;
    z->left = T3;
    updateStats(z); // Child z MUST update BEFORE parent y!
    updateStats(y);
    return y;
}

static OsAVLNode* rotateLeft(OsAVLNode *z) {
    OsAVLNode *y = z->right;
    OsAVLNode *T2 = y->left;
    y->left = z;
    z->right = T2;
    updateStats(z); // Child z MUST update BEFORE parent y!
    updateStats(y);
    return y;
}

OsAVLNode* insertOsAVL(OsAVLNode *node, int key) {
    if (!node) return createNode(key);
    if (key < node->key) node->left = insertOsAVL(node->left, key);
    else if (key > node->key) node->right = insertOsAVL(node->right, key);
    else return node;

    updateStats(node);
    int bf = getBF(node);

    if (bf > 1 && key < node->left->key) return rotateRight(node);
    if (bf < -1 && key > node->right->key) return rotateLeft(node);
    if (bf > 1 && key > node->left->key) {
        node->left = rotateLeft(node->left);
        return rotateRight(node);
    }
    if (bf < -1 && key < node->right->key) {
        node->right = rotateRight(node->right);
        return rotateLeft(node);
    }
    return node;
}

// 1-indexed O(log N) k-th Smallest Element
int kthSmallest(const OsAVLNode *root, int k) {
    if (!root || k < 1 || k > getSize(root)) return -1;
    int leftSize = getSize(root->left);
    int currRank = leftSize + 1;
    if (k == currRank) return root->key;
    if (k < currRank) return kthSmallest(root->left, k);
    return kthSmallest(root->right, k - currRank);
}

// 1-indexed Rank (count of keys <= target) in O(log N)
int getRank(const OsAVLNode *root, int target) {
    if (!root) return 0;
    if (target < root->key) return getRank(root->left, target);
    if (target == root->key) return getSize(root->left) + 1;
    return getSize(root->left) + 1 + getRank(root->right, target);
}

// Count keys inside inclusive [L, R] in O(log N)
int countInRange(const OsAVLNode *root, int L, int R) {
    return getRank(root, R) - getRank(root, L - 1);
}

static void freeTree(OsAVLNode *n) {
    if (!n) return;
    freeTree(n->left);
    freeTree(n->right);
    free(n);
}

int main(void) {
    int keys[] = {50, 20, 70, 10, 30, 60, 80, 25, 40};
    OsAVLNode *root = NULL;
    for (int i = 0; i < 9; i++) root = insertOsAVL(root, keys[i]);

    printf("Root=%d, Total Size=%d\n", root->key, root->size);
    printf("3rd smallest = %d\n", kthSmallest(root, 3));
    printf("6th smallest = %d\n", kthSmallest(root, 6));
    printf("Rank of 60   = %d\n", getRank(root, 60));
    printf("Keys in [25, 70] = %d\n", countInRange(root, 25, 70));

    freeTree(root);
    return 0;
}
