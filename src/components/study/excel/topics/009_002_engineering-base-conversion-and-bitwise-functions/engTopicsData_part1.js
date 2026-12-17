// Data for Topics 0..8 of Excel Module 009_002: Engineering, Base Conversion & Bitwise Functions

export const ENG_TOPICS_PART_1 = [
  // 0
  {
    topicIndex: 0,
    badge: "Unit Conversion",
    title: "CONVERT Function — Unit Conversion",
    subtitle:
      "Convert numeric measurements accurately across Temperature, Distance, Weight/Mass, Energy, Power, Time, Speed, Pressure, and Digital Information units using strict case-sensitive Excel unit strings.",
    analogyTitle: "Dimensional Bridges Requiring Exact Case-Sensitive Labels",
    analogyBody:
      "CONVERT(number, from_unit, to_unit) translates any measurement between compatible physical dimensions (e.g., Celsius to Fahrenheit, miles to kilometers, pounds-mass 'lbm' to 'kg', or Gibibytes 'Gibyte' to Mebibytes 'Mibyte'). Crucially, unit text is CASE-SENSITIVE ('C' works, 'c' crashes with #N/A!) and both units MUST share the exact same physical group.",
    signature: "=CONVERT(number, from_unit, to_unit)",
    syntaxTable: {
      headers: ["Category", "Common Exact Unit Codes", "Conversion Example", "Common Error Trap"],
      rows: [
        ["Temperature", "\"C\", \"F\", \"K\", \"Rank\", \"Reau\"", "=CONVERT(37,\"C\",\"F\") -> 98.6", "Lowercase \"c\" -> #N/A!"],
        ["Distance", "\"m\", \"km\", \"mi\", \"ft\", \"in\", \"Nmi\"", "=CONVERT(100,\"mi\",\"km\") -> 160.9344", "KM uppercase fails -> #N/A"],
        ["Mass / Weight", "\"kg\", \"g\", \"lbm\", \"ozm\", \"ton\"", "=CONVERT(150,\"lbm\",\"kg\") -> 68.0389", "\"lb\" is invalid; must write \"lbm\"!"],
        ["Energy / Power", "\"J\", \"kWh\", \"cal\", \"BTU\", \"HP\", \"W\"", "=CONVERT(5,\"kWh\",\"J\") -> 18000000", "Mixing Energy (kWh) & Power (W) -> #N/A"],
        ["Information", "\"bit\", \"byte\", \"Gibyte\", \"Mibyte\"", "=CONVERT(4,\"Gibyte\",\"Mibyte\") -> 4096", "\"Gi\" uses 1024; SI \"G\" uses 1000"]
      ]
    },
    examples: [
      { label: "Body Temperature Check", formula: "=CONVERT(37, \"C\", \"F\")", result: "98.6", note: "Both codes uppercase 'C' and 'F'." },
      { label: "Fleet Mileage Standardization", formula: "=CONVERT(100, \"mi\", \"km\")", result: "160.9344", note: "Matches statute miles to kilometers cleanly." },
      { label: "Cloud Storage Binary Prefix", formula: "=CONVERT(4, \"Gibyte\", \"Mibyte\")", result: "4096", note: "Uses binary IEC multiple 1024 (2^10)." },
      { label: "SI Metric Prefix Combining", formula: "=CONVERT(2.5, \"kJ\", \"J\")", result: "2500", note: "Metric prefixes like 'k', 'm', 'M' prepend directly to base units." }
    ],
    pitfalls: [
      "Using lowercase 'c' or uppercase 'KM'—all CONVERT unit codes are strictly CASE-SENSITIVE and raise #N/A on wrong case!",
      "Writing 'lb' for pounds—Excel requires 'lbm' (pound mass)!",
      "Trying cross-category conversions like kilograms ('kg') to liters ('l') directly—density isn't built-in and throws #N/A."
    ],
    bestPractices: [
      "Always store unit strings in validated helper dropdowns so users never type invalid unit aliases.",
      "Distinguish IEC binary prefixes ('Ki', 'Mi', 'Gi' = 1024x) from SI decimal prefixes ('k', 'M', 'G' = 1000x) in IT sizing sheets."
    ],
    sheetName: "1_CONVERT_Units",
    questions: [
      {
        question: "Why does =CONVERT(100, \"c\", \"f\") return #N/A while =CONVERT(100, \"C\", \"F\") returns 212?",
        shortAnswer: "CONVERT unit codes are strictly case-sensitive; lowercase \"c\" is not recognized as Celsius.",
        explanation: "Use exact uppercase 'C', 'F', and 'K' for standard temperature scales.",
        level: "basic"
      },
      {
        question: "Which unit string correctly represents Pound Mass inside CONVERT()?",
        shortAnswer: "\"lbm\" (NOT \"lb\" or \"lbs\").",
        explanation: "Writing \"lb\" raises #N/A.",
        level: "basic"
      },
      {
        question: "Predict the result difference: =CONVERT(1, \"Gbyte\", \"Mbyte\") vs =CONVERT(1, \"Gibyte\", \"Mibyte\").",
        shortAnswer: "1000 vs 1024.",
        explanation: "G/M use base-10 SI multipliers (1000), while Gi/Mi use base-2 binary IEC multipliers (1024).",
        level: "moderate"
      },
      {
        question: "What error occurs when mixing incompatible groups like =CONVERT(5, \"kg\", \"l\")?",
        shortAnswer: "#N/A (Incompatible unit dimension groups).",
        explanation: "Mass cannot convert directly to volume without multiplying by material density manually.",
        level: "basic"
      }
    ],
    noteText: "TOPIC 0: CONVERT FUNCTION\n=CONVERT(number, from_unit, to_unit) -> Strict case-sensitive codes ('C'/'F', 'lbm'/'kg', 'mi'/'km', 'Gibyte'/'Mibyte'). Incompatible dimensions return #N/A."
  },

  // 1
  {
    topicIndex: 1,
    badge: "Base-to-Decimal",
    title: "DECIMAL Function — Base-to-Decimal Conversion",
    subtitle:
      "Convert any base-2 through base-36 text representation (Binary, Octal, Hexadecimal, or Base-36 alphanumeric IDs) into standard base-10 integers cleanly up to 53-bit precision.",
    analogyTitle: "Universal Positional Weight Decoder",
    analogyBody:
      "Think of DECIMAL(text, radix) as a universal decoder for positional number systems: it multiplies every symbol from left to right (0–9, then A=10 ... Z=35) by powers of the radix. Unlike legacy BIN2DEC/HEX2DEC (which cap at 10-bit/40-bit bounds), DECIMAL handles EVERY base from 2 to 36 seamlessly in one clean function!",
    signature: "=DECIMAL(text, radix)",
    syntaxTable: {
      headers: ["Parameter / Case", "Domain / Rule", "Example", "Result / Error"],
      rows: [
        ["text (Arg 1)", "String up to 255 chars; digits 0-9, A-Z", "=DECIMAL(\"FF\", 16)", "255 (case-insensitive)"],
        ["radix (Arg 2)", "Integer in range 2 to 36", "=DECIMAL(\"1Z\", 36)", "71 (1*36 + 35)"],
        ["Invalid digit for radix", "Digit >= radix raises error", "=DECIMAL(\"19\", 8)", "#NUM! ('9' invalid in Octal!)"],
        ["Overflow > 2^53", "Exceeds double-precision safe int", "> 9,007,199,254,740,991", "Precision rounding / #NUM!"]
      ]
    },
    examples: [
      { label: "Hexadecimal Decode", formula: "=DECIMAL(\"FF\", 16)", result: "255", note: "Both 'ff' and 'FF' evaluate identically." },
      { label: "Binary Decode (Exceeds BIN2DEC!)", formula: "=DECIMAL(\"111111111111\", 2)", result: "4095", note: "12-bit binary works cleanly (BIN2DEC fails above 10 bits!)." },
      { label: "Base-36 Compact ID Decode", formula: "=DECIMAL(\"1Z\", 36)", result: "71", note: "A=10 ... Z=35 allows compact alphanumeric encoding." },
      { label: "Leading Space Handling", formula: "=DECIMAL(\"  101\", 2)", result: "5", note: "Leading whitespace is trimmed gracefully by Excel." }
    ],
    pitfalls: [
      "Passing a digit equal to or larger than radix, such as '8' in base 8 or 'G' in base 16—always raises #NUM!.",
      "Passing radix outside [2, 36] (like base 1 or base 40)—raises #NUM!.",
      "Assuming numeric binary cell 101 fails—it converts cleanly as text, BUT avoid Excel stripping leading zeros on hex strings!"
    ],
    bestPractices: [
      "Prefer DECIMAL(text, radix) over legacy BIN2DEC / OCT2DEC / HEX2DEC for uniform, unsigned, higher-bit handling.",
      "Wrap user-entered codes in IFERROR(DECIMAL(TRIM(A2), 16), \"Bad Code\") for safe validation."
    ],
    sheetName: "2_Base_Numeral_Systems",
    questions: [
      {
        question: "What does =DECIMAL(\"1A\", 16) return?",
        shortAnswer: "26 (1 * 16 + 10 = 26).",
        explanation: "Hex letter A stands for 10.",
        level: "basic"
      },
      {
        question: "Why does =DECIMAL(\"18\", 8) raise #NUM!?",
        shortAnswer: "Base 8 (Octal) only supports digits 0 through 7; digit '8' is invalid in radix 8.",
        explanation: "Every character digit must be strictly less than radix.",
        level: "basic"
      },
      {
        question: "Why is DECIMAL(\"10101010101\", 2) better than BIN2DEC(\"10101010101\")?",
        shortAnswer: "Legacy BIN2DEC caps at 10 bits (raises #NUM! on 11 bits), whereas DECIMAL handles binary strings up to 53-bit integer precision.",
        explanation: "Introduced in Excel 2013 for modern multi-radix support.",
        level: "moderate"
      },
      {
        question: "What is the maximum valid radix supported by DECIMAL()?",
        shortAnswer: "Base 36 (digits 0–9 plus letters A–Z representing 10–35).",
        explanation: "26 alphabet letters + 10 digits = 36 symbols.",
        level: "basic"
      }
    ],
    noteText: "TOPIC 1: DECIMAL FUNCTION\n=DECIMAL(text, radix) converts base 2..36 strings into base-10 integers cleanly up to 2^53. Invalid digits for radix raise #NUM!."
  },

  // 2
  {
    topicIndex: 2,
    badge: "Decimal-to-Base",
    title: "BASE Function — Decimal-to-Base Conversion",
    subtitle:
      "Convert non-negative decimal integers into Binary (base 2), Octal (base 8), Hexadecimal (base 16), or Base-36 TEXT strings with optional fixed-width zero padding (min_length).",
    analogyTitle: "Formatting Integers Into Fixed-Width Byte & Hex Strings",
    analogyBody:
      "BASE(number, radix, [min_length]) is the exact inverse of DECIMAL(): give it integer 255 and radix 2 with min_length = 8, and it outputs fixed-width string \"11111111\"! Watch carefully: BASE() ALWAYS returns a TEXT string (not a number), strips fractions before converting, and pads leading zeros ONLY up to min_length (without ever truncating longer outputs!).",
    signature: "=BASE(number, radix, [min_length])",
    syntaxTable: {
      headers: ["Parameter / Rule", "Valid Range", "Example", "Returned Text"],
      rows: [
        ["number", "Non-negative integer (0 to 2^53 - 1)", "=BASE(255, 2)", "\"11111111\" (TEXT)"],
        ["radix", "Integer 2 to 36", "=BASE(255, 16)", "\"FF\" (TEXT)"],
        ["[min_length] (Optional)", "Integer 0 to 255 (pads leading 0s)", "=BASE(7, 2, 8)", "\"00000111\" (8 bits)"],
        ["Negative number (< 0)", "Unsupported -> #NUM!", "=BASE(-5, 2)", "#NUM!"]
      ]
    },
    examples: [
      { label: "Byte-Padded Binary Output", formula: "=BASE(13, 2, 8)", result: "\"00001101\"", note: "min_length=8 aligns bits cleanly for BIT* displays!" },
      { label: "4-Digit Hex Code Padding", formula: "=BASE(255, 16, 4)", result: "\"00FF\"", note: "Pads 2 leading zeros cleanly." },
      { label: "No Truncation When Longer", formula: "=BASE(255, 2, 4)", result: "\"11111111\"", note: "min_length only pads shorter strings; never crops!" },
      { label: "Fractional Truncation", formula: "=BASE(10.9, 2)", result: "\"1010\"", note: "Decimals are truncated to integer 10 before conversion." }
    ],
    pitfalls: [
      "Trying to feed a negative integer into BASE(-1, 2)—raises #NUM! (use DEC2BIN if 10-bit signed two's complement is desired).",
      "Performing arithmetic directly on BASE output assuming =BASE(5,10)+1 works cleanly without recognizing it returns TEXT!",
      "Expecting min_length = 4 to crop a 10-character binary string—it only pads left zeros if length < 4."
    ],
    bestPractices: [
      "Always pass min_length = 8 or min_length = 4 when rendering 8-bit sensor bytes or hex color nibbles.",
      "Chain BASE() directly around BITAND/BITOR/BITLSHIFT formulas (=BASE(BITAND(13,11), 2, 8)) to inspect bit patterns visually."
    ],
    sheetName: "2_Base_Numeral_Systems",
    questions: [
      {
        question: "What does =BASE(10, 2, 8) return, and is its Excel type Number or Text?",
        shortAnswer: "Returns TEXT string \"00001010\".",
        explanation: "BASE always outputs text so leading zeros and hex letters A-Z are preserved.",
        level: "basic"
      },
      {
        question: "Does =BASE(255, 2, 4) truncate the output to 4 characters?",
        shortAnswer: "No! It returns full \"11111111\" because min_length is only a minimum zero-padding floor.",
        explanation: "Excel never silently drops significant high bits.",
        level: "moderate"
      },
      {
        question: "What happens on executing =BASE(-10, 16)?",
        shortAnswer: "Raises #NUM! because BASE requires number >= 0.",
        explanation: "Supports non-negative range 0 to 2^53 - 1.",
        level: "basic"
      },
      {
        question: "What happens if number is 15.89 inside =BASE(15.89, 16)?",
        shortAnswer: "Excel truncates 15.89 to 15 and returns \"F\".",
        explanation: "Fractional digits are discarded rather than rounded.",
        level: "moderate"
      }
    ],
    noteText: "TOPIC 2: BASE FUNCTION\n=BASE(number, radix, [min_length]) -> Converts non-negative integer to base 2..36 TEXT string with optional left zero padding (never truncates!)."
  },

  // 3
  {
    topicIndex: 3,
    badge: "Roman Numerals",
    title: "ROMAN Function — Arabic-to-Roman Numeral Conversion",
    subtitle:
      "Convert integers (0 to 3999) into classical or concise Roman numeral strings using optional conciseness form parameter (0..4).",
    analogyTitle: "Classical Stone Carving vs Concise Modern Shorthand",
    analogyBody:
      "ROMAN(number, [form]) converts decimal numbers up to 3999 into classic Roman text (e.g., 1994 -> \"MCMXCIV\"). Setting optional form (0 to 4, or TRUE/FALSE) makes output progressively shorter by allowing larger subtractive pairs (so ROMAN(499, 0) outputs classic \"CDXCIX\", while ROMAN(499, 4) outputs simplified \"ID\"). Note: 0 outputs empty string \"\"!",
    signature: "=ROMAN(number, [form])",
    syntaxTable: {
      headers: ["Parameter / Value", "Rule / Meaning", "Example", "Result"],
      rows: [
        ["number (0..3999)", "< 0 or > 3999 raises #VALUE!; 0 -> \"\"", "=ROMAN(2026, 0)", "\"MMXXVI\""],
        ["form = 0 (or TRUE / omitted)", "Classic standard Roman notation", "=ROMAN(499, 0)", "\"CDXCIX\""],
        ["form = 1, 2, 3", "Progressively more concise subtractive rules", "=ROMAN(499, 1)", "\"LDVLIV\""],
        ["form = 4 (or FALSE)", "Most concise simplified representation", "=ROMAN(499, 4)", "\"ID\""]
      ]
    },
    examples: [
      { label: "Standard Chapter Numbering", formula: "=ROMAN(14)", result: "\"XIV\"", note: "Default form = 0 classic output." },
      { label: "Year Notation", formula: "=ROMAN(1994, 0)", result: "\"MCMXCIV\"", note: "Traditional subtractive form." },
      { label: "Shortest Concise Form 4", formula: "=ROMAN(499, 4)", result: "\"ID\"", note: "Allowed in simplified Excel form=4 (500 - 1)." },
      { label: "Zero Edge Case", formula: "=ROMAN(0)", result: "\"\" (empty text)", note: "Romans had no zero symbol!" }
    ],
    pitfalls: [
      "Passing 4000 or -1 to ROMAN()—classic Roman numerals cap at 3999, throwing #VALUE! outside [0, 3999].",
      "Forgetting form=4 produces non-traditional shorthand like \"ID\" or \"MIM\" that audiences may expect as \"CDXCIX\" or \"MCMXCIX\"."
    ],
    bestPractices: [
      "Keep default form = 0 for legal clauses, document outlines, and copyright years.",
      "Wrap large index generators with IF(n>3999, n, ROMAN(n)) to prevent #VALUE! failures."
    ],
    sheetName: "2_Base_Numeral_Systems",
    questions: [
      {
        question: "What is the valid upper limit of number in Excel's ROMAN() function?",
        shortAnswer: "3999 (4000 or higher returns #VALUE!).",
        explanation: "Valid integer domain is 0 through 3999.",
        level: "basic"
      },
      {
        question: "What does =ROMAN(0) return?",
        shortAnswer: "An empty text string \"\" (there is no Roman numeral for zero).",
        explanation: "Truncates non-integers downward toward zero first.",
        level: "moderate"
      },
      {
        question: "Compare =ROMAN(499, 0) vs =ROMAN(499, 4).",
        shortAnswer: "Form 0 outputs classic \"CDXCIX\"; Form 4 outputs simplified shortest \"ID\".",
        explanation: "Higher form values relax classical positional restrictions.",
        level: "moderate"
      },
      {
        question: "What error occurs for =ROMAN(-5)?",
        shortAnswer: "#VALUE!",
        explanation: "Negative numerals are unsupported in ROMAN() (though ARABIC() can decode negative prefix text like \"-IV\").",
        level: "basic"
      }
    ],
    noteText: "TOPIC 3: ROMAN FUNCTION\n=ROMAN(number, [form]) converts 0..3999 into Roman text (0 -> \"\"). form=0 is classic; form=4 is shortest concise; >3999 throws #VALUE!."
  },

  // 4
  {
    topicIndex: 4,
    badge: "Roman-to-Arabic",
    title: "ARABIC Function — Roman-to-Arabic Conversion",
    subtitle:
      "Parse standard, lowercase, whitespace-padded, simplified (\"ID\"), or negative (\"-IV\") Roman numeral strings cleanly back into native Excel integers.",
    analogyTitle: "Additive & Subtractive Roman Parser With Minus Support",
    analogyBody:
      "ARABIC(text) reads Roman numeral text left-to-right and outputs a usable integer: when a smaller numeral precedes a larger one (like IV or CM), it subtracts; otherwise it adds! Remarkably flexible, ARABIC ignores upper/lowercase casing (\"mcmxciv\"), trims outer spaces, accepts ROMAN(..., 4) concise forms, and returns negative numbers for leading hyphens (\"-XII\" -> -12)!",
    signature: "=ARABIC(text)",
    syntaxTable: {
      headers: ["Input Text Case", "Behavior", "Formula Example", "Output"],
      rows: [
        ["Standard Uppercase", "Evaluates classic numerals", "=ARABIC(\"MCMXCIV\")", "1994"],
        ["Lowercase / Whitespace", "Case-insensitive & space-trimmed", "=ARABIC(\" xiv \")", "14"],
        ["Concise / Simplified", "Decodes form=4 shorthands cleanly", "=ARABIC(\"ID\")", "499"],
        ["Negative & Empty Text", "\"\" -> 0; leading '-' -> negative", "=ARABIC(\"-XII\")", "-12"]
      ]
    },
    examples: [
      { label: "Standard Conversion", formula: "=ARABIC(\"MMXXVI\")", result: "2026", note: "Numeric integer ready for arithmetic." },
      { label: "Lowercase Audit Input", formula: "=ARABIC(\"mcmxciv\")", result: "1994", note: "Completely case-insensitive." },
      { label: "Negative Roman Support", formula: "=ARABIC(\"-IX\")", result: "-9", note: "Single leading hyphen flips output sign." },
      { label: "Sorting Roman Clause Chapters", formula: "=ARABIC(A2)", result: "Sortable int", note: "Fixes alphabetical sorting bug where 'IX' sorted after 'IV'!" }
    ],
    pitfalls: [
      "Expecting \"ABC\" or invalid numerals to return 0—non-Roman characters raise #VALUE!!",
      "Putting multiple hyphens (\"--IV\")—only a single leading minus sign is valid (#VALUE!)."
    ],
    bestPractices: [
      "Use =ARABIC() in a helper column whenever sorting legal/chapter outlines numbered in Roman numerals so Chapter IX precedes Chapter X properly."
    ],
    sheetName: "2_Base_Numeral_Systems",
    questions: [
      {
        question: "What does =ARABIC(\"mcmxciv\") evaluate to?",
        shortAnswer: "1994 (case-insensitive).",
        explanation: "ARABIC handles lowercase, uppercase, and mixed-case Roman strings identically.",
        level: "basic"
      },
      {
        question: "What happens if =ARABIC(\"\") receives an empty string?",
        shortAnswer: "Returns 0.",
        explanation: "Matches =ROMAN(0) -> \"\" roundtrip symmetry.",
        level: "basic"
      },
      {
        question: "What does =ARABIC(\"-LV\") output?",
        shortAnswer: "-55.",
        explanation: "A single leading negative sign negates the evaluated integer.",
        level: "moderate"
      },
      {
        question: "How do you sort a column containing Roman chapters (I, II, IV, IX, X) in true numeric order?",
        shortAnswer: "Compute =ARABIC(cell) in a numeric sort key column (or =SORTBY(rng, ARABIC(rng)) in Excel 365!).",
        explanation: "Prevents wrong alphabetical sorting ('IX' vs 'IV').",
        level: "moderate"
      }
    ],
    noteText: "TOPIC 4: ARABIC FUNCTION\n=ARABIC(text) converts Roman strings (including lowercase, concise 'ID', empty '' -> 0, and leading '-' negatives) back into integers."
  },

  // 5
  {
    topicIndex: 5,
    badge: "Bitwise Masking",
    title: "BITAND Function — Bitwise AND",
    subtitle:
      "Compare two non-negative integers bit-by-bit (each bit becomes 1 ONLY if BOTH input bits are 1) to test permission bitmasks, extract subnet flags, and filter hardware status bytes.",
    analogyTitle: "Strict Security Gate Requiring Both Keys Turned Simultaneously",
    analogyBody:
      "BITAND(number1, number2) lines up both integers in binary and drops a 1 at bit position k ONLY when both number1 AND number2 have a 1 at position k. This makes BITAND the foundational tool for **testing bit flags**: checking =BITAND(UserFlags, 4) = 4 tells you instantly whether permission bit 4 is switched ON inside an integer permission code!",
    signature: "=BITAND(number1, number2)",
    syntaxTable: {
      headers: ["Decimal Inputs", "Binary Alignment", "Binary Result", "Decimal Result"],
      rows: [
        ["BITAND(13, 11)", "1101 AND 1011", "1001", "9  (8 + 1)"],
        ["BITAND(13, 4)", "1101 AND 0100 (Test bit 4!)", "0100", "4  (Bit 4 is ON!)"],
        ["BITAND(13, 2)", "1101 AND 0010 (Test bit 2!)", "0000", "0  (Bit 2 is OFF!)"],
        ["BITAND(255, 15)", "11111111 AND 00001111", "00001111", "15 (Low nibble mask)"]
      ]
    },
    examples: [
      { label: "Check If Permission Bit 4 Is Active", formula: "=IF(BITAND(D3, 4) = 4, \"YES\", \"NO\")", result: "\"YES\" (for D3=13)", note: "Power-of-2 mask cleanly isolates single flag bits." },
      { label: "Parity Check (Even vs Odd)", formula: "=BITAND(13, 1)", result: "1 (Odd)", note: "Masking with 1 extracts the least-significant bit!" },
      { label: "Two-Integer Bit Intersection", formula: "=BITAND(13, 11)", result: "9", note: "Positions 3 (value 8) and 0 (value 1) are both 1 -> 8+1=9." },
      { label: "Subnet Low-Byte Mask", formula: "=BITAND(255, 15)", result: "15", note: "Extracts lowest 4 bits cleanly." }
    ],
    pitfalls: [
      "Testing =BITAND(Flags, 4) = 1 instead of = 4! BITAND returns 4 (not 1) when bit value 4 matches—check = 4 or > 0!",
      "Passing negative integers or values >= 2^48 (281,474,976,710,656)—raises #NUM!."
    ],
    bestPractices: [
      "Define flag constants using powers of 2 (1, 2, 4, 8, 16...) cleanly and test flags with =BITAND(val, mask) = mask.",
      "Wrap in BASE(BITAND(...), 2, 8) while teaching or verifying bitmasks visually."
    ],
    sheetName: "3_Bitwise_Flags_Shifts",
    questions: [
      {
        question: "Trace =BITAND(13, 11) step-by-step in binary.",
        shortAnswer: "9 (Binary: 1101 AND 1011 = 1001).",
        explanation: "Bit positions 8 (2^3) and 1 (2^0) are 1 in both numbers -> 8 + 1 = 9.",
        level: "basic"
      },
      {
        question: "Spot the bug: Why does =IF(BITAND(13, 4)=1, \"Allowed\", \"Denied\") output \"Denied\" wrongly?",
        shortAnswer: "BITAND(13, 4) returns 4 (the weight of the matched bit), NOT boolean 1!",
        explanation: "Compare against the mask itself (= 4) or test > 0.",
        level: "moderate"
      },
      {
        question: "What does =BITAND(x, 1) reveal about any non-negative integer x?",
        shortAnswer: "Returns 1 if x is odd, and 0 if x is even.",
        explanation: "Bit 0 decides integer parity.",
        level: "basic"
      },
      {
        question: "What is the valid upper bound for BITAND arguments in Excel?",
        shortAnswer: "2^48 - 1 (281,474,976,710,655); anything larger or negative throws #NUM!.",
        explanation: "All Excel 2013+ BIT* functions operate on 48-bit unsigned integers.",
        level: "moderate"
      }
    ],
    noteText: "TOPIC 5: BITAND FUNCTION\n=BITAND(n1, n2) outputs 1 bit only where BOTH inputs have 1. Test flag mask M via BITAND(val, M) = M. Valid integer domain: 0 to 2^48 - 1."
  },

  // 6
  {
    topicIndex: 6,
    badge: "Bitwise Flag Union",
    title: "BITOR Function — Bitwise OR",
    subtitle:
      "Combine multiple feature flags, hardware registers, or user permissions into one compact integer where a bit is 1 if EITHER input bit is 1.",
    analogyTitle: "Turning Switches ON Whenever Either Control Wants It Active",
    analogyBody:
      "Where BITAND extracts/tests flags, BITOR(number1, number2) **sets or combines flags**! Compare 5 (0101) OR 3 (0011) -> 7 (0111): any bit position that is 1 in EITHER input remains 1 (1+1 stays 1, NEVER carries to 2 like normal addition!). This idempotency (BITOR(Flags, 4) when bit 4 is already set stays unchanged!) makes BITOR safe for additive permission building.",
    signature: "=BITOR(number1, number2)",
    syntaxTable: {
      headers: ["Expression", "Binary Alignment", "Binary Result", "Decimal Result"],
      rows: [
        ["BITOR(5, 3)", "0101 OR 0011", "0111", "7  (Notice 5+3=8, yet BITOR=7!)"],
        ["BITOR(8, 2)", "1000 OR 0010", "1010", "10 (Disjoint flags add cleanly)"],
        ["BITOR(12, 4)", "1100 OR 0100", "1100", "12 (Idempotent: flag 4 already ON!)"]
      ]
    },
    examples: [
      { label: "Combining Overlapping Permissions", formula: "=BITOR(5, 3)", result: "7", note: "Bit 0 was ON in both; remains 1 without overflow/carry." },
      { label: "Safely Enabling Read+Write Bits", formula: "=BITOR(A2, 6)", result: "Sets bits 2 & 4", note: "Re-running BITOR never corrupts flags that are already ON." },
      { label: "Combining 3 Flags via Nested BITOR", formula: "=BITOR(1, BITOR(4, 8))", result: "13", note: "Packs WiFi(1), Overheat(4), LowBatt(8) cleanly into 1 byte." }
    ],
    pitfalls: [
      "Using plain + addition (Flags + 4) to turn ON a flag—BUG! If bit 4 was ALREADY active, + 4 corrupts neighboring bit 8!",
      "Forgetting that BITOR accepts strictly TWO arguments (BITOR(a, b, c) throws error—nest BITOR(a, BITOR(b, c)))."
    ],
    bestPractices: [
      "Always use BITOR (never arithmetic +) to set bit flags safely when existing bits might already be enabled."
    ],
    sheetName: "3_Bitwise_Flags_Shifts",
    questions: [
      {
        question: "Trace =BITOR(5, 3) and explain why it equals 7 instead of 8.",
        shortAnswer: "7 (Binary: 0101 OR 0011 = 0111). Bit 0 is 1 in both inputs and evaluates to 1 without carry.",
        explanation: "Bitwise OR sets each bit independently.",
        level: "basic"
      },
      {
        question: "Why is =BITOR(flags, 4) safer than =flags + 4 when turning ON permission bit 4?",
        shortAnswer: "If bit 4 is already active in flags, BITOR(flags, 4) keeps bit 4 intact, whereas + 4 carries into bit 8 and corrupts permissions!",
        explanation: "Bitwise OR is idempotent.",
        level: "moderate"
      },
      {
        question: "How many arguments does BITOR() accept in one call?",
        shortAnswer: "Strictly 2 arguments (number1, number2). Nest calls for 3+ masks.",
        explanation: "Applies uniformly to BITAND, BITOR, and BITXOR.",
        level: "basic"
      },
      {
        question: "What does =BITOR(13, 0) return?",
        shortAnswer: "13 (0 acts as the bitwise OR identity).",
        explanation: "ORing with zero leaves all bits unchanged.",
        level: "basic"
      }
    ],
    noteText: "TOPIC 6: BITOR FUNCTION\n=BITOR(n1, n2) outputs 1 where EITHER input bit is 1. Safe & idempotent for enabling flags (never use '+' on already-set flags!)."
  },

  // 7
  {
    topicIndex: 7,
    badge: "Bitwise Toggle & Diff",
    title: "BITXOR Function — Bitwise XOR",
    subtitle:
      "Compare bits exclusively (1 ONLY when input bits DIFFER: 1 vs 0 or 0 vs 1) to toggle flags ON/OFF, spot changed status bits, and compute reversible checksums/masks.",
    analogyTitle: "Two-Way Hallway Light Switches (Flipping State Only When Different)",
    analogyBody:
      "BITXOR(number1, number2) returns 1 strictly when one input has 1 and the other has 0 (matching 0^0 = 0 and 1^1 = 0)! Because flipping twice brings back the original bit (BITXOR(BITXOR(x, key), key) == x), BITXOR is perfect for **toggling flags**, **detecting which sensor bits flipped** between two snapshots, and **clearing a specific bit** (BITXOR when known ON, or BITAND(flags, mask_inv) generally)!",
    signature: "=BITXOR(number1, number2)",
    syntaxTable: {
      headers: ["Input Pair", "Binary Alignment", "Binary Output", "Use Case Meaning"],
      rows: [
        ["BITXOR(13, 9)", "1101 XOR 1001", "0100 (4)", "Detects bit 4 flipped between states 13 and 9!"],
        ["BITXOR(13, 4)", "1101 XOR 0100", "1001 (9)", "Toggles bit 4 OFF cleanly"],
        ["BITXOR(9, 4)", "1001 XOR 0100", "1101 (13)", "Toggles bit 4 right back ON!"],
        ["BITXOR(x, x)", "Any x XOR same x", "0", "Self-cancellation / parity difference = 0"]
      ]
    },
    examples: [
      { label: "Toggle Flag Bit 4", formula: "=BITXOR(13, 4)", result: "9", note: "Flips bit 4 from 1->0 (and 0->1 if re-applied!)." },
      { label: "Detect Changed Sensor Bits", formula: "=BASE(BITXOR(13, 9), 2, 8)", result: "\"00000100\"", note: "1s pinpoint EVERY bit differing between Old and New status bytes." },
      { label: "Reversible Mask Symmetry", formula: "=BITXOR(BITXOR(42, 99), 99)", result: "42", note: "Applying the same XOR key twice cancels out cleanly!" }
    ],
    pitfalls: [
      "Using BITXOR(flags, 4) to strictly TURN OFF bit 4 without checking if it's already ON—if bit 4 was OFF, XOR accidentally turns it ON! (To force OFF, subtract after BITAND: =flags - BITAND(flags, 4)).",
      "Confusing Excel's bitwise BITXOR() (operates per bit) with logical XOR() (operates across Boolean arguments)."
    ],
    bestPractices: [
      "Use =BITXOR(prev_byte, curr_byte) cleanly to audit bit-level telemetry transitions.",
      "Use =val - BITAND(val, mask) whenever you want to guarantee clearing a bit OFF regardless of prior state."
    ],
    sheetName: "3_Bitwise_Flags_Shifts",
    questions: [
      {
        question: "Trace =BITXOR(13, 9) in binary.",
        shortAnswer: "4 (Binary: 1101 XOR 1001 = 0100).",
        explanation: "Only the 4s column (bit position 2) differs between 13 and 9.",
        level: "basic"
      },
      {
        question: "What does =BITXOR(N, N) ALWAYS evaluate to for any valid integer N?",
        shortAnswer: "0 (zero), because no bit position differs from itself.",
        explanation: "Same inputs match 0^0=0 and 1^1=0 everywhere.",
        level: "basic"
      },
      {
        question: "Contrast Excel's logical XOR() vs engineering BITXOR().",
        shortAnswer: "XOR(TRUE, FALSE) tests logical conditions and outputs TRUE/FALSE; BITXOR(13, 9) compares individual bits and outputs a 48-bit integer.",
        explanation: "Completely distinct function families.",
        level: "moderate"
      },
      {
        question: "Why is =flags - BITAND(flags, 4) safer than =BITXOR(flags, 4) when resetting flag 4 to 0?",
        shortAnswer: "If flag 4 was already 0, BITXOR accidentally flips it ON (1), whereas flags - BITAND(flags, 4) always clears bit 4 to 0 idempotently.",
        explanation: "Simulates bitwise AND-NOT cleanly since Excel lacks a native BITNOT() function.",
        level: "advanced"
      }
    ],
    noteText: "TOPIC 7: BITXOR FUNCTION\n=BITXOR(n1, n2) outputs 1 ONLY where input bits DIFFER. Great for toggling states and diffing bytes. Clear bit safely via val - BITAND(val, mask)."
  },

  // 8
  {
    topicIndex: 8,
    badge: "Left Bit-Shift",
    title: "BITLSHIFT Function — Bitwise Left Shift",
    subtitle:
      "Shift bits leftward by shift_amount positions (number * 2^shift_amount), pack multi-field bit records (byte concatenation), and trace negative-shift right-shift symmetry & 48-bit overflow.",
    analogyTitle: "Sliding Bits Leftward (Multiplying by Powers of Two)",
    analogyBody:
      "Every 1-step shift to the LEFT in binary (BITLSHIFT(6, 1) -> 12) appends a trailing zero (0110 -> 1100), multiplying the number by 2! Shifting left by k multiplies by 2^k. Watch Excel's negative shift rule: passing a NEGATIVE shift_amount cleanly performs a RIGHT shift instead (BITLSHIFT(24, -2) == 6)! Exceeding 2^48 - 1 raises #NUM!.",
    signature: "=BITLSHIFT(number, shift_amount)",
    syntaxTable: {
      headers: ["Expression", "Bit Movement", "Equivalent Math", "Output / Error"],
      rows: [
        ["=BITLSHIFT(6, 2)", "00000110 << 2 -> 00011000", "6 * 2^2 = 6 * 4", "24"],
        ["=BITLSHIFT(24, -2)", "Negative shift moves RIGHT >> 2!", "INT(24 / 2^2)", "6"],
        ["=BITLSHIFT(1, 47)", "Highest safe single-bit power", "2^47", "140,737,488,355,328"],
        ["=BITLSHIFT(1, 48)", "Crosses 48-bit unsigned limit!", "2^48 > (2^48 - 1)", "#NUM!"]
      ]
    },
    examples: [
      { label: "Fast Power of Two Multiplication", formula: "=BITLSHIFT(6, 2)", result: "24", note: "Shifts 0110 two places left -> 11000 (24)." },
      { label: "Compute 2^k Mask Dynamically", formula: "=BITLSHIFT(1, 3)", result: "8", note: "Creates bitmask for 0-based bit index 3 cleanly." },
      { label: "Pack High Byte + Low Byte (16-bit)", formula: "=BITOR(BITLSHIFT(HighByte, 8), LowByte)", result: "Combined 16-bit int", note: "Classic embedded packet packing formula!" },
      { label: "Negative Shift Symmetry", formula: "=BITLSHIFT(24, -2)", result: "6", note: "Negative left-shift delegates to right-shift." }
    ],
    pitfalls: [
      "Shifting past bit 47 (=BITLSHIFT(1, 48))—Excel enforces a strict 48-bit ceiling (2^48 - 1) and throws #NUM!!",
      "Passing shift_amount > 53 or < -53—Excel explicitly caps ABS(shift_amount) <= 53 (#NUM!)."
    ],
    bestPractices: [
      "Compute dynamic bit masks via =BITLSHIFT(1, bit_pos) instead of recalculating 2^bit_pos manually.",
      "Verify shifted output fits below 2^48 (281,474,976,710,655)."
    ],
    sheetName: "3_Bitwise_Flags_Shifts",
    questions: [
      {
        question: "Predict the exact output of =BITLSHIFT(5, 3).",
        shortAnswer: "40 (5 * 2^3 = 5 * 8 = 40; Binary 0101 -> 101000).",
        explanation: "Each left shift multiplies by 2.",
        level: "basic"
      },
      {
        question: "What does =BITLSHIFT(24, -2) evaluate to?",
        shortAnswer: "6 (Negative left-shift shifts 2 positions to the RIGHT: 24 // 4 = 6).",
        explanation: "Excel's BITLSHIFT and BITRSHIFT mirror each other for negative shifts.",
        level: "moderate"
      },
      {
        question: "Why does =BITLSHIFT(1, 48) raise #NUM!?",
        shortAnswer: "2^48 (281,474,976,710,656) exceeds Excel's maximum 48-bit bitwise result (2^48 - 1).",
        explanation: "BITLSHIFT(1, 47) is the largest valid single-bit shift.",
        level: "moderate"
      },
      {
        question: "How do you pack an 8-bit high_byte and 8-bit low_byte into a single 16-bit integer?",
        shortAnswer: "=BITOR(BITLSHIFT(high_byte, 8), low_byte)",
        explanation: "Shifts high_byte into bits 8..15 and combines low_byte into bits 0..7.",
        level: "advanced"
      }
    ],
    noteText: "TOPIC 8: BITLSHIFT FUNCTION\n=BITLSHIFT(number, shift_amount) = number * 2^shift_amount (negative shift moves right). Result must stay <= 2^48 - 1 (#NUM! otherwise)."
  }
];
