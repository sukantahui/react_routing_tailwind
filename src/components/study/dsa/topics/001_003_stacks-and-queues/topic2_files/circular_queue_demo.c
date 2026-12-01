#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

#define MAX 5

/* ---------- 1. Naive Linear Array Queue (Demonstrates False-Full Drift) ---------- */
typedef struct {
    int *data;
    int capacity;
    int front;
    int rear;
} LinearQueue;

LinearQueue *createLinearQueue(int capacity) {
    LinearQueue *q = (LinearQueue *)malloc(sizeof(LinearQueue));
    if (q == NULL) {
        fprintf(stderr, "Memory allocation failed for LinearQueue.\n");
        exit(EXIT_FAILURE);
    }
    q->data = (int *)malloc((size_t)capacity * sizeof(int));
    if (q->data == NULL) {
        free(q);
        fprintf(stderr, "Memory allocation failed for LinearQueue buffer.\n");
        exit(EXIT_FAILURE);
    }
    q->capacity = capacity;
    q->front = -1;
    q->rear = -1;
    return q;
}

bool linearEnqueue(LinearQueue *q, int val) {
    if (q->rear == q->capacity - 1) {
        printf("  [Linear]   Enqueue(%d) -> OVERFLOW! rear == %d (False Full if front > 0; front=%d)\n",
               val, q->rear, q->front);
        return false;
    }
    if (q->front == -1) {
        q->front = 0;
        q->rear = 0;
    } else {
        q->rear++;
    }
    q->data[q->rear] = val;
    printf("  [Linear]   Enqueue(%d) -> stored at index %d (front=%d, rear=%d)\n",
           val, q->rear, q->front, q->rear);
    return true;
}

bool linearDequeue(LinearQueue *q, int *outVal) {
    if (q->front == -1) {
        printf("  [Linear]   Dequeue() -> UNDERFLOW (empty)\n");
        return false;
    }
    *outVal = q->data[q->front];
    if (q->front == q->rear) {
        q->front = -1;
        q->rear = -1;
    } else {
        q->front++;
    }
    printf("  [Linear]   Dequeue() -> removed %d (now front=%d, rear=%d)\n",
           *outVal, q->front, q->rear);
    return true;
}

void freeLinearQueue(LinearQueue *q) {
    if (q != NULL) {
        free(q->data);
        free(q);
    }
}

/* ---------- 2. Circular Queue (Solves Drift Using (rear + 1) % capacity) ---------- */
typedef struct {
    int *data;
    int capacity;
    int front;
    int rear;
} CircularQueue;

CircularQueue *createCircularQueue(int capacity) {
    CircularQueue *cq = (CircularQueue *)malloc(sizeof(CircularQueue));
    if (cq == NULL) {
        fprintf(stderr, "Memory allocation failed for CircularQueue.\n");
        exit(EXIT_FAILURE);
    }
    cq->data = (int *)malloc((size_t)capacity * sizeof(int));
    if (cq->data == NULL) {
        free(cq);
        fprintf(stderr, "Memory allocation failed for CircularQueue buffer.\n");
        exit(EXIT_FAILURE);
    }
    cq->capacity = capacity;
    cq->front = -1;
    cq->rear = -1;
    return cq;
}

bool isCircularEmpty(const CircularQueue *cq) {
    return cq->front == -1;
}

bool isCircularFull(const CircularQueue *cq) {
    return cq->front != -1 && ((cq->rear + 1) % cq->capacity == cq->front);
}

bool circularEnqueue(CircularQueue *cq, int val) {
    if (isCircularFull(cq)) {
        printf("  [Circular] Enqueue(%d) -> TRUE FULL! (%d + 1) %% %d == %d == front\n",
               val, cq->rear, cq->capacity, cq->front);
        return false;
    }
    if (isCircularEmpty(cq)) {
        cq->front = 0;
        cq->rear = 0;
    } else {
        cq->rear = (cq->rear + 1) % cq->capacity;
    }
    cq->data[cq->rear] = val;
    printf("  [Circular] Enqueue(%d) -> stored at index %d (front=%d, rear=%d)\n",
           val, cq->rear, cq->front, cq->rear);
    return true;
}

bool circularDequeue(CircularQueue *cq, int *outVal) {
    if (isCircularEmpty(cq)) {
        printf("  [Circular] Dequeue() -> UNDERFLOW (empty)\n");
        return false;
    }
    *outVal = cq->data[cq->front];
    if (cq->front == cq->rear) {
        cq->front = -1;
        cq->rear = -1;
    } else {
        cq->front = (cq->front + 1) % cq->capacity;
    }
    printf("  [Circular] Dequeue() -> removed %d (now front=%d, rear=%d)\n",
           *outVal, cq->front, cq->rear);
    return true;
}

void printCircularState(const CircularQueue *cq) {
    printf("  Circular Queue (front=%d, rear=%d): ", cq->front, cq->rear);
    if (isCircularEmpty(cq)) {
        printf("[EMPTY]\n");
        return;
    }
    int i = cq->front;
    printf("[");
    while (true) {
        printf("%d (slot %d)", cq->data[i], i);
        if (i == cq->rear) {
            break;
        }
        printf(" -> ");
        i = (i + 1) % cq->capacity;
    }
    printf("]\n");
}

void freeCircularQueue(CircularQueue *cq) {
    if (cq != NULL) {
        free(cq->data);
        free(cq);
    }
}

int main(void) {
    LinearQueue *lq = createLinearQueue(MAX);
    CircularQueue *cq = createCircularQueue(MAX);
    int removed = 0;

    printf("=== Phase 1: Enqueue 10, 20, 30 into both (MAX = %d) ===\n", MAX);
    int batch1[] = {10, 20, 30};
    for (int i = 0; i < 3; i++) {
        linearEnqueue(lq, batch1[i]);
        circularEnqueue(cq, batch1[i]);
    }

    printf("\n=== Phase 2: Dequeue twice (slots 0 and 1 become free) ===\n");
    for (int i = 0; i < 2; i++) {
        linearDequeue(lq, &removed);
        circularDequeue(cq, &removed);
    }

    printf("\n=== Phase 3: Enqueue 40, 50 (rear reaches index 4 = MAX - 1) ===\n");
    linearEnqueue(lq, 40);
    circularEnqueue(cq, 40);
    linearEnqueue(lq, 50);
    circularEnqueue(cq, 50);

    printf("\n=== Phase 4: Enqueue 60 and 70 (Linear hits FALSE FULL, Circular WRAPS!) ===\n");
    linearEnqueue(lq, 60);
    circularEnqueue(cq, 60);
    linearEnqueue(lq, 70);
    circularEnqueue(cq, 70);

    printf("\n=== Phase 5: Enqueue 80 when all 5 slots are truly occupied ===\n");
    circularEnqueue(cq, 80);

    printf("\n=== Final Circular Traversal ===\n");
    printCircularState(cq);

    printf("\n=== Phase 6: Drain Circular Queue completely ===\n");
    while (circularDequeue(cq, &removed)) {
        /* Drain all items to verify front == rear reset to -1 */
    }
    printCircularState(cq);

    freeLinearQueue(lq);
    freeCircularQueue(cq);
    return 0;
}
