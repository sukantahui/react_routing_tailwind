const questions = [
  {
    id: 1,
    question: "What makes a Double-Ended Queue (Deque) different from a standard FIFO Queue?",
    options: [
      "Elements can only be removed from the middle",
      "Insertions and deletions are supported at both the front and the rear ends",
      "Elements are automatically sorted by priority on insertion",
      "It requires two separate stacks to store integers"
    ],
    answer: "Insertions and deletions are supported at both the front and the rear ends",
    explanation: "A deque (double-ended queue) generalizes both stacks and queues by allowing O(1) push and pop operations at both ends (front and rear)."
  },
  {
    id: 2,
    question: "Why is a circular array preferred over a plain linear array starting at index 0 for implementing a deque?",
    options: [
      "A circular array eliminates the need for integer variables",
      "A plain array requires O(N) shifting on push_front or pop_front, whereas a circular array does both in O(1)",
      "A circular array automatically sorts negative numbers",
      "A plain array cannot store more than 4 integers in C"
    ],
    answer: "A plain array requires O(N) shifting on push_front or pop_front, whereas a circular array does both in O(1)",
    explanation: "In a plain array anchored at index 0, inserting or deleting at the front shifts every element. A circular array moves the front index modulo capacity in O(1) time."
  },
  {
    id: 3,
    question: "In C, given a non-empty circular array deque of capacity N, what is the correct index update for push_front?",
    options: [
      "front = (front + 1) % N",
      "front = (front - 1) % N",
      "front = (front - 1 + N) % N",
      "front = (rear + 1) % N"
    ],
    answer: "front = (front - 1 + N) % N",
    explanation: "Stepping backward from front = 0 gives -1. In C, -1 % N evaluates to -1, so adding N guarantees a non-negative wrap-around index N - 1."
  },
  {
    id: 4,
    question: "If capacity N = 8 and currently front = 0, rear = 3, what does front become after one push_front operation?",
    options: [
      "1",
      "-1",
      "7",
      "4"
    ],
    answer: "7",
    explanation: "Using front = (0 - 1 + 8) % 8 = 7 % 8 = 7. The front pointer wraps seamlessly from slot 0 to slot 7."
  },
  {
    id: 5,
    question: "Why is writing front = (front - 1) % N dangerous in C when front == 0?",
    options: [
      "The compiler automatically converts % into division",
      "In C, (-1) % N evaluates to -1, causing an out-of-bounds negative array access",
      "Modulo only works on floating-point numbers in C",
      "It resets rear to 0 at the same time"
    ],
    answer: "In C, (-1) % N evaluates to -1, causing an out-of-bounds negative array access",
    explanation: "C uses truncated division for %, so negative dividends produce negative remainders. Accessing data[-1] causes undefined behavior."
  },
  {
    id: 6,
    question: "Given a non-empty circular deque of capacity N, what is the correct index update for push_rear?",
    options: [
      "rear = (rear + 1) % N",
      "rear = (rear - 1 + N) % N",
      "rear = (front + 1) % N",
      "rear = rear + N"
    ],
    answer: "rear = (rear + 1) % N",
    explanation: "push_rear advances the rear pointer forward by one slot and wraps from N - 1 back to 0 using % N."
  },
  {
    id: 7,
    question: "If capacity N = 6 and currently front = 2, rear = 5, what does rear become after push_rear?",
    options: [
      "6",
      "0",
      "1",
      "4"
    ],
    answer: "0",
    explanation: "rear = (5 + 1) % 6 = 6 % 6 = 0. Rear wraps around to index 0 while front stays at index 2."
  },
  {
    id: 8,
    question: "When popping from the rear of a circular deque with more than 1 element, how should rear be updated?",
    options: [
      "rear = (rear + 1) % N",
      "rear = (rear - 1 + N) % N",
      "rear = front",
      "rear = (rear + N) % 2"
    ],
    answer: "rear = (rear - 1 + N) % N",
    explanation: "pop_rear steps rear one position backward. Adding N before % N ensures wrap-around from index 0 to index N - 1."
  },
  {
    id: 9,
    question: "When popping from the front of a circular deque with more than 1 element, how should front be updated?",
    options: [
      "front = (front - 1 + N) % N",
      "front = (front + 1) % N",
      "front = rear",
      "front = 0"
    ],
    answer: "front = (front + 1) % N",
    explanation: "pop_front discards the element at front and advances front clockwise (toward rear) using (front + 1) % N."
  },
  {
    id: 10,
    question: "What must happen when pushing the very first element into an empty deque (where front == -1 and rear == -1)?",
    options: [
      "Run front = (front - 1 + N) % N directly",
      "Set both front = 0 and rear = 0 before storing the value",
      "Set front = -1 and rear = 1",
      "Trigger a resize immediately"
    ],
    answer: "Set both front = 0 and rear = 0 before storing the value",
    explanation: "With sentinel -1, applying modulo directly would yield (-1 - 1 + N) % N = N - 2. Empty insertion must initialize front = 0 and rear = 0."
  },
  {
    id: 11,
    question: "What should happen when popping the last remaining element (size == 1, or front == rear) from a circular deque?",
    options: [
      "Increment rear by 1",
      "Reset front = -1 and rear = -1 (and size = 0)",
      "Leave front and rear unchanged so size becomes -1",
      "Free the entire underlying array"
    ],
    answer: "Reset front = -1 and rear = -1 (and size = 0)",
    explanation: "Resetting front and rear to -1 restores the canonical empty state so subsequent insertions work cleanly."
  },
  {
    id: 12,
    question: "If you do NOT keep a size variable and use all N slots with sentinel -1 for empty, what condition detects a FULL circular deque?",
    options: [
      "front == rear",
      "(rear + 1) % N == front",
      "rear == N - 1",
      "front == 0"
    ],
    answer: "(rear + 1) % N == front",
    explanation: "When advancing rear clockwise by one slot collides with front, every slot in the N-element ring is occupied."
  },
  {
    id: 13,
    question: "Which advantage does tracking an explicit integer `size` field provide in a circular deque?",
    options: [
      "It turns O(N) operations into O(N^2)",
      "Empty (size == 0) and full (size == capacity) are unambiguous without wasting a sentinel slot",
      "It removes the need to store a front index",
      "It prevents integer overflow in the stored elements"
    ],
    answer: "Empty (size == 0) and full (size == capacity) are unambiguous without wasting a sentinel slot",
    explanation: "With size tracked, full vs empty never collide at front == rear, all capacity slots are usable, and logical traversal is a simple loop i = 0 .. size - 1."
  },
  {
    id: 14,
    question: "In a circular deque of capacity N with explicit `size`, how do you access the i-th logical element from the front (0 <= i < size)?",
    options: [
      "data[i]",
      "data[(front + i) % N]",
      "data[(rear + i) % N]",
      "data[(front - i) % N]"
    ],
    answer: "data[(front + i) % N]",
    explanation: "Starting at front and stepping forward i positions modulo N visits every logical element from front (i=0) to rear (i=size-1) in O(1) random access."
  },
  {
    id: 15,
    question: "Why is simply calling realloc(data, 2 * N * sizeof(int)) WITHOUT unwrapping wrong when a circular deque is wrapped (rear < front)?",
    options: [
      "realloc() cannot double an integer array",
      "Modulo 2*N arithmetic will see uninitialized gaps between rear and front, corrupting logical order",
      "realloc() always zeroes out indices 0 to N-1",
      "front automatically becomes negative after realloc()"
    ],
    answer: "Modulo 2*N arithmetic will see uninitialized gaps between rear and front, corrupting logical order",
    explanation: "If front=2, rear=1 in N=4, doubling to N=8 leaves indices 4..7 uninitialized while (rear+1)%8 = 2 collides with front! You must unwrap elements into 0..size-1."
  },
  {
    id: 16,
    question: "After correctly resizing and unwrapping a full circular deque of `size` elements into a new buffer of capacity `2 * N`, what are the new front and rear indices?",
    options: [
      "front = 0, rear = size - 1",
      "front = N, rear = 2 * N - 1",
      "front = rear = 0",
      "front = size - 1, rear = 0"
    ],
    answer: "front = 0, rear = size - 1",
    explanation: "Unwrapping copies logical element i from (front + i) % N into new_data[i], placing the deque cleanly at [0 .. size - 1] with front = 0 and rear = size - 1."
  },
  {
    id: 17,
    question: "Suppose capacity N = 4, front = 2, rear = 1, and data = [30, 40, 10, 20]. What is the logical order after unwrapping into a new array of capacity 8?",
    options: [
      "[30, 40, 10, 20, _, _, _, _]",
      "[10, 20, 30, 40, _, _, _, _]",
      "[20, 10, 40, 30, _, _, _, _]",
      "[_, _, _, _, 10, 20, 30, 40]"
    ],
    answer: "[10, 20, 30, 40, _, _, _, _]",
    explanation: "Reading from front=2 modulo 4 gives indices 2 (10), 3 (20), 0 (30), 1 (40). Unwrapping places [10, 20, 30, 40] at indices 0..3."
  },
  {
    id: 18,
    question: "What is the amortized time complexity of push_front and push_rear in a dynamic circular array deque that doubles capacity when full?",
    options: [
      "O(N) amortized",
      "O(log N) amortized",
      "O(1) amortized",
      "O(N^2) amortized"
    ],
    answer: "O(1) amortized",
    explanation: "Resizing takes O(N) work, but because capacity doubles each time, N insertions happen between resizes, averaging out to O(1) per push."
  },
  {
    id: 19,
    question: "How can a single Deque behave identically to a LIFO Stack?",
    options: [
      "Use push_rear and pop_front",
      "Use push_rear and pop_rear (or push_front and pop_front)",
      "Use push_front and pop_rear",
      "Only call peek_front"
    ],
    answer: "Use push_rear and pop_rear (or push_front and pop_front)",
    explanation: "Inserting and removing from the same end produces Last-In, First-Out (LIFO) Stack behavior."
  },
  {
    id: 20,
    question: "How can a single Deque behave identically to a standard FIFO Queue?",
    options: [
      "Use push_rear and pop_rear",
      "Use push_front and pop_front",
      "Use push_rear and pop_front (or push_front and pop_rear)",
      "Resize on every push"
    ],
    answer: "Use push_rear and pop_front (or push_front and pop_rear)",
    explanation: "Inserting at one end and removing from the opposite end produces First-In, First-Out (FIFO) Queue behavior."
  },
  {
    id: 21,
    question: "In an input-restricted deque, which operations are permitted?",
    options: [
      "Insertion at both ends, deletion at only one end",
      "Insertion at only one end, deletion at both ends",
      "Insertion and deletion only at the front",
      "Random insertion at the middle index"
    ],
    answer: "Insertion at only one end, deletion at both ends",
    explanation: "An input-restricted deque allows push at only one end while supporting pop at both front and rear."
  },
  {
    id: 22,
    question: "In an output-restricted deque, which operations are permitted?",
    options: [
      "Deletion at only one end, insertion at both ends",
      "Deletion at both ends, insertion at only one end",
      "Neither front nor rear deletion is allowed",
      "Only pop_rear is allowed and no push"
    ],
    answer: "Deletion at only one end, insertion at both ends",
    explanation: "An output-restricted deque permits push at both ends while restricting pop to a single end."
  },
  {
    id: 23,
    question: "Which classic algorithm relies on a monotonic deque to compute the maximum of every contiguous subarray of size K in O(N) total time?",
    options: [
      "Binary Search",
      "Sliding Window Maximum",
      "Bubble Sort",
      "Depth-First Search"
    ],
    answer: "Sliding Window Maximum",
    explanation: "Sliding Window Maximum pops out-of-window indices from the front and smaller/dominated elements from the rear, keeping candidates monotonic in O(N) total time."
  },
  {
    id: 24,
    question: "If capacity N = 5, front = 1, rear = 1, and size = 1, what happens if we call pop_rear()?",
    options: [
      "rear becomes 0 and front stays 1",
      "Both front and rear become -1 and size becomes 0",
      "front becomes 2 and rear stays 1",
      "Underflow occurs because size is 1"
    ],
    answer: "Both front and rear become -1 and size becomes 0",
    explanation: "When size == 1, the single element is removed and both front and rear reset to -1 so the deque is properly marked empty."
  },
  {
    id: 25,
    question: "In a work-stealing parallel scheduler, each worker thread maintains a deque of tasks. Which end does the owner thread use vs. a stealing thread?",
    options: [
      "Both threads push and pop from the front simultaneously",
      "The owner pushes/pops its local end (e.g., rear) like a stack, while idle thieves steal from the opposite end (front)",
      "The owner only reads and never pushes tasks",
      "Thieves always resize the deque before stealing"
    ],
    answer: "The owner pushes/pops its local end (e.g., rear) like a stack, while idle thieves steal from the opposite end (front)",
    explanation: "Operating on opposite ends minimizes contention and improves cache locality for the owner while letting idle threads steal older tasks from the other end."
  }
];

export default questions;
