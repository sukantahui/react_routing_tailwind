/**
 * ============================================================================
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore Lab)
 * Mentor: Sukanta Hui
 * Topic 1: Singly Linked List — Head & Tail Pointers inside main()
 *
 * SPECIAL PEDAGOGICAL EDITION FOR BEGINNER STUDENTS:
 * - Maintains BOTH `head` and `tail` pointers right inside main().
 * - Shows O(1) Head Insertion AND O(1) Tail Insertion directly with raw pointers.
 * - Prints real hexadecimal heap addresses (`%p`) so students see pointers store
 *   memory addresses—not data values!
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;               // Value stored in this node
    struct Node *next;      // Heap address of the next node in RAM
};

int main(void) {
    printf("============================================================\n");
    printf("   SINGLY LINKED LIST (head & tail) INSIDE main()\n");
    printf("============================================================\n\n");

    // Allocate 3 scattered heap nodes
    struct Node *first  = (struct Node *)malloc(sizeof(struct Node));
    struct Node *second = (struct Node *)malloc(sizeof(struct Node));
    struct Node *third  = (struct Node *)malloc(sizeof(struct Node));

    if (first == NULL || second == NULL || third == NULL) {
        printf("Heap allocation failed! Out of memory.\n");
        return 1;
    }

    first->data  = 10; first->next  = second;
    second->data = 20; second->next = third;
    third->data  = 30; third->next  = NULL;

    // Maintain TWO endpoint pointers: head & tail
    struct Node *head = first;
    struct Node *tail = third;

    printf("[1] Initial List (head=%p, tail=%p):\n    ", (void *)head, (void *)tail);
    struct Node *temp = head;
    while (temp != NULL) {
        printf("[%d @ %p | next=%p] -> ", temp->data, (void *)temp, (void *)temp->next);
        temp = temp->next;
    }
    printf("NULL\n\n");

    // STEP 2: O(1) Insert at HEAD
    struct Node *newFront = (struct Node *)malloc(sizeof(struct Node));
    if (newFront != NULL) {
        newFront->data = 5;
        newFront->next = head;
        head = newFront; // tail stays at third!
    }

    // STEP 3: O(1) Insert at TAIL using the tail pointer (zero loops!)
    struct Node *newBack = (struct Node *)malloc(sizeof(struct Node));
    if (newBack != NULL) {
        newBack->data = 40;
        newBack->next = NULL;
        tail->next = newBack; // Attach directly after tail
        tail = newBack;       // Move tail forward in O(1)!
    }

    printf("[2] After O(1) Head(5) & O(1) Tail(40) [head=%p, tail=%p]:\n    ",
           (void *)head, (void *)tail);
    temp = head;
    while (temp != NULL) {
        printf("[%d @ %p] -> ", temp->data, (void *)temp);
        temp = temp->next;
    }
    printf("NULL\n\n");

    // STEP 4: Delete middle node (val = 20)
    temp = head;
    while (temp != NULL && temp->next != NULL && temp->next->data != 20) {
        temp = temp->next;
    }
    if (temp != NULL && temp->next != NULL) {
        struct Node *toDelete = temp->next;
        temp->next = toDelete->next;
        if (toDelete == tail) tail = temp; // Keep tail valid if tail was removed
        free(toDelete);
    }

    printf("[3] After Deleting Middle Node 20:\n    ");
    temp = head;
    while (temp != NULL) {
        printf("[%d @ %p] -> ", temp->data, (void *)temp);
        temp = temp->next;
    }
    printf("NULL\n\n");

    // STEP 5: Free every remaining heap node safely
    temp = head;
    while (temp != NULL) {
        struct Node *nextPtr = temp->next;
        free(temp);
        temp = nextPtr;
    }
    head = NULL;
    tail = NULL;
    printf("[4] Cleanup complete: head = NULL, tail = NULL.\n");
    return 0;
}
