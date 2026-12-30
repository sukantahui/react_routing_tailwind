import { ALL_INTERVIEW_QS } from "./interviewBankPart2";

export const TOPIC5_INTERVIEW_QS = [
  {
    id: "str-1",
    level: "Medium",
    company: "Google / Microsoft",
    pattern: "Strings · KMP",
    q: "Why does KMP build the LPS (Longest Prefix Suffix) array, and how does it avoid ever moving the text pointer `i` backward?",
    short: "Naive matching restarts `i` from the beginning after a mismatch (`O(N * M)`). KMP uses `lps[j - 1]` to remember how much of the pattern's start already matches what we just read in the text, so `j` shifts neatly while `i` only ever moves forward (`O(N + M)`).",
    detail:
      "Trace pattern `ABABC` matching inside text `ABABDABABC`:\n1. Before scanning text, build `lps[]` for pattern `ABABC`: `[0, 0, 1, 2, 0]`.\n   - `lps[3] = 2` means for prefix `ABAB`, its longest proper prefix that is ALSO a suffix is `AB` (length `2`).\n2. When `i = 4` (`'D'`) mismatches `j = 4` (`'C'`), you ALREADY know the text right behind `'D'` ends in `ABAB` -> whose ending is `AB`!\n3. So instead of backing `i` up to index `1`, jump `j = lps[3] = 2` and compare `'D'` directly against `pat[2]` (`'A'`). Because `i` never decreases, total steps stay `<= 2N + 2M`!",
    trap: "Remember a **proper** prefix/suffix NEVER includes the whole substring itself — so `lps[0]` is ALWAYS `0`!",
    complexity: "O(N + M) Time · O(M) Space",
    code: "// On mismatch when j > 0: reuse already-matched prefix!\nif (j != 0) j = lps[j - 1];\nelse i++; // Only advance text pointer if j reached 0",
  },
  {
    id: "str-2",
    level: "Medium",
    company: "Amazon / Adobe",
    pattern: "Strings · Rabin-Karp",
    q: "How does Rabin-Karp compute the Rolling Hash of the next window in `O(1)`, and why is a second character-by-character check still mandatory?",
    short: "Treat strings as base-`d` numbers modulo a prime `q`. When sliding 1 character right, subtract the outgoing left digit's weighted value, multiply by base `d`, and add the incoming character in `O(1)`. Still verify characters on hash match to guard against rare hash collisions.",
    detail:
      "Suppose pattern length `M = 3`, base `d = 256` (or `26`), prime `q = 1000000007`:\n1. Current hash for `" + '`abc`' + "` = `(a*d^2 + b*d^1 + c*d^0) % q`.\n2. To slide to `" + '`bcd`' + "`: subtract `a * d^2`, multiply the remainder by `d` (promoting `b` to `d^2` and `c` to `d^1`), and add `d` (`newChar`).\n3. Why double check on equality? Two different strings can accidentally collide onto the exact same `% q` remainder (a **spurious hit**)! Confirming character-by-character guarantees zero false positives.",
    trap: "In C, subtracting `(hash - text[i] * h)` can produce a **NEGATIVE** number before `% q`! Always add `q` (`if (t < 0) t += q;`) after taking modulo.",
    complexity: "Avg O(N + M) · Worst O(N * M)",
  },
  {
    id: "str-3",
    level: "Medium",
    company: "Google / Amazon / Uber",
    pattern: "Tries (Prefix Trees)",
    q: "Why use a **Trie** instead of a **Hash Map** for autocomplete and prefix search, and what is a Trie's biggest drawback in C?",
    short: "A Hash Map checks whole exact words (`startsWith` would scan EVERY key in the table!). A Trie shares common prefixes letter-by-letter, answering `startsWith(prefix)` in strictly `O(L)` time regardless of dictionary size — at the cost of heavy `26`-pointer node memory overhead.",
    detail:
      "Compare 100,000 English words (`max length L = 12`):\n1. **Prefix Autocomplete (`words starting with \"cod\"`):** Walk `3` pointers `c -> o -> d`, then DFS only below that node! A Hash Map doesn't group `'code'`, `'coder'`, `'coding'` under `'cod'`.\n2. **Memory Trade-off in C:** Each `TrieNode` containing `struct TrieNode *child[26]` takes `26 * 8 = 208` bytes on 64-bit systems (plus `isEnd`), even if 25 of those pointers are `NULL`! Compressing single-child chains produces a **Radix Tree / Compressed Trie**.",
    trap: "Forgetting `bool isEndOfWord` confuses valid prefix `'app'` inside `'apple'` with an inserted word!",
    complexity: "Insert / Search / Prefix: O(L) Time",
    code: "typedef struct TrieNode {\n    struct TrieNode *children[26];\n    bool isEnd;\n} TrieNode; // ~216 bytes per node on 64-bit!",
  },
  {
    id: "str-4",
    level: "Medium",
    company: "Microsoft / Bloomberg",
    pattern: "Strings · Palindromes",
    q: "Compare Brute Force `O(N^3)`, Expand-Around-Center `O(N^2, O(1) space)`, and Manacher's `O(N)` for Longest Palindromic Substring.",
    short: "Checking every pair `(i, j)` takes `O(N^3)`. Expanding outward from each of the `2N - 1` centers (single-char odd centers + two-char even centers) drops time to `O(N^2)` with zero extra memory — best choice in 95% of interviews!",
    detail:
      "How **Expand-Around-Center** handles both `'aba'` and `'abba'`:\n1. Odd-length palindromes mirror around 1 character (`i, i`).\n2. Even-length palindromes mirror between 2 adjacent characters (`i, i + 1`).\n3. At each index `i` (`0..N-1`), call `expand(s, i, i)` and `expand(s, i, i + 1)`, stepping `l--`, `r++` while `s[l] == s[r]`.\n4. **Manacher's Algorithm** avoids re-expanding inside mirrored sub-palindromes using sentinel `'#'` dividers (`#a#b#b#a#`) to run in strict `O(N)`.",
    trap: "Forgetting the `(i, i + 1)` center misses every even-length palindrome like `'abba'`!",
    complexity: "Expand O(N^2) Time O(1) Space · Manacher O(N)",
  },
  {
    id: "str-5",
    level: "Easy",
    company: "TCS / Zoho / Cognizant",
    pattern: "Strings · C Mechanics",
    q: "Why does calling `strlen(s)` inside a C `for (int i = 0; i < strlen(s); i++)` loop turn an `O(N)` task into `O(N^2)`?",
    short: "In C, strings are null-terminated arrays without a stored length header, so `strlen(s)` walks from index `0` until `'\\0'` EVERY SINGLE iteration — wasting `N + N + ... = O(N^2)` steps!",
    detail:
      "Suppose `s` holds `100,000` characters:\n1. Loop condition `i < strlen(s)` executes before EVERY step of `i`.\n2. Unless you mutate `s`, compute `size_t n = strlen(s);` once before the loop, or simply loop `for (int i = 0; s[i] != '\\0'; i++)` cleanly in `O(N)`.",
    trap: "Also watch out for `strcat()` in loops! Concatenating `k` strings sequentially rescans from the start every time (`O(k * totalLength)` unless you track the tail `endPtr`).",
    complexity: "Cached O(N) vs Repeated strlen() O(N^2)",
  },
  {
    id: "str-6",
    level: "Hard",
    company: "Google / ByteDance",
    pattern: "Strings · Z-Algorithm",
    q: "What does `Z[i]` represent in the Z-Algorithm, and how do you use it to find all pattern matches cleanly?",
    short: "`Z[i]` equals the longest substring starting at index `i` that matches the string's own PREFIX starting at `0`. Concatenate `pattern + '$' + text` and report every index where `Z[i] == strlen(pattern)` in `O(N + M)`!",
    detail:
      "Example with `pattern = \"aba\"` and `text = \"ababa\"`:\n1. Build `S = \"aba$ababa\"` (`$` cannot appear in text or pattern, capping matches at `M`).\n2. Compute `Z[]` maintaining the rightmost Z-box `[L, R]` (`S[L..R]` matches prefix `S[0..R-L]`):\n   - At index `4` (`\"ababa\"`), prefix match `'aba'` hits `Z[4] = 3 == strlen(pattern)` -> Match at text index `4 - 4 = 0`!\n   - At index `6` (`\"aba\"`), `Z[6] = 3` -> Match at text index `6 - 4 = 2`!",
    trap: "Omitting the impossible delimiter `'$'` allows prefix matches to accidentally bleed past the boundary between `pattern` and `text`!",
    complexity: "O(N + M) Time · O(N + M) Space",
  },
];

export const TOPIC6_INTERVIEW_QS = [
  {
    id: "bit-1",
    level: "Easy",
    company: "Amazon / TCS / Qualcomm",
    pattern: "Bitwise · XOR",
    q: "How does XOR find the single unique number in an array where every other number appears TWICE — and what if TWO numbers appear once?",
    short: "Since `x ^ x == 0` and `x ^ 0 == x`, XORing all elements cancels every duplicate pair into `0`, leaving the single unique number. For TWO unique numbers (`a, b`), find ANY bit where `a != b` (like lowest set bit `xorAll & -xorAll`) to split numbers into two buckets and XOR each bucket separately!",
    detail:
      "Trace the 2-unique case (`[2, 4, 7, 2]`):\n1. XOR everything: `2 ^ 4 ^ 7 ^ 2 = 4 ^ 7 = 3` (`011` in binary).\n2. Because `4 (100)` and `7 (111)` differ at bit `0` (LSB `mask = 3 & -3 = 1`), split ALL array numbers by `(num & mask) != 0`:\n   - Group with bit 0 = 0: `[2, 4, 2]` -> XOR = `4`!\n   - Group with bit 0 = 1: `[7]` -> XOR = `7`!\nDuplicates always share every bit so pairs still land in the same group and cancel cleanly!",
    trap: "In C, computing `xorAll & -xorAll` when `xorAll == INT_MIN` (`-2147483648` as signed 32-bit int) triggers signed overflow! Always use **`unsigned int diff = xorAll & (~xorAll + 1u);`**.",
    complexity: "O(N) Time · O(1) Space",
  },
  {
    id: "bit-2",
    level: "Easy",
    company: "Microsoft / Nvidia / Cisco",
    pattern: "Bit Hacks · Brian Kernighan",
    q: "Why does `n & (n - 1)` turn off the rightmost `1` bit, and how does it test Power of 2 AND count set bits faster?",
    short: "Subtracting `1` from `n` flips the rightmost `1` bit to `0` and turns every trailing `0` behind it into `1`s. ANDing `n` with `n - 1` keeps all higher bits intact while zeroing out that rightmost `1`!",
    detail:
      "See it in binary with `n = 12` (`1100`):\n1. `n - 1 = 11` (`1011`).\n2. `1100 & 1011 = 1000` (`8`) — ONLY the lowest `1` vanished!\n3. **Power of Two test:** A positive power of two (`1, 2, 4, 8...`) has strictly ONE `1` bit, so `n > 0 && (n & (n - 1)) == 0`!\n4. **Count Set Bits (Brian Kernighan):** Loop `while (n) { n &= (n - 1); count++; }`. It jumps directly from `1`-bit to `1`-bit in `O(popcount)` steps instead of checking all 32 zeros.",
    trap: "Forgetting the `n > 0` check makes `n = 0` (`0 & -1 == 0`) falsely pass as a Power of Two! Always write `n > 0 && (n & (n - 1)) == 0`.",
    complexity: "O(1) Power-of-2 · O(set bits) Count",
    code: "int popcount(unsigned int n) {\n    int cnt = 0;\n    while (n) { n &= (n - 1); cnt++; }\n    return cnt;\n}",
  },
  {
    id: "bit-3",
    level: "Medium",
    company: "Google / Amazon",
    pattern: "Bitmask Subsets",
    q: "How can an integer `mask` from `0` to `(1 << N) - 1` generate every subset of an `N`-element set without recursion?",
    short: "An `N`-bit binary number has `2^N` patterns where bit `i` (`(mask >> i) & 1`) directly tells whether element `arr[i]` is chosen (`1`) or skipped (`0`).",
    detail:
      "Trace `arr = ['a', 'b', 'c']` (`N = 3`, `1 << 3 = 8`):\n- `mask = 0` (`000`) -> `{}`\n- `mask = 1` (`001`) -> `{'a'}`\n- `mask = 5` (`101`) -> `{'a', 'c'}`\n- `mask = 7` (`111`) -> `{'a', 'b', 'c'}`\nOuter loop runs `mask = 0 .. (1 << n) - 1`; inner loop checks `if (mask & (1U << i))` for `i = 0..n-1`.",
    trap: "In C, writing `1 << 31` on a signed `int` invokes **Undefined Behavior**! Always shift `1U << i` or `1ULL << i`, and remember bitmasking only scales up to `N <= 20..24`.",
    complexity: "O(N * 2^N) Time · O(1) Extra Stack",
  },
  {
    id: "bit-4",
    level: "Easy",
    company: "Embedded Systems / Qualcomm / Wipro",
    pattern: "C Bitwise Traps",
    q: "Why does `swapXOR(&a, &a)` zero out a variable, and what C traps happen when bit-shifting signed negative integers?",
    short: "When `a` and `b` point to the EXACT SAME variable (`a == b`), step 1 (`*a ^= *b`) XORs the variable with itself -> `0` permanently! Also, right-shifting signed negative numbers in C is implementation-defined (arithmetic sign extension fills `1`s instead of `0`s).",
    detail:
      "Two hardware lessons every C engineer must know:\n1. **XOR Swap Aliasing Bug:** In `quicksort` or `reverse`, writing `*x ^= *y; *y ^= *x; *x ^= *y;` without `if (x != y)` destroys `*x` whenever `x` and `y` share the same array index!\n2. **Unsigned Masks in C:** Always declare flags, bitfields, and shift targets as `unsigned int` / `uint32_t` so `>>` fills zeroes cleanly (`logical shift`) and `<<` never touches the sign bit.",
    trap: "Never claim `XOR swap` is faster than `int temp = a; a = b; b = temp;` on modern CPUs — compilers optimize `temp` into a single register rename in 1 cycle with zero aliasing risk!",
    complexity: "O(1)",
  },
  {
    id: "bit-5",
    level: "Medium",
    company: "Adobe / Microsoft",
    pattern: "Bitwise DP",
    q: "How do you count set bits for EVERY integer from `0` to `N` in strict `O(N)` total time?",
    short: "Right-shifting `i >> 1` removes `i`'s last bit, leaving a smaller solved number `i / 2` whose bit count we already computed! Add `(i & 1)` if `i` was odd: `bits[i] = bits[i >> 1] + (i & 1)`.",
    detail:
      "Trace `0` to `5`:\n- `bits[0] = 0`\n- `bits[1] = bits[0] + 1 = 1`\n- `bits[2] (`10`) = bits[1] + 0 = 1`\n- `bits[3] (`11`) = bits[1] + 1 = 2`\n- `bits[4] (`100`) = bits[2] + 0 = 1`\n- `bits[5] (`101`) = bits[2] + 1 = 2`\nEvery entry finishes in 2 bit ops (`O(N)` total vs `O(N log N)` looping Kernighan per item).",
    trap: "Wait: check `bits[0] = 0` base case first before running `i = 1..N`!",
    complexity: "O(N) Time · O(N) Output Array",
  },
];

export const TOPIC7_INTERVIEW_QS = [
  {
    id: "adv-1",
    level: "Medium",
    company: "Google / Uber / Meta",
    pattern: "DSU (Union-Find)",
    q: "How do **Path Compression** + **Union by Rank** make Disjoint Set Union run in practically `O(1)` time (`O(alpha(N))`)?",
    short: "Union by Rank always attaches the SHORTER tree beneath the TALLER root (keeping tree height bounded to `log N`), and Path Compression flattens every visited node directly under the root during `find()` so future lookups jump straight there in 1 hop.",
    detail:
      "Observe what happens when `find(5)` walks `5 -> 3 -> 1 -> 0`:\n1. **Path Compression:** `return parent[x] = find(parent[x]);` rewires `5`, `3`, and `1` to point straight to root `0` on the unwind!\n2. **Union by Rank/Size:** Before merging two roots `rx` and `ry`, always hang the smaller-rank tree under the larger-rank tree so trees don't degenerate into linked chains.\n3. Combined, `M` operations on `N` elements take `O(M * alpha(N))`, where inverse Ackermann `alpha(N) <= 4` even for `N = 10^80` atoms in the universe!",
    trap: "Writing `union()` WITHOUT `if (rx == ry) return;` when using Union by Size doubles `size[rx]` cleanly by mistake — always return early if already in the same set!",
    complexity: "Amortized O(alpha(N)) ~ O(1)",
    code: "int find(int x) {\n    return (parent[x] == x) ? x : (parent[x] = find(parent[x])); // Path compression\n}",
  },
  {
    id: "adv-2",
    level: "Hard",
    company: "Google / Codeforces",
    pattern: "Segment Trees",
    q: "Why must a heap-indexed Segment Tree allocate an array of size `4 * N` rather than `2 * N`?",
    short: "Only exact powers of 2 (`N = 8, 16`) pack snugly into `2 * N - 1` nodes. When `N = 2^k + 1` (e.g., `N = 9`), rounding up to the next power of 2 (`16`) doubles tree capacity, and nodes at bottom right (`2*i + 2`) can stretch cleanly just under `4 * N`!",
    detail:
      "Verify with `N = 6`:\n- A full binary tree above `6` leaves stretches depth to `4` (which holds up to `2^4 - 1 = 15` indices if full, actually leaf indices at the leftmost level hit `index = 12` (`2 * 6 = 12`)!).\n- Specifically, for `N = 10`: the lowest leaves sit at `index = 24` — MORE than `2 * 10 = 20`, and strictly safely under `4 * 10 = 40`!\nSo allocating `int tree[4 * MAXN]` guarantees zero out-of-bounds writes in C.",
    trap: "Allocating `2 * N` crashes immediately whenever `N` is not an exact power of 2 like `N = 5` or `N = 6`!",
    complexity: "Build O(N) · Query/Update O(log N) · Space 4N",
  },
  {
    id: "adv-3",
    level: "Hard",
    company: "Google / Atlassian",
    pattern: "Segment Trees · Lazy Propagation",
    q: "Why would updating `[L..R]` in a Segment Tree take `O(N)` without Lazy Propagation, and how does Lazy fix it to `O(log N)`?",
    short: "Updating every individual leaf inside `[L..R]` visits `O(N)` nodes on wide ranges like `[0..N-1]`. Lazy Propagation stops immediately at nodes whose range sits completely inside `[L..R]`, parking the pending `lazy[node]` delta there until a later query actually needs to enter its children.",
    detail:
      "Think of a sticky note on a folder (`lazy[node]`):\n1. Whenever a range update `[L..R] += val` hits a tree node `node` fully inside `[L..R]`: update `tree[node] += (end - start + 1) * val`, save `lazy[node] += val` on that node, and **RETURN immediately** without descending!\n2. Later, if ANY query or partial update must step into `node`'s children, first `pushDown(node)`: deliver `lazy[node]` to both `left` and `right` children and clear `lazy[node] = 0`.",
    trap: "Remember to multiply `lazyVal * segmentLength` (`end - start + 1`) when updating a Range Sum Segment Tree (unlike Range Min/Max where you just add `+ val`!).",
    complexity: "Range Update & Range Query: O(log N)",
  },
  {
    id: "adv-4",
    level: "Medium",
    company: "Amazon / Adobe",
    pattern: "Fenwick Tree (BIT)",
    q: "How does a Fenwick Tree (Binary Indexed Tree) answer Prefix Sums and Point Updates using only ONE `N + 1` array and `i & -i`?",
    short: "Using **1-based indexing**, `bit[i]` stores the sum of the last `i & -i` (Least Significant Set Bit) elements ending at `i`. Prefix query strips the lowest set bit (`i -= i & -i`), while point update climbs upward adding `i += i & -i`!",
    detail:
      "Trace with `i = 6` (`0110` in binary, `6 & -6 = 2`):\n- `bit[6]` holds sum of `2` items (`arr[5] + arr[6]`).\n- **Prefix Sum up to `6`:** read `bit[6]`, jump `6 - 2 = 4` (`0100`, `4 & -4 = 4`) -> read `bit[4]` (`arr[1..4]`), jump `4 - 4 = 0` -> STOP! Covered `[1..6]` in just 2 steps!\n- Compared to Segment Tree (`4N` memory, complex recursion), BIT uses `1N` memory and an iterative 4-line `while` loop.",
    trap: "Fenwick Trees MUST stay **1-indexed** (`for (i = 1; i <= n; ...)`), because `0 + (0 & -0) == 0` loops forever!",
    complexity: "Update / Prefix Query: O(log N) · Space O(N)",
    code: "// 1-indexed Fenwick Tree:\nwhile (i <= n) { bit[i] += delta; i += i & -i; } // Update\nwhile (i > 0)  { sum += bit[i];    i -= i & -i; } // Prefix Sum",
  },
  {
    id: "adv-5",
    level: "Medium",
    company: "MySQL / Systems Design",
    pattern: "B+ Trees · Storage",
    q: "Why do relational databases (`MySQL InnoDB`, `SQLite`, `PostgreSQL`) use B+ Trees instead of Binary Search Trees (AVL/Red-Black)?",
    short: "Binary trees hold 1 key per node, requiring ~30 separate slow disk/SSD reads to search 1 billion rows. B+ Trees give each node hundreds of sorted keys sized to a 4KB disk page (`~3–4` disk reads for billions of rows!), AND link all leaves horizontally for fast `BETWEEN` range scans!",
    detail:
      "Two killer optimizations in B+ Trees:\n1. **Massive Fanout:** Internal nodes store ONLY routing keys + child block pointers (`NO row data!`), letting ~500 keys pack inside one 4KB page -> a depth-4 B+ Tree indexes `500^3 = 125 million+` records cleanly.\n2. **Linked Leaf Chain (`next`):** All actual row data sits exclusively at leaf pages linked sequentially as a sorted list — so `WHERE age BETWEEN 20 AND 30` reads sequentially along leaves without bouncing back up and down the tree.",
    trap: "Clarify **B-Tree vs B+ Tree**: in plain B-Trees, data records can live inside internal nodes (shrinking fanout and forcing tree backtracking on range scans); B+ Trees push all data to leaves!",
    complexity: "O(log_B N) Disk Page Reads",
  },
  {
    id: "adv-6",
    level: "Hard",
    company: "Google / Meta",
    pattern: "Graphs · SCC & APSP",
    q: "In **Floyd-Warshall** (`O(V^3)`), why MUST the intermediate vertex loop `k` sit as the OUTERMOST loop?",
    short: "`dp[i][j]` means shortest path from `i` to `j` using ONLY intermediate stops from `{0 .. k}`. Updating ALL pairs `(i, j)` for intermediate stop `k` before ever introducing `k + 1` ensures subpaths `[i..k]` and `[k..j]` are finalized when used!",
    detail:
      "If you accidentally place `k` inside `(i, j)`, updating `dp[i][j]` tries using `k = 3` BEFORE `dp[i][3]` and `dp[3][j]` have even been optimized through `k = 1, 2` — giving stale wrong paths!\n**Bonus check:** After Floyd-Warshall finishes, check `dp[i][i] < 0` for any `i`: a negative self-loop distance proves a **Negative-Weight Cycle** exists!",
    trap: "Using `INT_MAX` as `INF` in C overflows negative when computing `dist[i][k] + dist[k][j]`! Define `INF = 100000000` (`1e8`) or guard `if (dist[i][k] < INF && dist[k][j] < INF)`.",
    complexity: "O(V^3) Time · O(V^2) Space",
  },
];

export const TOPIC8_INTERVIEW_QS = [
  {
    id: "mem-1",
    level: "Easy",
    company: "Qualcomm / Intel / TCS",
    pattern: "C Memory · Struct Padding",
    q: "Why does `struct A { char c; double d; int i; }` take `24` bytes on 64-bit systems, while reordering to `{ double d; int i; char c; }` shrinks it to `16` bytes?",
    short: "64-bit CPUs align each member on an address divisible by its own size (8-byte `double` on offset multiple of `8`). Placing small fields (`char`) between large ones inserts wasted padding holes!",
    detail:
      "Compare byte offsets carefully:\n- **`struct A { char c; double d; int i; }`**:\n  - `c` sits at offset `0` (`1B`), followed by **7 wasted padding bytes** so `d` starts at offset `8` (`8B`), then `i` at `16` (`4B`), plus **4 trailing padding bytes** so total size is a multiple of largest member (`8`) -> **`24 bytes`**!\n- **`struct B { double d; int i; char c; }`**:\n  - `d` sits at `0..7` (`8B`), `i` at `8..11` (`4B`), `c` at `12` (`1B`), plus `3` trailing padding bytes -> **`16 bytes`**!\n**Rule of Thumb:** Declare struct fields from **largest size to smallest size**!",
    trap: "Even if the last field is `char` (`1B`), the compiler STILL appends trailing padding up to a multiple of the struct's largest alignment requirement so arrays `B arr[10]` stay aligned!",
    complexity: "O(1) Struct Size Rule",
  },
  {
    id: "mem-2",
    level: "Easy",
    company: "Wipro / Accenture / Cisco",
    pattern: "C Memory · Leaks vs Dangling",
    q: "Explain cleanly the difference between a **Memory Leak** and a **Dangling Pointer**, with a one-line C example of each.",
    short: "A **Memory Leak** happens when heap memory stays allocated yet you lose every pointer to it (can never `free()` it). A **Dangling Pointer** happens when you `free()` heap memory (or return a local stack address) yet a pointer STILL holds that dead address and tries reading it.",
    detail:
      "Spot both mistakes cleanly in C:\n1. **Memory Leak:**\n   `head = head->next;` (without saving old `head` in `temp` to `free(temp)` first!). That orphaned first node stays locked in RAM until the program exits.\n2. **Dangling Pointer (2 common ways):**\n   - Calling `free(p);` and later touching `p->data` without setting `p = NULL;`.\n   - Returning the address of a local stack array/variable from a function (`int x = 5; return &x;`), which vanishes the moment the function returns!",
    trap: "Calling `free(p)` twice (**Double Free**) corrupts the OS heap allocator's freelist metadata and crashes cleanly or worse — silently corrupts future `malloc()` blocks!",
    complexity: "Safety Habit: free(p); p = NULL;",
  },
  {
    id: "mem-3",
    level: "Easy",
    company: "Infosys / Cognizant / Paytm",
    pattern: "C Memory · Double Pointers",
    q: "Why does `void pushHead(Node *head, int val) { head = newNode; }` leave the caller's `head` UNCHANGED in `main()`?",
    short: "C passes EVERY argument strictly **by value** (making a private copy). When you pass `head` (`Node *`), `pushHead` modifies its own local copy of the address; passing `&head` (`Node **headRef`) lets `*headRef = newNode` write directly into `main()`'s pointer variable.",
    detail:
      "Imagine `head` inside `main()` lives on Stack box `#500` holding value `0x10A0` (first node).\n1. Calling `pushHead(head, 5)` copies `0x10A0` into a new parameter box `#600` (`Node *h`). Writing `h = newNode` only repaints box `#600` — box `#500` in `main()` STILL holds `0x10A0`!\n2. Calling `pushHead(&head, 5)` passes box `#500`'s OWN address (`Node **headRef`). Writing `*headRef = newNode` updates box `#500` itself!",
    trap: "Note that modifying `head->data = 99;` inside `void f(Node *head)` DOES persist because both copies point to the exact same heap struct — only **re-aiming `head` itself** requires `Node **` (or returning the new `Node *`).",
    complexity: "Pass-by-Value in C",
  },
  {
    id: "mem-4",
    level: "Medium",
    company: "Cisco / Samsung / Nvidia",
    pattern: "C Memory · Stack vs Heap",
    q: "Why MUST linked list and tree nodes be allocated on the **Heap (`malloc`)** instead of as local variables inside `createNode()`?",
    short: "Local variables inside a function sit on its Call Stack frame, which is **popped and overwritten** the moment the function returns. Heap memory allocated by `malloc()` stays alive safely until you explicitly call `free()`.",
    detail:
      "What happens if you mistakenly write:\n`Node* badCreate(int v) { Node n = {v, NULL}; return &n; }`?\n1. Variable `n` lives temporarily in `badCreate()`'s stack frame.\n2. The instant `badCreate()` executes `return &n`, its stack memory is reclaimed!\n3. The very next `printf()` or function call overwrites those exact stack bytes — turning your node's `data` and `next` pointer into random garbage (`Undefined Behavior` / `SIGSEGV`).",
    trap: "Notice why Linked List reversal (`prev, curr, next`) uses **Stack** pointers (temporary local helpers pointing into the heap) while the actual **Nodes** stay safely in the **Heap**!",
    complexity: "Stack: Auto Lifetime · Heap: Manual Lifetime",
  },
  {
    id: "mem-5",
    level: "Medium",
    company: "Embedded / Oracle",
    pattern: "C Pointers · Generic Code",
    q: "How do C library functions like `qsort()` sort ANY data type (`int`, `double`, `struct Student`), and why can't `void *` be dereferenced directly?",
    short: "`void *` holds a raw memory address without knowing how many bytes the object spans (`1B`, `4B`, or `24B` struct), so you must cast it back to the concrete pointer type inside your comparator (or pass `elemSize` bytes to `memcpy`).",
    detail:
      "Look at `qsort(arr, n, sizeof(int), cmpInt)`:\n- Inside `int cmpInt(const void *a, const void *b)`, `a` and `b` point to elements inside `arr`.\n- **Safe way to compare integers:** Cast to `(const int *)a` and avoid `(x - y)` subtraction overflow on extreme values (`INT_MAX - INT_MIN` overflows!) by writing **`(va > vb) - (va < vb)`**!",
    trap: "Never write `return *(int *)a - *(int *)b;` in `qsort` when numbers can include `-2000000000` and `+2000000000` — signed subtraction overflows and flips comparison sign!",
    complexity: "O(N log N) Generic qsort",
    code: "int cmpSafe(const void *a, const void *b) {\n    int va = *(const int *)a, vb = *(const int *)b;\n    return (va > vb) - (va < vb); // Zero overflow risk!\n}",
  },
];

export const ALL_INTERVIEW_QS_FULL = [
  ...ALL_INTERVIEW_QS,
  ...TOPIC5_INTERVIEW_QS,
  ...TOPIC6_INTERVIEW_QS,
  ...TOPIC7_INTERVIEW_QS,
  ...TOPIC8_INTERVIEW_QS,
];
