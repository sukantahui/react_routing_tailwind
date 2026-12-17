// Data for Topics 7..12 of CBSE Class 11 CS (083) Module 005_004: Python Dictionaries

export const DICT_TOPICS_PART_2 = [
  // =========================================================================
  // TOPIC 7: Membership Testing (in / not in)
  // =========================================================================
  {
    topicIndex: 7,
    badge: "Key Membership",
    title: "Membership Testing in Dictionaries: in & not in (Checks Keys, NEVER Values!)",
    subtitle:
      "Master CBSE's most frequent membership trap: x in D scans KEYS only in O(1) time—to check a value, explicitly test x in D.values()!",
    analogyTitle: "Checking the Index Directory vs Scanning Inside File Folders",
    analogyBody:
      "Checking `95 in {'Ananya': 95} returns False! Why? Because Python's in D operator ONLY looks up keys in the O(1) hash table ('Ananya' in D is True). To test whether a VALUE exists anywhere in D, you MUST write 95 in D.values()`!",
    rulesTable: {
      headers: ["Expression (D = {'Ananya': 95})", "Result", "Target Scanned", "Time Complexity"],
      rows: [
        ["'Ananya' in D", "True", "Keys of D", "O(1) hash lookup!"],
        ["95 in D", "False!", "Keys of D (95 is a value, not key!)", "O(1)"],
        ["95 in D.values()", "True", "Values of D", "O(n) scan"],
        ["('Ananya', 95) in D.items()", "True", "(key, value) pairs of D", "O(1) check"]
      ]
    },
    codeTitle: "Membership on Dict Keys, D.values() & D.items()",
    codeCaption: "Prove why checking values directly with val in D returns False, and how to guard updates safely.",
    codeFilename: "topic7_membership.py",
    pythonCode: `scores = {"Ananya": 95, "Rohan": 89}

print("'Ananya' in scores       :", "Ananya" in scores)          # True
print("95 in scores             :", 95 in scores)                # False! (TRAP)
print("95 in scores.values()    :", 95 in scores.values())       # True!
print("('Rohan', 89) in items() :", ("Rohan", 89) in scores.items()) # True!

# Standard safe lookup before incrementing
target = "Kabir"
if target not in scores:
    scores[target] = 85
print("Updated scores:", scores)`,
    pitfalls: [
      "Writing if 100 in marks: to check if any student scored 100 — checks if key 100 exists, returning False!",
      "Attempting [1, 2] in D with an unhashable list on the left — raises TypeError: unhashable type: 'list' even before checking!",
      "Writing if key in D.keys(): unnecessarily — if key in D: is cleaner, faster, and standard PEP 8!"
    ],
    bestPractices: [
      "Always write if k in D: for key existence checks (clean & O(1)).",
      "Use if val in D.values(): explicitly whenever searching by value."
    ],
    questions: [
      {
        question: "Predict exact output:\nD = {1: 'One', 2: 'Two'}\nprint('One' in D, 'One' in D.values(), 2 not in D)",
        answer: "False True False",
        level: "basic",
        hint: "in D inspects keys {1, 2}, NOT values.",
        explanation: "'One' is not a key (False), 'One' is a value (True), 2 is present so not in is False."
      },
      {
        question: "Why does `[1] in {1: 'a'} raise TypeError instead of returning False`?",
        answer: "To perform hash lookup for k in D, k itself must be hashable (list is unhashable).",
        level: "advanced",
        explanation: "TypeError: unhashable type: 'list'."
      },
      {
        question: "What does `('a', 10) in {'a': 10}.items()` evaluate to?",
        answer: "True",
        level: "basic",
        explanation: "D.items() exposes (key, value) tuples."
      },
      {
        question: "Which is faster and cleaner in Python: if k in D: or if k in D.keys():?",
        answer: "if k in D: — directly invokes dict lookup without creating/accessing the keys view.",
        level: "basic",
        explanation: "Pythonic PEP 8 idiom."
      },
      {
        question: "Predict output:\nD = {'a': None}\nprint('a' in D, bool(D['a']))",
        answer: "True False",
        level: "moderate",
        explanation: "Key 'a' exists (in returns True), while its mapped value None evaluates falsy."
      },
      {
        question: "Does `1.0 in {1: 'Int'}` return True or False?",
        answer: "True (because 1.0 == 1 and both share hash 1).",
        level: "moderate",
        explanation: "Numeric equivalence matches hash bucket."
      }
    ],
    noteText: `TOPIC 7: DICTIONARY MEMBERSHIP
==============================
- k in D          -> True iff k is a KEY in D (O(1))
- val in D.values() -> True iff val is a VALUE in D
- (k, v) in D.items() -> True iff exact pair exists`
  },

  // =========================================================================
  // TOPIC 8: Built-in Dictionary Methods
  // =========================================================================
  {
    topicIndex: 8,
    badge: "Dictionary API",
    title: "Built-in Dictionary Methods: keys(), values(), items(), update(), get(), copy(), clear(), setdefault()",
    subtitle:
      "Inspect dynamic view objects returned by keys()/values()/items(), shallow copy behavior of D.copy(), and contrast get() vs mutating setdefault().",
    analogyTitle: "Live Window Views & The Conditional Stamp (setdefault)",
    analogyBody:
      "D.keys(), D.values(), and D.items() do NOT return static snapshots—they return LIVE view objects! Add a new key to D later and existing views automatically reflect it! Also memorize D.setdefault(k, val): if k is missing, it BOTH inserts D[k] = val AND returns val; if present, it leaves D[k] untouched!",
    rulesTable: {
      headers: ["Method", "Return Type / Effect", "Mutates D?", "Key CBSE Takeaway"],
      rows: [
        ["D.keys() / D.values()", "Dynamic dict_keys / dict_values view", "No", "Live view (auto-updates if D changes); cast list(...) to freeze/index"],
        ["D.items()", "Dynamic dict_items view of (k, v) tuples", "No", "Best for unpacking for k, v in D.items():"],
        ["D.get(k, d=None)", "Value if present, else d", "No", "Safe read-only lookup"],
        ["D.setdefault(k, d=None)", "Existing value OR newly inserted d", "YES (when k missing!)", "One-line group initializer: D.setdefault(k, []).append(x)"],
        ["D.update(other)", "Merges key-value pairs in-place", "YES", "Returns None!"],
        ["D.copy() / D.clear()", "Shallow copy dict / Empties D -> None", "No / YES", "D.copy() shares nested mutable values (use deepcopy if nested)"]
      ]
    },
    codeTitle: "Dynamic View Objects, Shallow D.copy() & setdefault() Grouping",
    codeCaption: "Observe live dict_keys updating dynamically and how setdefault() simplifies dictionary-of-lists grouping.",
    codeFilename: "topic8_dict_methods.py",
    pythonCode: `D = {"Math": 90, "CS": 95}

# 1. Live views reflect subsequent edits!
k_view = D.keys()
print("Initial keys view :", list(k_view))
D["Physics"] = 88
print("Updated keys view :", list(k_view))  # 'Physics' automatically present!

# 2. setdefault() vs get()
print("get('Chem', 0)        :", D.get("Chem", 0), "| 'Chem' in D:", "Chem" in D)
print("setdefault('Chem', 75):", D.setdefault("Chem", 75), "| 'Chem' in D:", "Chem" in D)
print("setdefault('CS', 50)  :", D.setdefault("CS", 50))  # Already 95 -> unchanged!

# 3. Grouping idiom with setdefault:
groups = {}
for name, sec in [("Ananya", "A"), ("Rohan", "B"), ("Kabir", "A")]:
    groups.setdefault(sec, []).append(name)
print("Grouped sections:", groups)`,
    pitfalls: [
      "Trying D.keys()[0] — dict_keys views are NOT indexable sequences (TypeError: 'dict_keys' object is not subscriptable)! Wrap list(D.keys())[0].",
      "Expecting D.setdefault('CS', 0) to overwrite an existing 'CS': 95 — NO, setdefault ONLY writes when the key is ABSENT!",
      "Modifying a nested list inside B = D.copy() assuming D stays isolated — D.copy() is shallow!"
    ],
    bestPractices: [
      "Wrap views with list(D.keys()) whenever indexing, slicing, or keeping a snapshot before mutating D.",
      "Use D.setdefault(key, []).append(val) cleanly for building inverted indices and grouping lists."
    ],
    questions: [
      {
        question: "Predict the exact output:\nD = {'A': 10}\nks = D.keys()\nD['B'] = 20\nprint(len(ks), 'B' in ks)",
        answer: "2 True",
        level: "moderate",
        hint: "D.keys() returns a live dynamic view object.",
        explanation: "Because ks dynamically reflects changes to D, adding 'B': 20 increases len(ks) to 2."
      },
      {
        question: "What happens if you run `D = {'A': 1}; print(D.keys()[0])`?",
        answer: "TypeError: 'dict_keys' object is not subscriptable",
        level: "basic",
        explanation: "Convert to list first: list(D.keys())[0]."
      },
      {
        question: "Predict output:\nD = {'CS': 90}\na = D.setdefault('CS', 50)\nb = D.setdefault('Art', 80)\nprint(a, b, D)",
        answer: "90 80 {'CS': 90, 'Art': 80}",
        level: "moderate",
        explanation: "'CS' already exists so 90 is returned unchanged; 'Art' is missing so 80 is inserted and returned."
      },
      {
        question: "Contrast D.get(k, 0) vs D.setdefault(k, 0) when k is missing.",
        answer: "Both return 0, but get() leaves D unchanged while setdefault() inserts k: 0 into D.",
        level: "basic",
        explanation: "Key distinction in the dictionary method family."
      },
      {
        question: "Predict output:\nD = {'x': [1, 2]}\nC = D.copy()\nC['x'].append(3)\nprint(D['x'])",
        answer: "[1, 2, 3]",
        level: "moderate",
        explanation: "D.copy() creates a shallow copy sharing nested mutable value [1, 2]."
      },
      {
        question: "What container format does `list({'a': 1, 'b': 2}.items())` produce?",
        answer: "[('a', 1), ('b', 2)] (a list of 2-element tuples).",
        level: "basic",
        explanation: "Each entry is a (key, value) tuple."
      }
    ],
    noteText: `TOPIC 8: BUILT-IN DICTIONARY METHODS
====================================
- keys(), values(), items() : Live dynamic views (cast list(...) to subscript!)
- get(k, d=None)            : Safe read-only fallback
- setdefault(k, d=None)     : Returns D[k] if present; else inserts D[k]=d & returns d
- update(other)             : In-place merge -> returns None
- copy() / clear()          : Shallow copy / Empties dict -> None`
  },

  // =========================================================================
  // TOPIC 9: Built-in Functions (len, sorted, max, min)
  // =========================================================================
  {
    topicIndex: 9,
    badge: "Aggregators & Keys",
    title: "Built-in Functions on Dictionaries: len(D), sorted(D), max(D), min(D)",
    subtitle:
      "Understand that built-in sorted(D), min(D), max(D), and sum(D) operate strictly on KEYS by default—and see how to find max by VALUE using max(D, key=D.get)!",
    analogyTitle: "Inspecting Folder Labels by Default vs Sorting by Score Inside",
    analogyBody:
      "Passing a dictionary `D = {'C': 90, 'A': 50, 'B': 80} directly to sorted(D) returns ['A', 'B', 'C'] (a LIST of sorted KEYS!). Similarly max(D) returns 'C' (largest KEY alphabetically!), NOT 90 and NOT 'A'! To find the student with highest marks, check D.values() or pass key=D.get: max(D, key=D.get) -> 'C' / max(D.items(), key=...)`!",
    rulesTable: {
      headers: ["Expression (D = {'Ananya': 95, 'Zoya': 80})", "Returns", "What Was Compared?", "Compare vs Values"],
      rows: [
        ["len(D)", "2", "Number of key-value pairs", "Same as len(D.keys())"],
        ["sorted(D)", "['Ananya', 'Zoya']", "LIST of KEYS alphabetically!", "sorted(D.values()) -> [80, 95]"],
        ["sorted(D.items())", "[('Ananya', 95), ('Zoya', 80)]", "Sorted by key tuple comparison", "LIST of (k, v) tuples"],
        ["max(D) / min(D)", "'Zoya' / 'Ananya'", "Maximum / Minimum KEY!", "max(D.values()) -> 95"],
        ["max(D, key=D.get)", "'Ananya'", "Key whose VALUE (D.get(k)) is largest!", "Gets topper name cleanly!"]
      ]
    },
    codeTitle: "Sorting Keys vs Values & Finding Highest-Scoring Key with key=D.get",
    codeCaption: "Compare max(D) (by key) vs max(D.values()) vs max(D, key=D.get).",
    codeFilename: "topic9_builtin_functions.py",
    pythonCode: `marks = {"Zoya": 82, "Ananya": 96, "Rohan": 89}

print("len(marks)      :", len(marks))
print("sorted(marks)   :", sorted(marks))               # ['Ananya', 'Rohan', 'Zoya'] (KEYS!)
print("min(marks)      :", min(marks), "| max(marks):", max(marks)) # Ananya | Zoya (KEYS!)

# Values aggregation:
print("Highest mark    :", max(marks.values()))          # 96
print("Total class sum :", sum(marks.values()))          # 267

# Topper NAME (key with highest mapped value!):
topper = max(marks, key=marks.get)
print("Topper name     :", topper, "->", marks[topper])`,
    pitfalls: [
      "Expecting `max({'A': 99, 'Z': 10}) to return 99 or 'A' — WRONG! max(D) inspects keys ONLY and returns 'Z'`!",
      "Expecting sorted(D) to return a sorted dictionary — NO, sorted(D) ALWAYS returns a list of sorted KEYS (['A', 'Z'])!",
      "Calling `min({}) or max({}) on an empty dictionary — raises ValueError`."
    ],
    bestPractices: [
      "Always inspect .values() when aggregating scores (sum(D.values()), max(D.values())).",
      "Remember max(D, key=D.get) as an ultra-clean idiom to recover the key holding the maximum value."
    ],
    questions: [
      {
        question: "Predict the exact output:\nD = {'Z': 10, 'A': 95, 'M': 50}\nprint(sorted(D), max(D), max(D.values()))",
        answer: "['A', 'M', 'Z'] Z 95",
        level: "basic",
        hint: "sorted(D) and max(D) operate on KEYS; max(D.values()) operates on values.",
        explanation: "Keys sorted alphabetically are ['A', 'M', 'Z']; maximum key is 'Z'; maximum value is 95."
      },
      {
        question: "What does dict(sorted(D.items())) return for `D = {'b': 2, 'a': 1}`?",
        answer: "{'a': 1, 'b': 2} (a NEW dictionary sorted by keys).",
        level: "moderate",
        explanation: "sorted(D.items()) gives [('a', 1), ('b', 2)], and dict(...) packs it back into a key-sorted dictionary."
      },
      {
        question: "What error happens on `max({1: 'a', 'b': 2})`?",
        answer: "TypeError: '>' not supported between instances of 'str' and 'int'",
        level: "moderate",
        explanation: "Mixed incompatible key types (int and str) cannot be compared by max(), min(), or sorted()."
      },
      {
        question: "Write a 1-line expression to find the key holding the SMALLEST value in `D = {'X': 50, 'Y': 12, 'Z': 30}`.",
        answer: "min(D, key=D.get)  -> returns 'Y'",
        level: "moderate",
        explanation: "Passes D.get as key extractor so min compares values 50, 12, 30 and returns corresponding key 'Y'."
      },
      {
        question: "What does `sum({10: 5, 20: 5})` evaluate to?",
        answer: "30 (adds KEYS 10 + 20, NOT values 5 + 5!)",
        level: "advanced",
        hint: "Just like for x in D:, sum(D) iterates over KEYS!",
        explanation: "To sum values, always write sum(D.values())."
      },
      {
        question: "What does `len({})` return?",
        answer: "0",
        level: "basic",
        explanation: "Empty dictionary has 0 entries."
      }
    ],
    noteText: `TOPIC 9: BUILT-IN FUNCTIONS ON DICTIONARIES
===========================================
ALL single-arg built-ins (sorted, min, max, sum) operate on KEYS!
- len(D)            -> pair count
- sorted(D)         -> sorted LIST of keys
- max(D) / min(D)   -> largest / smallest KEY
- max(D.values())   -> largest VALUE
- max(D, key=D.get) -> KEY holding the largest value`
  },

  // =========================================================================
  // TOPIC 10: Iterating Through Dictionaries
  // =========================================================================
  {
    topicIndex: 10,
    badge: "Dictionary Loops",
    title: "Iterating Through Dictionaries: Traversing Keys, Values & (key, value) Pairs via items()",
    subtitle:
      "Master Python's 3 dictionary loop forms, avoid the RuntimeError from mutating dictionary size while iterating, and traverse dictionaries sorted by keys.",
    analogyTitle: "Walking Folder Labels vs Unpacking Both Label and Contents Together",
    analogyBody:
      "A plain for k in D: loop steps over KEYS (D[k] gives the value). for v in D.values(): reads values cleanly. Best of all, for k, v in D.items(): unpacks BOTH key and value simultaneously in every iteration! Critical rule: NEVER add or delete keys inside for k in D: without iterating over list(D.keys())!",
    rulesTable: {
      headers: ["Loop Form", "Variable(s) Bound", "Can Mutate Size (pop/del) Directly?", "Use Case"],
      rows: [
        ["for k in D:", "Key k", "NO -> RuntimeError!", "Key-only checks or updating D[k] values"],
        ["for v in D.values():", "Value v", "NO", "Aggregations, printing values only"],
        ["for k, v in D.items():", "Tuple unpacked k, v", "NO -> RuntimeError!", "Cleanest report printing (key + val)"],
        ["for k in list(D):", "Key k from static copy", "YES! Safe to del/pop!", "Conditional deletion loops"]
      ]
    },
    codeTitle: "All Traversal Forms & Safe Deletion Loop Using list(D)",
    codeCaption: "Compare key traversal, sorted traversal, items() unpacking, and avoiding RuntimeError during deletion.",
    codeFilename: "topic10_iterating_dicts.py",
    pythonCode: `marks = {"Zoya": 45, "Ananya": 96, "Rohan": 32, "Kabir": 89}

# 1. Key + Value unpacking (sorted alphabetically by key!)
for name, score in sorted(marks.items()):
    print(f"{name:<8} : {score}")

# 2. Summing values directly
print("Class Total:", sum(v for v in marks.values()))

# 3. SAFE conditional deletion using list(marks) snapshot!
for k in list(marks.keys()):
    if marks[k] < 40:
        removed = marks.pop(k)
        print(f"Removed below-pass entry: {k} ({removed})")

print("Remaining passing marks:", marks)`,
    pitfalls: [
      "Deleting keys with del D[k] or D.pop(k) directly inside for k in D: — raises RuntimeError: dictionary changed size during iteration!",
      "Modifying value variable v in for v in D.values(): v = 0 expecting D to change — v is a local variable copy; write D[k] = 0 inside for k in D: instead!"
    ],
    bestPractices: [
      "Always iterate over list(D.keys()) (or rebuild with dict comprehension `{k: v for k, v in D.items() if ...}`) when removing entries.",
      "Prefer for k, v in D.items(): whenever both keys and values are printed or inspected."
    ],
    questions: [
      {
        question: "What exception occurs when running:\nD = {'a': 1, 'b': 2}\nfor k in D:\n    if D[k] == 1: D.pop(k)",
        answer: "RuntimeError: dictionary changed size during iteration",
        level: "moderate",
        hint: "Adding or removing keys during active iteration invalidates the view iterator.",
        explanation: "Wrap keys in a list first: for k in list(D):."
      },
      {
        question: "Trace output:\nD = {'x': 2, 'y': 3}\nres = 0\nfor k in D:\n    res += D[k]\nprint(res)",
        answer: "5",
        level: "basic",
        explanation: "for k in D: yields keys 'x' and 'y'; D['x'] + D['y'] = 2 + 3 = 5."
      },
      {
        question: "Predict output:\nD = {1: 10, 2: 20}\nfor k, v in D.items():\n    print(k + v, end=' ')",
        answer: "11 22",
        level: "basic",
        explanation: "Unpacks (1, 10) -> 11 and (2, 20) -> 22."
      },
      {
        question: "Can you safely UPDATE existing values (D[k] += 5) inside for k in D: without converting to list?",
        answer: "Yes! Updating an existing key's value does NOT change the dictionary's size (number of keys), so iteration continues safely.",
        level: "moderate",
        explanation: "RuntimeError only triggers when keys are added or removed."
      },
      {
        question: "How do you print all entries of D in ascending key order using a loop?",
        answer: "for k in sorted(D): print(k, D[k])  (or for k, v in sorted(D.items()):)",
        level: "basic",
        explanation: "sorted(D) returns keys sorted lexicographically/numerically."
      },
      {
        question: "What is wrong with for v in D.values(): v = 0?",
        answer: "Assigning to local variable v never mutates D; dictionary values remain unchanged.",
        level: "basic",
        explanation: "Use for k in D: D[k] = 0."
      }
    ],
    noteText: `TOPIC 10: ITERATING THROUGH DICTIONARIES
========================================
- for k in D:              -> Iterates keys (safe to edit D[k] values, NOT add/delete keys!)
- for v in D.values():     -> Iterates values
- for k, v in D.items():   -> Iterates unpacked (key, value) pairs
- Safe deletion loop: iterate over list(D.keys())!`
  },

  // =========================================================================
  // TOPIC 11: Practical Dictionary Applications
  // =========================================================================
  {
    topicIndex: 11,
    badge: "NCERT Programs",
    title: "Practical Dictionary Applications: Character/Word Frequency, Student Marks & Phone Directory",
    subtitle:
      "Implement all core CBSE Class 11 practical & 5-mark programs: character frequency histograms, word counters, menu-style student mark lookups, and bidirectional/invertible phonebooks.",
    analogyTitle: "Tally Sheet Counters & Instant Lookup Directories",
    analogyBody:
      "Every classic CBSE dictionary programming question reduces to two clean idioms: (1) **Accumulation** (freq[item] = freq.get(item, 0) + 1) for counting characters, vowels, words, or votes; and (2) **CRUD Directory** (D[name] = phone to insert/update, D.get() to search, D.pop() to delete).",
    rulesTable: {
      headers: ["Practical Program", "Core Pattern", "Complexity", "CBSE Viva Tip"],
      rows: [
        ["Character Frequency", "for ch in s: freq[ch] = freq.get(ch, 0) + 1", "O(n)", "Decide whether spaces/case count!"],
        ["Word Frequency", "for w in s.lower().split(): freq[w] = freq.get(w, 0) + 1", "O(n)", "Strip punctuation via w.strip('.,!?')"],
        ["Marks Database", "dict[name] = marks -> topper max(D, key=D.get)", "O(n)", "Handle empty dict before max()"],
        ["Phone Directory CRUD", "Add/Search/Modify/Delete using D[k], get(), pop()", "O(1) lookup", "Search cleanly with D.get(name, 'Not Found')"]
      ]
    },
    codeTitle: "Complete CBSE Practical Suite: Char/Word Frequency & Phone Directory",
    codeCaption: "Three ready-to-run CBSE Class 11 lab solutions including punctuation normalization.",
    codeFilename: "topic11_practical_apps.py",
    pythonCode: `# 1. Character Frequency Counter (ignoring spaces)
text = "CBSE CS 083"
char_freq = {}
for ch in text:
    if ch != " ":
        char_freq[ch] = char_freq.get(ch, 0) + 1
print("Char frequency:", char_freq)

# 2. Word Frequency Counter (case-insensitive + stripped punctuation)
para = "Python is easy, Python is powerful!"
word_freq = {}
for raw in para.lower().split():
    w = raw.strip(".,!?;:")
    if w:
        word_freq[w] = word_freq.get(w, 0) + 1
print("Word frequency:", word_freq)

# 3. Phone Directory CRUD Operations
phonebook = {"Ananya": "9830011223", "Rohan": "9830044556"}
phonebook["Kabir"] = "9830077889"                    # Add
print("Lookup Rohan:", phonebook.get("Rohan", "N/A")) # Search
removed_num = phonebook.pop("Ananya", None)           # Delete
print("Deleted Ananya:", removed_num, "| Updated:", phonebook)`,
    pitfalls: [
      "Using freq[w] += 1 without checking if w in freq: or .get() — crashes with KeyError on the first occurrence of every word!",
      "Forgetting to strip trailing punctuation ('easy,' counted separately from 'easy').",
      "Allowing duplicate phone contacts with the exact same name key silently overwriting old numbers unless keys are unique IDs."
    ],
    bestPractices: [
      "Use d[k] = d.get(k, 0) + 1 in all frequency programs for concise, error-free logic.",
      "Normalize words with .lower().strip('.,!?;:') before tallying."
    ],
    questions: [
      {
        question: "Predict the output:\ns = 'abracadabra'\nd = {}\nfor c in s: d[c] = d.get(c, 0) + 1\nprint(d['a'], len(d))",
        answer: "5 5",
        level: "basic",
        hint: "Count occurrences of 'a' and total distinct characters in 'abracadabra'.",
        explanation: "'a' appears 5 times; distinct characters are {'a','b','r','c','d'} = 5 keys."
      },
      {
        question: "How would you find the most frequently occurring word once word_freq is built?",
        answer: "most_common = max(word_freq, key=word_freq.get)",
        level: "moderate",
        explanation: "Passes word_freq.get as comparator so max() returns the word with highest integer count."
      },
      {
        question: "What happens if we try to invert a dictionary `{v: k for k, v in D.items()}` when two keys share the SAME value?",
        answer: "The later key overwrites the earlier key because keys in the inverted dictionary must be unique!",
        level: "advanced",
        explanation: "Invert into lists of keys using inv.setdefault(v, []).append(k) if values repeat!"
      },
      {
        question: "Why use a dictionary instead of parallel lists for a 10,000-entry phone directory?",
        answer: "Dictionary lookup by name is O(1) constant time, whereas searching a 10,000-item list takes O(n) linear scans.",
        level: "basic",
        explanation: "Hash-table lookup stays fast even as the directory scales."
      },
      {
        question: "Predict output:\nD = {'A': 80, 'B': 95, 'C': 90}\nhigh = [k for k, v in D.items() if v >= 90]\nprint(high)",
        answer: "['B', 'C']",
        level: "basic",
        explanation: "Filters keys whose values are >= 90."
      },
      {
        question: "What error occurs if if ch in d: d[ch] += 1 is replaced ONLY with d[ch] += 1?",
        answer: "KeyError on the very first unseen character.",
        level: "basic",
        explanation: "d[ch] += 1 must first read d[ch], which fails if ch is absent."
      }
    ],
    noteText: `TOPIC 11: PRACTICAL DICTIONARY APPLICATIONS
=============================================
1. Char/Word Counter: d[k] = d.get(k, 0) + 1
2. Topper/Highest Frequency: max(d, key=d.get)
3. Directory CRUD: d[k]=v (Add/Update) | d.get(k) (Find) | d.pop(k, None) (Delete)`
  },

  // =========================================================================
  // TOPIC 12: Nested Dictionaries
  // =========================================================================
  {
    topicIndex: 12,
    badge: "Tabular Records",
    title: "Nested Dictionaries: Representing Multi-Attribute Records & Tabular Data",
    subtitle:
      "Model structured databases, student report cards, and JSON-like multi-level records using dictionaries inside dictionaries (db[id][field]), and traverse/aggregate them cleanly.",
    analogyTitle: "Spreadsheet Rows Keyed by Roll Number, Columns Keyed by Field Name",
    analogyBody:
      "Think of a nested dictionary `{101: {'name': 'Ananya', 'CS': 96}, 102: {'name': 'Rohan', 'CS': 89}} as an in-memory database table! The outer key (101) picks the student ROW, and the inner key ('name' or 'CS') picks the exact COLUMN (students[101]['CS'] -> 96`)!",
    rulesTable: {
      headers: ["Operation", "Chained Syntax", "Example Result / Behaviour"],
      rows: [
        ["Read nested value", "db[id]['marks']['CS']", "96 (KeyError if any level absent)"],
        ["Safe chained read", "db.get(id, {}).get('name', 'N/A')", "Never crashes even on missing roll!"],
        ["Update nested field", "db[101]['marks']['CS'] = 99", "Updates inner dict cleanly"],
        ["Add new attribute", "db[101]['grade'] = 'A1'", "Adds field only to record 101"],
        ["Iterate all records", "for roll, info in db.items():", "Unpacks outer key + inner record dict"]
      ]
    },
    codeTitle: "Multi-Attribute Student Database & Total Score Report",
    codeCaption: "Store per-student subject dictionaries, safely access missing records, and print a summary table.",
    codeFilename: "topic12_nested_dicts.py",
    pythonCode: `students = {
    101: {"name": "Ananya", "marks": {"CS": 96, "Math": 94}},
    102: {"name": "Rohan",  "marks": {"CS": 88, "Math": 91}},
    103: {"name": "Kabir",  "marks": {"CS": 99, "Math": 95}},
}

# 1. Updating a nested score
students[102]["marks"]["CS"] = 92

# 2. Safe lookup for non-existent roll 999
print("Safe lookup 999:", students.get(999, {}).get("name", "Not Registered"))

# 3. Print formatted table computing average marks per student
print(f"{'Roll':<5} {'Name':<10} {'Total':<6} {'Avg':<6}")
for roll, rec in students.items():
    m = rec["marks"]
    total = sum(m.values())
    avg = total / len(m)
    print(f"{roll:<5} {rec['name']:<10} {total:<6} {avg:<6.1f}")`,
    pitfalls: [
      "Reusing the SAME inner dictionary variable across multiple outer keys (`template = {}; db[1] = template; db[2] = template) — mutating db[1] corrupts db[2]` too! Create a fresh inner dict per record.",
      "Writing students[999].get('name') when 999 is absent — students[999] immediately raises KeyError before .get() even runs!",
      "Swapping outer/inner key order (students['CS'][101]) — always trace OuterKey -> InnerKey step-by-step."
    ],
    bestPractices: [
      "Use `db.get(k, {})` at each intermediate hop when keys are optional.",
      "Iterate with for key, rec in db.items(): to access rec['name'] cleanly without repeating db[key]."
    ],
    questions: [
      {
        question: "Predict the exact output:\nemp = {'E1': {'role': 'Dev', 'pay': 5000}, 'E2': {'role': 'QA', 'pay': 4000}}\nemp['E2']['pay'] += 500\nprint(emp['E2']['pay'], len(emp))",
        answer: "4500 2",
        level: "basic",
        explanation: "Nested lookup emp['E2']['pay'] increments 4000 to 4500; outer dictionary still has 2 records."
      },
      {
        question: "Why does `db.get(99, {}).get('city', 'Unknown') safely return 'Unknown' when key 99` is missing?",
        answer: "`db.get(99, {}) returns an empty dictionary {} on miss, allowing .get('city', 'Unknown') to run cleanly instead of calling .get on None`.",
        level: "moderate",
        explanation: "Standard safe deep-dictionary access pattern."
      },
      {
        question: "Spot the aliasing bug:\ntpl = {'score': 0}\ndb = {'S1': tpl, 'S2': tpl}\ndb['S1']['score'] = 95\nprint(db['S2']['score'])",
        answer: "Prints 95! Both 'S1' and 'S2' point to the exact same tpl dict object.",
        level: "advanced",
        explanation: "Create distinct inner dictionaries: `{'S1': {'score': 0}, 'S2': {'score': 0}} (or use copy.deepcopy`)."
      },
      {
        question: "What does db[101].keys() return if `db = {101: {'name': 'Asha', 'age': 17}}`?",
        answer: "dict_keys(['name', 'age'])",
        level: "basic",
        explanation: "Subscript db[101] resolves to the inner dict, whose keys are 'name' and 'age'."
      },
      {
        question: "Write an expression to add a new key 'grade': 'A' inside record 101 of db.",
        answer: "db[101]['grade'] = 'A'",
        level: "basic",
        explanation: "Index outer record 101, then assign new key 'grade'."
      },
      {
        question: "Compute the sum of 'CS' marks across all records in `students = {1: {'CS': 90}, 2: {'CS': 95}}`.",
        answer: "sum(rec['CS'] for rec in students.values())  -> 185",
        level: "moderate",
        explanation: "Generator expression extracts inner 'CS' mark from each student record."
      }
    ],
    noteText: `TOPIC 12: NESTED DICTIONARIES
===============================
- Structure: db = { 101: {'name': 'Ananya', 'marks': {'CS': 96}} }
- Access: db[101]['marks']['CS'] -> 96
- Safe nested access: db.get(roll, {}).get('name', 'N/A')
- Never assign the same template dict object to multiple outer keys!`
  }
];
