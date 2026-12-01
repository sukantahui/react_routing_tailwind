#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

/*
 * ============================================================================
 * FLOYD'S CYCLE-FINDING ALGORITHM (TORTOISE AND HARE)
 * Course: Data Structures & Algorithms
 * Center: Coder & AccoTax, Barrackpore
 * Mentor: Sukanta Hui
 * ============================================================================
 * This program demonstrates:
 * 1. Building a Linked List with a deliberate cycle (loop).
 * 2. Detecting whether a cycle exists using Slow and Fast pointers.
 * 3. Finding the exact starting node (entrance) of the loop.
 * 4. Removing (breaking) the loop to restore a healthy linear list.
 * 5. Safely traversing and printing the restored list.
 * ============================================================================
 */

// Define the Node structure
typedef struct Node {
    int data;
    struct Node* next;
} Node;

// Helper function to create a new heap-allocated node
Node* createNode(int data) {
    Node* newNode = (Node*)malloc(sizeof(Node));
    if (!newNode) {
        printf("Memory allocation failed!\n");
        exit(1);
    }
    newNode->data = data;
    newNode->next = NULL;
    return newNode;
}

/*
 * PHASE 1: CYCLE DETECTION
 * Returns the pointer to the meeting node if a cycle exists, or NULL if no cycle.
 * Slow moves 1 step: slow = slow->next
 * Fast moves 2 steps: fast = fast->next->next
 */
Node* detectCycle(Node* head) {
    if (head == NULL || head->next == NULL) {
        return NULL; // 0 or 1 node without loop
    }

    Node* slow = head;
    Node* fast = head;

    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;          // Tortoise takes 1 step
        fast = fast->next->next;    // Hare takes 2 steps

        // Did they collide?
        if (slow == fast) {
            return slow; // Meeting point found!
        }
    }

    return NULL; // Fast reached NULL -> No cycle exists!
}

/*
 * PHASE 2: FIND LOOP START NODE
 * Mathematical Invariant:
 * Distance(Head -> LoopStart) == Distance(MeetingPoint -> LoopStart)
 * Move ptr1 from head and ptr2 from meeting point at SAME speed (1 step each).
 * They will meet exactly at the Loop Start node!
 */
Node* findLoopStart(Node* head, Node* meetingPoint) {
    if (head == NULL || meetingPoint == NULL) return NULL;

    Node* ptr1 = head;
    Node* ptr2 = meetingPoint;

    while (ptr1 != ptr2) {
        ptr1 = ptr1->next;
        ptr2 = ptr2->next;
    }

    return ptr1; // Both pointers now point to the Loop Start node!
}

/*
 * PHASE 3: REMOVE (BREAK) THE LOOP
 * Find the last node in the loop whose 'next' points back to the Loop Start node.
 * Set its 'next' to NULL.
 */
void removeLoop(Node* head) {
    Node* meetingPoint = detectCycle(head);
    if (meetingPoint == NULL) {
        printf("No cycle detected. Nothing to remove.\n");
        return;
    }

    Node* loopStart = findLoopStart(head, meetingPoint);
    printf("-> Loop entrance identified at Node with value: [%d]\n", loopStart->data);

    // Traverse the loop to find the node pointing back to loopStart
    Node* temp = loopStart;
    while (temp->next != loopStart) {
        temp = temp->next;
    }

    // Break the loop!
    temp->next = NULL;
    printf("-> Loop successfully broken! Node [%d]->next is now set to NULL.\n", temp->data);
}

// Safely print list (up to maxNodes to avoid hanging if a cycle exists)
void printListSafe(Node* head, int maxNodes) {
    Node* curr = head;
    int count = 0;
    while (curr != NULL && count < maxNodes) {
        printf("[%d] -> ", curr->data);
        curr = curr->next;
        count++;
    }
    if (curr == NULL) {
        printf("NULL\n");
    } else {
        printf("... (Cycle detected, stopped to prevent infinite print!)\n");
    }
}

int main() {
    printf("====================================================================\n");
    printf("     FLOYD'S CYCLE-FINDING ALGORITHM (TORTOISE AND HARE) IN C       \n");
    printf("              Coder & AccoTax - Barrackpore Lab                     \n");
    printf("====================================================================\n\n");

    // 1. Construct a linear linked list: 10 -> 20 -> 30 -> 40 -> 50 -> 60 -> NULL
    Node* head = createNode(10);
    head->next = createNode(20);
    head->next->next = createNode(30);
    head->next->next->next = createNode(40);
    head->next->next->next->next = createNode(50);
    head->next->next->next->next->next = createNode(60);

    printf("Step 1: Created healthy linear linked list:\n");
    printListSafe(head, 20);

    // 2. Deliberately create a cycle: Node 60 points back to Node 30
    // Straight path L = 10 -> 20 (length 2)
    // Loop nodes: 30 -> 40 -> 50 -> 60 -> (back to 30) (length 4)
    Node* loopEntrance = head->next->next; // Node 30
    head->next->next->next->next->next->next = loopEntrance; // 60 -> 30

    printf("\nStep 2: Created a loop: Node [60]->next now points back to Node [%d]!\n", loopEntrance->data);
    printf("List inspection with loop guard:\n");
    printListSafe(head, 10);

    // 3. Phase 1: Detect cycle
    printf("\nStep 3: Running Floyd's Cycle Detection...\n");
    Node* meeting = detectCycle(head);
    if (meeting != NULL) {
        printf("-> CYCLE DETECTED! Tortoise and Hare collided at Node with value: [%d]\n", meeting->data);
    } else {
        printf("-> No cycle detected.\n");
    }

    // 4. Phase 2 & 3: Find loop start and remove the loop
    printf("\nStep 4: Locating loop entrance and breaking the cycle...\n");
    removeLoop(head);

    // 5. Verify the restored list
    printf("\nStep 5: Printing restored linked list:\n");
    printListSafe(head, 20);

    // 6. Memory cleanup
    Node* curr = head;
    while (curr != NULL) {
        Node* nextNode = curr->next;
        free(curr);
        curr = nextNode;
    }
    printf("\n-> All memory freed with zero leaks. Program completed successfully.\n");

    return 0;
}
