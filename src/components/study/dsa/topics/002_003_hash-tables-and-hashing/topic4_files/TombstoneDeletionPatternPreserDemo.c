/**
 * ============================================================================
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)
 * Mentor: Sukanta Hui
 * Topic: Tombstone Deletion Pattern: Preserving linear probe lookup chains
 *        while marking deleted slots
 * Module: Hash Tables, Collision Resolution & Hash Functions
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <stddef.h>

typedef enum {
    SLOT_EMPTY = 0,     /* Never used; terminates search probes immediately */
    SLOT_OCCUPIED = 1,  /* Holds an active key-value entry */
    SLOT_DELETED = 2    /* Tombstone: key removed, keep probing past it! */
} SlotState;

typedef struct {
    int key;
    int value;
    SlotState state;
} HashSlot;

typedef struct {
    HashSlot *slots;
    size_t capacity;
    size_t size;        /* Active OCCUPIED entries (n) */
    size_t tombstones;  /* Active DELETED markers (t) */
} HashTable;

static size_t hash_index(int key, size_t capacity) {
    long long m = (long long)capacity;
    long long r = (long long)key % m;
    if (r < 0) {
        r += m;
    }
    return (size_t)r;
}

static HashTable *ht_create(size_t capacity) {
    size_t i;
    HashTable *ht;

    if (capacity == 0) {
        return NULL;
    }

    ht = (HashTable *)malloc(sizeof(*ht));
    if (!ht) {
        return NULL;
    }

    ht->slots = (HashSlot *)malloc(capacity * sizeof(*ht->slots));
    if (!ht->slots) {
        free(ht);
        return NULL;
    }

    ht->capacity = capacity;
    ht->size = 0;
    ht->tombstones = 0;

    for (i = 0; i < capacity; i++) {
        ht->slots[i].key = 0;
        ht->slots[i].value = 0;
        ht->slots[i].state = SLOT_EMPTY;
    }

    return ht;
}

static void ht_destroy(HashTable **ht_ref) {
    if (!ht_ref || !(*ht_ref)) {
        return;
    }
    free((*ht_ref)->slots);
    (*ht_ref)->slots = NULL;
    free(*ht_ref);
    *ht_ref = NULL;
}

static bool ht_rehash(HashTable *ht, size_t new_capacity);

/*
 * Insert or update key -> value using Linear Probing + Tombstone Reuse.
 * Critical invariant: Even after finding a SLOT_DELETED tombstone, keep probing
 * until SLOT_EMPTY (or full cycle) to guarantee the key is not already present
 * further down the probe chain!
 */
static bool ht_insert(HashTable *ht, int key, int value) {
    size_t home;
    size_t step;
    size_t first_tombstone;
    bool has_tombstone = false;

    if (!ht || ht->capacity == 0) {
        return false;
    }

    /* Rehash when effective load (size + tombstones) / capacity >= 0.70 */
    if ((ht->size + ht->tombstones + 1) * 10 >= ht->capacity * 7) {
        size_t next_cap = (ht->size * 2 >= ht->capacity) ? (ht->capacity * 2) : ht->capacity;
        if (!ht_rehash(ht, next_cap)) {
            return false;
        }
    }

    home = hash_index(key, ht->capacity);
    first_tombstone = ht->capacity;

    for (step = 0; step < ht->capacity; step++) {
        size_t idx = (home + step) % ht->capacity;
        HashSlot *slot = &ht->slots[idx];

        if (slot->state == SLOT_OCCUPIED) {
            if (slot->key == key) {
                /* Update existing key in-place without creating duplicate */
                slot->value = value;
                return true;
            }
        } else if (slot->state == SLOT_DELETED) {
            if (!has_tombstone) {
                first_tombstone = idx;
                has_tombstone = true;
            }
        } else { /* SLOT_EMPTY */
            size_t target = has_tombstone ? first_tombstone : idx;
            if (has_tombstone) {
                ht->tombstones--;
            }
            ht->slots[target].key = key;
            ht->slots[target].value = value;
            ht->slots[target].state = SLOT_OCCUPIED;
            ht->size++;
            return true;
        }
    }

    /* Table had no SLOT_EMPTY left (only OCCUPIED + DELETED); reuse tombstone if found */
    if (has_tombstone) {
        ht->tombstones--;
        ht->slots[first_tombstone].key = key;
        ht->slots[first_tombstone].value = value;
        ht->slots[first_tombstone].state = SLOT_OCCUPIED;
        ht->size++;
        return true;
    }

    return false;
}

static bool ht_rehash(HashTable *ht, size_t new_capacity) {
    HashSlot *old_slots;
    size_t old_capacity;
    size_t i;
    HashSlot *new_slots;

    if (!ht || new_capacity == 0) {
        return false;
    }

    new_slots = (HashSlot *)malloc(new_capacity * sizeof(*new_slots));
    if (!new_slots) {
        return false;
    }

    for (i = 0; i < new_capacity; i++) {
        new_slots[i].key = 0;
        new_slots[i].value = 0;
        new_slots[i].state = SLOT_EMPTY;
    }

    old_slots = ht->slots;
    old_capacity = ht->capacity;

    ht->slots = new_slots;
    ht->capacity = new_capacity;
    ht->size = 0;
    ht->tombstones = 0;

    /* Re-insert only OCCUPIED slots; tombstones are permanently purged! */
    for (i = 0; i < old_capacity; i++) {
        if (old_slots[i].state == SLOT_OCCUPIED) {
            size_t home = hash_index(old_slots[i].key, new_capacity);
            size_t step;
            for (step = 0; step < new_capacity; step++) {
                size_t idx = (home + step) % new_capacity;
                if (ht->slots[idx].state == SLOT_EMPTY) {
                    ht->slots[idx].key = old_slots[i].key;
                    ht->slots[idx].value = old_slots[i].value;
                    ht->slots[idx].state = SLOT_OCCUPIED;
                    ht->size++;
                    break;
                }
            }
        }
    }

    free(old_slots);
    return true;
}

/*
 * Search for key:
 * - SLOT_OCCUPIED with matching key -> FOUND
 * - SLOT_DELETED (TOMBSTONE) -> KEEP PROBING!
 * - SLOT_EMPTY -> STOP immediately (NOT FOUND)
 */
static bool ht_search(const HashTable *ht, int key, int *out_value, size_t *out_probes) {
    size_t home;
    size_t step;

    if (!ht || ht->capacity == 0) {
        return false;
    }

    home = hash_index(key, ht->capacity);

    for (step = 0; step < ht->capacity; step++) {
        size_t idx = (home + step) % ht->capacity;
        const HashSlot *slot = &ht->slots[idx];

        if (slot->state == SLOT_EMPTY) {
            if (out_probes) {
                *out_probes = step + 1;
            }
            return false;
        }
        if (slot->state == SLOT_OCCUPIED && slot->key == key) {
            if (out_value) {
                *out_value = slot->value;
            }
            if (out_probes) {
                *out_probes = step + 1;
            }
            return true;
        }
        /* SLOT_DELETED or non-matching OCCUPIED: continue probing */
    }

    if (out_probes) {
        *out_probes = ht->capacity;
    }
    return false;
}

/*
 * Delete key using Tombstone marker (SLOT_DELETED) so downstream probe chains
 * remain intact.
 */
static bool ht_delete_tombstone(HashTable *ht, int key) {
    size_t home;
    size_t step;

    if (!ht || ht->capacity == 0) {
        return false;
    }

    home = hash_index(key, ht->capacity);

    for (step = 0; step < ht->capacity; step++) {
        size_t idx = (home + step) % ht->capacity;
        HashSlot *slot = &ht->slots[idx];

        if (slot->state == SLOT_EMPTY) {
            return false;
        }
        if (slot->state == SLOT_OCCUPIED && slot->key == key) {
            slot->state = SLOT_DELETED;
            slot->key = 0;
            slot->value = 0;
            ht->size--;
            ht->tombstones++;
            return true;
        }
    }

    return false;
}

/*
 * Deliberately buggy Naive Delete (sets slot to SLOT_EMPTY) to demonstrate
 * how wiping a deleted slot severs linear probe chains.
 */
static bool ht_delete_naive_buggy(HashTable *ht, int key) {
    size_t home;
    size_t step;

    if (!ht || ht->capacity == 0) {
        return false;
    }

    home = hash_index(key, ht->capacity);

    for (step = 0; step < ht->capacity; step++) {
        size_t idx = (home + step) % ht->capacity;
        HashSlot *slot = &ht->slots[idx];

        if (slot->state == SLOT_EMPTY) {
            return false;
        }
        if (slot->state == SLOT_OCCUPIED && slot->key == key) {
            slot->state = SLOT_EMPTY;
            slot->key = 0;
            slot->value = 0;
            ht->size--;
            return true;
        }
    }

    return false;
}

static void ht_print_table(const HashTable *ht, const char *label) {
    size_t i;
    printf("--- %s (cap=%zu, size=%zu, tombstones=%zu) ---\n",
           label, ht->capacity, ht->size, ht->tombstones);
    for (i = 0; i < ht->capacity; i++) {
        const HashSlot *s = &ht->slots[i];
        if (s->state == SLOT_EMPTY) {
            printf("  [%zu] EMPTY\n", i);
        } else if (s->state == SLOT_DELETED) {
            printf("  [%zu] TOMBSTONE (DELETED)\n", i);
        } else {
            printf("  [%zu] OCCUPIED  key=%d  val=%d\n", i, s->key, s->value);
        }
    }
    printf("\n");
}

int main(void) {
    HashTable *naive_ht;
    HashTable *tomb_ht;
    int val = 0;
    size_t probes = 0;
    bool found;

    printf("=================================================================\n");
    printf("   CODER & ACCOTAX - TOMBSTONE DELETION PATTERN DEMO (C)         \n");
    printf("   Mentor: Sukanta Hui | Barrackpore Lab                         \n");
    printf("=================================================================\n\n");

    /* 1. Demonstrate why Naive EMPTY Deletion breaks probe chains */
    naive_ht = ht_create(8);
    if (!naive_ht) {
        fprintf(stderr, "Allocation failed.\n");
        return EXIT_FAILURE;
    }

    /* 10 % 8 == 2 (slot 2), 18 % 8 == 2 -> probes to slot 3 */
    ht_insert(naive_ht, 10, 100);
    ht_insert(naive_ht, 18, 180);
    ht_print_table(naive_ht, "Phase 1A: Colliding keys 10 & 18 inserted (M=8)");

    ht_delete_naive_buggy(naive_ht, 10);
    ht_print_table(naive_ht, "Phase 1B: Naive EMPTY delete of key 10 (slot 2)");

    found = ht_search(naive_ht, 18, &val, &probes);
    printf("Naive Search(18): %s after %zu probe(s) -> %s\n\n",
           found ? "FOUND" : "NOT FOUND",
           probes,
           found ? "OK" : "BROKEN CHAIN BUG! (18 is still at slot 3!)");

    /* 2. Demonstrate Tombstone Deletion Pattern preserving lookup chain */
    tomb_ht = ht_create(8);
    if (!tomb_ht) {
        ht_destroy(&naive_ht);
        fprintf(stderr, "Allocation failed.\n");
        return EXIT_FAILURE;
    }

    ht_insert(tomb_ht, 10, 100);
    ht_insert(tomb_ht, 18, 180);
    ht_insert(tomb_ht, 26, 260); /* 26 % 8 == 2 -> probes to slot 4 */
    ht_print_table(tomb_ht, "Phase 2A: Keys 10, 18, 26 collide at slot 2");

    ht_delete_tombstone(tomb_ht, 10);
    ht_print_table(tomb_ht, "Phase 2B: Tombstone delete of key 10 (slot 2 = DELETED)");

    found = ht_search(tomb_ht, 18, &val, &probes);
    printf("Tombstone Search(18): %s (val=%d) in %zu probe(s)\n",
           found ? "FOUND" : "NOT FOUND", val, probes);

    found = ht_search(tomb_ht, 26, &val, &probes);
    printf("Tombstone Search(26): %s (val=%d) in %zu probe(s)\n\n",
           found ? "FOUND" : "NOT FOUND", val, probes);

    /* 3. Demonstrate duplicate-safe Tombstone reuse + Rehash cleanup */
    printf("Inserting key 18 again with updated value 999 (must NOT duplicate)...\n");
    ht_insert(tomb_ht, 18, 999);
    printf("Inserting new key 34 (34 %% 8 == 2 -> reuses Tombstone at slot 2)...\n");
    ht_insert(tomb_ht, 34, 340);
    ht_print_table(tomb_ht, "Phase 3A: Tombstone reused by 34, 18 updated in-place");

    /* Trigger tombstone pollution & rehash cleanup */
    ht_delete_tombstone(tomb_ht, 34);
    ht_delete_tombstone(tomb_ht, 26);
    ht_insert(tomb_ht, 42, 420);
    ht_insert(tomb_ht, 50, 500);
    ht_insert(tomb_ht, 58, 580); /* Triggers rehash when (size+tombstones+1)/cap >= 0.7 */
    ht_print_table(tomb_ht, "Phase 3B: After rehash cleanup (all tombstones purged)");

    ht_destroy(&naive_ht);
    ht_destroy(&tomb_ht);
    printf("All heap memory freed cleanly (naive_ht=NULL, tomb_ht=NULL).\n");

    return EXIT_SUCCESS;
}
