const questions = [
  {
    id: 1,
    question: "In a Separate Chaining hash table implemented in C, what is the exact type of the dynamic bucket array field inside struct HashTable?",
    options: [
      "Node **buckets, representing a heap-allocated array of M head pointers (each of type Node *)",
      "Node *buckets, representing a single contiguous array of inline Node structs",
      "Node buckets[7], which prevents resizing at runtime",
      "void *buckets, which stores raw integers directly without pointers"
    ],
    answer: "Node **buckets, representing a heap-allocated array of M head pointers (each of type Node *)",
    explanation: "Each slot in the bucket array stores a head pointer (Node *) to the first collided node in that bucket's linked list. Dynamically allocating an array of M Node * pointers yields a pointer-to-pointer (Node **)."
  },
  {
    id: 2,
    question: "Why is calloc(capacity, sizeof(Node *)) preferred over malloc(capacity * sizeof(Node *)) when creating the bucket array?",
    options: [
      "calloc() zero-initializes every bucket pointer to NULL (0x0), preventing wild garbage pointer dereferences on the first insert or search",
      "calloc() automatically allocates all linked list nodes in advance",
      "calloc() prevents hash collisions by sorting keys inside RAM",
      "calloc() allocates buckets on the CPU stack instead of the heap"
    ],
    answer: "calloc() zero-initializes every bucket pointer to NULL (0x0), preventing wild garbage pointer dereferences on the first insert or search",
    explanation: "malloc() leaves indeterminate garbage bytes in the bucket array. If an empty bucket is checked with while (curr != NULL), a garbage pointer causes an immediate SIGSEGV. calloc() zeroes all bytes so every empty bucket begins safely as NULL."
  },
  {
    id: 3,
    question: "On a 64-bit system (8-byte pointers, 4-byte ints), what is sizeof(struct Node) for struct Node { int key; int value; struct Node *next; }?",
    options: [
      "16 bytes with 0 padding bytes, because key (4B) + value (4B) = 8B aligns the 8-byte next pointer naturally",
      "24 bytes because every struct field is padded to 8 bytes",
      "12 bytes because pointers are 4 bytes on 64-bit systems",
      "32 bytes due to mandatory cache-line alignment"
    ],
    answer: "16 bytes with 0 padding bytes, because key (4B) + value (4B) = 8B aligns the 8-byte next pointer naturally",
    explanation: "Ordering two 4-byte ints consecutively consumes offsets 0..7, leaving offset 8 cleanly aligned on an 8-byte boundary for struct Node *next (offsets 8..15). Total size is 16 bytes with zero wasted alignment padding."
  },
  {
    id: 4,
    question: "If a programmer instead writes struct Node { int key; struct Node *next; int value; } on a 64-bit machine, what happens to memory consumption?",
    options: [
      "The compiler inserts 4 bytes of padding after key and 4 bytes of tail padding after value, inflating each node from 16 bytes to 24 bytes",
      "The compiler automatically reorders struct fields to save memory",
      "The struct shrinks to 12 bytes",
      "The program fails to compile with an alignment error"
    ],
    answer: "The compiler inserts 4 bytes of padding after key and 4 bytes of tail padding after value, inflating each node from 16 bytes to 24 bytes",
    explanation: "C forbids compiler reordering of struct members. Putting an 8-byte pointer between two 4-byte ints forces 4B internal padding before next and 4B tail padding so arrays/allocations stay 8-byte aligned, wasting 8 bytes per node."
  },
  {
    id: 5,
    question: "How does Separate Chaining differ from Open Addressing in terms of CPU cache locality?",
    options: [
      "Separate Chaining suffers pointer-chasing cache misses across scattered heap-allocated Node blocks whenever a bucket chain has length > 1",
      "Separate Chaining guarantees 100% L1 cache hits because all chain nodes sit in one contiguous array",
      "Open Addressing uses more heap pointers per element than Separate Chaining",
      "Both have identical memory layouts in physical RAM"
    ],
    answer: "Separate Chaining suffers pointer-chasing cache misses across scattered heap-allocated Node blocks whenever a bucket chain has length > 1",
    explanation: "While the bucket array buckets[0..M-1] is contiguous, each malloc(sizeof(Node)) returns an independent heap chunk that may reside far apart in RAM, causing L1/L2 cache misses during chain traversal."
  },
  {
    id: 6,
    question: "Suppose M = 7 and h(k) = k % 7. If keys 10, 17, 24, and 31 are inserted sequentially using O(1) head insertion, what is the resulting chain in Bucket[3]?",
    options: [
      "Bucket[3] -> [31] -> [24] -> [17] -> [10] -> NULL",
      "Bucket[3] -> [10] -> [17] -> [24] -> [31] -> NULL",
      "Bucket[3] -> [10] -> [31] -> NULL (middle keys are overwritten)",
      "Keys 17, 24, and 31 are placed in Buckets 4, 5, and 6 respectively"
    ],
    answer: "Bucket[3] -> [31] -> [24] -> [17] -> [10] -> NULL",
    explanation: "10%7=3, 17%7=3, 24%7=3, 31%7=3. With head insertion (new_node->next = buckets[idx]; buckets[idx] = new_node;), each newly arriving key becomes the new head of Bucket[3] in O(1) time."
  },
  {
    id: 7,
    question: "Why must ht_insert() still scan the target bucket's linked list even when using O(1) head insertion?",
    options: [
      "To check whether the key already exists in that bucket so its value can be updated in-place instead of inserting a duplicate key",
      "To count the total number of buckets in the entire hash table",
      "To sort the linked list in ascending order after every insertion",
      "To find the tail pointer because head insertion cannot link to NULL"
    ],
    answer: "To check whether the key already exists in that bucket so its value can be updated in-place instead of inserting a duplicate key",
    explanation: "A dictionary/map must preserve key uniqueness. Scanning the bucket chain (which has average length alpha) ensures duplicate keys update the existing node rather than leaking stale duplicates behind the head."
  },
  {
    id: 8,
    question: "When deleting the FIRST node (head) of Bucket[idx] in Separate Chaining, which pointer update is required?",
    options: [
      "Update ht->buckets[idx] = curr->next before calling free(curr)",
      "Set curr->next = NULL and leave ht->buckets[idx] untouched",
      "Call free(ht->buckets) and reallocate the bucket array",
      "Set prev->next = curr->next when prev is NULL"
    ],
    answer: "Update ht->buckets[idx] = curr->next before calling free(curr)",
    explanation: "When deleting the head node (prev == NULL), there is no preceding Node struct; the bucket slot ht->buckets[idx] itself holds the head pointer and must be reassigned to curr->next prior to free(curr)."
  },
  {
    id: 9,
    question: "Why does deleting a node in Separate Chaining NOT require tombstone markers (unlike Linear Probing)?",
    options: [
      "Because each bucket's linked list is independent; relinking prev->next = curr->next (or updating buckets[idx]) cleanly removes the node without breaking any other key's lookup path",
      "Because Separate Chaining forbids deleting keys once inserted",
      "Because deleted keys are moved to Bucket[0]",
      "Because Separate Chaining never experiences hash collisions"
    ],
    answer: "Because each bucket's linked list is independent; relinking prev->next = curr->next (or updating buckets[idx]) cleanly removes the node without breaking any other key's lookup path",
    explanation: "In Open Addressing, keys share a single array and form probe chains across slots, so clearing a slot breaks downstream lookups. In Separate Chaining, relinking pointers removes the node immediately and frees its heap memory."
  },
  {
    id: 10,
    question: "What happens if we swap the two pointer assignment lines during head insertion: ht->buckets[idx] = new_node; followed by new_node->next = ht->buckets[idx];?",
    options: [
      "new_node->next points to new_node itself (a self-loop), and the entire existing chain in Bucket[idx] is permanently leaked",
      "The insertion works identically in reverse order",
      "The compiler automatically swaps the two statements back",
      "The bucket pointer automatically becomes NULL"
    ],
    answer: "new_node->next points to new_node itself (a self-loop), and the entire existing chain in Bucket[idx] is permanently leaked",
    explanation: "Overwriting ht->buckets[idx] before saving it into new_node->next loses the address of the old head and creates an infinite cycle (new_node->next == new_node), hanging future searches and leaking the old chain."
  },
  {
    id: 11,
    question: "In C, why is `int idx = key % capacity;` dangerous when key can be negative (for example, key = -4, capacity = 7)?",
    options: [
      "In C99/C11, (-4) % 7 evaluates to -4, causing an out-of-bounds negative array access ht->buckets[-4] and potential memory corruption or SIGSEGV",
      "In C, negative modulo always returns 0",
      "The % operator refuses to compile on signed int types",
      "Negative keys automatically wrap around to capacity - 1"
    ],
    answer: "In C99/C11, (-4) % 7 evaluates to -4, causing an out-of-bounds negative array access ht->buckets[-4] and potential memory corruption or SIGSEGV",
    explanation: "C truncates division toward zero, so the remainder keeps the dividend's sign. Indexing buckets[-4] reads memory before the heap array. Normalizing with `if (idx < 0) idx += capacity;` safely maps -4 into bucket 3."
  },
  {
    id: 12,
    question: "What bug occurs inside ht_destroy() if a student writes `free(curr); curr = curr->next;`?",
    options: [
      "Use-After-Free (Undefined Behavior): reading curr->next accesses heap memory already returned to the allocator",
      "A compile-time syntax error in GCC",
      "Automatic double-free protection by the C standard library",
      "The loop terminates early without error"
    ],
    answer: "Use-After-Free (Undefined Behavior): reading curr->next accesses heap memory already returned to the allocator",
    explanation: "Once free(curr) executes, the allocator may immediately overwrite the chunk's metadata/payload. You must cache `Node *next_node = curr->next;` before calling `free(curr);`."
  },
  {
    id: 13,
    question: "What is the correct bottom-up deallocation order in ht_destroy(HashTable **ht_ref) to guarantee zero memory leaks and zero dangling pointers?",
    options: [
      "Free every Node in every bucket chain, then free(ht->buckets), then free(ht), and finally set *ht_ref = NULL",
      "free(ht) first, then free(ht->buckets), then loop over buckets[i] to free nodes",
      "Only call free(ht->buckets) because the OS frees linked nodes automatically",
      "Only call free(ht) and rely on Garbage Collection"
    ],
    answer: "Free every Node in every bucket chain, then free(ht->buckets), then free(ht), and finally set *ht_ref = NULL",
    explanation: "Freeing the outer HashTable or buckets array first loses the pointers needed to reach and free the inner linked-list nodes (or triggers Use-After-Free when reading ht->capacity / ht->buckets[i]). Bottom-up cleanup avoids all leaks."
  },
  {
    id: 14,
    question: "Why should ht_destroy() accept `HashTable **ht_ref` instead of `HashTable *ht`?",
    options: [
      "Passing a pointer-to-pointer allows ht_destroy() to set the caller's pointer variable to NULL after freeing, preventing Use-After-Free bugs",
      "Because C forbids passing single pointers to free()",
      "Because HashTable * cannot be checked against NULL",
      "To double the size of the bucket array during cleanup"
    ],
    answer: "Passing a pointer-to-pointer allows ht_destroy() to set the caller's pointer variable to NULL after freeing, preventing Use-After-Free bugs",
    explanation: "In C, arguments are passed by value. Setting `ht = NULL` inside a function taking `HashTable *ht` only clears the local copy, leaving the caller's variable dangling. Using `HashTable **` neutralizes the caller's pointer directly."
  },
  {
    id: 15,
    question: "What happens if ht_create() successfully allocates `ht` with malloc(), but the subsequent `calloc()` for `ht->buckets` returns NULL?",
    options: [
      "ht_create() must call free(ht) before returning NULL, otherwise the HashTable struct itself leaks on the out-of-memory error path",
      "ht_create() can still return ht safely with buckets == NULL",
      "The OS automatically frees ht when calloc fails",
      "The C compiler converts calloc into a stack array"
    ],
    answer: "ht_create() must call free(ht) before returning NULL, otherwise the HashTable struct itself leaks on the out-of-memory error path",
    explanation: "Partial allocation failures are a classic source of leaks in systems code. Every constructor performing multiple allocations must unwind earlier allocations if a later allocation fails."
  },
  {
    id: 16,
    question: "In Separate Chaining with n elements and M buckets, what is the load factor alpha (α), and can α exceed 1.0?",
    options: [
      "α = n / M, and yes, α can exceed 1.0 because each bucket's linked list grows dynamically beyond 1 element",
      "α = M / n, and α is always strictly less than 1.0",
      "α = n - M, and insertion fails once n equals M",
      "α = n * M, representing total bytes allocated"
    ],
    answer: "α = n / M, and yes, α can exceed 1.0 because each bucket's linked list grows dynamically beyond 1 element",
    explanation: "Unlike Open Addressing (where alpha <= 1.0 because each slot holds at most one item), Separate Chaining places collided items in linked lists, allowing n > M and alpha > 1.0 (though performance degrades linearly with alpha)."
  },
  {
    id: 17,
    question: "Under the Simple Uniform Hashing Assumption (SUHA), what is the expected average-case time complexity of search, insert, and delete in Separate Chaining?",
    options: [
      "O(1 + alpha), which simplifies to O(1) when the number of buckets M scales proportionally to n (alpha = O(1))",
      "O(log n) for search and O(n) for insert",
      "Always O(n) regardless of bucket count M",
      "O(M * n) for every operation"
    ],
    answer: "O(1 + alpha), which simplifies to O(1) when the number of buckets M scales proportionally to n (alpha = O(1))",
    explanation: "Computing the hash takes O(1) and the expected length of each bucket chain is alpha = n / M. Checking the chain therefore takes Theta(1 + alpha) expected time, which is O(1) when alpha is bounded by a constant."
  },
  {
    id: 18,
    question: "What is the worst-case time complexity of searching or deleting a key in a Separate Chaining hash table of n elements?",
    options: [
      "O(n), occurring if all n keys collide into the exact same bucket forming a single linked list of length n",
      "O(1), because hash tables never degrade below constant time",
      "O(log n), because chains are balanced binary trees by default",
      "O(n^2) for a single search operation"
    ],
    answer: "O(n), occurring if all n keys collide into the exact same bucket forming a single linked list of length n",
    explanation: "If a poor hash function or adversarial input maps all n keys to the same bucket index (e.g., all multiples of 7 with M = 7), the hash table degenerates into a single unsorted linked list requiring O(n) traversal."
  },
  {
    id: 19,
    question: "What is the total auxiliary space complexity of a Separate Chaining hash table storing n key-value pairs across M buckets?",
    options: [
      "O(M + n), because it stores M bucket pointers plus n heap-allocated linked-list nodes",
      "O(1), regardless of n and M",
      "O(n^2), because every node points to every other node",
      "O(M log n) due to bucket tree metadata"
    ],
    answer: "O(M + n), because it stores M bucket pointers plus n heap-allocated linked-list nodes",
    explanation: "Memory usage equals M * sizeof(Node *) bytes for the bucket array plus n * sizeof(Node) bytes for the active nodes (ignoring allocator header overhead), giving O(M + n) space complexity."
  },
  {
    id: 20,
    question: "If you insert n keys into a Separate Chaining table with M = 7 without rehashing and n grows to 7,000, what happens to lookup latency?",
    options: [
      "Average chain length becomes alpha = 1000, so lookups traverse ~500-1000 scattered heap nodes on average, degrading from O(1) toward O(n)",
      "The table rejects insertions after the 7th key",
      "Lookup speed stays identical at 1 CPU cycle",
      "The C runtime automatically doubles M to 14,000"
    ],
    answer: "Average chain length becomes alpha = 1000, so lookups traverse ~500-1000 scattered heap nodes on average, degrading from O(1) toward O(n)",
    explanation: "Without periodic rehashing to increase M as n grows, alpha = n / M increases linearly. Every lookup pays both linear list traversal and repeated pointer-chasing cache misses."
  },
  {
    id: 21,
    question: "Why is choosing a prime bucket count such as M = 7, 13, or 101 strongly recommended with division hashing h(k) = k % M?",
    options: [
      "A prime M has no shared factors with common key strides (like multiples of 2, 4, or 10), preventing keys from clustering into a small subset of buckets",
      "Prime numbers make the % CPU instruction execute 10x faster than powers of 2",
      "C's calloc() only accepts prime numbers",
      "Prime capacities guarantee zero collisions for any input set"
    ],
    answer: "A prime M has no shared factors with common key strides (like multiples of 2, 4, or 10), preventing keys from clustering into a small subset of buckets",
    explanation: "If M = 8 and all memory-aligned keys are multiples of 4, then k % 8 can only ever produce 0 or 4, leaving 6 buckets permanently empty. A prime M distributes patterned keys across all buckets."
  },
  {
    id: 22,
    question: "When storing string keys (`char *key`) inside a Separate Chaining `Node` in C, what additional cleanup step is mandatory inside both `ht_delete()` and `ht_destroy()`?",
    options: [
      "Call free(curr->key) before calling free(curr), assuming each node owns a heap-duplicated copy of its string key",
      "Cast curr->key to (int) and ignore it",
      "Only free(curr) because C automatically frees nested char * pointers",
      "Overwrite curr->key[0] with '\\0' without freeing"
    ],
    answer: "Call free(curr->key) before calling free(curr), assuming each node owns a heap-duplicated copy of its string key",
    explanation: "C does not cascade free() to nested heap pointers. If each Node owns a malloc'd string buffer for its key, failing to free(curr->key) prior to free(curr) leaks the string buffer on every deletion and teardown."
  },
  {
    id: 23,
    question: "How do production runtimes like Java's HashMap (Java 8+) mitigate worst-case O(n) collision chains in Separate Chaining?",
    options: [
      "Once a single bucket's chain length reaches a threshold (e.g., 8 nodes), the bucket converts its linked list into a balanced Red-Black Tree, bounding worst-case bucket lookup to O(log n)",
      "They drop any new key once a bucket reaches 8 items",
      "They switch the entire table to Linear Probing at runtime",
      "They allocate a separate thread for every bucket"
    ],
    answer: "Once a single bucket's chain length reaches a threshold (e.g., 8 nodes), the bucket converts its linked list into a balanced Red-Black Tree, bounding worst-case bucket lookup to O(log n)",
    explanation: "Treeifying overly long collision chains prevents HashDoS (hash flooding) attacks from degrading lookups to O(n), while keeping normal short buckets lightweight as simple linked lists."
  },
  {
    id: 24,
    question: "In Separate Chaining, when is it strictly safer than Open Addressing in real-world C systems?",
    options: [
      "When deletion frequency is high, key sizes are large or variable, or load factor α may temporarily exceed 0.8-1.0 without immediate resizing",
      "When total memory is so tight that even one 8-byte pointer per node cannot be spared",
      "When keys are guaranteed to be dense consecutive integers 0..N-1",
      "When heap allocation (malloc/free) is completely unavailable in the environment"
    ],
    answer: "When deletion frequency is high, key sizes are large or variable, or load factor α may temporarily exceed 0.8-1.0 without immediate resizing",
    explanation: "Separate Chaining handles heavy deletions without tombstone accumulation, tolerates alpha > 1 gracefully without full-table overflow, and keeps bucket headers compact."
  },
  {
    id: 25,
    question: "Why does GCC's `malloc(sizeof(*new_node))` idiom reduce maintenance bugs in C hash table implementations?",
    options: [
      "sizeof(*new_node) automatically tracks the pointed-to struct type even if the variable type changes, avoiding under-allocation from writing sizeof(new_node) (which is only 8 bytes)",
      "sizeof(*new_node) forces malloc to return zero-initialized memory",
      "sizeof(*new_node) eliminates the need for checking if malloc returned NULL",
      "sizeof(*new_node) doubles the allocated buffer size as a safety margin"
    ],
    answer: "sizeof(*new_node) automatically tracks the pointed-to struct type even if the variable type changes, avoiding under-allocation from writing sizeof(new_node) (which is only 8 bytes)",
    explanation: "Writing `malloc(sizeof(ptr))` allocates only 8 bytes (pointer size) instead of 16 bytes (Node size), triggering heap buffer overflow on `ptr->next = ...`. `sizeof(*ptr)` always matches the exact struct size."
  }
];

export default questions;
