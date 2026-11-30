/**
 * ============================================================================
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)
 * Mentor: Sukanta Hui
 * Topic: Tree Serialization & Deserialization: Encoding binary trees to text
 *        streams and reconstructing pointer hierarchies
 * Module: Binary Trees, BST & AVL Self-Balancing Trees
 * ============================================================================
 */

#include <limits.h>
#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct TreeNode {
    int data;
    struct TreeNode *left;
    struct TreeNode *right;
} TreeNode;

/* Dynamic string buffer for zero-truncation serialization */
typedef struct {
    char *data;
    size_t len;
    size_t cap;
} StrBuf;

static void sbInit(StrBuf *sb) {
    sb->cap = 64;
    sb->len = 0;
    sb->data = (char *)malloc(sb->cap);
    if (!sb->data) {
        fprintf(stderr, "Fatal: Out of memory in sbInit\n");
        exit(EXIT_FAILURE);
    }
    sb->data[0] = '\0';
}

static void sbEnsure(StrBuf *sb, size_t extra) {
    if (sb->len + extra + 1 <= sb->cap) {
        return;
    }
    size_t newCap = sb->cap;
    while (sb->len + extra + 1 > newCap) {
        newCap *= 2;
    }
    char *resized = (char *)realloc(sb->data, newCap);
    if (!resized) {
        free(sb->data);
        fprintf(stderr, "Fatal: Out of memory in sbEnsure\n");
        exit(EXIT_FAILURE);
    }
    sb->data = resized;
    sb->cap = newCap;
}

static void sbAppendStr(StrBuf *sb, const char *s) {
    size_t slen = strlen(s);
    sbEnsure(sb, slen);
    memcpy(sb->data + sb->len, s, slen + 1);
    sb->len += slen;
}

static void sbAppendInt(StrBuf *sb, int val) {
    char numBuf[32];
    snprintf(numBuf, sizeof(numBuf), "%d", val);
    sbAppendStr(sb, numBuf);
}

static TreeNode *createNode(int data) {
    TreeNode *node = (TreeNode *)malloc(sizeof(*node));
    if (!node) {
        fprintf(stderr, "Fatal: Out of memory in createNode\n");
        exit(EXIT_FAILURE);
    }
    node->data = data;
    node->left = NULL;
    node->right = NULL;
    return node;
}

/* Post-order cleanup: children freed before parent; root set to NULL */
static void freeTree(TreeNode **rootRef) {
    if (!rootRef || !*rootRef) {
        return;
    }
    freeTree(&((*rootRef)->left));
    freeTree(&((*rootRef)->right));
    free(*rootRef);
    *rootRef = NULL;
}

/* --------------------------------------------------------------------------
 * 1. PREORDER + '#' NULL-MARKER SERIALIZATION (O(N) Time, O(H) Stack)
 * -------------------------------------------------------------------------- */
static void serializePreorderHelper(const TreeNode *root, StrBuf *sb) {
    if (sb->len > 0) {
        sbAppendStr(sb, ",");
    }
    if (!root) {
        sbAppendStr(sb, "#");
        return;
    }
    sbAppendInt(sb, root->data);
    serializePreorderHelper(root->left, sb);
    serializePreorderHelper(root->right, sb);
}

static char *serializePreorder(const TreeNode *root) {
    StrBuf sb;
    sbInit(&sb);
    serializePreorderHelper(root, &sb);
    return sb.data; /* Caller owns heap string and must free() */
}

/* --------------------------------------------------------------------------
 * 2. PREORDER + '#' NULL-MARKER DESERIALIZATION (O(N) Time, O(H) Stack)
 *    Notice cursor is passed as `const char **` so recursive calls advance
 *    the single shared stream position across left and right subtrees.
 * -------------------------------------------------------------------------- */
static TreeNode *deserializePreorderHelper(const char **cursor, bool *ok) {
    if (!cursor || !*cursor || **cursor == '\0') {
        *ok = false;
        return NULL;
    }

    if (**cursor == '#') {
        const char next = *(*cursor + 1);
        if (next != ',' && next != '\0') {
            *ok = false;
            return NULL;
        }
        *cursor += (next == ',') ? 2 : 1;
        return NULL;
    }

    char *endPtr = NULL;
    long parsed = strtol(*cursor, &endPtr, 10);
    if (endPtr == *cursor || (*endPtr != ',' && *endPtr != '\0') ||
        parsed < INT_MIN || parsed > INT_MAX) {
        *ok = false;
        return NULL;
    }

    *cursor = (*endPtr == ',') ? (endPtr + 1) : endPtr;

    TreeNode *node = createNode((int)parsed);
    node->left = deserializePreorderHelper(cursor, ok);
    if (!*ok) {
        freeTree(&node);
        return NULL;
    }
    node->right = deserializePreorderHelper(cursor, ok);
    if (!*ok) {
        freeTree(&node);
        return NULL;
    }
    return node;
}

static TreeNode *deserializePreorder(const char *stream, bool *validOut) {
    if (!stream || *stream == '\0') {
        if (validOut) *validOut = false;
        return NULL;
    }
    bool ok = true;
    const char *cursor = stream;
    TreeNode *root = deserializePreorderHelper(&cursor, &ok);

    /* Reject streams with leftover unconsumed tokens */
    if (!ok || *cursor != '\0') {
        freeTree(&root);
        if (validOut) *validOut = false;
        return NULL;
    }
    if (validOut) *validOut = true;
    return root;
}

/* --------------------------------------------------------------------------
 * 3. BONUS COMPARISON: LEVEL-ORDER (BFS) SERIALIZATION WITH '#' MARKERS
 * -------------------------------------------------------------------------- */
static char *serializeLevelOrder(const TreeNode *root) {
    StrBuf sb;
    sbInit(&sb);

    size_t qCap = 16;
    size_t head = 0, tail = 0;
    const TreeNode **queue = (const TreeNode **)malloc(qCap * sizeof(*queue));
    if (!queue) {
        free(sb.data);
        exit(EXIT_FAILURE);
    }

    queue[tail++] = root;
    while (head < tail) {
        const TreeNode *curr = queue[head++];
        if (sb.len > 0) {
            sbAppendStr(&sb, ",");
        }
        if (!curr) {
            sbAppendStr(&sb, "#");
            continue;
        }
        sbAppendInt(&sb, curr->data);

        if (tail + 2 > qCap) {
            qCap *= 2;
            const TreeNode **resized =
                (const TreeNode **)realloc(queue, qCap * sizeof(*queue));
            if (!resized) {
                free(queue);
                free(sb.data);
                exit(EXIT_FAILURE);
            }
            queue = resized;
        }
        queue[tail++] = curr->left;
        queue[tail++] = curr->right;
    }

    free(queue);
    return sb.data;
}

/* --------------------------------------------------------------------------
 * 4. STRUCTURAL & DATA VERIFICATION HELPERS
 * -------------------------------------------------------------------------- */
static bool areTreesIdentical(const TreeNode *a, const TreeNode *b) {
    if (!a && !b) return true;
    if (!a || !b) return false;
    return (a->data == b->data) &&
           areTreesIdentical(a->left, b->left) &&
           areTreesIdentical(a->right, b->right);
}

static void printInorder(const TreeNode *root) {
    if (!root) return;
    printInorder(root->left);
    printf("%d ", root->data);
    printInorder(root->right);
}

static void runRoundTripTest(const char *label, const TreeNode *original) {
    char *preorderStream = serializePreorder(original);
    char *bfsStream = serializeLevelOrder(original);

    bool ok = false;
    TreeNode *rebuilt = deserializePreorder(preorderStream, &ok);
    bool match = ok && areTreesIdentical(original, rebuilt);

    printf("[%s]\n", label);
    printf("  Preorder + '#' stream : %s\n", preorderStream);
    printf("  LevelOrder + '#'      : %s\n", bfsStream);
    printf("  Rebuilt Inorder       : ");
    if (!rebuilt) {
        printf("(empty)\n");
    } else {
        printInorder(rebuilt);
        printf("\n");
    }
    printf("  Exact Structure Match : %s\n\n", match ? "PASS (100% identical)" : "FAIL");

    free(preorderStream);
    free(bfsStream);
    freeTree(&rebuilt);
}

int main(void) {
    printf("=================================================================\n");
    printf("     CODER & ACCOTAX - TREE SERIALIZATION & DESERIALIZATION      \n");
    printf("     Mentor: Sukanta Hui · Barrackpore Lab Demonstration         \n");
    printf("=================================================================\n\n");

    /* Case 1: Asymmetric Binary Tree:
     *          40
     *        /    \
     *      20      60
     *     /  \       \
     *   10    30      70
     */
    TreeNode *t1 = createNode(40);
    t1->left = createNode(20);
    t1->right = createNode(60);
    t1->left->left = createNode(10);
    t1->left->right = createNode(30);
    t1->right->right = createNode(70);
    runRoundTripTest("Case 1: Asymmetric Binary Tree (6 nodes -> 7 '#' markers)", t1);
    freeTree(&t1);

    /* Case 2: Negative Keys & Duplicate Values */
    TreeNode *t2 = createNode(-15);
    t2->left = createNode(25);
    t2->left->right = createNode(25);
    t2->right = createNode(-15);
    runRoundTripTest("Case 2: Negative Keys & Duplicate Values", t2);
    freeTree(&t2);

    /* Case 3: Right-Skewed Chain */
    TreeNode *t3 = createNode(1);
    t3->right = createNode(2);
    t3->right->right = createNode(3);
    runRoundTripTest("Case 3: Right-Skewed Chain (1 -> 2 -> 3)", t3);
    freeTree(&t3);

    /* Case 4: Empty Tree (NULL) */
    runRoundTripTest("Case 4: Empty Tree (NULL)", NULL);

    /* Case 5: Malformed Stream Safety Check */
    const char *badStream = "10,20,#";
    bool ok = true;
    TreeNode *badTree = deserializePreorder(badStream, &ok);
    printf("[Case 5: Malformed Stream Guard]\n");
    printf("  Input stream : \"%s\"\n", badStream);
    printf("  Result       : %s (partial heap nodes cleanly freed)\n\n",
           (!ok && badTree == NULL) ? "SAFELY REJECTED" : "ERROR");

    return 0;
}
