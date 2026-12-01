/*
 * ============================================================================
 * Topic 7: BST General — Structure, Invariants, Skewness & Validation in C
 * Coder & AccoTax, Barrackpore | Mentor: Sukanta Hui
 * ============================================================================
 * Demonstrates:
 *   1. Standard 24-byte 64-bit BSTNode struct layout
 *   2. Validating a Binary Tree using [minBound, maxBound] range constraints
 *      (Catching the classic "60 inside 50's left subtree" trap!)
 *   3. Naive local check pitfall vs True global subtree bound check
 *   4. Measuring Tree Height & Balanced vs Skewed degradation
 *   5. Inorder Traversal proving strict ascending order
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <limits.h>
#include <stdbool.h>

typedef struct BSTNode {
    int data;
    struct BSTNode *left;
    struct BSTNode *right;
} BSTNode;

BSTNode *createNode(int value) {
    BSTNode *node = (BSTNode *)malloc(sizeof(BSTNode));
    if (!node) {
        fprintf(stderr, "Memory allocation failed!\n");
        exit(EXIT_FAILURE);
    }
    node->data = value;
    node->left = NULL;
    node->right = NULL;
    return node;
}

/*
 * CORRECT Global Range Validation: O(N) time, O(h) stack space
 * Every node must satisfy: minBound < node->data < maxBound
 */
bool isValidBSTHelper(BSTNode *root, long minBound, long maxBound) {
    if (root == NULL) return true;

    if (root->data <= minBound || root->data >= maxBound) {
        printf("  [VIOLATION] Node %d breaks range (%ld, %ld)!\n",
               root->data, minBound, maxBound);
        return false;
    }

    return isValidBSTHelper(root->left, minBound, (long)root->data) &&
           isValidBSTHelper(root->right, (long)root->data, maxBound);
}

bool isValidBST(BSTNode *root) {
    return isValidBSTHelper(root, LONG_MIN, LONG_MAX);
}

int treeHeight(BSTNode *root) {
    if (root == NULL) return 0; /* 1-based node height (0 edges for NULL) */
    int lh = treeHeight(root->left);
    int rh = treeHeight(root->right);
    return 1 + (lh > rh ? lh : rh);
}

int countNodes(BSTNode *root) {
    if (root == NULL) return 0;
    return 1 + countNodes(root->left) + countNodes(root->right);
}

void inorder(BSTNode *root) {
    if (!root) return;
    inorder(root->left);
    printf("%d ", root->data);
    inorder(root->right);
}

void freeTree(BSTNode *root) {
    if (!root) return;
    freeTree(root->left);
    freeTree(root->right);
    free(root);
}

int main(void) {
    printf("=== BST GENERAL INVARIANTS & VALIDATION DEMO ===\n");
    printf("sizeof(BSTNode) on this machine: %zu bytes\n\n", sizeof(BSTNode));

    /* 1. Balanced Valid BST */
    BSTNode *validRoot = createNode(50);
    validRoot->left = createNode(30);
    validRoot->right = createNode(70);
    validRoot->left->left = createNode(20);
    validRoot->left->right = createNode(40);
    validRoot->right->left = createNode(60);
    validRoot->right->right = createNode(80);

    printf("1) Balanced Tree -> Nodes=%d, Height=%d\n",
           countNodes(validRoot), treeHeight(validRoot));
    printf("   Inorder: "); inorder(validRoot); printf("\n");
    printf("   Valid BST? %s\n\n", isValidBST(validRoot) ? "YES (Valid!)" : "NO");

    /* 2. Classic Exam Trap: Locally valid at 30, globally INVALID at 50! */
    BSTNode *trapRoot = createNode(50);
    trapRoot->left = createNode(30);
    trapRoot->right = createNode(70);
    trapRoot->left->left = createNode(20);
    trapRoot->left->right = createNode(60); /* TRAP! 60 > 30, but 60 > 50! */

    printf("2) Classic Trap Tree (60 under 30 on left of 50):\n");
    printf("   Inorder: "); inorder(trapRoot); printf("\n");
    printf("   Valid BST? %s\n\n", isValidBST(trapRoot) ? "YES" : "NO (Rejected!)");

    /* 3. Right-Skewed Degenerate BST */
    BSTNode *skewed = createNode(10);
    skewed->right = createNode(20);
    skewed->right->right = createNode(30);
    skewed->right->right->right = createNode(40);
    printf("3) Skewed Chain [10->20->30->40] -> Nodes=%d, Height=%d (Worst-case O(N)!)\n",
           countNodes(skewed), treeHeight(skewed));
    printf("   Valid BST? %s\n", isValidBST(skewed) ? "YES (Valid, but Unbalanced)" : "NO");

    freeTree(validRoot);
    freeTree(trapRoot);
    freeTree(skewed);
    return 0;
}
