/**
 * ============================================================================
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)
 * Mentor: Sukanta Hui
 * Topic 3: AVL Self-Balancing Trees - Balance Factor, Single (LL, RR) & Double (LR, RL) Rotations
 * Module: Binary Trees, BST & AVL Self-Balancing Trees
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

/* Convention: height(NULL) = 0, leaf height = 1, BF = height(left) - height(right) */
typedef struct AVLNode {
    int key;
    int height;
    struct AVLNode* left;
    struct AVLNode* right;
} AVLNode;

static int maxInt(int a, int b) {
    return (a > b) ? a : b;
}

static int getHeight(const AVLNode* node) {
    return (node != NULL) ? node->height : 0;
}

static int getBalanceFactor(const AVLNode* node) {
    if (node == NULL) {
        return 0;
    }
    return getHeight(node->left) - getHeight(node->right);
}

static void updateHeight(AVLNode* node) {
    if (node != NULL) {
        node->height = 1 + maxInt(getHeight(node->left), getHeight(node->right));
    }
}

static AVLNode* createAVLNode(int key) {
    AVLNode* node = (AVLNode*)malloc(sizeof(*node));
    if (node == NULL) {
        fprintf(stderr, "Error: Out of heap memory while allocating key %d\n", key);
        exit(EXIT_FAILURE);
    }
    node->key = key;
    node->height = 1;
    node->left = NULL;
    node->right = NULL;
    return node;
}

/**
 * Right Rotation (Fixes LL Imbalance at z)
 *        z                    y
 *       / \                  / \
 *      y   T4    ----->     x   z
 *     / \                      / \
 *    x   T3                   T3  T4
 */
static AVLNode* rotateRight(AVLNode* z) {
    AVLNode* y = z->left;
    AVLNode* T3 = y->right;

    /* Perform pointer rotation */
    y->right = z;
    z->left = T3;

    /* Update heights bottom-up: z first, then new subtree root y */
    updateHeight(z);
    updateHeight(y);

    return y;
}

/**
 * Left Rotation (Fixes RR Imbalance at z)
 *      z                      y
 *     / \                    / \
 *    T1  y      ----->      z   x
 *       / \                / \
 *      T2  x              T1  T2
 */
static AVLNode* rotateLeft(AVLNode* z) {
    AVLNode* y = z->right;
    AVLNode* T2 = y->left;

    /* Perform pointer rotation */
    y->left = z;
    z->right = T2;

    /* Update heights bottom-up: z first, then new subtree root y */
    updateHeight(z);
    updateHeight(y);

    return y;
}

/**
 * Double Rotation: LR (Left Rotate left child, then Right Rotate z)
 */
static AVLNode* rotateLeftRight(AVLNode* z) {
    z->left = rotateLeft(z->left);
    return rotateRight(z);
}

/**
 * Double Rotation: RL (Right Rotate right child, then Left Rotate z)
 */
static AVLNode* rotateRightLeft(AVLNode* z) {
    z->right = rotateRight(z->right);
    return rotateLeft(z);
}

static AVLNode* insertAVL(AVLNode* node, int key, bool verbose) {
    /* 1. Standard BST Insertion */
    if (node == NULL) {
        return createAVLNode(key);
    }

    if (key < node->key) {
        node->left = insertAVL(node->left, key, verbose);
    } else if (key > node->key) {
        node->right = insertAVL(node->right, key, verbose);
    } else {
        /* Duplicate keys are not inserted in standard AVL */
        return node;
    }

    /* 2. Update height of this ancestor node */
    updateHeight(node);

    /* 3. Compute Balance Factor = height(left) - height(right) */
    int bf = getBalanceFactor(node);

    /* 4. Check the 4 imbalance cases */

    /* Case 1: Left-Left (LL) */
    if (bf > 1 && key < node->left->key) {
        if (verbose) {
            printf("  [LL Imbalance at %d (BF=%+d)] -> Applying Single Right Rotation\n", node->key, bf);
        }
        return rotateRight(node);
    }

    /* Case 2: Right-Right (RR) */
    if (bf < -1 && key > node->right->key) {
        if (verbose) {
            printf("  [RR Imbalance at %d (BF=%+d)] -> Applying Single Left Rotation\n", node->key, bf);
        }
        return rotateLeft(node);
    }

    /* Case 3: Left-Right (LR) */
    if (bf > 1 && key > node->left->key) {
        if (verbose) {
            printf("  [LR Imbalance at %d (BF=%+d)] -> Applying Double Rotation (Left on %d, then Right on %d)\n",
                   node->key, bf, node->left->key, node->key);
        }
        return rotateLeftRight(node);
    }

    /* Case 4: Right-Left (RL) */
    if (bf < -1 && key < node->right->key) {
        if (verbose) {
            printf("  [RL Imbalance at %d (BF=%+d)] -> Applying Double Rotation (Right on %d, then Left on %d)\n",
                   node->key, bf, node->right->key, node->key);
        }
        return rotateRightLeft(node);
    }

    return node;
}

static void printPreorderWithBF(const AVLNode* root) {
    if (root == NULL) {
        return;
    }
    printf("%d(h=%d,BF=%+d) ", root->key, root->height, getBalanceFactor(root));
    printPreorderWithBF(root->left);
    printPreorderWithBF(root->right);
}

static void printInorder(const AVLNode* root) {
    if (root == NULL) {
        return;
    }
    printInorder(root->left);
    printf("%d ", root->key);
    printInorder(root->right);
}

static bool verifyAVLInvariant(const AVLNode* root) {
    if (root == NULL) {
        return true;
    }
    int bf = getBalanceFactor(root);
    if (bf < -1 || bf > 1) {
        return false;
    }
    if (root->left != NULL && root->left->key >= root->key) {
        return false;
    }
    if (root->right != NULL && root->right->key <= root->key) {
        return false;
    }
    return verifyAVLInvariant(root->left) && verifyAVLInvariant(root->right);
}

static void freeAVLTree(AVLNode* root) {
    if (root == NULL) {
        return;
    }
    freeAVLTree(root->left);
    freeAVLTree(root->right);
    free(root);
}

static void runCaseDemo(const char* label, const int keys[], int count) {
    AVLNode* root = NULL;
    printf("--- %s ---\n", label);
    printf("Inserting sequence: ");
    for (int i = 0; i < count; i++) {
        printf("%d ", keys[i]);
    }
    printf("\n");

    for (int i = 0; i < count; i++) {
        root = insertAVL(root, keys[i], true);
    }

    printf("Preorder (key, h, BF): ");
    printPreorderWithBF(root);
    printf("\nInorder (sorted check): ");
    printInorder(root);
    printf("\nAVL & BST Invariant Valid: %s\n\n", verifyAVLInvariant(root) ? "YES" : "NO");

    freeAVLTree(root);
}

int main(void) {
    printf("=================================================================\n");
    printf("   CODER & ACCOTAX - AVL SELF-BALANCING TREES & ROTATIONS IN C   \n");
    printf("   Mentor: Sukanta Hui · Barrackpore Lab Demonstration           \n");
    printf("=================================================================\n\n");

    /* 1. Demonstrate all 4 classic imbalance & rotation cases */
    const int llKeys[] = {30, 20, 10};
    runCaseDemo("Case 1: LL Imbalance (Single Right Rotation)", llKeys, 3);

    const int rrKeys[] = {10, 20, 30};
    runCaseDemo("Case 2: RR Imbalance (Single Left Rotation)", rrKeys, 3);

    const int lrKeys[] = {30, 10, 20};
    runCaseDemo("Case 3: LR Imbalance (Left + Right Double Rotation)", lrKeys, 3);

    const int rlKeys[] = {10, 30, 20};
    runCaseDemo("Case 4: RL Imbalance (Right + Left Double Rotation)", rlKeys, 3);

    /* 2. Stress test: Sorted ascending insert (would degenerate to O(N) in plain BST) */
    const int sortedKeys[] = {10, 20, 30, 40, 50, 25, 35, 5, 15};
    int n = (int)(sizeof(sortedKeys) / sizeof(sortedKeys[0]));
    AVLNode* balanced = NULL;
    printf("--- Multi-Rotation Build (Mixed + Sequential Keys) ---\n");
    for (int i = 0; i < n; i++) {
        printf("Insert %d:\n", sortedKeys[i]);
        balanced = insertAVL(balanced, sortedKeys[i], true);
    }

    printf("Final Root: %d | Tree Height: %d\n", balanced->key, getHeight(balanced));
    printf("Final Preorder (key, h, BF): ");
    printPreorderWithBF(balanced);
    printf("\nFinal Inorder (sorted): ");
    printInorder(balanced);
    printf("\nAVL Invariant Verified: %s\n", verifyAVLInvariant(balanced) ? "PASS" : "FAIL");

    freeAVLTree(balanced);
    return 0;
}
