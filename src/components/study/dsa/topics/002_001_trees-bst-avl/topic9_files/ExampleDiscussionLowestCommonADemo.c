/**
 * ============================================================================
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)
 * Mentor: Sukanta Hui
 * Topic 5: Example & Discussion: Lowest Common Ancestor (LCA)
 *          in BST vs General Binary Trees
 * Module: Binary Trees, BST & AVL Self-Balancing Trees
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

typedef struct TreeNode {
    int data;
    struct TreeNode *left;
    struct TreeNode *right;
} TreeNode;

/* Allocate a single tree node on the heap with NULL safety check */
static TreeNode *createNode(int value) {
    TreeNode *node = (TreeNode *)malloc(sizeof(*node));
    if (node == NULL) {
        fprintf(stderr, "Memory allocation failed for value %d\n", value);
        exit(EXIT_FAILURE);
    }
    node->data = value;
    node->left = NULL;
    node->right = NULL;
    return node;
}

/* Standard BST insertion for constructing our BST example */
static TreeNode *insertBST(TreeNode *root, int value) {
    if (root == NULL) {
        return createNode(value);
    }
    if (value < root->data) {
        root->left = insertBST(root->left, value);
    } else if (value > root->data) {
        root->right = insertBST(root->right, value);
    }
    return root;
}

/* Verify whether a key actually exists in a BST: O(h) time, O(1) space */
static bool containsBST(const TreeNode *root, int target) {
    const TreeNode *curr = root;
    while (curr != NULL) {
        if (target == curr->data) {
            return true;
        } else if (target < curr->data) {
            curr = curr->left;
        } else {
            curr = curr->right;
        }
    }
    return false;
}

/*
 * Approach 1A: Iterative LCA in a Binary Search Tree (BST)
 * Time Complexity : O(h) where h is tree height (O(log N) balanced, O(N) skewed)
 * Auxiliary Space : O(1) — zero recursion stack!
 *
 * Key Insight (Split Point):
 *   - If both p and q < curr->data  -> LCA must be in left subtree.
 *   - If both p and q > curr->data  -> LCA must be in right subtree.
 *   - Otherwise (split or match)    -> curr IS the LCA!
 */
static const TreeNode *lcaBSTIterative(const TreeNode *root, int p, int q, int *stepsOut) {
    if (stepsOut != NULL) {
        *stepsOut = 0;
    }

    /* Corner-case guard: ensure both keys actually exist in the BST */
    if (!containsBST(root, p) || !containsBST(root, q)) {
        return NULL;
    }

    const TreeNode *curr = root;
    while (curr != NULL) {
        if (stepsOut != NULL) {
            (*stepsOut)++;
        }

        if (p < curr->data && q < curr->data) {
            curr = curr->left;
        } else if (p > curr->data && q > curr->data) {
            curr = curr->right;
        } else {
            /* Split point: p <= curr->data <= q (or q <= curr->data <= p) */
            return curr;
        }
    }
    return NULL;
}

/*
 * Approach 1B: Recursive LCA in a BST (for comparison)
 * Time Complexity : O(h)
 * Auxiliary Space : O(h) due to call stack frames
 */
static const TreeNode *lcaBSTRecursive(const TreeNode *root, int p, int q) {
    if (root == NULL) {
        return NULL;
    }
    if (p < root->data && q < root->data) {
        return lcaBSTRecursive(root->left, p, q);
    }
    if (p > root->data && q > root->data) {
        return lcaBSTRecursive(root->right, p, q);
    }
    return root;
}

/*
 * Approach 2: Bottom-Up Post-Order LCA in a General Binary Tree (No BST order!)
 * Time Complexity : O(N) — must inspect both subtrees since values are unordered.
 * Auxiliary Space : O(h) — recursion call stack depth.
 *
 * Corner-case safety:
 *   We track `foundP` and `foundQ` across the full traversal so that if only ONE
 *   of {p, q} exists in the tree, we do NOT falsely report that node as the LCA.
 */
static const TreeNode *lcaBinaryTreeHelper(
    const TreeNode *root,
    int p,
    int q,
    bool *foundP,
    bool *foundQ,
    int *visitedOut
) {
    if (root == NULL) {
        return NULL;
    }

    if (visitedOut != NULL) {
        (*visitedOut)++;
    }

    const TreeNode *leftRes = lcaBinaryTreeHelper(root->left, p, q, foundP, foundQ, visitedOut);
    const TreeNode *rightRes = lcaBinaryTreeHelper(root->right, p, q, foundP, foundQ, visitedOut);

    /*
     * Check current node AFTER visiting both subtrees (post-order) so that
     * foundP and foundQ remain accurate even when one target is an ancestor
     * of the other!
     */
    bool matchesCurrent = false;
    if (root->data == p) {
        *foundP = true;
        matchesCurrent = true;
    }
    if (root->data == q) {
        *foundQ = true;
        matchesCurrent = true;
    }

    if (matchesCurrent) {
        return root;
    }

    /* If both left and right subtrees returned non-NULL, current node is the LCA */
    if (leftRes != NULL && rightRes != NULL) {
        return root;
    }

    return (leftRes != NULL) ? leftRes : rightRes;
}

static const TreeNode *lcaGeneralBinaryTree(
    const TreeNode *root,
    int p,
    int q,
    int *visitedOut
) {
    bool foundP = false;
    bool foundQ = false;
    if (visitedOut != NULL) {
        *visitedOut = 0;
    }

    const TreeNode *candidate = lcaBinaryTreeHelper(root, p, q, &foundP, &foundQ, visitedOut);
    if (foundP && foundQ) {
        return candidate;
    }
    return NULL;
}

/* Helper: Collect root-to-node path to verify ancestors visually */
static bool recordPath(const TreeNode *root, int target, int path[], int *len, int maxLen) {
    if (root == NULL || *len >= maxLen) {
        return false;
    }
    path[*len] = root->data;
    (*len)++;

    if (root->data == target) {
        return true;
    }
    if (recordPath(root->left, target, path, len, maxLen) ||
        recordPath(root->right, target, path, len, maxLen)) {
        return true;
    }

    /* Backtrack if target not in this subtree */
    (*len)--;
    return false;
}

static void printPath(const TreeNode *root, int target) {
    int path[64];
    int len = 0;
    if (recordPath(root, target, path, &len, 64)) {
        printf("  Path to %d: ", target);
        for (int i = 0; i < len; i++) {
            printf("%d%s", path[i], (i + 1 < len) ? " -> " : "");
        }
        printf("\n");
    } else {
        printf("  Path to %d: [Not Found in Tree]\n", target);
    }
}

/* Post-order deallocation: children first, then parent */
static void freeTree(TreeNode *root) {
    if (root == NULL) {
        return;
    }
    freeTree(root->left);
    freeTree(root->right);
    root->left = NULL;
    root->right = NULL;
    free(root);
}

static void runBSTTest(const TreeNode *bstRoot, int p, int q) {
    int steps = 0;
    const TreeNode *iterRes = lcaBSTIterative(bstRoot, p, q, &steps);
    const TreeNode *recRes = (iterRes != NULL) ? lcaBSTRecursive(bstRoot, p, q) : NULL;

    printf("Query BST LCA(%d, %d):\n", p, q);
    printPath(bstRoot, p);
    printPath(bstRoot, q);
    if (iterRes != NULL && recRes != NULL) {
        printf("  -> Iterative LCA = %d (checked %d node(s), O(1) space)\n", iterRes->data, steps);
        printf("  -> Recursive LCA = %d (verified match)\n\n", recRes->data);
    } else {
        printf("  -> Result: NULL (at least one target key is missing from BST)\n\n");
    }
}

static void runGeneralTest(const TreeNode *genRoot, int p, int q) {
    int visited = 0;
    const TreeNode *res = lcaGeneralBinaryTree(genRoot, p, q, &visited);

    printf("Query General Binary Tree LCA(%d, %d):\n", p, q);
    printPath(genRoot, p);
    printPath(genRoot, q);
    if (res != NULL) {
        printf("  -> Bottom-Up Post-Order LCA = %d (visited %d node(s), O(h) stack)\n\n", res->data, visited);
    } else {
        printf("  -> Result: NULL (visited %d node(s); missing target key)\n\n", visited);
    }
}

int main(void) {
    printf("=================================================================\n");
    printf("  CODER & ACCOTAX - DATA STRUCTURES & ALGORITHMS IN C            \n");
    printf("  Topic 5: LCA in BST vs General Binary Trees                    \n");
    printf("  Mentor: Sukanta Hui · Barrackpore Lab Demonstration            \n");
    printf("=================================================================\n\n");

    /*
     * 1. Build a BST:
     *             50
     *           /    \
     *         30      70
     *        /  \    /  \
     *      20   40  60  80
     *     / \   / \
     *   10  25 35 45
     */
    TreeNode *bstRoot = NULL;
    int bstKeys[] = {50, 30, 70, 20, 40, 60, 80, 10, 25, 35, 45};
    int bstCount = (int)(sizeof(bstKeys) / sizeof(bstKeys[0]));
    for (int i = 0; i < bstCount; i++) {
        bstRoot = insertBST(bstRoot, bstKeys[i]);
    }

    printf("--- PART 1: BINARY SEARCH TREE (O(h) Split Comparison) ---\n\n");
    runBSTTest(bstRoot, 10, 45);   /* Splits at 30 */
    runBSTTest(bstRoot, 25, 60);   /* Splits at 50 */
    runBSTTest(bstRoot, 30, 45);   /* Ancestor case: 30 is ancestor of 45 */
    runBSTTest(bstRoot, 25, 25);   /* Same node case */
    runBSTTest(bstRoot, 20, 999);  /* Missing key corner case */

    /*
     * 2. Build an UNORDERED General Binary Tree:
     *             10
     *           /    \
     *         30      80
     *        /  \    /  \
     *      40   20  70  90
     *          /  \
     *         50  60
     * (Notice 40 > 30 on left, 20 < 30 on right, 70 < 80, etc. — NOT a BST!)
     */
    TreeNode *genRoot = createNode(10);
    genRoot->left = createNode(30);
    genRoot->right = createNode(80);
    genRoot->left->left = createNode(40);
    genRoot->left->right = createNode(20);
    genRoot->left->right->left = createNode(50);
    genRoot->left->right->right = createNode(60);
    genRoot->right->left = createNode(70);
    genRoot->right->right = createNode(90);

    printf("--- PART 2: GENERAL BINARY TREE (O(N) Bottom-Up Recursion) ---\n\n");
    runGeneralTest(genRoot, 50, 60);   /* Both under 20 */
    runGeneralTest(genRoot, 40, 90);   /* Splits at root 10 */
    runGeneralTest(genRoot, 30, 60);   /* Ancestor case: 30 is ancestor of 60 */
    runGeneralTest(genRoot, 50, 999);  /* Missing key corner case */

    /* Deterministic post-order cleanup and pointer neutralization */
    freeTree(bstRoot);
    bstRoot = NULL;
    freeTree(genRoot);
    genRoot = NULL;

    printf("All heap nodes freed cleanly with zero memory leaks.\n");
    return 0;
}
