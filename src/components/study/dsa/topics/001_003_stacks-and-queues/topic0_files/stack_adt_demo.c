#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

#define MAX_CAP 4

/* ============================================================================
 * PART 1: FIXED-CAPACITY ARRAY STACK (top starts at -1)
 * ============================================================================ */
typedef struct {
    int data[MAX_CAP];
    int top;
} ArrayStack;

void initArrayStack(ArrayStack *s) {
    s->top = -1;
}

bool isArrayEmpty(const ArrayStack *s) {
    return s->top == -1;
}

bool isArrayFull(const ArrayStack *s) {
    return s->top == MAX_CAP - 1;
}

bool pushArray(ArrayStack *s, int value) {
    if (isArrayFull(s)) {
        printf("[ArrayStack] OVERFLOW! Cannot push %d (top == %d, MAX_CAP == %d).\n",
               value, s->top, MAX_CAP);
        return false;
    }
    s->data[++(s->top)] = value;
    printf("[ArrayStack] PUSH %d -> top is now %d\n", value, s->top);
    return true;
}

bool popArray(ArrayStack *s, int *outValue) {
    if (isArrayEmpty(s)) {
        printf("[ArrayStack] UNDERFLOW! Cannot pop because top == -1.\n");
        return false;
    }
    *outValue = s->data[(s->top)--];
    printf("[ArrayStack] POP %d -> top is now %d\n", *outValue, s->top);
    return true;
}

bool peekArray(const ArrayStack *s, int *outValue) {
    if (isArrayEmpty(s)) {
        printf("[ArrayStack] PEEK failed: stack is empty (top == -1).\n");
        return false;
    }
    *outValue = s->data[s->top];
    return true;
}

void printArrayStack(const ArrayStack *s) {
    printf("  ArrayStack [top=%d]: ", s->top);
    if (isArrayEmpty(s)) {
        printf("(empty)\n");
        return;
    }
    for (int i = 0; i <= s->top; i++) {
        printf("[%d]%s", s->data[i], (i == s->top) ? " <-- TOP" : " ");
    }
    printf("\n");
}

/* ============================================================================
 * PART 2: DYNAMIC LINKED LIST STACK (head pointer acts as TOP)
 * ============================================================================ */
typedef struct StackNode {
    int data;
    struct StackNode *next;
} StackNode;

typedef struct {
    StackNode *head;
    int size;
} LinkedStack;

void initLinkedStack(LinkedStack *s) {
    s->head = NULL;
    s->size = 0;
}

bool isLinkedEmpty(const LinkedStack *s) {
    return s->head == NULL;
}

bool pushLinked(LinkedStack *s, int value) {
    StackNode *newNode = (StackNode *)malloc(sizeof(StackNode));
    if (newNode == NULL) {
        printf("[LinkedStack] OVERFLOW (Heap Exhausted)! malloc failed for %d.\n", value);
        return false;
    }
    newNode->data = value;
    newNode->next = s->head; /* Connect new node to old top FIRST */
    s->head = newNode;       /* Then move head to the new top */
    s->size++;
    printf("[LinkedStack] PUSH %d -> head now points to [%d] (size=%d)\n",
           value, s->head->data, s->size);
    return true;
}

bool popLinked(LinkedStack *s, int *outValue) {
    if (isLinkedEmpty(s)) {
        printf("[LinkedStack] UNDERFLOW! Cannot pop because head == NULL.\n");
        return false;
    }
    StackNode *temp = s->head;
    *outValue = temp->data;
    s->head = temp->next;
    free(temp);
    s->size--;
    printf("[LinkedStack] POP %d -> freed node, new head is %s (size=%d)\n",
           *outValue, s->head ? "active" : "NULL", s->size);
    return true;
}

bool peekLinked(const LinkedStack *s, int *outValue) {
    if (isLinkedEmpty(s)) {
        printf("[LinkedStack] PEEK failed: stack is empty (head == NULL).\n");
        return false;
    }
    *outValue = s->head->data;
    return true;
}

void printLinkedStack(const LinkedStack *s) {
    printf("  LinkedStack [size=%d]: head -> ", s->size);
    const StackNode *curr = s->head;
    while (curr != NULL) {
        printf("[%d] -> ", curr->data);
        curr = curr->next;
    }
    printf("NULL\n");
}

void freeLinkedStack(LinkedStack *s) {
    int dummy = 0;
    while (!isLinkedEmpty(s)) {
        popLinked(s, &dummy);
    }
}

/* ============================================================================
 * MAIN DRIVER: Side-by-Side LIFO Demo, Overflow/Underflow Guards & Cleanup
 * ============================================================================ */
int main(void) {
    printf("=== STACK ADT DEMO: ARRAY (top = -1) vs LINKED LIST (head) ===\n\n");

    ArrayStack arr;
    initArrayStack(&arr);

    int popped = 0;
    int topVal = 0;

    printf("--- 1. Fixed Array Stack (MAX_CAP = %d) ---\n", MAX_CAP);
    popArray(&arr, &popped); /* Underflow guard check */

    pushArray(&arr, 10);
    pushArray(&arr, 20);
    pushArray(&arr, 30);
    pushArray(&arr, 40);
    printArrayStack(&arr);

    pushArray(&arr, 50); /* Overflow guard check */

    if (peekArray(&arr, &topVal)) {
        printf("[ArrayStack] PEEK top value = %d (stack unchanged)\n", topVal);
    }

    popArray(&arr, &popped);
    popArray(&arr, &popped);
    printArrayStack(&arr);

    printf("\n--- 2. Dynamic Linked List Stack (No Fixed Cap) ---\n");
    LinkedStack lst;
    initLinkedStack(&lst);

    popLinked(&lst, &popped); /* Underflow guard check */

    pushLinked(&lst, 10);
    pushLinked(&lst, 20);
    pushLinked(&lst, 30);
    pushLinked(&lst, 40);
    pushLinked(&lst, 50); /* Grows beyond MAX_CAP seamlessly */
    printLinkedStack(&lst);

    if (peekLinked(&lst, &topVal)) {
        printf("[LinkedStack] PEEK top value = %d (head unchanged)\n", topVal);
    }

    popLinked(&lst, &popped);
    printLinkedStack(&lst);

    printf("\n--- 3. Clean Up All Heap Nodes ---\n");
    freeLinkedStack(&lst);
    printLinkedStack(&lst);

    return 0;
}
