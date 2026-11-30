/**
 * ============================================================================
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)
 * Mentor: Sukanta Hui
 * Topic: Worst-Case O(N) Hash Table Degradation vs Average O(1) Operations
 * Module: Hash Tables, Collision Resolution & Hash Functions
 *
 * Demonstrates:
 *   1. Average O(1) lookups under uniform key spread and controlled load factor
 *   2. Adversarial collision attack (k = c + i * M) degrading chains to O(N)
 *   3. Dynamic rehashing (load factor alpha <= 0.75) vs salted/seeded mixing
 *   4. Full heap ownership and zero-leak teardown (free + NULL)
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <stdbool.h>

typedef struct ChainNode {
    int key;
    int value;
    struct ChainNode *next;
} ChainNode;

typedef struct HashTable {
    ChainNode **buckets;
    size_t capacity;
    size_t size;
    uint64_t secret_seed;
    bool use_seeded_hash;
} HashTable;

static uint64_t splitmix64(uint64_t x) {
    x += 0x9e3779b97f4a7c15ULL;
    x = (x ^ (x >> 30)) * 0xbf58476d1ce4e5b9ULL;
    x = (x ^ (x >> 27)) * 0x94d049bb133111ebULL;
    return x ^ (x >> 31);
}

static size_t compute_bucket(const HashTable *ht, int key) {
    if (!ht || ht->capacity == 0) return 0;

    if (!ht->use_seeded_hash) {
        /* Naive modulo hash: predictable by any caller who knows capacity M */
        long long rem = (long long)key % (long long)ht->capacity;
        if (rem < 0) rem += (long long)ht->capacity;
        return (size_t)rem;
    }

    /* Keyed/seeded mixing: breaks adversarial arithmetic progressions k + i*M */
    uint64_t mixed = splitmix64((uint64_t)(uint32_t)key ^ ht->secret_seed);
    return (size_t)(mixed % (uint64_t)ht->capacity);
}

static HashTable *ht_create(size_t capacity, bool use_seeded, uint64_t seed) {
    if (capacity == 0) return NULL;

    HashTable *ht = malloc(sizeof(*ht));
    if (!ht) return NULL;

    ht->buckets = calloc(capacity, sizeof(*ht->buckets));
    if (!ht->buckets) {
        free(ht);
        return NULL;
    }

    ht->capacity = capacity;
    ht->size = 0;
    ht->secret_seed = seed;
    ht->use_seeded_hash = use_seeded;
    return ht;
}

static void ht_destroy(HashTable *ht) {
    if (!ht) return;

    for (size_t i = 0; i < ht->capacity; i++) {
        ChainNode *curr = ht->buckets[i];
        while (curr) {
            ChainNode *next_node = curr->next;
            free(curr);
            curr = next_node;
        }
        ht->buckets[i] = NULL;
    }

    free(ht->buckets);
    ht->buckets = NULL;
    free(ht);
}

static bool ht_rehash(HashTable *ht, size_t new_capacity) {
    if (!ht || new_capacity == 0) return false;

    ChainNode **new_buckets = calloc(new_capacity, sizeof(*new_buckets));
    if (!new_buckets) return false;

    size_t old_capacity = ht->capacity;
    ChainNode **old_buckets = ht->buckets;
    ht->buckets = new_buckets;
    ht->capacity = new_capacity;

    for (size_t i = 0; i < old_capacity; i++) {
        ChainNode *curr = old_buckets[i];
        while (curr) {
            ChainNode *next_node = curr->next;
            size_t idx = compute_bucket(ht, curr->key);
            curr->next = ht->buckets[idx];
            ht->buckets[idx] = curr;
            curr = next_node;
        }
    }

    free(old_buckets);
    return true;
}

static bool ht_insert(HashTable *ht, int key, int value, size_t *out_steps, bool auto_rehash) {
    if (!ht) return false;

    if (auto_rehash && ((double)(ht->size + 1) / (double)ht->capacity) > 0.75) {
        size_t next_cap = ht->capacity * 2 + 1; /* keep odd capacity */
        if (!ht_rehash(ht, next_cap)) return false;
    }

    size_t idx = compute_bucket(ht, key);
    size_t steps = 1;
    ChainNode *curr = ht->buckets[idx];
    while (curr) {
        if (curr->key == key) {
            curr->value = value;
            if (out_steps) *out_steps = steps;
            return true;
        }
        curr = curr->next;
        steps++;
    }

    ChainNode *node = malloc(sizeof(*node));
    if (!node) return false;
    node->key = key;
    node->value = value;
    node->next = ht->buckets[idx];
    ht->buckets[idx] = node;
    ht->size++;

    if (out_steps) *out_steps = steps;
    return true;
}

static bool ht_search(const HashTable *ht, int key, int *out_value, size_t *out_steps) {
    if (!ht) return false;

    size_t idx = compute_bucket(ht, key);
    size_t steps = 0;
    const ChainNode *curr = ht->buckets[idx];
    while (curr) {
        steps++;
        if (curr->key == key) {
            if (out_value) *out_value = curr->value;
            if (out_steps) *out_steps = steps;
            return true;
        }
        curr = curr->next;
    }

    if (out_steps) *out_steps = steps;
    return false;
}

static size_t ht_max_chain(const HashTable *ht) {
    if (!ht) return 0;
    size_t max_len = 0;
    for (size_t i = 0; i < ht->capacity; i++) {
        size_t len = 0;
        const ChainNode *curr = ht->buckets[i];
        while (curr) {
            len++;
            curr = curr->next;
        }
        if (len > max_len) max_len = len;
    }
    return max_len;
}

static void run_workload(const char *label, const int *keys, size_t n,
                         size_t init_cap, bool seeded, bool auto_rehash) {
    HashTable *ht = ht_create(init_cap, seeded, 0xA5A55A5A9E3779B9ULL);
    if (!ht) {
        fprintf(stderr, "Allocation failed for %s\n", label);
        return;
    }

    size_t total_insert_steps = 0;
    for (size_t i = 0; i < n; i++) {
        size_t steps = 0;
        if (!ht_insert(ht, keys[i], (int)(i * 10), &steps, auto_rehash)) {
            fprintf(stderr, "Insert failed at index %zu\n", i);
            ht_destroy(ht);
            return;
        }
        total_insert_steps += steps;
    }

    size_t total_search_steps = 0;
    for (size_t i = 0; i < n; i++) {
        int val = 0;
        size_t steps = 0;
        ht_search(ht, keys[i], &val, &steps);
        total_search_steps += steps;
    }

    double alpha = (double)ht->size / (double)ht->capacity;
    double avg_search = (double)total_search_steps / (double)n;
    size_t max_chain = ht_max_chain(ht);

    printf("[%s]\n", label);
    printf("  N = %zu, Final M = %zu, Load Factor (alpha) = %.2f\n",
           ht->size, ht->capacity, alpha);
    printf("  Total Insert Probes = %zu | Avg Search Probes = %.2f | Max Chain = %zu\n\n",
           total_insert_steps, avg_search, max_chain);

    ht_destroy(ht);
    ht = NULL;
}

int main(void) {
    enum { N_KEYS = 200 };
    int uniform_keys[N_KEYS];
    int adversarial_keys[N_KEYS];

    /* Case 1: Well-distributed keys; Case 2: Adversarial multiples of M = 11 + 3 */
    for (int i = 0; i < N_KEYS; i++) {
        uniform_keys[i] = i * 37 + 5;
        adversarial_keys[i] = 3 + i * 11;
    }

    printf("=====================================================================\n");
    printf("  BARRACKPORE LAB: HASH TABLE O(1) AVERAGE VS O(N) WORST-CASE DEMO   \n");
    printf("=====================================================================\n\n");

    run_workload("1. Uniform Keys + Auto-Rehash (Average O(1))",
                 uniform_keys, N_KEYS, 11, false, true);

    run_workload("2. Adversarial Keys k = 3 + 11*i, Fixed M=11 (Worst-Case O(N))",
                 adversarial_keys, N_KEYS, 11, false, false);

    run_workload("3. Same Adversarial Keys + Seeded Hash + Rehash (Defense O(1))",
                 adversarial_keys, N_KEYS, 11, true, true);

    return 0;
}
