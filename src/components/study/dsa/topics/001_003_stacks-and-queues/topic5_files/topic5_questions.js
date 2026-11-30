const questions = [
  {
    id: 1,
    question: "Why does a simple integer counter fail to validate mixed bracket strings like '([)]'?",
    options: [
      "A counter tracks only bracket quantity, not the Last-In First-Out nesting order of different bracket types",
      "Integer counters overflow after 10 characters in C",
      "Counters cannot count square brackets in ASCII",
      "The C compiler forbids using counters inside while loops"
    ],
    answer: "A counter tracks only bracket quantity, not the Last-In First-Out nesting order of different bracket types",
    explanation: "In '([)]', both '(' / ')' and '[' / ']' have matching counts of 1 each, yet '[' was opened most recently and must be closed before '('. Only a LIFO stack preserves this nesting order."
  },
  {
    id: 2,
    question: "In the stack-based Valid Parentheses algorithm, what action do we take whenever we read an opening bracket ('(', '[', or '{')?",
    options: [
      "Push the opening bracket onto the stack as an unfinished scope",
      "Pop the top element from the stack immediately",
      "Ignore it and jump to the next closing bracket",
      "Clear the entire stack and reset top to -1"
    ],
    answer: "Push the opening bracket onto the stack as an unfinished scope",
    explanation: "Every opening bracket starts a new scope that must be closed later in reverse order, so we push it onto the stack."
  },
  {
    id: 3,
    question: "When tracing '{[()]}' character by character, what is the maximum number of elements stored on the stack at any single moment?",
    options: [
      "3",
      "6",
      "1",
      "0"
    ],
    answer: "3",
    explanation: "After reading '{', '[', and '(', the stack holds 3 openers: ['{', '[', '(']. Then ')', ']', and '}' pop them one by one down to 0."
  },
  {
    id: 4,
    question: "During verification of '([)]', at which index and character does the algorithm detect an invalid mismatch?",
    options: [
      "Index 2 (')'), because the stack top is '[' instead of '('",
      "Index 0 ('('), because '(' cannot start an expression",
      "Index 3 (']'), because the stack is already empty",
      "It never detects an error and returns VALID"
    ],
    answer: "Index 2 (')'), because the stack top is '[' instead of '('",
    explanation: "At index 0 '(' is pushed, at index 1 '[' is pushed, and at index 2 ')' tries to match the top '[' — which fails immediately."
  },
  {
    id: 5,
    question: "What happens if we read a closing bracket like ')' while the stack is completely empty (for example, the string ')(')?",
    options: [
      "The string is immediately INVALID because there is no matching opener on the stack",
      "We push ')' onto the stack and wait for a '(' later",
      "We skip ')' and continue scanning the rest of the string",
      "We allocate a larger stack with realloc()"
    ],
    answer: "The string is immediately INVALID because there is no matching opener on the stack",
    explanation: "A closer cannot appear before its corresponding opener. Checking isEmpty() before popping prevents stack underflow and immediately reports INVALID."
  },
  {
    id: 6,
    question: "If the input string is '(((' and the loop reaches the null terminator '\\0' without a mismatch inside the loop, why is the string still INVALID?",
    options: [
      "Because the stack is NOT empty at the end — three unclosed '(' remain on the stack",
      "Because '(' cannot appear three times in a row",
      "Because strlen() returns 0 for '((('",
      "Because odd indices are always ignored in C strings"
    ],
    answer: "Because the stack is NOT empty at the end — three unclosed '(' remain on the stack",
    explanation: "Finishing the loop only guarantees no wrong closers were seen. We must also check isStackEmpty(st) at the end to verify no openers were left unclosed."
  },
  {
    id: 7,
    question: "What should verifyParentheses(\"\") return for an empty string in standard bracket verification?",
    options: [
      "true (VALID), because there are zero unmatched or unclosed brackets",
      "false (INVALID), because the stack was never used",
      "NULL pointer error",
      "Undefined behavior in C"
    ],
    answer: "true (VALID), because there are zero unmatched or unclosed brackets",
    explanation: "The loop runs 0 times, no mismatches occur, and isStackEmpty(st) is true — an empty expression is vacuously balanced."
  },
  {
    id: 8,
    question: "In C, why must destroyCharStack(st) be called BEFORE every 'return false' inside the verification loop?",
    options: [
      "To prevent heap memory leaks when returning early on a bracket mismatch",
      "Because C forbids returning false without calling free() by syntax rule",
      "To erase the input string from read-only memory",
      "Because printf() will not flush unless free() is called first"
    ],
    answer: "To prevent heap memory leaks when returning early on a bracket mismatch",
    explanation: "If the function allocates st and st->data with malloc() and returns early on a mismatch without freeing them, those heap blocks remain leaked."
  },
  {
    id: 9,
    question: "What is the worst-case time complexity of Valid Parentheses verification for an expression of length N?",
    options: [
      "O(N), because each character is pushed and popped at most once",
      "O(N^2), because every closer searches the whole stack linearly",
      "O(log N), because brackets are checked by binary search",
      "O(1), regardless of string length"
    ],
    answer: "O(N), because each character is pushed and popped at most once",
    explanation: "Each of the N characters triggers at most one O(1) push or one O(1) pop and comparison, giving O(N) total time."
  },
  {
    id: 10,
    question: "Which input string triggers the worst-case O(N) auxiliary space usage in Valid Parentheses verification?",
    options: [
      "A string of N consecutive openers like '((((((('",
      "A string of alternating pairs like '()()()()'",
      "A string starting with a closer like ')(()'",
      "An empty string ''"
    ],
    answer: "A string of N consecutive openers like '((((((('",
    explanation: "Alternating pairs '()()()' keep stack depth at most 1 (O(1) space), whereas '(((((((' pushes every character onto the stack, requiring O(N) space."
  },
  {
    id: 11,
    question: "If a string contains ONLY bracket characters and its length N is odd (e.g., 5 or 7), what can we conclude immediately?",
    options: [
      "It must be INVALID, because balanced pairs always come in multiples of 2",
      "It is always VALID if the middle character is '('",
      "It requires O(N^2) stack space to verify",
      "Only '{' brackets can have odd length"
    ],
    answer: "It must be INVALID, because balanced pairs always come in multiples of 2",
    explanation: "Every opener needs exactly one matching closer, so a pure-bracket balanced string must have an even length."
  },
  {
    id: 12,
    question: "What does a Stack Frame (activation record) on the C Call Stack typically store for each active function call?",
    options: [
      "Return address, saved frame/base pointer, function parameters, and local variables",
      "Only the function's source code text in ASCII",
      "Every global variable declared in the entire program",
      "All heap blocks allocated by malloc() across the OS"
    ],
    answer: "Return address, saved frame/base pointer, function parameters, and local variables",
    explanation: "Each function invocation pushes its own activation record containing where to return when done, its local variables, and its arguments."
  },
  {
    id: 13,
    question: "In what order are function call frames pushed onto and popped from the C Call Stack?",
    options: [
      "LIFO (Last-In, First-Out): the most recently called function must finish and return first",
      "FIFO (First-In, First-Out): main() always finishes before its helper functions",
      "Alphabetical order of function names",
      "Random order chosen by the CPU scheduler"
    ],
    answer: "LIFO (Last-In, First-Out): the most recently called function must finish and return first",
    explanation: "If main() calls foo() and foo() calls bar(), bar() must complete and pop its frame before control resumes inside foo()."
  },
  {
    id: 14,
    question: "What is the most common programming mistake that triggers a recursive Stack Overflow in C?",
    options: [
      "Missing or unreachable base case, causing the function to keep pushing frames endlessly",
      "Using printf() inside main()",
      "Freeing a pointer with free(ptr)",
      "Declaring an int variable inside a for loop"
    ],
    answer: "Missing or unreachable base case, causing the function to keep pushing frames endlessly",
    explanation: "Without a reachable stopping condition (base case), recursion never begins unwinding and keeps consuming stack frames until the stack limit is breached."
  },
  {
    id: 15,
    question: "What happens at the Operating System level when a C program's Call Stack overflows past its allocated region?",
    options: [
      "The stack pointer touches the unmapped Guard Page, causing the OS to kill the process with SIGSEGV (Segmentation Fault) or Stack Overflow",
      "The OS silently moves the function frames onto the hard drive and continues normally",
      "The C compiler automatically converts recursion into a while loop at runtime",
      "All local variables become global variables"
    ],
    answer: "The stack pointer touches the unmapped Guard Page, causing the OS to kill the process with SIGSEGV (Segmentation Fault) or Stack Overflow",
    explanation: "Operating systems place a protected guard page right after the thread's stack boundary. Writing into it raises a hardware memory fault."
  },
  {
    id: 16,
    question: "Why does declaring `int arr[10000000];` as a local variable inside a C function often crash immediately before any recursion occurs?",
    options: [
      "A 40 MB local array on the Call Stack exceeds the typical 1 MB to 8 MB default thread stack size",
      "C arrays cannot have more than 100 elements",
      "Local variables are stored inside the CPU instruction cache",
      "The int type is always 64 bytes in C"
    ],
    answer: "A 40 MB local array on the Call Stack exceeds the typical 1 MB to 8 MB default thread stack size",
    explanation: "Large buffers belong on the heap via malloc()/calloc(), because the OS thread stack has a relatively small fixed limit (often ~1-2 MB on Windows, ~8 MB on Linux)."
  },
  {
    id: 17,
    question: "In our C Call Stack simulator, why do we model frames inside a bounded `CallStackSim` struct with `maxFrames` instead of calling an infinite recursive function directly?",
    options: [
      "So we can inspect each frame push, byte count, and exact overflow boundary safely without crashing the process with SIGSEGV",
      "Because C does not allow a function to call itself",
      "Because structs cannot be allocated on the heap",
      "Because recursion only works in Python, not in C"
    ],
    answer: "So we can inspect each frame push, byte count, and exact overflow boundary safely without crashing the process with SIGSEGV",
    explanation: "Simulating the call stack in a bounded struct lets students watch frames build up, measure total bytes, and see the overflow guard catch the breach gracefully."
  },
  {
    id: 18,
    question: "When `recurse(3)` runs with a valid base case `if (n <= 0) return;` and pushes `recurse(3)`, `recurse(2)`, `recurse(1)`, `recurse(0)`, in what order are the frames popped?",
    options: [
      "recurse(0), then recurse(1), then recurse(2), then recurse(3)",
      "recurse(3), then recurse(2), then recurse(1), then recurse(0)",
      "recurse(0) and recurse(3) are popped simultaneously",
      "Frames are never popped once pushed"
    ],
    answer: "recurse(0), then recurse(1), then recurse(2), then recurse(3)",
    explanation: "Unwinding strictly reverses the call order (LIFO): the deepest base-case frame returns first, unwinding back to the original caller."
  },
  {
    id: 19,
    question: "In `CharStack`, why do we initialize `st->top = -1` when creating an empty stack?",
    options: [
      "So the first push increments top to 0 (`st->data[++(st->top)] = ch`), matching 0-based array indexing",
      "Because C arrays start at index -1",
      "Because -1 means the stack is completely full",
      "To force realloc() on the first push"
    ],
    answer: "So the first push increments top to 0 (`st->data[++(st->top)] = ch`), matching 0-based array indexing",
    explanation: "With top = -1 meaning empty, pre-incrementing top lands directly at index 0 for the first item, and `top + 1` always equals the current item count."
  },
  {
    id: 20,
    question: "How should non-bracket characters (like spaces, letters, or '+' in `{a + [b * (c - d)]}`) be handled during Valid Parentheses checking?",
    options: [
      "Skip non-bracket characters and only push/pop when encountering openers or closers",
      "Push every letter and digit onto the stack too",
      "Immediately return false if any space or letter appears",
      "Replace all letters with '(' before scanning"
    ],
    answer: "Skip non-bracket characters and only push/pop when encountering openers or closers",
    explanation: "In compilers and expression checkers, operands and operators do not affect bracket pairing, so ignoring non-delimiter characters validates real math/code expressions."
  },
  {
    id: 21,
    question: "If `pushChar` doubles `capacity` with `realloc()` when `top + 1 >= capacity`, what happens if `realloc()` returns `NULL`?",
    options: [
      "Assigning to a temporary pointer `grown` preserves the original `st->data` pointer so it can still be freed safely without leaking",
      "The original `st->data` pointer is automatically freed by C",
      "Assigning `st->data = realloc(st->data, ...)` directly never causes leaks",
      "The stack continues writing past the end of capacity safely"
    ],
    answer: "Assigning to a temporary pointer `grown` preserves the original `st->data` pointer so it can still be freed safely without leaking",
    explanation: "If realloc() fails, it returns NULL WITHOUT freeing the old block. Saving to `grown` first prevents overwriting and losing the only pointer to `st->data`."
  },
  {
    id: 22,
    question: "Which of the following bracket strings is VALID?",
    options: [
      "'{[()()]}'",
      "'[(])'",
      "'{{}[}'",
      "'][()'"
    ],
    answer: "'{[()()]}'",
    explanation: "In '{[()()]}', each '(' closes with ')' inside '[...]', which closes with ']' inside '{...}', leaving the stack empty at the end."
  },
  {
    id: 23,
    question: "If each stack frame takes 48 bytes and a simulated stack has a 240-byte limit (5 frames), what happens on the 6th recursive call?",
    options: [
      "Stack Overflow occurs because pushing a 6th frame would require 288 bytes, exceeding the 240-byte limit",
      "The 6th frame overwrites main() and succeeds",
      "The frame size shrinks to 8 bytes automatically",
      "The 5th frame is silently deleted to make room"
    ],
    answer: "Stack Overflow occurs because pushing a 6th frame would require 288 bytes, exceeding the 240-byte limit",
    explanation: "5 frames x 48 bytes = 240 bytes (100% full). Attempting a 6th push hits the boundary (`sp + 1 >= maxFrames`) and triggers Stack Overflow."
  },
  {
    id: 24,
    question: "How can a developer eliminate Call Stack Overflow risk when converting a deep linear recursion (like DFS on a 1,000,000-node linked list) in C?",
    options: [
      "Rewrite the recursion as an iterative loop using an explicit heap-allocated stack (`malloc`)",
      "Pass more parameters to the recursive function",
      "Declare a larger array inside the recursive function",
      "Remove the base case so the function runs faster"
    ],
    answer: "Rewrite the recursion as an iterative loop using an explicit heap-allocated stack (`malloc`)",
    explanation: "The heap can grow to gigabytes of available RAM, whereas the OS call stack is typically capped at a few megabytes. Explicit heap stacks prevent stack overflow on deep inputs."
  },
  {
    id: 25,
    question: "Why does `matchesPair('(', ']')` return false even though both are brackets?",
    options: [
      "Parentheses '(' must close with ')', whereas ']' only closes square brackets '['",
      "ASCII value of '(' is smaller than ']'",
      "Square brackets have higher precedence than parentheses in C",
      "The stack only allows one bracket type per program"
    ],
    answer: "Parentheses '(' must close with ')', whereas ']' only closes square brackets '['",
    explanation: "Bracket verification enforces both LIFO order and exact delimiter type matching: `()` , `[]` , and `{}`."
  }
];

export default questions;
