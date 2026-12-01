const questions = [
  {
    id: 1,
    question: "Why does a Circular Queue of capacity `N` face an ambiguity if it uses all `N` slots without a `count` variable or sentinel state?",
    options: [
      "There are `N + 1` possible element counts (`0` through `N`) but only `N` possible relative distances between `front` and `rear`, so `0` items and `N` items collide on the same pointer state",
      "The `%` modulo operator in C fails when `N` is even",
      "Array index `0` cannot store integer values in C",
      "The CPU cannot compare `front` and `rear` in O(1) time"
    ],
    answer: "There are `N + 1` possible element counts (`0` through `N`) but only `N` possible relative distances between `front` and `rear`, so `0` items and `N` items collide on the same pointer state",
    explanation: "By the Pigeonhole Principle, `N` distinct circular offsets cannot distinguish `N + 1` states (`0, 1, ..., N` items) without either leaving 1 slot empty or storing an extra flag/`count`."
  },
  {
    id: 2,
    question: "In Sukanta Sir's 1-Slot Sentinel Circular Queue (initialized with `front = 0, rear = 0`), what condition uniquely indicates the queue is FULL?",
    options: [
      "`(rear + 1) % N == front`",
      "`front == rear`",
      "`rear == N - 1`",
      "`(front + 1) % N == rear`"
    ],
    answer: "`(rear + 1) % N == front`",
    explanation: "Stopping one slot before `front` keeps `front == rear` strictly reserved for Empty while `(rear + 1) % N == front` strictly signals Full."
  },
  {
    id: 3,
    question: "If a Circular Queue uses an array of size `N = 8` with the `(rear + 1) % N == front` Full condition, how many elements can it hold at most?",
    options: [
      "`7` elements (`N - 1`)",
      "`8` elements (`N`)",
      "`9` elements (`N + 1`)",
      "`6` elements (`N - 2`)"
    ],
    answer: "`7` elements (`N - 1`)",
    explanation: "One slot is intentionally sacrificed as a sentinel gap between `rear` and `front`, so maximum capacity is `N - 1 = 7`."
  },
  {
    id: 4,
    question: "In the 1-Slot Sentinel Circular Queue (`front = 0, rear = 0`), what is the correct `enqueue(q, val)` sequence?",
    options: [
      "Check `(rear + 1) % N == front`; otherwise write `data[rear] = val; rear = (rear + 1) % N;`",
      "Check `rear == front`; otherwise write `rear++; data[rear] = val;`",
      "Write `data[front] = val;` then increment `front`",
      "Check `rear == N - 1` and shift all elements left"
    ],
    answer: "Check `(rear + 1) % N == front`; otherwise write `data[rear] = val; rear = (rear + 1) % N;`",
    explanation: "When `rear` points to the next free write slot (initially `0` alongside `front = 0`), writing at `rear` then advancing `(rear + 1) % N` leaves `front == rear` empty and `(rear + 1) % N == front` full."
  },
  {
    id: 5,
    question: "In Project 6 (`CircularQueue` with `front = 0, rear = -1, count = 0`), how is the Full condition checked and how many items can an array of size `N = 5` hold?",
    options: [
      "Full is `q->count == N`, and it holds all `5` (`N`) elements without sacrificing a slot",
      "Full is `(q->rear + 1) % N == q->front`, holding `4` elements",
      "Full is `q->rear == N - 1`, holding `5` elements",
      "Full is `q->front == q->rear`, holding `4` elements"
    ],
    answer: "Full is `q->count == N`, and it holds all `5` (`N`) elements without sacrificing a slot",
    explanation: "Tracking an explicit `count` variable resolves the `front`/`rear` collision directly, allowing 100% of the `N` array slots to store valid items."
  },
  {
    id: 6,
    question: "In Project 23 (Lock-Free Single-Producer/Single-Consumer Ring Buffer), why do systems engineers prefer `(head + 1) % N == tail` over a shared `count` integer?",
    options: [
      "Because `head` is written only by the Producer and `tail` only by the Consumer, whereas a shared `count` would be modified by BOTH threads and cause a data race without locks",
      "Because `count` variables cannot be declared inside a C `struct`",
      "Because `% N` only works on `volatile` variables",
      "Because `count` increases memory usage by 1 megabyte"
    ],
    answer: "Because `head` is written only by the Producer and `tail` only by the Consumer, whereas a shared `count` would be modified by BOTH threads and cause a data race without locks",
    explanation: "Single-writer separation of `head` and `tail` is the core trick behind lock-free ring buffers; a shared `count` would require atomic fetch-add or a mutex."
  },
  {
    id: 7,
    question: "Why does a Standard Linear Array Queue (Project 5) suffer from 'False Overflow'?",
    options: [
      "`rear` reaches `MAX - 1` even though earlier `dequeue()` calls left vacant slots before `front`",
      "The `int` array overflows `INT_MAX` after 5 insertions",
      "`front` becomes negative during `enqueue()`",
      "Linear queues automatically double their size on overflow"
    ],
    answer: "`rear` reaches `MAX - 1` even though earlier `dequeue()` calls left vacant slots before `front`",
    explanation: "Without `% N` wraparound, dequeued indices `0..front-1` can never be reused by `rear`, causing premature overflow."
  },
  {
    id: 8,
    question: "In a Circular Array Deque (Project 8), how do you safely move `front` one step BACKWARD (counter-clockwise) in `push_front()`?",
    options: [
      "`front = (front - 1 + N) % N;`",
      "`front = (front - 1) % N;`",
      "`front = (front + 1) % N;`",
      "`front = N - front;`"
    ],
    answer: "`front = (front - 1 + N) % N;`",
    explanation: "In C, `-1 % N` evaluates to `-1` (not `N - 1`), which causes an out-of-bounds negative array access! Adding `+ N` before `% N` guarantees a non-negative wrapped index."
  },
  {
    id: 9,
    question: "In a Fixed-Size Array Stack (Project 1) with `top` initialized to `-1` and capacity `MAX`, which guard prevents Stack Overflow before pushing?",
    options: [
      "`if (s->top == MAX - 1)` (or checking `s->top >= MAX - 1`)",
      "`if (s->top == MAX)`",
      "`if (s->top == -1)`",
      "`if (s->top == 0)`"
    ],
    answer: "`if (s->top == MAX - 1)` (or checking `s->top >= MAX - 1`)",
    explanation: "Valid stack indices are `0` through `MAX - 1`. Once `top` equals `MAX - 1`, incrementing `top` would write past the end of `data[MAX]`."
  },
  {
    id: 10,
    question: "In a Linked List Queue (Project 7), when the LAST remaining node is dequeued (`front` becomes `NULL`), what critical pointer update prevents a dangling pointer?",
    options: [
      "Also set `q->rear = NULL;` because `rear` still pointed to the freed node",
      "Set `q->front = q->rear;`",
      "Leave `q->rear` unchanged so the next `enqueue` reuses the freed block",
      "Call `free(q->rear)` a second time"
    ],
    answer: "Also set `q->rear = NULL;` because `rear` still pointed to the freed node",
    explanation: "When the queue had 1 node, `front` and `rear` pointed to the same heap block. Freeing `front` leaves `rear` dangling unless `if (q->front == NULL) q->rear = NULL;` is executed."
  },
  {
    id: 11,
    question: "In a Linked List Stack (Project 2), what is the time complexity of `push()` and `pop()`?",
    options: [
      "`O(1)` worst-case time for both `push()` and `pop()`",
      "`O(N)` for `push()` and `O(1)` for `pop()`",
      "`O(1)` for `push()` and `O(N)` for `pop()`",
      "`O(log N)` for both"
    ],
    answer: "`O(1)` worst-case time for both `push()` and `pop()`",
    explanation: "Both operations only unlink or prepend at the `top` (head) pointer without traversing the linked list."
  },
  {
    id: 12,
    question: "Why does `pop()` in a Linked List Stack save `Node *temp = top; top = top->next;` BEFORE calling `free(temp)`?",
    options: [
      "Reading `top->next` after `free(top)` would be a Use-After-Free bug",
      "`free()` automatically advances `top` only if `temp` is declared",
      "C syntax forbids calling `free()` before an assignment",
      "To prevent integer overflow in `temp->data`"
    ],
    answer: "Reading `top->next` after `free(top)` would be a Use-After-Free bug",
    explanation: "Always read all needed fields (`data` and `next`) from a node before passing its address to `free()`."
  },
  {
    id: 13,
    question: "In Project 4 (Balanced Parentheses Matcher), when scanning `{[(])}`, at which character does the stack detect a mismatch?",
    options: [
      "At `']'` because the stack top holds `'('`, not `'['`",
      "At `'['` because `'{'` is already on the stack",
      "Only after the entire string finishes",
      "At `'{'` because it is the first character"
    ],
    answer: "At `']'` because the stack top holds `'('`, not `'['`",
    explanation: "The stack contains `{`, `[`, `(`. The next character `]` expects `[`, but the popped top is `(`, immediately proving the brackets are improperly nested."
  },
  {
    id: 14,
    question: "In Project 10 (O(1) Min Stack) and Project 25 (O(1) Min-Max Stack), why is `val <= min_stack[top]` (using `<=` rather than `<`) important when pushing duplicate minimums?",
    options: [
      "If the minimum value appears twice and we only pushed it once, popping the first copy would prematurely remove the minimum while a second copy remains in `main_stack`",
      "Using `<` causes a compiler warning under `-Werror`",
      "`<=` makes `get_min()` run in `O(log N)` time",
      "Using `<` reverses the stack order"
    ],
    answer: "If the minimum value appears twice and we only pushed it once, popping the first copy would prematurely remove the minimum while a second copy remains in `main_stack`",
    explanation: "Alternatively, keeping parallel `min_stack` and `max_stack` of identical height (pushing `min(val, current_min)` on every push) also handles duplicates automatically."
  },
  {
    id: 15,
    question: "In Project 11 (Shunting-Yard Infix to Postfix), how is an expression like `a + b * c` converted to `abc*+`?",
    options: [
      "Operands go straight to output; `*` has higher precedence than `+`, so `*` is pushed above `+` and popped before `+`",
      "Operators go straight to output and operands are pushed onto the stack",
      "`+` is popped immediately when `*` arrives",
      "The string is reversed twice without checking precedence"
    ],
    answer: "Operands go straight to output; `*` has higher precedence than `+`, so `*` is pushed above `+` and popped before `+`",
    explanation: "Operators of lower or equal precedence force higher-precedence operators off the stack first; higher-precedence operators sit on top so they execute earlier in Postfix."
  },
  {
    id: 16,
    question: "In Project 12 (Postfix Evaluator), when scanning `5 2 -` and encountering `-`, in what order must the two popped operands be applied?",
    options: [
      "Pop `op2 = 2` first, then `op1 = 5`, and compute `op1 - op2 = 3`",
      "Pop `op1 = 2` first, then `op2 = 5`, and compute `op1 - op2 = -3`",
      "Subtract from the bottom of the stack upward",
      "Order does not matter for `-` and `/`"
    ],
    answer: "Pop `op2 = 2` first, then `op1 = 5`, and compute `op1 - op2 = 3`",
    explanation: "Because stacks are LIFO, the second operand (`2`) sits on top of the first (`5`). Reversing them breaks non-commutative operators (`-`, `/`, `^`)."
  },
  {
    id: 17,
    question: "In Project 13 (Queue using Two Stacks `stack_in` and `stack_out`), what is the amortized time complexity per `enqueue` and `dequeue`?",
    options: [
      "`O(1)` amortized per operation because each element is pushed to `stack_in`, moved once to `stack_out`, and popped once",
      "`O(N)` amortized because every `dequeue` moves all elements back and forth",
      "`O(N^2)` amortized",
      "`O(log N)` amortized"
    ],
    answer: "`O(1)` amortized per operation because each element is pushed to `stack_in`, moved once to `stack_out`, and popped once",
    explanation: "Transferring happens only when `stack_out` is empty, so each element crosses from `stack_in` to `stack_out` at most once in its lifetime."
  },
  {
    id: 18,
    question: "In Project 9 (Reverse First K Elements of a Queue), after popping the `K` reversed elements from the auxiliary stack back into the queue of total size `N`, what final step restores the right order?",
    options: [
      "Dequeue the remaining `N - K` elements from the front and enqueue them at the rear so they sit behind the reversed `K` prefix",
      "Pop the auxiliary stack a second time",
      "Reverse the entire queue again",
      "Nothing—the first `K` elements automatically move to the front"
    ],
    answer: "Dequeue the remaining `N - K` elements from the front and enqueue them at the rear so they sit behind the reversed `K` prefix",
    explanation: "Re-enqueuing from the stack puts the reversed `K` items at the rear, behind the untouched `N - K` items; rotating `N - K` items to the back places the reversed `K` items back at the front."
  },
  {
    id: 19,
    question: "In Project 15 & 16 (Next Greater Element and Daily Temperatures), why does a Monotonic Stack solve the problem in `O(N)` instead of `O(N^2)`?",
    options: [
      "Each array index/element is pushed onto the stack at most once and popped at most once across the entire scan",
      "It sorts the array using Quicksort first",
      "It skips every second element",
      "It uses binary search on every iteration"
    ],
    answer: "Each array index/element is pushed onto the stack at most once and popped at most once across the entire scan",
    explanation: "Even though there is a `while` loop inside the `for` loop, total `pop()` operations across the whole run cannot exceed `N`, yielding `O(N)` total time."
  },
  {
    id: 20,
    question: "In Project 20 (Sliding Window Maximum of size `K`), what two things does the Monotonic Deque store and prune?",
    options: [
      "It stores indices in decreasing order of `arr[idx]`; it pops from the front when `dq[front] <= i - k` (out of window) and pops from the rear while `arr[dq[rear]] <= arr[i]`",
      "It stores raw values sorted ascending and deletes from the middle",
      "It stores only even indices and scans `K` elements each step",
      "It uses a LIFO stack without front removal"
    ],
    answer: "It stores indices in decreasing order of `arr[idx]`; it pops from the front when `dq[front] <= i - k` (out of window) and pops from the rear while `arr[dq[rear]] <= arr[i]`",
    explanation: "Storing indices lets us detect expired window elements at the front in `O(1)`, while pruning smaller elements at the rear keeps the current window maximum at `dq[front]`."
  },
  {
    id: 21,
    question: "In Project 21 (Largest Rectangle in Histogram), when bar `i` is shorter than `heights[stack[top]]`, how is the width of the rectangle for the popped bar `h_idx` computed?",
    options: [
      "If the stack is empty after popping, `width = i`; otherwise `width = i - stack[top] - 1`",
      "`width = i - h_idx` always",
      "`width = stack[top] + 1`",
      "`width = N - i`"
    ],
    answer: "If the stack is empty after popping, `width = i`; otherwise `width = i - stack[top] - 1`",
    explanation: "The popped bar is bounded on the right by `i` and on the left by the new `stack[top]` (the nearest strictly shorter bar to its left), spanning `(stack[top] + 1)` through `(i - 1)`."
  },
  {
    id: 22,
    question: "In Project 18 (First Non-Repeating Character in a Stream), why do we pair a `freq[256]` array with a FIFO Queue?",
    options: [
      "The queue preserves arrival order of candidate characters while `freq[front] > 1` lets us discard repeated characters from the front in amortized `O(1)`",
      "The queue sorts characters alphabetically",
      "The `freq` array replaces `malloc()`",
      "Queues cannot store `char` values without a `freq` table"
    ],
    answer: "The queue preserves arrival order of candidate characters while `freq[front] > 1` lets us discard repeated characters from the front in amortized `O(1)`",
    explanation: "Whenever the character at `q.front` reaches frequency `> 1`, popping it reveals the next earliest unique candidate in order."
  },
  {
    id: 23,
    question: "In Project 17 (Circular Gas Station Tour), if `total_gas >= total_cost`, what happens when `curr_surplus` drops below `0` at station `i`?",
    options: [
      "No station from `start` through `i` can complete the circuit, so we greedily reset `start = i + 1` and `curr_surplus = 0`",
      "The tour is impossible even if `total_gas >= total_cost`",
      "We backtrack one station to `i - 1`",
      "We double all `gas[i]` values"
    ],
    answer: "No station from `start` through `i` can complete the circuit, so we greedily reset `start = i + 1` and `curr_surplus = 0`",
    explanation: "Since every prefix from `start` before `i` had non-negative surplus, starting anywhere inside `[start, i]` gives even less fuel at `i`, so only `i + 1` or later can succeed."
  },
  {
    id: 24,
    question: "Which memory-safety bug occurs in a Linked Stack or Expression Tree (Project 24) if `free_tree()` or `free_stack()` is omitted before `main()` exits?",
    options: [
      "Heap memory leak (`definitely lost` blocks reported by Valgrind / AddressSanitizer)",
      "Division by zero at compile time",
      "False circular queue overflow",
      "Automatic conversion to a static array"
    ],
    answer: "Heap memory leak (`definitely lost` blocks reported by Valgrind / AddressSanitizer)",
    explanation: "Every `malloc()`'d node in a linked stack, linked queue, or expression tree must be explicitly traversed and `free()`'d on teardown."
  },
  {
    id: 25,
    question: "What is the key engineering takeaway from Sukanta Sir's Barrackpore Lab on Circular Queues and Stack/Queue ADTs?",
    options: [
      "Always state the exact empty/full invariant upfront (`(rear + 1) % N == front` vs `count == N`), guard every push/pop/enqueue/dequeue boundary, and use `% N` cleanly without negative-index traps",
      "Always use global variables and skip underflow checks to save lines of code",
      "Linear array queues never waste memory if `MAX` is large enough",
      "Stacks and queues always require `O(N)` time per push/enqueue"
    ],
    answer: "Always state the exact empty/full invariant upfront (`(rear + 1) % N == front` vs `count == N`), guard every push/pop/enqueue/dequeue boundary, and use `% N` cleanly without negative-index traps",
    explanation: "Explicit invariants, boundary guards, safe modulo wrapping (`(idx - 1 + N) % N`), and clean heap teardown make Stack/Queue implementations rock-solid."
  }
];

export default questions;
