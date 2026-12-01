/**
 * ============================================================================
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)
 * Mentor: Sukanta Hui
 * Topic: Open Addressing Techniques - Linear Probing, Quadratic Probing,
 *        and Double Hashing (M = 11 Prime Table Demonstration)
 * Module: Hash Tables, Collision Resolution & Hash Functions
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>

#define TABLE_SIZE 11
#define DOUBLE_HASH_PRIME 7

typedef enum {
    PROBE_LINEAR = 0,
    PROBE_QUADRATIC = 1,
    PROBE_DOUBLE = 2
} ProbeMode;

typedef enum {
    SLOT_EMPTY = 0,
    SLOT_OCCUPIED = 1,
    SLOT_DELETED = 2
} SlotState;

typedef struct {
    int key;
    SlotState state;
} HashSlot;

typedef struct {
    HashSlot *slots;
    int capacity;
    int size;
    ProbeMode mode;
    int totalProbes;
} OpenHashTable;

static const char *modeName(ProbeMode mode) {
    switch (mode) {
        case PROBE_LINEAR:    return "Linear Probing";
        case PROBE_QUADRATIC: return "Quadratic Probing";
        case PROBE_DOUBLE:    return "Double Hashing";
        default:              return "Unknown";
    }
}

static int primaryHash(int key, int capacity) {
    int rem = key % capacity;
    return (rem < 0) ? (rem + capacity) : rem;
}

static int secondaryHash(int key) {
    int rem = key % DOUBLE_HASH_PRIME;
    if (rem < 0) {
        rem += DOUBLE_HASH_PRIME;
    }
    return DOUBLE_HASH_PRIME - rem; /* Always in [1, DOUBLE_HASH_PRIME] */
}

static int computeProbeIndex(int key, int step, int capacity, ProbeMode mode) {
    int h1 = primaryHash(key, capacity);
    if (mode == PROBE_LINEAR) {
        return (h1 + step) % capacity;
    } else if (mode == PROBE_QUADRATIC) {
        /* c1 = 0, c2 = 1 => h(k, i) = (h1(k) + i^2) mod M */
        long long offset = (long long)step * (long long)step;
        return (int)((h1 + offset) % capacity);
    } else {
        int h2 = secondaryHash(key);
        long long offset = (long long)step * (long long)h2;
        return (int)((h1 + offset) % capacity);
    }
}

static OpenHashTable *createHashTable(int capacity, ProbeMode mode) {
    OpenHashTable *ht = (OpenHashTable *)malloc(sizeof(*ht));
    if (!ht) {
        fprintf(stderr, "Memory allocation failed for OpenHashTable.\n");
        exit(EXIT_FAILURE);
    }

    ht->slots = (HashSlot *)calloc((size_t)capacity, sizeof(*ht->slots));
    if (!ht->slots) {
        free(ht);
        fprintf(stderr, "Memory allocation failed for HashSlot array.\n");
        exit(EXIT_FAILURE);
    }

    ht->capacity = capacity;
    ht->size = 0;
    ht->mode = mode;
    ht->totalProbes = 0;
    return ht;
}

static void destroyHashTable(OpenHashTable **htPtr) {
    if (!htPtr || !*htPtr) {
        return;
    }
    free((*htPtr)->slots);
    (*htPtr)->slots = NULL;
    free(*htPtr);
    *htPtr = NULL;
}

static bool insertKey(OpenHashTable *ht, int key, int *probesUsed) {
    if (!ht) {
        return false;
    }

    int firstDeletedIdx = -1;
    int probes = 0;

    printf("  Insert %-3d | h1=%2d", key, primaryHash(key, ht->capacity));
    if (ht->mode == PROBE_DOUBLE) {
        printf(", h2=%d", secondaryHash(key));
    }
    printf(" | path: ");

    for (int i = 0; i < ht->capacity; i++) {
        int idx = computeProbeIndex(key, i, ht->capacity, ht->mode);
        probes++;
        printf("[%d]", idx);

        SlotState st = ht->slots[idx].state;
        if (st == SLOT_OCCUPIED && ht->slots[idx].key == key) {
            printf(" -> duplicate key ignored (%d probes)\n", probes);
            ht->totalProbes += probes;
            if (probesUsed) *probesUsed = probes;
            return true;
        }

        if (st == SLOT_DELETED && firstDeletedIdx == -1) {
            firstDeletedIdx = idx;
            printf("(tomb) ");
            continue;
        }

        if (st == SLOT_EMPTY) {
            int target = (firstDeletedIdx != -1) ? firstDeletedIdx : idx;
            ht->slots[target].key = key;
            ht->slots[target].state = SLOT_OCCUPIED;
            ht->size++;
            ht->totalProbes += probes;
            if (probesUsed) *probesUsed = probes;
            printf(" -> placed at [%d] (%d probe%s)\n", target, probes, probes == 1 ? "" : "s");
            return true;
        }

        printf("->");
    }

    if (firstDeletedIdx != -1) {
        ht->slots[firstDeletedIdx].key = key;
        ht->slots[firstDeletedIdx].state = SLOT_OCCUPIED;
        ht->size++;
        ht->totalProbes += probes;
        if (probesUsed) *probesUsed = probes;
        printf(" -> recycled tombstone [%d] (%d probes)\n", firstDeletedIdx, probes);
        return true;
    }

    ht->totalProbes += probes;
    if (probesUsed) *probesUsed = probes;
    printf(" -> FAILED (no reachable empty slot in %d probes)\n", probes);
    return false;
}

static int searchKey(const OpenHashTable *ht, int key, int *probesUsed) {
    if (!ht) {
        return -1;
    }
    int probes = 0;
    for (int i = 0; i < ht->capacity; i++) {
        int idx = computeProbeIndex(key, i, ht->capacity, ht->mode);
        probes++;
        if (ht->slots[idx].state == SLOT_EMPTY) {
            if (probesUsed) *probesUsed = probes;
            return -1;
        }
        if (ht->slots[idx].state == SLOT_OCCUPIED && ht->slots[idx].key == key) {
            if (probesUsed) *probesUsed = probes;
            return idx;
        }
    }
    if (probesUsed) *probesUsed = probes;
    return -1;
}

static int maxContiguousCluster(const OpenHashTable *ht) {
    int maxRun = 0;
    for (int start = 0; start < ht->capacity; start++) {
        if (ht->slots[start].state != SLOT_OCCUPIED) {
            continue;
        }
        int run = 0;
        for (int offset = 0; offset < ht->capacity; offset++) {
            int idx = (start + offset) % ht->capacity;
            if (ht->slots[idx].state == SLOT_OCCUPIED) {
                run++;
            } else {
                break;
            }
        }
        if (run > maxRun) {
            maxRun = run;
        }
    }
    return maxRun;
}

static void printTable(const OpenHashTable *ht) {
    printf("  Slot Index : ");
    for (int i = 0; i < ht->capacity; i++) {
        printf(" %2d ", i);
    }
    printf("\n  Key Value  : ");
    for (int i = 0; i < ht->capacity; i++) {
        if (ht->slots[i].state == SLOT_OCCUPIED) {
            printf(" %2d ", ht->slots[i].key);
        } else if (ht->slots[i].state == SLOT_DELETED) {
            printf("  X ");
        } else {
            printf("  . ");
        }
    }
    printf("\n");
}

static void runSimulation(ProbeMode mode, const int *keys, int count) {
    OpenHashTable *ht = createHashTable(TABLE_SIZE, mode);

    printf("-----------------------------------------------------------------\n");
    printf("MODE: %s (M = %d)\n", modeName(mode), TABLE_SIZE);
    printf("-----------------------------------------------------------------\n");

    int inserted = 0;
    for (int i = 0; i < count; i++) {
        int probes = 0;
        if (insertKey(ht, keys[i], &probes)) {
            inserted++;
        }
    }

    printf("\nFinal Table Snapshot:\n");
    printTable(ht);

    int maxCluster = maxContiguousCluster(ht);
    double loadFactor = (double)ht->size / (double)ht->capacity;
    double avgProbes = (double)ht->totalProbes / (double)count;

    printf("  Load Factor (alpha)      : %d/%d = %.2f\n", ht->size, ht->capacity, loadFactor);
    printf("  Inserted / Attempted     : %d / %d\n", inserted, count);
    printf("  Total Probes             : %d (avg %.2f probes/insert)\n", ht->totalProbes, avgProbes);
    printf("  Max Contiguous Cluster   : %d slot(s)\n", maxCluster);

    int searchTargets[] = {44, 34, 99};
    int searchCount = (int)(sizeof(searchTargets) / sizeof(searchTargets[0]));
    printf("  Search Verification      :\n");
    for (int i = 0; i < searchCount; i++) {
        int p = 0;
        int foundIdx = searchKey(ht, searchTargets[i], &p);
        if (foundIdx != -1) {
            printf("    Key %2d -> FOUND at slot [%d] (%d probe%s)\n",
                   searchTargets[i], foundIdx, p, p == 1 ? "" : "s");
        } else {
            printf("    Key %2d -> NOT FOUND (%d probe%s)\n",
                   searchTargets[i], p, p == 1 ? "" : "s");
        }
    }
    printf("\n");

    destroyHashTable(&ht);
}

int main(void) {
    printf("=================================================================\n");
    printf("     CODER & ACCOTAX - DATA STRUCTURES & ALGORITHMS IN C         \n");
    printf("     Mentor: Sukanta Hui - Barrackpore Lab Demonstration         \n");
    printf("=================================================================\n\n");

    /* Keys chosen to provoke collisions at h1=0 (22,33,44,55) and h1=1 (12,23,34) */
    const int clusterKeys[] = {22, 33, 44, 55, 12, 23, 34};
    int n = (int)(sizeof(clusterKeys) / sizeof(clusterKeys[0]));

    runSimulation(PROBE_LINEAR, clusterKeys, n);
    runSimulation(PROBE_QUADRATIC, clusterKeys, n);
    runSimulation(PROBE_DOUBLE, clusterKeys, n);

    return 0;
}
