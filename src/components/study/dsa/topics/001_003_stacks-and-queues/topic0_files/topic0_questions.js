const questions = [
  {
    id: 1,
    question: "Which ordering principle defines the Stack Abstract Data Type (ADT)?",
    options: [
      "LIFO — Last-In, First-Out",
      "FIFO — First-In, First-Out",
      "Random Access by arbitrary index",
      "Sorted priority order by key value"
    ],
    answer: "LIFO — Last-In, First-Out",
    explanation: "A Stack allows insertion (Push) and removal (Pop) at only one end called the top, so the most recently pushed item is always the first one popped."
  },
  {
    id: 2,
    question: "In a standard C fixed-array stack implementation, what initial value is assigned to `top` to represent an empty stack?",
    options: [
      "-1",
      "0",
      "1",
      "MAX_CAP"
    ],
    answer: "-1",
    explanation: "Because C arrays are 0-indexed, `top = 0` means one element exists at `data[0]`. Setting `top = -1` unambiguously indicates zero elements."
  },
  {
    id: 3,
    question: "For a fixed-capacity array stack of size `MAX_CAP` where `top` starts at `-1`, what condition detects Stack Overflow before a Push?",
    options: [
      "top == MAX_CAP - 1",
      "top == MAX_CAP",
      "top == -1",
      "top == 0"
    ],
    answer: "top == MAX_CAP - 1",
    explanation: "Valid array indices run from `0` to `MAX_CAP - 1`. Once `top` reaches `MAX_CAP - 1`, every slot is occupied and pushing again would write out of bounds."
  },
  {
    id: 4,
    question: "When `top` starts at `-1`, why must Push use pre-increment `data[++top] = x;` instead of post-increment `data[top++] = x;`?",
    options: [
      "Post-increment writes to `data[-1]` on the first push, causing out-of-bounds memory corruption",
      "Pre-increment is faster in assembly than post-increment",
      "Post-increment skips index 0 and starts at index 1",
      "Pre-increment automatically doubles the array capacity"
    ],
    answer: "Post-increment writes to `data[-1]` on the first push, causing out-of-bounds memory corruption",
    explanation: "When `top` is `-1`, `data[top++]` evaluates `data[-1]` before incrementing `top` to `0`. `data[++top]` increments `top` to `0` first, then writes `data[0]`."
  },
  {
    id: 5,
    question: "Which statement correctly pops and returns the top element of an array stack (after verifying `!isEmpty`)?",
    options: [
      "return data[top--];",
      "return data[--top];",
      "return data[++top];",
      "return data[top + 1];"
    ],
    answer: "return data[top--];",
    explanation: "`top` holds the index of the current topmost element, so `data[top--]` reads `data[top]` first and then decrements `top` to point one slot lower."
  },
  {
    id: 6,
    question: "What happens in memory inside `int data[MAX_CAP]` right after `popArray` executes `top--`?",
    options: [
      "The integer remains in the array slot physically, but `top` moves down so the slot is logically inactive",
      "C automatically zeros out `data[top + 1]`",
      "The array shrinks by 4 bytes on the heap",
      "The operating system immediately frees that array index"
    ],
    answer: "The integer remains in the array slot physically, but `top` moves down so the slot is logically inactive",
    explanation: "Decrementing `top` is a logical deletion in O(1) time. The old value stays in the array slot until a future Push overwrites it."
  },
  {
    id: 7,
    question: "If a fixed array stack currently has `top == 3` (using the `top = -1` convention), how many elements are inside the stack?",
    options: [
      "4 elements (at indices 0, 1, 2, 3)",
      "3 elements (at indices 1, 2, 3)",
      "5 elements (at indices 0, 1, 2, 3, 4)",
      "2 elements"
    ],
    answer: "4 elements (at indices 0, 1, 2, 3)",
    explanation: "With `top` initialized at `-1`, the current number of stored items is always `top + 1`. So `3 + 1 = 4` elements."
  },
  {
    id: 8,
    question: "What error condition occurs if you call `Pop()` or `Peek()` when `top == -1` (or `head == NULL`)?",
    options: [
      "Stack Underflow",
      "Stack Overflow",
      "Segmentation alignment fault by design",
      "Heap fragmentation"
    ],
    answer: "Stack Underflow",
    explanation: "Attempting to inspect or remove an item from an empty stack is called Stack Underflow and must be guarded before accessing `data[top]` or `head->data`."
  },
  {
    id: 9,
    question: "What does the `Peek()` (or `Top()`) operation do to the stack state?",
    options: [
      "Returns the topmost element without modifying `top` or removing any node",
      "Removes the topmost element and decrements `top`",
      "Returns the bottommost element of the stack",
      "Clears the entire stack after reading the top value"
    ],
    answer: "Returns the topmost element without modifying `top` or removing any node",
    explanation: "`Peek()` is a read-only inspection of the top element: `data[top]` for arrays or `head->data` for linked lists, leaving the stack unchanged."
  },
  {
    id: 10,
    question: "When implementing a Stack using a Singly Linked List, which end MUST serve as the Stack's TOP to guarantee O(1) Push and O(1) Pop?",
    options: [
      "The `head` (front) of the linked list",
      "The `tail` (end) of the linked list",
      "The middle node of the linked list",
      "Either end gives O(1) Pop without extra pointers"
    ],
    answer: "The `head` (front) of the linked list",
    explanation: "Inserting and deleting at `head` only updates `head` and `newNode->next` in O(1). Deleting at the tail of a singly linked list requires an O(N) walk to find the predecessor."
  },
  {
    id: 11,
    question: "In a Linked List Stack, what are the exact two pointer steps to Push `newNode` onto `head`?",
    options: [
      "`newNode->next = head;` followed by `head = newNode;`",
      "`head = newNode;` followed by `newNode->next = head;`",
      "`head->next = newNode;` followed by `head = NULL;`",
      "`newNode->next = NULL;` followed by `head->next = newNode;`"
    ],
    answer: "`newNode->next = head;` followed by `head = newNode;`",
    explanation: "You must link `newNode->next` to the existing top (`head`) BEFORE moving `head` to `newNode`; otherwise the rest of the stack is lost and `newNode` points to itself."
  },
  {
    id: 12,
    question: "What happens if `popLinked()` updates `head = head->next;` without saving `temp = head` and calling `free(temp)`?",
    options: [
      "Every popped node becomes an unreachable memory leak on the heap",
      "The compiler automatically frees the old head node",
      "The stack converts into an array stack",
      "The next `pushLinked()` reuses the exact same `StackNode` address"
    ],
    answer: "Every popped node becomes an unreachable memory leak on the heap",
    explanation: "Once `head` moves forward, no pointer references the old top node, so failing to call `free(temp)` permanently leaks that heap allocation."
  },
  {
    id: 13,
    question: "Can a Linked List Stack ever experience an Overflow condition in C?",
    options: [
      "Yes, theoretically, when `malloc()` returns `NULL` because system heap memory is exhausted",
      "No, `malloc()` always succeeds infinitely",
      "Yes, whenever the stack reaches 100 nodes",
      "Yes, whenever `head == NULL`"
    ],
    answer: "Yes, theoretically, when `malloc()` returns `NULL` because system heap memory is exhausted",
    explanation: "Unlike a fixed array, a linked list stack has no predetermined `MAX_CAP`, but checking `if (newNode == NULL)` after `malloc()` guards against real heap exhaustion."
  },
  {
    id: 14,
    question: "What is the worst-case time complexity of Push, Pop, and Peek in BOTH a fixed array stack and a head-based linked list stack?",
    options: [
      "O(1) for all three operations in both implementations",
      "O(N) for Push in linked list, O(1) in array",
      "O(1) for Push, O(N) for Pop in linked list",
      "O(log N) for Peek in both implementations"
    ],
    answer: "O(1) for all three operations in both implementations",
    explanation: "Every stack operation touches only the single top index (`data[top]`) or the `head` pointer, taking constant O(1) time."
  },
  {
    id: 15,
    question: "Suppose we push 10, 20, 30, then pop once, then push 40, then pop twice. What sequence of values is popped?",
    options: [
      "30, 40, 20",
      "10, 20, 40",
      "30, 20, 40",
      "40, 30, 20"
    ],
    answer: "30, 40, 20",
    explanation: "Trace: Push 10,20,30 -> [10,20,30]. Pop -> 30 ([10,20]). Push 40 -> [10,20,40]. Pop -> 40 ([10,20]). Pop -> 20 ([10]). Popped order: 30, 40, 20."
  },
  {
    id: 16,
    question: "Why does a Fixed Array Stack typically exhibit better CPU cache performance than a Linked List Stack?",
    options: [
      "Array elements sit in contiguous memory addresses, maximizing spatial locality in CPU cache lines",
      "Arrays use pointer chasing which pre-fetches random heap pages",
      "Linked lists are stored on disk rather than RAM",
      "Array indices bypass CPU registers completely"
    ],
    answer: "Array elements sit in contiguous memory addresses, maximizing spatial locality in CPU cache lines",
    explanation: "Sequential elements in `data[]` lie side by side in memory, whereas `malloc()` nodes may be scattered across the heap with extra pointer overhead."
  },
  {
    id: 17,
    question: "What is the main per-element memory overhead difference between an `int` Array Stack and an `int` Linked List Stack on a 64-bit system?",
    options: [
      "Linked List Stack stores an extra 8-byte `next` pointer (plus allocator metadata) per element; Array Stack stores 0 pointer overhead per element",
      "Array Stack stores two pointers per element",
      "Both use the exact same bytes per pushed integer",
      "Linked List Stack uses fewer bytes per element than `int data[]`"
    ],
    answer: "Linked List Stack stores an extra 8-byte `next` pointer (plus allocator metadata) per element; Array Stack stores 0 pointer overhead per element",
    explanation: "Each `StackNode` requires `sizeof(int) + sizeof(StackNode*)` (typically 16 bytes with alignment on 64-bit) plus `malloc` header overhead, whereas an array stores raw 4-byte `int`s."
  },
  {
    id: 18,
    question: "In our `ArrayStack` with `MAX_CAP = 4`, if we push 5, 15, 25, 35 and then attempt to push 45, what happens?",
    options: [
      "Overflow guard triggers because `top == 3 == MAX_CAP - 1`, so 45 is rejected and the stack still holds [5, 15, 25, 35]",
      "5 is silently overwritten by 45",
      "45 overwrites 35 at `data[3]`",
      "The fixed array automatically allocates a 5th slot"
    ],
    answer: "Overflow guard triggers because `top == 3 == MAX_CAP - 1`, so 45 is rejected and the stack still holds [5, 15, 25, 35]",
    explanation: "Before incrementing `top`, `isArrayFull()` checks `top == MAX_CAP - 1` (`3 == 3`), blocks the push, and preserves the existing 4 items."
  },
  {
    id: 19,
    question: "If you push characters 'A', 'B', 'C', 'D' onto a stack and then pop all four into a string, what string do you get?",
    options: [
      "DCBA (exact reverse order)",
      "ABCD (same order)",
      "BCDA (shifted left)",
      "ADBC (interleaved)"
    ],
    answer: "DCBA (exact reverse order)",
    explanation: "Because a Stack is LIFO, pushing a sequence and popping it out reverses the sequence—one of the classic applications of a stack."
  },
  {
    id: 20,
    question: "What happens in `popLinked()` right after the single remaining node (`head->next == NULL`) is popped?",
    options: [
      "`head` becomes `NULL`, `size` becomes `0`, and the popped node is passed to `free()`",
      "`head` becomes `-1`",
      "`head` still points to the freed node forever",
      "The stack triggers Overflow on the next push"
    ],
    answer: "`head` becomes `NULL`, `size` becomes `0`, and the popped node is passed to `free()`",
    explanation: "Setting `head = temp->next` assigns `NULL` to `head`, cleanly returning the linked stack to its empty state after `free(temp)`."
  },
  {
    id: 21,
    question: "Why should `isArrayEmpty` check `s->top == -1` instead of `s->top <= 0`?",
    options: [
      "When `s->top == 0`, there is still 1 valid element sitting at `s->data[0]`!",
      "`s->top` can never equal `0` in C",
      "`<= 0` causes a compilation warning under `-Werror`",
      "`s->top == 0` means the stack is full"
    ],
    answer: "When `s->top == 0`, there is still 1 valid element sitting at `s->data[0]`!",
    explanation: "Using `top <= 0` would falsely treat a 1-element stack (`data[0]`) as empty and refuse to pop or peek the last item."
  },
  {
    id: 22,
    question: "Which real-world runtime mechanism directly relies on the LIFO Stack architecture?",
    options: [
      "Function Call Stack (storing activation frames and return addresses) and Undo history",
      "CPU Round-Robin process scheduling queue",
      "Network router packet FIFO buffering",
      "Breadth-First Search (BFS) level-order traversal"
    ],
    answer: "Function Call Stack (storing activation frames and return addresses) and Undo history",
    explanation: "Whenever a function calls another function, its stack frame is pushed; when it returns, the topmost frame is popped (LIFO). Queues handle FIFO scheduling and BFS."
  },
  {
    id: 23,
    question: "In an Array Stack, how much memory is reserved immediately upon `ArrayStack arr;` declaration, even when `top == -1`?",
    options: [
      "All `MAX_CAP * sizeof(int) + sizeof(int)` bytes are allocated upfront, whether empty or full",
      "Zero bytes until the first `pushArray()` call",
      "Only 4 bytes for `top`, growing by 4 bytes per push",
      "Memory is allocated lazily on `peekArray()`"
    ],
    answer: "All `MAX_CAP * sizeof(int) + sizeof(int)` bytes are allocated upfront, whether empty or full",
    explanation: "A fixed array reserves its full `MAX_CAP` capacity upfront. If `MAX_CAP` is 10,000 and only 5 items are pushed, 9,995 slots sit unused."
  },
  {
    id: 24,
    question: "Why do `initArrayStack(ArrayStack *s)` and `pushArray(ArrayStack *s, int value)` take a pointer `ArrayStack *s` rather than `ArrayStack s` by value?",
    options: [
      "C passes structs by value by default; passing by pointer lets the function modify the caller's `top` and `data[]`",
      "C forbids passing structs to functions",
      "Passing a pointer automatically turns the array into a linked list",
      "Pointers skip the `top == -1` check"
    ],
    answer: "C passes structs by value by default; passing by pointer lets the function modify the caller's `top` and `data[]`",
    explanation: "If passed by value, `pushArray` would only modify a temporary local copy of the struct, leaving the caller's stack untouched."
  },
  {
    id: 25,
    question: "When should an engineer prefer a Linked List Stack over a Fixed Array Stack?",
    options: [
      "When the maximum stack depth is unpredictable at compile time and wasting unused pre-allocated array slots is unacceptable",
      "When maximum depth is tightly bounded and raw cache speed with zero heap allocations is critical",
      "When random access to the middle of the stack in O(1) is required",
      "When `free()` cannot be called in the target environment"
    ],
    answer: "When the maximum stack depth is unpredictable at compile time and wasting unused pre-allocated array slots is unacceptable",
    explanation: "A Linked List Stack allocates nodes on demand (`malloc`/`free`) with no fixed `MAX_CAP` ceiling, whereas a Fixed Array Stack shines when depth is bounded and speed/cache locality matter."
  }
];

export default questions;
