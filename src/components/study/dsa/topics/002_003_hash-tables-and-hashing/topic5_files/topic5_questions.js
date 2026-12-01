const questions = [
  {
    id: 1,
    question: "Why does a C compiler store declared variable identifiers in a hash-backed symbol table rather than an unsorted array?",
    options: [
      "Hash-backed lookup resolves identifier metadata in O(L) average time instead of scanning O(N) entries with strcmp on every token",
      "Arrays in C cannot hold struct pointers or string literals",
      "Hash tables automatically convert C source code directly into machine opcodes",
      "An unsorted array uses 100 times more bytes per character than a linked node"
    ],
    answer: "Hash-backed lookup resolves identifier metadata in O(L) average time instead of scanning O(N) entries with strcmp on every token",
    explanation: "In a large program with thousands of variables, scanning an unsorted array requires O(N) string comparisons per lookup. A hash table with bounded load factor inspects only ~1 node on average, taking O(L) time for a key of length L."
  },
  {
    id: 2,
    question: "In Dan Bernstein's DJB2 hash function, what arithmetic operation is performed inside the character loop?",
    options: [
      "hash = ((hash << 5) + hash) + c, which is mathematically equivalent to hash * 33 + c",
      "hash = ((hash << 3) - hash) ^ c, which multiplies by 7 and XORs the character",
      "hash = hash + (c * 5381), ignoring previous bit positions",
      "hash = (hash >> 5) + c, shifting bits toward the right on every byte"
    ],
    answer: "hash = ((hash << 5) + hash) + c, which is mathematically equivalent to hash * 33 + c",
    explanation: "Left-shifting hash by 5 multiplies it by 32, and adding hash yields 32*hash + hash = 33*hash. Adding the byte c mixes each new character across higher bits quickly."
  },
  {
    id: 3,
    question: "What initial seed value does the classic DJB2 string hash algorithm use before scanning the first character?",
    options: [
      "5381",
      "0",
      "2166136261",
      "65535"
    ],
    answer: "5381",
    explanation: "DJB2 initializes the accumulator to 5381 (an odd prime chosen empirically by Dan Bernstein). Note that 2166136261 is the 32-bit FNV-1a offset basis, not DJB2."
  },
  {
    id: 4,
    question: "Why must the hash accumulator in DJB2 be an unsigned integer type such as `uint32_t` or `unsigned long` rather than signed `int`?",
    options: [
      "Unsigned integer overflow wraps predictably modulo 2^W in C, whereas signed integer overflow is Undefined Behavior",
      "Signed integers cannot store numbers larger than 5381 in C99",
      "The `<<` bit-shift operator is forbidden on unsigned types in C",
      "Unsigned integers automatically execute on the GPU instead of the CPU"
    ],
    answer: "Unsigned integer overflow wraps predictably modulo 2^W in C, whereas signed integer overflow is Undefined Behavior",
    explanation: "Because multiplying by 33 rapidly overflows 32 bits on strings longer than ~6 characters, using unsigned types guarantees well-defined wraparound arithmetic and avoids negative bucket indices."
  },
  {
    id: 5,
    question: "Why should each character `*str` be cast to `(unsigned char)` before adding it into `hash` in DJB2?",
    options: [
      "To prevent bytes >= 128 from sign-extending into negative `int` values on platforms where plain `char` is signed",
      "To convert lowercase identifier letters automatically into uppercase ASCII",
      "Because `const char *` cannot be incremented with `++` in C",
      "To double the byte width of every ASCII letter from 1 byte to 2 bytes"
    ],
    answer: "To prevent bytes >= 128 from sign-extending into negative `int` values on platforms where plain `char` is signed",
    explanation: "If plain `char` is signed, a byte like 0xE0 becomes -32 when promoted, subtracting from `hash` or causing inconsistent hashes across architectures. Casting to `(unsigned char)` guarantees values in 0..255."
  },
  {
    id: 6,
    question: "What serious bug occurs if `sym_put` sets `node->name = key;` without deep-copying the string onto the heap?",
    options: [
      "Pointer aliasing: if the caller modifies or pops its local `char buf[64]` stack buffer, the symbol table's stored key silently mutates or becomes a dangling pointer",
      "The C compiler refuses to compile any assignment between two `char *` pointers",
      "DJB2 immediately returns 0 for every string that lives on the stack",
      "The `buckets` array shrinks back to capacity 0"
    ],
    answer: "Pointer aliasing: if the caller modifies or pops its local `char buf[64]` stack buffer, the symbol table's stored key silently mutates or becomes a dangling pointer",
    explanation: "A symbol table outlives individual parser token buffers. Deep copying via `malloc(strlen(s) + 1)` and `memcpy` gives each `SymbolNode` independent heap ownership of its strings."
  },
  {
    id: 7,
    question: "Why is `calloc(capacity, sizeof(SymbolNode *))` preferred over `malloc(capacity * sizeof(SymbolNode *))` when allocating the bucket array?",
    options: [
      "`calloc` zero-initializes every bucket pointer to NULL, preventing lookups from dereferencing uninitialized garbage addresses",
      "`calloc` automatically runs `djb2_hash` on all buckets during allocation",
      "`malloc` can only allocate arrays of `int`, never arrays of pointers",
      "`calloc` frees itself automatically when the function returns"
    ],
    answer: "`calloc` zero-initializes every bucket pointer to NULL, preventing lookups from dereferencing uninitialized garbage addresses",
    explanation: "An empty bucket must hold `NULL` so `while (curr)` terminates cleanly. `malloc` leaves indeterminate bytes in the pointer array unless explicitly zeroed."
  },
  {
    id: 8,
    question: "Two distinct identifiers `total` and `ptr` hash to the same bucket index 3. How does `sym_get` distinguish them during lookup?",
    options: [
      "It walks the chain at `buckets[3]` and compares keys with `strcmp(curr->name, name) == 0`",
      "It assumes the first node in `buckets[3]` is always the right symbol",
      "It checks `curr->name == name` using pointer address equality",
      "It overwrites `total` with `ptr` so only one key ever exists in bucket 3"
    ],
    answer: "It walks the chain at `buckets[3]` and compares keys with `strcmp(curr->name, name) == 0`",
    explanation: "Different strings can map to the same modulo bucket (a collision). `strcmp` verifies exact character-by-character content equality; comparing pointers with `==` only checks memory addresses and fails on separate string buffers."
  },
  {
    id: 9,
    question: "Why does comparing `if (curr->name == name)` fail in a C string dictionary even when both strings contain `'count'`?",
    options: [
      "`==` compares the heap/stack memory addresses of the two `char *` pointers rather than the characters stored at those addresses",
      "`==` is only valid for `double` and `float` types in C",
      "`curr->name` is stored in reverse byte order inside `SymbolNode`",
      "`name` is automatically freed by `djb2_hash` before the comparison"
    ],
    answer: "`==` compares the heap/stack memory addresses of the two `char *` pointers rather than the characters stored at those addresses",
    explanation: "Because `curr->name` is a heap-allocated deep copy and the query `name` is usually a separate literal or stack buffer, their pointer addresses differ even when their string contents match."
  },
  {
    id: 10,
    question: "What happens in `sym_put` when an identifier like `count` is inserted a second time with updated type or scope metadata?",
    options: [
      "The existing `SymbolNode` in the bucket chain is matched via `strcmp` and its metadata fields are updated in-place without allocating a duplicate node",
      "A second `SymbolNode` with the exact same `name` is always appended to the tail of the chain",
      "The entire hash table is cleared and recreated from scratch",
      "Both the old and new nodes are deleted to resolve the duplicate key"
    ],
    answer: "The existing `SymbolNode` in the bucket chain is matched via `strcmp` and its metadata fields are updated in-place without allocating a duplicate node",
    explanation: "A dictionary/symbol table enforces unique keys per table. Updating in-place keeps `count` accurate and avoids duplicate entries on lookup."
  },
  {
    id: 11,
    question: "When updating `curr->type` and `curr->scope` in-place inside `sym_put`, why should you allocate the new strings BEFORE freeing `curr->type` and `curr->scope`?",
    options: [
      "If `malloc` fails (returns NULL), the existing node metadata remains intact instead of leaving dangling freed pointers inside the table",
      "Because C forbids calling `free()` before `malloc()` inside the same function",
      "`dup_string` reads from `curr->type` to compute the length of the new string",
      "Freeing after allocation doubles the speed of `strcmp`"
    ],
    answer: "If `malloc` fails (returns NULL), the existing node metadata remains intact instead of leaving dangling freed pointers inside the table",
    explanation: "Allocating new resources before releasing old ones provides strong exception/error safety: on out-of-memory, `sym_put` returns `false` without corrupting the live `SymbolNode`."
  },
  {
    id: 12,
    question: "Why is Separate Chaining often preferred over Open Addressing (linear probing) for a dynamic C string symbol table?",
    options: [
      "Separate chaining avoids primary clustering, handles deletions without tombstone markers, and allows nodes to stay valid at stable heap addresses during rehash",
      "Separate chaining never requires dynamic memory allocation (`malloc` or `calloc`)",
      "Open addressing cannot store strings longer than 4 characters",
      "Separate chaining guarantees zero collisions for all possible identifier names"
    ],
    answer: "Separate chaining avoids primary clustering, handles deletions without tombstone markers, and allows nodes to stay valid at stable heap addresses during rehash",
    explanation: "In compilers, AST nodes or IR builders often hold `const SymbolNode *` pointers; in separate chaining, rehashing only relinks bucket pointers while each `SymbolNode` stays at the same heap address."
  },
  {
    id: 13,
    question: "What is the purpose of caching `uint32_t raw_hash` directly inside each `SymbolNode` struct?",
    options: [
      "During `sym_rehash()`, the new bucket index is computed directly as `node->raw_hash % new_capacity` without re-scanning every character of `node->name`",
      "It replaces the need to store `node->name` in the struct",
      "It prevents `strcmp` from ever being called during `sym_get`",
      "It compresses `node->type` and `node->scope` into a single 32-bit integer"
    ],
    answer: "During `sym_rehash()`, the new bucket index is computed directly as `node->raw_hash % new_capacity` without re-scanning every character of `node->name`",
    explanation: "Caching the unreduced 32-bit DJB2 hash turns rehashing into pure pointer relinking with integer modulo, avoiding O(N * L) string re-hashing."
  },
  {
    id: 14,
    question: "In `sym_rehash(st, new_capacity)`, why must you save `SymbolNode *next_node = curr->next;` BEFORE relinking `curr` into `new_buckets[new_idx]`?",
    options: [
      "Overwriting `curr->next = new_buckets[new_idx]` destroys the link to the remaining nodes in the old bucket chain",
      "`new_buckets` automatically sorts all nodes alphabetically only if `next_node` is saved",
      "C compilers throw a syntax error if `curr->next` appears on both sides of `=`",
      "Saving `next_node` frees the old string automatically"
    ],
    answer: "Overwriting `curr->next = new_buckets[new_idx]` destroys the link to the remaining nodes in the old bucket chain",
    explanation: "Once `curr->next` is reassigned to point into the new bucket list, the old chain tail would be lost forever unless cached in `next_node` beforehand."
  },
  {
    id: 15,
    question: "In integer arithmetic, how does `(st->count + 1) * 4 > st->capacity * 3` test whether the load factor exceeds 0.75 without floating-point math?",
    options: [
      "Cross-multiplying `(count + 1) / capacity > 3 / 4` yields `(count + 1) * 4 > capacity * 3` cleanly in exact integer arithmetic",
      "Multiplying by 4 converts bytes into 32-bit words before hashing",
      "It checks whether there are at least 4 collisions in bucket 3",
      "It doubles the capacity every time `count` is divisible by 3"
    ],
    answer: "Cross-multiplying `(count + 1) / capacity > 3 / 4` yields `(count + 1) * 4 > capacity * 3` cleanly in exact integer arithmetic",
    explanation: "Avoiding `double` arithmetic in hot insert paths keeps load-factor checks fast and exact (assuming `capacity` does not overflow `size_t`)."
  },
  {
    id: 16,
    question: "When deleting the FIRST node in a bucket chain inside `sym_delete`, what pointer must be updated?",
    options: [
      "`st->buckets[idx]` must be updated to point to `curr->next` because `prev` is `NULL`",
      "`st->buckets[0]` is always set to `NULL` regardless of which bucket matched",
      "`curr->next` is set to point back to `st->buckets[idx]`",
      "Only `st->count` is decremented; `st->buckets[idx]` updates automatically on `free(curr)`"
    ],
    answer: "`st->buckets[idx]` must be updated to point to `curr->next` because `prev` is `NULL`",
    explanation: "When deleting the head of a bucket chain, there is no predecessor node (`prev == NULL`), so the bucket slot itself (`st->buckets[idx]`) must advance to `curr->next`."
  },
  {
    id: 17,
    question: "In `free_symbol_node(SymbolNode *node)`, what happens if a student calls `free(node)` BEFORE calling `free(node->name)`?",
    options: [
      "Undefined Behavior (Use-After-Free) when later reading `node->name`, or a permanent heap memory leak if `free(node->name)` is skipped",
      "C's garbage collector automatically frees `node->name`, `node->type`, and `node->scope` together",
      "The OS merges `node->name` back into the `buckets` array",
      "`free(node)` recursively frees every pointer member inside the struct"
    ],
    answer: "Undefined Behavior (Use-After-Free) when later reading `node->name`, or a permanent heap memory leak if `free(node->name)` is skipped",
    explanation: "C has no automatic deep free. Once `free(node)` executes, dereferencing `node->name` is invalid memory access; therefore child string pointers must always be freed before the parent struct."
  },
  {
    id: 18,
    question: "Why is `djb2_hash(\"\")` (an empty C string) valid and safe in our `djb2_hash` function, and what value does it return?",
    options: [
      "The `while` loop terminates immediately upon reading `'\\0'`, returning the initial seed `5381`",
      "It causes a division-by-zero crash inside `djb2_hash`",
      "It reads 1 byte past the stack frame and returns `-1`",
      "It returns `0` because `strlen(\"\") * 33` equals `0`"
    ],
    answer: "The `while` loop terminates immediately upon reading `'\\0'`, returning the initial seed `5381`",
    explanation: "An empty string is a valid 1-byte null-terminated string `{'\\0'}`. The loop condition fails on the first character and cleanly returns `5381u` (mapped to `5381 % capacity`)."
  },
  {
    id: 19,
    question: "What happens if `sym_get(st, NULL, &probes)` is called without an early `if (!st || !name) return NULL;` guard?",
    options: [
      "Passing `NULL` to `strcmp` triggers an immediate Segmentation Fault (SIGSEGV) when dereferencing address `0x0`",
      "`strcmp` safely returns `-1` when given a `NULL` pointer",
      "`djb2_hash(NULL)` hashes the string `'NULL'` automatically",
      "The table resizes itself to capacity 0"
    ],
    answer: "Passing `NULL` to `strcmp` triggers an immediate Segmentation Fault (SIGSEGV) when dereferencing address `0x0`",
    explanation: "Standard library `strcmp` assumes both arguments are valid non-null pointers. Defensive NULL checks at API entry points prevent crashes on malformed inputs."
  },
  {
    id: 20,
    question: "What is the expected lookup time complexity of `sym_get` for an identifier of length L when load factor alpha = N / M is kept <= 0.75?",
    options: [
      "O(L) average time, because hashing scans L characters once and the expected chain length is bounded by a small constant (< 1)",
      "O(1) strictly independent of key length L even for 10-megabyte strings",
      "O(N log N) because chains are binary-searched on every lookup",
      "O(M^2) because every empty bucket must be checked"
    ],
    answer: "O(L) average time, because hashing scans L characters once and the expected chain length is bounded by a small constant (< 1)",
    explanation: "Unlike fixed-size integer keys, string keys require scanning L characters both in `djb2_hash` and `strcmp`. With bounded load factor, the number of nodes inspected is O(1), making total average work O(L)."
  },
  {
    id: 21,
    question: "In the worst case where an adversarial input forces all N distinct identifiers into the exact same bucket, what is the lookup time complexity?",
    options: [
      "O(N * L), because all N nodes in that single bucket chain may need an O(L) `strcmp` comparison",
      "O(log N), because separate chaining auto-balances into an AVL tree in C",
      "O(L / N), because collisions divide the work across threads",
      "O(1), because DJB2 resolves all collisions inside CPU registers"
    ],
    answer: "O(N * L), because all N nodes in that single bucket chain may need an O(L) `strcmp` comparison",
    explanation: "If all N keys collide into one linked list, `sym_get` degrades to a linear linked-list scan of N nodes, each costing up to O(L) for `strcmp`."
  },
  {
    id: 22,
    question: "Why is choosing a prime table capacity such as 7, 17, or 37 generally better than a power of two (like 8 or 16) when indexing with `% capacity`?",
    options: [
      "Modulo by a power of two uses only the lowest k bits of the hash, whereas a prime modulus mixes information across all bits and reduces collisions on patterned keys",
      "C compilers prohibit using `%` with even divisors on `uint32_t`",
      "Prime capacities use half as many bytes per `SymbolNode *` pointer",
      "Power-of-two arrays cannot be allocated with `calloc`"
    ],
    answer: "Modulo by a power of two uses only the lowest k bits of the hash, whereas a prime modulus mixes information across all bits and reduces collisions on patterned keys",
    explanation: "For example, `% 16` is identical to `& 15`, discarding the upper 28 bits of the hash. A prime capacity ensures upper bits influence the final remainder."
  },
  {
    id: 23,
    question: "In a real multi-block C compiler, how can a symbol table support variable shadowing (e.g., an inner `for_loop` declaring its own `idx` alongside an outer `idx`)?",
    options: [
      "Either key entries by the compound pair `(name, scope)` or maintain a stack of per-scope `SymbolTable` instances searched from innermost to outermost",
      "Delete the outer variable permanently whenever an inner block opens",
      "Hash only the data type (`int`) instead of the variable name",
      "Force all variables in the entire C program to share one global scope"
    ],
    answer: "Either key entries by the compound pair `(name, scope)` or maintain a stack of per-scope `SymbolTable` instances searched from innermost to outermost",
    explanation: "A scope stack (or compound `(name, scope)` key) preserves outer bindings while letting inner blocks shadow the same identifier name, and cleanly pops the inner table at `}`."
  },
  {
    id: 24,
    question: "If a single-key SymbolTable inserts 500 identifiers and updates `count` 200 times in-place, how many `SymbolNode` structs exist in memory (assuming no deletions)?",
    options: [
      "500 nodes, because in-place updates overwrite metadata on existing nodes rather than allocating new nodes",
      "700 nodes, because every `sym_put` allocates a brand-new `SymbolNode`",
      "300 nodes, because updates cancel out earlier insertions",
      "1024 nodes, rounded up to the nearest power of two"
    ],
    answer: "500 nodes, because in-place updates overwrite metadata on existing nodes rather than allocating new nodes",
    explanation: "Updating an existing symbol updates `type`, `scope`, and `line_no` inside the matched `SymbolNode`, keeping `st->count` at 500."
  },
  {
    id: 25,
    question: "What is the exact memory teardown responsibility of `sym_destroy(SymbolTable *st)`?",
    options: [
      "Walk every bucket `0..capacity-1`, free each node's `name`, `type`, `scope`, and node struct, then free `st->buckets`, and finally free `st`",
      "Call `free(st)` once; the C runtime automatically traverses and frees `st->buckets` and every `SymbolNode`",
      "Free only `st->buckets[0]` because all buckets share one contiguous linked list",
      "Set `st->count = 0` without calling `free()` so the OS reuses the pointers"
    ],
    answer: "Walk every bucket `0..capacity-1`, free each node's `name`, `type`, `scope`, and node struct, then free `st->buckets`, and finally free `st`",
    explanation: "Every `malloc`/`calloc` must be paired with a matching `free` in bottom-up ownership order (strings -> node -> bucket array -> table struct) for zero Valgrind/ASan leaks."
  }
];

export default questions;
