/**
 * ============================================================================
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore Lab)
 * Mentor: Sukanta Hui
 * Topic 1: Singly Linked List — 100% Monolithic Example inside main()
 * 
 * SPECIAL PEDAGOGICAL EDITION FOR BEGINNER STUDENTS:
 * - NO helper functions (no createNode, no insertHead, no printList).
 * - NO double pointers (NO Node **headRef).
 * - Everything is written sequentially inside main() so students can see
 *   raw heap allocations, pointer wire connections, traversal, insertion,
 *   deletion, and memory cleanup step-by-step without confusion!
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>

// Define the blueprint for each node
struct Node {
    int data;               // Value stored in this node
    struct Node *next;      // Address of the next node in RAM
};

int main(void) {
    printf("============================================================\n");
    printf("   SINGLY LINKED LIST: ALL OPERATIONS INSIDE main()\n");
    printf("   (Zero helper functions, Zero double pointers!)\n");
    printf("============================================================\n\n");

    /* =====================================================================
     * STEP 1: ALLOCATE 3 INDIVIDUAL NODES ON THE HEAP
     * =====================================================================
     * Initially, these 3 nodes live at random, scattered addresses in RAM.
     * They are completely disconnected from one another.
     */
    struct Node *head   = (struct Node *)malloc(sizeof(struct Node));
    struct Node *second = (struct Node *)malloc(sizeof(struct Node));
    struct Node *third  = (struct Node *)malloc(sizeof(struct Node));

    // Defensive check: verify heap allocation succeeded
    if (head == NULL || second == NULL || third == NULL) {
        printf("Heap allocation failed! Out of memory.\n");
        return 1;
    }

    /* =====================================================================
     * STEP 2: ASSIGN VALUES AND LINK THEM SEQUENTIALLY
     * =====================================================================
     */
    // Configure Node 1 (Head)
    head->data = 10;
    head->next = second;    // Point Node 1 -> Node 2

    // Configure Node 2
    second->data = 20;
    second->next = third;   // Point Node 2 -> Node 3

    // Configure Node 3 (Tail)
    third->data = 30;
    third->next = NULL;     // End of the list (Universal dead-end sign)

    /* =====================================================================
     * STEP 3: TRAVERSE AND PRINT THE INITIAL 3-NODE LIST
     * =====================================================================
     * CRITICAL RULE: Never move 'head' to print!
     * If you do `head = head->next`, you permanently lose the start of list.
     * Always create a temporary walker pointer 'temp'.
     */
    printf("[1] Initial 3-Node Linked List:\n    ");
    struct Node *temp = head;
    while (temp != NULL) {
        printf("[%d | %p] -> ", temp->data, (void *)temp->next);
        temp = temp->next;
    }
    printf("NULL\n\n");

    /* =====================================================================
     * STEP 4: INSERT A NEW NODE (VAL = 5) AT THE HEAD DIRECTLY IN main()
     * =====================================================================
     * Without functions or double pointers, watch how simple this is:
     * 1. Create the new node.
     * 2. Point newNode->next = old head.
     * 3. Update head = newNode.
     */
    printf("[2] Inserting value 5 at HEAD:\n");
    struct Node *newNode = (struct Node *)malloc(sizeof(struct Node));
    if (newNode != NULL) {
        newNode->data = 5;
        newNode->next = head;   // Connect new node to previous head
        head = newNode;         // Move head pointer to new node

        printf("    Successfully inserted [5] at the front!\n    New List: ");
        temp = head;
        while (temp != NULL) {
            printf("[%d] -> ", temp->data);
            temp = temp->next;
        }
        printf("NULL\n\n");
    }

    /* =====================================================================
     * STEP 5: DELETE A MIDDLE NODE (VAL = 20) DIRECTLY IN main()
     * =====================================================================
     * To delete Node 2 (value 20), we must stop one node BEFORE it:
     * temp currently needs to point to Node 1 (head->next).
     */
    printf("[3] Deleting Middle Node with value 20:\n");
    temp = head;

    // Walk until temp->next is the node with value 20
    while (temp != NULL && temp->next != NULL && temp->next->data != 20) {
        temp = temp->next;
    }

    if (temp != NULL && temp->next != NULL) {
        struct Node *toDelete = temp->next; // Store address of node to remove
        temp->next = toDelete->next;        // BYPASS: Link around toDelete
        free(toDelete);                     // Return memory to operating system
        printf("    Bypassed and freed node [20]!\n    List after deletion: ");
        
        temp = head;
        while (temp != NULL) {
            printf("[%d] -> ", temp->data);
            temp = temp->next;
        }
        printf("NULL\n\n");
    }

    /* =====================================================================
     * STEP 6: CLEANUP & FREE ALL REMAINING NODES (AVOID MEMORY LEAKS)
     * =====================================================================
     * Walk through the list freeing each node one by one.
     * Remember to save temp->next before calling free(temp)!
     */
    printf("[4] Freeing all remaining heap memory:\n");
    temp = head;
    int freedCount = 0;
    while (temp != NULL) {
        struct Node *nextPtr = temp->next; // 1. Save next address
        printf("    Freeing node [%d] at address %p\n", temp->data, (void *)temp);
        free(temp);                        // 2. Free current node
        temp = nextPtr;                    // 3. Step forward
        freedCount++;
    }
    head = NULL; // Reset head to NULL so it is not a dangling pointer

    printf("    Cleanup complete: %d nodes safely freed. head = NULL.\n", freedCount);
    printf("============================================================\n");
    printf("   PROGRAM FINISHED SAFELY WITH ZERO MEMORY LEAKS!\n");
    printf("============================================================\n");

    return 0;
}
