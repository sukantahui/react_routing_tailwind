/**
 * ============================================================================
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)
 * Mentor: Sukanta Hui
 * Topic: Load Factor Management: Monitoring alpha = n/m, dynamic array doubling,
 *        and full table rehashing in C
 * Module: Hash Tables, Collision Resolution & Hash Functions
 * ============================================================================
 */

#include <limits.h>
#include <stdbool.h>
#include <stdio.h>
#include <stdlib.h>

#define INITIAL_CAPACITY 4
#define MAX_LOAD_FACTOR 0.75

typedef struct Node {
    int key;
    int value;
    struct Node *next;
} Node;

typedef struct {
    Node **buckets;
    int capacity;         /* m: number of buckets */
    int size;             /* n: number of stored key-value pairs */
    double maxLoadFactor; /* threshold for alpha = n / m */
    int rehashCount;
} HashTable;

/* Normalize modulo so negative keys also map into [0, capacity - 1]. */
static int hashIndex(int key, int capacity) {
    int rem = key % capacity;
    return (rem < 0) ? (rem + capacity) : rem;
}

static double currentLoadFactor(const HashTable *ht) {
    if (!ht || ht->capacity <= 0) {
        return 0.0;
    }
    return (double)ht->size / (double)ht->capacity;
}

static HashTable *ht_create(int initialCapacity, double maxLoadFactor) {
    if (initialCapacity <= 0 || maxLoadFactor <= 0.0) {
        return NULL;
    }

    HashTable *ht = (HashTable *)malloc(sizeof(*ht));
    if (!ht) {
        return NULL;
    }

    ht->buckets = (Node **)calloc((size_t)initialCapacity, sizeof(Node *));
    if (!ht->buckets) {
        free(ht);
        return NULL;
    }

    ht->capacity = initialCapacity;
    ht->size = 0;
    ht->maxLoadFactor = maxLoadFactor;
    ht->rehashCount = 0;
    return ht;
}

/* Rehash every existing Node into a fresh bucket array of size newCapacity.
 * Reuses existing Node structs in-place (no per-node malloc/free during rehash).
 */
static bool ht_rehash(HashTable *ht, int newCapacity) {
    if (!ht || newCapacity <= ht->capacity) {
        return false;
    }

    Node **newBuckets = (Node **)calloc((size_t)newCapacity, sizeof(Node *));
    if (!newBuckets) {
        fprintf(stderr, "[OOM] Rehash to m=%d failed; keeping old table (m=%d).\n",
                newCapacity, ht->capacity);
        return false;
    }

    int oldCapacity = ht->capacity;
    printf("\n--- FULL REHASH #%d: m = %d -> %d ---\n",
           ht->rehashCount + 1, oldCapacity, newCapacity);

    for (int i = 0; i < oldCapacity; i++) {
        Node *curr = ht->buckets[i];
        while (curr != NULL) {
            Node *nextNode = curr->next; /* Save chain link before relinking */
            int newIdx = hashIndex(curr->key, newCapacity);

            curr->next = newBuckets[newIdx];
            newBuckets[newIdx] = curr;

            printf("  [MOVE] key=%3d : bucket[%d] (mod %2d) -> bucket[%2d] (mod %2d) [%s]\n",
                   curr->key, i, oldCapacity, newIdx, newCapacity,
                   (i == newIdx) ? "STAYED" : "MOVED");

            curr = nextNode;
        }
    }

    free(ht->buckets);
    ht->buckets = newBuckets;
    ht->capacity = newCapacity;
    ht->rehashCount++;

    printf("--- REHASH COMPLETE: n=%d, m=%d, alpha=%.3f ---\n\n",
           ht->size, ht->capacity, currentLoadFactor(ht));
    return true;
}

static bool ht_insert(HashTable *ht, int key, int value) {
    if (!ht || !ht->buckets) {
        return false;
    }

    int idx = hashIndex(key, ht->capacity);
    Node *curr = ht->buckets[idx];

    /* Duplicate key check: update value without changing size or triggering rehash */
    while (curr != NULL) {
        if (curr->key == key) {
            curr->value = value;
            printf("[UPDATE] key=%3d at bucket[%d] -> val=%d (n=%d, m=%d, alpha=%.3f)\n",
                   key, idx, value, ht->size, ht->capacity, currentLoadFactor(ht));
            return true;
        }
        curr = curr->next;
    }

    Node *newNode = (Node *)malloc(sizeof(*newNode));
    if (!newNode) {
        return false;
    }
    newNode->key = key;
    newNode->value = value;
    newNode->next = ht->buckets[idx];
    ht->buckets[idx] = newNode;
    ht->size++;

    double alpha = currentLoadFactor(ht);
    printf("[INSERT] key=%3d val=%3d -> bucket[%d] | n=%d, m=%d, alpha=%.3f\n",
           key, value, idx, ht->size, ht->capacity, alpha);

    if (alpha >= ht->maxLoadFactor) {
        if (ht->capacity > INT_MAX / 2) {
            fprintf(stderr, "[WARN] Capacity overflow guard hit; skipping resize.\n");
            return true;
        }
        printf("[THRESHOLD] alpha=%.3f >= %.2f -> triggering 2x resize (%d -> %d)\n",
               alpha, ht->maxLoadFactor, ht->capacity, ht->capacity * 2);
        ht_rehash(ht, ht->capacity * 2);
    }

    return true;
}

static bool ht_search(const HashTable *ht, int key, int *outValue) {
    if (!ht || !ht->buckets) {
        return false;
    }
    int idx = hashIndex(key, ht->capacity);
    Node *curr = ht->buckets[idx];
    while (curr != NULL) {
        if (curr->key == key) {
            if (outValue) {
                *outValue = curr->value;
            }
            return true;
        }
        curr = curr->next;
    }
    return false;
}

static bool ht_delete(HashTable *ht, int key) {
    if (!ht || !ht->buckets) {
        return false;
    }
    int idx = hashIndex(key, ht->capacity);
    Node *curr = ht->buckets[idx];
    Node *prev = NULL;

    while (curr != NULL) {
        if (curr->key == key) {
            if (prev) {
                prev->next = curr->next;
            } else {
                ht->buckets[idx] = curr->next;
            }
            free(curr);
            ht->size--;
            printf("[DELETE] key=%3d removed from bucket[%d] | n=%d, m=%d, alpha=%.3f\n",
                   key, idx, ht->size, ht->capacity, currentLoadFactor(ht));
            return true;
        }
        prev = curr;
        curr = curr->next;
    }
    return false;
}

static void ht_print(const HashTable *ht) {
    if (!ht) {
        return;
    }
    printf("=== Hash Table State (n=%d, m=%d, alpha=%.3f, rehashes=%d) ===\n",
           ht->size, ht->capacity, currentLoadFactor(ht), ht->rehashCount);
    for (int i = 0; i < ht->capacity; i++) {
        printf("  Bucket[%2d]: ", i);
        Node *curr = ht->buckets[i];
        if (!curr) {
            printf("EMPTY\n");
            continue;
        }
        while (curr != NULL) {
            printf("(%d:%d) -> ", curr->key, curr->value);
            curr = curr->next;
        }
        printf("NULL\n");
    }
    printf("\n");
}

static void ht_destroy(HashTable *ht) {
    if (!ht) {
        return;
    }
    if (ht->buckets) {
        for (int i = 0; i < ht->capacity; i++) {
            Node *curr = ht->buckets[i];
            while (curr != NULL) {
                Node *nextNode = curr->next;
                free(curr);
                curr = nextNode;
            }
            ht->buckets[i] = NULL;
        }
        free(ht->buckets);
        ht->buckets = NULL;
    }
    ht->capacity = 0;
    ht->size = 0;
    free(ht);
}

int main(void) {
    printf("=================================================================\n");
    printf("   CODER & ACCOTAX - LOAD FACTOR & DYNAMIC REHASHING IN C        \n");
    printf("   Mentor: Sukanta Hui · Barrackpore Lab Demonstration           \n");
    printf("=================================================================\n\n");

    HashTable *ht = ht_create(INITIAL_CAPACITY, MAX_LOAD_FACTOR);
    if (!ht) {
        fprintf(stderr, "Failed to allocate HashTable.\n");
        return EXIT_FAILURE;
    }

    int demoKeys[] = {5, 9, 13, 14, 21, 6, -3};
    int count = (int)(sizeof(demoKeys) / sizeof(demoKeys[0]));

    for (int i = 0; i < count; i++) {
        ht_insert(ht, demoKeys[i], (i + 1) * 100);
    }

    printf("\n");
    /* Updating existing key must not increase n or trigger a rehash */
    ht_insert(ht, 9, 999);

    /* Searching and deleting */
    int foundVal = 0;
    if (ht_search(ht, 5, &foundVal)) {
        printf("[SEARCH] key=  5 found -> val=%d\n", foundVal);
    }
    if (!ht_search(ht, 404, &foundVal)) {
        printf("[SEARCH] key=404 not found\n");
    }

    ht_delete(ht, 13);
    printf("\n");
    ht_print(ht);

    ht_destroy(ht);
    ht = NULL;
    printf("[CLEANUP] All heap nodes and bucket array freed cleanly.\n");
    return EXIT_SUCCESS;
}
