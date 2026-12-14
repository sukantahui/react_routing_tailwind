const questions = [
  {
    id: 1,
    question: "A function adds two integers `int sum = a + b;` and prints the result without any loops or recursion. What is its Time Complexity?",
    options: ["O(1)", "O(n)", "O(log n)", "O(2)"],
    answer: "O(1)",
    explanation: "Fixed statements independent of input size n always execute in constant steps, simplified as O(1) — never write O(2) or O(3)."
  },
  {
    id: 2,
    question: "What is the time complexity of `for (int i = 0; i < n; i += 4) sum += arr[i];`?",
    options: ["O(n)", "O(n/4)", "O(log n)", "O(1)"],
    answer: "O(n)",
    explanation: "The loop runs n/4 times. Dropping constant divisor 1/4 leaves O(n) — still linear growth!"
  },
  {
    id: 3,
    question: "Two separate loops run one after the other over the SAME array of size n (`for i=0..n` then `for j=0..n`). What is the simplified Big-O?",
    options: ["O(n)", "O(2n)", "O(n^2)", "O(n log n)"],
    answer: "O(n)",
    explanation: "Sequential loops ADD: n + n = 2n steps. Drop constant factor 2 -> O(n)."
  },
  {
    id: 4,
    question: "A loop multiplies its counter by 2 every pass: `for (int i = 1; i < n; i *= 2)`. Roughly how many times does it run for n = 1,024?",
    options: ["10 times -> O(log n)", "512 times -> O(n)", "32 times -> O(sqrt(n))", "1,024 times -> O(n)"],
    answer: "10 times -> O(log n)",
    explanation: "Because 2^10 = 1,024, multiplying or dividing the counter by 2 always gives O(log n) iterations!"
  },
  {
    id: 5,
    question: "What is the Time Complexity of checking primes using `for (int i = 2; i * i <= n; i++)`?",
    options: ["O(sqrt(n))", "O(n)", "O(log n)", "O(n^2)"],
    answer: "O(sqrt(n))",
    explanation: "The loop stops as soon as i^2 > n, which means i runs up to square root of n -> O(sqrt(n))."
  },
  {
    id: 6,
    question: "An outer loop runs n times (`i = 0..n-1`) and an inner loop runs `j = 0..i` (triangle loop). What is the total work?",
    options: ["O(n^2)", "O(n)", "O(n log n)", "O(n/2)"],
    answer: "O(n^2)",
    explanation: "1 + 2 + ... + n = n(n+1)/2 ≈ 0.5 n^2. Dropping 0.5 leaves O(n^2) — like Bubble or Selection Sort!"
  },
  {
    id: 7,
    question: "Your formula after counting every line is `T(n) = 4n^2 + 120n + 900`. How do you simplify it in Big-O?",
    options: ["O(n^2)", "O(4n^2)", "O(n^2 + n)", "O(n^3)"],
    answer: "O(n^2)",
    explanation: "Step 3 rule: keep ONLY the fastest-growing dominant term (n^2) and drop its constant coefficient (4) and lower terms (120n + 900)."
  },
  {
    id: 8,
    question: "An `if (flag)` block takes O(n) while its `else` block takes O(n^2). What is the overall Worst-Case Time Complexity?",
    options: ["O(n^2)", "O(n + n^2) -> O(n^3)", "O(n)", "O(n log n)"],
    answer: "O(n^2)",
    explanation: "In an if-else, only ONE branch runs. Take the maximum (slower) branch: max(n, n^2) = O(n^2)."
  },
  {
    id: 9,
    question: "Loop #1 scans `A[n]` and Loop #2 scans a different array `B[m]`. What is the correct Time Complexity?",
    options: ["O(n + m)", "O(n * m)", "O(n)", "O(2n)"],
    answer: "O(n + m)",
    explanation: "n and m are separate independent sizes, so you cannot drop m. Because the loops run sequentially, ADD them: O(n + m)."
  },
  {
    id: 10,
    question: "Why is Two-Pointer / Sliding Window (`for (r=0..n)` with inner `while (sum > K) l++`) O(n) instead of O(n^2)?",
    options: [
      "Because pointer `l` never resets to 0; it steps forward at most n times across the entire run",
      "Because `while` loops count as O(1)",
      "Because C compilers automatically skip `while` loops",
      "Actually it IS O(n^2)"
    ],
    answer: "Because pointer `l` never resets to 0; it steps forward at most n times across the entire run",
    explanation: "r moves n times and l moves at most n times total -> maximum 2n steps combined = O(n)!"
  },
  {
    id: 11,
    question: "Recursive Binary Search cuts the array size in half (`n -> n/2`) on each recursive call without any loop inside. What is its Time Complexity?",
    options: ["O(log n)", "O(n)", "O(n log n)", "O(2^n)"],
    answer: "O(log n)",
    explanation: "Only one half is searched each call -> log2(n) recursive boxes × O(1) work per box = O(log n)."
  },
  {
    id: 12,
    question: "Why is Merge Sort `O(n log n)`?",
    options: [
      "It splits the array into log2(n) levels, and merges all n items at every level",
      "It uses three nested for-loops",
      "It only sorts half the array",
      "It spawns 2^n recursive branches of size n-1"
    ],
    answer: "It splits the array into log2(n) levels, and merges all n items at every level",
    explanation: "Number of levels = log2(n), work across each level = n -> n × log2(n) = O(n log n)."
  },
  {
    id: 13,
    question: "Tower of Hanoi makes TWO recursive calls of size `n - 1` (`hanoi(n-1)` twice). How many total moves does `n = 5` disks require?",
    options: ["2^5 - 1 = 31 moves -> O(2^n)", "5 * 2 = 10 moves -> O(n)", "25 moves -> O(n^2)", "5! = 120 moves -> O(n!)"],
    answer: "2^5 - 1 = 31 moves -> O(2^n)",
    explanation: "Each level doubles the recursive call count, producing 2^n - 1 total moves -> O(2^n)."
  },
  {
    id: 14,
    question: "What is the Best Case vs Worst Case of Linear Search on an unsorted array of size n?",
    options: [
      "Best Case O(1) (target at index 0), Worst Case O(n) (absent or at last index)",
      "Best Case O(n), Worst Case O(n^2)",
      "Best Case O(log n), Worst Case O(n)",
      "Both Best and Worst are O(1)"
    ],
    answer: "Best Case O(1) (target at index 0), Worst Case O(n) (absent or at last index)",
    explanation: "Finding the key at `arr[0]` finishes immediately in 1 comparison; missing keys force checking all n slots."
  },
  {
    id: 15,
    question: "Suppose an algorithm takes `O(n log n)` vs `O(n^2)` on `n = 100,000`. Which one finishes comfortably within 1 second?",
    options: [
      "O(n log n) (~1.7 million ops, < 0.05 sec) passes, while O(n^2) (10 billion ops) hits Time Limit Exceeded!",
      "Only O(n^2) passes within 1 second",
      "Both finish at the exact same speed",
      "Neither can handle 100,000 elements"
    ],
    answer: "O(n log n) (~1.7 million ops, < 0.05 sec) passes, while O(n^2) (10 billion ops) hits Time Limit Exceeded!",
    explanation: "At ~10^8 C operations per second, 10^10 operations take ~100 seconds whereas 1.7 × 10^6 finishes in ~17 milliseconds!"
  }
];

export default questions;
