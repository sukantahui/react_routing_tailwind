const questions = [
  {
    id: 1,
    question: "Which ordering principle defines the Queue Abstract Data Type (ADT)?",
    options: [
      "FIFO (First-In, First-Out) — elements leave in the exact order they arrived",
      "LIFO (Last-In, First-Out) — the newest element leaves first",
      "Priority-only — the largest integer always leaves first",
      "Random Access — any middle index is removed directly"
    ],
    answer: "FIFO (First-In, First-Out) — elements leave in the exact order they arrived",
    explanation: "A Queue inserts at the rear (`enqueue`) and removes from the front (`dequeue`), ensuring the earliest inserted item is served first (FIFO)."
  },
  {
    id: 2,
    question: "In a naive non-shifting Linear Array Queue of capacity MAX = 5 (indices 0..4), suppose `front = 2` and `rear = 4`. What happens when you call `enqueue(60)`?",
    options: [
      "It reports Overflow (False Full) because `rear == MAX - 1`, even though slots 0 and 1 are empty",
      "It automatically wraps `rear` to index 0 and stores 60",
      "It shifts indices 2..4 down to 0..2 and stores 60 at index 3",
      "It overwrites index 4 with 60 without warning"
    ],
    answer: "It reports Overflow (False Full) because `rear == MAX - 1`, even though slots 0 and 1 are empty",
    explanation: "A naive linear queue checks `rear == MAX - 1`. Since `rear` is 4, it falsely declares the queue full even though two slots at the front (0 and 1) are unused."
  },
  {
    id: 3,
    question: "What name is given to the problem where a linear array queue rejects new insertions while empty slots still exist before `front`?",
    options: [
      "Rightward Drift (False Full)",
      "Stack Underflow",
      "Pointer Inversion",
      "Hash Collision"
    ],
    answer: "Rightward Drift (False Full)",
    explanation: "Because both `front` and `rear` only increment rightward in a non-shifting linear queue, vacated slots below `front` become unreachable, causing a 'False Full' state."
  },
  {
    id: 4,
    question: "If you fix linear queue drift by shifting all remaining elements one position left on every `dequeue()`, what is the time complexity of `dequeue()` for N elements?",
    options: [
      "O(N) — up to N - 1 elements must be copied each time",
      "O(1) — shifting happens in constant time",
      "O(log N) — binary shifting cuts copies in half",
      "O(N^2) — every dequeue scans the array twice"
    ],
    answer: "O(N) — up to N - 1 elements must be copied each time",
    explanation: "Shifting elements `arr[1..rear]` one index left after removing `arr[0]` requires moving up to N - 1 items per dequeue, degrading `dequeue()` from O(1) to O(N)."
  },
  {
    id: 5,
    question: "Why is shifting on `dequeue()` called 'The Shifting Dilemma' in array-based queues?",
    options: [
      "Without shifting you waste vacated front space; with shifting you lose O(1) dequeue performance",
      "Shifting corrupts the integer values stored in the array",
      "C arrays do not allow reading index `i + 1` inside a loop",
      "Shifting forces `enqueue()` to run in O(N) time instead of O(1)"
    ],
    answer: "Without shifting you waste vacated front space; with shifting you lose O(1) dequeue performance",
    explanation: "In a straight linear array, you seem forced to choose between wasting space (no shifting) and wasting O(N) time (shifting). Circular modulo indexing solves both in O(1)!"
  },
  {
    id: 6,
    question: "In a Circular Queue of capacity `MAX = 5` (indices 0..4), if `rear = 4`, what does `(rear + 1) % MAX` evaluate to?",
    options: [
      "0",
      "5",
      "4",
      "1"
    ],
    answer: "0",
    explanation: "`(4 + 1) % 5 = 5 % 5 = 0`. The modulo operator wraps `rear` seamlessly from the end of the array back to index 0."
  },
  {
    id: 7,
    question: "In a Circular Queue with sentinel initialization (`front = -1`, `rear = -1`), what is the exact condition for `isFull()` when capacity is `MAX`?",
    options: [
      "front != -1 && (rear + 1) % MAX == front",
      "rear == MAX - 1",
      "front == 0 && rear == MAX - 1",
      "front == rear"
    ],
    answer: "front != -1 && (rear + 1) % MAX == front",
    explanation: "A circular queue is full whenever the next slot after `rear` (modulo MAX) collides with `front`. Checking `rear == MAX - 1` would wrongly block wrap-around."
  },
  {
    id: 8,
    question: "With `MAX = 5`, `front = 2`, and `rear = 4` in a Circular Queue, how many elements are currently stored and is the queue full?",
    options: [
      "3 elements (at slots 2, 3, 4); NOT full because `(4 + 1) % 5 = 0 != 2`",
      "5 elements; FULL because `rear == MAX - 1`",
      "2 elements; NOT full",
      "3 elements; FULL because `front > 0`"
    ],
    answer: "3 elements (at slots 2, 3, 4); NOT full because `(4 + 1) % 5 = 0 != 2`",
    explanation: "Slots 2, 3, and 4 hold 3 elements, while slots 0 and 1 are empty. Since `(4 + 1) % 5 = 0` is not equal to `front` (2), 2 more items can still be enqueued!"
  },
  {
    id: 9,
    question: "Continuing from `MAX = 5`, `front = 2`, `rear = 4`, you call `enqueue(60)` and then `enqueue(70)` on the Circular Queue. Where are 60 and 70 stored?",
    options: [
      "60 at slot 0 and 70 at slot 1, leaving `front = 2` and `rear = 1`",
      "60 at slot 5 and 70 at slot 6",
      "60 at slot 0, and `enqueue(70)` fails with Overflow",
      "60 at slot 1 and 70 at slot 0"
    ],
    answer: "60 at slot 0 and 70 at slot 1, leaving `front = 2` and `rear = 1`",
    explanation: "First `(4 + 1) % 5 = 0` stores 60 at index 0 (`rear = 0`). Next `(0 + 1) % 5 = 1` stores 70 at index 1 (`rear = 1`). Now all 5 slots (2, 3, 4, 0, 1) are full!"
  },
  {
    id: 10,
    question: "In the state `MAX = 5`, `front = 2`, `rear = 1` (all 5 slots occupied), what does `(rear + 1) % MAX == front` evaluate to?",
    options: [
      "(1 + 1) % 5 == 2 -> True (TRUE FULL)",
      "(1 + 1) % 5 == 2 -> False",
      "(2 + 1) % 5 == 1 -> False",
      "Overflow is impossible when `rear < front`"
    ],
    answer: "(1 + 1) % 5 == 2 -> True (TRUE FULL)",
    explanation: "When `rear = 1` and `front = 2`, `(1 + 1) % 5 = 2 == front`. All 5 slots are genuinely occupied, so this is a True Full condition."
  },
  {
    id: 11,
    question: "During `dequeue()` in a sentinel-based Circular Queue (`front = -1, rear = -1` when empty), what must you do when `front == rear` before removal?",
    options: [
      "Return `arr[front]` and reset both `front = -1` and `rear = -1`",
      "Increment `front = (front + 1) % MAX` and leave `rear` unchanged",
      "Decrement `rear` by 1",
      "Report Underflow because `front == rear` means empty"
    ],
    answer: "Return `arr[front]` and reset both `front = -1` and `rear = -1`",
    explanation: "When `front == rear` (and not `-1`), there is exactly ONE element left in the queue. Removing it makes the queue empty, so both indices must reset to `-1`."
  },
  {
    id: 12,
    question: "In a Circular Queue (`MAX = 5`), if `front = 4` and there are 3 elements (`4, 0, 1`), how does `front` update when you `dequeue()` one element?",
    options: [
      "front = (front + 1) % 5 = 0",
      "front = front + 1 = 5",
      "front = (front - 1) % 5 = 3",
      "front resets to -1"
    ],
    answer: "front = (front + 1) % 5 = 0",
    explanation: "Just like `rear`, `front` also wraps around using `(front + 1) % MAX`. From index 4, `(4 + 1) % 5` moves `front` to index 0."
  },
  {
    id: 13,
    question: "When `front = 3`, `rear = 1`, and `MAX = 5` in a non-empty Circular Queue, why does the naive formula `rear - front + 1` fail to give the element count?",
    options: [
      "It produces `1 - 3 + 1 = -1` (negative) because `rear` has wrapped ahead of `front`",
      "It always returns `MAX`",
      "It skips slot 0 in the count",
      "Integer division rounds it to 0"
    ],
    answer: "It produces `1 - 3 + 1 = -1` (negative) because `rear` has wrapped ahead of `front`",
    explanation: "When `rear < front`, `rear - front + 1` becomes negative. The correct wrap-safe formula for a non-empty circular queue is `(rear - front + MAX) % MAX + 1`."
  },
  {
    id: 14,
    question: "Using `(rear - front + MAX) % MAX + 1`, how many elements are in a Circular Queue with `MAX = 5`, `front = 3`, and `rear = 1`?",
    options: [
      "4 elements (slots 3, 4, 0, 1)",
      "2 elements (slots 1, 3)",
      "3 elements (slots 3, 4, 0)",
      "5 elements (slots 0..4)"
    ],
    answer: "4 elements (slots 3, 4, 0, 1)",
    explanation: "`(1 - 3 + 5) % 5 + 1 = 3 % 5 + 1 = 3 + 1 = 4`. Indeed, slots 3, 4, 0, and 1 hold 4 items."
  },
  {
    id: 15,
    question: "What happens if you enqueue into an EMPTY Circular Queue (`front == -1, rear == -1`) and forget the `if (front == -1)` check, running `rear = (rear + 1) % MAX` directly?",
    options: [
      "`rear` becomes `(-1 + 1) % MAX = 0`, but `front` stays `-1`, corrupting `isEmpty()` and `dequeue()`",
      "Both `front` and `rear` automatically become 0",
      "The program fails to compile",
      "It writes to `arr[-1]`"
    ],
    answer: "`rear` becomes `(-1 + 1) % MAX = 0`, but `front` stays `-1`, corrupting `isEmpty()` and `dequeue()`",
    explanation: "If `front` remains `-1` after inserting the first item, `isEmpty()` (`front == -1`) will still return true and `dequeue()` will fail!"
  },
  {
    id: 16,
    question: "In the alternative 'Sacrifice 1 Slot' Circular Queue convention (`front = 0, rear = 0` initially, empty when `front == rear`, full when `(rear + 1) % MAX == front`), how many items can a size-5 array hold?",
    options: [
      "4 items (`MAX - 1`), because 1 slot is kept empty to distinguish Full from Empty",
      "5 items (`MAX`), using all 5 slots",
      "3 items (`MAX - 2`)",
      "6 items (`MAX + 1`)"
    ],
    answer: "4 items (`MAX - 1`), because 1 slot is kept empty to distinguish Full from Empty",
    explanation: "If all 5 slots were filled starting from `front = 0, rear = 0`, `rear` would equal `front` again, making Full indistinguishable from Empty without a sentinel or size counter."
  },
  {
    id: 17,
    question: "How can you avoid BOTH the `-1` sentinel checks AND sacrificing a slot in a Circular Queue?",
    options: [
      "Maintain an explicit `int size` (or `count`) counter initialized to 0",
      "Allocate an array of size `MAX / 2`",
      "Sort the array after every `enqueue()`",
      "Use a `float` index instead of `int`"
    ],
    answer: "Maintain an explicit `int size` (or `count`) counter initialized to 0",
    explanation: "Tracking `size` (increment on enqueue, decrement on dequeue) makes `isEmpty()` simply `size == 0` and `isFull()` simply `size == MAX`, using all `MAX` slots cleanly."
  },
  {
    id: 18,
    question: "What is the time complexity of `enqueue()`, `dequeue()`, and `peek()` in a Circular Array Queue?",
    options: [
      "O(1) for all three operations",
      "O(1) for `enqueue()` and `peek()`, O(N) for `dequeue()`",
      "O(N) for `enqueue()`, O(1) for `dequeue()` and `peek()`",
      "O(log N) for all three operations"
    ],
    answer: "O(1) for all three operations",
    explanation: "Each operation performs only a constant number of index arithmetic steps (`(idx + 1) % MAX`) and array accesses—no loops or shifting."
  },
  {
    id: 19,
    question: "What is the correct way to print all elements of a non-empty Circular Queue from oldest (`front`) to newest (`rear`)?",
    options: [
      "Start at `i = front`, print `arr[i]`, stop if `i == rear`, else advance `i = (i + 1) % MAX`",
      "Loop `for (i = 0; i <= rear; i++)`",
      "Loop `for (i = front; i <= rear; i++)`",
      "Loop `for (i = rear; i >= front; i--)`"
    ],
    answer: "Start at `i = front`, print `arr[i]`, stop if `i == rear`, else advance `i = (i + 1) % MAX`",
    explanation: "Because `rear` may have wrapped behind `front` (`rear < front`), a standard `i <= rear` loop misses everything or prints nothing. Always step circularly with `(i + 1) % MAX`."
  },
  {
    id: 20,
    question: "If `MAX` is a power of 2 (e.g., `MAX = 8`), which bitwise expression is equivalent to `(rear + 1) % 8` for non-negative `rear`?",
    options: [
      "(rear + 1) & (MAX - 1), i.e., `(rear + 1) & 7`",
      "(rear + 1) | MAX",
      "(rear + 1) ^ MAX",
      "rear >> 1"
    ],
    answer: "(rear + 1) & (MAX - 1), i.e., `(rear + 1) & 7`",
    explanation: "When `MAX` is a power of 2, `x % MAX` equals `x & (MAX - 1)`. High-performance kernel and embedded ring buffers often use bitmasks for this reason."
  },
  {
    id: 21,
    question: "In C, why should you call `free(q->data)` BEFORE `free(q)` when destroying a dynamically allocated CircularQueue struct?",
    options: [
      "Because freeing `q` first causes a use-after-free when reading `q->data`, or leaks `q->data` if skipped",
      "Because `free(q)` automatically deletes `q->data` too",
      "Because `free()` only works on `int*` pointers",
      "The order does not matter at all in C"
    ],
    answer: "Because freeing `q` first causes a use-after-free when reading `q->data`, or leaks `q->data` if skipped",
    explanation: "Once `free(q)` runs, accessing `q->data` is undefined behavior (use-after-free). Always free inner owned allocations (`q->data`) before freeing the outer struct (`q`)."
  },
  {
    id: 22,
    question: "What does `peek()` (also called `frontElement()`) do on a Queue, and what happens if the queue is empty?",
    options: [
      "Returns `arr[front]` without modifying `front` or `rear`; reports Underflow/error if empty",
      "Removes and returns `arr[front]`",
      "Returns `arr[rear]` and decrements `rear`",
      "Clears the queue and returns 0"
    ],
    answer: "Returns `arr[front]` without modifying `front` or `rear`; reports Underflow/error if empty",
    explanation: "`peek()` inspects the next item to be served without removing it. Calling it on an empty queue (`front == -1`) is an invalid/underflow access."
  },
  {
    id: 23,
    question: "In a Circular Queue with `MAX = 6`, starting empty (`front = -1, rear = -1`), you perform: Enqueue(1), Enqueue(2), Enqueue(3), Dequeue(), Enqueue(4), Enqueue(5), Enqueue(6), Dequeue(). What are `(front, rear)` now?",
    options: [
      "front = 2, rear = 5",
      "front = 1, rear = 5",
      "front = 2, rear = 0",
      "front = 0, rear = 4"
    ],
    answer: "front = 2, rear = 5",
    explanation: "Trace: Enq 1(0,0), Enq 2(0,1), Enq 3(0,2), Deq->1(1,2), Enq 4(1,3), Enq 5(1,4), Enq 6(1,5), Deq->2(2,5). Notice `rear` reaches 5 and `front` is 2."
  },
  {
    id: 24,
    question: "Continuing from Question 23 (`MAX = 6`, `front = 2`, `rear = 5`), if you now call `Enqueue(7)` and `Enqueue(8)`, what are `(front, rear)`?",
    options: [
      "front = 2, rear = 1",
      "front = 2, rear = 0",
      "Overflow on `Enqueue(7)`",
      "front = 0, rear = 1"
    ],
    answer: "front = 2, rear = 1",
    explanation: "From `rear = 5`: `Enqueue(7)` sets `rear = (5 + 1) % 6 = 0`. `Enqueue(8)` sets `rear = (0 + 1) % 6 = 1`. Both succeed because slots 0 and 1 were free!"
  },
  {
    id: 25,
    question: "Which real-world system directly relies on a fixed-size Circular Queue (ring buffer) with O(1) wrap-around?",
    options: [
      "Keyboard input buffers, OS Round-Robin schedulers, and audio/network packet ring buffers",
      "Recursive backtracking in a maze (uses a Stack)",
      "Undo/Redo history in a text editor (uses Stacks)",
      "Binary Search on a sorted static file"
    ],
    answer: "Keyboard input buffers, OS Round-Robin schedulers, and audio/network packet ring buffers",
    explanation: "Ring buffers are ubiquitous in hardware I/O, OS scheduling, and streaming audio/network queues because they provide predictable O(1) speed with zero dynamic heap churn."
  }
];

export default questions;
