/*
 * ============================================================================
 * Topic 8: BST Insertion — Recursive, Iterative & Input Order Impact in C
 * Coder & AccoTax, Barrackpore | Mentor: Sukanta Hui
 * ============================================================================
 * Demonstrates:
 *   1. Recursive BST Insert (clean, classic call-stack relinking)
 *   2. Iterative BST Insert (O(1) auxiliary space using parent/curr pointers)
 *   3. Why Insertion Order changes Tree Height (Balanced vs Skewed O(N))
 *   4. Safe Duplicate Key Handling (ignore vs count)
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>

typedef struct BSTNode {
    int data;
    int count; /* Supports frequency counting for duplicates if desired */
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
    node->count = 1;
    node->left = NULL;
    node->right = NULL;
    return node;
}

/*
 * METHOD 1: Recursive BST Insertion
 * Time: O(h), Space: O(h) recursion call stack
 */
BSTNode *insertRecursive(BSTNode *root, int key) {
    if (root == NULL) {
        return createNode(key); /* Found the exact empty leaf slot! */
    }

    if (key < root->data) {
        root->left = insertRecursive(root->left, key);
    } else if (key > root->data) {
        root->right = insertRecursive(root->right, key);
    } else {
        /* Duplicate key: either ignore or increment frequency count */
        root->count++;
        printf("  [Duplicate %d] Ignored duplicate placement; count=%d\n",
               key, root->count);
    }
    return root;
}

/*
 * METHOD 2: Iterative BST Insertion (Production O(1) Extra Space)
 * Uses a trailing `parent` pointer so we know where to attach once `curr` hits NULL.
 */
BSTNode *insertIterative(BSTNode *root, int key) {
    BSTNode *newNode = createNode(key);
    if (root == NULL) return newNode; /* Empty tree edge case */

    BSTNode *parent = NULL;
    BSTNode *curr = root;

    while (curr != NULL) {
        parent = curr;
        if (key < curr->data) {
            curr = curr->left;
        } else if (key > curr->data) {
            curr = curr->right;
        } else {
            /* Duplicate found -> free unused newNode and update count */
            curr->count++;
            free(newNode);
            return root;
        }
    }

    if (key < parent->data)
        parent->left = newNode;
    else
        parent->right = newNode;

    return root;
}

int height(BSTNode *root) {
    if (!root) return 0;
    int l = height(root->left), r = height(root->right);
    return 1 + (l > r ? l : r);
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
    int balancedOrder[] = {50, 30, 70, 20, 40, 60, 80};
    int sortedOrder[]   = {20, 30, 40, 50, 60, 70, 80};
    int n = 7;

    BSTNode *t1 = NULL;
    BSTNode *t2 = NULL;

    for (int i = 0; i < n; i++) {
        t1 = insertRecursive(t1, balancedOrder[i]);
        t2 = insertIterative(t2, sortedOrder[i]);
    }

    printf("=== BST INSERTION ORDER COMPARISON ===\n\n");
    printf("Tree 1 [Balanced input]: Height = %d | Inorder: ", height(t1));
    inorder(t1);
    printf("\n");

    printf("Tree 2 [Sorted input]  : Height = %d | Inorder: ", height(t2));
    inorder(t2);
    printf("\n");

    printf("\nNotice: Identical 7 keys, identical Inorder, yet Height is 3 vs 7!\n");

    /* Duplicate handling check */
    t1 = insertRecursive(t1, 40);

    freeTree(t1);
    freeTree(t2);
    return 0;
}
