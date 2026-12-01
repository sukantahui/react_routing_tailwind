#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* Comparator returns > 0 when 'a' has higher priority than 'b' */
typedef int (*PQComparator)(const void *a, const void *b);

/* Generic Priority Queue backed by a dynamically resizing array heap */
typedef struct {
    void **data;
    size_t size;
    size_t capacity;
    PQComparator cmp;
} PriorityQueue;

/* Domain payload: ER Triage Patient / Task */
typedef struct {
    int id;
    int priority;
    char name[40];
} TriageTask;

static void swap_ptrs(void **a, void **b) {
    void *tmp = *a;
    *a = *b;
    *b = tmp;
}

PriorityQueue *pq_create(size_t initial_cap, PQComparator cmp) {
    if (cmp == NULL) return NULL;
    if (initial_cap == 0) initial_cap = 4;

    PriorityQueue *pq = (PriorityQueue *)malloc(sizeof(*pq));
    if (pq == NULL) return NULL;

    pq->data = (void **)malloc(initial_cap * sizeof(*(pq->data)));
    if (pq->data == NULL) {
        free(pq);
        return NULL;
    }

    pq->size = 0;
    pq->capacity = initial_cap;
    pq->cmp = cmp;
    return pq;
}

static int pq_ensure_capacity(PriorityQueue *pq) {
    if (pq->size < pq->capacity) return 1;

    size_t new_cap = pq->capacity * 2;
    void **resized = (void **)realloc(pq->data, new_cap * sizeof(*(pq->data)));
    if (resized == NULL) {
        fprintf(stderr, "[ERROR] realloc failed while growing capacity from %zu\n", pq->capacity);
        return 0;
    }

    printf("[RESIZE] Dynamic array doubled: capacity %zu -> %zu slots\n", pq->capacity, new_cap);
    pq->data = resized;
    pq->capacity = new_cap;
    return 1;
}

int pq_enqueue(PriorityQueue *pq, void *item) {
    if (pq == NULL || item == NULL) return 0;
    if (!pq_ensure_capacity(pq)) return 0;

    size_t i = pq->size;
    pq->data[pq->size++] = item;

    /* Heapify-Up (Sift-Up): restore heap invariant in O(log N) */
    while (i > 0) {
        size_t parent = (i - 1) / 2;
        if (pq->cmp(pq->data[i], pq->data[parent]) > 0) {
            swap_ptrs(&pq->data[i], &pq->data[parent]);
            i = parent;
        } else {
            break;
        }
    }
    return 1;
}

void *pq_peek(const PriorityQueue *pq) {
    if (pq == NULL || pq->size == 0) return NULL;
    return pq->data[0];
}

void *pq_dequeue(PriorityQueue *pq) {
    if (pq == NULL || pq->size == 0) return NULL;

    void *top = pq->data[0];
    pq->data[0] = pq->data[--pq->size];

    /* Heapify-Down (Sift-Down): restore heap invariant in O(log N) */
    size_t i = 0;
    while (2 * i + 1 < pq->size) {
        size_t left = 2 * i + 1;
        size_t right = left + 1;
        size_t best = left;

        if (right < pq->size && pq->cmp(pq->data[right], pq->data[left]) > 0) {
            best = right;
        }
        if (pq->cmp(pq->data[best], pq->data[i]) > 0) {
            swap_ptrs(&pq->data[i], &pq->data[best]);
            i = best;
        } else {
            break;
        }
    }
    return top;
}

void pq_destroy(PriorityQueue *pq, void (*free_item)(void *)) {
    if (pq == NULL) return;
    if (free_item != NULL) {
        for (size_t i = 0; i < pq->size; i++) {
            free_item(pq->data[i]);
            pq->data[i] = NULL;
        }
    }
    free(pq->data);
    pq->data = NULL;
    pq->size = 0;
    pq->capacity = 0;
    free(pq);
}

/* Max-Priority comparator: higher priority number wins; lower id breaks ties */
int cmp_triage_max(const void *a, const void *b) {
    const TriageTask *ta = (const TriageTask *)a;
    const TriageTask *tb = (const TriageTask *)b;
    if (ta->priority != tb->priority) {
        return (ta->priority > tb->priority) ? 1 : -1;
    }
    return (ta->id < tb->id) ? 1 : ((ta->id > tb->id) ? -1 : 0);
}

/* Min-Priority comparator: lower priority number wins (e.g. shortest job first) */
int cmp_triage_min(const void *a, const void *b) {
    const TriageTask *ta = (const TriageTask *)a;
    const TriageTask *tb = (const TriageTask *)b;
    if (ta->priority != tb->priority) {
        return (ta->priority < tb->priority) ? 1 : -1;
    }
    return (ta->id < tb->id) ? 1 : ((ta->id > tb->id) ? -1 : 0);
}

static TriageTask *make_task(int id, int priority, const char *name) {
    TriageTask *t = (TriageTask *)malloc(sizeof(*t));
    if (t == NULL) return NULL;
    t->id = id;
    t->priority = priority;
    strncpy(t->name, name, sizeof(t->name) - 1);
    t->name[sizeof(t->name) - 1] = '\0';
    return t;
}

int main(void) {
    printf("=== Generic Dynamic-Array Priority Queue (ER Triage Demo) ===\n\n");

    /* Start with capacity = 2 to clearly observe 2 -> 4 -> 8 doubling */
    PriorityQueue *er = pq_create(2, cmp_triage_max);
    if (er == NULL) {
        fprintf(stderr, "Failed to allocate PriorityQueue.\n");
        return 1;
    }

    const struct {
        int id;
        int priority;
        const char *name;
    } arrivals[] = {
        {101, 3, "Ankle Sprain"},
        {102, 7, "High Fever"},
        {103, 10, "Cardiac Arrest"},
        {104, 5, "Deep Laceration"},
        {105, 9, "Stroke Alert"}
    };

    size_t count = sizeof(arrivals) / sizeof(arrivals[0]);
    for (size_t i = 0; i < count; i++) {
        TriageTask *t = make_task(arrivals[i].id, arrivals[i].priority, arrivals[i].name);
        if (t == NULL || !pq_enqueue(er, t)) {
            free(t);
            pq_destroy(er, free);
            return 1;
        }
        TriageTask *top = (TriageTask *)pq_peek(er);
        printf("[ENQUEUE] #%d %-16s (Pri %2d) | size=%zu cap=%zu | peek='#%d %s (Pri %d)'\n",
               t->id, t->name, t->priority, er->size, er->capacity,
               top->id, top->name, top->priority);
    }

    printf("\n--- Serving ER Patients in Max-Priority Order ---\n");
    while (er->size > 0) {
        TriageTask *served = (TriageTask *)pq_dequeue(er);
        printf("[DEQUEUE] Treating #%d %-16s (Pri %2d) | remaining=%zu\n",
               served->id, served->name, served->priority, er->size);
        free(served);
    }

    /* Underflow guard check on empty queue */
    if (pq_dequeue(er) == NULL && pq_peek(er) == NULL) {
        printf("[GUARD]   Empty queue safely returned NULL on peek/dequeue.\n");
    }
    pq_destroy(er, free);

    printf("\n--- Reusing Same Generic Struct as Min-Priority Queue ---\n");
    PriorityQueue *min_pq = pq_create(2, cmp_triage_min);
    if (min_pq == NULL) return 1;

    pq_enqueue(min_pq, make_task(201, 45, "Log Archive (45ms)"));
    pq_enqueue(min_pq, make_task(202, 8, "Heartbeat Ping (8ms)"));
    pq_enqueue(min_pq, make_task(203, 19, "Cache Flush (19ms)"));

    while (min_pq->size > 0) {
        TriageTask *job = (TriageTask *)pq_dequeue(min_pq);
        printf("[DEQUEUE-MIN] Ran #%d %-22s (Cost %d)\n", job->id, job->name, job->priority);
        free(job);
    }
    pq_destroy(min_pq, free);

    printf("\nAll dynamic heap buffers and task payloads freed cleanly.\n");
    return 0;
}
