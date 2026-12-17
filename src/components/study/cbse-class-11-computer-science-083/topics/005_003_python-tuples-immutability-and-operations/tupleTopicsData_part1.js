// Data for Topics 0..5 of CBSE Class 11 CS (083) Module 005_003: Python Tuples

export const TUPLE_TOPICS_PART_1 = [
  // =========================================================================
  // TOPIC 0: Concept of Tuples
  // =========================================================================
  {
    topicIndex: 0,
    badge: "Immutable Sequence",
    title: "Concept of Tuples: Ordered, Immutable Sequences of Elements",
    subtitle:
      "Understand Python tuples as ordered, read-only containers capable of holding mixed data types and nested records with fixed integrity.",
    analogyTitle: "Tamper-Proof Museum Display Case",
    analogyBody:
      "If a Python list is an open binder where you freely add or swap cards, a tuple is a sealed museum display case: items inside sit in fixed order (index 0, 1, 2...), can mix types (integers, strings, floats, sublists), and allow duplicates—but nobody can insert, delete, or overwrite slots in the outer case!",
    rulesTable: {
      headers: ["Property", "Tuple Behaviour", "Example", "Compare vs List"],
      rows: [
        ["Ordered", "Maintains insertion positions (0..n-1)", "(1, 2) != (2, 1)", "Both ordered"],
        ["Immutable", "No append, pop, or item assignment", "t[0] = 9 -> TypeError", "Lists are mutable"],
        ["Heterogeneous", "Stores mixed types together", "(101, 'Riya', 96.5)", "Both heterogeneous"],
        ["Duplicates OK", "Repeats preserved in position", "('A', 'B', 'A')", "Both allow duplicates"]
      ]
    },
    codeTitle: "Ordered, Read-Only & Heterogeneous Tuples in Python",
    codeCaption: "Demonstrating mixed types, duplicate retention, and contrast with mutable lists.",
    codeFilename: "topic0_tuple_concept.py",
    pythonCode: `record = (101, "Ananya", 94.5, "A", (95, 92))
print("Student Tuple :", record)
print("Length        :", len(record))
print("Nested Score  :", record[4][0])

# Order matters!
print("(10, 20) == (20, 10):", (10, 20) == (20, 10))  # False

# Tuples only have 2 methods (no append/remove/sort!):
methods = [m for m in dir(tuple) if not m.startswith("_")]
print("Public tuple methods:", methods)   # ['count', 'index']`,
    pitfalls: [
      "Thinking tuples cannot contain duplicates like sets — FALSE! Tuples allow duplicates and preserve exact insertion order.",
      "Thinking parentheses `(...)` define a tuple — in Python, it is actually the COMMA that creates a tuple (except empty `()`).",
      "Trying to call `.append()`, `.sort()`, or `.remove()` on a tuple — raises `AttributeError`!"
    ],
    bestPractices: [
      "Use tuples for fixed structured data: coordinates `(lat, lon)`, RGB colors `(r, g, b)`, and database rows.",
      "Remember tuples expose only TWO public non-dunder methods: `.count()` and `.index()`."
    ],
    questions: [
      {
        question: "How many non-dunder methods does a Python `tuple` support? Name them.",
        answer: "Only 2 methods: `count()` and `index()`.",
        level: "basic",
        explanation: "Because tuples are immutable, mutating methods (append, pop, remove, insert, sort, reverse, clear) do not exist on tuples."
      },
      {
        question: "Predict the output:\nt = (10, 'CS', 10, (5, 6))\nprint(len(t), t[3][1])",
        answer: "4 6",
        level: "basic",
        explanation: "Top-level items are 10, 'CS', 10, and nested tuple (5, 6) -> len 4. Nested item t[3][1] is 6."
      },
      {
        question: "Why does `('a', 'b') == ('b', 'a')` return False even though both hold the same letters?",
        answer: "Tuples are ordered sequences, so element position is compared index-by-index.",
        level: "basic",
        explanation: "Index 0 compares 'a' == 'b' -> False."
      },
      {
        question: "What exception is raised if you execute `t = (1, 2, 3); t.append(4)`?",
        answer: "AttributeError: 'tuple' object has no attribute 'append'",
        level: "basic",
        explanation: "Tuples lack all list-mutating methods; it raises AttributeError, NOT TypeError."
      },
      {
        question: "Can a tuple store mutable objects like a list inside it? Give an example.",
        answer: "Yes! Example: `t = (10, [20, 30], 'CS')`.",
        level: "moderate",
        explanation: "Tuples hold heterogeneous object references, including mutable lists or dictionaries."
      },
      {
        question: "What does `bool(())` vs `bool((0,))` evaluate to?",
        answer: "False and True respectively.",
        level: "moderate",
        explanation: "Only empty tuple `()` has length 0 (falsy); `(0,)` has 1 element so it is truthy."
      }
    ],
    noteText: `TOPIC 0: CONCEPT OF TUPLES
===========================
- Ordered, Immutable, Heterogeneous sequence allowing duplicates.
- Fixed structure: no append, insert, remove, pop, reverse, sort.
- Public methods: count() and index() ONLY.
- Empty tuple: () is falsy; non-empty tuple is truthy.`
  },

  // =========================================================================
  // TOPIC 1: Creating Tuples & The Crucial Comma Rule
  // =========================================================================
  {
    topicIndex: 1,
    badge: "Single-Element Trap",
    title: "Creating Tuples: Empty (), Single-Element (x,) Comma Rule & tuple() Constructor",
    subtitle:
      "Master CBSE's #1 tuple syntax trap: why `(5)` is an int while `(5,)` or `5,` is a tuple, plus empty tuple `()`, comma packing without brackets, and `tuple(iterable)`.",
    analogyTitle: "The Trailing Comma Is the Magic Switch",
    analogyBody:
      "Students think parentheses `()` make a tuple—NOT ALWAYS! Python already uses `(5)` for math grouping like `(2 + 3) * 4`, so `type((5))` is just `int`! Only adding a trailing comma `(5,)` or `5,` tells Python: 'Treat this as a 1-element tuple!'",
    rulesTable: {
      headers: ["Expression", "Resulting Object", "type(x)", "CBSE Exam Verdict"],
      rows: [
        ["t = ()  or  tuple()", "Empty tuple", "<class 'tuple'>", "len(t) == 0"],
        ["t = (5)", "Integer 5 (Parentheses ignored!)", "<class 'int'>", "TRAP: NOT a tuple!"],
        ["t = (5,)  or  5,", "Single-element tuple", "<class 'tuple'>", "Trailing comma creates tuple!"],
        ["t = 10, 20, 30", "Tuple packing without ()", "<class 'tuple'>", "Brackets optional except inside expressions"],
        ["t = tuple(\"CBSE\")", "('C', 'B', 'S', 'E')", "<class 'tuple'>", "tuple(123) -> TypeError (not iterable!)"]
      ]
    },
    codeTitle: "Verifying (x) vs (x,), Implicit Packing & tuple() Constructor",
    codeCaption: "Check exact runtime types with type() and witness tuple('Hi') character unpacking.",
    codeFilename: "topic1_creating_tuples.py",
    pythonCode: `empty_t = ()
trap_int = (5)
single_t = (5,)
no_parens = 10, 20, 30
single_no_paren = 42,

print("type(())      :", type(empty_t).__name__)
print("type((5))     :", type(trap_int).__name__)        # int!!
print("type((5,))    :", type(single_t).__name__)        # tuple!
print("type(10,20,30):", type(no_parens).__name__)       # tuple!
print("type(42,)     :", type(single_no_paren).__name__) # tuple!

# Constructor tuple(iterable)
print("tuple('PYTHON'):", tuple("PYTHON"))
print("tuple(range(3)):", tuple(range(3)))`,
    pitfalls: [
      "Writing `t = (10)` thinking it is a 1-element tuple — `type(t)` is `int`, causing `t[0]` or `len(t)` to crash with `TypeError`!",
      "Passing a non-iterable like `tuple(25)` — raises `TypeError: 'int' object is not iterable`.",
      "Writing `t = ('Hi') * 3` expecting `('Hi', 'Hi', 'Hi')` — produces string `'HiHiHi'` instead of `('Hi',) * 3`!"
    ],
    bestPractices: [
      "ALWAYS include a trailing comma for 1-element tuples: `t = (value,)`.",
      "Keep parentheses around tuples passed as arguments or inside lists/expressions for readability.",
      "Check type carefully whenever arithmetic parentheses wrap a single scalar literal."
    ],
    questions: [
      {
        question: "Predict the exact output:\na = ('CBSE')\nb = ('CBSE',)\nprint(type(a).__name__, len(a), type(b).__name__, len(b))",
        answer: "str 4 tuple 1",
        level: "moderate",
        hint: "Without trailing comma, ('CBSE') is just string 'CBSE' of length 4.",
        explanation: "a is string 'CBSE' (len 4); b has trailing comma so it is a 1-element tuple ('CBSE',) (len 1)."
      },
      {
        question: "What is printed by:\nprint((10) * 3, (10,) * 3)",
        answer: "30 (10, 10, 10)",
        level: "basic",
        explanation: "(10) * 3 is integer multiplication -> 30. (10,) * 3 is tuple replication -> (10, 10, 10)."
      },
      {
        question: "What is the type of `x = 5,` in Python?",
        answer: "<class 'tuple'>",
        level: "basic",
        explanation: "Parentheses are optional; the trailing comma makes `5,` a single-element tuple."
      },
      {
        question: "What error occurs when executing: `len((99))`?",
        answer: "TypeError: object of type 'int' has no len()",
        level: "moderate",
        explanation: "(99) evaluates to int 99, not a 1-element tuple."
      },
      {
        question: "Predict output: print(tuple([1, 2]) + tuple('AB'))",
        answer: "(1, 2, 'A', 'B')",
        level: "basic",
        explanation: "tuple([1, 2]) is (1, 2); tuple('AB') unpacks characters into ('A', 'B')."
      },
      {
        question: "What does `t = tuple(100)` do?",
        answer: "Raises TypeError: 'int' object is not iterable",
        level: "basic",
        explanation: "tuple() only accepts iterable objects (str, list, range, dict, etc.)."
      }
    ],
    noteText: `TOPIC 1: CREATING TUPLES & THE COMMA RULE
=========================================
- Empty tuple     : () or tuple()
- 1-element TRAP  : (5) is int! MUST write (5,) or 5,
- Multi-element   : (1, 2, 3) or implicit 1, 2, 3
- From iterable   : tuple("AB") -> ('A', 'B') | tuple(range(3)) -> (0, 1, 2)`
  },

  // =========================================================================
  // TOPIC 2: Tuple Indexing & Slicing
  // =========================================================================
  {
    topicIndex: 2,
    badge: "Indexing & Slicing",
    title: "Tuple Indexing & Slicing (Positive, Negative Bounds & Single-Element Slice)",
    subtitle:
      "Master positive and negative offset lookup alongside half-open tuple slicing t[start:stop:step], noting that 1-element slices print with a trailing comma!",
    analogyTitle: "Viewing Through a Fixed Window — Returning Another Sealed Case",
    analogyBody:
      "Just like strings and lists, tuple indexing `t[i]` grabs one element directly (or raises `IndexError`), while slicing `t[start:stop:step]` ALWAYS returns a NEW tuple! Watch out: a 1-item slice `t[1:2]` prints `(20,)` WITH a trailing comma!",
    rulesTable: {
      headers: ["Expression on T = (10, 20, 30, 40, 50)", "Output", "Type Returned", "Watchout"],
      rows: [
        ["T[0]  /  T[-1]", "10 / 50", "int (element)", "T[99] raises IndexError"],
        ["T[1:4]", "(20, 30, 40)", "tuple", "Stop index 4 excluded"],
        ["T[1:2]", "(20,)", "1-element tuple", "Has trailing comma!"],
        ["T[::-1]", "(50, 40, 30, 20, 10)", "Reversed tuple", "Original T unchanged"],
        ["T[2:99] / T[99:100]", "(30, 40, 50) / ()", "tuple", "Slicing NEVER raises IndexError"]
      ]
    },
    codeTitle: "Positive/Negative Indexing, Single-Element Slice & Reversal",
    codeCaption: "Check how 1-item slicing yields a tuple with a trailing comma and out-of-range slices clamp safely.",
    codeFilename: "topic2_indexing_slicing.py",
    pythonCode: `T = ('P', 'Y', 'T', 'H', 'O', 'N')

print("T[0], T[-1]  :", T[0], T[-1])       # P N
print("T[1:4]       :", T[1:4])            # ('Y', 'T', 'H')
print("T[1:2]       :", T[1:2])            # ('Y',) -> trailing comma!
print("T[::2]       :", T[::2])            # ('P', 'T', 'O')
print("T[::-1]      :", T[::-1])           # Reversed tuple
print("T[4:1:-1]    :", T[4:1:-1])         # ('O', 'H', 'T')
print("T[2:500]     :", T[2:500])          # ('T', 'H', 'O', 'N')`,
    pitfalls: [
      "Writing `(20)` instead of `(20,)` as the answer for `T[1:2]` on `(10, 20, 30)` — slicing ALWAYS returns a tuple!",
      "Assuming `T[2:99]` raises `IndexError` — slicing silently clamps bounds to `(0, len(T))`.",
      "Expecting `T[::-1]` to mutate `T` in place — tuples are immutable; `T[::-1]` creates a new reversed tuple."
    ],
    bestPractices: [
      "Include parentheses AND the trailing comma whenever writing a 1-element slice output in exams: `(x,)`.",
      "Use `T[start:stop:step]` to extract subsets read-only without accidentally copying mutable structures inside."
    ],
    questions: [
      {
        question: "Given T = (10, 20, 30, 40, 50), what is the exact output of `print(T[2:3], T[-4:-1], T[4:1:-1])`?",
        answer: "(30,) (20, 30, 40) (50, 40, 30)",
        level: "moderate",
        hint: "Notice the single-element slice T[2:3] prints with a trailing comma!",
        explanation: "T[2:3] is (30,). T[-4:-1] = T[1:4] = (20, 30, 40). T[4:1:-1] walks indices 4, 3, 2 -> (50, 40, 30)."
      },
      {
        question: "Compare `T[0]` vs `T[0:1]` for `T = ('AI', 'ML')`.",
        answer: "T[0] returns str 'AI'; T[0:1] returns tuple ('AI',).",
        level: "basic",
        explanation: "Indexing fetches the raw item, whereas slicing wraps results inside a tuple."
      },
      {
        question: "What does `(1, 2, 3)[10:20]` return?",
        answer: "() (empty tuple)",
        level: "basic",
        explanation: "Slicing clamps silently without throwing IndexError."
      },
      {
        question: "Predict output: `t = (1, 2, 3, 4); print(t[1:3:-1])`",
        answer: "()",
        level: "basic",
        explanation: "Negative step -1 requires start > stop; otherwise slicing returns empty tuple ()."
      },
      {
        question: "What exception occurs on `(1, 2, 3)[::0]`?",
        answer: "ValueError: slice step cannot be zero",
        level: "basic",
        explanation: "Slice step 0 raises ValueError across all Python sequences (strings, lists, tuples)."
      },
      {
        question: "If `t = (5, 10, 15, 20)`, verify what `t[:2] + t[2:]` evaluates to.",
        answer: "(5, 10, 15, 20)",
        level: "basic",
        explanation: "Splitting at any index k and concatenating reconstructs the original sequence."
      }
    ],
    noteText: `TOPIC 2: TUPLE INDEXING & SLICING
===================================
- T[i]             -> Single item (IndexError if invalid)
- T[start:stop:st] -> Always returns a NEW tuple (out-of-range clamps safely)
- Single-item slice: T[1:2] prints with trailing comma e.g. (20,)
- Reversal         : T[::-1] returns new reversed tuple`
  },

  // =========================================================================
  // TOPIC 3: Tuple Immutability & Mutable Objects Inside Tuples
  // =========================================================================
  {
    topicIndex: 3,
    badge: "Shallow Immutability",
    title: "Immutability of Tuples: Data Integrity & Mutable Objects Inside Tuples e.g. (1, [2, 3])",
    subtitle:
      "Distinguish immutable outer tuple bindings from mutable child objects nested inside tuples: why `T[1] = [9]` fails while `T[1].append(9)` succeeds!",
    analogyTitle: "Locked Chain Holding an Open Notebook",
    analogyBody:
      "Imagine a steel display frame `T = (1, [2, 3])` chained shut at slot 0 and slot 1. You CANNOT unhook slot 1 to swap in a different list (`T[1] = [9]` raises `TypeError`), nor can you use `+=` on `T[1]`! YET if slot 1 holds an open notebook (a mutable list), anyone can write inside that notebook with `T[1].append(4)`!",
    rulesTable: {
      headers: ["Operation on T = (1, [2, 3])", "Allowed?", "Reason / Output"],
      rows: [
        ["T[0] = 99  /  T[1] = [9]", "NO -> TypeError", "Tuple object does not support item assignment"],
        ["del T[0]", "NO -> TypeError", "Cannot delete slots of immutable tuple (`del T` is ok)"],
        ["T[1].append(4) / T[1][0] = 8", "YES!", "Mutates the inner LIST in place without changing T[1]'s slot ref!"],
        ["T[1] += [4]", "MUTATES THEN CRASHES!", "Appends 4 to T[1], THEN tries T[1] = ... -> TypeError!"]
      ]
    },
    codeTitle: "Testing Immutability & Nested List Edge Case `(1, [2, 3])`",
    codeCaption: "Observe why T[1].append(99) succeeds and the famous Python `T[1] += [99]` dual quirk!",
    codeFilename: "topic3_immutability_nested.py",
    pythonCode: `T = (1, [2, 3])

# 1. Reassigning a tuple slot fails
try:
    T[0] = 99
except TypeError as e:
    print("T[0] = 99 failed:", e)

# 2. Mutating a mutable list INSIDE the tuple succeeds!
T[1].append(4)
T[1][0] = 20
print("After mutating inner list:", T)   # (1, [20, 3, 4])

# 3. Advanced CBSE / Python Trap: T[1] += [5]
# Calls list __iadd__ (mutates T[1]!), THEN attempts T[1] = result -> TypeError!
try:
    T[1] += [5]
except TypeError as e:
    print("T[1] += [5] raised:", e)
print("YET look at T now!:", T)          # (1, [20, 3, 4, 5]) !!`,
    pitfalls: [
      "Thinking `(1, [2, 3])` is completely frozen — FALSE! The inner list can still be mutated via `.append()`, `.pop()`, or `T[1][0] = 99`!",
      "Assuming `(1, [2, 3])` can be used as a dictionary key just because it's a tuple — WRONG! Containing a mutable list makes it unhashable (`TypeError`).",
      "Forgetting that `T = (1, 2); T = (3, 4)` does NOT violate immutability—it simply rebinds variable name `T` to a brand-new tuple object."
    ],
    bestPractices: [
      "If true deep read-only integrity is required, nest ONLY immutable objects (tuples of tuples/strings/ints), never lists inside tuples.",
      "Avoid `t[i] += ...` completely—mutate via named methods like `t[i].append()` when storing logs intentionally inside a tuple."
    ],
    questions: [
      {
        question: "Predict the output:\nT = ('CS', [10, 20])\nT[1][0] = 99\nprint(T)",
        answer: "('CS', [99, 20])",
        level: "moderate",
        hint: "T[1] is a mutable list object; editing its slot 0 leaves T's slot 1 reference untouched.",
        explanation: "Tuple immutability locks WHICH object sits at T[1], not the internal state of that list object."
      },
      {
        question: "What happens if you try `T = (1, [2, 3]); T[1] = [4, 5]`?",
        answer: "TypeError: 'tuple' object does not support item assignment",
        level: "basic",
        explanation: "Attempting to replace the reference stored in slot T[1] fails."
      },
      {
        question: "Explain in 1 sentence what is meant by 'Tuples provide read-only data integrity'.",
        answer: "Once created, a tuple cannot accidentally grow, shrink, or lose elements through append/pop/assignment bugs.",
        level: "basic",
        explanation: "Safe for passing constant configuration records between functions."
      },
      {
        question: "Why does `{ (1, [2]): 'val' }` raise TypeError even though tuples are usually valid dict keys?",
        answer: "A tuple is hashable ONLY if ALL of its elements are also hashable; `[2]` is an unhashable list.",
        level: "advanced",
        explanation: "TypeError: unhashable type: 'list'."
      },
      {
        question: "What happens if you execute `del T[0]` vs `del T` on `T = (1, 2)`?",
        answer: "del T[0] raises TypeError; del T removes variable T cleanly.",
        level: "basic",
        explanation: "You cannot delete individual tuple slots, only unbind the entire variable."
      },
      {
        question: "True or False: After running `t = (1, 2); t = (1, 2, 3)`, the original tuple mutated.",
        answer: "False! A brand-new tuple `(1, 2, 3)` was created at a new memory `id()`, and `t` was rebound to it.",
        level: "moderate",
        explanation: "Variable rebinding != object mutation."
      }
    ],
    noteText: `TOPIC 3: TUPLE IMMUTABILITY & NESTED MUTABLES
=============================================
- Outer tuple slots are fixed: T[i] = x and del T[i] raise TypeError.
- Mutable child inside tuple e.g. T = (1, [2, 3]):
    * T[1] = [9]    -> TypeError (cannot reassign tuple slot)
    * T[1].append(9)-> WORKS! Inner list mutates in-place!
- Remember: T = T + (3,) rebinds variable T to a NEW tuple object.`
  },

  // =========================================================================
  // TOPIC 4: Tuple Operators
  // =========================================================================
  {
    topicIndex: 4,
    badge: "Tuple Operators",
    title: "Tuple Operators: Concatenation (+), Replication (*), Membership (in) & Comparison",
    subtitle:
      "Master creating derived tuples with + and * (without falling into the `(5) + (6)` trap!), understand how `+=` rebinds tuples unlike lists, and trace comparisons.",
    analogyTitle: "Welding Two Sealed Cases Creates a Third Sealed Case",
    analogyBody:
      "Because tuples are immutable, `t1 + t2` creates a brand-new tuple (and BOTH sides must be tuples—so adding one element requires `(x,)` with the trailing comma!). Notice too: unlike lists where `+=` mutates in-place, `t += (3,)` creates a NEW tuple and leaves any alias pointing to the old tuple untouched!",
    rulesTable: {
      headers: ["Operator", "Requirement / Behaviour", "Example", "Classic Trap"],
      rows: [
        ["+", "tuple + tuple -> NEW tuple", "(1, 2) + (3,) -> (1, 2, 3)", "(1, 2) + (3) raises TypeError!"],
        ["+=", "Creates NEW tuple & rebinds lhs", "a=(1,); b=a; a+=(2,) -> b is STILL (1,)!", "Opposite of list += which mutates in-place!"],
        ["*", "tuple * int -> NEW repeated tuple", "(5,) * 3 -> (5, 5, 5)", "(5) * 3 -> integer 15!"],
        ["in / not in", "Top-level membership bool", "2 in (1, (2,), 3) -> False", "(2,) in (1, (2,), 3) -> True"],
        ["<, >, ==, !=", "Element-by-element from index 0", "(1, 9) > (2, 0) -> False", "Length ignored when earlier item differs"]
      ]
    },
    codeTitle: "Tuple Concatenation, Rebinding += vs Aliasing & Comparison",
    codeCaption: "Observe why tuple += keeps aliases unchanged (unlike list +=) and test single-element + (x,).",
    codeFilename: "topic4_operators.py",
    pythonCode: `# 1. Adding one element requires trailing comma (3,)
t = (1, 2)
t = t + (3,)
print("Concatenated:", t)

# 2. Tuple += rebinds NEW object (alias unchanged!)
a = (10, 20)
b = a
a += (30,)
print("a:", a, "| alias b untouched:", b, "| a is b:", a is b)

# 3. Replication trap: (5) vs (5,)
print("(5) * 3 :", (5) * 3, "| (5,) * 3:", (5,) * 3)

# 4. Membership & comparison
nested = (10, (20, 30))
print("20 in nested:", 20 in nested, "| (20,30) in nested:", (20, 30) in nested)
print("(1, 50) < (2, 0):", (1, 50) < (2, 0))`,
    pitfalls: [
      "Writing `t = t + (99)` missing the comma — `(99)` is an int, raising `TypeError: can only concatenate tuple (not 'int') to tuple`!",
      "Assuming `b = a; a += (3,)` modifies `b` like lists do — WRONG! Since tuples are immutable, `a += (3,)` creates a new tuple, leaving `b` unchanged.",
      "Writing `(2) * 4` expecting `(2, 2, 2, 2)` — returns `8`."
    ],
    bestPractices: [
      "Always write `(item,)` when concatenating or replicating a single value onto a tuple.",
      "Avoid repeatedly doing `t += (x,)` inside large loops (O(n^2) copying)—accumulate in a list first and cast `tuple(L)` once at the end."
    ],
    questions: [
      {
        question: "Predict exact output:\na = (1, 2); b = a\na += (3,)\nprint(a, b)",
        answer: "(1, 2, 3) (1, 2)",
        level: "moderate",
        hint: "Can += mutate an immutable tuple in-place?",
        explanation: "Tuples are immutable, so += creates a new tuple (1, 2, 3) and rebinds `a`, while `b` remains pointing to (1, 2)."
      },
      {
        question: "What error occurs on: `(1, 2) + (3)`?",
        answer: "TypeError: can only concatenate tuple (not 'int') to tuple",
        level: "basic",
        explanation: "(3) evaluates to integer 3 without the trailing comma."
      },
      {
        question: "Evaluate: `print((1, 2, 99) < (1, 3, 0), () * 5 == ())`",
        answer: "True True",
        level: "basic",
        explanation: "Index 0 matches (1==1); index 1 compares 2 < 3 -> True. Empty tuple repeated any int times stays ()."
      },
      {
        question: "What is printed by: `print(5 in (1, (5,), 9), (5,) in (1, (5,), 9))`?",
        answer: "False True",
        level: "basic",
        explanation: "5 is nested inside an inner tuple, whereas (5,) is a direct top-level element."
      },
      {
        question: "Predict output: `print(('A',) * 0, ('A') * 3)`",
        answer: "() AAA",
        level: "moderate",
        explanation: "Multiplying a tuple by 0 yields empty tuple `()`, whereas `('A')` is a string so `'A' * 3` yields `'AAA'`."
      },
      {
        question: "Compare `(10, 20) < (10, 20, -5)`.",
        answer: "True",
        level: "basic",
        explanation: "First two items tie, so the shorter prefix tuple is considered smaller."
      }
    ],
    noteText: `TOPIC 4: TUPLE OPERATORS
========================
- +  : tuple + tuple -> NEW tuple (remember trailing comma for 1-tuple: t + (x,))
- += : Rebinds NEW tuple; aliases stay pointing to original tuple!
- *  : (x,) * n repeats element; (x) * n multiplies x itself!
- in : Top-level checks only
- <, > : Lexicographical element-by-element from index 0`
  },

  // =========================================================================
  // TOPIC 5: Tuple Traversal using for & while Loops
  // =========================================================================
  {
    topicIndex: 5,
    badge: "Loops on Tuples",
    title: "Tuple Traversal using `for` and `while` Loops",
    subtitle:
      "Iterate over tuples directly (`for item in t:`), by index (`range(len(t))`), via `enumerate(t)`, and with `while i < len(t):`, including nested tuple traversal.",
    analogyTitle: "Stepping Through Museum Pedestals Read-Only",
    analogyBody:
      "Traversing a tuple works identically to reading a list: use `for item in t:` when you only need values, `for i in range(len(t)):` (or `while i < len(t):`) when you need positions, and tuple unpacking directly inside loops like `for name, marks in students:`!",
    rulesTable: {
      headers: ["Loop Form", "Syntax", "When Preferred"],
      rows: [
        ["Direct Element for", "for x in t:", "Summing, searching, printing cleanly"],
        ["Index-based for", "for i in range(len(t)):", "Need index positions or reverse steps"],
        ["while Loop", "i = 0; while i < len(t):", "NCERT manual index iteration practice"],
        ["Unpacking Loop", "for x, y in pairs:", "Iterating nested pairs like ((1,2), (3,4))"]
      ]
    },
    codeTitle: "for Loop, while Loop & Nested Tuple Unpacking Traversal",
    codeCaption: "Demonstrating all 4 CBSE tuple traversal idioms cleanly.",
    codeFilename: "topic5_traversal.py",
    pythonCode: `scores = (88, 95, 76, 91)

# 1. Direct for loop
total = 0
for s in scores:
    total += s
print("Total (for):", total)

# 2. Index-based while loop
i = 0
while i < len(scores):
    print(f"Index {i}: {scores[i]}")
    i += 1

# 3. Direct unpacking over nested records!
students = (("Ananya", 95), ("Rohan", 89), ("Kabir", 92))
for name, mark in students:
    print(f"{name} scored {mark}")`,
    pitfalls: [
      "Writing `while i <= len(t):` instead of `< len(t)` — tries to read `t[len(t)]` and crashes with `IndexError`!",
      "Forgetting `i += 1` inside a `while` loop, creating an infinite loop.",
      "Attempting `t[i] = t[i] + 1` inside a `range(len(t))` loop — crashes with `TypeError` because tuples are immutable!"
    ],
    bestPractices: [
      "Prefer `for name, val in nested_tuples:` when traversing lists/tuples of structured pairs.",
      "Remember to place `i += 1` safely outside `if` branches in `while` loops so the index always advances."
    ],
    questions: [
      {
        question: "Predict the output:\nT = (10, 20, 30, 40)\ni = len(T) - 1\nwhile i >= 0:\n    print(T[i], end=' ')\n    i -= 2",
        answer: "40 20",
        level: "basic",
        hint: "Start at i=3 (40), then i=1 (20), then i=-1 stops.",
        explanation: "Prints reverse elements spaced by 2: indices 3 (40) and 1 (20)."
      },
      {
        question: "Why does `while i <= len(T): print(T[i]); i += 1` crash?",
        answer: "Raises IndexError on the last step when i equals len(T).",
        level: "basic",
        explanation: "Valid tuple indices end at len(T) - 1."
      },
      {
        question: "Trace output:\npairs = ((1, 2), (3, 4), (5, 6))\ns = 0\nfor a, b in pairs:\n    s += a * b\nprint(s)",
        answer: "44",
        level: "moderate",
        explanation: "1*2 + 3*4 + 5*6 = 2 + 12 + 30 = 44."
      },
      {
        question: "How many times does the loop run if `t = ()` in `for x in t:`?",
        answer: "0 times (never executes loop body).",
        level: "basic",
        explanation: "Iterating over an empty tuple immediately completes without running the body."
      },
      {
        question: "Predict output:\nT = ('A', 'B', 'C')\nfor i in range(-1, -len(T)-1, -1):\n    print(T[i], end='')",
        answer: "CBA",
        level: "moderate",
        explanation: "Negative indices -1, -2, -3 print 'C', 'B', 'A'."
      },
      {
        question: "Spot the error:\nT = (1, 2, 3)\nfor i in range(len(T)): T[i] *= 2",
        answer: "TypeError: 'tuple' object does not support item assignment",
        level: "basic",
        explanation: "Tuples cannot be updated via slot assignment T[i] = ... inside loops."
      }
    ],
    noteText: `TOPIC 5: TUPLE TRAVERSAL
=========================
- Direct : for x in t:
- Index  : for i in range(len(t)):
- While  : i = 0; while i < len(t): ... i += 1
- Paired : for a, b in nested_tuples:`
  }
];
