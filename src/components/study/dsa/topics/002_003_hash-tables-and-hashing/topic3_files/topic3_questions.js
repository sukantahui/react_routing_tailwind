const questions = [
  {
    "id": 1,
    "question": "In hash table analysis, what does the load factor alpha = n / m represent?",
    "options": [
      "The ratio of stored elements (n) to total buckets or slots (m), measuring how crowded the table is",
      "The maximum integer key value allowed in the table divided by sizeof(int)",
      "The total heap bytes consumed by a single linked-list node",
      "The number of CPU cache misses per collision"
    ],
    "answer": "The ratio of stored elements (n) to total buckets or slots (m), measuring how crowded the table is",
    "explanation": "Load factor alpha = n / m tells us the average number of elements per bucket (in separate chaining) or the fraction of occupied slots (in open addressing)."
  },
  {
    "id": 2,
    "question": "A hash table starts with capacity m = 4 and a resize threshold of alpha >= 0.75. After inserting 3 distinct keys, what is alpha and what happens next?",
    "options": [
      "alpha = 0.75, which meets the threshold and triggers a resize to m = 8 followed by a full rehash",
      "alpha = 1.33, so the 3rd key is rejected and dropped",
      "alpha = 0.25, so no resize is needed until 10 keys are inserted",
      "alpha = 0.75, so the table shrinks to m = 2 to save RAM"
    ],
    "answer": "alpha = 0.75, which meets the threshold and triggers a resize to m = 8 followed by a full rehash",
    "explanation": "With n = 3 and m = 4, alpha = 3 / 4 = 0.75. Reaching the 0.75 threshold doubles capacity from 4 to 8 and rehashes the 3 keys so alpha drops to 3 / 8 = 0.375."
  },
  {
    "id": 3,
    "question": "Why does calling realloc(ht->buckets, 2 * m * sizeof(Node *)) WITHOUT rehashing corrupt a hash table?",
    "options": [
      "Because lookups now compute hash(key) % (2 * m), which points to new indices while old keys remain stranded at their old (key % m) indices",
      "Because realloc always zeroes out the first half of the array",
      "Because realloc cannot allocate more than 64 bytes on a 64-bit OS",
      "Because the C compiler forbids using realloc on arrays of pointers"
    ],
    "answer": "Because lookups now compute hash(key) % (2 * m), which points to new indices while old keys remain stranded at their old (key % m) indices",
    "explanation": "For example, key 5 maps to 5 % 4 = 1 before resize, but 5 % 8 = 5 after doubling. Without rehashing, searching for 5 checks bucket 5 and wrongly reports Not Found."
  },
  {
    "id": 4,
    "question": "Suppose key = 5 and key = 9 are in a table of size m = 4 using h(k) = k % m. When the table doubles to newM = 8 and rehashes, where do 5 and 9 land?",
    "options": [
      "Key 5 moves from bucket 1 to bucket 5, while key 9 stays in bucket 1",
      "Both key 5 and key 9 move to bucket 5",
      "Both key 5 and key 9 stay in bucket 1",
      "Key 5 stays in bucket 1, while key 9 moves to bucket 5"
    ],
    "answer": "Key 5 moves from bucket 1 to bucket 5, while key 9 stays in bucket 1",
    "explanation": "Under mod 8, 5 % 8 = 5 (moved from 1 to 5) and 9 % 8 = 1 (stayed at 1). Doubling m splits each mod-4 bucket into two mod-8 buckets: idx and idx + 4."
  },
  {
    "id": 5,
    "question": "When doubling capacity from m to 2m with h(k) = k % m, which two indices in the new table can keys from old bucket i possibly move to?",
    "options": [
      "Only index i or index i + m",
      "Only index 0 or index 2m - 1",
      "Any random index between 0 and 2m - 1",
      "Only index 2i or index 2i + 1"
    ],
    "answer": "Only index i or index i + m",
    "explanation": "If k % m == i, then k = q*m + i. If q is even, k % (2m) = i; if q is odd, k % (2m) = i + m. Every old bucket splits cleanly into at most two buckets."
  },
  {
    "id": 6,
    "question": "In C, why is `int idx = key % ht->capacity;` dangerous if `key` can be negative (e.g., key = -3, capacity = 4)?",
    "options": [
      "In C, -3 % 4 evaluates to -3, causing an out-of-bounds negative array read ht->buckets[-3]",
      "In C, the % operator converts negative integers to floating-point NaN",
      "Negative keys automatically trigger an infinite rehash loop",
      "The compiler refuses to compile % with a signed int operand"
    ],
    "answer": "In C, -3 % 4 evaluates to -3, causing an out-of-bounds negative array read ht->buckets[-3]",
    "explanation": "C truncates division toward zero, so -3 % 4 == -3. Normalizing with `int r = key % m; return (r < 0) ? r + m : r;` guarantees an index in [0, m - 1]."
  },
  {
    "id": 7,
    "question": "What is the time complexity of a single full table rehash on a separate-chaining hash table with n keys and old capacity m?",
    "options": [
      "O(n + m), because all m buckets are scanned and all n nodes are relocated into the new 2m-sized array",
      "O(1), because doubling a pointer takes constant time",
      "O(n^2), because every node must be compared against every other node",
      "O(log n), because buckets are binary-searched during relocation"
    ],
    "answer": "O(n + m), because all m buckets are scanned and all n nodes are relocated into the new 2m-sized array",
    "explanation": "Allocating and zeroing 2m buckets takes O(m) time, and visiting every bucket and relinking all n nodes takes O(m + n) total time."
  },
  {
    "id": 8,
    "question": "Even though one rehash takes O(n + m) time, why is inserting N keys into a dynamically doubling hash table O(1) amortized per insertion?",
    "options": [
      "Because doubling capacity spreads O(N) total rehash work across N insertions (1 + 1/2 + 1/4 + ... < 2N), averaging O(1) work per insert",
      "Because C compilers optimize away all rehash loops at -O2",
      "Because once m reaches 16, rehashing stops permanently",
      "Because linked-list nodes are stored on the stack instead of the heap"
    ],
    "answer": "Because doubling capacity spreads O(N) total rehash work across N insertions (1 + 1/2 + 1/4 + ... < 2N), averaging O(1) work per insert",
    "explanation": "Geometric growth by 2x ensures the distance between consecutive rehashes doubles each time, forming a geometric series bounded by 2N total moves for N insertions."
  },
  {
    "id": 9,
    "question": "What happens to the amortized insertion cost if a developer grows capacity by a fixed constant (+4 buckets) instead of doubling (2x) on every rehash?",
    "options": [
      "Total work across N insertions becomes Theta(N^2), degrading amortized insertion time to O(N)",
      "Amortized insertion becomes O(log log N)",
      "Memory usage drops to O(1) while time remains O(1)",
      "Collisions drop to zero regardless of the hash function"
    ],
    "answer": "Total work across N insertions becomes Theta(N^2), degrading amortized insertion time to O(N)",
    "explanation": "Growing linearly by +4 triggers rehashes every ~3 insertions, summing 4 + 8 + 12 + ... + N = Theta(N^2) work across N insertions, or O(N) per insert."
  },
  {
    "id": 10,
    "question": "In a separate-chaining C hash table, what is the cleanest way to move nodes during ht_rehash()?",
    "options": [
      "Save curr->next, recompute newIdx = hashIndex(curr->key, newCap), and relink the existing Node* directly into newBuckets[newIdx]",
      "Call malloc() for every node in the new table without freeing the old nodes",
      "Convert all linked lists into a single sorted array before hashing",
      "Use memcpy() on the old Node* array into the new Node* array"
    ],
    "answer": "Save curr->next, recompute newIdx = hashIndex(curr->key, newCap), and relink the existing Node* directly into newBuckets[newIdx]",
    "explanation": "Reusing existing heap Node structs avoids redundant malloc/free overhead and prevents partial out-of-memory failures mid-rehash."
  },
  {
    "id": 11,
    "question": "Why MUST `Node *nextNode = curr->next;` be saved BEFORE executing `curr->next = newBuckets[newIdx];` during rehashing?",
    "options": [
      "Because reassigning curr->next overwrites the link to the remaining nodes in the old bucket chain, losing and leaking them",
      "Because C requires two pointers to every struct at all times",
      "Because calloc() clears curr->next automatically",
      "Because newBuckets[newIdx] is always equal to curr"
    ],
    "answer": "Because reassigning curr->next overwrites the link to the remaining nodes in the old bucket chain, losing and leaking them",
    "explanation": "If you overwrite curr->next before saving the old successor, you sever the old bucket list and orphan all subsequent nodes in memory."
  },
  {
    "id": 12,
    "question": "If `ht_insert(ht, key, newVal)` is called with a key that ALREADY exists in the table, what should happen to ht->size and rehashing?",
    "options": [
      "Update the existing node's value in-place, leave ht->size unchanged, and do NOT trigger a rehash",
      "Increment ht->size and insert a duplicate node into the chain",
      "Immediately halve the table capacity",
      "Delete the old table and return NULL"
    ],
    "answer": "Update the existing node's value in-place, leave ht->size unchanged, and do NOT trigger a rehash",
    "explanation": "Updating an existing key does not add a new entry (n remains unchanged), so alpha = n / m does not increase."
  },
  {
    "id": 13,
    "question": "What is the key difference in load factor limits between Open Addressing and Separate Chaining?",
    "options": [
      "Open Addressing strictly requires alpha < 1.0 (and typically resizes around 0.50-0.75), whereas Separate Chaining can operate even at alpha >= 1.0",
      "Separate Chaining crashes whenever alpha exceeds 0.50",
      "Open Addressing supports alpha = 5.0 without collisions",
      "Neither technique depends on alpha for lookup speed"
    ],
    "answer": "Open Addressing strictly requires alpha < 1.0 (and typically resizes around 0.50-0.75), whereas Separate Chaining can operate even at alpha >= 1.0",
    "explanation": "Open addressing stores every item directly inside the m array slots, so n can never exceed m. Separate chaining stores linked lists per bucket, so n can exceed m (though longer chains slow down search)."
  },
  {
    "id": 14,
    "question": "In an Open Addressing hash table that uses DELETED tombstones, why can lookup performance degrade even when active keys n are low?",
    "options": [
      "Because tombstones still occupy probe slots, making the effective load (n + tombstones) / m high until a rehash clears them",
      "Because tombstones double the integer values of nearby keys",
      "Because tombstones force the CPU to disable L1 cache",
      "Because deleting a key reduces m by 1"
    ],
    "answer": "Because tombstones still occupy probe slots, making the effective load (n + tombstones) / m high until a rehash clears them",
    "explanation": "Search probes must skip over DELETED tombstones rather than stopping. Tracking (active + tombstones) / m and rehashing clears out accumulated tombstones."
  },
  {
    "id": 15,
    "question": "Why should ht_rehash() use `calloc((size_t)newCapacity, sizeof(Node *))` instead of uninitialized `malloc()`?",
    "options": [
      "calloc() zero-initializes every new bucket pointer to NULL, preventing garbage pointers from being dereferenced as linked-list heads",
      "calloc() automatically hashes all keys for you",
      "malloc() cannot allocate arrays of pointers in standard C",
      "calloc() frees the old bucket array automatically"
    ],
    "answer": "calloc() zero-initializes every new bucket pointer to NULL, preventing garbage pointers from being dereferenced as linked-list heads",
    "explanation": "Uninitialized malloc memory contains indeterminate garbage bits. Dereferencing an uninitialized bucket pointer as a Node* causes undefined behavior or SIGSEGV."
  },
  {
    "id": 16,
    "question": "In `ht_rehash(ht, newCapacity)`, what should the function do if `calloc` for `newBuckets` returns NULL?",
    "options": [
      "Report failure, keep ht->buckets and ht->capacity intact without freeing the old table, and return false",
      "Free ht->buckets immediately and set ht->capacity to newCapacity",
      "Ignore the NULL pointer and write nodes into newBuckets[0]",
      "Decrement ht->size to zero"
    ],
    "answer": "Report failure, keep ht->buckets and ht->capacity intact without freeing the old table, and return false",
    "explanation": "Preserving the existing buckets pointer on allocation failure prevents data loss and avoids dereferencing NULL."
  },
  {
    "id": 17,
    "question": "Before computing `ht->capacity * 2` in C, why do we check `if (ht->capacity > INT_MAX / 2)`?",
    "options": [
      "To prevent signed integer overflow (Undefined Behavior in C), which could wrap newCapacity negative and corrupt calloc()",
      "Because hash tables cannot hold more than 256 buckets",
      "Because INT_MAX / 2 is always a prime number",
      "To make sure alpha stays above 1.0"
    ],
    "answer": "To prevent signed integer overflow (Undefined Behavior in C), which could wrap newCapacity negative and corrupt calloc()",
    "explanation": "Signed integer overflow is undefined behavior in C and can turn capacity negative, causing negative array sizes or huge unsigned wraps in `(size_t)newCapacity`."
  },
  {
    "id": 18,
    "question": "Why does standard C use `(double)ht->size / (double)ht->capacity` instead of `ht->size / ht->capacity` when computing alpha?",
    "options": [
      "Because integer division `3 / 4` truncates to `0` in C, which would never trigger a 0.75 threshold check",
      "Because C forbids dividing two int variables",
      "Because casting to double halves the memory usage of the struct",
      "Because integer division rounds 3 / 4 up to 1"
    ],
    "answer": "Because integer division `3 / 4` truncates to `0` in C, which would never trigger a 0.75 threshold check",
    "explanation": "In C, `3 / 4` evaluates to integer `0`. Casting at least one operand to `double` produces `0.75` accurately."
  },
  {
    "id": 19,
    "question": "An alternative to floating-point division for checking `n / m >= 0.75` in C is integer cross-multiplication. Which condition is mathematically equivalent for positive m?",
    "options": [
      "ht->size * 4 >= ht->capacity * 3",
      "ht->size * 3 >= ht->capacity * 4",
      "ht->size + 3 >= ht->capacity + 4",
      "ht->capacity / 4 >= ht->size / 3"
    ],
    "answer": "ht->size * 4 >= ht->capacity * 3",
    "explanation": "Since m > 0, n / m >= 3 / 4 is equivalent to 4 * n >= 3 * m (provided multiplication does not overflow), avoiding floating-point arithmetic altogether."
  },
  {
    "id": 20,
    "question": "In a Separate Chaining table with uniform hashing and load factor alpha = 0.75, what is the expected average number of node comparisons for a search?",
    "options": [
      "O(1), specifically around 1 + alpha (fewer than 2 comparisons on average)",
      "O(n), because every bucket must be scanned",
      "O(m), because capacity grows linearly",
      "O(n log n), due to bucket sorting"
    ],
    "answer": "O(1), specifically around 1 + alpha (fewer than 2 comparisons on average)",
    "explanation": "When alpha is bounded by a constant like 0.75, expected chain length is constant (0.75 nodes), so search runs in O(1) expected time."
  },
  {
    "id": 21,
    "question": "What subtle disadvantage can arise when a hash table always doubles capacity through powers of two (4 -> 8 -> 16 -> 32) using simple `key % m`?",
    "options": [
      "k % (2^p) depends only on the lowest p bits of k, so keys sharing common low bits (like multiples of 8) cluster into the same buckets",
      "Powers of two make calloc() twice as slow",
      "Doubling guarantees alpha will exceed 1.0",
      "Keys become read-only after the third resize"
    ],
    "answer": "k % (2^p) depends only on the lowest p bits of k, so keys sharing common low bits (like multiples of 8) cluster into the same buckets",
    "explanation": "Modulo by a power of two discards upper bits. Production tables either use prime capacities on rehash or apply a bit-mixing hash function before masking with (m - 1)."
  },
  {
    "id": 22,
    "question": "When is shrinking (halving m -> m / 2) typically triggered in a dynamically shrinking hash table, and why is 0.25 chosen instead of 0.50?",
    "options": [
      "When alpha drops below ~0.25, avoiding thrashing (repeated double-then-halve oscillations) right at a single boundary",
      "When alpha reaches 0.90, to free buckets immediately",
      "After every single ht_delete() call regardless of n",
      "Only when n equals m"
    ],
    "answer": "When alpha drops below ~0.25, avoiding thrashing (repeated double-then-halve oscillations) right at a single boundary",
    "explanation": "If you double at 0.75 and immediately halve at 0.375 or 0.50, alternating insert/delete around the threshold triggers O(n) resizes on every operation. Leaving hysteresis down to 0.25 (or 0.125) prevents thrashing."
  },
  {
    "id": 23,
    "question": "In `ht_destroy(HashTable *ht)`, what is the mandatory cleanup order to ensure zero Valgrind memory leaks?",
    "options": [
      "Traverse every bucket 0..m-1 to free every linked Node, then free(ht->buckets) and set to NULL, and finally free(ht)",
      "Call free(ht) first, then loop through ht->buckets",
      "Call free(ht->buckets) first; the OS automatically frees every linked Node",
      "Only set ht->size = 0 without calling free()"
    ],
    "answer": "Traverse every bucket 0..m-1 to free every linked Node, then free(ht->buckets) and set to NULL, and finally free(ht)",
    "explanation": "Freeing ht->buckets before freeing the chained Nodes orphans every Node on the heap, causing a definite memory leak. Always free inner nodes bottom-up."
  },
  {
    "id": 24,
    "question": "Why does `ht_rehash()` free the old `ht->buckets` array only AFTER the bucket migration loop finishes?",
    "options": [
      "Because the loop needs to read the head pointer of every old chain from ht->buckets[i] until all n nodes are moved",
      "Because C forbids calling free() before a for-loop",
      "Because freeing ht->buckets also frees all Node structs",
      "Because newBuckets points inside ht->buckets"
    ],
    "answer": "Because the loop needs to read the head pointer of every old chain from ht->buckets[i] until all n nodes are moved",
    "explanation": "ht->buckets holds the head pointers to all existing chains. Once every chain is traversed and relinked into newBuckets, ht->buckets is safely freed and replaced."
  },
  {
    "id": 25,
    "question": "In Sukanta Sir's Barrackpore Lab summary, what is the golden rule of dynamic hash table sizing?",
    "options": [
      "Monitor alpha = n / m on every structural insertion, double geometrically (m -> 2m) at the threshold, and rehash every key under the new modulus",
      "Pick a huge fixed array size like 10,000,000 once and never monitor alpha",
      "Use realloc() on the bucket array without touching existing keys",
      "Store all keys in bucket 0 until the program exits"
    ],
    "answer": "Monitor alpha = n / m on every structural insertion, double geometrically (m -> 2m) at the threshold, and rehash every key under the new modulus",
    "explanation": "Monitoring alpha keeps chains/probes short (O(1) expected lookup), geometric doubling guarantees O(1) amortized insertion, and full rehashing preserves lookup correctness."
  }
];

export default questions;
