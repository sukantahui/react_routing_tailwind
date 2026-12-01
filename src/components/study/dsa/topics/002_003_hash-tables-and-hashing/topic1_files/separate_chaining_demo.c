/*
 * Separate Chaining Hash Table in C (M = 7 Buckets)
 * Coder & AccoTax - Barrackpore Lab (DSA-C-201)
 *
 * Demonstrates:
 *   1. Dynamic bucket array allocation via calloc(capacity, sizeof(Node *))
 *   2. Linked-list collision chaining with O(1) head insertion
 *   3. In-place value update on duplicate keys & negative-safe modulo hashing
 *   4. Safe node deletion (head, middle, tail, and non-existent key cases)
 *   5. Complete bottom-up memory cleanup via HashTable ** to prevent dangling pointers
 */

#include <stdio.h>
#include <stdlib.h>

typedef struct Node {
    int key;
    int value;
    struct Node *next; /* 8 bytes on 64-bit; ordered after two 4-byte ints => 0 padding bytes */
} Node;

typedef struct HashTable {
    int capacity;
    int count;
    Node **buckets; /* Heap-allocated array of M bucket head pointers */
} HashTable;

/* Negative-safe modulo hash: maps any signed int cleanly into [0, capacity - 1] */
static int hash_key(int key, int capacity) {
    int idx = key % capacity;
    if (idx < 0) {
        idx += capacity;
    }
    return idx;
}

/* Allocate HashTable wrapper + zero-initialized dynamic bucket array */
HashTable *ht_create(int capacity) {
    if (capacity <= 0) {
        fprintf(stderr, "[ERROR] Bucket capacity must be positive.\n");
        return NULL;
    }

    HashTable *ht = malloc(sizeof(*ht));
    if (ht == NULL) {
        fprintf(stderr, "[ERROR] Failed to allocate HashTable header.\n");
        return NULL;
    }

    ht->capacity = capacity;
    ht->count = 0;

    /* calloc sets every bucket pointer to NULL (0x0) automatically */
    ht->buckets = calloc((size_t)capacity, sizeof(*ht->buckets));
    if (ht->buckets == NULL) {
        fprintf(stderr, "[ERROR] Failed to allocate %d bucket pointers.\n", capacity);
        free(ht);
        return NULL;
    }

    return ht;
}

/* Insert (key, value) or update value if key already exists in the chain */
int ht_insert(HashTable *ht, int key, int value) {
    if (ht == NULL || ht->buckets == NULL) {
        return 0;
    }

    int idx = hash_key(key, ht->capacity);
    Node *curr = ht->buckets[idx];
    int chain_pos = 0;

    /* Step 1: Scan bucket chain for existing key to prevent duplicates */
    while (curr != NULL) {
        if (curr->key == key) {
            curr->value = value;
            printf("[UPDATE] Key %d in bucket[%d] updated to value %d (scanned %d node(s))\n",
                   key, idx, value, chain_pos + 1);
            return 1;
        }
        curr = curr->next;
        chain_pos++;
    }

    /* Step 2: Allocate new node on heap */
    Node *new_node = malloc(sizeof(*new_node));
    if (new_node == NULL) {
        fprintf(stderr, "[ERROR] malloc failed while inserting key %d.\n", key);
        return 0;
    }

    new_node->key = key;
    new_node->value = value;

    /* Step 3: O(1) head insertion (prepend before existing chain head) */
    int collided = (ht->buckets[idx] != NULL);
    new_node->next = ht->buckets[idx];
    ht->buckets[idx] = new_node;
    ht->count++;

    if (collided) {
        printf("[COLLISION -> CHAINED] Key %d hashed to bucket[%d]; prepended at head (chain len = %d)\n",
               key, idx, chain_pos + 1);
    } else {
        printf("[INSERT] Key %d -> Value %d placed in empty bucket[%d]\n",
               key, value, idx);
    }
    return 1;
}

/* Search for key in its hashed bucket chain; stores result in *out_value */
int ht_search(const HashTable *ht, int key, int *out_value) {
    if (ht == NULL || ht->buckets == NULL) {
        return 0;
    }

    int idx = hash_key(key, ht->capacity);
    const Node *curr = ht->buckets[idx];
    int hops = 0;

    while (curr != NULL) {
        hops++;
        if (curr->key == key) {
            if (out_value != NULL) {
                *out_value = curr->value;
            }
            printf("[SEARCH HIT] Key %d found in bucket[%d] -> Value %d (%d hop(s))\n",
                   key, idx, curr->value, hops);
            return 1;
        }
        curr = curr->next;
    }

    printf("[SEARCH MISS] Key %d not found in bucket[%d] (checked %d node(s))\n",
           key, idx, hops);
    return 0;
}

/* Delete key from its bucket chain while preserving downstream links */
int ht_delete(HashTable *ht, int key) {
    if (ht == NULL || ht->buckets == NULL) {
        return 0;
    }

    int idx = hash_key(key, ht->capacity);
    Node *curr = ht->buckets[idx];
    Node *prev = NULL;

    while (curr != NULL) {
        if (curr->key == key) {
            if (prev == NULL) {
                /* Removing the head node of bucket[idx] */
                ht->buckets[idx] = curr->next;
            } else {
                /* Bypassing middle or tail node */
                prev->next = curr->next;
            }
            free(curr);
            ht->count--;
            printf("[DELETE] Removed key %d from bucket[%d] (remaining items = %d)\n",
                   key, idx, ht->count);
            return 1;
        }
        prev = curr;
        curr = curr->next;
    }

    printf("[DELETE MISS] Key %d does not exist in bucket[%d]\n", key, idx);
    return 0;
}

/* Print visual state of all M buckets and compute load factor alpha = n / M */
void ht_print(const HashTable *ht) {
    if (ht == NULL) {
        printf("[NULL TABLE]\n");
        return;
    }

    double alpha = (double)ht->count / (double)ht->capacity;
    printf("\n--- Separate Chaining Table (M=%d, n=%d, alpha=%.2f, sizeof(Node)=%luB) ---\n",
           ht->capacity, ht->count, alpha, (unsigned long)sizeof(Node));

    for (int i = 0; i < ht->capacity; i++) {
        int len = 0;
        const Node *curr = ht->buckets[i];
        printf("Bucket[%d]: ", i);
        while (curr != NULL) {
            printf("[%d:%d] -> ", curr->key, curr->value);
            curr = curr->next;
            len++;
        }
        printf("NULL  (len=%d)\n", len);
    }
    printf("------------------------------------------------------------------------\n\n");
}

/* Bottom-up cleanup: free every chain node, then bucket array, then struct, then NULL caller ptr */
void ht_destroy(HashTable **ht_ref) {
    if (ht_ref == NULL || *ht_ref == NULL) {
        return;
    }

    HashTable *ht = *ht_ref;
    int freed_nodes = 0;

    if (ht->buckets != NULL) {
        for (int i = 0; i < ht->capacity; i++) {
            Node *curr = ht->buckets[i];
            while (curr != NULL) {
                Node *next_node = curr->next; /* Cache next BEFORE free(curr)! */
                free(curr);
                curr = next_node;
                freed_nodes++;
            }
            ht->buckets[i] = NULL;
        }
        free(ht->buckets);
        ht->buckets = NULL;
    }

    free(ht);
    *ht_ref = NULL; /* Neutralize caller pointer against dangling Use-After-Free */
    printf("[CLEANUP] Freed %d chain node(s), bucket array, and table header. Pointer set to NULL.\n",
           freed_nodes);
}

int main(void) {
    printf("=== Separate Chaining Hash Table Demo (M = 7) ===\n\n");

    HashTable *table = ht_create(7);
    if (table == NULL) {
        return EXIT_FAILURE;
    }

    /* Keys 10, 17, 24, 31 all satisfy key % 7 == 3 (deliberate collision chain!) */
    ht_insert(table, 10, 100);
    ht_insert(table, 17, 200);
    ht_insert(table, 24, 300);
    ht_insert(table, 31, 400);

    /* Additional buckets + negative key (-4 % 7 -> bucket 3) */
    ht_insert(table, 7, 70);
    ht_insert(table, 14, 140);
    ht_insert(table, 5, 50);
    ht_insert(table, -4, 999);

    /* Duplicate key update test */
    ht_insert(table, 17, 250);

    ht_print(table);

    /* Search tests */
    int val = 0;
    ht_search(table, 17, &val);
    ht_search(table, 99, &val);

    /* Deletion tests: middle node (24), head node (-4), and missing node (88) */
    printf("\n");
    ht_delete(table, 24);
    ht_delete(table, -4);
    ht_delete(table, 88);

    ht_print(table);

    /* Full deterministic heap cleanup */
    ht_destroy(&table);
    printf("Post-destroy check: table == %s\n", (table == NULL) ? "NULL (Safe)" : "DANGLING!");

    return 0;
}
