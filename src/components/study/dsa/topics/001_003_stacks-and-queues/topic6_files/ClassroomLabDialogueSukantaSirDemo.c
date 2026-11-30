/**
 * ============================================================================
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)
 * Mentor: Sukanta Hui
 * Topic: Classroom Lab Dialogue: Full vs Empty Ambiguity in Circular Queue
 *        Comparing (rear + 1) % N == front (1-Slot Sentinel) vs count == N
 * Module: Stacks, Queues & Priority Buffers
 * ============================================================================
 */

#include <stdio.h>
#include <stdbool.h>

#define CAP 5

/* -------------------------------------------------------------------------
 * Approach 1: 1-Slot Sentinel Circular Queue (no count variable)
 * - Empty: front == rear
 * - Full : (rear + 1) % CAP == front
 * - Max usable capacity: CAP - 1 = 4 items
 * ------------------------------------------------------------------------- */
typedef struct {
    int data[CAP];
    int front;
    int rear;
} SentinelRingQueue;

void srq_init(SentinelRingQueue *q) {
    q->front = 0;
    q->rear = 0;
}

bool srq_is_empty(const SentinelRingQueue *q) {
    return q->front == q->rear;
}

bool srq_is_full(const SentinelRingQueue *q) {
    return ((q->rear + 1) % CAP) == q->front;
}

bool srq_enqueue(SentinelRingQueue *q, int val) {
    if (srq_is_full(q)) {
        printf("  [Sentinel] Enqueue(%d) -> BLOCKED! Full: (rear+1)%%%d == front (%d)\n",
               val, CAP, q->front);
        return false;
    }
    q->data[q->rear] = val;
    q->rear = (q->rear + 1) % CAP;
    printf("  [Sentinel] Enqueue(%d) -> ok (front=%d, rear=%d)\n", val, q->front, q->rear);
    return true;
}

bool srq_dequeue(SentinelRingQueue *q, int *out) {
    if (srq_is_empty(q)) {
        printf("  [Sentinel] Dequeue() -> BLOCKED! Empty: front == rear (%d)\n", q->front);
        return false;
    }
    *out = q->data[q->front];
    q->front = (q->front + 1) % CAP;
    printf("  [Sentinel] Dequeue() -> %d (front=%d, rear=%d)\n", *out, q->front, q->rear);
    return true;
}

/* -------------------------------------------------------------------------
 * Approach 2: Explicit count Circular Queue
 * - Empty: count == 0
 * - Full : count == CAP
 * - Max usable capacity: CAP = 5 items (100% slot utilization)
 * ------------------------------------------------------------------------- */
typedef struct {
    int data[CAP];
    int front;
    int rear;
    int count;
} CountCircularQueue;

void ccq_init(CountCircularQueue *q) {
    q->front = 0;
    q->rear = -1;
    q->count = 0;
}

bool ccq_enqueue(CountCircularQueue *q, int val) {
    if (q->count == CAP) {
        printf("  [Count]    Enqueue(%d) -> BLOCKED! Full: count == %d\n", val, CAP);
        return false;
    }
    q->rear = (q->rear + 1) % CAP;
    q->data[q->rear] = val;
    q->count++;
    printf("  [Count]    Enqueue(%d) -> ok (front=%d, rear=%d, count=%d)\n",
           val, q->front, q->rear, q->count);
    return true;
}

bool ccq_dequeue(CountCircularQueue *q, int *out) {
    if (q->count == 0) {
        printf("  [Count]    Dequeue() -> BLOCKED! Empty: count == 0\n");
        return false;
    }
    *out = q->data[q->front];
    q->front = (q->front + 1) % CAP;
    q->count--;
    printf("  [Count]    Dequeue() -> %d (front=%d, rear=%d, count=%d)\n",
           *out, q->front, q->rear, q->count);
    return true;
}

int main(void) {
    printf("=================================================================\n");
    printf("  CODER & ACCOTAX - BARRACKPORE LAB: CIRCULAR QUEUE AMBIGUITY    \n");
    printf("  Comparing (rear + 1) %% N == front vs Explicit count == N       \n");
    printf("=================================================================\n\n");

    SentinelRingQueue sq;
    srq_init(&sq);
    printf("--- 1. Sentinel Ring Queue (N=%d, max stored=%d) ---\n", CAP, CAP - 1);
    for (int v = 10; v <= 50; v += 10) {
        srq_enqueue(&sq, v);
    }
    int popped = 0;
    srq_dequeue(&sq, &popped);
    srq_enqueue(&sq, 50);

    printf("\n--- 2. Explicit Count Circular Queue (N=%d, max stored=%d) ---\n", CAP, CAP);
    CountCircularQueue cq;
    ccq_init(&cq);
    for (int v = 10; v <= 60; v += 10) {
        ccq_enqueue(&cq, v);
    }
    ccq_dequeue(&cq, &popped);
    ccq_enqueue(&cq, 60);

    return 0;
}
