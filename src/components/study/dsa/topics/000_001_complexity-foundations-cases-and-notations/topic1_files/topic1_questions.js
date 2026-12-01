const questions = [
  {
    id: 1,
    question: "How is Best-Case Time Complexity defined for an algorithm on inputs of size N?",
    options: [
      "The minimum number of operations taken over ALL valid inputs of size N (e.g., target at index 0 in Linear Search = O(1))",
      "The maximum time any input can take",
      "Always O(1) for every sorting algorithm",
      "The same thing as Big-Omega notation"
    ],
    answer: "The minimum number of operations taken over ALL valid inputs of size N (e.g., target at index 0 in Linear Search = O(1))",
    explanation: "Best Case examines the most favorable input of size N, such as an already-sorted array for Insertion Sort (O(N)) or target at arr[0] for Linear Search (O(1))."
  },
  {
    id: 2,
    question: "What distinguishes Average-Case Complexity from Amortized Complexity?",
    options: [
      "Average Case relies on probability assumptions over inputs, whereas Amortized Analysis guarantees the average cost per operation over ANY worst-case sequence of operations (zero probability needed)",
      "Amortized Complexity is always slower than Worst Case",
      "Average Case only applies to Dynamic Arrays",
      "They are two names for identical concepts"
    ],
    answer: "Average Case relies on probability assumptions over inputs, whereas Amortized Analysis guarantees the average cost per operation over ANY worst-case sequence of operations (zero probability needed)",
    explanation: "No adversary can defeat an O(1) amortized push on a doubling dynamic array because copies occur at exponentially spaced intervals (1, 2, 4, 8...)."
  },
  {
    id: 3,
    question: "What are the Best, Average, and Worst-case Time Complexities of Insertion Sort?",
    options: [
      "Best: O(N) (already sorted), Average: O(N^2), Worst: O(N^2) (reverse sorted)",
      "Best: O(1), Average: O(N), Worst: O(N^2)",
      "Best: O(N log N), Average: O(N log N), Worst: O(N^2)",
      "Best: O(N^2), Average: O(N^2), Worst: O(N^2)"
    ],
    answer: "Best: O(N) (already sorted), Average: O(N^2), Worst: O(N^2) (reverse sorted)",
    explanation: "When the array is nearly sorted, the inner `while` loop terminates after 1 comparison per element, giving O(N) — which is why hybrid sorts like TimSort use Insertion Sort on small/sorted runs."
  },
  {
    id: 4,
    question: "What are the Best, Average, and Worst-case Time Complexities of Selection Sort?",
    options: [
      "O(N^2) in ALL three cases (Best, Average, and Worst)",
      "Best: O(N), Worst: O(N^2)",
      "Best: O(N log N), Worst: O(N^2)",
      "Best: O(1), Worst: O(N)"
    ],
    answer: "O(N^2) in ALL three cases (Best, Average, and Worst)",
    explanation: "Selection Sort has no early-exit condition: even on a sorted array, its inner loop scans all remaining elements to verify the minimum, executing N(N-1)/2 comparisons unconditionally."
  },
  {
    id: 5,
    question: "Why does engineering usually optimize Worst-Case (or Amortized/Expected) rather than Best-Case Complexity?",
    options: [
      "Worst Case gives a rock-solid upper SLA against adversarial or degenerate inputs (like DoS hash collisions), whereas Best Case rarely holds on real inputs",
      "Worst Case is always easier to calculate",
      "Best Case is illegal in C",
      "CPUs skip loops during Best Case"
    ],
    answer: "Worst Case gives a rock-solid upper SLA against adversarial or degenerate inputs (like DoS hash collisions), whereas Best Case rarely holds on real inputs",
    explanation: "Real latency budgets and competitive judges test worst-case corner inputs (`N = 10^5` reverse sorted, all keys equal, etc.)."
  },
  {
    id: 6,
    question: "If a Linear Search is equally likely to search for any of N present elements, what is its exact Average-Case number of comparisons?",
    options: [
      "(N + 1) / 2 comparisons -> Theta(N)",
      "log2(N) comparisons",
      "1 comparison",
      "N^2 / 2 comparisons"
    ],
    answer: "(N + 1) / 2 comparisons -> Theta(N)",
    explanation: "Expected comparisons = (1 + 2 + ... + N) / N = (N(N+1)/2) / N = (N + 1) / 2. Dropping constants gives Theta(N)."
  },
  {
    id: 7,
    question: "Why does Binary Search have Best Case O(1) yet Worst Case and Average Case O(log N)?",
    options: [
      "Best case hits at the very first `mid = (low + high) / 2` probe (1 comparison), while average and worst probes eliminate halves down to depth ~log2(N)",
      "Binary Search sorts the array on its worst case",
      "Average case scans linearly",
      "Worst case inspects all N elements"
    ],
    answer: "Best case hits at the very first `mid = (low + high) / 2` probe (1 comparison), while average and worst probes eliminate halves down to depth ~log2(N)",
    explanation: "Half of all keys sit at the deepest level of the binary decision tree, so even average search depth is ~ (log2 N - 1) = Theta(log N)."
  },
  {
    id: 8,
    question: "In Naive Quick Sort (always picking the last element as pivot), when do Best Case O(N log N) and Worst Case O(N^2) occur?",
    options: [
      "Best occurs when pivots halve subarrays evenly; Worst occurs when input is ALREADY sorted or reverse-sorted (1 + (N-1) split every step)",
      "Worst occurs on random arrays; Best occurs on already-sorted arrays",
      "Best is O(N) on equal arrays; Worst is O(N log N)",
      "Quick Sort is O(N log N) in all cases"
    ],
    answer: "Best occurs when pivots halve subarrays evenly; Worst occurs when input is ALREADY sorted or reverse-sorted (1 + (N-1) split every step)",
    explanation: "Picking an extreme min/max element on sorted data creates an O(N)-deep unbalanced recursion tree costing N + (N-1) + ... + 1 = O(N^2)."
  },
  {
    id: 9,
    question: "How does Randomized Quick Sort protect against Worst Case inputs in practice?",
    options: [
      "Choosing a random pivot makes expected time O(N log N) for EVERY input array (adversarial order cannot force consistent bad splits)",
      "It guarantees deterministic O(1) sorting",
      "It turns worst case into O(N)",
      "It copies the array to disk"
    ],
    answer: "Choosing a random pivot makes expected time O(N log N) for EVERY input array (adversarial order cannot force consistent bad splits)",
    explanation: "Even if the input is pre-sorted, random pivots yield balanced splits on expectation — shifting expectation from input order to internal coin flips."
  },
  {
    id: 10,
    question: "If a Dynamic Array doubles capacity (`cap *= 2`) whenever `size == cap`, what is the WORST-CASE time of ONE single `pushBack`, and what is its AMORTIZED time?",
    options: [
      "Single push Worst Case = O(N); Amortized time per push = O(1)",
      "Single push Worst Case = O(1); Amortized = O(N)",
      "Both are O(N)",
      "Both are O(log N)"
    ],
    answer: "Single push Worst Case = O(N); Amortized time per push = O(1)",
    explanation: "One resizing push copies all N elements (O(N) spike), followed by N - 1 fast O(1) pushes before the next resize, averaging <= 3 writes per push."
  },
  {
    id: 11,
    question: "Why does growing a Dynamic Array by a FIXED constant (`cap += 100`) instead of multiplying (`cap *= 2`) fail amortized O(1)?",
    options: [
      "Resizes happen every 100 pushes (N/100 times), costing 100 + 200 + ... + N = Theta(N^2) total copies -> O(N) amortized per push!",
      "Adding 100 overflows 64-bit pointers",
      "`malloc` rejects sizes that aren't multiples of 100",
      "It shrinks time complexity to O(log N)"
    ],
    answer: "Resizes happen every 100 pushes (N/100 times), costing 100 + 200 + ... + N = Theta(N^2) total copies -> O(N) amortized per push!",
    explanation: "Arithmetic capacity growth yields quadratic total copies across N insertions, destroying O(1) amortized append."
  },
  {
    id: 12,
    question: "What are the Best, Average, and Worst-case lookup times of a Hash Table using Chaining?",
    options: [
      "Best: O(1), Average (good hash + bounded load factor): O(1), Worst (all N keys collide in 1 bucket): O(N)",
      "Best: O(1), Average: O(log N), Worst: O(log N)",
      "Best: O(N), Average: O(N), Worst: O(N^2)",
      "O(1) strictly guaranteed even under adversarial collisions without universal/randomized hashing"
    ],
    answer: "Best: O(1), Average (good hash + bounded load factor): O(1), Worst (all N keys collide in 1 bucket): O(N)",
    explanation: "If an attacker feeds N keys hashing to the same slot (hash flooding), the linked list bucket grows to length N."
  },
  {
    id: 13,
    question: "Does a self-balancing AVL Tree have different Best, Average, and Worst search times (for missing keys / general leaves)?",
    options: [
      "Best is O(1) (root match), while BOTH Average and Worst case search are O(log N) because height never exceeds 1.44 log2(N)",
      "Worst case AVL search is O(N)",
      "Best case is O(N)",
      "AVL Average case is O(N^2)"
    ],
    answer: "Best is O(1) (root match), while BOTH Average and Worst case search are O(log N) because height never exceeds 1.44 log2(N)",
    explanation: "Unlike an unbalanced BST (which degrades to O(N) worst case), AVL guarantees O(log N) search even on sorted insertions."
  },
  {
    id: 14,
    question: "In a Queue implemented with TWO Stacks (`inStack` for enqueue, `outStack` for dequeue, pouring `inStack` -> `outStack` only when `outStack` is empty), what is the Amortized cost of `enqueue` and `dequeue`?",
    options: [
      "Amortized O(1) for both! (Each element is pushed to `inStack`, popped/moved once to `outStack`, and popped once — <= 3 stack ops total per item)",
      "Amortized O(N) because pouring takes O(N)",
      "Amortized O(log N)",
      "Amortized O(N^2)"
    ],
    answer: "Amortized O(1) for both! (Each element is pushed to `inStack`, popped/moved once to `outStack`, and popped once — <= 3 stack ops total per item)",
    explanation: "A single `dequeue` worst case is O(N) if `outStack` is empty, yet across N items total stack transitions never exceed 3N -> O(1) amortized."
  },
  {
    id: 15,
    question: "Can Big-O notation be applied to Best-Case Complexity (e.g. 'Best case is O(N)')?",
    options: [
      "YES! Cases (Best/Average/Worst) describe WHICH INPUT scenario you pick, whereas Notations (O, Omega, Theta) describe the mathematical BOUND on that scenario's cost",
      "NO — Big-O may ONLY describe Worst Case and Big-Omega ONLY Best Case",
      "Only in Python, not in C",
      "Only if N > 1000"
    ],
    answer: "YES! Cases (Best/Average/Worst) describe WHICH INPUT scenario you pick, whereas Notations (O, Omega, Theta) describe the mathematical BOUND on that scenario's cost",
    explanation: "Confusing 'Big-O = Worst Case' and 'Big-Omega = Best Case' is one of the top CS misconceptions. Any case can have an O, Omega, or Theta bound!"
  },
  {
    id: 16,
    question: "What are the Best and Worst cases of Bubble Sort WITH an `if (!swapped) break;` early-exit optimization?",
    options: [
      "Best Case: O(N) (1 pass confirms sorted array with 0 swaps); Worst Case: O(N^2)",
      "Best Case: O(1); Worst Case: O(N)",
      "Best Case: O(N^2); Worst Case: O(N^2)",
      "Best Case: O(log N); Worst Case: O(N log N)"
    ],
    answer: "Best Case: O(N) (1 pass confirms sorted array with 0 swaps); Worst Case: O(N^2)",
    explanation: "Without the `swapped` flag, Bubble Sort stays O(N^2) even on a sorted array; adding early exit upgrades Best Case to O(N)."
  },
  {
    id: 17,
    question: "Why does Merge Sort have `Theta(N log N)` across Best, Average, AND Worst cases?",
    options: [
      "It blindly splits at `mid = (l + r)/2` and merges all elements at every level regardless of input ordering",
      "It always scans linearly twice",
      "Its best case is O(1) on sorted input",
      "Merge Sort switches to Selection Sort dynamically"
    ],
    answer: "It blindly splits at `mid = (l + r)/2` and merges all elements at every level regardless of input ordering",
    explanation: "Merge Sort's recursion tree structure T(n) = 2T(n/2) + n depends solely on length N, making its time case-invariant Theta(N log N)."
  },
  {
    id: 18,
    question: "Which sorting algorithm's Best Case is O(N) (without extra passes? wait: standard check!), Average is O(N log N), and Worst Case is O(N log N) when engineered like TimSort?",
    options: [
      "TimSort (realizes naturally sorted runs in O(N) best case via run detection + Insertion Sort, while worst-case merge bounds remain O(N log N))",
      "Selection Sort",
      "Naive Quick Sort",
      "Bogosort"
    ],
    answer: "TimSort (realizes naturally sorted runs in O(N) best case via run detection + Insertion Sort, while worst-case merge bounds remain O(N log N))",
    explanation: "Real-world libraries (Python `sorted()`, Java `Arrays.sort(Object[])`) adapt to already-sorted runs in O(N) while preserving worst-case O(N log N)."
  },
  {
    id: 19,
    question: "In Stack `MultiPop(S, k)` (pops `min(k, size)` items) interleaved with `Push(S, x)`, what is the worst-case cost of ONE `MultiPop`, and what is the Amortized cost per operation over N ops?",
    options: [
      "Single `MultiPop` Worst Case = O(N); Amortized cost per operation = O(1) (an element can only be popped ONCE after being pushed once!)",
      "Amortized cost = O(N)",
      "Single `MultiPop` = O(1); Amortized = O(N)",
      "Amortized = O(log N)"
    ],
    answer: "Single `MultiPop` Worst Case = O(N); Amortized cost per operation = O(1) (an element can only be popped ONCE after being pushed once!)",
    explanation: "Even if MultiPop pops N items in one shot, total pops across the whole sequence cannot exceed total pushes <= N -> <= 2N ops across N calls."
  },
  {
    id: 20,
    question: "What happens if an API calls `pushBack` on an Amortized O(1) dynamic array inside a strict 10-microsecond hard real-time embedded control loop?",
    options: [
      "The occasional O(N) resize latency spike can miss a real-time deadline even though the average/amortized cost is O(1) — hard real-time systems need WORST-CASE O(1) or pre-allocated pools!",
      "Amortized O(1) means EVERY single call finishes in 1 nanosecond",
      "The compiler removes resizes automatically",
      "Latency drops to zero during realloc"
    ],
    answer: "The occasional O(N) resize latency spike can miss a real-time deadline even though the average/amortized cost is O(1) — hard real-time systems need WORST-CASE O(1) or pre-allocated pools!",
    explanation: "Understanding the difference between Worst-Case O(1) (guaranteed per call) vs Amortized O(1) (average over sequence) is vital for real-time/low-latency systems."
  },
  {
    id: 21,
    question: "Suppose incrementing a k-bit Binary Counter (`0000 -> 0001 -> 0010 -> ...`) takes `N` total increments starting from 0. What is the Worst-Case single increment vs Amortized increment cost?",
    options: [
      "Single worst increment flips O(k) = O(log N) bits (e.g., `0111 -> 1000`); Amortized cost across N increments is O(1) (~2 bit flips per increment!)",
      "Amortized cost is O(N)",
      "Amortized cost is O(log N)",
      "Worst single increment is O(N)"
    ],
    answer: "Single worst increment flips O(k) = O(log N) bits (e.g., `0111 -> 1000`); Amortized cost across N increments is O(1) (~2 bit flips per increment!)",
    explanation: "Bit 0 flips every step (N times), bit 1 every 2 steps (N/2), bit 2 every 4 (N/4)... Total flips < 2N, so amortized cost = O(1)!"
  },
  {
    id: 22,
    question: "In Disjoint Set Union (Union-Find) using Union by Rank + Path Compression, what is the Amortized time per Find/Union operation?",
    options: [
      "O(alpha(N)) — Inverse Ackermann (<= 5 in the observable universe, practically O(1))",
      "O(N^2)",
      "O(N log N)",
      "O(N)"
    ],
    answer: "O(alpha(N)) — Inverse Ackermann (<= 5 in the observable universe, practically O(1))",
    explanation: "An individual `find()` on an uncompressed chain can take O(log N), yet flattening paths makes subsequent ops near-instant, yielding O(alpha(N)) amortized."
  },
  {
    id: 23,
    question: "If input size is N and every operation's Worst Case is O(1) (like Linked List `insertAtHead`), what MUST its Amortized Complexity and Average Case be?",
    options: [
      "Also O(1) — Worst Case >= Average Case and Worst Case >= Amortized Cost always!",
      "O(N)",
      "O(log N)",
      "Cannot be determined"
    ],
    answer: "Also O(1) — Worst Case >= Average Case and Worst Case >= Amortized Cost always!",
    explanation: "If NO single input or operation can ever exceed 1 unit of work, then both any sequence average and any input distribution expectation are also bounded by O(1)."
  },
  {
    id: 24,
    question: "Can Average-Case Complexity EVER be strictly worse (larger) than Worst-Case Complexity?",
    options: [
      "No — by mathematical definition, Worst Case is the MAXIMUM over all inputs, so the weighted average can NEVER exceed the maximum!",
      "Yes, when probability weights are negative",
      "Yes, for Quick Sort",
      "Yes, when N is odd"
    ],
    answer: "No — by mathematical definition, Worst Case is the MAXIMUM over all inputs, so the weighted average can NEVER exceed the maximum!",
    explanation: "Best <= Average <= Worst and Best <= Amortized <= Worst ALWAYS hold."
  },
  {
    id: 25,
    question: "In C++, `std::unordered_map` gives O(1) average lookup, whereas `std::map` (Red-Black Tree) gives O(log N) worst-case lookup. When should a security-sensitive server pick `std::map` (or salted hashing)?",
    options: [
      "When untrusted user input could craft hash collisions to trigger `unordered_map`'s O(N) worst-case Hash Flooding attack (O(N^2) overall across N inserts)",
      "Never — `unordered_map` is O(1) in worst case too",
      "Only when keys are integers < 10",
      "Because Red-Black trees use zero memory"
    ],
    answer: "When untrusted user input could craft hash collisions to trigger `unordered_map`'s O(N) worst-case Hash Flooding attack (O(N^2) overall across N inserts)",
    explanation: "Deterministic O(log N) worst case protects against crafted collision inputs when randomized hash seeds aren't used."
  },
  {
    id: 26,
    question: "What is the Worst-Case vs Best-Case Time Complexity of checking whether an integer array of size N contains any duplicate using a nested pair loop `for(i) for(j=i+1)` with early `return true;`?",
    options: [
      "Best Case: O(1) (if `arr[0] == arr[1]`); Worst Case: O(N^2) (all elements distinct)",
      "Best Case: O(N); Worst Case: O(N)",
      "Best Case: O(N^2); Worst Case: O(N^2)",
      "Best Case: O(1); Worst Case: O(N)"
    ],
    answer: "Best Case: O(1) (if `arr[0] == arr[1]`); Worst Case: O(N^2) (all elements distinct)",
    explanation: "An early duplicate at `(0, 1)` finishes on iteration 1, while distinct arrays inspect all `N(N-1)/2` pairs."
  },
  {
    id: 27,
    question: "In Amortized Analysis via the Potential Method, if total real cost is `c_i` and change in stored potential energy is `Phi(D_i) - Phi(D_{i-1})`, what is the amortized cost `c_hat_i`?",
    options: [
      "c_hat_i = c_i + Phi(D_i) - Phi(D_{i-1}), provided Phi(D_n) >= Phi(D_0) for all steps",
      "c_hat_i = c_i * Phi(D_i)",
      "c_hat_i = Phi(D_i) / N",
      "c_hat_i = c_i - 2 * N"
    ],
    answer: "c_hat_i = c_i + Phi(D_i) - Phi(D_{i-1}), provided Phi(D_n) >= Phi(D_0) for all steps",
    explanation: "Summing `c_hat_i` telescopes intermediate potentials, leaving `Sum c_i = (Sum c_hat_i) - (Phi(D_n) - Phi(D_0)) <= Sum c_hat_i` whenever `Phi(D_n) >= Phi(D_0)`."
  },
  {
    id: 28,
    question: "Suppose an algorithm flips a fair coin repeatedly until getting Tails. What is its Average (Expected) iterations vs Theoretical Worst-Case iterations?",
    options: [
      "Expected = 2 flips -> O(1) expected; Theoretical Worst Case = unbounded (could flip Heads arbitrarily many times)",
      "Expected = N; Worst Case = 1",
      "Both are O(log N)",
      "Worst Case = 2 flips"
    ],
    answer: "Expected = 2 flips -> O(1) expected; Theoretical Worst Case = unbounded (could flip Heads arbitrarily many times)",
    explanation: "Las Vegas randomized algorithms always return the right answer, typically in O(1)/O(N log N) expected time, even if rare unlucky coin flips extend tail probability."
  },
  {
    id: 29,
    question: "For an unsorted array where keys are searched with known Zipfian weights (top 1% keys queried 90% of the time), which simple data structure achieves fast Average Case via Move-To-Front?",
    options: [
      "Self-organizing Linked List (Move-To-Front heuristic) or Splay Tree — frequent keys drift near the front/root, improving average search time far below O(N)",
      "Selection Sort",
      "Fixed matrix",
      "Stack only"
    ],
    answer: "Self-organizing Linked List (Move-To-Front heuristic) or Splay Tree — frequent keys drift near the front/root, improving average search time far below O(N)",
    explanation: "Exploiting non-uniform query probability distributions directly improves real-world average-case complexity."
  },
  {
    id: 30,
    question: "Which four-line cheat sheet best summarizes Execution Case Complexities?",
    options: [
      "Best = luckiest valid input; Average = expected over random inputs/coins; Worst = hard ceiling over ANY input; Amortized = worst-case average per op across an entire sequence",
      "Best = Omega, Average = Theta, Worst = O always and nothing else",
      "Amortized = Best Case divided by N",
      "Worst Case only counts when N < 100"
    ],
    answer: "Best = luckiest valid input; Average = expected over random inputs/coins; Worst = hard ceiling over ANY input; Amortized = worst-case average per op across an entire sequence",
    explanation: "Keeping input cases (Best/Avg/Worst), sequence averaging (Amortized), and asymptotic operators (O/Omega/Theta) clearly separated eliminates almost all complexity confusion."
  }
];

export default questions;
