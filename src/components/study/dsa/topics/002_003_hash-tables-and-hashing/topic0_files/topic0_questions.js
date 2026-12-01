const questions = [
  {
    id: 1,
    question: "Why should the hash accumulator in DJB2 be declared as `uint32_t` (or `unsigned long`) rather than a signed `int` in C?",
    options: [
      "Unsigned integer overflow wraps cleanly modulo 2^32, whereas signed integer overflow is Undefined Behavior in C",
      "Signed int variables cannot store numbers larger than 5381",
      "The bit-shift operator << only compiles for unsigned variables",
      "Unsigned integers automatically allocate heap memory for long strings"
    ],
    answer: "Unsigned integer overflow wraps cleanly modulo 2^32, whereas signed integer overflow is Undefined Behavior in C",
    explanation: "In C99/C11, overflowing a signed `int` invokes Undefined Behavior (the compiler may optimize away wrap-around checks), whereas `uint32_t` arithmetic is guaranteed to wrap modulo 2^32 on every step of `hash * 33 + c`."
  },
  {
    id: 2,
    question: "In the C implementation of DJB2, why is `*p` cast to `unsigned char` before adding it to `hash`?",
    options: [
      "On platforms where `char` is signed, byte values 128..255 sign-extend to negative `int` values and corrupt the hash",
      "Because `unsigned char` doubles the bit-width of each character to 16 bits",
      "Because `const char *` pointers cannot be incremented without casting",
      "To convert uppercase ASCII letters into lowercase letters automatically"
    ],
    answer: "On platforms where `char` is signed, byte values 128..255 sign-extend to negative `int` values and corrupt the hash",
    explanation: "If `char` is signed, a UTF-8 byte such as `0xE9` evaluates to `-23`, which promotes to `0xFFFFFFE9` when added to `uint32_t`. Casting via `(const unsigned char *)` keeps byte values strictly in `0..255`."
  },
  {
    id: 3,
    question: "What happens in C if a programmer implements the Division Method naively as `return key % table_size;` and receives `key = -17` with `table_size = 11`?",
    options: [
      "C computes `-6`, causing an out-of-bounds negative array index read or SIGSEGV when indexing `buckets[-6]`",
      "C automatically wraps `-17 % 11` to `+5` like Python does",
      "The compiler refuses to compile `%` with a negative left operand",
      "The modulo operator returns `0` whenever the left operand is negative"
    ],
    answer: "C computes `-6`, causing an out-of-bounds negative array index read or SIGSEGV when indexing `buckets[-6]`",
    explanation: "C99/C11 defines `%` via truncation toward zero: `-17 / 11 == -1` and `-17 % 11 == -6`. Indexing `buckets[-6]` reads memory before the start of the array. Safe code normalizes with `((key % m) + m) % m`."
  },
  {
    id: 4,
    question: "Why is choosing a power of two such as `M = 16` or `M = 64` dangerous for the Division Method `h(k) = k % M`?",
    options: [
      "`k % 2^p` depends exclusively on the lowest `p` bits of `k`, ignoring all upper bits and causing massive collisions on aligned keys",
      "The CPU hardware division unit cannot divide by powers of two",
      "Powers of two require floating-point registers instead of integer ALU registers",
      "It forces the hash table to allocate `2^32` bytes on the stack"
    ],
    answer: "`k % 2^p` depends exclusively on the lowest `p` bits of `k`, ignoring all upper bits and causing massive collisions on aligned keys",
    explanation: "Computing `k % 16` is identical to `k & 15`, which discards bits 4..31. If integer keys are multiples of 16 (like `1008, 1024, 1040, 1056`), every single key lands in bucket `0`."
  },
  {
    id: 5,
    question: "Which table size `M` is generally ideal when using the Division Method `h(k) = k % M`?",
    options: [
      "A prime number that is not close to an exact power of 2 or power of 10",
      "An even composite number ending in `0` such as `100` or `1000`",
      "An exact power of 2 such as `1024`",
      "Zero, so the modulo operator bypasses division"
    ],
    answer: "A prime number that is not close to an exact power of 2 or power of 10",
    explanation: "A prime `M` shares no common factors with key step strides (such as multiples of 2, 4, 8, or 10), forcing all bits of the key to influence the remainder."
  },
  {
    id: 6,
    question: "In Knuth's Multiplication Method `h(k) = floor(M * ((k * A) mod 1))`, what mathematical constant did Donald Knuth recommend for `A`?",
    options: [
      "The golden ratio conjugate `(sqrt(5) - 1) / 2`, approximately `0.6180339887`",
      "Euler's number `e`, approximately `2.7182818284`",
      "Exactly `0.5000000000`",
      "Pi divided by 2, approximately `1.5707963267`"
    ],
    answer: "The golden ratio conjugate `(sqrt(5) - 1) / 2`, approximately `0.6180339887`",
    explanation: "Knuth proved that `A = (sqrt(5) - 1) / 2` distributes consecutive integer keys `k, k+1, k+2, ...` most uniformly across `[0, 1)` without forming large gaps."
  },
  {
    id: 7,
    question: "Why does Knuth's Multiplication Method tolerate `M = 2^p` (a power of 2) cleanly while the Division Method fails on `M = 2^p`?",
    options: [
      "Multiplication by `A` mixes all bits of `k` into the fractional part before multiplying by `M`, making `M` choice far less sensitive",
      "Knuth's method automatically rounds `M` up to the nearest prime at runtime",
      "Multiplication only hashes string keys and never hashes integers",
      "Powers of two make the fractional part `(k * A) mod 1` equal to zero"
    ],
    answer: "Multiplication by `A` mixes all bits of `k` into the fractional part before multiplying by `M`, making `M` choice far less sensitive",
    explanation: "Because `A` is an irrational multiplier, every bit of `k` contributes to the fractional bits right below the binary point, so choosing `M = 2^p` is completely safe and even unlocks fast bit-shifts."
  },
  {
    id: 8,
    question: "How is Knuth's Multiplication Method implemented in pure 32-bit integer arithmetic without `double` when `M = 2^p`?",
    options: [
      "`(uint32_t)(key * 2654435769u) >> (32 - p)`",
      "`(key / 2654435769u) << p`",
      "`(key & 2654435769u) % p`",
      "`(key ^ 5381u) >> p`"
    ],
    answer: "`(uint32_t)(key * 2654435769u) >> (32 - p)`",
    explanation: "`2654435769u` is `floor(2^32 * (sqrt(5) - 1) / 2)`. Multiplying modulo `2^32` keeps the fractional part in the 32-bit word, and right-shifting by `32 - p` extracts the top `p` bits as an index in `0 .. 2^p - 1`."
  },
  {
    id: 9,
    question: "What initial seed value does Daniel J. Bernstein's DJB2 algorithm assign to `hash` before looping over the string?",
    options: [
      "`5381`",
      "`0`",
      "`33`",
      "`2166136261`"
    ],
    answer: "`5381`",
    explanation: "DJB2 initializes `hash = 5381` (`0x1505`). Initializing to a non-zero odd constant ensures that leading null/zero-like inputs or empty strings do not collapse to `0` across steps."
  },
  {
    id: 10,
    question: "Inside the DJB2 loop, why is `((hash << 5) + hash) + c` equivalent to `hash * 33 + c`?",
    options: [
      "Left-shifting by 5 multiplies `hash` by `2^5 = 32`, and adding `hash` once more yields `32 * hash + hash = 33 * hash`",
      "Left-shifting by 5 adds `32` to `hash`, and adding `hash` yields `33`",
      "The `<< 5` operator rotates bits through the carry flag 33 times",
      "It is only equivalent when `c` is a power of two"
    ],
    answer: "Left-shifting by 5 multiplies `hash` by `2^5 = 32`, and adding `hash` once more yields `32 * hash + hash = 33 * hash`",
    explanation: "Historically, Bernstein wrote `(hash << 5) + hash` so older CPUs without fast single-cycle integer multipliers could compute `* 33` using one bit-shift and one addition."
  },
  {
    id: 11,
    question: "If you replace DJB2 with a naive sum of ASCII codes (`hash += c`), what happens for the strings `cat` and `act`?",
    options: [
      "Both produce the exact same hash (`99 + 97 + 116 = 312`), causing a guaranteed collision for every anagram pair",
      "`act` produces a negative hash because `'a'` comes before `'c'`",
      "The compiler detects the anagram at compile time and separates them",
      "`cat` takes O(n^2) time while `act` takes O(1) time"
    ],
    answer: "Both produce the exact same hash (`99 + 97 + 116 = 312`), causing a guaranteed collision for every anagram pair",
    explanation: "Addition alone is commutative (`a + b + c == c + a + b`). Multiplying the accumulator by `33` at every step weights earlier characters by higher powers of `33`, making DJB2 order-sensitive."
  },
  {
    id: 12,
    question: "What is the exact value returned by `hash_djb2_raw(\"a\", 0)` (assuming ASCII `'a' = 97`)?",
    options: [
      "`177670`",
      "`5478`",
      "`177573`",
      "`5381`"
    ],
    answer: "`177670`",
    explanation: "Starting from `5381`, one iteration computes `5381 * 33 + 97 = 177573 + 97 = 177670`."
  },
  {
    id: 13,
    question: "What is the time complexity of computing the DJB2 hash of a C string of length `L` (excluding table lookup after hashing)?",
    options: [
      "`O(L)` because each character is processed once in a single linear pass until the `\\0` terminator",
      "`O(1)` regardless of whether the string has 5 bytes or 5 megabytes",
      "`O(L log L)` due to bit-shift sorting",
      "`O(L^2)` because `* 33` re-reads previous characters"
    ],
    answer: "`O(L)` because each character is processed once in a single linear pass until the `\\0` terminator",
    explanation: "DJB2 performs one shift, two additions, and one pointer increment per byte until `*p == '\\0'`, so runtime scales linearly with string length `L` and uses `O(1)` auxiliary space."
  },
  {
    id: 14,
    question: "What runtime fault occurs if `table_size == 0` is passed unguarded into `key % table_size` in C?",
    options: [
      "Integer division by zero triggers a hardware exception (`SIGFPE` / arithmetic fault), crashing the process",
      "The `%` operator safely returns `0` when the divisor is zero",
      "The OS kernel automatically doubles `table_size` to `2`",
      "It produces a `NULL` pointer dereference (`SIGSEGV`)"
    ],
    answer: "Integer division by zero triggers a hardware exception (`SIGFPE` / arithmetic fault), crashing the process",
    explanation: "Hardware integer division instructions (`idiv`/`div`) raise a divide-by-zero fault (`SIGFPE` on POSIX) if the divisor is `0`. Production hash wrappers must guard `table_size == 0`."
  },
  {
    id: 15,
    question: "What happens if `hash_djb2_raw(NULL, 0)` is called without an explicit `if (str == NULL)` guard?",
    options: [
      "Dereferencing `*p` reads virtual address `0x0`, triggering an immediate Segmentation Fault (`SIGSEGV`)",
      "The `while (*p)` loop treats `NULL` as an empty string and returns `5381`",
      "The C standard library converts `NULL` to `\"null\"` automatically",
      "It returns `-1` to signal an invalid string"
    ],
    answer: "Dereferencing `*p` reads virtual address `0x0`, triggering an immediate Segmentation Fault (`SIGSEGV`)",
    explanation: "Virtual page `0x0` is unmapped by the OS MMU. Checking `*p != '\\0'` on a `NULL` pointer immediately crashes with `SIGSEGV` unless guarded."
  },
  {
    id: 16,
    question: "Which fundamental invariant MUST every valid hash table hash function satisfy?",
    options: [
      "Determinism: identical keys must always produce the exact same hash code across calls",
      "Injectivity: two distinct keys may never produce the same hash code",
      "Monotonicity: if `k1 < k2`, then `h(k1) < h(k2)` must hold",
      "Reversibility: the original key must be uniquely recoverable from `h(k)`"
    ],
    answer: "Determinism: identical keys must always produce the exact same hash code across calls",
    explanation: "Because the key space is larger than `M`, collisions are mathematically unavoidable (Pigeonhole Principle). However, if `h(k)` is not deterministic (e.g., incorporates `rand()` or memory addresses of different buffers), lookups fail completely."
  },
  {
    id: 17,
    question: "Why does hashing a `char *` pointer address `(uintptr_t)str % M` instead of the characters inside `str` break string lookups in C?",
    options: [
      "Two separate buffers holding identical text (`\"Swadeep\"` on stack vs heap) have different memory addresses, so lookups miss",
      "Pointer values cannot be cast to integers in C",
      "Stack addresses are always divisible by prime numbers",
      "The `%` operator only works on 8-bit values"
    ],
    answer: "Two separate buffers holding identical text (`\"Swadeep\"` on stack vs heap) have different memory addresses, so lookups miss",
    explanation: "Value equality (`strcmp(a, b) == 0`) requires hashing the string's byte contents, not the pointer address where a particular copy happens to live."
  },
  {
    id: 18,
    question: "When allocating a hash table bucket array of `M` pointers on the heap with `calloc(M, sizeof(Node *))`, what physical memory benefit do you get compared to `malloc`?",
    options: [
      "All `M` contiguous pointer slots are zero-initialized to `NULL` in one step, preventing uninitialized garbage pointers",
      "`calloc` stores the buckets inside CPU L1 registers instead of RAM",
      "`calloc` automatically frees each node when `main()` returns",
      "`calloc` removes the need to check if the returned pointer is `NULL`"
    ],
    answer: "All `M` contiguous pointer slots are zero-initialized to `NULL` in one step, preventing uninitialized garbage pointers",
    explanation: "Zero-initializing bucket heads guarantees every empty bucket starts as `NULL` rather than garbage bytes, and allocating a contiguous array keeps bucket pointer indexing `O(1)` and cache-friendly."
  },
  {
    id: 19,
    question: "Suppose you design a C struct `typedef struct { char tag; uint32_t hash; size_t bucket; } HashEntry;` on a 64-bit LP64 machine. What is the main memory layout concern?",
    options: [
      "Compiler struct padding inserts 3 bytes after `char tag` to align `uint32_t hash` on a 4-byte boundary, inflating `sizeof(HashEntry)`",
      "The compiler deletes `char tag` to save space",
      "64-bit machines cannot place `uint32_t` and `size_t` in the same struct",
      "Struct padding causes `hash` to lose its bottom 8 bits"
    ],
    answer: "Compiler struct padding inserts 3 bytes after `char tag` to align `uint32_t hash` on a 4-byte boundary, inflating `sizeof(HashEntry)`",
    explanation: "CPUs align multi-byte fields to multiples of their size. Putting a 1-byte `char` before a 4-byte `uint32_t` creates 3 padding bytes; ordering fields largest-to-smallest minimizes wasted padding."
  },
  {
    id: 20,
    question: "In Knuth's floating-point formula `floor(M * ((k * A) mod 1))`, what does `(x) mod 1` mean mathematically?",
    options: [
      "The fractional part `x - floor(x)`, a real number in `[0, 1)`",
      "The remainder of `x` divided by `2`",
      "Rounding `x` up to the nearest integer",
      "Multiplying `x` by `1.0`"
    ],
    answer: "The fractional part `x - floor(x)`, a real number in `[0, 1)`",
    explanation: "For non-negative `x = k * A`, `x - floor(x)` strips the integer part and leaves a fraction in `[0, 1)`. Multiplying by `M` and taking `floor` maps it strictly into `{0, 1, ..., M - 1}`."
  },
  {
    id: 21,
    question: "Suppose `k = 100`, `A = 0.6180339887`, and `M = 10`. Which bucket index does Knuth's Multiplication Method compute?",
    options: [
      "`8`",
      "`0`",
      "`6`",
      "`1`"
    ],
    answer: "`8`",
    explanation: "`100 * 0.6180339887 = 61.80339887`. Its fractional part is `0.80339887`. Multiplying by `M = 10` gives `8.0339887`, and `floor(8.0339887) = 8`."
  },
  {
    id: 22,
    question: "If a hash table reads `hash_djb2_bucket(\"\", 13)` on an empty C string `\"\"`, what happens?",
    options: [
      "The `while (*p != '\\0')` loop executes 0 times and returns `5381 % 13 = 12` safely",
      "It enters an infinite loop because there are no characters",
      "It triggers a divide-by-zero exception",
      "It always returns `0` for empty strings"
    ],
    answer: "The `while (*p != '\\0')` loop executes 0 times and returns `5381 % 13 = 12` safely",
    explanation: "An empty C string starts with `'\\0'`, so the loop terminates immediately leaving `hash = 5381`. `5381 = 413 * 13 + 12`, so `5381 % 13 == 12`."
  },
  {
    id: 23,
    question: "What does the Avalanche Effect measure in hash function engineering?",
    options: [
      "Changing a single input bit or character flips roughly 50% of the output hash bits unpredictably",
      "Memory usage doubles every time a collision happens",
      "All keys with the same prefix land in consecutive buckets",
      "The CPU L1 cache flushes after every modulo instruction"
    ],
    answer: "Changing a single input bit or character flips roughly 50% of the output hash bits unpredictably",
    explanation: "Strong avalanche ensures closely related keys like `user_1` and `user_2` scatter into independent buckets instead of clustering side-by-side."
  },
  {
    id: 24,
    question: "Why should DJB2 NOT be used for password storage or adversarial internet-facing hash tables without a secret key?",
    options: [
      "DJB2 is fast and unkeyed, so attackers can precompute thousands of colliding strings (HashDoS) and lacks cryptographic preimage resistance",
      "DJB2 cannot hash strings longer than 16 characters",
      "DJB2 only runs on 32-bit Windows systems",
      "DJB2 requires floating-point division that fails on passwords"
    ],
    answer: "DJB2 is fast and unkeyed, so attackers can precompute thousands of colliding strings (HashDoS) and lacks cryptographic preimage resistance",
    explanation: "DJB2 is a non-cryptographic hash designed for fast in-memory hash tables. Public-facing servers defending against HashDoS use keyed hashes like SipHash-2-4, and password storage uses slow KDFs like Argon2id."
  },
  {
    id: 25,
    question: "After measuring bucket collision statistics using `size_t *counts = calloc(M, sizeof(*counts))` in C, what cleanup sequence prevents both memory leaks and dangling pointers?",
    options: [
      "`free(counts); counts = NULL;`",
      "`counts = NULL; free(counts);`",
      "`memset(counts, 0, M);` without calling `free`",
      "`free(&counts);`"
    ],
    answer: "`free(counts); counts = NULL;`",
    explanation: "Calling `counts = NULL` before `free(counts)` leaks the heap block because `free(NULL)` is a no-op! Always call `free(counts)` first, then neutralize `counts = NULL` to prevent Use-After-Free."
  }
];

export default questions;
