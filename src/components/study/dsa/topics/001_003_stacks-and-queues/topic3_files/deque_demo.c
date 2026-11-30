#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

typedef struct {
    int *data;
    int front;
    int rear;
    int size;
    int capacity;
} Deque;

Deque *deque_create(int initial_cap) {
    if (initial_cap < 2) {
        initial_cap = 2;
    }
    Deque *dq = (Deque *)malloc(sizeof(Deque));
    if (!dq) {
        fprintf(stderr, "Failed to allocate Deque struct\n");
        exit(EXIT_FAILURE);
    }
    dq->data = (int *)malloc((size_t)initial_cap * sizeof(int));
    if (!dq->data) {
        free(dq);
        fprintf(stderr, "Failed to allocate Deque buffer\n");
        exit(EXIT_FAILURE);
    }
    dq->front = -1;
    dq->rear = -1;
    dq->size = 0;
    dq->capacity = initial_cap;
    return dq;
}

bool deque_is_empty(const Deque *dq) {
    return dq->size == 0;
}

bool deque_is_full(const Deque *dq) {
    return dq->size == dq->capacity;
}

/*
 * Dynamic Two-Way Buffer Expansion:
 * Unwrap circular elements starting from `front` into indices [0 .. size-1]
 * of a newly allocated buffer of size `new_cap`.
 */
static void deque_resize(Deque *dq, int new_cap) {
    int *new_data = (int *)malloc((size_t)new_cap * sizeof(int));
    if (!new_data) {
        fprintf(stderr, "Resize allocation failed\n");
        exit(EXIT_FAILURE);
    }

    for (int i = 0; i < dq->size; i++) {
        int physical_idx = (dq->front + i) % dq->capacity;
        new_data[i] = dq->data[physical_idx];
    }

    free(dq->data);
    dq->data = new_data;
    dq->capacity = new_cap;
    if (dq->size == 0) {
        dq->front = -1;
        dq->rear = -1;
    } else {
        dq->front = 0;
        dq->rear = dq->size - 1;
    }
}

void deque_push_front(Deque *dq, int val) {
    if (deque_is_full(dq)) {
        printf("[Resize] Buffer full (%d/%d) -> doubling capacity to %d\n",
               dq->size, dq->capacity, dq->capacity * 2);
        deque_resize(dq, dq->capacity * 2);
    }

    if (deque_is_empty(dq)) {
        dq->front = 0;
        dq->rear = 0;
    } else {
        /* Adding + capacity avoids negative modulo in C when front == 0 */
        dq->front = (dq->front - 1 + dq->capacity) % dq->capacity;
    }

    dq->data[dq->front] = val;
    dq->size++;
}

void deque_push_rear(Deque *dq, int val) {
    if (deque_is_full(dq)) {
        printf("[Resize] Buffer full (%d/%d) -> doubling capacity to %d\n",
               dq->size, dq->capacity, dq->capacity * 2);
        deque_resize(dq, dq->capacity * 2);
    }

    if (deque_is_empty(dq)) {
        dq->front = 0;
        dq->rear = 0;
    } else {
        dq->rear = (dq->rear + 1) % dq->capacity;
    }

    dq->data[dq->rear] = val;
    dq->size++;
}

bool deque_pop_front(Deque *dq, int *out) {
    if (deque_is_empty(dq)) {
        return false;
    }

    *out = dq->data[dq->front];
    if (dq->size == 1) {
        dq->front = -1;
        dq->rear = -1;
    } else {
        dq->front = (dq->front + 1) % dq->capacity;
    }
    dq->size--;
    return true;
}

bool deque_pop_rear(Deque *dq, int *out) {
    if (deque_is_empty(dq)) {
        return false;
    }

    *out = dq->data[dq->rear];
    if (dq->size == 1) {
        dq->front = -1;
        dq->rear = -1;
    } else {
        dq->rear = (dq->rear - 1 + dq->capacity) % dq->capacity;
    }
    dq->size--;
    return true;
}

bool deque_peek_front(const Deque *dq, int *out) {
    if (deque_is_empty(dq)) {
        return false;
    }
    *out = dq->data[dq->front];
    return true;
}

bool deque_peek_rear(const Deque *dq, int *out) {
    if (deque_is_empty(dq)) {
        return false;
    }
    *out = dq->data[dq->rear];
    return true;
}

void deque_print_state(const Deque *dq, const char *label) {
    printf("--- %s (size=%d, cap=%d, front=%d, rear=%d) ---\n",
           label, dq->size, dq->capacity, dq->front, dq->rear);
    printf("Logical [Front -> Rear]: ");
    if (deque_is_empty(dq)) {
        printf("<empty>");
    } else {
        for (int i = 0; i < dq->size; i++) {
            int idx = (dq->front + i) % dq->capacity;
            printf("%d", dq->data[idx]);
            if (i + 1 < dq->size) {
                printf(" -> ");
            }
        }
    }
    printf("\n\n");
}

void deque_destroy(Deque *dq) {
    if (!dq) return;
    free(dq->data);
    free(dq);
}

int main(void) {
    Deque *dq = deque_create(4);

    /* Start by pushing at rear, then push_front to trigger backward wrap-around */
    deque_push_rear(dq, 20);
    deque_push_rear(dq, 30);
    deque_print_state(dq, "After push_rear(20), push_rear(30)");

    /* front was 0: (0 - 1 + 4) % 4 = 3 */
    deque_push_front(dq, 10);
    deque_print_state(dq, "After push_front(10) [wrapped front 0 -> 3]");

    /* front was 3: (3 - 1 + 4) % 4 = 2 */
    deque_push_front(dq, 5);
    deque_print_state(dq, "After push_front(5) [buffer now 4/4 full]");

    /* Pushing one more forces dynamic resize 4 -> 8 and unwrapping */
    deque_push_rear(dq, 40);
    deque_print_state(dq, "After push_rear(40) [resized & unwrapped]");

    int val = 0;
    if (deque_pop_front(dq, &val)) {
        printf("Popped Front: %d\n", val);
    }
    if (deque_pop_rear(dq, &val)) {
        printf("Popped Rear: %d\n", val);
    }
    deque_print_state(dq, "After pop_front() and pop_rear()");

    int f = 0, r = 0;
    if (deque_peek_front(dq, &f) && deque_peek_rear(dq, &r)) {
        printf("Current Peek -> Front: %d, Rear: %d\n", f, r);
    }

    deque_destroy(dq);
    return 0;
}
