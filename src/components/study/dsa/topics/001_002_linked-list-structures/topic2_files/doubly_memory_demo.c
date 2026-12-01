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
 */

typedef struct Node {
    int data;
    struct Node* next;
} Node;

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

Node* detectCycle(Node* head) {
    if (head == NULL || head->next == NULL) {
        return NULL;
    }

    Node* slow = head;
    Node* fast = head;

    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;          // Tortoise moves 1 step
        fast = fast->next->next;    // Hare moves 2 steps

        if (slow == fast) {
            return slow; // Cycle detected, meeting point returned
        }
    }

    return NULL; // Fast hit NULL -> No cycle exists
}

Node* findLoopStart(Node* head, Node* meetingPoint) {
    if (head == NULL || meetingPoint == NULL) return NULL;

    Node* ptr1 = head;
    Node* ptr2 = meetingPoint;

    while (ptr1 != ptr2) {
        ptr1 = ptr1->next;
        ptr2 = ptr2->next;
    }

    return ptr1; // Meeting point is the loop start node
}

void removeLoop(Node* head) {
    Node* meetingPoint = detectCycle(head);
    if (meetingPoint == NULL) {
        printf("No cycle detected.\n");
        return;
    }

    Node* loopStart = findLoopStart(head, meetingPoint);
    printf("-> Loop entrance identified at Node with value: [%d]\n", loopStart->data);

    Node* temp = loopStart;
    while (temp->next != loopStart) {
        temp = temp->next;
    }

    temp->next = NULL; // Break cycle
    printf("-> Loop broken! Node [%d]->next is now set to NULL.\n", temp->data);
}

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
        printf("... (Cycle detected, stopped!)\n");
    }
}

int main() {
    printf("====================================================================\n");
    printf("     FLOYD'S CYCLE-FINDING ALGORITHM (TORTOISE AND HARE) IN C       \n");
    printf("              Coder & AccoTax - Barrackpore Lab                     \n");
    printf("====================================================================\n\n");

    Node* head = createNode(10);
    head->next = createNode(20);
    head->next->next = createNode(30);
    head->next->next->next = createNode(40);
    head->next->next->next->next = createNode(50);
    head->next->next->next->next->next = createNode(60);

    printf("Step 1: Normal linear list: ");
    printListSafe(head, 10);

    // Create a loop: 60 -> 30
    head->next->next->next->next->next->next = head->next->next;
    printf("\nStep 2: Made a loop: Node [60]->next points back to Node [30]!\n");

    printf("\nStep 3: Detecting cycle...\n");
    Node* meeting = detectCycle(head);
    if (meeting) {
        printf("-> Cycle detected! Slow & Fast met at Node: [%d]\n", meeting->data);
    }

    printf("\nStep 4: Removing loop...\n");
    removeLoop(head);

    printf("\nStep 5: Restored linear list: ");
    printListSafe(head, 10);

    // Cleanup
    Node* curr = head;
    while (curr) {
        Node* next = curr->next;
        free(curr);
        curr = next;
    }
    printf("\n-> Memory safely freed. Zero memory leaks!\n");
    return 0;
}
