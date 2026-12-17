// Data for Topics 7..12 of CBSE Class 11 CS (083) Module 005_002: Python Lists

export const LIST_TOPICS_PART_2 = [
  // =========================================================================
  // TOPIC 7: Removing Elements
  // =========================================================================
  {
    topicIndex: 7,
    badge: "Deletion Methods",
    title: "Removing Elements: pop(), pop(index), remove(value), clear() & del",
    subtitle:
      "Compare return values (pop returns deleted element; remove/clear return None), error types (IndexError vs ValueError), and slice deletion with del L[start:stop].",
    analogyTitle: "Handing You the Removed Ticket vs Shredding Silently",
    analogyBody:
      "`pop()` takes an INDEX (default `-1`), removes the item, and HAND-DELIVERS it back as its return value (`x = L.pop()`). `remove(val)` searches by VALUE, shreds ONLY the first match, and returns `None`! Meanwhile `del L[1:3]` is a Python statement that deletes single slots, slices, or the entire variable.",
    rulesTable: {
      headers: ["Operation", "Input Argument", "Returns", "If Target Missing / Empty"],
      rows: [
        ["L.pop()", "None (defaults last, idx -1)", "Removed element", "IndexError: pop from empty list"],
        ["L.pop(idx)", "Integer index", "Removed element at idx", "IndexError: pop index out of range"],
        ["L.remove(val)", "Value to match", "None (FIRST match only)", "ValueError: list.remove(x): x not in list"],
        ["L.clear()", "None", "None (empties L -> [])", "No error even if L already empty"],
        ["del L[a:b]", "Statement (index or slice)", "Nothing (statement)", "del L deletes variable L completely!"]
      ]
    },
    codeTitle: "pop(), remove(), clear() & del Slice Statements Lab",
    codeCaption: "Observe return values, ValueError vs IndexError triggers, and how remove() only deletes the FIRST match.",
    codeFilename: "topic7_removing_elements.py",
    pythonCode: `L = [10, 20, 30, 20, 40, 50]

x = L.pop()             # Removes & returns last element (50)
y = L.pop(0)            # Removes & returns index 0 (10)
print("Popped:", x, y, "| Remaining:", L)

r = L.remove(20)        # Deletes FIRST 20 only; returns None!
print("remove(20) returned:", r, "| List now:", L)  # [30, 20, 40]

del L[0:2]              # Statement: deletes indices 0 and 1
print("After del L[0:2]:", L)   # [40]

L.clear()
print("After clear()   :", L)   # []`,
    pitfalls: [
      "Expecting `L.remove(20)` to delete ALL occurrences of 20 — NO, it only removes the FIRST match left-to-right!",
      "Passing a value instead of an index to `L.pop(30)` on `[10, 20, 30]` — raises `IndexError` because `pop()` expects an INDEX, not a value!",
      "Confusing `L.clear()` (empties list to `[]`, variable `L` still exists) with `del L` (destroys variable `L` -> NameError on reuse!)."
    ],
    bestPractices: [
      "Check `if val in L:` before `L.remove(val)` to avoid `ValueError` crashes.",
      "To remove ALL matches of `x`, filter with a comprehension: `L = [v for v in L if v != x]`.",
      "Remember the exact error contrast: missing index (`pop`) -> `IndexError`; missing value (`remove`) -> `ValueError`."
    ],
    questions: [
      {
        question: "Predict the output:\nL = [5, 10, 15, 10, 20]\na = L.pop(1)\nb = L.remove(10)\nprint(a, b, L)",
        answer: "10 None [5, 15, 20]",
        level: "moderate",
        hint: "pop(1) returns the removed 10; remove(10) removes the remaining 10 and returns None.",
        explanation: "After L.pop(1), a=10 and L=[5, 15, 10, 20]. Then L.remove(10) removes index 2's 10 and returns None -> [5, 15, 20]."
      },
      {
        question: "Contrast the exceptions raised when failing: [].pop() vs [1, 2].remove(9).",
        answer: "[].pop() raises IndexError; [1, 2].remove(9) raises ValueError.",
        level: "basic",
        explanation: "pop operates on positions (IndexError); remove searches by value (ValueError)."
      },
      {
        question: "What happens after running:\nL = [1, 2, 3]\ndel L\nprint(L)",
        answer: "NameError: name 'L' is not defined",
        level: "basic",
        explanation: "del L deletes the variable identifier itself (use L.clear() or del L[:] to empty the list)."
      },
      {
        question: "Trace output:\nL = [10, 20, 30, 40, 50]\ndel L[1:4:2]\nprint(L)",
        answer: "[10, 30, 50]",
        level: "moderate",
        explanation: "Slice [1:4:2] targets indices 1 (20) and 3 (40), deleting both and leaving [10, 30, 50]."
      },
      {
        question: "What is printed by:\nL = [1, 2, 3]\nprint(L.clear(), L)",
        answer: "None []",
        level: "basic",
        explanation: "clear() empties L in place and returns None."
      },
      {
        question: "Why does `for i in range(len(L)): L.pop(i)` raise IndexError when `L = [1, 2, 3, 4]` (unlike `L.pop()`)?",
        answer: "Calling L.pop(i) crashes with IndexError once L shrinks past length 2 (at i=2, L only has 2 elements left), whereas L.pop() removes from the tail safely.",
        level: "advanced",
        explanation: "Passing growing index `i` while shrinking `len(L)` causes `i` to cross the shrinking boundary at `i = 2` (`[2, 4]` -> no index `2`)."
      }
    ],
    noteText: `TOPIC 7: REMOVING ELEMENTS FROM LISTS
=======================================
- L.pop([idx]) : Deletes by index (default -1), RETURNS removed element (IndexError)
- L.remove(val): Deletes FIRST matching value, returns None (ValueError)
- L.clear()    : Empties list -> [], returns None
- del L[a:b]   : Statement deleting index/slice; 'del L' unbinds variable L!`
  },

  // =========================================================================
  // TOPIC 8: Utility and Search Methods
  // =========================================================================
  {
    topicIndex: 8,
    badge: "In-Place Methods",
    title: "Utility & Search Methods: count(), index(), reverse(), sort(reverse=True) & copy()",
    subtitle:
      "Master list search and ordering methods, spot the critical 'L = L.sort() returns None' CBSE exam trap, and trace optional start/stop bounds in L.index().",
    analogyTitle: "Rearranging Books on the Same Shelf vs Counting",
    analogyBody:
      "Every CBSE student MUST memorize this trap: `L.sort()` and `L.reverse()` rearrange `L` IN-PLACE and return `None`! If you write `L = L.sort()`, you overwrite your sorted list with `None`! Always call `L.sort()` on its own line, then `print(L)`.",
    rulesTable: {
      headers: ["Method", "Return Value", "Mutates L?", "Notes / Errors"],
      rows: [
        ["L.count(val)", "int (>= 0)", "No", "Returns 0 if missing (never errors)"],
        ["L.index(val[, s, e])", "int (lowest index)", "No", "Raises ValueError if missing! No list.find()!"],
        ["L.reverse()", "None", "YES (in-place)", "Different from L[::-1] which returns a copy"],
        ["L.sort(reverse=False)", "None", "YES (in-place)", "Fails with TypeError on mixed str + int!"],
        ["L.copy()", "NEW shallow list", "No", "Equivalent to L[:] and list(L)"]
      ]
    },
    codeTitle: "Search Bounds, In-Place sort()/reverse() & None-Return Trap",
    codeCaption: "Demonstrating count(), index(val, start, stop), sort(reverse=True), and why lists lack .find().",
    codeFilename: "topic8_utility_search.py",
    pythonCode: `L = [30, 10, 50, 10, 20, 10]

print("count(10)       :", L.count(10))          # 3
print("index(10)       :", L.index(10))          # 1 (first occurrence)
print("index(10, 2, 5) :", L.index(10, 2, 5))    # 3 (searches indices 2..4)

# Sorting & Reversing IN-PLACE
L.sort(reverse=True)
print("Sorted desc     :", L)                    # [50, 30, 20, 10, 10, 10]

L.reverse()
print("After reverse() :", L)                    # [10, 10, 10, 20, 30, 50]

# CBSE TRAP ALERT:
x = L.sort()
print("Return of L.sort():", x)                  # None!`,
    pitfalls: [
      "Writing `sorted_list = L.sort()` and printing `sorted_list` — prints `None`, because `.sort()` mutates `L` in-place!",
      "Calling `L.find(10)` expecting `-1` — WRONG! Strings have `.find()`, lists ONLY have `.index()` (`AttributeError: 'list' object has no attribute 'find'`)!",
      "Sorting mixed types `[10, 'Apple', 20].sort()` — raises `TypeError: '<' not supported between instances of 'str' and 'int'`."
    ],
    bestPractices: [
      "Check `if val in L: pos = L.index(val)` to locate values safely without ValueError.",
      "Call `L.sort()` as a standalone statement; if you need original `L` preserved, use `sorted(L)`.",
      "Use `L.count(val) > 0` or `val in L` before calling `L.index(val)`."
    ],
    questions: [
      {
        question: "Predict the exact output:\nL = [4, 1, 3]\nx = L.sort()\nprint(x, L)",
        answer: "None [1, 3, 4]",
        level: "basic",
        hint: "sort() returns None while mutating L in place.",
        explanation: "x stores None; meanwhile L was sorted ascending in place."
      },
      {
        question: "What happens when executing: [10, 20, 30].find(20)?",
        answer: "AttributeError: 'list' object has no attribute 'find'",
        level: "moderate",
        explanation: "Unlike str, Python list does NOT have a .find() method—use .index() or `in`."
      },
      {
        question: "Find the output:\nnums = [5, 8, 5, 2, 5]\nprint(nums.index(5, 1, 4), nums.count(99))",
        answer: "2 0",
        level: "moderate",
        explanation: "index(5, 1, 4) searches indices 1..3 and finds 5 at index 2. count(99) returns 0 without error."
      },
      {
        question: "What exception occurs on: ['a', 1, 'b'].sort()?",
        answer: "TypeError: '<' not supported between instances of 'int' and 'str'",
        level: "basic",
        explanation: "Python 3 refuses to compare strings and ints during sorting."
      },
      {
        question: "How is L.reverse() different from L[::-1]?",
        answer: "L.reverse() reverses L in-place and returns None; L[::-1] returns a NEW reversed list and leaves L unchanged.",
        level: "moderate",
        explanation: "Classic CBSE comparison between in-place method vs slicing expression."
      },
      {
        question: "Predict output:\nA = [1, 2]; B = A.copy()\nB.reverse()\nprint(A, B)",
        answer: "[1, 2] [2, 1]",
        level: "basic",
        explanation: "copy() makes B independent of A, so reversing B leaves A as [1, 2]."
      }
    ],
    noteText: `TOPIC 8: UTILITY & SEARCH METHODS
===================================
- L.count(x)     : Occurrences of x (0 if missing)
- L.index(x,s,e) : Lowest index (ValueError if missing; NO .find() on lists!)
- L.reverse()    : Mutates in-place, returns None
- L.sort(reverse=True): Mutates in-place, returns None
- L.copy()       : Independent shallow copy`
  },

  // =========================================================================
  // TOPIC 9: Built-in Functions & sort() vs sorted()
  // =========================================================================
  {
    topicIndex: 9,
    badge: "Built-in Functions",
    title: "Built-in Functions on Lists: len(), min(), max(), sum() & sorted(L) vs L.sort()",
    subtitle:
      "Compare non-destructive built-in functions (work on any iterable, preserve original list) against in-place list methods, and trace mixed-type/empty errors.",
    analogyTitle: "Examining a Sealed Album vs Rearranging the Album Itself",
    analogyBody:
      "Built-in functions `len(L)`, `min(L)`, `max(L)`, `sum(L)`, and `sorted(L)` NEVER modify `L`! Remember CBSE's #1 comparison question: `L.sort()` works ONLY on lists, modifies `L` in-place, and returns `None`; `sorted(L)` accepts ANY iterable (string, tuple, list), leaves it unchanged, and ALWAYS returns a NEW sorted list!",
    rulesTable: {
      headers: ["Built-in Function", "Accepts", "Return Value", "Edge Case / Error"],
      rows: [
        ["len(L)", "Any sequence/collection", "int element count", "len([]) == 0"],
        ["min(L) / max(L)", "Comparable non-empty iterable", "Smallest / Largest element", "ValueError on []! Works on all-strings too!"],
        ["sum(L[, start])", "Numeric iterable ONLY", "Total sum (int/float)", "TypeError on strings like ['a','b']!"],
        ["sorted(iter, reverse=False)", "ANY iterable (list/tuple/str)", "NEW sorted list", "Never mutates input; sorted('CAB')->['A','B','C']"],
        ["L.sort() vs sorted(L)", "Method vs Built-in", "None vs New List", "L.sort() mutates L; sorted(L) preserves L"]
      ]
    },
    codeTitle: "Built-in Aggregators, String min/max/sorted & Error Cases",
    codeCaption: "Observe sorted() working on strings & tuples, sum() rejecting strings, and L.sort() vs sorted(L).",
    codeFilename: "topic9_builtin_functions.py",
    pythonCode: `scores = [85, 92, 78, 95, 88]

print("len :", len(scores), "| min:", min(scores), "| max:", max(scores), "| sum:", sum(scores))
print("Average:", sum(scores) / len(scores))

# sorted() preserves original list AND accepts tuples/strings!
new_sorted = sorted(scores, reverse=True)
print("sorted(scores, reverse=True):", new_sorted)
print("Original scores unchanged   :", scores)
print("sorted('PYTHON')            :", sorted("PYTHON"))

# min/max work on pure strings (ASCII lexicographical), BUT sum() rejects strings!
words = ["apple", "Zebra", "banana"]
print("min(words):", min(words), "| max(words):", max(words))  # 'Zebra' (ASCII 90!), 'banana'`,
    pitfalls: [
      "Expecting `sum(['a', 'b'])` to concatenate strings — WRONG! Python raises `TypeError: unsupported operand type(s) for +: 'int' and 'str'`! Use `''.join()` instead.",
      "Calling `min([])` or `max([])` on an empty list — raises `ValueError: min() arg is an empty sequence`.",
      "Forgetting `min(['Zebra', 'apple'])` returns `'Zebra'` (ASCII 90 < 97), NOT `'apple'`!"
    ],
    bestPractices: [
      "Check `if nums:` before computing `min(nums)`, `max(nums)`, or `sum(nums) / len(nums)` to avoid ValueError / ZeroDivisionError.",
      "Use `sorted(L)` when you still need the original insertion order of `L` later in your program.",
      "Remember `sorted()` ALWAYS returns a `list`, even when passed a string or tuple."
    ],
    questions: [
      {
        question: "List 3 key differences between `L.sort()` and `sorted(L)` for a 3-mark CBSE question.",
        answer: "1. L.sort() mutates L in-place; sorted(L) leaves L unchanged. 2. L.sort() returns None; sorted(L) returns a NEW sorted list. 3. L.sort() works only on lists; sorted() accepts any iterable (tuple, str, dict, list).",
        level: "basic",
        explanation: "One of the highest-frequency theory questions in Class 11 CBSE CS (083)."
      },
      {
        question: "Predict output: print(min(['cat', 'Apple', 'bat']), sorted('312'))",
        answer: "Apple ['1', '2', '3']",
        level: "moderate",
        hint: "Uppercase 'A' (65) precedes 'b'(98) & 'c'(99); sorted() returns a list of 1-char strings.",
        explanation: "min() compares ASCII codes ('Apple' starts with 65). sorted('312') unpacks characters into a sorted list."
      },
      {
        question: "What error occurs on: sum(['10', '20'])?",
        answer: "TypeError: unsupported operand type(s) for +: 'int' and 'str'",
        level: "basic",
        explanation: "sum() starts at 0 (int) and refuses to add strings."
      },
      {
        question: "What does `sum([10, 20], 5)` return?",
        answer: "35",
        level: "moderate",
        explanation: "The optional second argument (5) sets the starting accumulator value: 5 + 10 + 20 = 35."
      },
      {
        question: "What happens on `max([])`?",
        answer: "ValueError: max() arg is an empty sequence",
        level: "basic",
        explanation: "There is no maximum element in an empty list unless default=... is provided."
      },
      {
        question: "Predict output: T = (30, 10, 20); R = sorted(T); print(type(R).__name__, R)",
        answer: "list [10, 20, 30]",
        level: "basic",
        explanation: "Even given a tuple T, sorted() always returns a list."
      }
    ],
    noteText: `TOPIC 9: BUILT-IN FUNCTIONS & sort() vs sorted()
==================================================
- len(L), min(L), max(L), sum(L) -> DO NOT modify L
- sum() works ONLY on numeric elements (TypeError on strings)
- L.sort()  : List-only, IN-PLACE, returns None
- sorted(X) : Any iterable, NON-DESTRUCTIVE, returns NEW list`
  },

  // =========================================================================
  // TOPIC 10: Shallow Copy vs Deep Copy
  // =========================================================================
  {
    topicIndex: 10,
    badge: "Nested Memory",
    title: "Shallow Copy vs Deep Copy in Nested Lists: copy.copy() vs copy.deepcopy()",
    subtitle:
      "Master memory reference graphs for nested 2D lists: see why L.copy(), L[:], and copy.copy(L) share inner nested lists, whereas copy.deepcopy(L) clones every nested level.",
    analogyTitle: "Copying Folder Shortcuts vs Duplicating the Entire Hard Drive",
    analogyBody:
      "A shallow copy (`B = A.copy()` or `B = A[:]`) creates a new outer folder `B`, so appending a new row to `B` doesn't change `A`. HOWEVER, the inner subfolders inside `B` (like `B[0]`) still point to the EXACT SAME inner list objects as `A[0]`! Only `copy.deepcopy(A)` recursively clones every nested sublist independently.",
    rulesTable: {
      headers: ["Copy Technique", "Outer List Shared?", "Inner Nested Sublists Shared?", "Test Condition"],
      rows: [
        ["B = A  (Assignment Alias)", "YES (A is B == True)", "YES (A[0] is B[0] == True)", "EVERY change syncs"],
        ["B = A.copy() / A[:] / copy.copy(A)", "NO (A is B == False)", "YES (A[0] is B[0] == True!)", "B.append() ok; B[0][0]=9 corrupts A!"],
        ["B = copy.deepcopy(A)", "NO (A is B == False)", "NO (A[0] is B[0] == False)", "100% isolated at ALL depths"]
      ]
    },
    codeTitle: "Verifying copy.copy() vs copy.deepcopy() Using `is` Operator",
    codeCaption: "Watch outer vs inner object identity on mutating nested matrix entries.",
    codeFilename: "topic10_shallow_deep_copy.py",
    pythonCode: `import copy

A = [[1, 2], [3, 4]]

# 1. Shallow copy: outer list is new, inner sublists are SHARED!
S = copy.copy(A)    # Same effect as A.copy() or A[:]
S[0][0] = 999
print("After shallow edit S[0][0]=999 -> A:", A, "| A[0] is S[0]:", A[0] is S[0])

# Reset A
A = [[1, 2], [3, 4]]

# 2. Deep copy: completely independent nested clones!
D = copy.deepcopy(A)
D[0][0] = 777
print("After deep edit    D[0][0]=777 -> A:", A, "| D:", D, "| A[0] is D[0]:", A[0] is D[0])`,
    pitfalls: [
      "Using `A.copy()` or `A[:]` on a 2D matrix and thinking edits like `B[1][2] = 0` won't affect `A` — they WILL!",
      "Thinking shallow copy affects 1D flat lists of ints — for flat 1D lists (`[1, 2, 3]`), ints are immutable so shallow copy is already completely safe!",
      "Forgetting `import copy` before calling `copy.deepcopy(A)`."
    ],
    bestPractices: [
      "Use `L.copy()` or `L[:]` for flat 1D lists; use `copy.deepcopy(L)` whenever nested mutable objects (lists/dicts) exist inside `L`.",
      "Always verify nested independence in exams by checking both `A is B` AND `A[0] is B[0]`."
    ],
    questions: [
      {
        question: "Predict the exact output:\nimport copy\nA = [[10, 20], [30, 40]]\nB = A.copy()\nB[1][0] = 99\nprint(A[1][0], A is B, A[1] is B[1])",
        answer: "99 False True",
        level: "moderate",
        hint: "A.copy() makes a shallow copy—new outer list, shared inner rows.",
        explanation: "A is B is False (different outer containers), but A[1] is B[1] is True (shared inner list), so B[1][0]=99 changes A[1][0] to 99."
      },
      {
        question: "Trace output:\nA = [[1, 2], [3, 4]]\nB = A[:]\nB.append([5, 6])\nprint(len(A), len(B))",
        answer: "2 3",
        level: "advanced",
        hint: "Appending to outer B modifies only B's outer container.",
        explanation: "Outer list B is separate from outer list A, so appending [5, 6] to B increases len(B) to 3 while len(A) stays 2."
      },
      {
        question: "What does `copy.deepcopy(A)` guarantee when A contains nested lists?",
        answer: "Both outer and all inner nested mutable containers are recursively duplicated, so no references are shared between A and its copy.",
        level: "basic",
        explanation: "Mutating any element at any depth in the deep copy never affects the original."
      },
      {
        question: "Compare `A = [1, 2, 3]; B = A.copy(); B[0] = 9`. Does `A[0]` change? Why?",
        answer: "No! Integers are immutable, so B[0] = 9 replaces the slot in outer list B without touching A.",
        level: "moderate",
        explanation: "Shallow copy pitfalls only surface when elements INSIDE the list are mutable objects (like inner lists or dicts)."
      },
      {
        question: "Which module provides deepcopy()?",
        answer: "The built-in `copy` module (`import copy`).",
        level: "basic",
        explanation: "Python lists have `.copy()` built-in for shallow copies, while `deepcopy()` must be imported from `copy`."
      },
      {
        question: "Predict output:\nimport copy\nM = [[1], [2]]\nN = copy.deepcopy(M)\nN[0].append(99)\nprint(M, N)",
        answer: "[[1], [2]] [[1, 99], [2]]",
        level: "basic",
        explanation: "Because N is a deep copy, appending 99 to N[0] leaves M[0] untouched."
      }
    ],
    noteText: `TOPIC 10: SHALLOW COPY vs DEEP COPY
===================================
- L.copy() / L[:] / copy.copy(L) -> Shallow: new outer list, SHARED inner lists
- copy.deepcopy(L)               -> Deep   : new outer AND new inner lists
- Test rule: For shallow B = A.copy(): (A is B) == False, (A[0] is B[0]) == True.`
  },

  // =========================================================================
  // TOPIC 11: Core List Algorithms
  // =========================================================================
  {
    topicIndex: 11,
    badge: "NCERT Algorithms",
    title: "Core List Algorithms: Linear Search, Max/Min & Distinct Second Largest Element",
    subtitle:
      "Write clean, exam-standard O(n) algorithms without relying on max()/min() shortcuts: linear search with early exit, manual extrema tracking, and single-pass distinct second maximum.",
    analogyTitle: "Gold & Silver Medalists in a Single Parade",
    analogyBody:
      "To find the distinct Second Largest number cleanly even when duplicates exist (like `[89, 89, 67]`), think of a podium: keep TWO variables (`first` = Gold, `second` = Silver) initialized to `None`! Whenever a strictly larger score beats Gold (`x > first`), demote old Gold into Silver before crowning new Gold. Otherwise check if `x != first` and beats Silver!",
    rulesTable: {
      headers: ["Algorithm", "Time Complexity", "Key Logic / Edge Case", "CBSE Marks"],
      rows: [
        ["Linear Search", "O(n)", "Scan i from 0..n-1; return i on match, -1 after loop!", "2-3 Marks"],
        ["Manual Max & Min", "O(n)", "Initialize BOTH best = L[0] (NEVER 0 for negative lists!)", "2-3 Marks"],
        ["Distinct 2nd Largest", "O(n) single pass", "Handle duplicate maxima [90, 90, 80] -> 80!", "3-4 Marks"]
      ]
    },
    codeTitle: "Linear Search, Safe Extrema (Negative Numbers!) & 2nd Max",
    codeCaption: "Demonstrating why initializing max_val = 0 fails on negative lists, plus duplicate-safe 2nd max logic.",
    codeFilename: "topic11_core_algorithms.py",
    pythonCode: `# 1. Linear Search returning index or -1
def linear_search(L, target):
    for i in range(len(L)):
        if L[i] == target:
            return i
    return -1

# 2. Manual Max & Min without built-in functions
def find_min_max(L):
    if not L:
        return None, None
    mn = mx = L[0]          # NEVER initialize to 0 (breaks negative lists!)
    for val in L[1:]:
        if val < mn: mn = val
        if val > mx: mx = val
    return mn, mx

# 3. Single-Pass Distinct Second Largest (handles duplicates!)
def second_largest(L):
    first = second = None
    for x in L:
        if first is None or x > first:
            second = first
            first = x
        elif x != first and (second is None or x > second):
            second = x
    return second

data = [-15, -3, -42, -3, -9]
print("Index of -42:", linear_search(data, -42))
print("Min & Max   :", find_min_max(data))         # (-42, -3)
print("2nd Largest :", second_largest(data))       # -9 (skips duplicate -3!)`,
    pitfalls: [
      "Initializing `max_val = 0` — BUG! On a list of negative numbers `[-10, -5, -20]`, `max_val` stays `0`, returning a fake number not even in the list!",
      "Finding 2nd largest via `sorted(L)[-2]` on `[50, 50, 40]` — returns `50` instead of distinct `40` unless deduplicated (`sorted(set(L))[-2]`).",
      "Putting `else: return -1` INSIDE the linear search loop — returns `-1` after checking only `L[0]`!"
    ],
    bestPractices: [
      "Always initialize `mn = mx = L[0]` after checking `if not L:`.",
      "Place `return -1` AFTER the loop finishes in linear search.",
      "Verify your 2nd largest code against all-equal (`[5, 5, 5] -> None`) and negative-number (`[-5, -2] -> -5`) inputs."
    ],
    questions: [
      {
        question: "Why does initializing `mx = 0` break a manual maximum algorithm?",
        answer: "If all elements in the list are negative (e.g., [-12, -5, -30]), `val > 0` is never True, wrongly returning 0!",
        level: "basic",
        explanation: "Always initialize `mx = L[0]` (provided list is non-empty)."
      },
      {
        question: "Spot the classic bug:\ndef search(L, key):\n    for i in range(len(L)):\n        if L[i] == key: return i\n        else: return -1",
        answer: "`else: return -1` exits on iteration i = 0 whenever L[0] != key, without checking the rest of the list!",
        level: "basic",
        explanation: "Remove the `else:` and place `return -1` outside (after) the `for` loop."
      },
      {
        question: "What does `sorted([10, 40, 40, 20])[-2]` return, and why might that be wrong for '2nd highest marks'?",
        answer: "It returns 40 instead of distinct 2nd highest 20 because sorting keeps duplicate 40s.",
        level: "moderate",
        explanation: "Use `sorted(set(L))[-2]` or the single-pass `x != first` algorithm to skip duplicate maxima."
      },
      {
        question: "Trace `second_largest([5, 5, 5])` using the single-pass algorithm.",
        answer: "Returns None (first=5, second=None), because no distinct second value exists.",
        level: "moderate",
        explanation: "x == first fails both `x > first` and `x != first`, safely returning None."
      },
      {
        question: "What is the worst-case number of comparisons made by Linear Search on a list of N elements?",
        answer: "N comparisons (when the target is at index N-1 or absent).",
        level: "basic",
        explanation: "Linear search inspects elements sequentially from index 0 up to N-1, giving O(N) time complexity."
      },
      {
        question: "Modify linear search logic in one phrase to count ALL indices where `target` occurs rather than just the first.",
        answer: "Append matching index `i` to a results list instead of returning immediately on the first match.",
        level: "moderate",
        explanation: "`pos = [i for i in range(len(L)) if L[i] == target]` collects every matching index."
      }
    ],
    noteText: `TOPIC 11: CORE LIST ALGORITHMS
================================
1. Linear Search: return i inside if L[i]==target; return -1 AFTER loop!
2. Manual Max/Min: initialize mn = mx = L[0] (after checking non-empty L).
3. Distinct 2nd Largest (single pass O(n)):
   - If x > first: second = first; first = x
   - Elif x != first and (second is None or x > second): second = x`
  },

  // =========================================================================
  // TOPIC 12: Advanced List Processing & 2D Matrix Addition
  // =========================================================================
  {
    topicIndex: 12,
    badge: "2D Matrices & Processing",
    title: "Advanced List Processing: Adjacent Swap, Frequency Tally, Deduplication & Matrix Addition",
    subtitle:
      "Implement 4-mark CBSE practical programs: swapping adjacent pairs in-place without crashing on odd lengths, frequency dictionaries, preserving order while deduplicating, and 2D matrix addition.",
    analogyTitle: "Partner Dance in Pairs & Grid-by-Grid Overlay",
    analogyBody:
      "When swapping adjacent pairs (`[10, 20, 30, 40, 50]` -> `[20, 10, 40, 30, 50]`), walk in steps of `2` stopping BEFORE `len(L) - 1` (`range(0, len(L)-1, 2)`) so an odd leftover element waits peacefully without an IndexError! For 2D Matrix Addition `C = A + B`, iterate `i` over rows and `j` over columns.",
    rulesTable: {
      headers: ["Program", "Loop Header / Technique", "Key Guard", "Order Preserved?"],
      rows: [
        ["Adjacent Pair Swap", "for i in range(0, len(L)-1, 2): L[i],L[i+1]=L[i+1],L[i]", "Stops at len(L)-1 so odd last element never fails!", "Swapped pairs"],
        ["Order-Preserving Deduplicate", "res = []\nfor x in L:\n  if x not in res: res.append(x)", "Unlike list(set(L)), keeps original first-seen order!", "YES"],
        ["Frequency Counter", "freq[x] = freq.get(x, 0) + 1", "Clean dict accumulator without KeyError", "Insertion order (3.7+)"],
        ["2D Matrix Addition", "C[i][j] = A[i][j] + B[i][j]", "Requires equal rows & cols between A and B!", "Grid indices"]
      ]
    },
    codeTitle: "CBSE 4-Mark Practical Suite: Swap, Deduplicate, Frequency & 2D Matrix Addition",
    codeCaption: "Four standard Class 11 final practical & board programming solutions.",
    codeFilename: "topic12_advanced_processing.py",
    pythonCode: `# 1. Swap adjacent pairs safely (handles odd & even lengths!)
nums = [10, 20, 30, 40, 50]
for i in range(0, len(nums) - 1, 2):
    nums[i], nums[i + 1] = nums[i + 1], nums[i]
print("Adjacent swapped:", nums)   # [20, 10, 40, 30, 50]

# 2. Remove duplicates preserving original order
raw = [4, 2, 4, 7, 2, 9, 4]
unique = []
for x in raw:
    if x not in unique:
        unique.append(x)
print("Unique ordered  :", unique) # [4, 2, 7, 9]

# 3. Element Frequency Dictionary
freq = {}
for x in raw:
    freq[x] = freq.get(x, 0) + 1
print("Frequencies     :", freq)   # {4: 3, 2: 2, 7: 1, 9: 1}

# 4. 2D Matrix Addition C = A + B
A = [[1, 2, 3], [4, 5, 6]]
B = [[10, 20, 30], [40, 50, 60]]
C = [[A[i][j] + B[i][j] for j in range(len(A[0]))] for i in range(len(A))]
print("Matrix Sum A+B  :", C)`,
    pitfalls: [
      "Writing `range(0, len(L), 2)` in adjacent swap — on a 5-element list `i = 4` tries to access `L[4 + 1] = L[5]` and crashes with `IndexError`!",
      "Using `list(set(L))` when CBSE asks to remove duplicates 'maintaining original order' — sets are unordered!",
      "Creating result matrix C using `C = [[0]*cols]*rows` — shared-row bug causes earlier rows to overwrite!"
    ],
    bestPractices: [
      "Always pair `range(0, len(L) - 1, 2)` with Python's tuple-swap `L[i], L[i+1] = L[i+1], L[i]`.",
      "Always build fresh output rows inside matrix loops (`row = []`, then `C.append(row)`) rather than `*` repetition.",
      "Before adding two matrices, verify `len(A) == len(B)` and `len(A[0]) == len(B[0])`."
    ],
    questions: [
      {
        question: "Why MUST the adjacent-swap loop stop at `len(L) - 1` instead of `len(L)`?",
        answer: "When len(L) is odd (e.g., 5), the last index (4) has no right neighbor (5), so `range(0, 5, 2)` hits `i=4` and `L[i+1]` raises IndexError.",
        level: "basic",
        explanation: "`range(0, len(L) - 1, 2)` ensures `i + 1 < len(L)` is always guaranteed."
      },
      {
        question: "Predict the output:\nL = [1, 2, 3, 4, 5, 6]\nfor i in range(0, len(L)-1, 2):\n    L[i], L[i+1] = L[i+1], L[i]\nprint(L)",
        answer: "[2, 1, 4, 3, 6, 5]",
        level: "basic",
        explanation: "Pairs (0,1), (2,3), and (4,5) swap cleanly."
      },
      {
        question: "What advantage does `if x not in unique: unique.append(x)` have over `list(set(raw))`?",
        answer: "It preserves the original order of first appearance, whereas `set()` may reorder elements.",
        level: "moderate",
        explanation: "Sets do not guarantee positional ordering across runs."
      },
      {
        question: "Given 3x4 matrices A and B, how many scalar additions are performed to compute A + B?",
        answer: "12 additions (3 rows * 4 columns).",
        level: "basic",
        explanation: "Each position (i, j) adds one pair A[i][j] + B[i][j]."
      },
      {
        question: "Write an expression to compute the sum of row index 1 in 2D matrix M = [[1, 2], [3, 4], [5, 6]].",
        answer: "sum(M[1])  -> evaluates to 7",
        level: "basic",
        explanation: "Since M[1] is the sublist [3, 4], built-in sum(M[1]) adds the entire row cleanly."
      },
      {
        question: "Predict output:\nM = [[1, 2], [3, 4]]\ncol0 = [row[0] for row in M]\nprint(sum(col0))",
        answer: "4",
        level: "moderate",
        explanation: "Extracts column 0 ([1, 3]) and sums it to 4."
      }
    ],
    noteText: `TOPIC 12: ADVANCED LIST PROCESSING & 2D MATRICES
================================================
1. Adjacent Swap: for i in range(0, len(L)-1, 2): L[i], L[i+1] = L[i+1], L[i]
2. Ordered Deduplicate: check 'if x not in res: res.append(x)'
3. Frequency Tally: freq[x] = freq.get(x, 0) + 1
4. Matrix Sum: C[i][j] = A[i][j] + B[i][j] (fresh rows, never [[0]*c]*r!)`
  }
];
