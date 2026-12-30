/**
 * ============================================================================
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)
 * Mentor: Sukanta Hui
 * Topic 1: Singly Linked List — Maintaining BOTH head & tail Pointers
 *          (O(1) Head/Tail Insertion, Middle/Tail Deletion & Reversal)
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int data;
    struct Node *next;
} Node;

typedef struct {
    Node *head;
    Node *tail;
} LinkedList;

Node* createNode(int val) {
    Node *newNode = (Node *)malloc(sizeof(*newNode));
    if (newNode == NULL) {
        fprintf(stderr, "Memory allocation failed!\n");
        exit(EXIT_FAILURE);
    }
    newNode->data = val;
    newNode->next = NULL;
    return newNode;
}

// 1. Insert at Head: O(1) time (updates tail too if list was empty)
void insertHead(LinkedList *list, int val) {
    Node *newNode = createNode(val);
    newNode->next = list->head;
    list->head = newNode;
    if (list->tail == NULL) {
        list->tail = newNode; // First node is BOTH head and tail!
    }
}

// 2. Insert at Tail: O(1) time using tail pointer (zero traversal!)
void insertTail(LinkedList *list, int val) {
    Node *newNode = createNode(val);
    if (list->tail == NULL) {
        list->head = newNode;
        list->tail = newNode;
        return;
    }
    list->tail->next = newNode;
    list->tail = newNode;
}

// 3. Delete first occurrence of target (keeps head & tail consistent): O(N) time
void deleteByValue(LinkedList *list, int target) {
    if (list->head == NULL) {
        printf("List is empty. Nothing to delete.\n");
        return;
    }

    Node *curr = list->head;
    // Case A: Target is head (and possibly the only node == tail!)
    if (curr->data == target) {
        list->head = curr->next;
        if (list->head == NULL) {
            list->tail = NULL; // List became empty!
        }
        free(curr);
        printf("Deleted head node (%d).\n", target);
        return;
    }

    // Case B: Stop ONE node BEFORE target
    while (curr->next != NULL && curr->next->data != target) {
        curr = curr->next;
    }

    if (curr->next == NULL) {
        printf("Value %d not found in the list.\n", target);
        return;
    }

    Node *toDelete = curr->next;
    curr->next = toDelete->next;
    if (toDelete == list->tail) {
        list->tail = curr; // Tail was deleted -> pull tail back to predecessor!
    }
    free(toDelete);
    printf("Deleted node (%d).\n", target);
}

// 4. Iterative 3-Pointer Reversal: O(N) time, swaps head & tail cleanly
void reverseList(LinkedList *list) {
    Node *oldHead = list->head;
    Node *prev = NULL;
    Node *curr = list->head;
    Node *next = NULL;

    while (curr != NULL) {
        next = curr->next; // 1. Save rest of chain
        curr->next = prev; // 2. Flip arrow backward
        prev = curr;       // 3. Slide prev
        curr = next;       // 4. Slide curr
    }

    list->head = prev;     // Former tail is now head
    list->tail = oldHead;  // Former head is now tail
}

void printList(const LinkedList *list, const char *label) {
    printf("%s [head=%p, tail=%p]: ", label, (void *)list->head, (void *)list->tail);
    const Node *curr = list->head;
    while (curr != NULL) {
        printf("[%d @ %p] -> ", curr->data, (const void *)curr);
        curr = curr->next;
    }
    printf("NULL\n");
}

void freeList(LinkedList *list) {
    Node *curr = list->head;
    while (curr != NULL) {
        Node *temp = curr->next;
        free(curr);
        curr = temp;
    }
    list->head = NULL;
    list->tail = NULL;
}

int main(void) {
    LinkedList list = {NULL, NULL};

    // Build: 10 -> 20 -> 30 -> 40 -> NULL in O(1) per insert!
    insertTail(&list, 20);
    insertTail(&list, 30);
    insertTail(&list, 40);
    insertHead(&list, 10);
    printList(&list, "Initial List");

    // Delete middle node 30, then tail 40
    deleteByValue(&list, 30);
    printList(&list, "After Deleting 30");

    // Reverse using 3 pointers (updates BOTH head & tail)
    reverseList(&list);
    printList(&list, "After 3-Pointer Reversal");

    freeList(&list);
    return 0;
}
