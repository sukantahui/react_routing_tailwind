/*
 * ============================================================================
 * Topic 7: BST Node Deletion - All Possible Combinations in C
 * Coder & AccoTax, Barrackpore | Mentor: Sukanta Hui
 * ============================================================================
 * Demonstrates EVERY structural deletion case in a Binary Search Tree:
 *   Combo 1: Key Not Found / Empty Tree (NULL safety)
 *   Combo 2: Deleting the ONLY node in the tree (Root becomes NULL)
 *   Combo 3: Leaf Node (0 children)
 *   Combo 4: Single Left Child (1 child - Left only, including Root)
 *   Combo 5: Single Right Child (1 child - Right only, including Root)
 *   Combo 6: Two Children - Immediate Inorder Successor (succ == root->right)
 *   Combo 7: Two Children - Deep Inorder Successor WITH a Right Child!
 *   Combo 8: Two Children - Inorder Predecessor (Mirror strategy, left max)
 *
 * Notice how the recursive `deleteBST` handles Combos 1-7 cleanly in one unified
 * function, and `deleteBSTPredecessor` demonstrates Combo 8!
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>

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

BSTNode *insertBST(BSTNode *root, int key) {
    if (root == NULL) return createNode(key);
    if (key < root->data)
        root->left = insertBST(root->left, key);
    else if (key > root->data)
        root->right = insertBST(root->right, key);
    return root;
}

/* Smallest node in a subtree (used for Inorder Successor) */
BSTNode *findMin(BSTNode *node) {
    BSTNode *curr = node;
    while (curr != NULL && curr->left != NULL) {
        curr = curr->left;
    }
    return curr;
}

/* Largest node in a subtree (used for Inorder Predecessor) */
BSTNode *findMax(BSTNode *node) {
    BSTNode *curr = node;
    while (curr != NULL && curr->right != NULL) {
        curr = curr->right;
    }
    return curr;
}

/*
 * Standard Recursive BST Deletion using Inorder Successor
 * Handles ALL 7 primary structural combinations safely.
 */
BSTNode *deleteBSTSuccessor(BSTNode *root, int key) {
    /* Combo 1: Empty tree or Key Not Found */
    if (root == NULL) {
        printf("  [Info] Key %d not found (reached NULL).\n", key);
        return NULL;
    }

    if (key < root->data) {
        root->left = deleteBSTSuccessor(root->left, key);
    } else if (key > root->data) {
        root->right = deleteBSTSuccessor(root->right, key);
    } else {
        /* Target node found! Check degree (0, 1, or 2 children) */

        /* Combo 2 & 3: Leaf node (0 children) -> free & return NULL */
        /* Note: Combined cleanly with Combo 4/5 below: */
        if (root->left == NULL) {
            /* Covers BOTH 0 children (temp is NULL) AND Right-child-only (Combo 5)! */
            BSTNode *temp = root->right;
            free(root);
            return temp;
        }
        if (root->right == NULL) {
            /* Covers Left-child-only (Combo 4)! */
            BSTNode *temp = root->left;
            free(root);
            return temp;
        }

        /*
         * Combo 6 & 7: Node has TWO children.
         * Find Inorder Successor (smallest key in right subtree).
         * By definition, succ->left is ALWAYS NULL, though succ->right may exist!
         */
        BSTNode *succ = findMin(root->right);
        printf("  [Case 3 - Successor] Replacing %d with Inorder Successor %d\n",
               root->data, succ->data);

        /* Step 1: Copy successor key into target node */
        root->data = succ->data;

        /* Step 2: Recursively delete the original successor node (Combo 3 or 5) */
        root->right = deleteBSTSuccessor(root->right, succ->data);
    }
    return root;
}

/*
 * Alternative: Recursive BST Deletion using Inorder Predecessor (Combo 8)
 */
BSTNode *deleteBSTPredecessor(BSTNode *root, int key) {
    if (root == NULL) return NULL;

    if (key < root->data) {
        root->left = deleteBSTPredecessor(root->left, key);
    } else if (key > root->data) {
        root->right = deleteBSTPredecessor(root->right, key);
    } else {
        if (root->left == NULL) {
            BSTNode *temp = root->right;
            free(root);
            return temp;
        }
        if (root->right == NULL) {
            BSTNode *temp = root->left;
            free(root);
            return temp;
        }

        BSTNode *pred = findMax(root->left);
        printf("  [Case 3 - Predecessor] Replacing %d with Inorder Predecessor %d\n",
               root->data, pred->data);
        root->data = pred->data;
        root->left = deleteBSTPredecessor(root->left, pred->data);
    }
    return root;
}

void inorder(BSTNode *root) {
    if (!root) return;
    inorder(root->left);
    printf("%d ", root->data);
    inorder(root->right);
}

void printState(const char *label, BSTNode *root) {
    printf("%-42s | Inorder: [ ", label);
    inorder(root);
    printf("]\n");
}

void freeTree(BSTNode *root) {
    if (!root) return;
    freeTree(root->left);
    freeTree(root->right);
    free(root);
}

int main(void) {
    BSTNode *root = NULL;
    int keys[] = {50, 30, 70, 20, 40, 60, 80, 55, 58, 35};
    int n = sizeof(keys) / sizeof(keys[0]);

    for (int i = 0; i < n; i++) {
        root = insertBST(root, keys[i]);
    }

    printf("=== BST NODE DELETION: ALL COMBINATIONS DEMO ===\n\n");
    printState("Initial BST", root);

    /* Combo 1: Missing Key */
    printf("\n1) Delete 999 (Key Not Found):\n");
    root = deleteBSTSuccessor(root, 999);
    printState("After delete(999)", root);

    /* Combo 3: Leaf Node */
    printf("\n2) Delete 20 (Case 1: Leaf Node):\n");
    root = deleteBSTSuccessor(root, 20);
    printState("After delete(20)", root);

    /* Combo 4: Single Left Child (40 has left child 35) */
    printf("\n3) Delete 40 (Case 2A: Single Left Child 35):\n");
    root = deleteBSTSuccessor(root, 40);
    printState("After delete(40)", root);

    /* Combo 7: Two Children where Deep Successor (55) has Right Child (58)! */
    printf("\n4) Delete 50 (Case 3: Deep Successor 55 has Right Child 58!):\n");
    root = deleteBSTSuccessor(root, 50);
    printState("After delete(50) via Successor", root);

    /* Combo 8: Two Children via Predecessor */
    printf("\n5) Delete 55 (Root) via Inorder Predecessor (35):\n");
    root = deleteBSTPredecessor(root, 55);
    printState("After delete(55) via Predecessor", root);

    freeTree(root);
    return 0;
}
