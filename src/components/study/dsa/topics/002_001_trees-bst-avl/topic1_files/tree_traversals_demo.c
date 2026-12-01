/**
 * ============================================================================
 * Course: Data Structures & Algorithms in C
 * Mentor: Sukanta Hui (Coder & AccoTax, Barrackpore Lab)
 * Topic 1: Recursive & Iterative Traversals (DFS & BFS with Dynamic Queue)
 *
 * Compile: gcc -D__USE_MINGW_ANSI_STDIO=1 -Wall -Wextra -Werror tree_traversals_demo.c -o tree_traversals_demo
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

/* ----------------------------------------------------------------------------
 * 1. Binary Tree Node Definition & Lifecycle Helpers
 * ---------------------------------------------------------------------------- */
typedef struct TreeNode {
    int data;
    struct TreeNode *left;
    struct TreeNode *right;
} TreeNode;

TreeNode* createTreeNode(int value) {
    TreeNode *node = (TreeNode*)malloc(sizeof(TreeNode));
    if (!node) {
        fprintf(stderr, "Fatal: malloc failed for TreeNode(%d)\n", value);
        exit(EXIT_FAILURE);
    }
    node->data = value;
    node->left = NULL;
    node->right = NULL;
    return node;
}

/* Postorder cleanup guarantees children are freed before their parent */
void freeTree(TreeNode **rootRef) {
    if (!rootRef || *rootRef == NULL) return;
    freeTree(&((*rootRef)->left));
    freeTree(&((*rootRef)->right));
    free(*rootRef);
    *rootRef = NULL;
}

/* ----------------------------------------------------------------------------
 * 2. Dynamic Resizable Stack (for Iterative DFS Traversals)
 * ---------------------------------------------------------------------------- */
typedef struct {
    TreeNode **items;
    int top;
    int capacity;
} NodeStack;

NodeStack* createStack(int initialCapacity) {
    if (initialCapacity < 4) initialCapacity = 4;
    NodeStack *st = (NodeStack*)malloc(sizeof(NodeStack));
    if (!st) {
        fprintf(stderr, "Fatal: malloc failed for NodeStack\n");
        exit(EXIT_FAILURE);
    }
    st->items = (TreeNode**)malloc((size_t)initialCapacity * sizeof(TreeNode*));
    if (!st->items) {
        free(st);
        fprintf(stderr, "Fatal: malloc failed for stack buffer\n");
        exit(EXIT_FAILURE);
    }
    st->top = -1;
    st->capacity = initialCapacity;
    return st;
}

bool isStackEmpty(const NodeStack *st) {
    return st->top < 0;
}

void pushStack(NodeStack *st, TreeNode *node) {
    if (st->top + 1 >= st->capacity) {
        int newCap = st->capacity * 2;
        TreeNode **resized = (TreeNode**)realloc(st->items, (size_t)newCap * sizeof(TreeNode*));
        if (!resized) {
            fprintf(stderr, "Fatal: realloc failed while growing stack\n");
            exit(EXIT_FAILURE);
        }
        st->items = resized;
        st->capacity = newCap;
    }
    st->items[++(st->top)] = node;
}

TreeNode* popStack(NodeStack *st) {
    if (isStackEmpty(st)) return NULL;
    return st->items[(st->top)--];
}

TreeNode* peekStack(const NodeStack *st) {
    if (isStackEmpty(st)) return NULL;
    return st->items[st->top];
}

void freeStack(NodeStack **stRef) {
    if (!stRef || *stRef == NULL) return;
    free((*stRef)->items);
    (*stRef)->items = NULL;
    free(*stRef);
    *stRef = NULL;
}

/* ----------------------------------------------------------------------------
 * 3. Dynamic Linked-List Queue (for Level-Order / BFS Traversal)
 * ---------------------------------------------------------------------------- */
typedef struct QueueNode {
    TreeNode *treeNode;
    struct QueueNode *next;
} QueueNode;

typedef struct {
    QueueNode *front;
    QueueNode *rear;
    int size;
} DynamicQueue;

DynamicQueue* createQueue(void) {
    DynamicQueue *q = (DynamicQueue*)malloc(sizeof(DynamicQueue));
    if (!q) {
        fprintf(stderr, "Fatal: malloc failed for DynamicQueue\n");
        exit(EXIT_FAILURE);
    }
    q->front = NULL;
    q->rear = NULL;
    q->size = 0;
    return q;
}

bool isQueueEmpty(const DynamicQueue *q) {
    return q->front == NULL;
}

void enqueue(DynamicQueue *q, TreeNode *node) {
    if (!node) return;
    QueueNode *qNode = (QueueNode*)malloc(sizeof(QueueNode));
    if (!qNode) {
        fprintf(stderr, "Fatal: malloc failed for QueueNode\n");
        exit(EXIT_FAILURE);
    }
    qNode->treeNode = node;
    qNode->next = NULL;

    if (q->rear == NULL) {
        q->front = qNode;
        q->rear = qNode;
    } else {
        q->rear->next = qNode;
        q->rear = qNode;
    }
    q->size++;
}

TreeNode* dequeue(DynamicQueue *q) {
    if (isQueueEmpty(q)) return NULL;
    QueueNode *temp = q->front;
    TreeNode *result = temp->treeNode;
    q->front = q->front->next;
    if (q->front == NULL) {
        q->rear = NULL;
    }
    free(temp);
    q->size--;
    return result;
}

void freeQueue(DynamicQueue **qRef) {
    if (!qRef || *qRef == NULL) return;
    while (!isQueueEmpty(*qRef)) {
        dequeue(*qRef);
    }
    free(*qRef);
    *qRef = NULL;
}

/* ----------------------------------------------------------------------------
 * 4. Recursive DFS Traversals: Preorder, Inorder, Postorder
 * ---------------------------------------------------------------------------- */
void preorderRecursive(const TreeNode *root) {
    if (root == NULL) return;
    printf("%d ", root->data);       /* Root */
    preorderRecursive(root->left);   /* Left */
    preorderRecursive(root->right);  /* Right */
}

void inorderRecursive(const TreeNode *root) {
    if (root == NULL) return;
    inorderRecursive(root->left);    /* Left */
    printf("%d ", root->data);       /* Root */
    inorderRecursive(root->right);   /* Right */
}

void postorderRecursive(const TreeNode *root) {
    if (root == NULL) return;
    postorderRecursive(root->left);  /* Left */
    postorderRecursive(root->right); /* Right */
    printf("%d ", root->data);       /* Root */
}

/* ----------------------------------------------------------------------------
 * 5. Iterative DFS Traversals (Explicit Heap Stack, Zero Call-Stack Overflow)
 * ---------------------------------------------------------------------------- */
void preorderIterative(TreeNode *root) {
    if (root == NULL) {
        printf("(empty)");
        return;
    }
    NodeStack *st = createStack(8);
    pushStack(st, root);

    while (!isStackEmpty(st)) {
        TreeNode *curr = popStack(st);
        printf("%d ", curr->data);

        /* Push RIGHT first so LEFT is popped and processed first (LIFO) */
        if (curr->right != NULL) pushStack(st, curr->right);
        if (curr->left != NULL)  pushStack(st, curr->left);
    }
    freeStack(&st);
}

void inorderIterative(TreeNode *root) {
    if (root == NULL) {
        printf("(empty)");
        return;
    }
    NodeStack *st = createStack(8);
    TreeNode *curr = root;

    while (curr != NULL || !isStackEmpty(st)) {
        /* 1. Drill all the way down the left spine */
        while (curr != NULL) {
            pushStack(st, curr);
            curr = curr->left;
        }
        /* 2. Visit the top-most left node, then explore its right subtree */
        curr = popStack(st);
        printf("%d ", curr->data);
        curr = curr->right;
    }
    freeStack(&st);
}

void postorderIterative(TreeNode *root) {
    if (root == NULL) {
        printf("(empty)");
        return;
    }
    NodeStack *st = createStack(8);
    TreeNode *curr = root;
    TreeNode *lastVisited = NULL;

    while (curr != NULL || !isStackEmpty(st)) {
        if (curr != NULL) {
            pushStack(st, curr);
            curr = curr->left;
        } else {
            TreeNode *topNode = peekStack(st);
            /* If right child exists and has NOT been visited yet, visit right subtree */
            if (topNode->right != NULL && lastVisited != topNode->right) {
                curr = topNode->right;
            } else {
                printf("%d ", topNode->data);
                lastVisited = popStack(st);
            }
        }
    }
    freeStack(&st);
}

/* ----------------------------------------------------------------------------
 * 6. Level-Order Traversal (Breadth-First Search using Dynamic Queue)
 * ---------------------------------------------------------------------------- */
void levelOrderBFS(TreeNode *root) {
    if (root == NULL) {
        printf("(empty)");
        return;
    }
    DynamicQueue *q = createQueue();
    enqueue(q, root);

    while (!isQueueEmpty(q)) {
        TreeNode *curr = dequeue(q);
        printf("%d ", curr->data);

        if (curr->left != NULL)  enqueue(q, curr->left);
        if (curr->right != NULL) enqueue(q, curr->right);
    }
    freeQueue(&q);
}

void levelOrderByLevels(TreeNode *root) {
    if (root == NULL) {
        printf("  (empty tree)\n");
        return;
    }
    DynamicQueue *q = createQueue();
    enqueue(q, root);
    int level = 0;

    while (!isQueueEmpty(q)) {
        int levelCount = q->size; /* Snapshot exact count of nodes on this level */
        printf("  Level %d: ", level);
        for (int i = 0; i < levelCount; i++) {
            TreeNode *curr = dequeue(q);
            printf("%d ", curr->data);
            if (curr->left != NULL)  enqueue(q, curr->left);
            if (curr->right != NULL) enqueue(q, curr->right);
        }
        printf("\n");
        level++;
    }
    freeQueue(&q);
}

/* ----------------------------------------------------------------------------
 * 7. Driver: 7-Node Binary Tree & Edge-Case Verification
 * ---------------------------------------------------------------------------- */
int main(void) {
    /*
     * Construct classic 7-node perfect binary tree:
     *          50
     *        /    \
     *      30      70
     *     /  \    /  \
     *    20  40  60  80
     */
    TreeNode *root = createTreeNode(50);
    root->left = createTreeNode(30);
    root->right = createTreeNode(70);
    root->left->left = createTreeNode(20);
    root->left->right = createTreeNode(40);
    root->right->left = createTreeNode(60);
    root->right->right = createTreeNode(80);

    printf("=== Coder & AccoTax Barrackpore Lab: Binary Tree Traversals ===\n\n");

    printf("[1] Recursive DFS Traversals:\n");
    printf("  Preorder  (Root-L-R): "); preorderRecursive(root);  printf("\n");
    printf("  Inorder   (L-Root-R): "); inorderRecursive(root);   printf("\n");
    printf("  Postorder (L-R-Root): "); postorderRecursive(root); printf("\n\n");

    printf("[2] Iterative DFS Traversals (Explicit Dynamic Stack):\n");
    printf("  Preorder  (Iterative): "); preorderIterative(root);  printf("\n");
    printf("  Inorder   (Iterative): "); inorderIterative(root);   printf("\n");
    printf("  Postorder (Iterative): "); postorderIterative(root); printf("\n\n");

    printf("[3] Level-Order BFS Traversal (Dynamic Linked Queue):\n");
    printf("  Flat Level-Order: "); levelOrderBFS(root); printf("\n");
    printf("  Grouped by Levels:\n");
    levelOrderByLevels(root);

    printf("\n[4] Corner-Case Checks:\n");
    TreeNode *single = createTreeNode(99);
    printf("  Single-Node Inorder: "); inorderIterative(single); printf("\n");
    printf("  Single-Node BFS:     "); levelOrderBFS(single);    printf("\n");
    printf("  NULL Tree BFS:       "); levelOrderBFS(NULL);      printf("\n");

    /* Strict zero-leak cleanup */
    freeTree(&single);
    freeTree(&root);
    printf("\nAll tree, stack, and queue heap allocations freed cleanly.\n");
    return 0;
}
