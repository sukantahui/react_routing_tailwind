// Data for Topics 6..10 of CBSE Class 11 CS (083) Module 005_003: Python Tuples

export const TUPLE_TOPICS_PART_2 = [
  // =========================================================================
  // TOPIC 6: Built-in Functions & Tuple Methods
  // =========================================================================
  {
    topicIndex: 6,
    badge: "Built-ins & Methods",
    title: "Built-in Functions & Methods: len(), max(), min(), sum(), sorted(), count(), index()",
    subtitle:
      "Master all built-in aggregators plus the ONLY two tuple methods (`count` and `index`), and notice why `sorted(t)` ALWAYS returns a LIST, never a tuple!",
    analogyTitle: "Checking Stats & Sorting Into a New Tray",
    analogyBody:
      "Tuples lack a `.sort()` method completely—instead, pass any tuple to built-in `sorted(t)`. Crucial CBSE exam fact: `sorted(t)` ALWAYS returns a Python `LIST` `[...]` (so if you want a sorted tuple back, wrap it with `tuple(sorted(t))`)!",
    rulesTable: {
      headers: ["Function / Method", "Return Type", "Example on T = (30, 10, 20, 10)", "Watchout / Error"],
      rows: [
        ["len(T)", "int", "4", "Works even on nested/empty tuples"],
        ["min(T) / max(T)", "Smallest / Largest item", "10 / 30", "ValueError on empty (); TypeError on mixed int+str"],
        ["sum(T)", "int / float", "70", "Numbers only (TypeError on strings)"],
        ["sorted(T, reverse=...)", "NEW LIST [...]", "[10, 10, 20, 30]", "Returns LIST, NOT tuple!"],
        ["T.count(val)", "int (>= 0)", "T.count(10) -> 2", "Returns 0 if missing"],
        ["T.index(val[, s, e])", "int (lowest index)", "T.index(10) -> 1", "Raises ValueError if absent"]
      ]
    },
    codeTitle: "Aggregators, sorted(t) Returning List, count() & index()",
    codeCaption: "Verify return types and exception cases across tuple built-in functions and methods.",
    codeFilename: "topic6_builtins_methods.py",
    pythonCode: `T = (30, 10, 45, 10, 25)

print("len:", len(T), "| min:", min(T), "| max:", max(T), "| sum:", sum(T))
print("count(10)   :", T.count(10))         # 2
print("index(10, 2):", T.index(10, 2))      # 3

# IMPORTANT: sorted(T) returns a LIST!
s_list = sorted(T, reverse=True)
print("sorted(T) type:", type(s_list).__name__, "| value:", s_list)

# To get a sorted TUPLE:
s_tuple = tuple(sorted(T))
print("tuple(sorted):", type(s_tuple).__name__, "| value:", s_tuple)`,
    pitfalls: [
      "Thinking `sorted((3, 1, 2))` returns `(1, 2, 3)` — NO, `sorted()` ALWAYS returns a `list` `[1, 2, 3]`!",
      "Calling `T.sort()` — raises `AttributeError: 'tuple' object has no attribute 'sort'`!",
      "Calling `max((10, 'hi', 20))` — raises `TypeError` because ints and strings cannot be compared in Python 3."
    ],
    bestPractices: [
      "Wrap `tuple(sorted(t))` whenever you actually need the sorted result back as an immutable tuple.",
      "Always guard `t.index(val)` with `if val in t:` to prevent `ValueError`."
    ],
    questions: [
      {
        question: "Predict the exact output:\nt = (4, 1, 3)\nr = sorted(t)\nprint(type(r).__name__, r)",
        answer: "list [1, 3, 4]",
        level: "basic",
        hint: "What container type does built-in sorted() always produce?",
        explanation: "sorted() takes any iterable (including tuples) and returns a new sorted list."
      },
      {
        question: "What error occurs on `(5, 2, 8).sort()`?",
        answer: "AttributeError: 'tuple' object has no attribute 'sort'",
        level: "basic",
        explanation: "Tuples are immutable and have no in-place sort() method."
      },
      {
        question: "Find the output: `T = (2, 4, 2, 6, 2); print(T.count(2), T.index(2, 1, 4))`",
        answer: "3 2",
        level: "moderate",
        explanation: "2 appears 3 times; searching indices 1..3 finds first 2 at index 2."
      },
      {
        question: "Predict output: `print(min(('dog', 'Cat', 'ant')))`",
        answer: "Cat",
        level: "moderate",
        explanation: "Uppercase 'C' (ASCII 67) is smaller than lowercase 'a' (97) and 'd' (100)."
      },
      {
        question: "What happens on `sum(('10', '20'))` vs `max(('10', '20'))`?",
        answer: "sum() raises TypeError (strings not numeric); max() succeeds returning '20'.",
        level: "moderate",
        explanation: "Strings are comparable (max works), but sum() strictly adds numbers."
      },
      {
        question: "Write a 1-line expression to compute the average of a numeric tuple `marks` rounded to 2 decimal places.",
        answer: "round(sum(marks) / len(marks), 2)",
        level: "basic",
        explanation: "Combines built-ins sum() and len() without mutating marks."
      }
    ],
    noteText: `TOPIC 6: TUPLE BUILT-INS & METHODS
==================================
- Only 2 tuple methods: t.count(val), t.index(val[, start[, stop]])
- Built-ins: len(t), min(t), max(t), sum(t), sorted(t)
- CRITICAL EXAM RULE: sorted(t) returns a LIST [...], NOT a tuple! Wrap tuple(sorted(t)) if needed.`
  },

  // =========================================================================
  // TOPIC 7: Tuple Packing, Unpacking & Swapping
  // =========================================================================
  {
    topicIndex: 7,
    badge: "Packing & Swapping",
    title: "Tuple Packing & Unpacking: a, b, c = t & Swapping Variables a, b = b, a",
    subtitle:
      "Master implicit tuple packing without parentheses, exact-count sequence unpacking, wildcard `*rest` unpacking, and Python's classic single-line variable swap `a, b = b, a`.",
    analogyTitle: "Boxing Parcels Together & Delivering Directly to Named Desks",
    analogyBody:
      "Writing `t = 10, 20, 30` PACKS three values into a single tuple automatically. Conversely, `a, b, c = t` UNPACKS each slot into separate variables in one clean step! Even better, `a, b = b, a` evaluates the right side FIRST (packing a hidden tuple `(b, a)`), then unpacks straight into `a, b`—zero temporary variables needed!",
    rulesTable: {
      headers: ["Pattern", "Mechanism", "Example", "Count Mismatch Error"],
      rows: [
        ["Tuple Packing", "Comma-separated RHS -> 1 tuple", "t = 10, 'CS', 95.0", "Always packs exact items"],
        ["Exact Unpacking", "LHS variables == len(tuple)", "a, b, c = (10, 20, 30)", "Too few/many vars -> ValueError!"],
        ["Swap Idiom", "Right packs (b, a), Left unpacks", "a, b = b, a", "Works simultaneously for any N vars!"],
        ["Extended * Unpack", "*var absorbs 0+ extras into LIST", "first, *mid, last = (1,2,3,4)", "Only ONE * allowed on LHS"]
      ]
    },
    codeTitle: "Packing, Unpacking, ValueError Trap & Multi-Variable Rotation",
    codeCaption: "Trace simultaneous right-side evaluation in `a, b = b, a + b` (Fibonacci swap!) and `*rest`.",
    codeFilename: "topic7_packing_unpacking.py",
    pythonCode: `# 1. Packing & Unpacking
info = 101, "Ananya", 96.5       # Packed automatically!
roll, name, score = info        # Unpacked into 3 variables
print(f"Roll={roll}, Name={name}, Score={score}")

# 2. Classic Python Swap (evaluates right side BEFORE assigning!)
x, y = 10, 25
x, y = y, x
print("After swap: x =", x, "| y =", y)

# 3. Fibonacci 1-line simultaneous update!
a, b = 0, 1
for _ in range(5):
    print(a, end=" ")
    a, b = b, a + b             # Old 'a' is used in 'a + b' before overwriting!
print()

# 4. Extended unpacking (*rest always produces a LIST!)
head, *middle, tail = (10, 20, 30, 40, 50)
print("head:", head, "| middle (list):", middle, "| tail:", tail)`,
    pitfalls: [
      "Unpacking with mismatched variable count: `a, b = (1, 2, 3)` — raises `ValueError: too many values to unpack (expected 2)`!",
      "Tracing `a, b = b, a + b` sequentially like `a = b; b = a + b` — WRONG! Right-hand side `(b, a + b)` is fully evaluated FIRST before updating `a` and `b`!",
      "Expecting `*rest` in `x, *rest = (1, 2, 3)` to produce a tuple — starred target ALWAYS collects leftover values into a `list` `[2, 3]`!"
    ],
    bestPractices: [
      "Always match exact variable counts during standard unpacking (`len(lhs) == len(rhs)`).",
      "Use `a, b = b, a` cleanly for swaps (adjacent swap, bubble sort, Fibonacci series) instead of a temporary `temp` variable."
    ],
    questions: [
      {
        question: "Predict the exact output:\na, b = 5, 10\na, b = b * 2, a + b\nprint(a, b)",
        answer: "20 15",
        level: "moderate",
        hint: "Evaluate BOTH expressions on the right using OLD values of a and b first!",
        explanation: "Right side evaluates to (10 * 2, 5 + 10) = (20, 15). Then unpacked into a=20, b=15."
      },
      {
        question: "What error occurs when executing: `x, y = (1, 2, 3)`?",
        answer: "ValueError: too many values to unpack (expected 2)",
        level: "basic",
        explanation: "Standard unpacking requires equal numbers of targets and sequence items."
      },
      {
        question: "Predict output:\nfirst, *rest = (100,)\nprint(first, type(rest).__name__, rest)",
        answer: "100 list []",
        level: "advanced",
        explanation: "first gets 100, and *rest collects 0 remaining items into an empty list []."
      },
      {
        question: "Rotate 3 variables left (`x<-y, y<-z, z<-x`) in ONE Python line.",
        answer: "x, y, z = y, z, x",
        level: "basic",
        explanation: "Tuple packing on the right evaluates (y, z, x) before unpacking back."
      },
      {
        question: "Can tuple unpacking be used on strings or lists too?",
        answer: "Yes! e.g. `c1, c2 = 'Hi'` sets c1='H', c2='i', and `p, q = [7, 8]` sets p=7, q=8.",
        level: "moderate",
        explanation: "Sequence unpacking works on any iterable matching length."
      },
      {
        question: "What is the output of: `a, b, c = 1, 2, 3; t = a, b; print(t)`?",
        answer: "(1, 2)",
        level: "basic",
        explanation: "a=1, b=2 get packed into tuple (1, 2)."
      }
    ],
    noteText: `TOPIC 7: TUPLE PACKING, UNPACKING & SWAPPING
============================================
- Packing   : t = 10, 20, 30     -> (10, 20, 30)
- Unpacking : a, b, c = t        -> requires exact count match (else ValueError)
- Swapping  : a, b = b, a        -> RHS packed FIRST before assigning LHS!
- Extended  : x, *rest = (1,2,3) -> rest is LIST [2, 3]`
  },

  // =========================================================================
  // TOPIC 8: Returning Multiple Values from Functions
  // =========================================================================
  {
    topicIndex: 8,
    badge: "Function Multi-Return",
    title: "Returning Multiple Values from Functions via Tuple Unpacking",
    subtitle:
      "See how Python functions simulate multiple return values cleanly by packing comma-separated return items into a single tuple, plus built-in `divmod(a, b)`.",
    analogyTitle: "Courier Delivering One Sealed Package Containing 3 Results",
    analogyBody:
      "Technically, every Python function returns ONE object. When you write `return mn, mx, avg`, Python implicitly packs those values into a single tuple `(mn, mx, avg)`! Callers can either capture the package as one tuple `stats = analyze(L)` OR unpack directly at the call site: `low, high, avg = analyze(L)`!",
    rulesTable: {
      headers: ["Call Style", "Syntax", "Result / Variables", "Notes"],
      rows: [
        ["Function return", "return min(L), max(L)", "Returns single tuple (mn, mx)", "Implicit tuple packing"],
        ["Single Receiver", "res = get_stats(nums)", "type(res) is tuple", "Access via res[0], res[1]"],
        ["Direct Unpacking", "lo, hi = get_stats(nums)", "lo=min, hi=max (scalars)", "Variable count MUST match!"],
        ["Built-in Example", "q, r = divmod(17, 5)", "q = 3, r = 2", "Returns (quotient, remainder) tuple"]
      ]
    },
    codeTitle: "Multiple Return Values & Built-in `divmod()` Demo",
    codeCaption: "Compare receiving the returned tuple as one object vs direct unpacking.",
    codeFilename: "topic8_multi_return.py",
    pythonCode: `def circle_metrics(radius):
    pi = 3.14159
    area = round(pi * radius * radius, 2)
    circum = round(2 * pi * radius, 2)
    return area, circum          # Implicitly returns 1 tuple (area, circum)

# Style 1: Capture as single tuple
ans = circle_metrics(5)
print("As single tuple:", ans, "| type:", type(ans).__name__)

# Style 2: Direct unpacking at call site
a, c = circle_metrics(5)
print(f"Unpacked -> Area={a}, Circumference={c}")

# Built-in multi-return function: divmod(a, b) -> (a // b, a % b)
quotient, remainder = divmod(23, 5)
print(f"23 divided by 5 -> quotient={quotient}, remainder={remainder}")`,
    pitfalls: [
      "Thinking Python returns separate unboxed items — technically ONE `tuple` object is returned and unpacked if requested.",
      "Writing two separate `return` statements (`return area` followed by `return circum`) — WRONG! Execution exits immediately at the FIRST `return` statement!",
      "Unpacking into wrong variable count (`a, b, c = circle_metrics(5)`) -> raises `ValueError`."
    ],
    bestPractices: [
      "Combine multiple outputs cleanly onto one `return val1, val2` line rather than mutating globals.",
      "Remember built-in `divmod(a, b)` returns `(a // b, a % b)` as a standard CBSE example of tuple multi-return."
    ],
    questions: [
      {
        question: "Predict the exact output:\ndef calc(x):\n    return x*x, x*x*x\nres = calc(3)\nprint(type(res).__name__, res)",
        answer: "tuple (9, 27)",
        level: "basic",
        explanation: "Comma-separated return expressions automatically pack into a tuple."
      },
      {
        question: "What does `q, r = divmod(19, 4)` store in `q` and `r`?",
        answer: "q = 4, r = 3",
        level: "basic",
        explanation: "divmod(19, 4) returns tuple (19 // 4, 19 % 4) = (4, 3)."
      },
      {
        question: "Why doesn't the second return run below?\ndef f(a):\n    return a + 1\n    return a + 2",
        answer: "A function terminates immediately upon executing the first `return` statement.",
        level: "basic",
        explanation: "To return both values, write `return a + 1, a + 2`."
      },
      {
        question: "What happens if `a, b, c = calc(4)` is called when `calc` returns `(16, 64)`?",
        answer: "ValueError: not enough values to unpack (expected 3, got 2)",
        level: "basic",
        explanation: "Three target variables cannot unpack a 2-element tuple."
      },
      {
        question: "Trace output:\ndef swap_pair(p, q):\n    return q, p\nx = swap_pair(7, 9)\nprint(x[0] - x[1])",
        answer: "2",
        level: "moderate",
        explanation: "x receives tuple (9, 7), so x[0] - x[1] is 9 - 7 = 2."
      },
      {
        question: "Give one practical function in CBSE practicals where returning a tuple improves code clarity.",
        answer: "Returning `(vowels, consonants, digits)` from a text analyzer or `(mn, mx)` from a list stats function.",
        level: "moderate",
        explanation: "Avoids global variables and keeps functions pure and modular."
      }
    ],
    noteText: `TOPIC 8: MULTIPLE FUNCTION RETURNS
==================================
- 'return a, b, c' packs values into a single tuple (a, b, c).
- Receiver options:
    1) res = func()       -> res is a tuple
    2) x, y, z = func()   -> unpacked directly (counts must match!)
- Built-in example: q, r = divmod(a, b) returns (a // b, a % b).`
  },

  // =========================================================================
  // TOPIC 9: Type Conversion Between Lists and Tuples
  // =========================================================================
  {
    topicIndex: 9,
    badge: "list() <-> tuple()",
    title: "Type Conversion Between Lists & Tuples: list(tuple) and tuple(list)",
    subtitle:
      "Convert cleanly between mutable lists and immutable tuples, apply the standard CBSE indirect-update pattern (`tuple -> list -> mutate -> tuple`), and spot constructor traps.",
    analogyTitle: "Unlocking Into a Binder, Editing, Then Re-Sealing",
    analogyBody:
      "Whenever a CBSE question says 'Change or insert an item inside an existing tuple T', remember the 3-step roundtrip: (1) unlock `L = list(T)`, (2) modify `L` using `.append()`, `.sort()`, or `L[i] = val`, and (3) seal it back: `T = tuple(L)`!",
    rulesTable: {
      headers: ["Conversion", "Syntax", "Example", "Note"],
      rows: [
        ["Tuple -> List", "list(T)", "list((10, 20)) -> [10, 20]", "Shallow conversion (outer container becomes mutable list)"],
        ["List -> Tuple", "tuple(L)", "tuple([10, 20]) -> (10, 20)", "Locks outer slots as immutable tuple"],
        ["Indirect Edit Idiom", "L=list(T); ...; T=tuple(L)", "Sort/insert items indirectly", "Creates a NEW tuple bound to T"],
        ["Constructor Error", "list(5) / tuple(5)", "TypeError (int not iterable)", "Only iterables can be converted"]
      ]
    },
    codeTitle: "3-Step Indirect Tuple Update & Roundtrip Conversion",
    codeCaption: "Modify and sort values held in a tuple cleanly via list() and tuple() roundtrip.",
    codeFilename: "topic9_conversion.py",
    pythonCode: `T = (30, 10, 40, 20)
print("Before:", T, "| id:", id(T))

# Indirect update + sort via list() roundtrip
temp_list = list(T)       # Step 1: Convert to mutable list
temp_list.append(50)      # Step 2: Mutate freely
temp_list.sort()
T = tuple(temp_list)      # Step 3: Convert back to tuple

print("After :", T, "| new id:", id(T))

# Edge case: converting empty & single-element containers
print("tuple([])   ->", tuple([]))
print("list((99,)) ->", list((99,)))`,
    pitfalls: [
      "Expecting `list(T)` to change `T` in-place — `list(T)` creates a separate list copy; `T` stays a tuple unless reassigned `T = tuple(...)`.",
      "Passing nested tuples `((1, 2), (3, 4))` to `list()` expecting inner tuples to ALSO convert to lists — `list()` only converts the OUTER level (`[(1, 2), (3, 4)]`)!",
      "Forgetting to assign `L = list(T)` (writing just `list(T)` alone)."
    ],
    bestPractices: [
      "Always follow the clean 3-step roundtrip `L = list(T) -> mutate L -> T = tuple(L)` for CBSE tuple-modification questions.",
      "Remember `list()` / `tuple()` constructors convert ONLY one level deep."
    ],
    questions: [
      {
        question: "Predict the exact output:\nT = (10, 20, 30)\nL = list(T)\nL.insert(1, 15)\nprint(T, tuple(L))",
        answer: "(10, 20, 30) (10, 15, 20, 30)",
        level: "basic",
        hint: "Does modifying L affect original T?",
        explanation: "list(T) creates an independent list copy, so T stays (10, 20, 30) while tuple(L) prints (10, 15, 20, 30)."
      },
      {
        question: "What does `list(((1, 2), (3, 4)))` produce?",
        answer: "[(1, 2), (3, 4)] (outer becomes list; inner tuples stay tuples!)",
        level: "moderate",
        explanation: "list() performs a shallow 1-level conversion of its direct elements."
      },
      {
        question: "How do you sort the items of tuple `T = (5, 1, 4)` and store the result back as a tuple?",
        answer: "T = tuple(sorted(T))  (or L = list(T); L.sort(); T = tuple(L))",
        level: "basic",
        explanation: "tuple(sorted(T)) is the cleanest 1-line idiom."
      },
      {
        question: "What is printed by: `print(tuple([]), list(()))`?",
        answer: "() []",
        level: "basic",
        explanation: "Empty list converts to empty tuple `()`, empty tuple converts to empty list `[]`."
      },
      {
        question: "What happens if someone writes `tuple([10])`?",
        answer: "(10,) (1-element tuple with trailing comma)",
        level: "basic",
        explanation: "One-element tuples print with a trailing comma."
      },
      {
        question: "Predict output: `x = (1, 2); y = tuple(x); print(x is y)`",
        answer: "True",
        level: "advanced",
        explanation: "As an optimization in CPython, calling `tuple(t)` on an existing tuple simply returns the same immutable tuple object!"
      }
    ],
    noteText: `TOPIC 9: LIST <-> TUPLE CONVERSION
==================================
- list(T)  : Outer tuple -> new mutable list (inner items stay as-is)
- tuple(L) : Outer list  -> new immutable tuple
- CBSE Indirect Edit Pattern:
    L = list(T); L.append(val); T = tuple(L)`
  },

  // =========================================================================
  // TOPIC 10: When to Use Tuples Over Lists
  // =========================================================================
  {
    topicIndex: 10,
    badge: "Design & Performance",
    title: "When to Use Tuples Over Lists: Performance, Read-Only Safety & Dictionary Keys",
    subtitle:
      "Analyze real-world and CBSE exam justifications for choosing tuples over lists: write-protection, lower memory footprint & faster creation, and hashability for dictionary keys and sets.",
    analogyTitle: "Carved Granite Milestone vs Erasable Notepad",
    analogyBody:
      "Use a LIST when data changes over time (shopping cart items, student marks being entered, sorting logs). Use a TUPLE when structure is fixed (GPS coordinates, weekdays, RGB triplets, multi-part dictionary keys): Python uses less RAM, constructs tuples faster via constant folding, and prevents accidental `.sort()`/`append()` bugs!",
    rulesTable: {
      headers: ["Comparison Criterion", "Tuple (...)", "List [...]", "Winner for Fixed Data"],
      rows: [
        ["Mutability / Safety", "Immutable (write-protected)", "Mutable (can be corrupted)", "Tuple (data integrity)"],
        ["Memory Footprint", "Smaller fixed block (no over-alloc)", "Larger + dynamic slack buffer", "Tuple (lighter RAM)"],
        ["Iteration / Creation Speed", "Faster (CPython constant folding)", "Slightly slower allocation", "Tuple"],
        ["Dictionary Key / Set Item", "YES (if all items immutable/hashable)", "NO -> TypeError: unhashable!", "Tuple ONLY!"],
        ["API / Methods", "count(), index() (2 methods)", "11 methods (append, sort, pop...)", "List for dynamic data"]
      ]
    },
    codeTitle: "Measuring sys.getsizeof() & Testing Hashable Dictionary Keys",
    codeCaption: "Compare memory sizes of equal-length tuple vs list, plus tuple composite keys in dicts/sets.",
    codeFilename: "topic10_tuple_vs_list.py",
    pythonCode: `import sys

t = (10, 20, 30, 40, 50)
l = [10, 20, 30, 40, 50]

print(f"Memory -> Tuple: {sys.getsizeof(t)} bytes | List: {sys.getsizeof(l)} bytes")

# 1. Valid Dictionary Key (Immutable Coordinates -> City)
grid_cities = {
    (22.76, 88.37): "Barrackpore",
    (28.61, 77.20): "New Delhi"
}
print("City at (22.76, 88.37):", grid_cities[(22.76, 88.37)])

# 2. Invalid Dictionary Key (List fails!)
try:
    bad = {[22.76, 88.37]: "Barrackpore"}
except TypeError as e:
    print("List as dict key failed:", e)`,
    pitfalls: [
      "Using a list as a dictionary key or inside a set — ALWAYS raises `TypeError: unhashable type: 'list'`.",
      "Thinking ANY tuple is valid as a dictionary key — remember `(1, [2, 3])` contains a mutable list so it is ALSO unhashable!",
      "Forcing a tuple when you constantly need to add/remove items — converting tuple -> list -> tuple repeatedly degrades performance!"
    ],
    bestPractices: [
      "Use composite tuples like `(student_id, subject_code)` as dictionary keys cleanly.",
      "Use tuples for constants (`DAYS = ('Mon', 'Tue', ...)`), heterogeneous fixed records, and multiple return values."
    ],
    questions: [
      {
        question: "Give 3 CBSE exam reasons why tuples are preferred over lists when storing constant configuration data.",
        answer: "1. Write-protection / data integrity (cannot mutate accidentally). 2. Smaller memory footprint & faster iteration. 3. Can be used as dictionary keys / set elements (when holding immutable items).",
        level: "basic",
        explanation: "Standard 3-mark conceptual comparison question."
      },
      {
        question: "Why does `d = {[1, 2]: 'A'}` raise a TypeError while `d = {(1, 2): 'A'}` succeeds?",
        answer: "Dictionary keys must be hashable (immutable); lists are mutable (`unhashable type: 'list'`), whereas tuples of immutables have a fixed hash.",
        level: "moderate",
        explanation: "If a key mutated, its hash bucket in the dictionary would break!"
      },
      {
        question: "Which consumes more memory for the same 100 integers: a list or a tuple, and why?",
        answer: "A list consumes more memory because Python pre-allocates extra buffer space for dynamic growth (`append`/`insert`).",
        level: "moderate",
        explanation: "Tuples have fixed size so Python allocates exact required memory."
      },
      {
        question: "Will `set([(1, 2), (1, [2])])` succeed or crash?",
        answer: "Crashes with TypeError: unhashable type: 'list' because `(1, [2])` contains a mutable list.",
        level: "advanced",
        explanation: "A tuple is only hashable when every item inside it recursively is hashable."
      },
      {
        question: "Choose List vs Tuple for: (a) Daily changing live queue of patients, (b) RGB constants of brand colors.",
        answer: "(a) List (mutable insertions/removals); (b) Tuple (fixed immutable 3-tuple constants).",
        level: "basic",
        explanation: "Match container mutability to whether data evolves."
      },
      {
        question: "What does `hash((1, 2))` return vs `hash([1, 2])`?",
        answer: "hash((1, 2)) returns an integer hash value; hash([1, 2]) raises TypeError.",
        level: "moderate",
        explanation: "Built-in hash() confirms hashability."
      }
    ],
    noteText: `TOPIC 10: WHEN TO USE TUPLES OVER LISTS
=======================================
Choose TUPLE when:
1. Read-only / write protection is needed (constants, records)
2. Lower RAM & faster construction/iteration matters
3. Composite key is needed in a dict or set (all items must be immutable!)
Choose LIST when:
- Data grows/shrinks/sorts dynamically (queues, inventories, accumulating results)`
  }
];
