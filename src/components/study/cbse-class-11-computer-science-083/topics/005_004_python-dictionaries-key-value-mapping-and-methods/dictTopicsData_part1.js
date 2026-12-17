// Data for Topics 0..6 of CBSE Class 11 CS (083) Module 005_004: Python Dictionaries

export const DICT_TOPICS_PART_1 = [
  // =========================================================================
  // TOPIC 0: Concept of Dictionaries
  // =========================================================================
  {
    topicIndex: 0,
    badge: "Key-Value Mapping",
    title: "Concept of Dictionaries: Unordered (Insertion-Ordered in Python 3.7+) Key-Value Mappings",
    subtitle:
      "Understand Python dictionaries as fast hash-table key-value mappings—contrast positional indexing (L[0]) against associative lookup (D[key]), insertion order guarantees, and equality.",
    analogyTitle: "An Indexable Word-to-Definition Encyclopedia vs Numbered Train Coaches",
    analogyBody:
      "Lists and tuples locate elements by numeric seat offset (0, 1, 2...). A dictionary maps meaningful keys (roll numbers, names, product IDs) directly to values (D['Ananya'] -> 96) in O(1) average lookup time! While logically considered key-indexed mappings, Python 3.7+ guarantees preserving key insertion order—yet equality (==) compares pairs regardless of order!",
    rulesTable: {
      headers: ["Property", "Dictionary (dict) Behaviour", "Example", "Compare vs Sequence (list)"],
      rows: [
        ["Lookup Mechanism", "Associative by immutable KEY (D[k])", "D['CS'] -> 96", "Lists use positional index 0..n-1"],
        ["Ordering", "Insertion-ordered guaranteed (Python 3.7+)", "list(D) preserves insertion order", "Equality == ignores insertion order!"],
        ["Mutability", "Mutable container (add, edit, remove pairs)", "D['Math'] = 92", "Keys immutable; dict itself mutable"],
        ["Slicing?", "NOT supported (D[0:2] raises TypeError!)", "No numeric positions", "Sequences support slicing; dicts do NOT"]
      ]
    },
    codeTitle: "Key-Value Lookup, Insertion Order & Order-Independent Equality",
    codeCaption: "Compare associative lookup against sequences and verify why D[0] looks up key 0, not position 0!",
    codeFilename: "topic0_dict_concept.py",
    pythonCode: `marks = {"Ananya": 96, "Rohan": 89, "Kabir": 93}
print("Student marks :", marks)
print("Lookup 'Rohan':", marks["Rohan"])

# Insertion order preserved when iterating (Python 3.7+)
print("Keys in order :", list(marks.keys()))

# Yet equality (==) compares pairs REGARDLESS of order!
d1 = {"a": 1, "b": 2}
d2 = {"b": 2, "a": 1}
print("d1 == d2:", d1 == d2)     # True!

# No integer positional indexing or slicing:
try:
    print(marks[0])              # Searches for KEY 0, not index 0!
except KeyError as e:
    print("marks[0] raised KeyError:", e)`,
    pitfalls: [
      "Expecting marks[0] to fetch the first dictionary value like a list — WRONG! marks[0] searches for key 0 and raises KeyError if 0 is absent!",
      "Trying marks[0:2] slicing on a dictionary — raises TypeError: unhashable type: 'slice'!",
      "Thinking `{'a': 1, 'b': 2} == {'b': 2, 'a': 1}` is False — dict equality only checks matching key-value pairs, NOT insertion order."
    ],
    bestPractices: [
      "Use dictionaries whenever fast O(1) lookup by meaningful identifier (roll no, word, ID) matters.",
      "Do not rely on D[0] positional indexing unless integers are actual keys in D."
    ],
    questions: [
      {
        question: "Predict the exact output:\nD = {'x': 10, 'y': 20}\nprint(D == {'y': 20, 'x': 10}, D['x'])",
        answer: "True 10",
        level: "basic",
        explanation: "Dictionary equality checks matching key-value sets regardless of insertion order; D['x'] retrieves 10."
      },
      {
        question: "What happens when executing: `D = {'a': 100, 'b': 200}; print(D[0])`?",
        answer: "KeyError: 0",
        level: "basic",
        hint: "Python dictionaries are NOT indexed by numeric offset.",
        explanation: "D[0] looks for integer key 0, which does not exist in D."
      },
      {
        question: "Why does D[0:2] raise TypeError on a dictionary?",
        answer: "Dictionaries are mappings, not ordered position sequences, so slicing is unsupported (slice objects are unhashable).",
        level: "moderate",
        explanation: "Convert list(D.items())[0:2] if you truly need a slice of entries."
      },
      {
        question: "From which Python version did dictionaries officially guarantee preserving insertion order?",
        answer: "Python 3.7 (as a formal language specification).",
        level: "basic",
        explanation: "Implemented as an optimization in CPython 3.6 and standardized across Python 3.7+."
      },
      {
        question: "What does `bool({})` evaluate to?",
        answer: "False (empty dictionary is falsy).",
        level: "basic",
        explanation: "Any non-empty dictionary evaluates to True."
      },
      {
        question: "Why is dictionary key lookup typically O(1) instead of scanning all items like list linear search O(n)?",
        answer: "Python hashes each key directly to its memory bucket location using an internal hash table.",
        level: "moderate",
        explanation: "Direct hash computation avoids sequential comparisons."
      }
    ],
    noteText: `TOPIC 0: CONCEPT OF DICTIONARIES
==================================
- Mapping of unique immutable KEY -> VALUE pairs.
- Associative lookup O(1) average via D[key] (NOT numeric index D[0] unless 0 is a key).
- Python 3.7+ preserves insertion order; equality (==) ignores order.
- Slicing D[0:2] is invalid (TypeError).`
  },

  // =========================================================================
  // TOPIC 1: Creating Dictionaries & dict.fromkeys()
  // =========================================================================
  {
    topicIndex: 1,
    badge: "Dict Creation",
    title: "Creating Dictionaries: {k: v}, Empty {}, dict() Constructor & dict.fromkeys()",
    subtitle:
      "Master dictionary literals, why `{} creates a dict (never an empty set), dict() keyword/pair forms, zip pairing dict(zip(keys, vals)), and the mutable-default fromkeys()` trap.",
    analogyTitle: "Empty Braces Always Belong to Dictionary First",
    analogyBody:
      "Important CBSE trap: `{} ALWAYS creates an empty dict (type({}) == dict), NEVER a set (empty sets require set()). Also watch dict.fromkeys(['A', 'B'], []): if you pass a mutable list [] as default, EVERY key points to the SAME shared list! Always use comprehension {k: [] for k in keys}` for fresh lists!",
    rulesTable: {
      headers: ["Creation Form", "Code Example", "Result", "Watchout"],
      rows: [
        ["Empty Literal", "d = {}", "{}", "type({}) is dict, NOT set!"],
        ["dict(k=v)", "dict(roll=1, name='Amit')", "{'roll': 1, 'name': 'Amit'}", "Keys must be valid identifiers"],
        ["dict(pairs / zip)", "dict(zip(['a','b'], [1,2]))", "{'a': 1, 'b': 2}", "Cleanest 2-list merge idiom"],
        ["dict.fromkeys(seq)", "dict.fromkeys(['a', 'b'])", "{'a': None, 'b': None}", "Default value defaults to None"],
        ["dict.fromkeys(seq, 0)", "dict.fromkeys(['a', 'b'], 0)", "{'a': 0, 'b': 0}", "NEVER pass mutable [] as default!"]
      ]
    },
    codeTitle: "All Dictionary Creation Patterns & the Mutable fromkeys() Trap",
    codeCaption: "Demonstrating {}, dict(zip()), dict(k=v), and shared-reference danger in fromkeys(..., []).",
    codeFilename: "topic1_creating_dicts.py",
    pythonCode: `# 1. Empty dict vs empty set
empty_d = {}
print("type({}):", type(empty_d).__name__)     # dict (for empty set use set()!)

# 2. Constructors & zip()
d1 = dict(Physics=91, Chemistry=88, CS=97)
keys = ["Math", "English"]
vals = [94, 89]
d2 = dict(zip(keys, vals))
d3 = dict([("India", "New Delhi"), ("Japan", "Tokyo")])
print("d1:", d1)
print("d2 (zip):", d2)
print("d3 (pairs):", d3)

# 3. dict.fromkeys(): default value is None if omitted
init = dict.fromkeys(["X", "Y", "Z"], 0)
print("fromkeys(keys, 0):", init)

# 4. TRAP: Mutable default in fromkeys shares ONE list!
bad = dict.fromkeys(["A", "B"], [])
bad["A"].append(10)
print("TRAP shared list:", bad)                # {'A': [10], 'B': [10]}!!`,
    pitfalls: [
      "Thinking `s = {} creates an empty set — FALSE! type({}) is ALWAYS dict`.",
      "Writing dict(1='One') with numeric/quoted keyword keys — raises SyntaxError because keyword identifiers cannot start with digits!",
      "Passing a mutable object like [] or `{} to dict.fromkeys(keys, [])` — all keys share one identical object!"
    ],
    bestPractices: [
      "Use dict(zip(keys_list, values_list)) cleanly to pair two parallel lists into a dictionary.",
      "Use dict.fromkeys(keys, 0) only with immutable scalars (0, None, 'N/A')."
    ],
    questions: [
      {
        question: "What is the exact output of:\na = {}\nb = set()\nprint(type(a).__name__, type(b).__name__)",
        answer: "dict set",
        level: "basic",
        explanation: "Empty curly braces {} default to dictionary in Python; an empty set requires set()."
      },
      {
        question: "Predict exact output:\nd = dict.fromkeys(['P', 'Q'], [])\nd['P'].append(5)\nprint(d)",
        answer: "{'P': [5], 'Q': [5]}",
        level: "advanced",
        hint: "fromkeys assigns the SAME list reference to both keys.",
        explanation: "Because [] is evaluated once and shared across all keys, appending via d['P'] mutates d['Q'] simultaneously."
      },
      {
        question: "What does dict.fromkeys('ABA', 0) return?",
        answer: "{'A': 0, 'B': 0}",
        level: "moderate",
        explanation: "A string iterates char-by-char ('A', 'B', 'A'); duplicate key 'A' keeps one entry -> {'A': 0, 'B': 0}."
      },
      {
        question: "Write a 1-line call to combine names = ['A', 'B'] and scores = [90, 85] into a dictionary.",
        answer: "dict(zip(names, scores))",
        level: "basic",
        explanation: "zip() pairs elements into tuples [('A', 90), ('B', 85)] which dict() converts cleanly."
      },
      {
        question: "What happens if the default argument is omitted in dict.fromkeys([1, 2])?",
        answer: "Values default to None: `{1: None, 2: None}`.",
        level: "basic",
        explanation: "The second parameter of fromkeys defaults to None."
      },
      {
        question: "Why does dict(1='CS') raise a SyntaxError?",
        answer: "Keyword argument names in dict(k=v) must be valid Python identifiers (cannot start with a digit like 1).",
        level: "moderate",
        explanation: "Use `{1: 'CS'} or dict([(1, 'CS')])` when keys are integers."
      }
    ],
    noteText: `TOPIC 1: CREATING DICTIONARIES
================================
- {} always creates empty dict (NOT set!).
- dict(a=1, b=2) creates string keys.
- dict(zip(keys, vals)) merges two lists into a dict.
- dict.fromkeys(seq[, val]) sets uniform default (None if omitted). Avoid mutable val like []!`
  },

  // =========================================================================
  // TOPIC 2: Rules for Dictionary Keys
  // =========================================================================
  {
    topicIndex: 2,
    badge: "Hashable & Unique Keys",
    title: "Rules for Dictionary Keys: Must Be Immutable (Hashable) and Unique",
    subtitle:
      "Master Python's key constraints: why ints, floats, strings, and pure tuples succeed while lists/dicts/sets raise TypeError, duplicate key overwrites, and the 1 == True == 1.0 trap.",
    analogyTitle: "Unique Engraved Locker Labels That Never Shift",
    analogyBody:
      "Imagine filing documents inside numbered hash buckets. Every key MUST be immutable (have a permanent, never-changing hash value) so its bucket never gets lost—so int, float, str, and pure tuple (1, 2) are allowed, whereas mutable list, dict, or set crash with TypeError: unhashable type! Also, duplicate keys overwrite the value while keeping the FIRST key's position!",
    rulesTable: {
      headers: ["Candidate Key", "Valid Dict Key?", "Reason / Behaviour"],
      rows: [
        ["int, float, str, bool", "YES", "All are immutable & hashable"],
        ["(10, 20)  (pure tuple)", "YES", "All nested items are immutable"],
        ["[10, 20] or {1, 2} or {'a': 1}", "NO -> TypeError", "Mutable types are unhashable!"],
        ["(10, [20, 30])", "NO -> TypeError", "Tuple contains mutable list [20, 30] -> unhashable!"],
        ["{'a': 1, 'b': 2, 'a': 9}", "Valid ({'a': 9, 'b': 2})", "Duplicate key updates value, preserves 1st key order"],
        ["{1: 'Int', True: 'Bool'}", "Valid ({1: 'Bool'})", "Since 1 == True (equal hash), True overwrites value keeping key 1!"]
      ]
    },
    codeTitle: "Testing Hashability, Duplicate Key Overwrites & 1 == True Trap",
    codeCaption: "Observe valid vs invalid keys and why `{1: 'A', True: 'B', 1.0: 'C'} produces {1: 'C'}`!",
    codeFilename: "topic2_key_rules.py",
    pythonCode: `# 1. Duplicate keys overwrite values, preserving FIRST key's position
d = {"A": 10, "B": 20, "A": 99}
print("Duplicate key overwrite:", d)       # {'A': 99, 'B': 20}

# 2. Classic Python Hash Collision Equivalence: 1 == True == 1.0
tricky = {1: "IntOne", True: "BoolTrue", 1.0: "FloatOne"}
print("Length of tricky:", len(tricky), "| dict:", tricky)  # 1 | {1: 'FloatOne'}

# 3. Testing invalid mutable keys
for bad_key in ([1, 2], {"x": 1}, (1, [2, 3])):
    try:
        test = {bad_key: "val"}
    except TypeError as err:
        print(f"Key {bad_key!r} failed -> {err}")`,
    pitfalls: [
      "Thinking (1, [2, 3]) is a valid key just because the outer type is tuple — FALSE! All nested elements inside a tuple key must ALSO be immutable.",
      "Thinking `{1: 'a', True: 'b'} creates TWO keys — because 1 == True and hash(1) == hash(True)`, Python treats them as the SAME key!",
      "Assuming duplicate keys in a literal raise an error — Python silently keeps the LAST assigned value for that key."
    ],
    bestPractices: [
      "Stick to strings, integers, and pure tuples (row, col) as dictionary keys.",
      "Check key case (key.lower()) if you want case-insensitive uniqueness like 'India' vs 'india'."
    ],
    questions: [
      {
        question: "Predict the exact output:\nD = {'a': 1, 'b': 2, 'a': 3}\nprint(len(D), list(D.keys()), D['a'])",
        answer: "2 ['a', 'b'] 3",
        level: "basic",
        hint: "Duplicate key 'a' updates the existing slot rather than appending at the end.",
        explanation: "First key 'a' keeps its initial position while its value becomes 3 -> len is 2, keys are ['a', 'b'], value is 3."
      },
      {
        question: "Which of these raises TypeError when used as a dictionary key?\nA) '083'  B) (1, 'A')  C) (1, ['A'])  D) 3.14",
        answer: "C) (1, ['A'])",
        level: "moderate",
        explanation: "Option C contains a mutable list inside the tuple, making it unhashable."
      },
      {
        question: "Predict the exact output:\nD = {True: 'Yes', 1: 'One'}\nprint(D)",
        answer: "{True: 'One'}",
        level: "advanced",
        hint: "First key object inserted stays (True), while the later value ('One') wins!",
        explanation: "Because True == 1 and hash(True) == hash(1), key 1 overwrites the value of existing key True."
      },
      {
        question: "Explain why lists are rejected as dictionary keys.",
        answer: "Lists are mutable; if a key changed after insertion, its hash code would change and it could no longer be found in its hash bucket.",
        level: "basic",
        explanation: "TypeError: unhashable type: 'list'."
      },
      {
        question: "Are '1' (string) and 1 (integer) considered duplicate keys in `{1: 'int', '1': 'str'}`?",
        answer: "No! 1 == '1' is False, so both coexist as distinct keys.",
        level: "basic",
        explanation: "Types int and str are distinct and not equal."
      },
      {
        question: "Can a function or boolean (False) be a valid dictionary key?",
        answer: "Yes! Both False (0) and immutable functions/None are hashable in Python.",
        level: "moderate",
        explanation: "Watch out: False and 0 share the same hash bucket (False == 0)."
      }
    ],
    noteText: `TOPIC 2: RULES FOR DICTIONARY KEYS
====================================
1. MUST be hashable/immutable: int, float, str, bool, tuple of immutables.
   - Forbidden (TypeError): list, dict, set, tuple containing list e.g. (1, [2]).
2. MUST be unique: duplicate keys overwrite the value cleanly (1 == True == 1.0!).`
  },

  // =========================================================================
  // TOPIC 3: Rules for Dictionary Values
  // =========================================================================
  {
    topicIndex: 3,
    badge: "Unrestricted Values",
    title: "Rules for Dictionary Values: Any Data Type Allowed (Mutable, Immutable & Duplicates)",
    subtitle:
      "Understand that unlike keys, dictionary VALUES have ZERO restrictions—they may be duplicates, None, mutable lists, or deeply nested dictionaries.",
    analogyTitle: "Strict Address Labels, Anything Inside the Parcels",
    analogyBody:
      "While Python is ultra-strict about locker keys (immutable & unique), it puts ZERO restrictions on what you store INSIDE a dictionary value! Two different students 'Ananya' and 'Rohan' can both have identical score 95, or each subject key 'CS' can hold a whole mutable list of test scores [94, 98, 96].",
    rulesTable: {
      headers: ["Value Characteristic", "Allowed?", "Example", "Note"],
      rows: [
        ["Duplicate values across keys", "YES", "{'A': 100, 'B': 100}", "Keys stay distinct, values freely repeat"],
        ["Mutable objects (list/set/dict)", "YES!", "{'scores': [90, 95]}", "Can append in-place via D['scores'].append(99)!"],
        ["Mixed value types in same dict", "YES", "{'id': 1, 'name': 'X', 'ok': True}", "Heterogeneous values supported"],
        ["None value", "YES", "{'phone': None}", "Valid value; note D.get('phone') matches key!"]
      ]
    },
    codeTitle: "Duplicate, Mutable & Heterogeneous Values in One Dictionary",
    codeCaption: "Demonstrating in-place modification of a list stored inside a dictionary value.",
    codeFilename: "topic3_value_rules.py",
    pythonCode: `student = {
    "roll": 101,
    "name": "Ananya",
    "marks": [92, 95],        # Mutable list value!
    "optional_marks": [92, 95], # Duplicate value allowed!
    "remarks": None           # None value allowed
}

# Mutate list value directly in-place:
student["marks"].append(98)
print("Updated student:", student)
print("Duplicates count in values:", list(student.values()).count(92))`,
    pitfalls: [
      "Confusing key uniqueness with value uniqueness — duplicate VALUES are completely valid (`{'a': 5, 'b': 5}`).",
      "Calling D['remarks'] when 'remarks': None and assuming D.get('remarks') is None means the key is missing — check 'remarks' in D to distinguish a missing key from a key mapped to None!"
    ],
    bestPractices: [
      "Store per-category items naturally in dictionary-of-lists: grouped[category].append(item).",
      "Use 'k' in D rather than D.get('k') is not None whenever None is a legitimate stored value."
    ],
    questions: [
      {
        question: "Compare key rules vs value rules in a Python dictionary (2 marks).",
        answer: "Keys must be unique and immutable/hashable; values have no restrictions—they can be duplicated and can be mutable (lists, dicts) or immutable.",
        level: "basic",
        explanation: "Standard CBSE Class 11 comparison question."
      },
      {
        question: "Predict output:\nD = {'a': [1, 2], 'b': [1, 2]}\nD['a'].append(3)\nprint(D)",
        answer: "{'a': [1, 2, 3], 'b': [1, 2]}",
        level: "basic",
        explanation: "The two literal lists [1, 2] are distinct objects, so mutating D['a'] leaves D['b'] untouched."
      },
      {
        question: "If `D = {'x': None}, what does D.get('x') return vs 'x' in D`?",
        answer: "D.get('x') returns None, while 'x' in D returns True.",
        level: "moderate",
        explanation: "Using in avoids confusing a stored None value with an absent key."
      },
      {
        question: "Can a dictionary hold BOTH integer values and nested dictionary values at the same time?",
        answer: "Yes! Dictionary values can mix any Python data types freely.",
        level: "basic",
        explanation: "Values are completely heterogeneous."
      },
      {
        question: "What does `{'k1': 50, 'k2': 50}` have as its length?",
        answer: "2 (duplicate values do NOT merge keys).",
        level: "basic",
        explanation: "Keys 'k1' and 'k2' are distinct."
      },
      {
        question: "Predict output:\nD = {'nums': [10, 20]}\nD['nums'][0] += 5\nprint(D['nums'])",
        answer: "[15, 20]",
        level: "basic",
        explanation: "D['nums'] resolves to the list [10, 20], whose index 0 updates in place to 15."
      }
    ],
    noteText: `TOPIC 3: RULES FOR DICTIONARY VALUES
======================================
- NO uniqueness restriction (duplicates allowed freely).
- NO immutability restriction (lists, dicts, sets, tuples, None, functions all valid).
- Key trap: Check 'k in D' if None can be stored as a value!`
  },

  // =========================================================================
  // TOPIC 4: Accessing Elements (D[k] vs D.get(k, default))
  // =========================================================================
  {
    topicIndex: 4,
    badge: "Safe Retrieval",
    title: "Accessing Elements: Subscript D[key] vs Safe Retrieval D.get(key, default)",
    subtitle:
      "Compare direct bracket access (KeyError when key missing) against D.get(key, default) (None or fallback returned without crashing or mutating D).",
    analogyTitle: "Strict Gatekeeper vs Helpful Receptionist",
    analogyBody:
      "D[key] is strict: if the key isn't in D, your program immediately crashes with KeyError! D.get(key, default) is safe: if found, it returns the value; if missing, it calmly returns default (which defaults to None) WITHOUT raising an exception and WITHOUT adding the key to D!",
    rulesTable: {
      headers: ["Expression (D = {'CS': 96})", "Key Present ('CS')", "Key Absent ('Art')", "Modifies D?"],
      rows: [
        ["D['CS'] vs D['Art']", "96", "Raises KeyError: 'Art'", "No"],
        ["D.get('Art')", "96 (if 'CS')", "Returns None (NO crash!)", "No"],
        ["D.get('Art', 0)", "96 (if 'CS')", "Returns 0", "No"],
        ["D.setdefault('Art', 0)", "96 (if 'CS')", "Returns 0 AND inserts 'Art': 0!", "YES when absent!"]
      ]
    },
    codeTitle: "Subscript Lookup vs Safe D.get(key, default) in Real Counters",
    codeCaption: "Compare KeyError crashes against clean D.get(k, 0) frequency increments.",
    codeFilename: "topic4_accessing_get.py",
    pythonCode: `scores = {"CS": 96, "Math": 92}

# 1. Direct access raises KeyError when absent
try:
    print(scores["Biology"])
except KeyError as e:
    print("Direct access raised KeyError:", e)

# 2. Safe retrieval with D.get(key, default)
print("get('CS')           :", scores.get("CS"))          # 96
print("get('Biology')      :", scores.get("Biology"))     # None
print("get('Biology', 'N/A'):", scores.get("Biology", "N/A")) # 'N/A'

# Notice D itself is UNCHANGED after .get()!
print("Dictionary untouched:", scores)`,
    pitfalls: [
      "Writing D.get('Math', 0) expecting 'Math': 0 to be saved inside D — get() NEVER modifies D! (Use setdefault() or assignment if you want to insert.)",
      "Assuming D.get('missing') returns '' or 0 — without a 2nd argument, D.get() returns None!",
      "Chaining D['user']['age'] blindly when 'user' might be missing -> raises KeyError (`D.get('user', {}).get('age')` is safe!)."
    ],
    bestPractices: [
      "Use freq[w] = freq.get(w, 0) + 1 as your go-to one-line pattern for all CBSE frequency counting programs.",
      "Use D[key] when a missing key indicates a true program bug that SHOULD fail loudly; use D.get() for optional lookups."
    ],
    questions: [
      {
        question: "Predict the exact output:\nD = {'A': 10}\nprint(D.get('A', 99), D.get('B', 99), D.get('C'), len(D))",
        answer: "10 99 None 1",
        level: "basic",
        hint: ".get() does not insert missing keys into D.",
        explanation: "Existing 'A' returns 10 (ignoring default 99). Missing 'B' returns 99. Missing 'C' defaults to None. Dictionary D stays len 1."
      },
      {
        question: "Contrast D[key] and D.get(key) when key is NOT present in D.",
        answer: "D[key] raises KeyError; D.get(key) returns None without crashing.",
        level: "basic",
        explanation: "Fundamental difference tested frequently in 1-to-2 mark CBSE questions."
      },
      {
        question: "Trace output:\nD = {'P': 0}\nprint(D.get('P', 50))",
        answer: "0",
        level: "moderate",
        hint: "'P' exists with falsy value 0.",
        explanation: "Because key 'P' IS present in D, get() returns its stored value 0 (NOT the fallback 50)."
      },
      {
        question: "Why does freq[ch] = freq.get(ch, 0) + 1 work safely even on the very first character?",
        answer: "When ch isn't in freq yet, freq.get(ch, 0) returns 0, computes 0 + 1 = 1, and assigns freq[ch] = 1.",
        level: "basic",
        explanation: "Eliminates manual if ch in freq: ... else: ... branching."
      },
      {
        question: "What error occurs if you write D.get['A'] with square brackets instead of parentheses?",
        answer: "TypeError: 'builtin_function_or_method' object is not subscriptable",
        level: "moderate",
        explanation: "get is a method called via parentheses D.get('A')."
      },
      {
        question: "If `D = {'x': {'y': 5}}, safely retrieve 'y' or 'Missing' even if 'x'` might not exist.",
        answer: "D.get('x', {}).get('y', 'Missing')",
        level: "advanced",
        explanation: "Passing empty `{} as default avoids calling .get() on None`."
      }
    ],
    noteText: `TOPIC 4: ACCESSING ELEMENTS (D[k] vs D.get)
=============================================
- D[key]            -> Returns value or raises KeyError if missing
- D.get(key)        -> Returns value or None (no crash, D unchanged)
- D.get(key, alt)   -> Returns value or alt (no crash, D unchanged)
- Frequency idiom   -> d[k] = d.get(k, 0) + 1`
  },

  // =========================================================================
  // TOPIC 5: Mutability of Dictionaries
  // =========================================================================
  {
    topicIndex: 5,
    badge: "Add & Update",
    title: "Mutability of Dictionaries: Adding Pairs, Modifying Values & Bulk update()",
    subtitle:
      "See how D[key] = val plays double duty (updates if key exists, inserts if absent), merge dictionaries with D.update(), and use Python 3.9+ union D1 | D2.",
    analogyTitle: "Smart Filing Cabinet: Overwrite Existing Folder or Create New Tab",
    analogyBody:
      "Unlike lists where L[99] = 'x' crashes if index 99 doesn't exist yet, D[k] = v NEVER crashes on a new key! If k is already inside D, Python updates its value; if k is missing, Python smoothly adds a new entry at the end! And D.update(other) runs that exact same rule across many pairs at once!",
    rulesTable: {
      headers: ["Operation", "Key Exists?", "Effect on D", "Return Value"],
      rows: [
        ["D[k] = val", "Absent", "Inserts NEW (k: val) at end", "Assignment statement"],
        ["D[k] = val", "Present", "Overwrites value; preserves key slot position!", "Assignment statement"],
        ["D.update(other_dict)", "Mixed", "Updates matches & adds missing keys IN-PLACE", "Returns None!"],
        ["D.update(a=1, b=2)", "Mixed", "Keyword syntax updates/adds string keys", "Returns None!"],
        ["D1 | D2 (Python 3.9+)", "Mixed", "Creates NEW merged dict (D2 wins on overlap)", "Returns NEW dict"]
      ]
    },
    codeTitle: "Inserting, Overwriting, Merging with update() & None-Return Watchout",
    codeCaption: "Demonstrating in-place D.update() mutating D and returning None, plus overwriting collisions.",
    codeFilename: "topic5_mutability_update.py",
    pythonCode: `inventory = {"Apples": 20, "Bananas": 35}

# 1. Existing key -> updates value; New key -> appends pair
inventory["Apples"] = 50       # Overwrite
inventory["Oranges"] = 40      # Insert new key
print("After individual edits:", inventory)

# 2. Bulk merge with update() (returns None!)
res = inventory.update({"Bananas": 60, "Grapes": 25})
print("update() returned:", res)   # None!
print("Merged inventory :", inventory)

# 3. Also accepts iterable of pairs:
inventory.update([("Mangoes", 15), ("Apples", 55)])
print("Final inventory  :", inventory)`,
    pitfalls: [
      "Writing D = D.update(other) — update() mutates D in-place and returns None, wiping out D!",
      "Expecting `D.update({'a': 99}) to throw an error on duplicate key 'a' — it silently overwrites 'a' with 99`!",
      "Confusing D['k'] lookup (raises KeyError when missing) with D['k'] = v assignment (creates key when missing)."
    ],
    bestPractices: [
      "Always call D.update(...) on its own line without assigning its return value.",
      "To increment safely without KeyError, use D[k] = D.get(k, 0) + delta, NEVER D[k] += delta directly on potentially absent keys."
    ],
    questions: [
      {
        question: "Predict the exact output:\nD1 = {'a': 1, 'b': 2}\nD2 = {'b': 20, 'c': 30}\nx = D1.update(D2)\nprint(x, D1)",
        answer: "None {'a': 1, 'b': 20, 'c': 30}",
        level: "basic",
        hint: "update() mutates D1 in-place and returns None; overlapping key 'b' takes D2's value.",
        explanation: "x receives None; D1 now holds {'a': 1, 'b': 20, 'c': 30}."
      },
      {
        question: "Compare what happens on D['new_key'] vs D['new_key'] = 10 when 'new_key' is absent.",
        answer: "D['new_key'] raises KeyError; D['new_key'] = 10 inserts 'new_key': 10 into D cleanly.",
        level: "basic",
        explanation: "Subscript reading requires the key to exist; subscript assignment creates it."
      },
      {
        question: "Trace output:\nD = {'a': 10, 'b': 20}\nD['a'] = 99\nprint(list(D.keys()))",
        answer: "['a', 'b']",
        level: "moderate",
        explanation: "Updating an existing key's value preserves its original key position!"
      },
      {
        question: "What does D.update(x=5, y=6) do on `D = {'x': 1}`?",
        answer: "Updates D to `{'x': 5, 'y': 6}`.",
        level: "basic",
        explanation: "update() accepts keyword arguments for string keys."
      },
      {
        question: "Does D1.update(D2) alter D2?",
        answer: "No, D2 remains completely unchanged unless D2 itself shares mutable nested values with D1.",
        level: "basic",
        explanation: "Only the receiver D1 is mutated."
      },
      {
        question: "Predict output (Python 3.9+):\na = {'x': 1, 'y': 2}; b = {'y': 9, 'z': 3}\nprint(a | b, a)",
        answer: "{'x': 1, 'y': 9, 'z': 3} {'x': 1, 'y': 2}",
        level: "moderate",
        explanation: "Dictionary merge operator | creates a NEW dictionary without modifying a or b."
      }
    ],
    noteText: `TOPIC 5: DICTIONARY MUTABILITY & UPDATE
=======================================
- D[k] = val       : Updates existing key OR inserts new key (no KeyError!)
- D.update(other)  : Mutates D in-place (overwrites overlaps) -> returns None!
- Never write D = D.update(...)!`
  },

  // =========================================================================
  // TOPIC 6: Removing Items
  // =========================================================================
  {
    topicIndex: 6,
    badge: "Deletion Methods",
    title: "Removing Items: del D[key], D.pop(key, default), D.popitem() (LIFO) & D.clear()",
    subtitle:
      "Compare deleting by key (del statement vs pop() returning removed value vs popitem() LIFO tuple return), handle empty/missing KeyErrors, and distinguish clear() from del D.",
    analogyTitle: "Deleting Folder vs Checking Out Value vs Popping Last Inserted Folder",
    analogyBody:
      "Remember the exact return values for CBSE board tracing! D.pop(key) deletes key and RETURNS its value (and accepts a fallback D.pop(key, None) so it never crashes!). D.popitem() takes ZERO arguments, pops the LAST-INSERTED pair (LIFO in Python 3.7+), and returns a 2-tuple (key, value)! Meanwhile del D[key] and D.clear() return nothing / None.",
    rulesTable: {
      headers: ["Operation", "Arguments", "Return Value", "If Missing / Empty"],
      rows: [
        ["del D[key]", "Statement + existing key", "Nothing (statement)", "Raises KeyError! (del D destroys var!)"],
        ["D.pop(key[, def])", "key + optional default", "Removed VALUE (or default)", "KeyError if missing & no default given"],
        ["D.popitem()", "None (takes NO args!)", "Tuple (last_key, last_val)", "KeyError if dictionary is empty `{}`"],
        ["D.clear()", "None", "None (leaves `{})", "Safe even on already-empty {}`"]
      ]
    },
    codeTitle: "Comparing del, pop(key, default), popitem() LIFO Tuple & clear()",
    codeCaption: "Check LIFO tuple unpacking (k, v) = D.popitem() and safe D.pop(missing, -1).",
    codeFilename: "topic6_removing_items.py",
    pythonCode: `D = {"One": 1, "Two": 2, "Three": 3, "Four": 4}

# 1. pop(key) returns the deleted VALUE
v = D.pop("Two")
print("pop('Two') returned value:", v, "| D now:", D)

# Safe pop with default (avoids KeyError!)
missing = D.pop("Ten", "Not Found")
print("Safe pop('Ten', 'Not Found'):", missing)

# 2. popitem() removes LAST inserted entry (LIFO) & returns (key, value) tuple!
k_last, v_last = D.popitem()
print(f"popitem() LIFO -> key={k_last}, val={v_last} | D now:", D)

# 3. del D[key] vs D.clear()
del D["One"]
print("After del D['One']:", D)
D.clear()
print("After clear():", D)`,
    pitfalls: [
      "Calling D.pop() with NO arguments — raises TypeError: pop expected at least 1 argument, got 0 (unlike lists where .pop() defaults to last!).",
      "Thinking D.popitem() removes a random item — in Python 3.7+, popitem() is strictly **LIFO** (Last-In, First-Out), removing the most recently added key!",
      "Writing del D instead of D.clear() when emptying records — del D deletes variable D causing NameError afterwards."
    ],
    bestPractices: [
      "Pass a fallback default (D.pop(key, None)) whenever deleting optional keys to avoid KeyError.",
      "Unpack k, v = D.popitem() cleanly when implementing LIFO caches or undo stacks."
    ],
    questions: [
      {
        question: "Predict the exact output:\nD = {'A': 10, 'B': 20, 'C': 30}\nx = D.pop('B')\ny = D.popitem()\nprint(x, y, D)",
        answer: "20 ('C', 30) {'A': 10}",
        level: "moderate",
        hint: "pop('B') returns 20; popitem() removes the last-inserted pair ('C', 30) as a tuple.",
        explanation: "D starts with C last. pop('B') returns 20 leaving {'A': 10, 'C': 30}; popitem() pops ('C', 30)."
      },
      {
        question: "Why does `{'a': 1}.pop() raise TypeError while [1, 2].pop()` succeeds?",
        answer: "On dictionaries, pop(key) requires a key argument (popitem() is used instead for parameterless LIFO removal).",
        level: "moderate",
        explanation: "Dict pop takes at least 1 positional argument (key)."
      },
      {
        question: "What does `{'a': 1}.pop('z', 0)` return?",
        answer: "0 (no KeyError raised).",
        level: "basic",
        explanation: "Providing a second default argument suppresses KeyError and returns that fallback."
      },
      {
        question: "What happens after running:\nD = {'k': 5}\nD.clear()\nprint(D)",
        answer: "{} (empty dict printed cleanly)",
        level: "basic",
        explanation: "clear() empties D in-place; variable D remains defined."
      },
      {
        question: "What exception occurs on `{}.popitem()`?",
        answer: "KeyError: 'popitem(): dictionary is empty'",
        level: "basic",
        explanation: "Cannot pop an item from an empty dictionary."
      },
      {
        question: "How is del D['x'] different from D.pop('x')?",
        answer: "del D['x'] is a statement that removes 'x' without returning anything, whereas D.pop('x') is a method that returns the removed value (and supports a default fallback).",
        level: "basic",
        explanation: "Use pop() when you need the removed value or safe default handling."
      }
    ],
    noteText: `TOPIC 6: REMOVING ITEMS FROM DICTIONARIES
===========================================
- del D[key]          : Statement removing key (KeyError if missing)
- D.pop(key[, def])   : Removes key & RETURNS value (requires key arg!)
- D.popitem()         : Removes LAST pair (LIFO) & RETURNS (key, value) tuple
- D.clear()           : Empties dict -> {} (returns None)`
  }
];
