const questions = [
  {
    "id": 1,
    "question": "Under the Simple Uniform Hashing Assumption (SUHA) with separate chaining, what is the expected time complexity of searching for a key in a hash table with N elements and M buckets?",
    "options": [
      "O(1 + alpha), which is O(1) when load factor alpha = N / M is kept bounded by a constant",
      "Always strictly O(log N) regardless of the load factor alpha",
      "Always O(N^2) because every bucket must be scanned sequentially",
      "O(M log M) because buckets are sorted before every lookup"
    ],
    "answer": "O(1 + alpha), which is O(1) when load factor alpha = N / M is kept bounded by a constant",
    "explanation": "Under SUHA, each of the N keys is equally likely to map to any of the M buckets, so the expected chain length is alpha = N / M. Computing the hash takes O(1) and scanning the chain takes O(alpha), giving O(1 + alpha) = O(1) whenever alpha is bounded (e.g., alpha <= 0.75 or alpha <= 1)."
  },
  {
    "id": 2,
    "question": "Why can a hash table with N keys degrade from O(1) average lookup time to Theta(N) worst-case lookup time?",
    "options": [
      "All N keys can hash to the same bucket (or same probe path), turning the bucket into a single linked list of length N",
      "The CPU automatically switches from 64-bit mode to 8-bit mode after 100 inserts",
      "Modulo arithmetic becomes slower as integers grow larger than 100",
      "The operating system moves hash table buckets onto the hard disk"
    ],
    "answer": "All N keys can hash to the same bucket (or same probe path), turning the bucket into a single linked list of length N",
    "explanation": "Hashing maps a huge key universe onto M finite buckets. By the Pigeonhole Principle and deterministic hash predictability, if all N keys collide into one bucket, every search, insert (with duplicate check), or delete must traverse up to N nodes linearly."
  },
  {
    "id": 3,
    "question": "What is the total time complexity of inserting N adversarial colliding keys sequentially into a separate-chaining hash table that checks for duplicates before inserting?",
    "options": [
      "Theta(N^2), because the k-th insertion scans a chain of length k - 1",
      "Theta(N), because linked list insertion is always O(1)",
      "Theta(N log N), because chains self-balance automatically",
      "Theta(1), because all keys share the same bucket index"
    ],
    "answer": "Theta(N^2), because the k-th insertion scans a chain of length k - 1",
    "explanation": "To preserve unique keys, inserting the k-th colliding key requires scanning all k - 1 existing keys in that bucket to confirm it is not a duplicate. Summing 0 + 1 + 2 + ... + (N - 1) yields N(N - 1)/2 = Theta(N^2) comparisons, which is the classic HashDoS attack vector."
  },
  {
    "id": 4,
    "question": "In the Barrackpore classroom lab, Sukanta Sir tests `h(k) = k % 11` with keys `3, 14, 25, 36, 47, ...`. Why do all of these keys land in Bucket 3?",
    "options": [
      "Every key has the form 3 + 11 * i, so each key is congruent to 3 modulo 11",
      "The number 11 is too small to represent odd numbers",
      "C modulo operator rounds down to the nearest prime",
      "SplitMix64 mixing intentionally groups multiples of 11 together"
    ],
    "answer": "Every key has the form 3 + 11 * i, so each key is congruent to 3 modulo 11",
    "explanation": "Because (3 + 11 * i) % 11 == 3 for every non-negative integer i, an adversary who knows M = 11 can craft arbitrarily many distinct integers that all collapse onto Bucket 3."
  },
  {
    "id": 5,
    "question": "In C, what subtle bug occurs when computing `int idx = key % capacity;` if `key` is a negative integer such as `-15` and `capacity` is `11`?",
    "options": [
      "`-15 % 11` evaluates to `-4` in C99/C11, causing an out-of-bounds negative array index `buckets[-4]`",
      "The C compiler automatically converts `-15 % 11` to `+7`",
      "Negative keys always hash to bucket 0 in C",
      "Modulo on negative integers triggers a compile-time error"
    ],
    "answer": "`-15 % 11` evaluates to `-4` in C99/C11, causing an out-of-bounds negative array index `buckets[-4]`",
    "explanation": "In C, the `%` operator truncates toward zero, so the remainder keeps the sign of the dividend. Indexing `buckets[-4]` causes undefined behavior / memory corruption unless normalized via `((key % M) + M) % M` or unsigned casting."
  },
  {
    "id": 6,
    "question": "Suppose an attacker sends 50,000 keys that all collide under `h(k) = k % M`. Will simply doubling `M` via dynamic rehashing (`M -> 2M`) eliminate the collision chain if the keys are multiples of `2M` or share the same unseeded hash?",
    "options": [
      "No; if the hash function is unseeded and predictable (or keys share high common factors), colliding keys can still collapse into one or two buckets after resizing",
      "Yes; doubling capacity always separates any two integers into distinct buckets",
      "Yes; rehashing automatically converts a linked list into a binary heap",
      "No; because rehashing deletes half of the keys"
    ],
    "answer": "No; if the hash function is unseeded and predictable (or keys share high common factors), colliding keys can still collapse into one or two buckets after resizing",
    "explanation": "Resizing controls the load factor alpha = N / M for well-distributed keys, but it cannot defeat adversarial collisions against a fixed deterministic hash function—especially if keys are chosen to collide modulo powers of 2 or share a full 32/64-bit string hash digest."
  },
  {
    "id": 7,
    "question": "What is a HashDoS (Hash Collision Denial-of-Service) attack in real-world web servers and compilers?",
    "options": [
      "Sending crafted HTTP form parameters or JSON keys that all hash to the same bucket, spiking CPU usage from O(N) to O(N^2)",
      "Flooding a server with valid HTTPS certificates until RAM fills up",
      "Overwriting the stack return address using `strcpy()`",
      "Sending SQL queries without an index on the primary key"
    ],
    "answer": "Sending crafted HTTP form parameters or JSON keys that all hash to the same bucket, spiking CPU usage from O(N) to O(N^2)",
    "explanation": "Historically, servers parsing ~64,000 crafted colliding POST keys with deterministic DJB2/Murmur hashes spent minutes of 100% CPU in O(N^2) chain traversal per request—prompting languages like Python, Rust, Ruby, and Go to adopt randomized per-process hash seeds."
  },
  {
    "id": 8,
    "question": "How does per-table or per-process secret seeding (e.g., SipHash-1-3 or SplitMix64 with a runtime CSPRNG seed) defeat HashDoS?",
    "options": [
      "Without knowing the secret runtime seed, an external attacker cannot predict which keys will collide in the hash table",
      "It guarantees mathematically zero collisions for every possible input set",
      "It increases the size of each bucket from 8 bytes to 64 bytes",
      "It sorts every bucket in ascending order on insertion"
    ],
    "answer": "Without knowing the secret runtime seed, an external attacker cannot predict which keys will collide in the hash table",
    "explanation": "Keyed hashing draws the hash function from a secret family H_k at startup. Because the attacker does not know the secret seed, crafted keys appear pseudorandom to the table, restoring expected O(1) bucket sizes."
  },
  {
    "id": 9,
    "question": "Why does Java's `HashMap` convert a bucket from a singly linked list into a Red-Black Tree when chain length reaches `TREEIFY_THRESHOLD` (8) and capacity is at least 64?",
    "options": [
      "To cap worst-case lookup/insert/delete inside an overloaded bucket at O(log N) instead of O(N), while keeping small buckets lightweight as linked lists",
      "To reduce the load factor alpha below 0.1 without resizing",
      "Because linked lists cannot store String keys in Java",
      "To eliminate the need for `hashCode()` completely"
    ],
    "answer": "To cap worst-case lookup/insert/delete inside an overloaded bucket at O(log N) instead of O(N), while keeping small buckets lightweight as linked lists",
    "explanation": "Under random hashing, a chain of length 8 has probability under 1 in 10 million. If an attack or terrible `hashCode()` ever creates a huge bucket, treeification drops worst-case per-operation cost from O(N) to O(log N) (and N insertions from O(N^2) to O(N log N))."
  },
  {
    "id": 10,
    "question": "If you use a power-of-two capacity `M = 2^k` (such as `M = 1024`) with `index = key & (M - 1)`, what happens if all your keys are multiples of 8 (e.g., aligned memory addresses `0x1000, 0x1008, 0x1010, ...`)?",
    "options": [
      "The lower 3 bits are always `000`, so 7 out of every 8 buckets stay completely empty and effective load concentrates into 1/8th of the table",
      "Bitwise AND automatically scrambles the upper bits into the lower bits",
      "Every key maps to a unique slot with zero collisions",
      "The table doubles its capacity on the first insert"
    ],
    "answer": "The lower 3 bits are always `000`, so 7 out of every 8 buckets stay completely empty and effective load concentrates into 1/8th of the table",
    "explanation": "`key & (M - 1)` inspects ONLY the lowest k bits of `key`. Aligned pointers or multiples of 8 have zeroed low bits, leaving 87.5% of buckets unused unless you first apply an avalanche bit-mixer (like SplitMix64 or Fibonacci hashing) or use a prime capacity."
  },
  {
    "id": 11,
    "question": "In Open Addressing (Linear Probing), how does the expected number of probes for an unsuccessful search behave as load factor `alpha` approaches `1.0`?",
    "options": [
      "It grows rapidly as roughly `0.5 * (1 + 1 / (1 - alpha)^2)`, exploding toward O(N) when `alpha -> 1`",
      "It stays constant at exactly 1.5 probes even at `alpha = 0.99`",
      "It shrinks to O(1 / N) because the array is nearly full",
      "It becomes negative once `alpha > 0.5`"
    ],
    "answer": "It grows rapidly as roughly `0.5 * (1 + 1 / (1 - alpha)^2)`, exploding toward O(N) when `alpha -> 1`",
    "explanation": "Unlike separate chaining (which can tolerate alpha = 1.0 with average chain length 1), linear probing suffers severe primary clustering as alpha exceeds 0.70. At alpha = 0.99, `1 / (1 - 0.99)^2 = 10,000`!"
  },
  {
    "id": 12,
    "question": "In Open Addressing, what happens to search performance if many keys are inserted and deleted repeatedly using Tombstones (`DELETED`) without ever rehashing?",
    "options": [
      "Active load factor may be low, yet probe sequences must traverse long runs of Tombstones before finding `EMPTY`, degrading searches toward O(N)",
      "Tombstones automatically merge back into `EMPTY` on every lookup",
      "The table capacity grows automatically when Tombstones exceed 10%",
      "Linear probing skips all Tombstones in O(1) hardware time"
    ],
    "answer": "Active load factor may be low, yet probe sequences must traverse long runs of Tombstones before finding `EMPTY`, degrading searches toward O(N)",
    "explanation": "A lookup in open addressing can only conclude a key is absent when it hits a true `EMPTY` slot, never on a `DELETED` tombstone. Tracking `(size + tombstones) / capacity` and rehashing cleans out dead tombstones and restores O(1) lookups."
  },
  {
    "id": 13,
    "question": "Why must we check `(size + 1) / capacity > 0.75` BEFORE inserting into a hash table, and why is amortized insertion cost still O(1) when capacity doubles?",
    "options": [
      "Doubling capacity makes expensive O(N) rehashes exponentially rare, so total resize work over N inserts is < 2N, yielding O(1) amortized cost per insert",
      "Because resizing only copies the first 10 buckets in O(1) time",
      "Because C `realloc()` moves linked list nodes without updating bucket indices",
      "Because each rehash shrinks the number of elements N by half"
    ],
    "answer": "Doubling capacity makes expensive O(N) rehashes exponentially rare, so total resize work over N inserts is < 2N, yielding O(1) amortized cost per insert",
    "explanation": "By the Aggregate Method of amortized analysis, geometric doubling triggers rehashes at sizes 1, 2, 4, 8, ..., N. The total node relocations sum to 1 + 2 + 4 + ... + N < 2N, so amortized resize overhead per insertion is O(1)."
  },
  {
    "id": 14,
    "question": "If a hash table instead grows capacity linearly by a fixed constant (`new_cap = old_cap + 10`) on rehash, what happens to the total cost of N insertions?",
    "options": [
      "It degrades to Theta(N^2) total time (Theta(N) amortized per insert) because rehashing triggers every 10 elements",
      "It remains O(1) amortized per insert",
      "It improves to O(log N) total time",
      "It eliminates all hash collisions"
    ],
    "answer": "It degrades to Theta(N^2) total time (Theta(N) amortized per insert) because rehashing triggers every 10 elements",
    "explanation": "Additive growth forces N/10 rehashes of sizes 10, 20, 30, ..., N, whose arithmetic series sums to Theta(N^2). Geometric growth (e.g., 2x) is mandatory for O(1) amortized rehashing."
  },
  {
    "id": 15,
    "question": "During `ht_rehash(ht, new_capacity)` in separate chaining, why is it better to relink existing `ChainNode` structs instead of calling `malloc()` for new nodes?",
    "options": [
      "Relinking existing nodes reuses already-allocated heap blocks, saving N `malloc`/`free` calls and preventing partial-allocation leaks on OOM",
      "Because C forbids calling `malloc()` inside a function that loops over an array",
      "Relinking automatically sorts every chain in descending order",
      "Calling `malloc()` during rehash would keep the old bucket indices unchanged"
    ],
    "answer": "Relinking existing nodes reuses already-allocated heap blocks, saving N `malloc`/`free` calls and preventing partial-allocation leaks on OOM",
    "explanation": "You only need one `calloc()` for `new_buckets`. If that fails, the old table stays 100% intact. If it succeeds, you save `curr->next`, recompute `idx = compute_bucket(ht, curr->key)`, and prepend `curr` into `new_buckets[idx]` in zero extra node allocations."
  },
  {
    "id": 16,
    "question": "Why does the `ht_rehash()` loop in C save `ChainNode *next_node = curr->next;` BEFORE writing `curr->next = ht->buckets[idx];`?",
    "options": [
      "Overwriting `curr->next` before saving it would sever the rest of the old bucket's linked list, leaking and losing all remaining nodes in that chain",
      "Because `curr->next` becomes read-only after computing `compute_bucket()`",
      "To reverse the integer values stored inside `curr->key`",
      "Because `free(old_buckets)` reads `curr->next` automatically"
    ],
    "answer": "Overwriting `curr->next` before saving it would sever the rest of the old bucket's linked list, leaking and losing all remaining nodes in that chain",
    "explanation": "Rehashing detaches `curr` from `old_buckets[i]` and prepends it to `new_buckets[idx]`. Saving `next_node` first preserves traversal along the remainder of `old_buckets[i]`."
  },
  {
    "id": 17,
    "question": "What does the 'avalanche effect' mean for a high-quality hash function like MurmurHash3, xxHash, or SplitMix64?",
    "options": [
      "Flipping a single input bit causes each output bit to flip with ~50% probability, breaking structured patterns in sequential or stride keys",
      "All similar keys map into consecutive adjacent buckets for better locality",
      "Collisions trigger an automatic rollback of the previous insertion",
      "The hash output grows exponentially in bit-width with every character"
    ],
    "answer": "Flipping a single input bit causes each output bit to flip with ~50% probability, breaking structured patterns in sequential or stride keys",
    "explanation": "Strong bit-mixing ensures that closely related inputs like `user_1`, `user_2`, `user_3` or `k = 3 + 11*i` scatter independently across the full 64-bit space."
  },
  {
    "id": 18,
    "question": "Why did Abhronila notice in the Barrackpore Lab that `sum_ascii(s) % M` causes severe clustering even on normal English words?",
    "options": [
      "All anagrams (like `listen` and `silent`, or `abc` and `cba`) produce the exact same ASCII sum and collide in the same bucket, and short strings cluster in a narrow range",
      "ASCII addition overflows 64-bit integers for strings longer than 4 bytes",
      "English words always have prime ASCII sums",
      "`sum_ascii` runs in O(N^2) per character"
    ],
    "answer": "All anagrams (like `listen` and `silent`, or `abc` and `cba`) produce the exact same ASCII sum and collide in the same bucket, and short strings cluster in a narrow range",
    "explanation": "Addition is commutative (`a + b == b + a`), so character order is completely ignored! Moreover, 5-letter lowercase words only sum between `5*97 = 485` and `5*122 = 610`, crowding just ~125 values."
  },
  {
    "id": 19,
    "question": "Even with a polynomial rolling hash (`h = h * 31 + c`) used without a secret seed, how can an adversary craft colliding strings?",
    "options": [
      "Using algebraic cancellation (equivalent substrings like `Aa` and `BB` in base 31, since `65*31 + 97 == 66*31 + 66 == 2112`) and chaining them combinatorially",
      "By sending only 1-character strings",
      "By passing uppercase letters only, which hash to 0",
      "By turning off compiler optimizations"
    ],
    "answer": "Using algebraic cancellation (equivalent substrings like `Aa` and `BB` in base 31, since `65*31 + 97 == 66*31 + 66 == 2112`) and chaining them combinatorially",
    "explanation": "Because `('A' - 'B') * 31 + ('a' - 'B') = -31 + 31 = 0`, swapping `Aa` and `BB` at any position preserves the exact 32-bit/64-bit hash! Repeating this across k pairs creates `2^k` distinct colliding strings."
  },
  {
    "id": 20,
    "question": "When is `O(1)` lookup time in a hash table NOT true even when the load factor `alpha` is small (e.g., `alpha = 0.5`)?",
    "options": [
      "When hashing long strings of length L (hashing + equality check costs O(L)), or when a bad hash function / adversarial input forces a single bucket chain to grow to O(N)",
      "When the keys are stored in unsigned 32-bit integers",
      "When `capacity` is a prime number",
      "When `buckets` is allocated with `calloc()` instead of `malloc()`"
    ],
    "answer": "When hashing long strings of length L (hashing + equality check costs O(L)), or when a bad hash function / adversarial input forces a single bucket chain to grow to O(N)",
    "explanation": "Two classic caveats: (1) Big-O `O(1)` assumes constant-size keys; scanning a 1 MB string key costs `O(L)`. (2) `O(1)` is an expected average under uniform hashing, NOT a deterministic worst-case bound for unseeded tables."
  },
  {
    "id": 21,
    "question": "What is the key engineering advantage of Cuckoo Hashing or Perfect Hashing compared to standard unseeded separate chaining?",
    "options": [
      "Cuckoo Hashing guarantees O(1) worst-case lookup time (checking at most 2 candidate slots), and static Perfect Hashing achieves O(1) worst-case lookup with zero collisions",
      "Cuckoo Hashing stores all keys in a single linked list for cache locality",
      "Perfect Hashing works without ever knowing the keys in advance in O(1) space",
      "Both require O(N^2) time for every read operation"
    ],
    "answer": "Cuckoo Hashing guarantees O(1) worst-case lookup time (checking at most 2 candidate slots), and static Perfect Hashing achieves O(1) worst-case lookup with zero collisions",
    "explanation": "In Cuckoo Hashing, any key can live in only `h1(k)` or `h2(k)`, making reads strictly worst-case O(1) (at the cost of occasional O(N) rehashes on cycles during insertion). Static FKS Perfect Hashing guarantees worst-case O(1) lookups for fixed key sets."
  },
  {
    "id": 22,
    "question": "In Tuhina's cache benchmark, why does a Separate Chaining hash table with long collision chains suffer even worse wall-clock latency than an array scan of the same length N?",
    "options": [
      "Each `curr = curr->next` pointer hop jumps to a non-contiguous `malloc()` address on the heap, causing CPU cache misses and defeating hardware prefetching",
      "Linked list nodes are stored in read-only flash memory",
      "The `->` operator takes 100 CPU cycles to decode",
      "Arrays skip half the elements automatically"
    ],
    "answer": "Each `curr = curr->next` pointer hop jumps to a non-contiguous `malloc()` address on the heap, causing CPU cache misses and defeating hardware prefetching",
    "explanation": "Traversing a chain of N scattered heap nodes is pointer-chasing: the CPU cannot prefetch `curr->next->next` until `curr->next` finishes loading from RAM (~100 ns per miss), compounding O(N) algorithmic degradation with cache-miss stalls."
  },
  {
    "id": 23,
    "question": "In `ht_destroy(HashTable *ht)`, what is the correct deallocation order to guarantee zero memory leaks and zero Use-After-Free bugs?",
    "options": [
      "Walk each bucket chain freeing every `ChainNode` (saving `curr->next` first), then `free(ht->buckets); ht->buckets = NULL;`, and finally `free(ht);`",
      "Call `free(ht)` first, then loop over `ht->buckets` to free each node",
      "Only call `free(ht->buckets)` because `free()` recursively frees linked list pointers",
      "Set `ht = NULL` without calling `free()`"
    ],
    "answer": "Walk each bucket chain freeing every `ChainNode` (saving `curr->next` first), then `free(ht->buckets); ht->buckets = NULL;`, and finally `free(ht);`",
    "explanation": "Freeing inner resources before outer containers prevents reading freed memory (`ht->buckets` after `free(ht)` would be Use-After-Free) and ensures every heap-allocated `ChainNode` is returned to the allocator."
  },
  {
    "id": 24,
    "question": "In a 1-million-key workload (`N = 1,000,000`), roughly how many node comparisons does an average `O(1)` lookup take (at `alpha = 0.75`) versus an adversarial `O(N)` degraded chain?",
    "options": [
      "~1 to 2 comparisons on average vs up to 1,000,000 comparisons in a completely degraded chain",
      "~20 comparisons on average vs ~40 comparisons in a degraded chain",
      "~1,000 comparisons on average vs ~1,000,000 comparisons",
      "Both perform the exact same 1,000,000 comparisons"
    ],
    "answer": "~1 to 2 comparisons on average vs up to 1,000,000 comparisons in a completely degraded chain",
    "explanation": "Under uniform hashing at alpha = 0.75, expected probes for a hit are `1 + alpha/2 ≈ 1.375`. In a fully collided single bucket of 10^6 nodes, average/worst-case hit takes 500,000 to 1,000,000 pointer hops—roughly 5 orders of magnitude slower."
  },
  {
    "id": 25,
    "question": "What three-pillar checklist does Sukanta Sir summarize for keeping production hash tables at O(1) instead of degrading to O(N)?",
    "options": [
      "(1) Strong avalanche / seeded hash function, (2) strict load-factor threshold with geometric rehashing, and (3) worst-case fallback (or tombstone cleanup) for overloaded buckets",
      "(1) Always use `sum_ascii % 10`, (2) never resize the bucket array, and (3) store all collisions in bucket 0",
      "(1) Disable dynamic allocation, (2) sort keys on every search, and (3) ignore negative keys",
      "(1) Use capacity M = 2, (2) never free nodes, and (3) omit duplicate key checks"
    ],
    "answer": "(1) Strong avalanche / seeded hash function, (2) strict load-factor threshold with geometric rehashing, and (3) worst-case fallback (or tombstone cleanup) for overloaded buckets",
    "explanation": "Average O(1) requires both uniform distribution (defeating structured/adversarial patterns via avalanche + secret seed) and bounded density (geometric rehashing on load factor / tombstone threshold), backed by treeification or cuckoo guarantees if worst-case bounds matter."
  }
];

export default questions;
