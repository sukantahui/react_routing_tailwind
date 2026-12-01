const questions = [
  {
    id: 1,
    question: "What is the Next Greater Element (NGE) for each item in the array [4, 5, 2, 10, 8]?",
    options: [
      "[5, 10, 10, -1, -1]",
      "[5, 10, 8, -1, -1]",
      "[5, 2, 10, 8, -1]",
      "[10, 10, 10, -1, -1]"
    ],
    answer: "[5, 10, 10, -1, -1]",
    explanation: "4's first greater element to the right is 5; 5's is 10; 2's is 10; 10 and 8 have no greater elements to their right, so both become -1."
  },
  {
    id: 2,
    question: "When scanning left-to-right to solve Next Greater Element, what invariant does the monotonic stack maintain from bottom to top?",
    options: [
      "Monotonic decreasing (non-increasing) values",
      "Strictly increasing values",
      "Values sorted by absolute magnitude",
      "Values alternating between odd and even"
    ],
    answer: "Monotonic decreasing (non-increasing) values",
    explanation: "Whenever a larger element arrives, it pops all smaller elements from the top. Thus the remaining elements on the stack stay in decreasing (non-increasing) order from bottom to top."
  },
  {
    id: 3,
    question: "Why is the monotonic stack solution for Next Greater Element O(n) despite having a while-loop inside a for-loop?",
    options: [
      "Each array index is pushed once and popped at most once, giving at most 2n stack operations",
      "The while-loop runs at most log(n) times per element",
      "The compiler automatically parallelizes the inner loop",
      "The stack size never exceeds 2 elements"
    ],
    answer: "Each array index is pushed once and popped at most once, giving at most 2n stack operations",
    explanation: "By amortized analysis, every index enters the stack once and leaves at most once. Even if one iteration pops multiple items, those popped items can never be popped again."
  },
  {
    id: 4,
    question: "What is the worst-case time complexity of the naive nested-loop brute force approach for Next Greater Element?",
    options: [
      "O(n^2)",
      "O(n log n)",
      "O(n)",
      "O(2^n)"
    ],
    answer: "O(n^2)",
    explanation: "On a strictly decreasing array like [5, 4, 3, 2, 1], each element scans all remaining elements to its right, resulting in n(n-1)/2 comparisons."
  },
  {
    id: 5,
    question: "Why do we normally push array indices instead of array values onto the monotonic stack?",
    options: [
      "So we can write the answer directly into nge[popped_index] and handle duplicate values safely",
      "Because C stacks cannot store negative numbers",
      "Because indices take fewer CPU registers than integers",
      "Because values cannot be compared inside a while-loop"
    ],
    answer: "So we can write the answer directly into nge[popped_index] and handle duplicate values safely",
    explanation: "Storing indices identifies the exact position to fill in the output array, disambiguates duplicate values, and also supports distance calculations like (i - popped_index)."
  },
  {
    id: 6,
    question: "What is the exact pop condition inside the left-to-right NGE loop when looking for a STRICTLY greater element?",
    options: [
      "top >= 0 && arr[stack[top]] < arr[i]",
      "top >= 0 && arr[stack[top]] <= arr[i]",
      "top >= 0 && arr[stack[top]] > arr[i]",
      "arr[stack[top]] < arr[i] && top >= 0"
    ],
    answer: "top >= 0 && arr[stack[top]] < arr[i]",
    explanation: "We must check top >= 0 first to avoid out-of-bounds access, and use strict '<' so equal values do not falsely count as 'strictly greater'."
  },
  {
    id: 7,
    question: "What happens if you accidentally write `arr[stack[top]] < arr[i] && top >= 0` in C?",
    options: [
      "When top is -1, C evaluates arr[stack[-1]] first, causing undefined behavior or a crash",
      "C automatically swaps the two conditions during optimization",
      "The loop simply skips the first element safely",
      "It reverses the output array"
    ],
    answer: "When top is -1, C evaluates arr[stack[-1]] first, causing undefined behavior or a crash",
    explanation: "Logical AND (&&) evaluates left-to-right. Guarding `top >= 0` first ensures `stack[top]` is only read when the stack is non-empty."
  },
  {
    id: 8,
    question: "For the input [5, 5, 10], what should the Next Greater Element output be?",
    options: [
      "[10, 10, -1]",
      "[5, 10, -1]",
      "[-1, 10, -1]",
      "[10, -1, -1]"
    ],
    answer: "[10, 10, -1]",
    explanation: "The first 5 is NOT strictly smaller than the second 5, so both 5s wait on the stack until 10 arrives and pops both of them."
  },
  {
    id: 9,
    question: "If you used `<=` instead of `<` in the pop condition for [5, 5, 10], what buggy output would you get?",
    options: [
      "[5, 10, -1]",
      "[10, 10, -1]",
      "[-1, -1, -1]",
      "[10, 5, -1]"
    ],
    answer: "[5, 10, -1]",
    explanation: "Using `<=` causes the second 5 to pop the first 5 and record 5 as its Next Greater Element, which is incorrect because 5 is not strictly greater than 5."
  },
  {
    id: 10,
    question: "What does it mean if an index remains on the stack after the main for-loop finishes?",
    options: [
      "No element to its right is strictly greater than it, so its NGE is -1",
      "It is smaller than every element in the array",
      "It was a duplicate element that got skipped",
      "Its NGE is the first element of the array"
    ],
    answer: "No element to its right is strictly greater than it, so its NGE is -1",
    explanation: "Only elements that never encountered a larger element to their right survive on the stack until the end; their NGE must be set to -1."
  },
  {
    id: 11,
    question: "During the trace of [4, 5, 2, 10, 8], which elements are on the stack right after processing index 2 (value 2)?",
    options: [
      "[5, 2] (indices 1 and 2)",
      "[4, 5, 2] (indices 0, 1, 2)",
      "[2] (index 2 only)",
      "[5] (index 1 only)"
    ],
    answer: "[5, 2] (indices 1 and 2)",
    explanation: "5 already popped 4 earlier. Then 2 is smaller than 5, so 2 does not pop 5 and sits on top of 5: stack holds indices 1 (val 5) and 2 (val 2)."
  },
  {
    id: 12,
    question: "In [4, 5, 2, 10, 8], how many elements get popped when index 3 (value 10) is processed?",
    options: [
      "2 elements (values 2 and 5)",
      "1 element (value 2 only)",
      "3 elements (values 4, 5, and 2)",
      "0 elements"
    ],
    answer: "2 elements (values 2 and 5)",
    explanation: "When 10 arrives, the stack holds [5, 2]. First 2 (< 10) pops with NGE=10, then 5 (< 10) pops with NGE=10. Value 4 was already popped when 5 arrived."
  },
  {
    id: 13,
    question: "Which input array causes the monotonic decreasing stack to reach its maximum possible size of n?",
    options: [
      "[9, 7, 5, 3, 1] (strictly decreasing)",
      "[1, 3, 5, 7, 9] (strictly increasing)",
      "[1, 9, 1, 9, 1] (alternating)",
      "[4, 5, 2, 10, 8]"
    ],
    answer: "[9, 7, 5, 3, 1] (strictly decreasing)",
    explanation: "In a strictly decreasing array, no incoming element is ever greater than the stack top, so nothing pops during the main loop and all n indices accumulate on the stack."
  },
  {
    id: 14,
    question: "For the strictly increasing array [1, 3, 5, 7, 9], what is the maximum number of indices simultaneously on the stack at any point?",
    options: [
      "1",
      "2",
      "5",
      "0"
    ],
    answer: "1",
    explanation: "Each new element immediately pops the previous single element on the stack before pushing itself, so the stack never holds more than 1 index at a time."
  },
  {
    id: 15,
    question: "What is the auxiliary space complexity of the monotonic stack NGE algorithm in the worst case?",
    options: [
      "O(n)",
      "O(1)",
      "O(log n)",
      "O(n^2)"
    ],
    answer: "O(n)",
    explanation: "If the input array is decreasing, all n indices sit on the stack simultaneously, requiring O(n) extra memory."
  },
  {
    id: 16,
    question: "For [13, 7, 6, 12], what is the Next Greater Element array?",
    options: [
      "[-1, 12, 12, -1]",
      "[-1, -1, 12, -1]",
      "[12, 12, 12, -1]",
      "[-1, 6, 12, -1]"
    ],
    answer: "[-1, 12, 12, -1]",
    explanation: "13 waits on the stack and never sees anything larger (-1). Both 7 and 6 wait until 12 arrives, which pops 6 and 7 and sets both their NGEs to 12. 12 finishes with -1."
  },
  {
    id: 17,
    question: "How would you modify the monotonic stack pattern to find the Next SMALLER Element (first element to the right that is strictly smaller)?",
    options: [
      "Maintain a monotonic INCREASING stack by popping while arr[stack[top]] > arr[i]",
      "Reverse the input array and take negative square roots",
      "Change stack[top--] to stack[++top]",
      "Sort the array before pushing onto the stack"
    ],
    answer: "Maintain a monotonic INCREASING stack by popping while arr[stack[top]] > arr[i]",
    explanation: "Flipping `<` to `>` pops elements strictly larger than arr[i], meaning arr[i] is their Next Smaller Element and the remaining stack stays monotonic increasing."
  },
  {
    id: 18,
    question: "In the Daily Temperatures problem (find how many days until a warmer day), what value do you store in ans[popped_idx] when arr[i] pops popped_idx?",
    options: [
      "i - popped_idx",
      "arr[i]",
      "arr[i] - arr[popped_idx]",
      "popped_idx + 1"
    ],
    answer: "i - popped_idx",
    explanation: "Because we push indices onto the monotonic decreasing stack, the waiting distance in days is simply current index i minus popped_idx."
  },
  {
    id: 19,
    question: "What happens if you allocate `stack` and `nge` with `malloc` in C and forget `free(stack)` inside `find_next_greater_elements`?",
    options: [
      "The helper stack memory is leaked on every function call",
      "The C compiler refuses to compile with any flags",
      "The returned nge array becomes corrupted automatically",
      "The OS frees stack inside the for-loop"
    ],
    answer: "The helper stack memory is leaked on every function call",
    explanation: "Once `find_next_greater_elements` returns, the local pointer `stack` goes out of scope. If it wasn't freed before returning, that heap block is leaked."
  },
  {
    id: 20,
    question: "If you trace [4, 5, 2, 10, 8] using the index-based monotonic stack, what are the exact push and pop counts across the entire run (including cleanup)?",
    options: [
      "5 pushes and 5 pops (10 total operations)",
      "5 pushes and 3 pops (8 total operations)",
      "10 pushes and 5 pops (15 total operations)",
      "25 comparisons total"
    ],
    answer: "5 pushes and 5 pops (10 total operations)",
    explanation: "All 5 indices are pushed once (5 pushes). Three indices (0, 2, 1) pop during the loop and two leftover indices (4, 3) pop during cleanup, totaling 5 pops."
  },
  {
    id: 21,
    question: "Which variation finds Next Greater Element in a CIRCULAR array (wrapping around from index n-1 back to 0)?",
    options: [
      "Iterate i from 0 to 2*n - 1 using index (i % n), and only push indices during the first pass (i < n)",
      "Run the normal loop once and copy nge[0] into nge[n-1]",
      "Sort the array and binary search every element",
      "Use a queue instead of a stack"
    ],
    answer: "Iterate i from 0 to 2*n - 1 using index (i % n), and only push indices during the first pass (i < n)",
    explanation: "Simulating two passes with `i % n` lets elements near the end wrap around to resolve against earlier elements in O(2n) = O(n) time."
  },
  {
    id: 22,
    question: "Can Next Greater Element also be solved by scanning RIGHT-TO-LEFT with a monotonic decreasing stack?",
    options: [
      "Yes: pop while top <= arr[i], peek top for nge[i] (or -1 if empty), then push arr[i]",
      "No, monotonic stacks only work from left to right",
      "Yes, but right-to-left scanning degrades to O(n^2)",
      "Only if the array contains no negative numbers"
    ],
    answer: "Yes: pop while top <= arr[i], peek top for nge[i] (or -1 if empty), then push arr[i]",
    explanation: "Scanning right-to-left keeps potential future candidates to the right on the stack. Popping values <= arr[i] leaves the closest strictly greater element right on top."
  },
  {
    id: 23,
    question: "In the Stock Span problem (number of consecutive days before today with price <= today's price), which monotonic stack pattern applies?",
    options: [
      "Previous Greater Element using a monotonic decreasing stack of indices",
      "Next Smaller Element using a monotonic increasing stack",
      "Sorting prices daily with Insertion Sort",
      "Maintaining a FIFO queue of all historical prices"
    ],
    answer: "Previous Greater Element using a monotonic decreasing stack of indices",
    explanation: "We pop all earlier days with price <= today's price so the stack top becomes the nearest Previous Greater day, giving span = i - stack[top] (or i + 1 if empty)."
  },
  {
    id: 24,
    question: "What should `find_next_greater_elements` return for a single-element array `[42]`?",
    options: [
      "[-1]",
      "[42]",
      "[0]",
      "NULL"
    ],
    answer: "[-1]",
    explanation: "Index 0 is pushed onto the stack during the loop and never finds a greater element to its right, so cleanup sets nge[0] = -1."
  },
  {
    id: 25,
    question: "Why does the brute-force inner scan do wasted work that the monotonic stack avoids?",
    options: [
      "Brute force repeatedly walks over smaller valleys that were already proven too small to be anyone's NGE",
      "Brute force allocates too much heap memory on the stack",
      "Brute force skips negative integers",
      "Brute force requires sorting the array first"
    ],
    answer: "Brute force repeatedly walks over smaller valleys that were already proven too small to be anyone's NGE",
    explanation: "Once a larger element arrives and pops smaller elements, those smaller 'valley' elements are retired permanently, so future elements never re-scan them."
  }
];

export default questions;
