const questions = [
  {
    id: 1,
    question: "According to the C Standard, how is the array subscript expression E1[E2] formally defined?",
    options: [
      "(*((E1) + (E2)))",
      "((E1) * sizeof(E2))",
      "(*((E1) - (E2)))",
      "&((E1) + (E2))"
    ],
    answer: "(*((E1) + (E2)))",
    explanation: "ISO C defines E1[E2] identically as (*((E1) + (E2))), which is why subscripting translates directly into pointer addition and dereferencing."
  },
  {
    id: 2,
    question: "Why is i[arr] valid C syntax that evaluates to the exact same element as arr[i]?",
    options: [
      "Because addition in *(arr + i) is commutative, so *(i + arr) equals i[arr]",
      "Because C creates a reverse lookup table for every integer variable",
      "Because i automatically decays into an array pointer when placed first",
      "Because GCC converts all integers into pointers during optimization"
    ],
    answer: "Because addition in *(arr + i) is commutative, so *(i + arr) equals i[arr]",
    explanation: "arr[i] expands to *(arr + i), which equals *(i + arr) by commutativity of pointer-integer addition, which matches the definition of i[arr]."
  },
  {
    id: 3,
    question: "Suppose int arr[5] = {10, 20, 30, 40, 50}; starts at address 0x1000 and sizeof(int) is 4. What address does (arr + 3) compute?",
    options: [
      "0x1003",
      "0x100C",
      "0x1012",
      "0x1008"
    ],
    answer: "0x100C",
    explanation: "Pointer addition scales the integer by sizeof(int): 0x1000 + 3 * 4 = 0x1000 + 12 = 0x100C in hexadecimal."
  },
  {
    id: 4,
    question: "What will `printf(\"%d\", 2[arr]);` print for `int arr[] = {5, 15, 25, 35};`?",
    options: [
      "15",
      "25",
      "2",
      "Compile-time syntax error"
    ],
    answer: "25",
    explanation: "2[arr] lowers to *(2 + arr), which is *(arr + 2), i.e., arr[2] = 25."
  },
  {
    id: 5,
    question: "What is the key difference between `*(arr + 2)` and `*arr + 2` when `int arr[] = {10, 50, 90};`?",
    options: [
      "*(arr + 2) gives 90, whereas *arr + 2 gives 12",
      "Both expressions evaluate to 90",
      "*arr + 2 causes a compile error because * cannot precede arr",
      "*(arr + 2) gives 12, whereas *arr + 2 gives 90"
    ],
    answer: "*(arr + 2) gives 90, whereas *arr + 2 gives 12",
    explanation: "Unary `*` has higher precedence than `+`, so `*arr + 2` parses as `(*arr) + 2` = `10 + 2` = `12`, while `*(arr + 2)` accesses `arr[2]` = `90`."
  },
  {
    id: 6,
    question: "Can `2[arr] = 100;` be used on the left-hand side of an assignment in C?",
    options: [
      "Yes, because *(2 + arr) is a modifiable lvalue representing arr[2]",
      "No, because an integer literal cannot start an lvalue",
      "Only if `arr` is allocated with malloc",
      "Only in C++, not in standard C"
    ],
    answer: "Yes, because *(2 + arr) is a modifiable lvalue representing arr[2]",
    explanation: "Since `2[arr]` is identical to `*(2 + arr)`, and dereferencing a non-const `int *` produces a modifiable lvalue, `2[arr] = 100;` modifies `arr[2]`."
  },
  {
    id: 7,
    question: "What happens if `arr` is `double arr[4]` (sizeof(double) = 8) at 0x2000 and you evaluate `*(2 + arr)`?",
    options: [
      "Reads 8 bytes from address 0x2010",
      "Reads 8 bytes from address 0x2002",
      "Reads 4 bytes from address 0x2008",
      "Fails to compile because `double *` cannot be added on the right"
    ],
    answer: "Reads 8 bytes from address 0x2010",
    explanation: "Pointer arithmetic scales by the pointed-to type size: `0x2000 + 2 * 8 = 0x2000 + 16 = 0x2010`."
  },
  {
    id: 8,
    question: "In which two common expressions does an array name `arr` NOT decay into a pointer to its first element?",
    options: [
      "sizeof(arr) and &arr",
      "arr + 1 and arr[0]",
      "*(arr + 1) and 1[arr]",
      "Passing arr to a function and assigning `int *p = arr`"
    ],
    answer: "sizeof(arr) and &arr",
    explanation: "`sizeof(arr)` yields the full byte size of the array, and `&arr` yields a pointer to the whole array (`int (*)[N]`) rather than `int *`."
  },
  {
    id: 9,
    question: "Given `int arr[5]` at 0x1000 (with 4-byte ints), what are `(arr + 1)` and `(&arr + 1)` respectively?",
    options: [
      "0x1004 and 0x1014",
      "0x1004 and 0x1004",
      "0x1001 and 0x1005",
      "0x1014 and 0x1004"
    ],
    answer: "0x1004 and 0x1014",
    explanation: "`arr` decays to `int *` (+4 bytes -> 0x1004), while `&arr` has type `int (*)[5]` (+20 bytes = +0x14 -> 0x1014)."
  },
  {
    id: 10,
    question: "Why does `arr++` fail to compile when `int arr[5]` is an array, while `int *p = arr; p++;` succeeds?",
    options: [
      "An array name decays to a non-modifiable address value (not a modifiable lvalue), whereas `p` is a pointer variable",
      "C forbids incrementing integers stored inside arrays",
      "`arr` is always stored in read-only ROM",
      "`++` has lower precedence than array decay"
    ],
    answer: "An array name decays to a non-modifiable address value (not a modifiable lvalue), whereas `p` is a pointer variable",
    explanation: "`arr` represents a fixed block of storage, so you cannot reassign its base address. `p` is a distinct pointer variable holding a copy of that address."
  },
  {
    id: 11,
    question: "Do `arr[i]`, `*(arr + i)`, `*(i + arr)`, and `i[arr]` differ in runtime time complexity?",
    options: [
      "No, all four compile to the exact same O(1) base-plus-scaled-offset instruction",
      "Yes, `*(arr + i)` is faster than `arr[i]` at runtime",
      "Yes, `i[arr]` takes O(i) time because it starts from `i`",
      "Yes, `arr[i]` requires an extra function call"
    ],
    answer: "No, all four compile to the exact same O(1) base-plus-scaled-offset instruction",
    explanation: "Because `[]` is purely compile-time syntactic sugar, the generated assembly and O(1) runtime cost are identical for all four forms."
  },
  {
    id: 12,
    question: "What does `int *p = arr + 3; printf(\"%d\", p[-2]);` print for `int arr[] = {10, 20, 30, 40, 50};`?",
    options: [
      "20",
      "30",
      "10",
      "Always crashes with a segmentation fault"
    ],
    answer: "20",
    explanation: "`p` points to `arr[3]` (40). `p[-2]` expands to `*(p + (-2))` = `*(arr + 3 - 2)` = `arr[1]` = `20`, which is valid since it stays inside `arr`."
  },
  {
    id: 13,
    question: "Is the expression `(-1)[p]` valid if `int *p = &arr[2]` inside `int arr[] = {10, 20, 30, 40};`?",
    options: [
      "Yes, it evaluates to *((-1) + p) which is arr[1] = 20",
      "No, negative indices are always syntax errors in C",
      "No, negative numbers cannot precede `[`",
      "Yes, and it evaluates to arr[3] = 40"
    ],
    answer: "Yes, it evaluates to *((-1) + p) which is arr[1] = 20",
    explanation: "`(-1)[p]` expands to `*(-1 + p)` = `*(p - 1)` = `arr[1]` = 20. Since `&arr[1]` is within the same array, it is completely well-defined."
  },
  {
    id: 14,
    question: "Given `int *heapArr = malloc(5 * sizeof(int));`, which of the following accesses index 4?",
    options: [
      "All of: heapArr[4], *(heapArr + 4), *(4 + heapArr), and 4[heapArr]",
      "Only heapArr[4] because heap memory does not support pointer arithmetic",
      "Only *(heapArr + 4) because malloc returns a pointer, not an array",
      "None, because `4[heapArr]` only works on stack arrays"
    ],
    answer: "All of: heapArr[4], *(heapArr + 4), *(4 + heapArr), and 4[heapArr]",
    explanation: "Because `E1[E2]` works whenever one operand is a pointer (`int *`), all four forms work identically on heap pointers from `malloc`."
  },
  {
    id: 15,
    question: "What happens if you try to compile `void *vp = arr; int x = *(vp + 1);` under strict standard C?",
    options: [
      "Compile error, because `void` is an incomplete type with no defined sizeof for scaling",
      "It always adds 4 bytes automatically",
      "It reads 1 byte safely in ISO C",
      "It converts `vp` to `int *` at runtime"
    ],
    answer: "Compile error, because `void` is an incomplete type with no defined sizeof for scaling",
    explanation: "Standard ISO C requires a pointer to a complete object type to scale `+ 1` by `sizeof(*ptr)`. (`-Wpointer-arith` flags GCC's non-standard `void *` extension too)."
  },
  {
    id: 16,
    question: "If `int *p = &arr[1]` and `int *q = &arr[4]`, what is `q - p`?",
    options: [
      "3 (the number of int elements between p and q)",
      "12 (the number of bytes between p and q)",
      "Compile error, because pointers cannot be subtracted",
      "A new pointer pointing to arr[3]"
    ],
    answer: "3 (the number of int elements between p and q)",
    explanation: "Subtracting two pointers into the same array returns a `ptrdiff_t` representing the element count `(addr_q - addr_p) / sizeof(int)`, which is 3."
  },
  {
    id: 17,
    question: "Can you write `*(p + q)` where both `p` and `q` are `int *` pointers?",
    options: [
      "No, adding two pointers is illegal in C",
      "Yes, it averages the two memory addresses",
      "Yes, it computes the byte sum of both addresses",
      "Yes, if both point into the same malloc block"
    ],
    answer: "No, adding two pointers is illegal in C",
    explanation: "In C, you can add a pointer and an integer (`p + i` or `i + p`), or subtract two pointers (`q - p`), but you can never add two pointers (`p + q`)."
  },
  {
    id: 18,
    question: "What does `\"Barrackpore\"[4]` evaluate to in C?",
    options: [
      "'a'",
      "'r'",
      "'c'",
      "Compile error because string literals cannot be subscripted"
    ],
    answer: "'a'",
    explanation: "A string literal decays to `const char *`. Index 0='B', 1='a', 2='r', 3='r', 4='a'. Even `4[\"Barrackpore\"]` evaluates to `'a'`!"
  },
  {
    id: 19,
    question: "In the expression `2[\"ABCD\"]`, what is the resulting character?",
    options: [
      "'C'",
      "'B'",
      "'D'",
      "Undefined Behavior"
    ],
    answer: "'C'",
    explanation: "`2[\"ABCD\"]` lowers to `*(2 + \"ABCD\")`, which accesses index 2 of the string literal: 'A'(0), 'B'(1), 'C'(2)."
  },
  {
    id: 20,
    question: "Inside a function `void printSizes(int arr[])`, what does `sizeof(arr)` return on a 64-bit system?",
    options: [
      "8 bytes (the size of an int * pointer, due to parameter decay)",
      "The total bytes of the caller's array",
      "4 bytes always, regardless of architecture",
      "Compile error because `[]` has no bound"
    ],
    answer: "8 bytes (the size of an int * pointer, due to parameter decay)",
    explanation: "In C function parameters, `int arr[]` is silently adjusted by the compiler to `int *arr`, so `sizeof(arr)` measures the pointer (8 bytes on 64-bit), not the array."
  },
  {
    id: 21,
    question: "If `struct Student { int id; double gpa; } s[3];` has size 16 bytes per struct at 0x5000, what address does `1 + s` point to?",
    options: [
      "0x5010",
      "0x5001",
      "0x5004",
      "0x5008"
    ],
    answer: "0x5010",
    explanation: "Adding 1 to `s` adds `1 * sizeof(struct Student)` = `16` bytes (`0x10` in hex), giving `0x5000 + 0x10 = 0x5010`."
  },
  {
    id: 22,
    question: "Which statement best describes why `*(arr + i)` works identically when `i` is a `size_t` or `long` vs `int`?",
    options: [
      "C allows any integer type to be added to a pointer, multiplying it by sizeof(*arr)",
      "The compiler converts `arr` into `size_t` before addition",
      "Only signed `int` triggers scaling; `size_t` adds raw bytes",
      "`i[arr]` fails when `i` is `size_t`"
    ],
    answer: "C allows any integer type to be added to a pointer, multiplying it by sizeof(*arr)",
    explanation: "Any integer type (`int`, `long`, `size_t`, `ptrdiff_t`) added to an object pointer scales by `sizeof(*ptr)`."
  },
  {
    id: 23,
    question: "What is the value of `*(arr + 1) + *(1 + arr)` if `int arr[] = {10, 25, 40};`?",
    options: [
      "50",
      "20",
      "35",
      "80"
    ],
    answer: "50",
    explanation: "Both `*(arr + 1)` and `*(1 + arr)` access `arr[1]`, which is `25`. Therefore `25 + 25 = 50`."
  },
  {
    id: 24,
    question: "Is computing `int *end = arr + 5;` for `int arr[5]` allowed by the C Standard?",
    options: [
      "Yes, forming a one-past-the-end pointer is legal as long as you never dereference `*end`",
      "No, even computing `arr + 5` without dereferencing causes a crash",
      "Yes, and dereferencing `*end` safely returns 0",
      "Only if `arr` is declared static"
    ],
    answer: "Yes, forming a one-past-the-end pointer is legal as long as you never dereference `*end`",
    explanation: "C explicitly permits forming a pointer one element past the end of an array (often used as a loop sentinel `p < arr + n`), provided you do not dereference it."
  },
  {
    id: 25,
    question: "In Sukanta Sir's Barrackpore lab rule, why should production code avoid writing `i[arr]` even though it is 100% legal C?",
    options: [
      "It severely hurts code readability and confuses teammates, even though the compiled machine code is identical",
      "It uses twice as much stack memory as `arr[i]`",
      "Modern C23 compilers disable `i[arr]` by default",
      "It disables CPU cache prefetching"
    ],
    answer: "It severely hurts code readability and confuses teammates, even though the compiled machine code is identical",
    explanation: "`i[arr]` proves you understand C's `E1[E2] == *(E1 + E2)` rule, but clean software engineering favors `arr[i]` for immediate human clarity."
  }
];

export default questions;
