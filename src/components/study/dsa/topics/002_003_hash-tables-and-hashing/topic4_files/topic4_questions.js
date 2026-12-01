const questions = [
  {
    "id": 1,
    "question": "Why does setting a deleted slot directly to EMPTY break lookup correctness in a linear-probing hash table?",
    "options": [
      "Search stops as soon as it sees EMPTY, prematurely terminating the probe chain before reaching colliding keys stored further down",
      "EMPTY slots automatically trigger a full table memory reallocation",
      "The hash function returns a different modulo value after deletion",
      "Linear probing only works when the table is 100% full"
    ],
    "answer": "Search stops as soon as it sees EMPTY, prematurely terminating the probe chain before reaching colliding keys stored further down",
    "explanation": "In linear probing, a key pushed past its home index due to a collision relies on every earlier slot in its probe chain remaining non-EMPTY. Wiping a slot to EMPTY severs that chain and causes false-negative lookups."
  },
  {
    "id": 2,
    "question": "Suppose M = 8, h(k) = k % 8. We insert 10 (slot 2) and then 18 (collides at slot 2, placed at slot 3). If key 10 is naively deleted by marking slot 2 as EMPTY, what happens on search(18)?",
    "options": [
      "It probes slot 2, sees EMPTY, and falsely returns NOT FOUND even though 18 is still at slot 3",
      "It jumps directly to slot 3 and finds 18 in 1 probe",
      "It overwrites slot 3 with 10",
      "It enters an infinite loop at slot 2"
    ],
    "answer": "It probes slot 2, sees EMPTY, and falsely returns NOT FOUND even though 18 is still at slot 3",
    "explanation": "Search(18) hashes to 18 % 8 = 2. Seeing EMPTY at slot 2 signals that no collision chain ever passed through slot 2, so the search stops and misses 18 sitting at slot 3."
  },
  {
    "id": 3,
    "question": "What are the three distinct slot states required by the Tombstone Deletion Pattern in open addressing?",
    "options": [
      "EMPTY (never used), OCCUPIED (active entry), and DELETED / TOMBSTONE (previously occupied, now deleted)",
      "READ, WRITE, and EXECUTE",
      "HEAD, TAIL, and NULL",
      "LOCKED, UNLOCKED, and SHARED"
    ],
    "answer": "EMPTY (never used), OCCUPIED (active entry), and DELETED / TOMBSTONE (previously occupied, now deleted)",
    "explanation": "Separating 'never used' (EMPTY) from 'used then removed' (DELETED/TOMBSTONE) allows search to stop at EMPTY while continuing past DELETED slots."
  },
  {
    "id": 4,
    "question": "During a lookup (search) operation in a linear-probing table with tombstones, what should the algorithm do when it encounters a TOMBSTONE (SLOT_DELETED) slot?",
    "options": [
      "Treat it as a bridge and keep probing to the next slot in the probe sequence",
      "Stop immediately and return NOT FOUND",
      "Convert the TOMBSTONE back to EMPTY immediately",
      "Reset the probe counter back to index 0"
    ],
    "answer": "Treat it as a bridge and keep probing to the next slot in the probe sequence",
    "explanation": "A tombstone means another key may have collided at this slot earlier and been placed further down the probe sequence, so search must continue probing past it."
  },
  {
    "id": 5,
    "question": "During a delete(key) operation using tombstones, what happens if the probe sequence encounters an existing TOMBSTONE before finding the target key?",
    "options": [
      "It skips over the existing TOMBSTONE and continues probing until it finds the key or hits EMPTY",
      "It deletes the TOMBSTONE again and returns true",
      "It stops immediately and reports key not found",
      "It shifts the entire array one index to the left"
    ],
    "answer": "It skips over the existing TOMBSTONE and continues probing until it finds the key or hits EMPTY",
    "explanation": "Delete begins with the exact same lookup rule as search: it must step past OCCUPIED non-matches and TOMBSTONE slots until it either finds the target key or reaches EMPTY."
  },
  {
    "id": 6,
    "question": "Why is it a critical bug for insert(key, val) to stop and write immediately at the first TOMBSTONE slot it encounters without probing further?",
    "options": [
      "The same key might already exist further down the probe chain, which would create duplicate copies of the key in the table",
      "Tombstone slots are read-only in C memory",
      "Writing to a tombstone slot always causes integer overflow",
      "It deletes the next OCCUPIED slot automatically"
    ],
    "answer": "The same key might already exist further down the probe chain, which would create duplicate copies of the key in the table",
    "explanation": "If key 18 sits at slot 3 and slot 2 is a tombstone, inserting 18 again must update slot 3 rather than placing a second copy of 18 into slot 2. Insert must remember the first tombstone and continue probing until EMPTY (or key match)."
  },
  {
    "id": 7,
    "question": "What is the correct insertion algorithm when a TOMBSTONE is encountered before an EMPTY slot?",
    "options": [
      "Record the index of the first TOMBSTONE seen, keep probing until key match (update) or EMPTY, then insert into that first TOMBSTONE if key was not found",
      "Ignore all tombstones and always insert into the EMPTY slot",
      "Record the last TOMBSTONE seen and stop as soon as two tombstones are passed",
      "Rehash the table on every single insertion"
    ],
    "answer": "Record the index of the first TOMBSTONE seen, keep probing until key match (update) or EMPTY, then insert into that first TOMBSTONE if key was not found",
    "explanation": "Tracking the first tombstone lets you place a genuinely new key as close to its home slot as possible while still verifying no duplicate exists further down the chain."
  },
  {
    "id": 8,
    "question": "When a new key is inserted into a TOMBSTONE slot, how must the table counters be updated?",
    "options": [
      "Increment live size by 1 and decrement tombstone count by 1",
      "Increment both live size and tombstone count by 1",
      "Keep both counters unchanged",
      "Decrement live size by 1 and set capacity to 0"
    ],
    "answer": "Increment live size by 1 and decrement tombstone count by 1",
    "explanation": "Reusing a TOMBSTONE converts a deleted slot into an OCCUPIED slot, so tombstones decreases by 1 and active size increases by 1."
  },
  {
    "id": 9,
    "question": "What is 'tombstone pollution' (or tombstone accumulation) in an open-addressed hash table?",
    "options": [
      "Repeated insertions and deletions leave many SLOT_DELETED markers that lengthen probe chains even when the number of live keys is small",
      "Heap memory leaks caused by calling malloc without free",
      "Compiler warnings from unused enum constants",
      "Hash collisions caused by prime table capacities"
    ],
    "answer": "Repeated insertions and deletions leave many SLOT_DELETED markers that lengthen probe chains even when the number of live keys is small",
    "explanation": "Because searches must probe past tombstones, a table with 15% live keys and 70% tombstones behaves almost as slowly as an 85%-full table."
  },
  {
    "id": 10,
    "question": "Which load-factor metric accurately reflects probe length and should trigger rehashing in a tombstone-based hash table?",
    "options": [
      "Effective load factor (size + tombstones) / capacity",
      "Live-only load factor size / capacity",
      "Tombstone-only ratio tombstones / size",
      "Capacity divided by sizeof(int)"
    ],
    "answer": "Effective load factor (size + tombstones) / capacity",
    "explanation": "Both OCCUPIED and DELETED slots force probes to keep moving. Measuring (size + tombstones) / capacity ensures rehashing happens before probe lengths degrade."
  },
  {
    "id": 11,
    "question": "What happens if every EMPTY slot in a hash table gets replaced by OCCUPIED or TOMBSTONE slots and a search loop only terminates on SLOT_EMPTY?",
    "options": [
      "An unsuccessful search loops infinitely around the table unless bounded by at most capacity steps",
      "The CPU automatically breaks out of the while loop",
      "Search finishes in O(1) time by jumping to index -1",
      "The operating system clears the tombstones automatically"
    ],
    "answer": "An unsuccessful search loops infinitely around the table unless bounded by at most capacity steps",
    "explanation": "If zero EMPTY slots remain, a `while (slot != EMPTY)` loop has no stopping condition when a key is absent. Always bound probing with `for (step = 0; step < capacity; step++)`."
  },
  {
    "id": 12,
    "question": "If (size + tombstones) / capacity exceeds the 0.70 threshold purely because tombstones accumulated while live size is still small (e.g., size < capacity / 2), what is the smartest rehash capacity choice?",
    "options": [
      "Rehash into a fresh table of the same capacity (no doubling needed) to purge all tombstones",
      "Shrink the capacity to 1 slot",
      "Leave the tombstones in place and disable insertions",
      "Convert the table into a binary search tree"
    ],
    "answer": "Rehash into a fresh table of the same capacity (no doubling needed) to purge all tombstones",
    "explanation": "Rehashing only live OCCUPIED entries into a fresh table of the same size resets tombstones to 0 without wasting extra RAM on unnecessary capacity doubling."
  },
  {
    "id": 13,
    "question": "What happens to TOMBSTONE slots during a full table rehash?",
    "options": [
      "They are skipped and discarded; only OCCUPIED entries are re-inserted into a clean table of EMPTY slots",
      "They are copied into the new table at the same indices",
      "They are converted into OCCUPIED entries with key 0",
      "They are moved to a separate linked list"
    ],
    "answer": "They are skipped and discarded; only OCCUPIED entries are re-inserted into a clean table of EMPTY slots",
    "explanation": "Rehashing rebuilds probe chains from scratch using only live keys, which cleanly purges all tombstones and restores short lookup chains."
  },
  {
    "id": 14,
    "question": "Why is an explicit `SlotState` enum (`SLOT_EMPTY`, `SLOT_OCCUPIED`, `SLOT_DELETED`) generally safer in C than sentinel key values like `-1` and `-2`?",
    "options": [
      "An explicit enum allows every possible integer—including 0, -1, and -2—to be stored as a valid user key without collisions",
      "Enums execute arithmetic twice as fast as integers",
      "Sentinel values cannot be compared with == in C",
      "Enums eliminate the need to allocate an array"
    ],
    "answer": "An explicit enum allows every possible integer—including 0, -1, and -2—to be stored as a valid user key without collisions",
    "explanation": "Using magic sentinel keys fails whenever valid application data happens to equal -1 or -2. An explicit state field keeps the entire key domain intact."
  },
  {
    "id": 15,
    "question": "In C, why should hash index calculation for signed `int` keys normalize negative remainders using `((key % M) + M) % M` (or `if (r < 0) r += M`)?",
    "options": [
      "Because C's `%` operator can return a negative remainder for negative keys, which would cause an out-of-bounds array index",
      "Because C forbids applying `%` to prime capacities",
      "Because adding M converts linear probing into quadratic probing",
      "Because negative keys always hash to tombstones"
    ],
    "answer": "Because C's `%` operator can return a negative remainder for negative keys, which would cause an out-of-bounds array index",
    "explanation": "In C99/C11, `-10 % 8` evaluates to `-2`. Indexing `slots[-2]` is undefined behavior (buffer underflow); adding `M` normalizes it to valid index `6`."
  },
  {
    "id": 16,
    "question": "Does the Tombstone Deletion Pattern also work for Quadratic Probing and Double Hashing, or only Linear Probing?",
    "options": [
      "It works uniformly for Linear Probing, Quadratic Probing, and Double Hashing",
      "It works only for Linear Probing because Quadratic Probing never collides",
      "It works only for Separate Chaining linked lists",
      "It fails on Double Hashing unless M is a power of 2"
    ],
    "answer": "It works uniformly for Linear Probing, Quadratic Probing, and Double Hashing",
    "explanation": "Any open-addressing probe sequence `h(k, i)` relies on non-EMPTY markers to preserve downstream probe paths, making tombstones a universal open-addressing deletion technique."
  },
  {
    "id": 17,
    "question": "What is the main alternative to Tombstone deletion in Linear Probing that avoids leaving any deleted markers behind?",
    "options": [
      "Backward-Shift Deletion, which shifts subsequent displaced keys backward into the vacated slot when valid",
      "Forward-Shift Deletion, which moves keys toward the end of RAM",
      "Lazy Garbage Collection via signal handlers",
      "Converting the array into a doubly linked list on every delete"
    ],
    "answer": "Backward-Shift Deletion, which shifts subsequent displaced keys backward into the vacated slot when valid",
    "explanation": "Backward-shift deletion closes the hole immediately by shifting displaced keys that can legally move backward, avoiding tombstones—but it is specific to linear probing and does not generalize easily to double hashing."
  },
  {
    "id": 18,
    "question": "In a table of size M = 8, keys 2, 10, 18 all have h(k) = 2 and sit at slots 2, 3, 4. Key 10 (slot 3) is deleted with a TOMBSTONE. How many probes does search(18) take?",
    "options": [
      "3 probes (slot 2 -> slot 3 TOMBSTONE -> slot 4 FOUND)",
      "1 probe (slot 4 directly)",
      "2 probes (slot 2 -> stops at slot 3)",
      "8 probes (full scan)"
    ],
    "answer": "3 probes (slot 2 -> slot 3 TOMBSTONE -> slot 4 FOUND)",
    "explanation": "Search(18) starts at h(18) = 2 (sees key 2), probes slot 3 (sees TOMBSTONE, continues), and checks slot 4 where it finds 18 on the 3rd probe."
  },
  {
    "id": 19,
    "question": "How does Separate Chaining handle deletion compared to Open Addressing?",
    "options": [
      "Separate Chaining simply unlinks and frees the node from the bucket's linked list without needing tombstones",
      "Separate Chaining requires two tombstones per deleted node",
      "Separate Chaining forbids deletion completely",
      "Separate Chaining must rehash the entire table on every delete"
    ],
    "answer": "Separate Chaining simply unlinks and frees the node from the bucket's linked list without needing tombstones",
    "explanation": "In Separate Chaining, colliding keys share an explicit linked list rather than borrowing neighboring array slots, so unlinking one node never breaks access to later nodes."
  },
  {
    "id": 20,
    "question": "In `ht_destroy(HashTable **ht_ref)`, why should `ht->slots` be freed BEFORE freeing `ht` itself?",
    "options": [
      "Freeing `ht` first would make `ht->slots` a use-after-free read or leak the slots array pointer",
      "The C compiler refuses to free structs containing pointers",
      "`free(ht)` automatically frees every nested heap pointer recursively",
      "Freeing `slots` first compacts the CPU cache"
    ],
    "answer": "Freeing `ht` first would make `ht->slots` a use-after-free read or leak the slots array pointer",
    "explanation": "C's `free()` is shallow—it only releases the struct block, not heap arrays pointed to inside it. Always free inner owned buffers (`ht->slots`) before freeing the outer struct (`ht`)."
  },
  {
    "id": 21,
    "question": "If a hash table uses linear probing with effective load factor alpha_eff = (n + t) / M kept strictly below 0.70, what is the expected average-case time complexity of delete(k)?",
    "options": [
      "O(1) expected time",
      "O(M log M) expected time",
      "O(M^2) expected time",
      "O(2^M) expected time"
    ],
    "answer": "O(1) expected time",
    "explanation": "With bounded effective load factor below 0.70, expected probe chain length is a small constant (~2.5-3.3 probes), giving O(1) expected time for search, insert, and tombstone delete."
  },
  {
    "id": 22,
    "question": "What happens in the C `ht_insert` function if a key already exists in the table at slot 5 and a TOMBSTONE sits at slot 2 along the same probe path?",
    "options": [
      "It updates the value at slot 5 in-place and leaves the TOMBSTONE at slot 2 untouched",
      "It deletes slot 5 and moves the key to slot 2",
      "It writes a duplicate copy into slot 2 and keeps slot 5",
      "It returns false because a tombstone was seen"
    ],
    "answer": "It updates the value at slot 5 in-place and leaves the TOMBSTONE at slot 2 untouched",
    "explanation": "Updating an existing key in-place preserves key uniqueness and avoids extra slot mutations."
  },
  {
    "id": 23,
    "question": "Suppose `ht_rehash` allocates `new_slots` with `malloc` and `malloc` returns `NULL`. What must `ht_rehash` do to keep the hash table safe?",
    "options": [
      "Return `false` immediately without freeing `old_slots` or overwriting `ht->slots`, preserving existing data",
      "Free `old_slots` anyway and set `ht->slots = NULL`",
      "Continue writing entries into address 0x0",
      "Increment `ht->capacity` without allocating memory"
    ],
    "answer": "Return `false` immediately without freeing `old_slots` or overwriting `ht->slots`, preserving existing data",
    "explanation": "Checking allocation success before mutating `ht->slots` guarantees strong exception-style safety in C: no data loss and no NULL dereference on out-of-memory."
  },
  {
    "id": 24,
    "question": "Why does Open Addressing with Tombstones still outperform Separate Chaining on modern CPUs for read-heavy workloads when tombstones are periodically purged?",
    "options": [
      "Linear probing scans contiguous array slots inside a single 64-byte CPU cache line, avoiding pointer-chasing cache misses",
      "Open Addressing never experiences any hash collisions",
      "Separate Chaining cannot store integer keys",
      "Tombstones compress memory by 90%"
    ],
    "answer": "Linear probing scans contiguous array slots inside a single 64-byte CPU cache line, avoiding pointer-chasing cache misses",
    "explanation": "Contiguous `HashSlot` arrays enjoy hardware spatial locality: probing slots 2, 3, and 4 often hits the exact same L1 cache line already fetched from RAM."
  },
  {
    "id": 25,
    "question": "During a `search` operation, when can you safely conclude that a key is definitely NOT in the hash table?",
    "options": [
      "The first time the probe sequence encounters a SLOT_EMPTY slot (or after probing all M slots without finding it)",
      "The first time the probe sequence encounters a SLOT_DELETED tombstone",
      "Whenever the key's home slot holds a different OCCUPIED key",
      "Only after rehashing the entire table"
    ],
    "answer": "The first time the probe sequence encounters a SLOT_EMPTY slot (or after probing all M slots without finding it)",
    "explanation": "Because inserts never skip over a SLOT_EMPTY slot, hitting SLOT_EMPTY proves the key could never have been placed further down the probe chain."
  }
];

export default questions;
