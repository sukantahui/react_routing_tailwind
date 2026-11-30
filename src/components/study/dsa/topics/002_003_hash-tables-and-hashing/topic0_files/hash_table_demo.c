#include <math.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/*
 * Topic 0: Hash Function Design
 * Demonstrates:
 *   1. Division Method (safe signed-to-bucket mapping in C)
 *   2. Knuth Multiplication Method (Golden Ratio constant A & 32-bit fixed-point)
 *   3. DJB2 String Hashing Algorithm (with step-by-step arithmetic trace)
 *   4. Heap-allocated bucket distribution comparison (Prime M vs Power-of-2 M)
 */

#define KNUTH_A 0.6180339887498949
#define KNUTH_FIXED_32 2654435769u /* floor(2^32 * (sqrt(5) - 1) / 2) */

/* 1. Safe Division Method: handles negative keys without producing negative indices */
size_t hash_division(long long key, size_t table_size) {
    if (table_size == 0) {
        fprintf(stderr, "[ERROR] hash_division: table_size cannot be 0\n");
        return 0;
    }
    long long m = (long long)table_size;
    long long rem = key % m;
    if (rem < 0) {
        rem += m;
    }
    return (size_t)rem;
}

/* 2a. Knuth Multiplication Method (Floating-point formulation) */
size_t hash_multiplication_float(uint32_t key, size_t table_size) {
    if (table_size == 0) {
        fprintf(stderr, "[ERROR] hash_multiplication_float: table_size cannot be 0\n");
        return 0;
    }
    double product = (double)key * KNUTH_A;
    double fractional = product - floor(product);
    return (size_t)floor((double)table_size * fractional);
}

/* 2b. Knuth Fixed-Point Integer Method for power-of-two table size M = 2^p */
size_t hash_multiplication_pow2(uint32_t key, unsigned int p) {
    if (p == 0 || p >= 32) {
        return 0;
    }
    uint32_t product = key * KNUTH_FIXED_32; /* Well-defined mod 2^32 wraparound */
    return (size_t)(product >> (32u - p));
}

/* 3. DJB2 String Hash (unsigned 32-bit arithmetic, safe for extended ASCII/UTF-8) */
uint32_t hash_djb2_raw(const char *str, int trace) {
    if (str == NULL) {
        return 0;
    }

    uint32_t hash = 5381u;
    if (trace) {
        printf("  [DJB2 TRACE] Init: hash = 5381 (0x%08X)\n", hash);
    }

    const unsigned char *p = (const unsigned char *)str;
    size_t step = 0;
    while (*p != '\0') {
        uint32_t c = (uint32_t)(*p);
        uint32_t shifted = hash << 5;          /* hash * 32 */
        uint32_t mult33 = shifted + hash;      /* hash * 33 */
        uint32_t next_hash = mult33 + c;       /* hash * 33 + c (mod 2^32) */

        if (trace) {
            printf("  Step %zu ('%c' = %3u): (%u << 5) + %u + %u = %u (0x%08X)\n",
                   step + 1,
                   (*p >= 32 && *p <= 126) ? *p : '?',
                   c, hash, hash, c, next_hash, next_hash);
        }

        hash = next_hash;
        p++;
        step++;
    }
    return hash;
}

size_t hash_djb2_bucket(const char *str, size_t table_size) {
    if (table_size == 0 || str == NULL) {
        return 0;
    }
    return (size_t)(hash_djb2_raw(str, 0) % (uint32_t)table_size);
}

/* Helper to measure bucket distribution on heap-allocated count array */
void compare_integer_distribution(const int *keys, size_t count, size_t table_size, const char *label) {
    size_t *div_counts = (size_t *)calloc(table_size, sizeof(*div_counts));
    size_t *mul_counts = (size_t *)calloc(table_size, sizeof(*mul_counts));

    if (div_counts == NULL || mul_counts == NULL) {
        fprintf(stderr, "[ERROR] Memory allocation failed\n");
        free(div_counts);
        free(mul_counts);
        return;
    }

    for (size_t i = 0; i < count; i++) {
        size_t d_idx = hash_division((long long)keys[i], table_size);
        size_t m_idx = hash_multiplication_float((uint32_t)keys[i], table_size);
        div_counts[d_idx]++;
        mul_counts[m_idx]++;
    }

    size_t div_collisions = 0;
    size_t mul_collisions = 0;
    for (size_t b = 0; b < table_size; b++) {
        if (div_counts[b] > 1) div_collisions += (div_counts[b] - 1);
        if (mul_counts[b] > 1) mul_collisions += (mul_counts[b] - 1);
    }

    printf("\n[%s] Table Size M = %zu (for %zu keys):\n", label, table_size, count);
    printf("  Division Method      -> Collisions: %zu\n", div_collisions);
    printf("  Knuth Multiplication -> Collisions: %zu\n", mul_collisions);

    free(div_counts);
    div_counts = NULL;
    free(mul_counts);
    mul_counts = NULL;
}

int main(void) {
    printf("=== Hash Function Design Demo (Division, Knuth Multiplication, DJB2) ===\n\n");

    /* 1. Safe Division vs Negative Keys */
    int neg_key = -17;
    size_t m_prime = 11;
    printf("1) Negative Key Trap Check:\n");
    printf("   Raw C remainder (-17 %% 11) = %d (INVALID array index!)\n", neg_key % (int)m_prime);
    printf("   Safe hash_division(-17, 11) = %zu (VALID bucket index)\n\n",
           hash_division((long long)neg_key, m_prime));

    /* 2. Knuth Multiplication Demo */
    uint32_t sample_id = 2048u;
    printf("2) Knuth Multiplication Method (key = %u):\n", sample_id);
    printf("   Float formula (M = 16): bucket %zu\n", hash_multiplication_float(sample_id, 16));
    printf("   Fixed-point shift (M = 2^4 = 16): bucket %zu\n\n", hash_multiplication_pow2(sample_id, 4));

    /* 3. DJB2 Step-by-Step Arithmetic Trace & Anagram Sensitivity */
    printf("3) DJB2 String Hash Step-by-Step Trace for \"Swadeep\":\n");
    uint32_t h_swadeep = hash_djb2_raw("Swadeep", 1);
    printf("   Final DJB2(\"Swadeep\") = %u -> Bucket (mod 13) = %zu\n\n",
           h_swadeep, (size_t)(h_swadeep % 13u));

    printf("4) Order-Sensitivity Check (Anagrams \"cat\" vs \"act\" with M = 13):\n");
    printf("   DJB2(\"cat\") = %10u -> Bucket [%zu]\n",
           hash_djb2_raw("cat", 0), hash_djb2_bucket("cat", 13));
    printf("   DJB2(\"act\") = %10u -> Bucket [%zu]\n",
           hash_djb2_raw("act", 0), hash_djb2_bucket("act", 13));

    /* 5. Batch Collision Comparison: Power-of-2 M=16 vs Prime M=17 on aligned keys */
    int aligned_roll_ids[] = {1008, 1024, 1040, 1056, 1072, 1088, 1104, 1120};
    size_t key_count = sizeof(aligned_roll_ids) / sizeof(aligned_roll_ids[0]);

    compare_integer_distribution(aligned_roll_ids, key_count, 16, "Aligned Keys with Power-of-2");
    compare_integer_distribution(aligned_roll_ids, key_count, 17, "Aligned Keys with Prime");

    return 0;
}
