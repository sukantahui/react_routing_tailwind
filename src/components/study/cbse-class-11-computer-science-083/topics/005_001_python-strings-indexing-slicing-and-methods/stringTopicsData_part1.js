// Data for Topics 0..5 of CBSE Class 11 CS (083) Module 005_001: Python Strings

export const STRING_TOPICS_PART_1 = [
  // =========================================================================
  // TOPIC 0: String Creation, Escape Sequences, Raw Strings & Multiline Strings
  // =========================================================================
  {
    topicIndex: 0,
    badge: "Literals & Escapes",
    title: "String Creation, Escape Sequences, Raw Strings & Multiline Strings",
    subtitle:
      "Master single, double, and triple quotes, escape sequences (\\n, \\t, \\\\, \\', \\\"), Python raw strings (r\"...\") for file paths/regex, and multiline docstrings.",
    analogyTitle: "Ink on Sealed Glass vs Typewriter Control Keys",
    analogyBody:
      "Think of a Python string literal like text typed inside quotes, while the backslash (\\) acts as a special shift key that tells Python: 'Treat the next character as a command (newline, tab, literal quote) instead of ending the string!' Prefixing r before quotes disables that special shift key—crucial for Windows file paths like C:\\new_folder.",
    rulesTable: {
      headers: ["Syntax / Sequence", "Meaning in Python", "Example Output", "CBSE Exam Tip"],
      rows: [
        ["'...' or \"...\"", "Single-line string literal", "'CS 083' == \"CS 083\"", "Empty string len(\"\") is 0"],
        ["'''...''' or \"\"\"...\"\"\"", "Multiline string literal", "Preserves actual newlines", "Also used as docstrings"],
        ["\\n  and  \\t", "Newline and Horizontal Tab", "Line break / 4-8 spaces", "len(\"\\n\") is 1, NOT 2!"],
        ["\\\\  \\'  \\\"", "Literal backslash, single/double quote", "C:\\data\\file", "len(\"\\\\\") is 1"],
        ["r\"...\"  or  R\"...\"", "Raw string (ignores escapes)", "r\"C:\\new\\test\" -> C:\\new\\test", "Cannot end with single \\"]
      ]
    },
    codeTitle: "String Literals, Escape Sequences & Raw Strings in Action",
    codeCaption: "Observe how len() counts escape sequences as ONE character, whereas raw strings store every backslash literally.",
    codeFilename: "topic0_literals_escapes.py",
    pythonCode: `# 1. Creating strings with single, double, and triple quotes
school = 'Kendriya Vidyalaya'
subject = "Computer Science (083)"
poem = """Python Strings are immutable,
Ordered sequences of Unicode characters."""

print(school, "-", subject)
print(poem)

# 2. Escape sequences count as length 1!
s1 = "Hello\\nWorld"
s2 = "Tab\\tSeparated"
s3 = "C:\\\\Users\\\\Admin"
print("len('Hello\\\\nWorld') =", len(s1))   # 11 (\\n is 1 char)
print("len('C:\\\\\\\\Users') =", len("C:\\\\Users"))  # 8 (\\\\ is 1 char)

# 3. Raw strings suppress escape sequence processing
win_path = r"C:\\new_batch\\test_01\\notes.txt"
print("Raw path:", win_path)
print("Length of raw path:", len(win_path))

# 4. Empty string vs Space string
empty_str = ""
space_str = " "
print("len(empty_str):", len(empty_str), "| len(space_str):", len(space_str))`,
    pitfalls: [
      "Thinking len(\"A\\nB\") is 4 — wrong! Escape sequence \\n counts as ONE character, so len(\"A\\nB\") is 3.",
      "Writing Windows path \"C:\\new\\test.txt\" without escaping or raw string — Python treats \\n as newline and \\t as tab!",
      "Ending a raw string with a single trailing backslash like r\"C:\\folder\\\" — this raises a SyntaxError because \\\" escapes the closing quote.",
      "Confusing empty string \"\" (len 0, falsy) with single-space string \" \" (len 1, truthy)."
    ],
    bestPractices: [
      "Use raw strings r\"C:\\path\\to\\file\" for Windows directory paths and regular expressions.",
      "Mix single and double quotes cleanly to avoid ugly escapes: \"It's CBSE Exam time\" instead of 'It\\'s CBSE Exam time'.",
      "Use triple double-quotes \"\"\"...\"\"\" for multi-line messages and function docstrings per PEP 8.",
      "Always verify character counts in exam output questions by collapsing every two-symbol escape (\\n, \\t, \\\\, \\') into 1 character."
    ],
    questions: [
      {
        question: "Find the output of: print(len(\"A\\\\B\\nC\\tD\"))",
        answer: "7",
        level: "basic",
        hint: "Count each escape sequence (\\\\, \\n, \\t) as exactly 1 character.",
        explanation: "The characters are: 'A' (1), '\\\\' (2), 'B' (3), '\\n' (4), 'C' (5), '\\t' (6), 'D' (7). Total length is 7."
      },
      {
        question: "Why does s = r\"C:\\temp\\\" raise a SyntaxError even though r indicates a raw string?",
        answer: "A raw string still cannot end with an odd number of backslashes because \\\" escapes the closing quote.",
        level: "moderate",
        hint: "Python's tokenizer still scans quotes inside raw strings using the trailing backslash rule.",
        explanation: "Even in raw strings, a backslash before the delimiter quote keeps the string open in the lexical parser. Write r\"C:\\temp\" + \"\\\\\" if you need a trailing backslash."
      },
      {
        question: "What is the exact output of: print(len(\"\"), len(\" \"), len(\"\\\"\\\"\"))?",
        answer: "0 1 2",
        level: "basic",
        hint: "\"\\\"\\\"\" contains two escaped double-quote characters.",
        explanation: "\"\" is empty (0), \" \" holds one space (1), and \"\\\"\\\"\" contains two double-quote characters (2)."
      },
      {
        question: "Predict the output:\ns = r'Line1\\nLine2'\nprint(s)\nprint(len(s))",
        answer: "Line1\\nLine2\n12",
        level: "basic",
        hint: "In a raw string, \\ and n remain two separate characters.",
        explanation: "Raw string r'...' prevents \\n from becoming a newline. So it prints Line1\\nLine2 literally, and len('Line1\\nLine2') is 5 + 2 + 5 = 12."
      },
      {
        question: "State two valid ways in Python to store the text: He said, \"Python's awesome!\" in a string variable.",
        answer: "Using triple quotes: s = '''He said, \"Python's awesome!\"''' OR escaping quotes: s = \"He said, \\\"Python's awesome!\\\"\"",
        level: "moderate",
        explanation: "Triple single or triple double quotes allow both unescaped single and double quotes inside (unless matching triple quotes appear at the end)."
      },
      {
        question: "What will bool(\"\") and bool(\" \") evaluate to in Python?",
        answer: "False and True respectively.",
        level: "basic",
        explanation: "Only the empty string \"\" (length 0) is falsy in Python. Any string with 1 or more characters (including whitespace \" \") is truthy."
      }
    ],
    noteText: `TOPIC 0: STRING CREATION, ESCAPE SEQUENCES & RAW STRINGS
=======================================================
1. String Literals:
   - Single quotes: 'Python'
   - Double quotes: "Python"
   - Triple quotes: '''Multi-line''' or """Multi-line"""

2. Escape Sequences (Each counts as length 1):
   - \\n : Newline
   - \\t : Horizontal Tab
   - \\\\ : Literal Backslash
   - \\' : Literal Single Quote
   - \\" : Literal Double Quote

3. Raw Strings:
   - Prefix r or R disables escape sequences: r"C:\\new\\test" -> literal backslashes.
   - Rule: Raw strings CANNOT end with a single odd backslash (r"abc\\" is SyntaxError).`
  },

  // =========================================================================
  // TOPIC 1: Two-Way Indexing in Python
  // =========================================================================
  {
    topicIndex: 1,
    badge: "Two-Way Indexing",
    title: "Two-Way Indexing in Python: Forward [0..len-1] & Backward [-len..-1]",
    subtitle:
      "Understand how every character in a Python string occupies both a positive left-to-right offset (0 to len(s)-1) and a negative right-to-left offset (-len(s) to -1).",
    analogyTitle: "Dual-Numbered Train Coaches",
    analogyBody:
      "Imagine a 6-coach train: from the engine (front), passengers count coaches 0, 1, 2, 3, 4, 5. From the guard van (back), the railway staff counts -1, -2, -3, -4, -5, -6. Notice a golden CBSE invariant: ForwardIndex + |NegativeIndex| == len(s)!",
    rulesTable: {
      headers: ["Index Expression", "Target Character", "Example on s = \"PYTHON\" (len=6)", "Condition / Error"],
      rows: [
        ["s[0]", "First character", "'P'  (equivalent to s[-6])", "Raises IndexError if s == \"\""],
        ["s[len(s) - 1]", "Last character (forward)", "'N'  (s[5])", "Standard forward formula"],
        ["s[-1]", "Last character (backward)", "'N'  (equivalent to s[5])", "Safest shortcut for last char"],
        ["s[-len(s)]", "First character (backward)", "'P'  (s[-6])", "Smallest valid negative index"],
        ["s[6] or s[-7]", "Out of valid range", "Raises IndexError!", "Valid: -len(s) <= idx < len(s)"]
      ]
    },
    codeTitle: "Forward & Backward Indexing Equivalence Demo",
    codeCaption: "Demonstrating dual indexing, dynamic middle character lookup, and handling IndexError.",
    codeFilename: "topic1_two_way_indexing.py",
    pythonCode: `word = "COMPUTER"
n = len(word)
print("String:", word, "| Length:", n)

# Positive indexing: 0 to 7
print("First char (word[0]):", word[0])
print("Last char (word[n-1]):", word[n - 1])

# Negative indexing: -8 to -1
print("Last char (word[-1]):", word[-1])
print("First char (word[-n]):", word[-n])

# Invariant check: word[i] == word[i - len(word)]
for i in range(n):
    neg = i - n
    print(f"word[{i}] == word[{neg}] -> '{word[i]}'")

# Reading middle character safely
mid = n // 2
print("Middle index:", mid, "| Char:", word[mid])`,
    pitfalls: [
      "Assuming indexing starts at 1 — Python uses 0-based forward indexing, so s[1] is the SECOND character.",
      "Writing s[len(s)] to access the last character — this ALWAYS raises IndexError: string index out of range! Last index is len(s) - 1 or -1.",
      "Using float division s[len(s)/2] instead of integer floor division s[len(s)//2] — raises TypeError: string indices must be integers.",
      "Forgetting that index -0 is the same as 0, so negative indexing starts at -1, not -0."
    ],
    bestPractices: [
      "Always use s[-1] to grab the last character of a non-empty string cleanly.",
      "Check if len(s) > 0 (or if s:) before indexing s[0] or s[-1] on user input to prevent IndexError.",
      "Verify positive/negative equivalents quickly in board exams using pos_idx = neg_idx + len(s)."
    ],
    questions: [
      {
        question: "Given s = \"INFORMATICS\" (length 11), what is the output of print(s[2], s[-3], s[-11])?",
        answer: "F I I",
        level: "basic",
        hint: "Count 0-based from left for positive, and -1 from right for negative.",
        explanation: "s[2] = 'F', s[-3] = s[11-3] = s[8] = 'I', s[-11] = s[0] = 'I'."
      },
      {
        question: "If s = \"CBSE_2027\", what value of positive index k makes s[k] == s[-4] True?",
        answer: "k = 5",
        level: "basic",
        hint: "Use k = len(s) + (-4).",
        explanation: "len(\"CBSE_2027\") is 9. Negative index -4 corresponds to 9 + (-4) = 5 (character '2')."
      },
      {
        question: "What error occurs when executing: text = \"\"; print(text[0])?",
        answer: "IndexError: string index out of range",
        level: "basic",
        explanation: "An empty string has length 0, so there are no valid positive or negative indices."
      },
      {
        question: "Predict the output:\ns = \"BARRACKPORE\"\nprint(s[len(s) // 2], s[-len(s) + 1])",
        answer: "C A",
        level: "moderate",
        explanation: "len(s) is 11. 11 // 2 = 5, so s[5] is 'C'. -11 + 1 = -10, and s[-10] is s[1] = 'A'."
      },
      {
        question: "Why does s[2.0] raise an error even though 2.0 equals 2?",
        answer: "TypeError: string indices must be integers, not 'float'",
        level: "moderate",
        explanation: "Python strictly requires an integer (or slice) inside []; floating-point values are rejected."
      },
      {
        question: "Write an expression using negative indexing to extract the second-last character of string s.",
        answer: "s[-2]",
        level: "basic",
        explanation: "s[-1] is the last character, so s[-2] is always the second-last character (provided len(s) >= 2)."
      }
    ],
    noteText: `TOPIC 1: TWO-WAY INDEXING IN PYTHON
===================================
Example string: s = "PYTHON" (length 6)
Forward  index :   0    1    2    3    4    5
Character      :  'P'  'Y'  'T'  'H'  'O'  'N'
Backward index :  -6   -5   -4   -3   -2   -1

Key Formulas:
- Valid index range : -len(s) <= index <= len(s) - 1
- Conversion rule   : positive_index = len(s) + negative_index
- First character   : s[0] or s[-len(s)]
- Last character    : s[len(s) - 1] or s[-1]`
  },

  // =========================================================================
  // TOPIC 2: Immutability of Strings
  // =========================================================================
  {
    topicIndex: 2,
    badge: "Immutability Core",
    title: "Immutability of Strings: Why s[0] = 'A' Raises TypeError",
    subtitle:
      "Learn why Python strings cannot be modified in place after creation, inspect id() memory re-binding, and discover safe ways to build modified strings.",
    analogyTitle: "Laser-Engraved Glass vs Re-Pointing a Name Tag",
    analogyBody:
      "A Python string object in memory is like text laser-engraved onto glass: you cannot erase or overwrite one letter with s[0] = 'X' (TypeError!). However, variable names are just sticky labels—you CAN make label s point to a brand-new glass pane using concatenation or slicing: s = 'X' + s[1:]. Notice id(s) changes!",
    rulesTable: {
      headers: ["Operation", "Allowed?", "Effect / Memory Behaviour", "CBSE Exam Note"],
      rows: [
        ["s[0] = 'B'", "NO -> TypeError", "'str' object does not support item assignment", "Most tested immutability error!"],
        ["del s[1]", "NO -> TypeError", "'str' object doesn't support item deletion", "del s (whole var) IS allowed"],
        ["s = 'B' + s[1:]", "YES", "Creates NEW string object; binds s to new id(s)", "Original string unchanged"],
        ["s = s.upper()", "YES (re-bind)", "s.upper() returns a NEW string; s = updates var", "Calling s.upper() alone does NOT change s!"],
        ["s += '!'", "YES (re-bind)", "Re-binds variable s to new concatenated string", "id(s) changes after s += '...'"]
      ]
    },
    codeTitle: "Verifying String Immutability with id() & Safe Reconstruction",
    codeCaption: "Compare illegal item assignment against legal slice/concatenation re-binding.",
    codeFilename: "topic2_immutability.py",
    pythonCode: `name = "cat"
print("Original:", name, "| id:", id(name))

# Attempting in-place mutation fails:
try:
    name[0] = "b"
except TypeError as err:
    print("Caught expected error:", err)

# Correct way 1: Re-bind using slicing + concatenation
name = "b" + name[1:]
print("Re-bound via slicing:", name, "| new id:", id(name))

# Correct way 2: Methods return a NEW string (original untouched!)
city = "kolkata"
city.upper()             # Return value discarded!
print("After bare city.upper():", city)   # Still 'kolkata'
city = city.upper()      # Properly captured
print("After city = city.upper():", city) # 'KOLKATA'`,
    pitfalls: [
      "Writing s.upper() or s.replace('a', 'b') on a line by itself and expecting s to change — string methods NEVER mutate in place; you MUST assign s = s.replace(...).",
      "Confusing variable re-assignment (s = 'Hello'; s = 'World') with mutability. Re-assigning the variable name works because you point the name to a different object, NOT because 'Hello' mutated.",
      "Thinking s += 'x' modifies the original string in place like list.append() — for strings, += creates a new object and rebinds s."
    ],
    bestPractices: [
      "To 'modify' a specific index i in a string, construct s = s[:i] + new_char + s[i+1:].",
      "For heavy character-by-character modification inside a loop, convert to a list (chars = list(s)), mutate the list, and combine back with ''.join(chars).",
      "Always store the result of string methods: s = s.strip(), s = s.lower()."
    ],
    questions: [
      {
        question: "What happens when you execute:\ns = \"Python\"\ns[0] = \"J\"\nprint(s)",
        answer: "TypeError: 'str' object does not support item assignment",
        level: "basic",
        hint: "Strings are immutable sequences in Python.",
        explanation: "Because strings cannot be altered in place once created, assigning to s[0] raises a TypeError at runtime."
      },
      {
        question: "Predict the exact output:\ns = \"cbse\"\ns.upper()\nprint(s)",
        answer: "cbse",
        level: "basic",
        hint: "Where did the return value of s.upper() go?",
        explanation: "s.upper() returns a new string 'CBSE', which is not assigned back to s. Due to immutability, s remains 'cbse'."
      },
      {
        question: "Compare:\na = \"Data\"\nb = a\na = a + \"Lab\"\nWhat are a and b now?",
        answer: "a is 'DataLab', b is still 'Data'",
        level: "moderate",
        explanation: "Because strings are immutable, a + 'Lab' creates a brand-new string object and rebinds variable a. Variable b continues referencing the original 'Data' object."
      },
      {
        question: "How do you legally replace the character at index 2 of string s = \"abcde\" with 'X'?",
        answer: "s = s[:2] + 'X' + s[3:]",
        level: "moderate",
        explanation: "Slice before index 2 ('ab'), concatenate 'X', and concatenate slice from index 3 onwards ('de'), yielding 'abXde'."
      },
      {
        question: "Does del s[0] work on a string? What about del s?",
        answer: "del s[0] raises TypeError; del s succeeds and deletes the variable name from scope.",
        level: "moderate",
        explanation: "Item deletion violates immutability (TypeError), whereas del s merely unbinds the variable identifier s."
      },
      {
        question: "Why does Python make strings immutable? (Give 2 CBSE textbook reasons)",
        answer: "1. Dictionary/hash key safety (strings have fixed hash values). 2. Memory efficiency & thread safety (string interning/sharing).",
        level: "advanced",
        explanation: "Immutable strings can be safely cached/interned by Python and hashed as dictionary keys or set elements without risking key corruption."
      }
    ],
    noteText: `TOPIC 2: IMMUTABILITY OF STRINGS
================================
- Strings are IMMUTABLE: individual characters CANNOT be changed or deleted after creation.
- Illegal (raises TypeError):
    s[0] = 'X'   -> TypeError: 'str' object does not support item assignment
    del s[0]     -> TypeError: 'str' object doesn't support item deletion
- Legal Modification Pattern (creates a NEW object with new id()):
    s = s[:idx] + 'X' + s[idx+1:]
- Crucial Rule: Methods like s.upper(), s.strip(), s.replace() ALWAYS return a NEW string. Always write: s = s.method().`
  },

  // =========================================================================
  // TOPIC 3: String Slicing str[start:stop:step]
  // =========================================================================
  {
    topicIndex: 3,
    badge: "High-Weightage CBSE",
    title: "String Slicing: str[start:stop:step], Defaults & Reversal s[::-1]",
    subtitle:
      "Master Python's half-open slicing syntax [start:stop:step], automatic clamping of out-of-range slice bounds, negative steps, and full string reversal.",
    analogyTitle: "Scissors Cutting Between Character Slots",
    analogyBody:
      "In s[start:stop], Python starts at 'start' and stops BEFORE 'stop' (stop is strictly excluded!). Unlike indexing s[99] which crashes with IndexError, slicing NEVER crashes on out-of-range indices—it peacefully trims to the string ends. And a negative step makes the scissors walk backwards!",
    rulesTable: {
      headers: ["Slice Pattern", "Default Behavior", "Example on s = \"PYTHON\"", "Output / Rule"],
      rows: [
        ["s[1:4]", "step defaults to +1", "indices 1, 2, 3", "'YTH' (4 excluded)"],
        ["s[:3] and s[3:]", "start=0 / stop=len(s)", "'PYT' and 'HON'", "s[:k] + s[k:] == s always"],
        ["s[::2]", "Every 2nd char left-to-right", "indices 0, 2, 4", "'PTO'"],
        ["s[::-1]", "start=-1, stop=before 0, step=-1", "Full string reverse", "'NOHTYP'"],
        ["s[4:1]", "step=+1, start >= stop", "Empty direction mismatch", "'' (empty string, NO error)"],
        ["s[4:1:-1]", "step=-1, walks 4 -> 3 -> 2", "index 1 excluded", "'OHT'"]
      ]
    },
    codeTitle: "CBSE Output-Tracing Slicing Lab",
    codeCaption: "Trace positive steps, negative steps, default bounds, and silent out-of-bounds clamping.",
    codeFilename: "topic3_slicing.py",
    pythonCode: `s = "INFORMATICS"

print("s[2:6]     ->", repr(s[2:6]))      # 'FORM'
print("s[:4]      ->", repr(s[:4]))       # 'INFO'
print("s[7:]      ->", repr(s[7:]))       # 'TICS'
print("s[::2]     ->", repr(s[::2]))      # 'IFRAIS'
print("s[-4:]     ->", repr(s[-4:]))      # 'TICS'
print("s[:-4]     ->", repr(s[:-4]))      # 'INFORMA'
print("s[::-1]    ->", repr(s[::-1]))     # 'SCITAMROFNI'
print("s[6:2:-1]  ->", repr(s[6:2:-1]))   # 'AMRO' (indices 6,5,4,3)
print("s[2:6:-1]  ->", repr(s[2:6:-1]))   # '' (wrong direction!)
print("s[3:500]   ->", repr(s[3:500]))    # 'ORMATICS' (no IndexError!)`,
    pitfalls: [
      "Thinking s[1:4] includes index 4 — WRONG! The stop index is strictly EXCLUDED (half-open interval [start, stop)).",
      "Assuming s[2:100] raises IndexError — slicing safely clamps out-of-range bounds instead of raising errors.",
      "Tracing s[1:5:-1] as 'HTYP' — when step is negative (-1), start MUST be to the RIGHT of stop, otherwise Python returns empty string ''.",
      "Forgetting that when start/stop are omitted with a negative step (s[::-1]), Python sets start to the END and stop before index 0!"
    ],
    bestPractices: [
      "Always convert negative start/stop values into positive equivalents FIRST before tracing (pos = len(s) + neg).",
      "Check step sign before walking: positive step moves right (start < stop needed), negative step moves left (start > stop needed).",
      "Use s[::-1] as the cleanest 1-line check for palindromes: s == s[::-1]."
    ],
    questions: [
      {
        question: "Find the output for s = \"COMPUTER\":\nprint(s[1:6:2], s[-5:-1], s[::-2])",
        answer: "OPT UTE RTPO",
        level: "moderate",
        hint: "Indices for [1:6:2] are 1,3,5. For [-5:-1] convert to [3:7]. For [::-2] start at 7 stepping -2.",
        explanation: "s[1:6:2] -> indices 1('O'),3('P'),5('T') = 'OPT'. s[-5:-1] -> indices 3..6 = 'UTE'. s[::-2] -> indices 7('R'),5('T'),3('P'),1('O') = 'RTPO'."
      },
      {
        question: "What is the output of s = \"PYTHON\"; print(s[-1:-4:-1])?",
        answer: "NOH",
        level: "moderate",
        explanation: "s[-1] is index 5 ('N'), s[-4] is index 2 ('T', excluded). Walking backward: 5('N'), 4('O'), 3('H') -> 'NOH'."
      },
      {
        question: "What is returned by \"BOARD\"[3:100] and \"BOARD\"[100:200]?",
        answer: "'RD' and '' respectively (no error raised)",
        level: "basic",
        explanation: "Python slices clamp cleanly to [0, len(s)] without raising IndexError."
      },
      {
        question: "Predict the output:\ntext = \"EXAM2027\"\nprint(text[1:5:-1], '|', text[5:1:-1])",
        answer: " | 02MA",
        level: "moderate",
        explanation: "text[1:5:-1] walks backward from 1 looking for 5 -> empty ''. text[5:1:-1] walks backward 5('0'), 4('2'), 3('M'), 2('A') -> '02MA'."
      },
      {
        question: "If s = \"PROGRAM\", simplify s[0:len(s):1] + \"\" + s[len(s)-1::-1].",
        answer: "PROGRAMMARGORP",
        level: "advanced",
        explanation: "First slice is full string 'PROGRAM', second starts at index 6 stepping -1 to end -> 'MARGORP'."
      },
      {
        question: "What error occurs if step is 0, e.g., \"ABC\"[::0]?",
        answer: "ValueError: slice step cannot be zero",
        level: "basic",
        explanation: "A step of 0 would make no progress and loop forever, so Python explicitly raises ValueError."
      }
    ],
    noteText: `TOPIC 3: STRING SLICING s[start:stop:step]
==========================================
1. Half-open rule: includes start, EXCLUDES stop.
2. Defaults:
   - If step > 0 (default +1): start=0, stop=len(s)
   - If step < 0 (e.g., -1) : start=len(s)-1, stop=before index 0
3. Shortcuts:
   - s[::-1]  : Reverses entire string
   - s[:k]    : First k characters
   - s[-k:]   : Last k characters
4. Safety: Slice bounds outside range NEVER raise IndexError (clamped automatically), ONLY step=0 raises ValueError.`
  },

  // =========================================================================
  // TOPIC 4: String Operators & Lexicographical Ordering
  // =========================================================================
  {
    topicIndex: 4,
    badge: "Operators & ASCII",
    title: "String Operators: +, *, in, not in & Lexicographical Comparison",
    subtitle:
      "Distinguish string concatenation (+), integer replication (*), substring membership (in / not in), and ASCII/Unicode ordinal comparison (<, >, ==).",
    analogyTitle: "Dictionary Sorting by ASCII Telephone Book",
    analogyBody:
      "Comparing two strings with < or > is NOT comparing their length! Python compares character-by-character from left to right using ord() ASCII codes ('A'=65, 'a'=97, '0'=48). The VERY FIRST mismatched character decides the winner—so 'Zebra' < 'apple' is True because 90 < 97!",
    rulesTable: {
      headers: ["Operator", "Operands Required", "Result / Example", "Common Error Trap"],
      rows: [
        ["+", "str + str", "'Py' + 'thon' -> 'Python'", "'Age: ' + 16 raises TypeError!"],
        ["*", "str * int (or int * str)", "'Hi' * 3 -> 'HiHiHi', 0 * 'Hi' -> ''", "'a' * 'b' or 'a' * 2.5 raises TypeError"],
        ["in / not in", "sub in str", "'Py' in 'Python' -> True, '' in 'abc' -> True", "Case-sensitive ('py' in 'Python' is False)"],
        ["== / !=", "str == str", "Exact match including case & spaces", "'A' == 'a' -> False"],
        ["<, >, <=, >=", "str vs str", "'apple' > 'Apple' -> True (97 > 65)", "Stops at FIRST differing character!"]
      ]
    },
    codeTitle: "Operators, Negative Replication & ASCII Lexicographical Proof",
    codeCaption: "Observe ord()/chr() proofs for Python's relational comparison and edge cases of * and in.",
    codeFilename: "topic4_operators.py",
    pythonCode: `# 1. Concatenation (+) & Replication (*)
print("CS-" + "083")
print("=" * 15)
print("Zero repeat:", repr("Py" * 0), "| Negative repeat:", repr("Py" * -3))

# 2. Membership (in / not in)
s = "CBSE Computer Science"
print("'Science' in s:", "Science" in s)
print("'science' in s:", "science" in s)    # Case-sensitive!
print("Empty string '' in s:", "" in s)     # Always True!

# 3. Lexicographical Comparison via ASCII ord()
pairs = [("apple", "banana"), ("Zebra", "apple"), ("abc", "abcd"), ("10", "2")]
for a, b in pairs:
    print(f"{a!r} < {b!r} -> {a < b}   (ord {a[0]!r}={ord(a[0])}, {b[0]!r}={ord(b[0])})")`,
    pitfalls: [
      "Expecting \"10\" > \"2\" to be True! Since they are strings, '1' (ASCII 49) < '2' (ASCII 50), so \"10\" < \"2\" is True!",
      "Thinking \"Zebra\" > \"apple\" because 'Z' > 'a' in English dictionary order — in ASCII, ALL uppercase letters (65..90) come BEFORE lowercase letters (97..122).",
      "Trying \"Score: \" + 95 instead of \"Score: \" + str(95) — + never auto-converts numbers to strings.",
      "Thinking \"Py\" * -2 raises an error — multiplying a string by 0 or ANY negative integer simply produces empty string ''."
    ],
    bestPractices: [
      "Memorize key ASCII landmarks for CBSE exams: '0' = 48, 'A' = 65, 'Z' = 90, 'a' = 97, 'z' = 122, ' ' (space) = 32.",
      "Convert string case with .lower() before alphabetical comparison when case-insensitive sorting is wanted.",
      "Remember '' in any_string is ALWAYS True."
    ],
    questions: [
      {
        question: "Predict the Boolean results:\nprint(\"Z\" < \"a\", \"100\" < \"20\", \"\" in \"Python\")",
        answer: "True True True",
        level: "moderate",
        hint: "Compare ASCII codes: ord('Z')=90 vs ord('a')=97; ord('1')=49 vs ord('2')=50.",
        explanation: "'Z'(90) < 'a'(97) is True. '1'(49) < '2'(50) decides '100' < '20' immediately as True. Empty string is always a subset of every string."
      },
      {
        question: "What is the output of: print(\"Hi\" * -5 == \"\")?",
        answer: "True",
        level: "basic",
        explanation: "Replicating a string by <= 0 yields the empty string ''."
      },
      {
        question: "Which line raises a TypeError?\nA) 3 * \"AB\"\nB) \"AB\" + \"CD\"\nC) \"A\" * 2.0\nD) \"\" in \"X\"",
        answer: "C) \"A\" * 2.0",
        level: "basic",
        explanation: "String replication requires an int multiplier, never a float like 2.0 (TypeError: can't multiply sequence by non-int of type 'float')."
      },
      {
        question: "Evaluate: \"Python\" < \"Python3\" and \"cat\" < \"dog\" < \"elephant\"",
        answer: "True",
        level: "moderate",
        explanation: "'Python' is a shorter prefix of 'Python3' so it is smaller (True). Also 'c'<'d'<'e' is True, so chained comparison returns True."
      },
      {
        question: "Compare ord(' ') with ord('0') and state what \" 9\" < \"1\" returns.",
        answer: "True (ord(' ') = 32 < ord('1') = 49)",
        level: "moderate",
        explanation: "Space has ASCII code 32, which is smaller than digits ('0'=48, '1'=49). So \" 9\" < \"1\" is True."
      },
      {
        question: "What is the output of: print(\"AB\" * 2 + \"C\" * 0 + \"D\")?",
        answer: "ABABD",
        level: "basic",
        explanation: "'AB' * 2 gives 'ABAB', 'C' * 0 gives '', concatenated with 'D' produces 'ABABD'."
      }
    ],
    noteText: `TOPIC 4: STRING OPERATORS & LEXICOGRAPHICAL ORDER
===================================================
1. Operators:
   - +  : Concatenation (both operands must be str)
   - *  : Replication (str * int; n <= 0 returns '')
   - in / not in : Substring check (case-sensitive, '' in s is True)
2. Relational (<, >, <=, >=, ==, !=):
   - Compares character-by-character from left to right using ASCII (ord).
   - Landmark ASCII codes:
     ' ' = 32 | '0'-'9' = 48-57 | 'A'-'Z' = 65-90 | 'a'-'z' = 97-122
   - Therefore: Space < Digits < Uppercase < Lowercase!`
  },

  // =========================================================================
  // TOPIC 5: String Traversal
  // =========================================================================
  {
    topicIndex: 5,
    badge: "Loops on Strings",
    title: "String Traversal: Element Loop (for ch in s) vs Index Loop (range(len(s)))",
    subtitle:
      "Master both Python traversal idioms, learn when index positions are essential (adjacent checks, reverse traversal, alternating output), and trace CBSE loop output problems.",
    analogyTitle: "Reading Beads Directly vs Pointing by Seat Number",
    analogyBody:
      "'for ch in s:' hands you each character directly—clean and simple when you don't care where it sits. 'for i in range(len(s)):' hands you the seat number i = 0, 1, 2... so you can check neighbors like s[i] == s[i-1], print indices, or step backwards!",
    rulesTable: {
      headers: ["Traversal Style", "Syntax", "When to Use", "Can Inspect Neighbors?"],
      rows: [
        ["Direct Element", "for ch in s:", "Count vowels, filter digits, build transformed string", "No (no index given)"],
        ["Index Forward", "for i in range(len(s)):", "Need index parity (even/odd), compare s[i] & s[i+1]", "Yes! Watch range stop bound"],
        ["Index Reverse", "for i in range(len(s)-1, -1, -1):", "Print backwards index-by-index", "Yes (steps down to 0)"],
        ["Enumerate (Idiom)", "for i, ch in enumerate(s):", "Need BOTH index i and character ch cleanly", "Yes (read-friendly)"]
      ]
    },
    codeTitle: "Dual Traversal Patterns & Neighbor Tracing",
    codeCaption: "Compare direct iteration, index-based loops, and reverse index printing.",
    codeFilename: "topic5_traversal.py",
    pythonCode: `s = "PYTHON"

# Pattern 1: Direct character iteration
print("Direct:", end=" ")
for ch in s:
    print(ch, end="-")
print()

# Pattern 2: Index-based loop (highlight even vs odd positions)
for i in range(len(s)):
    pos_type = "Even" if i % 2 == 0 else "Odd"
    print(f"Index {i} ({pos_type}): {s[i]}")

# Pattern 3: CBSE Classic Transformation Trace
res = ""
for i in range(len(s)):
    if i % 2 == 0:
        res += s[i].lower()
    else:
        res += "*"
print("Transformed:", res)    # 'p*t*o*'

# Pattern 4: Reverse traversal using range()
rev = ""
for i in range(len(s) - 1, -1, -1):
    rev += s[i]
print("Reversed via range:", rev)`,
    pitfalls: [
      "Writing range(len(s)-1, 0, -1) for reverse traversal — this STOPS at index 1 and misses s[0]! You must use stop = -1.",
      "Accessing s[i+1] inside range(len(s)) without stopping at len(s) - 1 — causes IndexError on the final iteration!",
      "Using for ch in s: and then writing s[ch] inside the loop — ch is a single character string, NOT an integer index!"
    ],
    bestPractices: [
      "Prefer 'for ch in s:' whenever index position is not needed—it is faster, cleaner, and bug-free.",
      "When comparing adjacent characters s[i] and s[i+1], loop over range(len(s) - 1).",
      "Always trace CBSE output loops using a dry-run table with columns: Iteration | i | s[i] | res."
    ],
    questions: [
      {
        question: "Trace the output:\ns = \"CBSE27\"\nout = \"\"\nfor i in range(len(s)):\n    if s[i].isdigit(): out += '#'\n    else: out += s[i]\nprint(out)",
        answer: "CBSE##",
        level: "basic",
        hint: "isdigit() is True for '2' and '7'.",
        explanation: "Characters 'C','B','S','E' are copied unchanged; '2' and '7' trigger if branch and append '#' -> 'CBSE##'."
      },
      {
        question: "Trace the output:\ns = \"Code\"\nfor i in range(len(s)-1, -1, -2):\n    print(s[i], end='')",
        answer: "eo",
        level: "moderate",
        explanation: "len(s)=4. range(3, -1, -2) yields i=3 ('e') and i=1 ('o'). Output: eo."
      },
      {
        question: "Why does the loop below crash?\ns = \"ABB\"\nfor i in range(len(s)):\n    if s[i] == s[i+1]: print(s[i])",
        answer: "IndexError at i = 2 because s[i+1] evaluates s[3], which is out of range.",
        level: "moderate",
        explanation: "Fix by using range(len(s) - 1) so the maximum checked pair is (s[1], s[2])."
      },
      {
        question: "Find the output:\nw = \"EXAM\"\nres = \"\"\nfor ch in w:\n    res = ch + res\nprint(res)",
        answer: "MAXE",
        level: "moderate",
        hint: "Notice res = ch + res prepends ch BEFORE existing res!",
        explanation: "Step-by-step: 'E' -> 'XE' -> 'AXE' -> 'MAXE'. Prepending inside a forward loop reverses the string!"
      },
      {
        question: "What values does i take in range(len(\"ABC\") - 1, 0, -1)?",
        answer: "2, 1 (it misses index 0!)",
        level: "basic",
        explanation: "Because stop=0 is excluded in range(), index 0 is skipped. Correct reverse stop is -1."
      },
      {
        question: "Predict the output:\ns = \"hello\"\ncount = 0\nfor i in range(len(s)):\n    if s[i] in 'aeiou': count += i\nprint(count)",
        answer: "5",
        level: "moderate",
        explanation: "Vowels are 'e' at index 1 and 'o' at index 4. Notice it adds the INDEX i (not 1): 1 + 4 = 5."
      }
    ],
    noteText: `TOPIC 5: STRING TRAVERSAL PATTERNS
==================================
1. Direct Element Traversal (no index needed):
   for ch in s:
       ...
2. Index Forward Traversal:
   for i in range(len(s)):
       ... s[i] ...
3. Adjacent Pair Check (prevent IndexError):
   for i in range(len(s) - 1):
       if s[i] == s[i + 1]: ...
4. Reverse Index Traversal (must use stop = -1!):
   for i in range(len(s) - 1, -1, -1):
       ... s[i] ...`
  }
];
