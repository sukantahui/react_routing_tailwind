/*
 * ============================================================================
 * Topic 9: BST Searching & Query Operations in C
 * Coder & AccoTax, Barrackpore | Mentor: Sukanta Hui
 * ============================================================================
 * Demonstrates:
 *   1. Iterative BST Search (O(h) time, O(1) space — production preferred)
 *   2. Recursive BST Search
 *   3. Finding Minimum (left-most node) & Maximum (right-most node)
 *   4. Finding Floor (largest <= key) & Ceil (smallest >= key)
 *   5. Counting comparisons on Hit vs Miss
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>

typedef struct BSTNode {
    int data;
    struct BSTNode *left;
    struct BSTNode *right;
} BSTNode;

BSTNode *createNode(int v) {
    BSTNode *n = (BSTNode *)malloc(sizeof(BSTNode));
    if (!n) exit(EXIT_FAILURE);
    n->data = v; n->left = n->right = NULL;
    return n;
}

BSTNode *insertBST(BSTNode *root, int key) {
    if (!root) return createNode(key);
    if (key < root->data) root->left = insertBST(root->left, key);
    else if (key > root->data) root->right = insertBST(root->right, key);
    return root;
}

/* Iterative Lookup: O(h) Time, O(1) Auxiliary Space */
BSTNode *searchIterative(BSTNode *root, int key, int *comparisons) {
    BSTNode *curr = root;
    *comparisons = 0;

    while (curr != NULL) {
        (*comparisons)++;
        if (key == curr->data) {
            return curr; /* HIT! */
        } else if (key < curr->data) {
            curr = curr->left;
        } else {
            curr = curr->right;
        }
    }
    return NULL; /* MISS! Reached NULL */
}

/* Recursive Lookup */
BSTNode *searchRecursive(BSTNode *root, int key) {
    if (root == NULL || root->data == key) return root;
    if (key < root->data) return searchRecursive(root->left, key);
    return searchRecursive(root->right, key);
}

/* Minimum: slide LEFT until left == NULL */
BSTNode *findMin(BSTNode *root) {
    if (!root) return NULL;
    while (root->left != NULL) root = root->left;
    return root;
}

/* Maximum: slide RIGHT until right == NULL */
BSTNode *findMax(BSTNode *root) {
    if (!root) return NULL;
    while (root->right != NULL) root = root->right;
    return root;
}

/* Floor(key): largest value <= key (returns NULL if all keys > key) */
BSTNode *findFloor(BSTNode *root, int key) {
    BSTNode *curr = root;
    BSTNode *floorNode = NULL;
    while (curr != NULL) {
        if (curr->data == key) return curr;
        if (curr->data < key) {
            floorNode = curr;   /* Valid candidate! Look for an even closer larger one on right */
            curr = curr->right;
        } else {
            curr = curr->left;
        }
    }
    return floorNode;
}

/* Ceil(key): smallest value >= key (returns NULL if all keys < key) */
BSTNode *findCeil(BSTNode *root, int key) {
    BSTNode *curr = root;
    BSTNode *ceilNode = NULL;
    while (curr != NULL) {
        if (curr->data == key) return curr;
        if (curr->data > key) {
            ceilNode = curr;    /* Valid candidate! Look for a tighter smaller one on left */
            curr = curr->left;
        } else {
            curr = curr->right;
        }
    }
    return ceilNode;
}

void freeTree(BSTNode *r) {
    if (!r) return;
    freeTree(r->left);
    freeTree(r->right);
    free(r);
}

int main(void) {
    BSTNode *root = NULL;
    int keys[] = {50, 30, 70, 20, 40, 60, 80, 55};
    for (int i = 0; i < 8; i++) root = insertBST(root, keys[i]);

    int comps = 0;
    printf("=== BST SEARCHING & QUERY OPERATIONS DEMO ===\n\n");

    BSTNode *hit = searchIterative(root, 55, &comps);
    printf("Search(55): %s in %d comparisons\n", hit ? "FOUND" : "NOT FOUND", comps);

    BSTNode *miss = searchIterative(root, 65, &comps);
    printf("Search(65): %s in %d comparisons (terminated at NULL)\n",
           miss ? "FOUND" : "NOT FOUND", comps);

    printf("Minimum Key: %d\n", findMin(root)->data);
    printf("Maximum Key: %d\n", findMax(root)->data);

    BSTNode *fl = findFloor(root, 58);
    BSTNode *cl = findCeil(root, 58);
    printf("For query x = 58 -> Floor = %d, Ceil = %d\n",
           fl ? fl->data : -1, cl ? cl->data : -1);

    freeTree(root);
    return 0;
}
