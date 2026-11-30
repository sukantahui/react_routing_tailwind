const questions = [
  {
    id: 1,
    question: "In Open Addressing, where are colliding keys stored when their primary home slot h1(k) is already occupied?",
    options: [
      "Inside another empty slot within the same fixed-size hash table array using a deterministic probe sequence",
      "Inside a dynamically allocated linked list attached to the colliding bucket",
      "In an external binary search tree stored outside the hash table",
      "They are discarded if the home slot is occupied"
    ],
    answer: "Inside another empty slot within the same fixed-size hash table array using a deterministic probe sequence",
    explanation: "Open Addressing stores every element directly in the table array itself (no external chains or next pointers). On a collision, a probe sequence h(k, 0), h(k, 1), ..., h(k, M-1) searches for an available slot."
  },
  {
    id: 2,
    question: "What is the theoretical maximum load factor (alpha = n / M) possible in an Open Addressing hash table?",
    options: [
      "1.0 (100% full), because at most M keys can fit in M array slots",
      "2.0, because each slot can hold two colliding keys",
      "Unbounded (can exceed 5.0 like Separate Chaining)",
      "0.25, because three-quarters of the array must remain reserved for pointers"
    ],
    answer: "1.0 (100% full), because at most M keys can fit in M array slots",
    explanation: "Since all keys reside inside the M slots of the array, the number of stored keys n can never exceed M, meaning alpha <= 1.0."
  },
  {
    id: 3,
    question: "Which probe formula defines Linear Probing for a table of size M?",
    options: [
      "h(k, i) = (h1(k) + i) mod M",
      "h(k, i) = (h1(k) + i^2) mod M",
      "h(k, i) = (h1(k) + i * h2(k)) mod M",
      "h(k, i) = (h1(k) * i) mod M"
    ],
    answer: "h(k, i) = (h1(k) + i) mod M",
    explanation: "Linear Probing steps forward sequentially by 1 slot at each collision (wrapping around modulo M): h1(k), h1(k)+1, h1(k)+2, and so on."
  },
  {
    id: 4,
    question: "What phenomenon causes Linear Probing performance to degrade sharply as contiguous blocks of occupied slots grow and merge?",
    options: [
      "Primary Clustering",
      "Secondary Clustering",
      "Pointer Chasing Overhead",
      "Stack Overflow"
    ],
    answer: "Primary Clustering",
    explanation: "In Linear Probing, any key that hashes anywhere inside a contiguous run of occupied slots must walk to the end of that run and extend it by 1, making long runs grow even faster."
  },
  {
    id: 5,
    question: "Given M = 11 and h1(k) = k mod 11, suppose 22, 33, and 44 are inserted in order using Linear Probing. At which slot is 44 placed?",
    options: [
      "Slot 2",
      "Slot 0",
      "Slot 4",
      "Slot 9"
    ],
    answer: "Slot 2",
    explanation: "All three keys have h1(k) = 0. Key 22 takes slot 0. Key 33 probes 0 (full) -> 1 (empty), placed at 1. Key 44 probes 0 -> 1 -> 2, placed at slot 2."
  },
  {
    id: 6,
    question: "Why does Linear Probing often outperform Double Hashing on modern CPUs at low load factors (alpha < 0.5)?",
    options: [
      "Adjacent slot probes hit the same 64-byte L1 CPU cache line (high spatial locality)",
      "Linear Probing never encounters collisions when alpha < 0.5",
      "Linear Probing avoids computing any modulo operations",
      "Linear Probing uses O(1) extra heap pointers per slot"
    ],
    answer: "Adjacent slot probes hit the same 64-byte L1 CPU cache line (high spatial locality)",
    explanation: "Because Linear Probing checks slots [idx], [idx+1], [idx+2] sequentially in contiguous memory, multiple probes frequently reside within a single 64-byte L1 cache line (~1ns access) rather than causing cache misses."
  },
  {
    id: 7,
    question: "Which probe formula represents standard Quadratic Probing with c1 = 0 and c2 = 1?",
    options: [
      "h(k, i) = (h1(k) + i^2) mod M",
      "h(k, i) = (h1(k) + 2*i) mod M",
      "h(k, i) = (h1(k) + i * h2(k)) mod M",
      "h(k, i) = (h1(k)^2 + i) mod M"
    ],
    answer: "h(k, i) = (h1(k) + i^2) mod M",
    explanation: "With c1 = 0 and c2 = 1, Quadratic Probing checks h1(k) + 0, + 1, + 4, + 9, + 16, ... (mod M), jumping over adjacent runs to avoid Primary Clustering."
  },
  {
    id: 8,
    question: "Using M = 11 and Quadratic Probing h(k, i) = (k mod 11 + i^2) mod 11, where is 55 placed after 22, 33, and 44 have already been inserted?",
    options: [
      "Slot 9",
      "Slot 3",
      "Slot 5",
      "Slot 4"
    ],
    answer: "Slot 9",
    explanation: "22 takes 0 (i=0). 33 takes 1 (0 + 1^2 = 1). 44 takes 4 (0 + 2^2 = 4). Then 55 probes 0, 1, 4, and for i=3 lands at (0 + 3^2) mod 11 = 9."
  },
  {
    id: 9,
    question: "What clustering issue still affects Quadratic Probing even though it eliminates Primary Clustering?",
    options: [
      "Secondary Clustering: keys sharing the same initial home slot h1(k) follow the exact same probe sequence",
      "Tertiary Clustering: keys with different hash values always collide at slot 0",
      "Heap Fragmentation: every probe allocates a separate heap block",
      "Chain Skew: linked lists grow unequally across buckets"
    ],
    answer: "Secondary Clustering: keys sharing the same initial home slot h1(k) follow the exact same probe sequence",
    explanation: "Because the quadratic offset (c1*i + c2*i^2) depends only on step i and not on key k, any two keys with h1(k1) == h1(k2) walk along the exact same sequence of slots."
  },
  {
    id: 10,
    question: "For Quadratic Probing h(k, i) = (h1(k) + i^2) mod M with prime M, what condition guarantees finding an empty slot during insertion?",
    options: [
      "The table must be at most half full (alpha < 0.5, i.e., n <= M / 2)",
      "The table can be up to 99% full (alpha < 0.99)",
      "M must be an even composite number",
      "Keys must be inserted in strictly sorted order"
    ],
    answer: "The table must be at most half full (alpha < 0.5, i.e., n <= M / 2)",
    explanation: "The squares i^2 mod M for prime M only produce (M + 1)/2 distinct residues (quadratic residues plus 0). Once more than half the table is occupied, an empty slot might never be reached by (h1(k) + i^2) mod M."
  },
  {
    id: 11,
    question: "Which special variant of Quadratic Probing is guaranteed to visit every single slot of a table whose size M is a power of 2 (M = 2^p)?",
    options: [
      "Triangular number probing: h(k, i) = (h1(k) + i*(i + 1)/2) mod M",
      "Pure square probing: h(k, i) = (h1(k) + i^2) mod M",
      "Even-step probing: h(k, i) = (h1(k) + 2*i^2) mod M",
      "Constant probing: h(k, i) = (h1(k) + 4) mod M"
    ],
    answer: "Triangular number probing: h(k, i) = (h1(k) + i*(i + 1)/2) mod M",
    explanation: "Choosing c1 = 1/2 and c2 = 1/2 yields triangular offsets 0, 1, 3, 6, 10, ..., which form a permutation of {0, 1, ..., 2^p - 1} modulo any power of 2."
  },
  {
    id: 12,
    question: "What is the probe sequence formula for Double Hashing?",
    options: [
      "h(k, i) = (h1(k) + i * h2(k)) mod M",
      "h(k, i) = (h1(k) + h2(k)^i) mod M",
      "h(k, i) = (h1(k) * h2(k) + i) mod M",
      "h(k, i) = (h1(k) + i^2 * h2(k)) mod M"
    ],
    answer: "h(k, i) = (h1(k) + i * h2(k)) mod M",
    explanation: "Double Hashing uses a second hash function h2(k) as the key-dependent step size, so each step advances by h2(k) modulo M."
  },
  {
    id: 13,
    question: "What catastrophic bug occurs if the secondary hash function h2(k) ever returns 0 in Double Hashing?",
    options: [
      "The probe index stays stuck at h1(k) for every step i, causing an infinite loop or premature insertion failure",
      "The hash table automatically resizes to zero bytes",
      "It turns Double Hashing into Quadratic Probing",
      "It forces all keys to be placed at slot M - 1"
    ],
    answer: "The probe index stays stuck at h1(k) for every step i, causing an infinite loop or premature insertion failure",
    explanation: "If h2(k) = 0, then (h1(k) + i * 0) mod M equals h1(k) for all i = 0, 1, 2, ..., so no other slot is ever examined."
  },
  {
    id: 14,
    question: "What mathematical relationship between h2(k) and table size M guarantees that Double Hashing probes all M slots before repeating?",
    options: [
      "gcd(h2(k), M) = 1 (h2(k) and M are coprime)",
      "h2(k) must be a multiple of M",
      "h2(k) must always equal 2",
      "M must be divisible by h2(k)"
    ],
    answer: "gcd(h2(k), M) = 1 (h2(k) and M are coprime)",
    explanation: "By modular arithmetic, adding step s = h2(k) repeatedly modulo M visits all M residues if and only if gcd(s, M) = 1. Choosing M prime and 1 <= h2(k) < M automatically satisfies this."
  },
  {
    id: 15,
    question: "Why is h2(k) = R - (k mod R) with a prime R < M (such as M = 11, R = 7) a classic choice for Double Hashing?",
    options: [
      "It always produces a value in [1, R], so h2(k) is never 0 and is guaranteed coprime to prime M",
      "It guarantees h2(k) is always an even number",
      "It makes Double Hashing identical to Linear Probing",
      "It eliminates the need to compute h1(k)"
    ],
    answer: "It always produces a value in [1, R], so h2(k) is never 0 and is guaranteed coprime to prime M",
    explanation: "Since 0 <= (k mod R) <= R - 1, subtracting from R gives a step size in {1, 2, ..., R}. Because R < M and M is prime, every output is non-zero and coprime to M."
  },
  {
    id: 16,
    question: "Using M = 11, h1(k) = k mod 11, and h2(k) = 7 - (k mod 7), suppose slot 0 is occupied by 22. Which slot does key 33 probe immediately after colliding at slot 0?",
    options: [
      "Slot 2",
      "Slot 1",
      "Slot 5",
      "Slot 7"
    ],
    answer: "Slot 2",
    explanation: "For k = 33: h1(33) = 33 mod 11 = 0 (occupied). Then h2(33) = 7 - (33 mod 7) = 7 - 5 = 2. For i = 1, h(33, 1) = (0 + 1 * 2) mod 11 = 2."
  },
  {
    id: 17,
    question: "Why does Double Hashing eliminate both Primary Clustering and Secondary Clustering?",
    options: [
      "Different keys with the same home slot h1(k) almost always receive different step sizes h2(k), giving M^2 distinct probe sequences instead of M",
      "It stores keys in separate linked lists when a collision occurs",
      "It sorts the hash table array after every insertion",
      "It probes only even indices in the array"
    ],
    answer: "Different keys with the same home slot h1(k) almost always receive different step sizes h2(k), giving M^2 distinct probe sequences instead of M",
    explanation: "Linear and Quadratic Probing provide only M possible probe sequences (determined solely by h1(k)). Double Hashing selects both starting slot h1(k) and stride h2(k), closely approximating uniform hashing."
  },
  {
    id: 18,
    question: "Why is simply setting a slot back to SLOT_EMPTY dangerous when deleting a key from an Open Addressing table?",
    options: [
      "It creates a false empty gap that prematurely terminates searchKey() for keys placed further along the same probe chain",
      "It causes the C free() function to fail on program exit",
      "It changes the value of M at runtime",
      "It doubles the load factor immediately"
    ],
    answer: "It creates a false empty gap that prematurely terminates searchKey() for keys placed further along the same probe chain",
    explanation: "Search stops when it encounters SLOT_EMPTY. Removing an intermediate key by marking it EMPTY breaks reachability for any key inserted past that slot."
  },
  {
    id: 19,
    question: "When using Tombstones (SLOT_DELETED) during insertion in Open Addressing, why must insertKey() keep probing past the first tombstone until it reaches SLOT_EMPTY (or finds the key)?",
    options: [
      "To verify that the key being inserted does not already exist further down the probe sequence before reusing the tombstone",
      "Because tombstones cannot store integer keys in C",
      "To count the total number of elements in the heap",
      "Because Quadratic Probing cannot stop at SLOT_EMPTY"
    ],
    answer: "To verify that the key being inserted does not already exist further down the probe sequence before reusing the tombstone",
    explanation: "If you stopped immediately at the first tombstone and inserted k, a duplicate copy of k sitting further down the probe sequence would violate set uniqueness. Recording firstDeletedIdx and continuing until SLOT_EMPTY prevents duplicates."
  },
  {
    id: 20,
    question: "In C, if a signed integer key can be negative (e.g., -15) and M = 11, why is `int h1 = key % M;` unsafe without adjustment?",
    options: [
      "In C, the % operator preserves the sign of the dividend, producing -4 instead of +7 and causing an out-of-bounds negative array index",
      "In C, % automatically converts negative integers to floating-point numbers",
      "The compiler rejects % on negative integers with a syntax error",
      "Negative keys always cause division by zero"
    ],
    answer: "In C, the % operator preserves the sign of the dividend, producing -4 instead of +7 and causing an out-of-bounds negative array index",
    explanation: "In C99/C11, -15 % 11 evaluates to -4. Indexing slots[-4] causes undefined behavior / memory corruption. Using `int rem = key % M; return (rem < 0) ? (rem + M) : rem;` guarantees a valid index in [0, M-1]."
  },
  {
    id: 21,
    question: "In C, why is `(h1 + (long long)i * i) % M` safer than `(h1 + i * i) % M` for large table capacities M?",
    options: [
      "Casting to long long prevents signed 32-bit integer overflow when computing i * i before the modulo reduction",
      "long long forces the array to live on the stack instead of the heap",
      "It automatically enables Double Hashing",
      "It cuts memory usage in half"
    ],
    answer: "Casting to long long prevents signed 32-bit integer overflow when computing i * i before the modulo reduction",
    explanation: "If i exceeds 46,340 (sqrt of 2^31 - 1), 32-bit signed `i * i` triggers signed integer overflow (undefined behavior in C). Using 64-bit `long long` avoids overflow before taking `% M`."
  },
  {
    id: 22,
    question: "Under uniform hashing assumptions (approximated by Double Hashing), what is the expected number of probes for an unsuccessful search at load factor alpha < 1?",
    options: [
      "1 / (1 - alpha)",
      "alpha / 2",
      "log2(M)",
      "1 / alpha"
    ],
    answer: "1 / (1 - alpha)",
    explanation: "Each probe hits an occupied slot with probability ~alpha, so the expected probes follow a geometric distribution with mean 1 / (1 - alpha). At alpha = 0.5, expected unsuccessful probes ~2; at alpha = 0.9, ~10."
  },
  {
    id: 23,
    question: "How does Linear Probing expected probe count behave compared to Double Hashing as load factor alpha approaches 0.9?",
    options: [
      "Linear Probing degrades much worse (~1 / (1 - alpha)^2, ~50 probes for unsuccessful search) due to Primary Clustering, whereas Double Hashing stays near 1 / (1 - alpha) (~10 probes)",
      "Linear Probing becomes O(1) while Double Hashing becomes O(N)",
      "Both require exactly 1 probe regardless of load factor",
      "Double Hashing fails completely whenever alpha > 0.5"
    ],
    answer: "Linear Probing degrades much worse (~1 / (1 - alpha)^2, ~50 probes for unsuccessful search) due to Primary Clustering, whereas Double Hashing stays near 1 / (1 - alpha) (~10 probes)",
    explanation: "Knuth proved that Linear Probing unsuccessful search takes ~(1 + 1/(1 - alpha)^2)/2 probes. At alpha = 0.9, that is ~50.5 probes vs ~10 probes for Double Hashing."
  },
  {
    id: 24,
    question: "When initializing a dynamically allocated Open Addressing slot array in C where SLOT_EMPTY = 0, what is a key advantage of `calloc(capacity, sizeof(*slots))` over `malloc`?",
    options: [
      "calloc zero-initializes all bytes, automatically setting every slot state to SLOT_EMPTY (0) in one OS-optimized operation",
      "calloc automatically frees the memory when main() returns",
      "calloc doubles the array capacity whenever alpha > 0.7",
      "calloc stores elements in CPU registers rather than RAM"
    ],
    answer: "calloc zero-initializes all bytes, automatically setting every slot state to SLOT_EMPTY (0) in one OS-optimized operation",
    explanation: "If SLOT_EMPTY is enum value 0, calloc guarantees every slot starts cleanly as SLOT_EMPTY without risking uninitialized garbage states."
  },
  {
    id: 25,
    question: "What happens to Open Addressing search performance if many keys are inserted and deleted repeatedly without ever rehashing, even though the active element count stays small?",
    options: [
      "Accumulated Tombstones (SLOT_DELETED) keep probe chains long because search cannot stop at tombstones, requiring periodic rehashing to purge them",
      "The table shrinks automatically after each deletion",
      "Linear Probing automatically converts into Separate Chaining",
      "Tombstones speed up search by acting like SLOT_EMPTY"
    ],
    answer: "Accumulated Tombstones (SLOT_DELETED) keep probe chains long because search cannot stop at tombstones, requiring periodic rehashing to purge them",
    explanation: "Tombstones occupy slots that search must traverse past. When `(occupied + deleted) / M` exceeds the load threshold, rehashing into a fresh table clears all tombstones and restores O(1) expected probes."
  }
];

export default questions;
