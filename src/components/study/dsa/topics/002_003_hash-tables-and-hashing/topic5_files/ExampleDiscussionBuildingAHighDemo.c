/**
 * ============================================================================
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)
 * Mentor: Sukanta Hui
 * Topic 5: Building a High-Speed String Dictionary / Symbol Table in C
 * Module: Hash Tables, Collision Resolution & Hash Functions
 *
 * Demonstrates:
 *  - DJB2 string hash function with unsigned char safety
 *  - Separate Chaining with heap-allocated SymbolNode entries
 *  - Deep-copy string ownership (dup_string) to prevent dangling pointers
 *  - Insert, in-place metadata update, lookup with probe counting, deletion
 *  - Dynamic rehashing when load factor > 0.75 using cached raw_hash
 *  - Complete zero-leak teardown (sym_destroy)
 *
 * Compile:
 *  gcc -D__USE_MINGW_ANSI_STDIO=1 -Wall -Wextra -Werror ExampleDiscussionBuildingAHighDemo.c -o symbol_table
 * ============================================================================
 */

#include <stdbool.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct SymbolNode {
    char *name;
    char *type;
    char *scope;
    int line_no;
    uint32_t raw_hash;
    struct SymbolNode *next;
} SymbolNode;

typedef struct SymbolTable {
    SymbolNode **buckets;
    size_t capacity;
    size_t count;
} SymbolTable;

/* DJB2 hash by Dan Bernstein: hash = hash * 33 + c starting from 5381. */
static uint32_t djb2_hash(const char *str) {
    uint32_t hash = 5381u;
    unsigned char c;

    if (!str) {
        return hash;
    }

    while ((c = (unsigned char)(*str++)) != '\0') {
        hash = ((hash << 5) + hash) + (uint32_t)c;
    }
    return hash;
}

/* Portable deep-copy helper (avoids POSIX strdup dependency under strict C flags). */
static char *dup_string(const char *src) {
    size_t len;
    char *copy;

    if (!src) {
        return NULL;
    }
    len = strlen(src);
    copy = (char *)malloc(len + 1u);
    if (!copy) {
        return NULL;
    }
    memcpy(copy, src, len + 1u);
    return copy;
}

static void free_symbol_node(SymbolNode *node) {
    if (!node) {
        return;
    }
    free(node->name);
    free(node->type);
    free(node->scope);
    node->name = NULL;
    node->type = NULL;
    node->scope = NULL;
    node->next = NULL;
    free(node);
}

static SymbolTable *sym_create(size_t initial_capacity) {
    SymbolTable *st;

    if (initial_capacity == 0u) {
        initial_capacity = 7u;
    }

    st = (SymbolTable *)malloc(sizeof(*st));
    if (!st) {
        return NULL;
    }

    st->buckets = (SymbolNode **)calloc(initial_capacity, sizeof(SymbolNode *));
    if (!st->buckets) {
        free(st);
        return NULL;
    }

    st->capacity = initial_capacity;
    st->count = 0u;
    return st;
}

/* Rehash reuses cached node->raw_hash so strings are never re-hashed or re-copied. */
static bool sym_rehash(SymbolTable *st, size_t new_capacity) {
    SymbolNode **new_buckets;
    size_t i;

    if (!st || new_capacity == 0u) {
        return false;
    }

    new_buckets = (SymbolNode **)calloc(new_capacity, sizeof(SymbolNode *));
    if (!new_buckets) {
        return false;
    }

    for (i = 0u; i < st->capacity; i++) {
        SymbolNode *curr = st->buckets[i];
        while (curr) {
            SymbolNode *next_node = curr->next;
            size_t new_idx = (size_t)(curr->raw_hash % (uint32_t)new_capacity);
            curr->next = new_buckets[new_idx];
            new_buckets[new_idx] = curr;
            curr = next_node;
        }
    }

    free(st->buckets);
    st->buckets = new_buckets;
    st->capacity = new_capacity;
    return true;
}

/* Insert a new symbol or update type/scope/line_no in-place if key already exists. */
static bool sym_put(SymbolTable *st,
                    const char *name,
                    const char *type,
                    const char *scope,
                    int line_no,
                    bool *was_updated_out) {
    uint32_t raw_hash;
    size_t idx;
    SymbolNode *curr;
    SymbolNode *new_node;

    if (!st || !name || !type || !scope) {
        return false;
    }

    raw_hash = djb2_hash(name);
    idx = (size_t)(raw_hash % (uint32_t)st->capacity);

    /* Step 1: Search bucket chain for an existing matching identifier. */
    curr = st->buckets[idx];
    while (curr) {
        if (strcmp(curr->name, name) == 0) {
            char *new_type = dup_string(type);
            char *new_scope = dup_string(scope);
            if (!new_type || !new_scope) {
                free(new_type);
                free(new_scope);
                return false;
            }
            free(curr->type);
            free(curr->scope);
            curr->type = new_type;
            curr->scope = new_scope;
            curr->line_no = line_no;
            if (was_updated_out) {
                *was_updated_out = true;
            }
            return true;
        }
        curr = curr->next;
    }

    /* Step 2: Check load factor threshold (> 0.75) before inserting a new node. */
    if ((st->count + 1u) * 4u > st->capacity * 3u) {
        size_t next_cap = st->capacity * 2u + 3u;
        printf("  [REHASH] Load factor exceeded 0.75 (%zu/%zu) -> resizing to %zu buckets\n",
               st->count + 1u, st->capacity, next_cap);
        if (!sym_rehash(st, next_cap)) {
            return false;
        }
        idx = (size_t)(raw_hash % (uint32_t)st->capacity);
    }

    /* Step 3: Allocate and deep-copy new node at bucket head (O(1) link). */
    new_node = (SymbolNode *)malloc(sizeof(*new_node));
    if (!new_node) {
        return false;
    }
    new_node->name = dup_string(name);
    new_node->type = dup_string(type);
    new_node->scope = dup_string(scope);
    if (!new_node->name || !new_node->type || !new_node->scope) {
        free_symbol_node(new_node);
        return false;
    }

    new_node->line_no = line_no;
    new_node->raw_hash = raw_hash;
    new_node->next = st->buckets[idx];
    st->buckets[idx] = new_node;
    st->count++;

    if (was_updated_out) {
        *was_updated_out = false;
    }
    return true;
}

static const SymbolNode *sym_get(const SymbolTable *st, const char *name, size_t *probes_out) {
    uint32_t raw_hash;
    size_t idx;
    const SymbolNode *curr;
    size_t probes = 0u;

    if (!st || !name) {
        if (probes_out) {
            *probes_out = 0u;
        }
        return NULL;
    }

    raw_hash = djb2_hash(name);
    idx = (size_t)(raw_hash % (uint32_t)st->capacity);
    curr = st->buckets[idx];

    while (curr) {
        probes++;
        if (strcmp(curr->name, name) == 0) {
            if (probes_out) {
                *probes_out = probes;
            }
            return curr;
        }
        curr = curr->next;
    }

    if (probes_out) {
        *probes_out = probes;
    }
    return NULL;
}

static bool sym_delete(SymbolTable *st, const char *name) {
    uint32_t raw_hash;
    size_t idx;
    SymbolNode *curr;
    SymbolNode *prev = NULL;

    if (!st || !name) {
        return false;
    }

    raw_hash = djb2_hash(name);
    idx = (size_t)(raw_hash % (uint32_t)st->capacity);
    curr = st->buckets[idx];

    while (curr) {
        if (strcmp(curr->name, name) == 0) {
            if (prev) {
                prev->next = curr->next;
            } else {
                st->buckets[idx] = curr->next;
            }
            free_symbol_node(curr);
            st->count--;
            return true;
        }
        prev = curr;
        curr = curr->next;
    }

    return false;
}

static void sym_print_buckets(const SymbolTable *st) {
    size_t i;
    double alpha;

    if (!st) {
        return;
    }

    alpha = (double)st->count / (double)st->capacity;
    printf("\n--- Symbol Table Snapshot (entries=%zu, buckets=%zu, load=%.2f) ---\n",
           st->count, st->capacity, alpha);

    for (i = 0u; i < st->capacity; i++) {
        const SymbolNode *curr = st->buckets[i];
        printf("  bucket[%2zu]: ", i);
        if (!curr) {
            printf("NULL\n");
            continue;
        }
        while (curr) {
            printf("[%s | %s | %s | L%d]",
                   curr->name, curr->type, curr->scope, curr->line_no);
            curr = curr->next;
            printf(curr ? " -> " : " -> NULL\n");
        }
    }
    printf("------------------------------------------------------------------------\n\n");
}

static void sym_destroy(SymbolTable *st) {
    size_t i;

    if (!st) {
        return;
    }

    for (i = 0u; i < st->capacity; i++) {
        SymbolNode *curr = st->buckets[i];
        while (curr) {
            SymbolNode *next_node = curr->next;
            free_symbol_node(curr);
            curr = next_node;
        }
        st->buckets[i] = NULL;
    }

    free(st->buckets);
    st->buckets = NULL;
    st->capacity = 0u;
    st->count = 0u;
    free(st);
}

int main(void) {
    typedef struct {
        const char *name;
        const char *type;
        const char *scope;
        int line_no;
    } SampleDecl;

    const SampleDecl decls[] = {
        {"count",  "int",    "main()",   12},
        {"total",  "double", "main()",   13},
        {"idx",    "size_t", "for_loop", 18},
        {"ptr",    "char *", "main()",   21},
        {"maxVal", "int",    "global",    4},
        {"flag",   "bool",   "helper()", 35},
        {"sum",    "double", "main()",   14},
        {"len",    "size_t", "helper()", 36}
    };
    const size_t num_decls = sizeof(decls) / sizeof(decls[0]);
    const char *queries[] = {"count", "idx", "missingVar", "maxVal"};
    size_t i;
    SymbolTable *st;

    printf("=================================================================\n");
    printf("   CODER & ACCOTAX - COMPILER SYMBOL TABLE IN C (DJB2 + CHAINING)\n");
    printf("   Mentor: Sukanta Hui · Barrackpore Lab Demonstration\n");
    printf("=================================================================\n\n");

    st = sym_create(7u);
    if (!st) {
        fprintf(stderr, "Failed to allocate SymbolTable.\n");
        return EXIT_FAILURE;
    }

    printf("1) Inserting C identifier declarations:\n");
    for (i = 0u; i < num_decls; i++) {
        bool updated = false;
        if (!sym_put(st, decls[i].name, decls[i].type, decls[i].scope,
                     decls[i].line_no, &updated)) {
            fprintf(stderr, "Insert failed for '%s'.\n", decls[i].name);
            sym_destroy(st);
            return EXIT_FAILURE;
        }
        printf("  %s %-7s (type=%-6s, scope=%-8s, line=%2d, djb2=%lu, bucket=%zu)\n",
               updated ? "[UPDATE]" : "[INSERT]",
               decls[i].name,
               decls[i].type,
               decls[i].scope,
               decls[i].line_no,
               (unsigned long)djb2_hash(decls[i].name),
               (size_t)(djb2_hash(decls[i].name) % (uint32_t)st->capacity));
    }

    sym_print_buckets(st);

    printf("2) Updating existing identifier 'count' from int -> long long:\n");
    {
        bool updated = false;
        sym_put(st, "count", "long long", "global", 5, &updated);
        printf("  sym_put('count') -> %s\n\n",
               updated ? "Updated metadata in-place (zero duplicate nodes)" : "Inserted new");
    }

    printf("3) Looking up identifiers with probe counts:\n");
    for (i = 0u; i < sizeof(queries) / sizeof(queries[0]); i++) {
        size_t probes = 0u;
        const SymbolNode *found = sym_get(st, queries[i], &probes);
        if (found) {
            printf("  LOOKUP %-10s -> HIT  (probes=%zu, type=%s, scope=%s, line=%d)\n",
                   queries[i], probes, found->type, found->scope, found->line_no);
        } else {
            printf("  LOOKUP %-10s -> MISS (probes=%zu)\n", queries[i], probes);
        }
    }

    printf("\n4) Deleting 'flag' and 'idx' from symbol table:\n");
    printf("  delete('flag') -> %s\n", sym_delete(st, "flag") ? "REMOVED" : "NOT FOUND");
    printf("  delete('idx')  -> %s\n", sym_delete(st, "idx") ? "REMOVED" : "NOT FOUND");

    sym_print_buckets(st);

    sym_destroy(st);
    st = NULL;
    printf("SymbolTable destroyed cleanly: 0 heap leaks.\n");

    return EXIT_SUCCESS;
}
