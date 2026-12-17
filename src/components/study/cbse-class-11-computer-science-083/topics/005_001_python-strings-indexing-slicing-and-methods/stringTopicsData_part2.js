// Data for Topics 6..11 of CBSE Class 11 CS (083) Module 005_001: Python Strings

export const STRING_TOPICS_PART_2 = [
  // =========================================================================
  // TOPIC 6: Case Conversion Methods
  // =========================================================================
  {
    topicIndex: 6,
    badge: "Case Methods",
    title: "Case Conversion Methods: upper(), lower(), capitalize(), title(), swapcase()",
    subtitle:
      "Compare Python's 5 prescribed case methods, uncover subtle edge cases in title() after apostrophes/digits, and trace capitalize() on leading spaces.",
    analogyTitle: "Five Auto-Capitalization Modes on a Keyboard",
    analogyBody:
      "Remember that none of these methods modify the original string—they return a freshly formatted copy. Watch out for CBSE examiners' two favorite traps: title() treats digits and apostrophes as word boundaries (\"3abc\".title() -> \"3Abc\"), and capitalize() only checks index 0 (so \" hello\".capitalize() stays \" hello\"!).",
    rulesTable: {
      headers: ["Method", "Exact Rule", "Input: \"hello python 3a\"", "Subtle CBSE Trap"],
      rows: [
        ["s.upper()", "All cased chars -> UPPERCASE", "\"HELLO PYTHON 3A\"", "Non-alpha chars ('3', '@') unchanged"],
        ["s.lower()", "All cased chars -> lowercase", "\"hello python 3a\"", "Best for case-insensitive comparison"],
        ["s.capitalize()", "ONLY index 0 upper; ALL rest lower", "\"Hello python 3a\"", "\" 12abc\".capitalize() -> \" 12abc\"!"],
        ["s.title()", "First letter of every word block upper", "\"Hello Python 3A\"", "\"it's\".title() -> \"It'S\" (apostrophe!)"],
        ["s.swapcase()", "Upper <-> Lower flipped per char", "\"HELLO PYTHON 3A\"", "\"Py3\" -> \"pY3\""]
      ]
    },
    codeTitle: "Case Conversion & Subtle Edge Cases Lab",
    codeCaption: "Inspect how capitalize(), title(), and swapcase() behave on numbers, spaces, and punctuation.",
    codeFilename: "topic6_case_methods.py",
    pythonCode: `text = "wElCoMe tO cbse cs-083!"

print("upper()      :", repr(text.upper()))
print("lower()      :", repr(text.lower()))
print("capitalize() :", repr(text.capitalize()))
print("title()      :", repr(text.title()))
print("swapcase()   :", repr(text.swapcase()))

# CBSE Edge Cases
edge1 = "  python class"
edge2 = "it's 3pm now"
print("Leading space capitalize:", repr(edge1.capitalize()))  # '  python class'
print("Apostrophe/digit title  :", repr(edge2.title()))       # "It'S 3Pm Now"

# Original string remains UNCHANGED (immutability!)
print("Original text:", repr(text))`,
    pitfalls: [
      "Thinking \"hello\".capitalize() only touches index 0 and leaves the rest alone — NO, capitalize() ALSO forces every character from index 1 onward to lowercase! (\"iPhone\".capitalize() -> \"Iphone\").",
      "Assuming \"it's ok\".title() gives \"It's Ok\" — WRONG! Since apostrophe is non-alphabetic, title() gives \"It'S Ok\".",
      "Assuming \" hello\".capitalize() capitalizes 'h' — index 0 is space ' ', so 'h' turns lowercase!"
    ],
    bestPractices: [
      "Use s.lower() on both sides when comparing usernames, commands, or yes/no answers: choice.lower() == 'yes'.",
      "Remember non-alphabetic characters (digits, symbols, spaces) are returned untouched by all 5 case methods.",
      "Always assign the return value if you want to keep the change: name = name.title()."
    ],
    questions: [
      {
        question: "Predict the exact output of: print(\"pyTHON 3x\".capitalize(), \"|\", \"it's cs\".title())",
        answer: "Python 3x | It'S Cs",
        level: "moderate",
        hint: "capitalize() lowercases everything after index 0; title() capitalizes after any non-letter.",
        explanation: "'pyTHON 3x'.capitalize() -> 'Python 3x'. Because ' is not a letter, 'it's cs'.title() capitalizes 'S' after apostrophe -> \"It'S Cs\"."
      },
      {
        question: "What does \"  abc DEF\".capitalize() return?",
        answer: "\"  abc def\"",
        level: "moderate",
        explanation: "Index 0 is a space (uncased), so nothing becomes uppercase, while 'DEF' is forced to lowercase 'def'."
      },
      {
        question: "Find the output: s = \"AbC@123\"; print(s.swapcase().lower())",
        answer: "abc@123",
        level: "basic",
        explanation: "s.swapcase() produces 'aBc@123', then .lower() converts all letters to lowercase 'abc@123'."
      },
      {
        question: "Does s.upper().isupper() always return True?",
        answer: "No! Only if s contains at least one cased alphabetic character. For \"1234!\", \"1234!\".upper().isupper() is False.",
        level: "advanced",
        explanation: "isupper() requires at least ONE cased character in the string and all cased characters uppercase. Digits/symbols alone return False."
      },
      {
        question: "What is the output of: print(\"a-b c\".title())?",
        answer: "A-B C",
        level: "basic",
        explanation: "Hyphen and space are non-alphabetic separators, so 'a', 'b', and 'c' each start a capitalized group."
      },
      {
        question: "Write a one-line expression to check if string s starts with 'python' regardless of letter case.",
        answer: "s.lower().startswith('python')",
        level: "basic",
        explanation: "Normalizing via .lower() converts 'Python', 'PYTHON', or 'pYtHoN' uniformly to 'python'."
      }
    ],
    noteText: `TOPIC 6: CASE CONVERSION METHODS
================================
Method            Behavior
--------------------------------------------------------------
s.upper()         All letters -> UPPERCASE
s.lower()         All letters -> lowercase
s.capitalize()    Index 0 -> Upper, ALL remaining indices -> lower
s.title()         First letter after any non-letter -> Upper, rest lower
s.swapcase()      UPPER <-> lower flipped

CBSE Watchouts:
- " hi".capitalize() -> " hi" (index 0 is space!)
- "don't".title()    -> "Don'T" (capital S/T after apostrophe)
- "iOS".capitalize() -> "Ios" (lowercases rest!)`
  },

  // =========================================================================
  // TOPIC 7: Search and Inspection Methods
  // =========================================================================
  {
    topicIndex: 7,
    badge: "Search & Inspection",
    title: "Search & Inspection: count(), find(), rfind(), index(), startswith(), endswith()",
    subtitle:
      "Distinguish find() (-1 when absent) vs index() (ValueError when absent), trace non-overlapping count(), rightmost rfind(), and prefix/suffix tuple checks.",
    analogyTitle: "Polite Librarian vs Strict Security Guard",
    analogyBody:
      "Both find(sub) and index(sub) hunt left-to-right for the first index of substring sub. When missing, find() politely replies -1 so your program keeps running, while index() throws an alarm (ValueError: substring not found). Also remember: count() counts NON-OVERLAPPING matches only!",
    rulesTable: {
      headers: ["Method", "Search Direction", "Return on Found", "Return on NOT Found", "Optional Range Args"],
      rows: [
        ["s.find(sub, [start, end])", "Left -> Right", "Lowest int index", "-1 (No crash)", "Checks slice s[start:end]"],
        ["s.rfind(sub, [start, end])", "Right -> Left", "Highest int index", "-1 (No crash)", "Returns positive index!"],
        ["s.index(sub, [start, end])", "Left -> Right", "Lowest int index", "ValueError!", "Identical to find except error"],
        ["s.count(sub, [start, end])", "Left -> Right", "Non-overlapping int >= 0", "0", "\"aaaa\".count(\"aa\") == 2 (not 3!)"],
        ["s.startswith(pre) / endswith(suf)", "Prefix / Suffix", "bool (True/False)", "False", "Accepts tuple: ('.py', '.txt')"]
      ]
    },
    codeTitle: "Non-Overlapping count(), find() vs index() & Suffix Tuples",
    codeCaption: "Compare return values, exceptions, and tuple arguments in startswith()/endswith().",
    codeFilename: "topic7_search_methods.py",
    pythonCode: `s = "banana bandana"

print("count('an')     :", s.count("an"))        # 4 non-overlapping
print("'aaaa'.count('aa'):", "aaaa".count("aa")) # 2 (non-overlapping!)

print("find('na')      :", s.find("na"))         # 2 (first match)
print("rfind('na')     :", s.rfind("na"))        # 12 (last match)
print("find('na', 3, 7):", s.find("na", 3, 7))   # 4 (slice index range [3,7))
print("find('xyz')     :", s.find("xyz"))        # -1

try:
    print(s.index("xyz"))
except ValueError as e:
    print("index('xyz') raised:", e)

file_name = "notes_083.py"
print("Is Python file:", file_name.endswith((".py", ".pyw")))
print("Starts with 'notes':", file_name.startswith("notes"))`,
    pitfalls: [
      "Expecting \"abababa\".count(\"aba\") to return 3 — WRONG! Python advances past matched substrings (non-overlapping), so index 0..2 ('aba') leaves 'baba', then index 4..6 ('aba') -> total 2!",
      "Using find() in an if condition like: if s.find('x'): — BUG! When 'x' is at index 0, find() returns 0 which is FALSY in Python! Always write: if s.find('x') != -1.",
      "Thinking rfind() returns a negative index — NO, rfind() returns the POSITIVE index of the LAST occurrence."
    ],
    bestPractices: [
      "Always write 'if s.find(sub) != -1:' (or simpler: 'if sub in s:') instead of relying on truthiness of find().",
      "Use s.endswith(('.jpg', '.png', '.gif')) with a tuple to check multiple extensions cleanly in one call.",
      "Trace s.find(sub, start, end) by remembering 'end' is EXCLUDED just like slicing s[start:end]."
    ],
    questions: [
      {
        question: "What is the exact output of:\nprint(\"mississippi\".count(\"iss\"), \"mississippi\".rfind(\"ss\"))",
        answer: "2 5",
        level: "moderate",
        hint: "Non-overlapping 'iss' matches start at index 1 and 4; rightmost 'ss' starts at index 5.",
        explanation: "'m' + [iss](1..3) + [iss](4..6) + 'ippi' -> count is 2. Rightmost 'ss' begins at index 5 ('mi(2)ss(5)')."
      },
      {
        question: "Explain the difference between s.find(\"z\") and s.index(\"z\") when s = \"hello\".",
        answer: "s.find(\"z\") returns -1; s.index(\"z\") raises ValueError: substring not found.",
        level: "basic",
        explanation: "Both return the lowest matching index when found, differing strictly in missing-substring behavior."
      },
      {
        question: "Predict the output:\ns = \"CBSE_2027\"\nif s.find(\"CBSE\"):\n    print(\"Found\")\nelse:\n    print(\"Not Found\")",
        answer: "Not Found",
        level: "advanced",
        hint: "What does s.find(\"CBSE\") return? Is 0 True or False?",
        explanation: "Classic CBSE trap! 'CBSE' is at index 0, and bool(0) is False, so execution enters the else block and prints 'Not Found'."
      },
      {
        question: "What does \"aaaa\".count(\"aa\") output and why?",
        answer: "2",
        level: "basic",
        explanation: "count() scans non-overlapping occurrences: positions 0-1 and positions 2-3."
      },
      {
        question: "Predict the output: print(\"report.pdf\".endswith((\".doc\", \".pdf\")))",
        answer: "True",
        level: "basic",
        explanation: "startswith() and endswith() both accept a tuple of prefixes/suffixes and return True if ANY tuple item matches."
      },
      {
        question: "What is \"python\".find(\"on\", 2, 5)?",
        answer: "-1",
        level: "moderate",
        explanation: "Searching indices 2..4 checks 'tho', which does not contain 'on' because index 5 ('n') is excluded!"
      }
    ],
    noteText: `TOPIC 7: SEARCH & INSPECTION METHODS
====================================
- s.find(sub [,start[,end]])  : Lowest index or -1 if missing
- s.rfind(sub [,start[,end]]) : Highest index (positive!) or -1
- s.index(sub [,start[,end]]) : Lowest index or ValueError if missing
- s.count(sub [,start[,end]]) : Count of NON-OVERLAPPING matches
- s.startswith(prefix_or_tuple) / s.endswith(suffix_or_tuple)

Critical Bug Alert:
- Never write 'if s.find(sub):' because index 0 is falsy! Write 'if s.find(sub) != -1:'`
  },

  // =========================================================================
  // TOPIC 8: Character Classification Methods
  // =========================================================================
  {
    topicIndex: 8,
    badge: "Boolean Classifiers",
    title: "Character Classification: isalnum(), isalpha(), isdigit(), islower(), isupper(), isspace(), istitle()",
    subtitle:
      "Evaluate all 7 CBSE Boolean classification predicates, understand empty-string behavior, and spot hidden pitfalls with spaces, decimals, and symbols.",
    analogyTitle: "Strict Quality Control Scanners",
    analogyBody:
      "Think of every .is*() method as an all-or-nothing inspector: it returns True ONLY if the string is NON-EMPTY and EVERY character inside meets the rule! Just ONE space inside \"abc def\" fails isalpha() and isalnum(), and a decimal point in \"12.5\" fails isdigit()!",
    rulesTable: {
      headers: ["Method", "Returns True When (Non-Empty String)", "\"CS083\"", "\"CS 083\"", "\"12.5\"", "\"   \""],
      rows: [
        ["isalnum()", "Letters OR digits only (no spaces/symbols)", "True", "False", "False", "False"],
        ["isalpha()", "Letters ONLY (no digits/spaces)", "False", "False", "False", "False"],
        ["isdigit()", "Digits ONLY (0-9; no '.' or '-')", "False", "False", "False", "False"],
        ["islower()", ">=1 cased char, ALL lowercase", "False", "False", "False", "False"],
        ["isupper()", ">=1 cased char, ALL uppercase", "True", "True", "False", "False"],
        ["isspace()", "Whitespace ONLY (' ', \\t, \\n)", "False", "False", "False", "True"],
        ["istitle()", "Follows Title Case words rule", "False", "False", "False", "False"]
      ]
    },
    codeTitle: "Testing All 7 Classification Predicates Across Input Types",
    codeCaption: "Observe exact True/False verdicts including empty string, spaces, decimals, and mixed-case digits.",
    codeFilename: "topic8_classification.py",
    pythonCode: `samples = ["Python", "CS083", "cs_083", "12345", "12.5", "   \\t", "Hello World", ""]

print(f"{'String':<14} {'alnum':<6} {'alpha':<6} {'digit':<6} {'lower':<6} {'upper':<6} {'space':<6} {'title':<6}")
print("-" * 64)
for s in samples:
    print(f"{repr(s):<14} {str(s.isalnum()):<6} {str(s.isalpha()):<6} {str(s.isdigit()):<6} "
          f"{str(s.islower()):<6} {str(s.isupper()):<6} {str(s.isspace()):<6} {str(s.istitle()):<6}")`,
    pitfalls: [
      "Thinking \"Hello World\".isalpha() is True — FALSE! The space ' ' is NOT alphabetic!",
      "Thinking \"-45\".isdigit() or \"3.14\".isdigit() is True — FALSE! Minus '-' and decimal '.' are NOT digits.",
      "Thinking \"123\".islower() fails only because of digits — yes! Both islower() and isupper() require AT LEAST ONE cased letter.",
      "Thinking \"\".isspace() is True — empty string \"\" returns False for EVERY is*() method!"
    ],
    bestPractices: [
      "Use isupper()/islower() carefully when digits/spaces coexist: \"A1\".isupper() is True, because '1' is uncased and 'A' is uppercase!",
      "Before converting input with int(s), verify s.isdigit() (or handle '-' explicitly for negatives).",
      "In loop counters, process each character ch directly: if ch.isalpha(): ... elif ch.isdigit(): ... elif ch.isspace(): ..."
    ],
    questions: [
      {
        question: "Predict the output:\nfor x in [\"123\", \"A1\", \"a b\", \"-9\"]:\n    print(x.isalnum(), x.isupper(), end=\" | \")",
        answer: "True False | True True | False False | False False |",
        level: "moderate",
        hint: "Space and minus fail isalnum(); \"A1\" has one uppercase 'A' and uncased '1'.",
        explanation: "'123' is alnum (True), no letter so isupper False. 'A1' has letter 'A' uppercase -> both True. Space in 'a b' and '-' in '-9' fail isalnum."
      },
      {
        question: "What does \"\".isalpha() and \" \".isspace() evaluate to?",
        answer: "False and True respectively.",
        level: "basic",
        explanation: "Every is*() check returns False on empty strings. Single space \" \" contains only whitespace so isspace() is True."
      },
      {
        question: "Why does \"3.14\".isdigit() return False?",
        answer: "Because the decimal point '.' is not a digit character.",
        level: "basic",
        explanation: "isdigit() strictly checks that all characters are numeric digits (no decimal point or +/- sign)."
      },
      {
        question: "Trace the output:\ns = \"Abc 123\"\nprint(s.istitle(), s.lower().islower(), s.isalnum())",
        answer: "True True False",
        level: "moderate",
        explanation: "'Abc' starts uppercase followed by lowercase and '123' has no letters violating titlecase -> istitle() is True! Space makes isalnum() False."
      },
      {
        question: "Given ch = ' ', which two of isalnum(), isalpha(), isspace(), islower() return True?",
        answer: "Only isspace() returns True; the other three return False.",
        level: "basic",
        explanation: "Space is whitespace only—not alphanumeric, alphabetic, or cased."
      },
      {
        question: "Count how many items print True:\nvals = [\"\", \"\\n\\t\", \"Py3\", \"py_3\"]\nprint([v.isalnum() for v in vals])",
        answer: "[False, False, True, False] (1 True)",
        level: "moderate",
        explanation: "Underscore '_' in 'py_3' is NOT alphanumeric! Only 'Py3' returns True."
      }
    ],
    noteText: `TOPIC 8: CHARACTER CLASSIFICATION METHODS
=========================================
Every is*() method returns False for empty string "".
- s.isalnum() : Only A-Z, a-z, 0-9 (no spaces, no '_')
- s.isalpha() : Only letters (no digits, no spaces)
- s.isdigit() : Only digits 0-9 (no '.' or '-')
- s.islower() : At least 1 letter, ALL letters lowercase
- s.isupper() : At least 1 letter, ALL letters uppercase
- s.isspace() : Only whitespace (' ', '\\t', '\\n')
- s.istitle() : Each word starts uppercase then lowercase`
  },

  // =========================================================================
  // TOPIC 9: Trimming, Splitting, Joining & Replacing
  // =========================================================================
  {
    topicIndex: 9,
    badge: "Parsing & Formatting",
    title: "Trimming, Splitting & Joining: strip(), split(), partition(), join(), replace()",
    subtitle:
      "Master whitespace/character-set stripping, default split() vs explicit split(' '), 3-tuple partition(), separator.join(iterable), and replace(old, new, count).",
    analogyTitle: "Peeling Outer Skin vs Slicing vs Gluing",
    analogyBody:
      "Think of strip(chars) as peeling outer skin from BOTH ends until hitting a character NOT in chars (it strips a SET of characters, NOT a word!). split() chops text into a list (disappearing separator), partition() keeps the separator in a fixed 3-tuple, and glue.join(list) stitches items back!",
    rulesTable: {
      headers: ["Method", "Return Type", "Example", "Crucial Exam Distinction"],
      rows: [
        ["strip([chars]) / lstrip / rstrip", "str", "\"  hi  \".strip() -> \"hi\"", "strip(\"xy\") strips any 'x' or 'y' from ends!"],
        ["s.split()  (no args)", "list of str", "\"a  b\\nc\".split() -> ['a','b','c']", "Collapses multiple spaces & removes empties"],
        ["s.split(' ') (explicit space)", "list of str", "\"a  b\".split(' ') -> ['a','','b']", "Keeps empty '' between consecutive spaces!"],
        ["s.partition(sep)", "3-tuple (head, sep, tail)", "\"a=b=c\".partition('=') -> ('a','=','b=c')", "Splits ONCE; if absent -> (s, '', '')"],
        ["sep.join(iterable)", "str", "\"-\".join(['A','B','C']) -> 'A-B-C'", "All elements MUST be strings (else TypeError)"],
        ["s.replace(old, new[, cnt])", "str", "\"banana\".replace('a','o',2) -> 'bonona'", "Original string s unchanged"]
      ]
    },
    codeTitle: "strip(), split(), split(' '), partition(), join() & replace()",
    codeCaption: "Compare whitespace split() vs split(' ') and inspect character-set stripping!",
    codeFilename: "topic9_split_join_strip.py",
    pythonCode: `# 1. strip(chars): strips any character inside the chars set from BOTH ends!
messy = "www.example.com"
print("strip('cmow.'):", repr(messy.strip("cmow.")))  # 'example'

# 2. split() vs split(' ')
line = "Python   is  fun"
print("split()   :", line.split())     # ['Python', 'is', 'fun']
print("split(' '):", line.split(" "))  # ['Python', '', '', 'is', '', 'fun']

# 3. partition(sep) ALWAYS returns a 3-tuple!
email = "student@school.edu.in"
print("partition('@'):", email.partition("@"))   # ('student', '@', 'school.edu.in')
print("partition('#'):", email.partition("#"))   # ('student@school.edu.in', '', '')

# 4. join(iterable) & replace(old, new, count)
words = ["CBSE", "CS", "083"]
print("'-'.join(words):", "-".join(words))
s = "one two one two"
print("replace('one','1',1):", s.replace("one", "1", 1))`,
    pitfalls: [
      "Thinking \"www.example.com\".strip(\"cmow.\") matches the word 'cmow.' literally — NO! strip(chars) treats chars as an unordered SET of characters to peel from both ends -> 'example'!",
      "Writing words.join('-') instead of '-'.join(words) — join() is called ON the separator string, NOT on the list!",
      "Calling ','.join([1, 2, 3]) — raises TypeError because integers are not strings.",
      "Expecting partition() to behave like split() and remove the separator — partition() ALWAYS returns a 3-element tuple containing the separator at index 1."
    ],
    bestPractices: [
      "Use s.split() with NO argument when extracting words cleanly from messy spaces/tabs/newlines.",
      "Use s.partition('=') when parsing key=value strings cleanly without crashing if '=' is missing.",
      "Convert non-string list items before joining: ', '.join(str(x) for x in nums)."
    ],
    questions: [
      {
        question: "What is the exact output of: print(\"a  b   c\".split(), \"|\", \"a  b   c\".split(\" \"))?",
        answer: "['a', 'b', 'c'] | ['a', '', 'b', '', '', 'c']",
        level: "moderate",
        hint: "No-arg split() groups runs of whitespace; split(' ') treats every single space as a strict delimiter.",
        explanation: "With no arguments, split() discards leading/trailing whitespace and collapses consecutive spaces. With ' ', two adjacent spaces produce an empty string '' between them."
      },
      {
        question: "Predict the output of: print(\"www.cbse.nic.in\".lstrip(\"w.\"))",
        answer: "cbse.nic.in",
        level: "basic",
        explanation: "lstrip strips any 'w' or '.' from the LEFT until hitting 'c'."
      },
      {
        question: "What is returned by \"HelloWorld\".partition(\"-\")?",
        answer: "('HelloWorld', '', '')",
        level: "basic",
        hint: "partition() always returns a 3-tuple.",
        explanation: "When the separator is absent, partition returns a 3-tuple: (original_string, '', '')."
      },
      {
        question: "Why does \"-\".join([10, 20, 30]) raise an error?",
        answer: "TypeError: sequence item 0: expected str instance, int found",
        level: "basic",
        explanation: "str.join() strictly expects every item in the iterable to be a str."
      },
      {
        question: "Trace: s = \"a-b-c\"; p = s.partition('-'); print(\":\".join(p))",
        answer: "a:-:b-c",
        level: "moderate",
        explanation: "p is the 3-tuple ('a', '-', 'b-c'). Joining with ':' yields 'a:-:b-c'."
      },
      {
        question: "Predict the output: print(\"banana\".replace(\"a\", \"X\", 2))",
        answer: "bXnXna",
        level: "basic",
        explanation: "The optional 3rd argument limits replacements from left to right to 2 occurrences, leaving the 3rd 'a' untouched."
      }
    ],
    noteText: `TOPIC 9: TRIMMING, SPLITTING, JOINING & REPLACING
=================================================
- strip([chars]) : Removes characters in set from BOTH ends (lstrip/rstrip one end)
- split()        : Collapses whitespace -> list of words
- split(sep)     : Splits on EVERY occurrence of exact sep (keeps '' on doubles)
- partition(sep) : Returns 3-tuple (before, sep, after); (s, '', '') if missing
- sep.join(iter) : Glues list/tuple of STRINGS into one string
- replace(old, new [,count]) : Returns modified copy`
  },

  // =========================================================================
  // TOPIC 10: String Formatting (str.format & f-Strings)
  // =========================================================================
  {
    topicIndex: 10,
    badge: "Formatting & Alignment",
    title: "String Formatting: str.format() & Modern f-Strings (Plus % Enrichment)",
    subtitle:
      "Format numbers to fixed decimal places (:.2f), align text into clean tables (<, >, ^), specify field widths, and combine Python expressions inside f-Strings.",
    analogyTitle: "Printed Form Templates with Typed Input Boxes",
    analogyBody:
      "Formatting specifiers let you stamp neat receipts and school mark sheets without ugly spacing math. Inside {} (for both .format() and f\"...\"), anything after a colon (:) controls width, alignment (< left, > right, ^ center), and decimal precision (.2f)!",
    rulesTable: {
      headers: ["Syntax", "Meaning", "Example", "Rendered Output"],
      rows: [
        ["f\"{expr}\"", "F-string expression interpolation (Python 3.6+)", "f\"2+3={2+3}\"", "\"2+3=5\""],
        ["f\"{val:.2f}\"", "Fixed-point rounding to 2 decimals", "f\"{95.678:.2f}\"", "\"95.68\" (rounds half-even)"],
        ["\"{:.2f}\".format(v)", "CBSE prescribed str.format() syntax", "\"{0}: {1:.1f}%\".format('CS', 92.46)", "\"CS: 92.5%\""],
        ["\"{:<8}\" / \"{:*^8}\"", "Left / Center / Right (>) padding", "\"{:^7}\".format(\"CS\")", "\"  CS   \" or \"**CS***\""],
        ["\"%s %d %.1f\" % (...)", "Legacy C-style % enrichment", "\"%d %.1f\" % (11, 98.46)", "\"11 98.5\""]
      ]
    },
    codeTitle: "Marksheet Report Formatting with f-Strings & str.format()",
    codeCaption: "Demonstrates fixed decimal precision, column alignment (<, ^, >), zero-padding, and legacy % syntax.",
    codeFilename: "topic10_formatting.py",
    pythonCode: `student = "Ananya"
marks = 94.6667
roll = 7

# 1. Prescribed str.format() with positional & format specs
print("Roll: {:03d} | Name: {:<10} | Score: {:.2f}%".format(roll, student, marks))

# 2. Keyword arguments in str.format()
print("{subj} Exam -> Max: {m}, Obtained: {o:.1f}".format(subj="CS-083", m=70, o=67.5))

# 3. Modern Python f-Strings (Expressions + Format Specs)
total = 70
got = 64
print(f"{student.upper():^12} | {got}/{total} = {got/total*100:.2f}%")

# 4. Enrichment: Legacy C-style % formatting
print("Roll=%d, Avg=%.2f" % (roll, marks))`,
    pitfalls: [
      "Forgetting the colon before precision: writing {:.2f} works, writing {.2f} raises AttributeError/SyntaxError!",
      "Printing literal braces in an f-string like f\"{5}\" when you wanted \"{5}\" — you must double braces: f\"{{5}}\" prints \"{5}\".",
      "Forgetting the leading f prefix before quotes in f\"{name}\", causing Python to print literally '{name}'!"
    ],
    bestPractices: [
      "Use f-Strings in modern Python projects for readability, and know str.format() thoroughly for NCERT/CBSE theory questions.",
      "Always pair numeric tables with right-alignment :>width and .2f precision so decimal points line up vertically.",
      "Pad roll numbers cleanly with :03d (e.g., 7 -> '007')."
    ],
    questions: [
      {
        question: "Predict the exact output:\nprint(\"{1} scored {0:.1f}\".format(88.76, \"Rohan\"))",
        answer: "Rohan scored 88.8",
        level: "basic",
        hint: "Index {1} grabs second argument ('Rohan'); {0:.1f} rounds 88.76 to 1 decimal place.",
        explanation: "Positional indices {1} and {0} reorder arguments; :.1f rounds 88.76 to 88.8."
      },
      {
        question: "What does f\"{5:04d}\" produce?",
        answer: "'0005'",
        level: "basic",
        explanation: "04d pads integer 5 with leading zeros to width 4."
      },
      {
        question: "Predict the output:\nprint(repr(\"{:*^7}\".format(\"CS\")))",
        answer: "'**CS***'",
        level: "moderate",
        explanation: "Total width 7, 'CS' takes 2 chars, leaving 5 fill chars '*': Python places 2 on the left and 3 on the right."
      },
      {
        question: "How do you print literal curly braces {10} around variable x = 10 using an f-string?",
        answer: "f\"{{{x}}}\"",
        level: "moderate",
        explanation: "Doubled braces {{ and }} escape into single literal braces { and }, while inner {x} interpolates 10 -> '{10}'."
      },
      {
        question: "Spot the error: score = 91.5; print(f'Score is {.2f}')",
        answer: "Missing variable/expression before .2f inside {.2f}; should be {score:.2f}.",
        level: "basic",
        explanation: "Every f-string placeholder must evaluate an expression before the format colon ':'."
      },
      {
        question: "What is printed by: print(\"%s-%02d\" % (\"XI\", 4))?",
        answer: "XI-04",
        level: "moderate",
        explanation: "C-style % formats string 'XI' and zero-pads integer 4 to 2 digits -> '04'."
      }
    ],
    noteText: `TOPIC 10: STRING FORMATTING
===========================
1. str.format():
   "{0} scored {1:.2f}".format("Rohan", 91.567)  -> "Rohan scored 91.57"
2. f-Strings (Python 3.6+):
   f"{name:<10} : {pct:.2f}%"
3. Alignment & Fill Specs after ':':
   < Left align | > Right align | ^ Center align
   04d -> zero-pad integer to width 4
   .2f -> round float to 2 decimal places
4. Literal braces in f-string: double them {{ and }}`
  },

  // =========================================================================
  // TOPIC 11: Core CBSE String Algorithms
  // =========================================================================
  {
    topicIndex: 11,
    badge: "NCERT Programs",
    title: "String Algorithms: Character Analysis, Palindrome Checker & Word Frequency",
    subtitle:
      "Implement complete CBSE Lab/Board programs: multi-category character statistics, two-pointer palindrome checking, title-casing without .title(), and word frequency dictionaries.",
    analogyTitle: "Inspecting Text with Accumulators, Pointers & Tally Dictionaries",
    analogyBody:
      "Real CBSE 3-to-5 mark coding questions combine traversal + classification + building an accumulator or dictionary. For palindrome checks, either slice s[::-1] or walk two fingers inward from ends (left=0, right=len-1). For word counts, normalize case + .split() + accumulate counts in freq = {}!",
    rulesTable: {
      headers: ["Algorithm", "Core Strategy", "Key Edge Case", "Time Complexity"],
      rows: [
        ["Vowel / Consonant / Digit / Special Count", "for ch in s: check isalpha() BEFORE vowel/consonant!", "Non-alpha digits/spaces are NOT consonants!", "O(n)"],
        ["Two-Pointer Palindrome", "left=0, right=len(s)-1; compare lower()", "Normalize case & spaces if sentence", "O(n), O(1) extra space"],
        ["Slice Palindrome", "clean == clean[::-1]", "Simplest 1-line check", "O(n), O(n) copy"],
        ["Word Frequency Counter", "for w in s.lower().split(): d[w] = d.get(w,0)+1", "Punctuation stripping ('hello,' vs 'hello')", "O(n)"],
        ["Custom Case/Toggle Function", "Build result string via ch.isupper()/islower()", "Strings are immutable—append to new res", "O(n)"]
      ]
    },
    codeTitle: "Complete CBSE Practical Programs: Analyzer, Palindrome & Word Frequency",
    codeCaption: "Three ready-to-run CBSE Class 11 exam programs covering character tallying, palindromes, and word counting.",
    codeFilename: "topic11_algorithms.py",
    pythonCode: `# Program 1: Count Vowels, Consonants, Digits, Spaces & Special Symbols
def analyze_text(text):
    v = c = d = sp = sym = 0
    for ch in text:
        if ch.isalpha():
            if ch.lower() in "aeiou":
                v += 1
            else:
                c += 1
        elif ch.isdigit():
            d += 1
        elif ch.isspace():
            sp += 1
        else:
            sym += 1
    return v, c, d, sp, sym

# Program 2: Two-Pointer Case-Insensitive Palindrome Checker
def is_palindrome(word):
    s = word.lower()
    left, right = 0, len(s) - 1
    while left < right:
        if s[left] != s[right]:
            return False
        left += 1
        right -= 1
    return True

# Program 3: Word Frequency Counter (with punctuation strip)
def word_frequency(sentence):
    freq = {}
    for raw in sentence.lower().split():
        w = raw.strip(".,!?;:\\"'")
        if w:
            freq[w] = freq.get(w, 0) + 1
    return freq

sample = "Madam says: Python 3.11 is fast, Python is fun!"
print("Counts (V, C, D, Sp, Sym):", analyze_text(sample))
print("Is 'Madam' palindrome?:", is_palindrome("Madam"))
print("Word Frequencies:", word_frequency(sample))`,
    pitfalls: [
      "Counting consonants with 'else:' directly after 'if ch in vowels:' — BUG! That counts spaces, digits, and punctuation as consonants! Always check ch.isalpha() first.",
      "Checking palindrome on 'Madam' without converting to lowercase — 'M' != 'm' gives False unless normalized.",
      "Using freq[w] += 1 without checking 'if w in freq' or using freq.get(w, 0) + 1 — raises KeyError on first occurrence!"
    ],
    bestPractices: [
      "Always nest vowel/consonant checks INSIDE 'if ch.isalpha():' so digits and symbols never pollute consonant counts.",
      "Strip common punctuation raw.strip('.,!?;:') before tallying word frequencies.",
      "Practice tracing both two-pointer loops (while left < right) and slice comparisons (s == s[::-1]) for viva & board answers."
    ],
    questions: [
      {
        question: "Spot the logical bug in this vowel/consonant counter:\nfor ch in s:\n    if ch.lower() in 'aeiou': v += 1\n    else: c += 1",
        answer: "Digits, spaces, and punctuation marks fail the vowel check and get wrongly counted as consonants!",
        level: "basic",
        explanation: "Wrap inside 'if ch.isalpha():' so only alphabetic characters can increment v or c."
      },
      {
        question: "In the two-pointer palindrome loop 'while left < right:', how many comparisons happen for a 5-letter palindrome like 'RADAR'?",
        answer: "2 comparisons (indices 0 vs 4, and 1 vs 3; middle index 2 matches itself).",
        level: "basic",
        explanation: "With left<right, loop runs floor(5/2) = 2 times, making O(n) efficient and stopping early on first mismatch."
      },
      {
        question: "What does freq.get(w, 0) + 1 accomplish when building a word frequency dictionary?",
        answer: "Returns current count if word w exists, or defaults to 0 if absent, avoiding KeyError.",
        level: "moderate",
        explanation: "dict.get(key, default) is the cleanest Python idiom for frequency counting."
      },
      {
        question: "Predict the output:\ns = \"Code 12!\"\nx = \"\".join(ch for ch in s if ch.isalnum())\nprint(x)",
        answer: "Code12",
        level: "moderate",
        explanation: "Generator expression retains only alphanumeric characters ('C','o','d','e','1','2'), filtering out space and '!'."
      },
      {
        question: "Write Python logic (without .title()) to capitalize the first letter of every space-separated word in string s.",
        answer: "\" \".join(w.capitalize() for w in s.split())",
        level: "moderate",
        explanation: "Split into words, apply capitalize() to each word, and join back with single spaces."
      },
      {
        question: "Why might a viva examiner ask you to check a palindrome using a loop instead of s[::-1]?",
        answer: "The two-pointer loop uses O(1) extra memory without creating a reversed copy, and exits immediately on the first mismatch.",
        level: "advanced",
        explanation: "s[::-1] allocates a full reversed copy of length n, whereas left/right index pointers inspect characters in place."
      }
    ],
    noteText: `TOPIC 11: CORE CBSE STRING ALGORITHMS
======================================
1. Character Counter Rule:
   if ch.isalpha():
       if ch.lower() in 'aeiou': vowels += 1
       else: consonants += 1
   elif ch.isdigit(): digits += 1
   elif ch.isspace(): spaces += 1
   else: special += 1

2. Palindrome Check:
   - Slice method : s.lower() == s.lower()[::-1]
   - Two-pointer  : left=0, right=len(s)-1; while left < right: compare s[left] vs s[right]

3. Word Frequency:
   freq = {}
   for w in s.lower().split():
       freq[w] = freq.get(w, 0) + 1`
  }
];
