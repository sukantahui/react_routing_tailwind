// Data for Topics 0..6 of CBSE Class 11 CS (083) Module 005_002: Python Lists

export const LIST_TOPICS_PART_1 = [
  // =========================================================================
  // TOPIC 0: List Concept
  // =========================================================================
  {
    topicIndex: 0,
    badge: "Mutable Containers",
    title: "List Concept: Ordered Sequence, Heterogeneous Elements, Dynamic Resizing & Nested Lists",
    subtitle:
      "Understand Python lists as ordered, mutable, dynamically sized reference containers capable of storing mixed types and nested 2D structures.",
    analogyTitle: "An Expandable Binder of Mixed Index Cards",
    analogyBody:
      "Unlike a rigid fixed-type array in C/C++, a Python list is like a ring binder holding references (slots) to any object—integers, strings, floats, booleans, or even smaller binders (nested lists)! You can add or remove pages anytime without recreating the binder.",
    rulesTable: {
      headers: ["Property", "Python List Behaviour", "Example", "Compare vs String"],
      rows: [
        ["Ordered Sequence", "Preserves insertion order with index 0..n-1", "[10, 20] != [20, 10]", "Both are ordered"],
        ["Heterogeneous", "Can mix int, str, float, list together", "[101, 'Asha', 94.5]", "Strings hold characters only"],
        ["Mutable & Dynamic", "Modify items or grow/shrink in-place", "L[0] = 99; L.append(50)", "Strings are immutable"],
        ["Nested (2D Lists)", "Lists inside a list form matrices", "M = [[1, 2], [3, 4]]", "Access via M[row][col]"]
      ]
    },
    codeTitle: "Ordered, Heterogeneous & 2D Nested Lists Demo",
    codeCaption: "Inspect len() of nested lists and verify that list identity id() stays unchanged during in-place growth.",
    codeFilename: "topic0_list_concept.py",
    pythonCode: `# 1. Heterogeneous student record list
student = [101, "Ananya Sen", 95.4, True, ["CS", "Math"]]
print("Student record:", student)
print("Outer len:", len(student))          # 5 (inner list counts as ONE item!)
print("Nested subject:", student[4][0])    # 'CS'

# 2. Ordered check
print("[1, 2] == [2, 1]:", [1, 2] == [2, 1])  # False

# 3. Dynamic resizing keeps SAME memory id()
marks = [75, 80]
print("Before append id:", id(marks))
marks.append(90)
print("After append  id:", id(marks), "| marks:", marks)`,
    pitfalls: [
      "Thinking len([10, [20, 30, 40]]) is 4 — WRONG! The nested list [20, 30, 40] is ONE element at index 1, so outer len() is 2.",
      "Writing student[4, 0] to access nested elements — Python raises TypeError; you MUST chain brackets: student[4][0].",
      "Assuming lists only store numbers like fixed math vectors — Python lists can hold any mix of objects."
    ],
    bestPractices: [
      "Remember id(L) stays the SAME when you mutate L with append(), insert(), or L[i] = val.",
      "Represent 2D tables or matrices as lists of row-lists: matrix[row][col].",
      "Use len(matrix) for row count and len(matrix[0]) for column count."
    ],
    questions: [
      {
        question: "Find the output: L = [10, [20, 30], ['a', 'b', 'c']]; print(len(L), L[2][1])",
        answer: "3 b",
        level: "basic",
        hint: "Count top-level elements of L; then index element 2's offset 1.",
        explanation: "L has 3 top-level items: 10, [20, 30], and ['a', 'b', 'c']. L[2][1] accesses index 1 of ['a', 'b', 'c'] -> 'b'."
      },
      {
        question: "Why does L[1, 0] fail on a nested list L = [[1, 2], [3, 4]]?",
        answer: "TypeError: list indices must be integers or slices, not tuple",
        level: "moderate",
        explanation: "1, 0 inside brackets forms a tuple (1, 0). Use L[1][0] for two-dimensional indexing."
      },
      {
        question: "Does id(L) change when executing L.append(50) on L = [10, 20]?",
        answer: "No! id(L) stays identical because lists mutate in place.",
        level: "basic",
        explanation: "Unlike immutable strings (where += rebinds a new object), list mutators update the existing list container in memory."
      },
      {
        question: "Compare: [1, 2, 3] == [3, 2, 1]. What is printed and why?",
        answer: "False, because lists are ordered sequences.",
        level: "basic",
        explanation: "Element-by-element equality checks position 0 first (1 != 3)."
      },
      {
        question: "Given M = [[5, 6], [7, 8, 9]], what is len(M[1])?",
        answer: "3",
        level: "basic",
        explanation: "Python nested lists can be jagged (rows of unequal lengths); M[1] is [7, 8, 9] with length 3."
      },
      {
        question: "State two key differences between a Python string and a Python list.",
        answer: "1. Lists are mutable (L[0]=x works) while strings are immutable (s[0]=x raises TypeError). 2. Lists hold heterogeneous objects while strings hold Unicode characters.",
        level: "moderate",
        explanation: "These two properties (mutability and heterogeneity) are standard CBSE board theory points."
      }
    ],
    noteText: `TOPIC 0: LIST CONCEPT & PROPERTIES
==================================
- List = Ordered, Mutable, Heterogeneous, Dynamically-Sized Sequence.
- Empty list: [] or list().
- Nested list: L = [[10, 20], [30, 40]] -> Access via L[row][col].
- len(L) counts top-level elements only (nested sublists count as 1 item).
- Mutating methods modify L in-place without changing id(L).`
  },

  // =========================================================================
  // TOPIC 1: Creating Lists
  // =========================================================================
  {
    topicIndex: 1,
    badge: "List Creation",
    title: "Creating Lists: Literals [], list() Constructor, range() & Repetition",
    subtitle:
      "Master all Python list creation patterns—empty lists, iterable unpacking via list(), numeric series with list(range()), eval/input parsing, and nested * reference traps.",
    analogyTitle: "Factory Stamping vs Cloning the Same Clipboard",
    analogyBody:
      "[0] * 4 stamps 4 independent immutable zeros [0, 0, 0, 0]. However, [[0] * 2] * 3 makes 3 references pointing to the EXACT SAME inner list! Mutating grid[0][0] accidentally changes all 3 rows at once—always use list comprehension for nested 2D initialization!",
    rulesTable: {
      headers: ["Method", "Code Example", "Created List", "Exam Watchout"],
      rows: [
        ["Empty Literal / Cast", "a = []; b = list()", "[]", "bool([]) evaluates to False"],
        ["list(str)", "list(\"CBSE\")", "['C', 'B', 'S', 'E']", "list(123) raises TypeError (int not iterable!)"],
        ["list(range(...))", "list(range(1, 10, 2))", "[1, 3, 5, 7, 9]", "Stop bound 10 excluded"],
        ["1D Repetition", "[0] * 4", "[0, 0, 0, 0]", "Safe for immutable ints/strings"],
        ["Nested Safe Init", "[[0]*2 for _ in range(3)]", "3 independent [0,0] rows", "NEVER use [[0]*2]*3 for 2D!"]
      ]
    },
    codeTitle: "All Python List Creation Patterns & Nested Repetition Trap",
    codeCaption: "Compare list(iterable), list(range()), and safe vs buggy 2D list construction.",
    codeFilename: "topic1_creating_lists.py",
    pythonCode: `# 1. Literals & constructors
empty = []
from_str = list("PYTHON")
from_tup = list((10, 20, 30))
print("From string:", from_str)
print("From tuple :", from_tup)

# 2. Generating integer progressions
countdown = list(range(5, 0, -1))
print("Countdown:", countdown)

# 3. 1D repetition is safe for numbers
zeros = [0] * 5
zeros[2] = 99
print("Safe 1D repeat:", zeros)

# 4. 2D nested repetition TRAP!
bad_grid = [[0] * 2] * 3
bad_grid[0][0] = 7
print("BUGGY [[0]*2]*3:", bad_grid)  # [[7, 0], [7, 0], [7, 0]]!

good_grid = [[0] * 2 for _ in range(3)]
good_grid[0][0] = 7
print("SAFE comprehension:", good_grid) # [[7, 0], [0, 0], [0, 0]]`,
    pitfalls: [
      "Calling list(1234) expecting [1, 2, 3, 4] — integers are NOT iterable! Raises TypeError: 'int' object is not iterable.",
      "Writing M = [[0]*3]*3 for a 3x3 matrix — modifying M[0][1] changes all 3 rows simultaneously because they share the same inner list reference!",
      "Expecting list(input('Enter numbers: ')) when typing '123' to give [1, 2, 3] — it produces strings ['1', '2', '3']!"
    ],
    bestPractices: [
      "Always create fresh 2D matrices via [[0] * cols for _ in range(rows)].",
      "Use list(range(start, stop, step)) whenever a quick sequence of numbers is needed.",
      "Use [int(x) for x in input().split()] to read space-separated integer lists cleanly."
    ],
    questions: [
      {
        question: "What is the exact output of:\nprint(list(\"AB\") + list(range(2, 6, 2)))",
        answer: "['A', 'B', 2, 4]",
        level: "basic",
        hint: "list('AB') unpacks characters; range(2, 6, 2) excludes 6.",
        explanation: "list('AB') is ['A', 'B']; list(range(2, 6, 2)) is [2, 4]. Concatenating gives ['A', 'B', 2, 4]."
      },
      {
        question: "What happens on running: x = list(456)?",
        answer: "TypeError: 'int' object is not iterable",
        level: "basic",
        explanation: "list() requires an iterable (str, tuple, range, dict, set, or list); integers cannot be iterated directly."
      },
      {
        question: "Predict the output:\ng = [[1, 2]] * 2\ng[1][0] = 99\nprint(g)",
        answer: "[[99, 2], [99, 2]]",
        level: "advanced",
        hint: "* repeats the reference to the same inner [1, 2] list object.",
        explanation: "Both g[0] and g[1] point to the single inner list [1, 2], so mutating g[1][0] also appears at g[0][0]."
      },
      {
        question: "Write a list expression using range() to produce [10, 8, 6, 4, 2].",
        answer: "list(range(10, 0, -2))",
        level: "basic",
        explanation: "Start at 10, stop before 0 (so 2 is included), step -2."
      },
      {
        question: "What is bool([0]) vs bool([])?",
        answer: "True and False respectively.",
        level: "moderate",
        explanation: "Only the empty list [] (length 0) is falsy. [0] has length 1, so it is truthy!"
      },
      {
        question: "Predict output: print(list(\"\"))",
        answer: "[]",
        level: "basic",
        explanation: "Converting an empty string via list() produces an empty list []."
      }
    ],
    noteText: `TOPIC 1: CREATING LISTS
=======================
- Empty list  : [] or list()
- From str    : list("ABC") -> ['A', 'B', 'C']
- From range  : list(range(start, stop, step))
- Repetition  : [val] * n (Safe ONLY for immutable items like int/str)
- 2D Matrix Safe Init: [[0]*cols for _ in range(rows)] (Avoid [[0]*cols]*rows!)`
  },

  // =========================================================================
  // TOPIC 2: Indexing & Slicing on Lists
  // =========================================================================
  {
    topicIndex: 2,
    badge: "Indexing & Slicing",
    title: "Indexing, Negative Indexing & Slicing on Lists (Sub-Lists & Slice Assignment)",
    subtitle:
      "Distinguish single-element indexing (returns element, raises IndexError out of range) from slicing (returns NEW sub-list, clamps bounds silently, supports L[::-1]).",
    analogyTitle: "Fetching One Item vs Copying Selected Slots into a New Tray",
    analogyBody:
      "Notice the output type difference in CBSE exams! L[1] extracts the item itself (say 20), whereas L[1:2] ALWAYS returns a LIST wrapper containing that item ([20])! Plus, L[:] creates an independent shallow copy of the entire list.",
    rulesTable: {
      headers: ["Expression (L = [10, 20, 30, 40, 50])", "Result", "Type Returned", "Key Rule"],
      rows: [
        ["L[1]  and  L[-2]", "20 and 40", "Element (int)", "Raises IndexError if out of bounds"],
        ["L[1:4]", "[20, 30, 40]", "list (new copy)", "Stop index 4 excluded"],
        ["L[1:2]", "[20]", "list (1-element)", "Slicing ALWAYS returns a list!"],
        ["L[::-1]", "[50, 40, 30, 20, 10]", "list (new reversed)", "Original L unchanged"],
        ["L[10:20]", "[]", "list (empty)", "Slicing NEVER raises IndexError!"]
      ]
    },
    codeTitle: "List Indexing vs Sub-List Slicing & Negative Step Tracing",
    codeCaption: "Compare return types of single indexing vs slicing, negative indices, and full copy L[:].",
    codeFilename: "topic2_indexing_slicing.py",
    pythonCode: `L = [10, 20, 30, 40, 50, 60]

print("L[2]    :", L[2], "| L[-1]:", L[-1])
print("L[1:2]  :", L[1:2], "| type:", type(L[1:2]).__name__)
print("L[::2]  :", L[::2])       # [10, 30, 50]
print("L[-3:]  :", L[-3:])      # [40, 50, 60]
print("L[::-1] :", L[::-1])     # Reversed copy; L unchanged!
print("L[4:1:-1]:", L[4:1:-1])  # [50, 40, 30]
print("L[99:]  :", L[99:])      # [] (safe clamp!)

# Independent shallow copy using full slice L[:]
copy_L = L[:]
copy_L[0] = 999
print("Original L:", L)
print("Slice copy:", copy_L)`,
    pitfalls: [
      "Expecting L[2:3] to return 30 instead of [30] — a slice of a list is ALWAYS a list, even when only 1 item is selected!",
      "Expecting L[-1:2] (with default positive step +1) to return items — start is index 5, stop is 2, step +1 walks right -> empty list [].",
      "Assuming L[::-1] reverses L in-place — WRONG! L[::-1] creates a new reversed list and leaves original L untouched."
    ],
    bestPractices: [
      "Use L[:] to quickly duplicate a flat 1D list so edits don't mutate the original.",
      "Convert negative bounds to positive indices first when tracing multi-step slices like L[-2:-5:-1].",
      "Always check len(L) before indexing L[-1] or L[0] on user-supplied lists."
    ],
    questions: [
      {
        question: "Given L = [5, 10, 15, 20, 25], find output:\nprint(L[1:4:2], L[-1:-4:-1], L[2:3])",
        answer: "[10, 20] [25, 20, 15] [15]",
        level: "moderate",
        hint: "Even a 1-element slice [2:3] wraps in [].",
        explanation: "L[1:4:2] picks indices 1,3 -> [10,20]. L[-1:-4:-1] walks indices 4,3,2 -> [25,20,15]. L[2:3] picks index 2 as a list -> [15]."
      },
      {
        question: "What does L[100] vs L[100:200] produce on L = [1, 2, 3]?",
        answer: "L[100] raises IndexError; L[100:200] returns [].",
        level: "basic",
        explanation: "Direct indexing enforces exact bounds; slicing safely clamps out-of-range bounds."
      },
      {
        question: "Predict the output:\na = [1, 2, 3, 4]\nb = a[::-1]\nprint(a[0], b[0])",
        answer: "1 4",
        level: "basic",
        explanation: "a[::-1] creates a new reversed list without modifying a."
      },
      {
        question: "If L = [10, 20, 30, 40], what is L[:-1] + L[-1:]?",
        answer: "[10, 20, 30, 40]",
        level: "moderate",
        explanation: "L[:-1] is [10, 20, 30] and L[-1:] is [40]; concatenating reconstructs L."
      },
      {
        question: "What error occurs on [1, 2, 3][::0]?",
        answer: "ValueError: slice step cannot be zero",
        level: "basic",
        explanation: "Slice step 0 is disallowed in Python."
      },
      {
        question: "Evaluate L = [2, 4, 6, 8]; print(type(L[-1]) == type(L[-1:]))",
        answer: "False (int vs list)",
        level: "moderate",
        explanation: "L[-1] is integer 8, whereas L[-1:] is a list [8]."
      }
    ],
    noteText: `TOPIC 2: INDEXING & SLICING ON LISTS
======================================
- L[i]         -> Single item at index i (IndexError if out of range)
- L[start:stop:step] -> ALWAYS returns a NEW list!
- L[:]         -> Shallow copy of flat list
- L[::-1]      -> Reversed copy (original unchanged)
- Out-of-bounds slices clamp silently to [] or ends (no IndexError)`
  },

  // =========================================================================
  // TOPIC 3: Mutability of Lists
  // =========================================================================
  {
    topicIndex: 3,
    badge: "In-Place Mutability",
    title: "Mutability of Lists: Item Assignment L[i] = val & Slice Replacement L[1:3] = [...]",
    subtitle:
      "Master in-place item updates, resizing lists via slice assignment (shrinking, growing, inserting), and avoiding aliasing bugs (B = A vs B = A[:]).",
    analogyTitle: "Two Name Tags on the Same Whiteboard (Aliasing) vs Two Copies",
    analogyBody:
      "If you write B = A for a list, BOTH variables point to the EXACT SAME list object (id(A) == id(B))—changing B[0] secretly changes A[0]! Plus, slice assignment L[1:3] = [10, 20, 30, 40] lets Python grow or shrink a list right in the middle!",
    rulesTable: {
      headers: ["Mutation Syntax (L = [10, 20, 30, 40])", "Resulting L", "Rule / Watchout"],
      rows: [
        ["L[1] = 99", "[10, 99, 30, 40]", "Index must exist (L[4]=99 raises IndexError!)"],
        ["L[1:3] = [7, 8, 9]", "[10, 7, 8, 9, 40]", "Contiguous slice replacement CAN change len(L)!"],
        ["L[1:3] = []", "[10, 40]", "Assigning [] deletes the slice cleanly"],
        ["L[::2] = [1, 2]", "[1, 20, 2, 40]", "Extended slice (step != 1) MUST match exact length!"],
        ["B = A vs B = A.copy()", "Alias vs Independent Copy", "A is B is True for alias; False for .copy()"]
      ]
    },
    codeTitle: "Item Mutation, Resizing Slice Assignment & Aliasing Trap",
    codeCaption: "Demonstrating contiguous resizing, extended slice length rules, and A is B aliasing check.",
    codeFilename: "topic3_mutability.py",
    pythonCode: `# 1. Item assignment & slice replacement resizing
L = [10, 20, 30, 40]
L[1:3] = [200, 250, 300]   # Replaces 2 elements with 3 elements!
print("After grow slice :", L)

L[1:4] = []                # Removes those 3 elements cleanly
print("After empty slice:", L)

# 2. Extended slice (step != 1) requires exact matching length!
nums = [1, 2, 3, 4]
nums[::2] = [10, 30]
print("Extended slice ok:", nums)

# 3. ALIASING TRAP: B = A shares same object!
A = [5, 10, 15]
B = A
B[0] = 999
print("Alias check -> A:", A, "| B:", B, "| A is B:", A is B)

# Safe copy:
C = A.copy()
C[0] = 1
print("Safe copy   -> A:", A, "| C:", C, "| A is C:", A is C)`,
    pitfalls: [
      "Assigning B = A assuming B is a backup copy — ANY in-place edit to B immediately mutates A too!",
      "Writing L[1:3] = 99 (non-iterable int on right-hand side) — raises TypeError: can only assign an iterable to a slice!",
      "Assigning mismatched length to an extended slice like L[::2] = [99] — raises ValueError!"
    ],
    bestPractices: [
      "Always copy flat lists with L.copy(), list(L), or L[:] before passing them to functions that mutate lists.",
      "Keep right-hand side of slice assignment as an iterable (e.g., L[1:3] = [99]).",
      "Check 'A is B' during debugging if unexpected list changes occur."
    ],
    questions: [
      {
        question: "Predict the output:\nA = [1, 2, 3]\nB = A\nB[1] = 50\nprint(A)",
        answer: "[1, 50, 3]",
        level: "basic",
        hint: "B = A creates an alias pointing to the exact same list.",
        explanation: "Because lists are mutable and B points to A's object, B[1] = 50 changes A[1] as well."
      },
      {
        question: "Find the output:\nL = [10, 20, 30, 40]\nL[1:3] = [99]\nprint(L)",
        answer: "[10, 99, 40]",
        level: "moderate",
        explanation: "Indices 1 and 2 ([20, 30]) are replaced by [99], shrinking the list length to 3."
      },
      {
        question: "What error occurs when running: L = [1, 2, 3]; L[1:2] = 99?",
        answer: "TypeError: must assign iterable to extended slice / can only assign an iterable",
        level: "moderate",
        explanation: "Slice assignment expects an iterable on the right side (should be L[1:2] = [99])."
      },
      {
        question: "Trace:\nX = [2, 4, 6, 8]\nX[2:2] = [5]\nprint(X)",
        answer: "[2, 4, 5, 6, 8]",
        level: "advanced",
        explanation: "Zero-width slice [2:2] inserts elements from [5] at index 2 without removing anything."
      },
      {
        question: "Why does L = [1, 2, 3, 4]; L[::2] = [9] raise a ValueError?",
        answer: "Extended slice L[::2] selects 2 slots (indices 0 and 2), so Python requires exactly 2 replacement items.",
        level: "advanced",
        explanation: "Only contiguous slices (step == 1) can resize a list."
      },
      {
        question: "What is printed by:\nL = [1, 2, 3]; M = L[:]; M[0] = 9; print(L[0], M[0])",
        answer: "1 9",
        level: "basic",
        explanation: "L[:] creates a separate copy, so mutating M leaves L untouched."
      }
    ],
    noteText: `TOPIC 3: LIST MUTABILITY & SLICE ASSIGNMENT
===========================================
- L[i] = val        : Updates existing slot i in-place
- L[start:stop] = [...] : Can grow, shrink, or delete ([] replaces slice)
- L[::2] = [...]    : Extended slice MUST have matching length
- Aliasing B = A    : Shares SAME list (A is B is True)
- Copying  B = A[:] : Creates NEW list (A is B is False)`
  },

  // =========================================================================
  // TOPIC 4: List Operators
  // =========================================================================
  {
    topicIndex: 4,
    badge: "List Operators",
    title: "List Operators: Concatenation (+), Replication (*), Membership (in) & Comparison",
    subtitle:
      "Distinguish + (new list, requires list+list) from += (extends in-place!), trace nested membership checks, and predict lexicographical comparisons.",
    analogyTitle: "Strict Type Doors and Element-by-Element Judges",
    analogyBody:
      "Just like strings, [1, 2] + 3 crashes (TypeError: must be list + list). Watch out for L += [3] vs L = L + [3]: += calls extend() IN-PLACE (keeping the same id!), whereas L = L + [3] makes a brand-new list! And comparison [1, 99] > [2, 0] stops immediately at index 0!",
    rulesTable: {
      headers: ["Operator", "Operands / Behaviour", "Example", "CBSE Trap Watch"],
      rows: [
        ["+", "list + list -> NEW list", "[1, 2] + [3] -> [1, 2, 3]", "[1, 2] + 3 raises TypeError!"],
        ["*", "list * int -> NEW repeated list", "[7, 8] * 2 -> [7, 8, 7, 8]", "n <= 0 yields []"],
        ["in / not in", "item in list -> exact top-level match", "2 in [1, [2], 3] -> False!", "[2] in [1, [2], 3] is True"],
        ["<, >, ==, !=", "Element-by-element comparison", "[1, 20] > [1, 3, 9] -> True", "Fails with TypeError if mismatched types compared!"]
      ]
    },
    codeTitle: "List +, +=, *, Membership & Relational Comparison Lab",
    codeCaption: "Check how + creates a new list while += mutates an aliased list in place!",
    codeFilename: "topic4_operators.py",
    pythonCode: `# 1. + creates a NEW list vs += mutates IN-PLACE!
a = [1, 2]
b = a
a += [3]            # In-place extend! Alias b ALSO sees 3!
print("After += -> a:", a, "| b:", b)

c = [1, 2]
d = c
c = c + [3]         # Rebinds c to NEW object! d unchanged!
print("After +  -> c:", c, "| d:", d)

# 2. Membership in nested lists
nested = [10, [20, 30], 40]
print("20 in nested      :", 20 in nested)        # False!
print("[20, 30] in nested:", [20, 30] in nested)  # True!

# 3. Lexicographical comparison
print("[1, 20] > [1, 3, 9]:", [1, 20] > [1, 3, 9]) # True (20 > 3 at idx 1)
print("[1, 2] < [1, 2, 0] :", [1, 2] < [1, 2, 0])   # True (shorter prefix)`,
    pitfalls: [
      "Expecting 2 in [1, [2, 3], 4] to be True — WRONG! `in` only scans TOP-LEVEL elements of the list.",
      "Comparing incompatible element types like [1, 'a'] < [1, 2] — Python raises TypeError: '<' not supported between instances of 'str' and 'int'!",
      "Confusing L = L + [4] (rebinds new list) with L += [4] (mutates existing list in-place, affecting aliases!)."
    ],
    bestPractices: [
      "Wrap scalar items in brackets when concatenating: L + [x].",
      "For numeric comparison, ensure lists don't mix strings and integers at comparable indices.",
      "Use 'in' only when checking single values; remember its scan time is O(n)."
    ],
    questions: [
      {
        question: "Predict the output:\na = [1, 2]; b = a\na += [3]\nprint(b)",
        answer: "[1, 2, 3]",
        level: "advanced",
        hint: "Does += on a list rebind a new list or mutate in-place?",
        explanation: "For lists, += performs in-place extension (__iadd__), so alias b also observes the added 3."
      },
      {
        question: "What is printed by: print(5 in [1, [5], 6], [5] in [1, [5], 6])?",
        answer: "False True",
        level: "basic",
        explanation: "5 is inside the inner list, not a top-level item. [5] is the top-level element at index 1."
      },
      {
        question: "Evaluate: print([2, 100] < [3, 0], [1, 2] == [1.0, 2.0])",
        answer: "True True",
        level: "moderate",
        explanation: "At index 0, 2 < 3 decides True immediately. In Python, 1 == 1.0 and 2 == 2.0 are numerically equal -> True."
      },
      {
        question: "What error occurs on: print([1, 2] + 3)?",
        answer: "TypeError: can only concatenate list (not 'int') to list",
        level: "basic",
        explanation: "+ between a list and non-list fails unless 3 is wrapped as [3]."
      },
      {
        question: "What does [1, 'a'] < [1, 2] produce in Python 3?",
        answer: "TypeError: '<' not supported between instances of 'str' and 'int'",
        level: "moderate",
        explanation: "At index 1, Python compares 'a' < 2, which is invalid in Python 3."
      },
      {
        question: "Evaluate: print([9] * -1, [] * 5)",
        answer: "[] []",
        level: "basic",
        explanation: "Negative repetition yields [] and repeating an empty list yields []."
      }
    ],
    noteText: `TOPIC 4: LIST OPERATORS
=======================
- +  : list + list -> NEW list (both must be lists)
- += : Mutates existing list IN-PLACE (aliases change too!)
- *  : list * int -> repeats elements (n <= 0 -> [])
- in : Checks top-level items ONLY
- <, > : Compares element-by-element from index 0 (stops at first mismatch)`
  },

  // =========================================================================
  // TOPIC 5: List Traversal & enumerate()
  // =========================================================================
  {
    topicIndex: 5,
    badge: "Traversal & Loops",
    title: "List Traversal: Element Loop vs Index Loop with range(len(L)) & enumerate()",
    subtitle:
      "Compare direct read-only traversal, index-based in-place mutation loops, while-loop traversal, and Pythonic index+value unpacking with enumerate().",
    analogyTitle: "Inspecting Parcels vs Opening Lockers by Number to Swap Contents",
    analogyBody:
      "CRITICAL CBSE BUG ALERT: Writing `for x in L: x = x * 2` does NOT modify L! Why? Because `x` is just a temporary variable reassigned to a doubled value—the locker slot L[i] is untouched! Whenever you want to UPDATE items inside L during a loop, you MUST assign via index: `L[i] = L[i] * 2`!",
    rulesTable: {
      headers: ["Loop Pattern", "Syntax", "Can Modify List Slots In-Place?", "Use Case"],
      rows: [
        ["Element Loop", "for x in L:", "NO (re-assigning x never edits L!)", "Summing, counting, printing"],
        ["Index Loop", "for i in range(len(L)):", "YES (L[i] = ... updates slot)", "In-place scaling, neighbor swaps"],
        ["Enumerate Loop", "for i, x in enumerate(L):", "YES (has BOTH i and x)", "Clean index + value logic"],
        ["While Loop", "i = 0; while i < len(L):", "YES (manual i += 1 control)", "Conditional jumps / variable steps"]
      ]
    },
    codeTitle: "Why Element Reassignment Fails vs Index & enumerate() Mutation",
    codeCaption: "Prove why 'for x in L: x += 1' leaves L unchanged while 'for i in range(len(L))' updates L.",
    codeFilename: "topic5_traversal.py",
    pythonCode: `# 1. CLASSIC CBSE BUG: Trying to double items with element loop
nums = [10, 20, 30]
for x in nums:
    x = x * 2      # Only rebinds local loop variable x!
print("After buggy element loop:", nums)  # Still [10, 20, 30]!

# 2. Correct In-Place Update using index loop
for i in range(len(nums)):
    nums[i] = nums[i] * 2
print("After range(len) loop  :", nums)  # [20, 40, 60]

# 3. Clean Pythonic enumerate(L, start=0)
subjects = ["Physics", "Chemistry", "CS-083"]
for idx, sub in enumerate(subjects, start=1):
    print(f"Slot {idx}: {sub}")`,
    pitfalls: [
      "Thinking `for item in L: item = 0` zeros out the list — WRONG! `L` stays completely unchanged!",
      "Deleting items from a list while iterating forward over it with `for x in L: L.remove(x)` — shifts indices left and skips elements!",
      "Forgetting `i += 1` inside a while-loop traversal, causing an infinite loop."
    ],
    bestPractices: [
      "Use `for x in L:` for read-only tasks; use `for i in range(len(L)):` or `enumerate(L)` when updating `L[i]`.",
      "To filter/delete elements safely, build a new list (`[x for x in L if cond]`) or iterate backward.",
      "Watch `start=1` parameter in `enumerate(L, 1)` for 1-based serial numbers without doing `i + 1`."
    ],
    questions: [
      {
        question: "Predict the exact output:\nL = [2, 4, 6]\nfor v in L:\n    v = v + 10\nprint(L)",
        answer: "[2, 4, 6]",
        level: "moderate",
        hint: "Rebinding loop variable v does not touch L[i].",
        explanation: "v merely receives copies of references; assigning v = v + 10 points v to a new integer while list slots stay unchanged."
      },
      {
        question: "Predict the output:\nL = [2, 4, 6, 8]\nfor i in range(len(L)):\n    if L[i] % 4 == 0: L[i] //= 2\nprint(L)",
        answer: "[2, 2, 6, 4]",
        level: "basic",
        explanation: "Elements divisible by 4 (4 and 8) are updated in place via L[i] //= 2 -> 2 and 4."
      },
      {
        question: "What does `list(enumerate(['X', 'Y']))` return?",
        answer: "[(0, 'X'), (1, 'Y')]",
        level: "basic",
        explanation: "enumerate() yields (index, element) tuples starting from 0 by default."
      },
      {
        question: "Why is deleting items with `L.remove(x)` inside `for x in L:` risky?",
        answer: "Removing shifts subsequent elements one index left, causing the internal iterator to skip the very next element!",
        level: "advanced",
        explanation: "For example, removing consecutive even numbers in `[2, 4, 5]` removes `2`, shifts `4` into index 0, and next iteration reads index 1 (`5`), skipping `4`!"
      },
      {
        question: "Trace output:\nL = [1, 2, 3, 4]\ni = 0\nwhile i < len(L):\n    print(L[i], end=' ')\n    i += 2",
        answer: "1 3",
        level: "basic",
        explanation: "Index jumps by 2 (0 then 2), printing L[0]=1 and L[2]=3."
      },
      {
        question: "What is printed by:\nfor i, c in enumerate('CS', start=10): print(i, c, end=' | ')",
        answer: "10 C | 11 S |",
        level: "basic",
        explanation: "The optional second argument sets the starting index counter to 10."
      }
    ],
    noteText: `TOPIC 5: LIST TRAVERSAL & ENUMERATE
===================================
1. Read-only: for x in L:  (NOTE: 'x = 99' does NOT modify L!)
2. In-place edit: for i in range(len(L)): L[i] = ...
3. Both index & value: for i, val in enumerate(L):
4. Avoid mutating list length while iterating forward over it.`
  },

  // =========================================================================
  // TOPIC 6: Adding Elements (append vs extend vs insert)
  // =========================================================================
  {
    topicIndex: 6,
    badge: "append vs extend",
    title: "Adding Elements: append(item), extend(iterable) & insert(index, item)",
    subtitle:
      "Master Python's 3 list insertion methods, understand why all three return None, compare append([4,5]) vs extend([4,5]), and trace out-of-range insert() behavior.",
    analogyTitle: "Packing a Whole Box vs Unpacking Box Contents vs Cutting in Line",
    analogyBody:
      "`L.append([4, 5])` drops the ENTIRE box `[4, 5]` as ONE nested item at the end (length increases by +1). `L.extend([4, 5])` opens the box and pours out `4` and `5` separately (length increases by +2!). Meanwhile `L.insert(idx, val)` slides everyone right to squeeze `val` in at `idx`.",
    rulesTable: {
      headers: ["Method", "Effect on L = [10, 20]", "New len(L)", "Return Value & Error Notes"],
      rows: [
        ["L.append(30)", "[10, 20, 30]", "+1", "Returns None! (Always single item)"],
        ["L.append([30, 40])", "[10, 20, [30, 40]]", "+1", "Adds ONE nested sublist"],
        ["L.extend([30, 40])", "[10, 20, 30, 40]", "+2", "Arg MUST be iterable (extend(30) -> TypeError!)"],
        ["L.extend(\"AB\")", "[10, 20, 'A', 'B']", "+2", "Strings are unpacked char-by-char!"],
        ["L.insert(1, 99)", "[10, 99, 20]", "+1", "Out-of-bounds index clamps silently (no IndexError!)"]
      ]
    },
    codeTitle: "Comparing append(), extend(), Strings as Iterables & insert() Clamping",
    codeCaption: "Observe return values (None!), nested append vs unpacked extend, and large/negative insert() indices.",
    codeFilename: "topic6_adding_elements.py",
    pythonCode: `L1 = [1, 2]
L1.append([3, 4])
print("append([3, 4]) :", L1, "| len =", len(L1))   # [1, 2, [3, 4]] (len 3)

L2 = [1, 2]
L2.extend([3, 4])
print("extend([3, 4]) :", L2, "| len =", len(L2))   # [1, 2, 3, 4] (len 4)

L3 = [1, 2]
L3.extend("Hi")
print("extend('Hi')   :", L3)                       # [1, 2, 'H', 'i']!

# Out-of-bounds insert NEVER crashes!
L4 = [10, 20, 30]
L4.insert(100, 99)     # Clamps to end!
L4.insert(-100, 0)     # Clamps to start (index 0)!
print("Clamped insert :", L4)                       # [0, 10, 20, 30, 99]

# TRAP: Never write L = L.append(5)!
res = L4.append(5)
print("Return value of append():", res)             # None`,
    pitfalls: [
      "Writing `L = L.append(10)` or `print(L.append(10))` — append(), extend(), and insert() ALL return `None`, wiping out variable L if reassigned!",
      "Calling `L.extend(50)` with a single integer — raises `TypeError: 'int' object is not iterable`!",
      "Writing `L.extend('CS')` expecting `['CS']` at the end — strings iterate character-by-character, appending `'C'` and `'S'` separately!"
    ],
    bestPractices: [
      "Remember the CBSE golden rule: in-place list methods return `None`; call them as standalone statements like `L.append(x)`.",
      "Use `L.append(x)` to add one item in O(1); avoid frequent `L.insert(0, x)` on huge lists because shifting takes O(n).",
      "To add a single string `'CS'` with extend, pass it inside a list: `L.extend(['CS'])` or simply use `L.append('CS')`."
    ],
    questions: [
      {
        question: "Predict the exact output:\nL = [1, 2]\nL.append([3, 4])\nL.extend([5, 6])\nprint(len(L), L)",
        answer: "5 [1, 2, [3, 4], 5, 6]",
        level: "moderate",
        hint: "append([3,4]) adds 1 item (len becomes 3); extend([5,6]) adds 2 items (len becomes 5).",
        explanation: "After append([3,4]), L = [1, 2, [3, 4]] (len 3). After extend([5,6]), L = [1, 2, [3, 4], 5, 6] (len 5)."
      },
      {
        question: "Predict the exact output:\nL = [10, 20]\nres = L.append(30)\nprint(res, L)",
        answer: "None [10, 20, 30]",
        level: "basic",
        hint: "What does L.append() return?",
        explanation: "append() mutates L in place and returns None."
      },
      {
        question: "What happens on executing: L = [1, 2]; L.extend(3)?",
        answer: "TypeError: 'int' object is not iterable",
        level: "basic",
        explanation: "extend() iterates over its argument; integer 3 is not iterable."
      },
      {
        question: "Trace output:\nL = [10, 20]\nL.extend(\"XY\")\nL.insert(99, 50)\nprint(L)",
        answer: "[10, 20, 'X', 'Y', 50]",
        level: "moderate",
        explanation: "extend('XY') unpacks 'X' and 'Y'. insert(99, 50) clamps out-of-range index 99 cleanly to the end."
      },
      {
        question: "Trace negative index insert:\nL = ['a', 'b', 'c']\nL.insert(-1, 'Z')\nprint(L)",
        answer: "['a', 'b', 'Z', 'c']",
        level: "moderate",
        hint: "insert(-1, 'Z') inserts BEFORE current index -1 ('c').",
        explanation: "In Python, insert(i, val) places val right BEFORE existing element at index i, so -1 puts 'Z' before the last element 'c' (NOT after!)."
      },
      {
        question: "Which method runs faster on a 10,000-element list: L.append(99) or L.insert(0, 99), and why?",
        answer: "L.append(99) (O(1)) is far faster than L.insert(0, 99) (O(n)), because insert(0) shifts all 10,000 existing elements right.",
        level: "advanced",
        explanation: "Dynamic arrays grow at the tail in amortized O(1) time without shifting."
      }
    ],
    noteText: `TOPIC 6: ADDING ELEMENTS TO LISTS
===================================
- L.append(item)     : Adds 1 element (even a list stays nested) -> returns None
- L.extend(iterable) : Unpacks iterable items at end (arg must be iterable!) -> returns None
- L.insert(idx, val) : Inserts BEFORE idx; out-of-range idx clamps (never IndexError!) -> returns None
- NEVER write: L = L.append(x)  (assigns None to L!)`
  }
];
