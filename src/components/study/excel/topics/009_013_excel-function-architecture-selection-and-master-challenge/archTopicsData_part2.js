// Data for Topics 12..22 of Excel Module 009_013: Function Architecture, Selection & Master Challenge

export const ARCH_TOPICS_PART_2 = [
  // 12
  {
    topicIndex: 12,
    badge: "Performance Engineering",
    title: "Calculation Performance and Function Cost",
    subtitle:
      "Profile Big-O lookup scaling (O(n) linear exact match vs O(log n) binary search), eliminate repeated duplicate scans, and stop full-column A:A array memory explosions.",
    modelTitle: "Preventing Quadratic O(n²) Slowdowns Across 100k+ Row Workbooks",
    modelBody:
      "An innocent `=VLOOKUP(A2, Ref!$A:$B, 2, FALSE) copied down 100,000 rows against a 50,000-row lookup table forces up to 2.5 BILLION comparisons! Enterprise architects slash calculation time from 45 seconds down to 0.3 seconds using three core techniques: (1) Exact-range / Excel Table bounds instead of A:A inside array expressions, (2) Calculating XMATCH ONCE in a helper column shared across 6 INDEX columns, and (3) Binary search mode (2` / double sorted lookup) on massive sorted keys!",
    comparisonTable: {
      headers: ["Bottleneck Pattern", "Why It Slows Excel", "Enterprise Optimization", "Speedup"],
      rows: [
        ["SUMPRODUCT((A:A=x)*(B:B=y))", "Allocates 1,048,576 x 2 arrays per cell!", "Bound to A2:A50000 or use SUMIFS()", "50x – 500x faster"],
        ["6x VLOOKUP on same ID per row", "Repeats identical key scan 6 times!", "One MATCH/XMATCH helper + 6x INDEX()", "6x fewer key scans!"],
        ["Exact VLOOKUP on 200k sorted rows", "Linear O(n) scan from top every row", "XLOOKUP search_mode=2 (Binary O(log n)) or sorted double-VLOOKUP!", "1,000x fewer checks!"],
        ["Redundant IFERROR(VLOOKUP, VLOOKUP)", "Evaluates slow lookup twice on miss!", "Use LET(v, XLOOKUP(...)) or IFERROR once!", "2x faster"]
      ]
    },
    patternTitle: "Binary Search & Shared-Index Helper Column Architecture",
    optimalFormula: "=IF(VLOOKUP(A2, SortedTable, 1, TRUE) = A2, VLOOKUP(A2, SortedTable, 3, TRUE), \"Missing\")",
    antiPattern: "=VLOOKUP(A2, UnsortedMassiveTable, 3, FALSE)   // Repeated across 100,000 rows x 8 columns!",
    patternNote: "Sorting the reference key ascending and checking exact match via TWO fast O(log n) TRUE binary lookups finishes 100k joins in <0.5s!",
    pitfalls: [
      "Using full-column references (A:A) inside SUMPRODUCT, FILTER, or custom LAMBDA arrays—forces Excel to iterate all 1,048,576 rows!",
      "Duplicating expensive INDEX/MATCH across 8 adjacent columns on the same row instead of storing the row coordinate once."
    ],
    standards: [
      "Share one XMATCH helper column across wide multi-attribute lookups (each attribute becomes a microsecond INDEX hop).",
      "Time actual recalculations (Ctrl+Alt+F9 with timer macro) before and after optimizing."
    ],
    sheetName: "3_Performance_Volatility",
    questions: [
      {
        question: "Why does SUMPRODUCT((A:A=\"East\")*(B:B)) hang large workbooks while SUMIFS(B:B, A:A, \"East\") stays fast?",
        shortAnswer: "SUMIFS automatically trims to the sheet's used range, whereas array math (A:A=\"East\") forces evaluation across all 1,048,576 rows.",
        explanation: "Never use full-column syntax inside explicit array multiplication.",
        level: "moderate"
      },
      {
        question: "How does sharing ONE MATCH helper column speed up a 10-column employee lookup table by ~10x?",
        shortAnswer: "Only 1 column performs the linear key search; the other 10 columns jump directly via O(1) coordinate access using INDEX(col, $E2).",
        explanation: "Trades 1 tiny numeric column for massive CPU savings.",
        level: "basic"
      },
      {
        question: "What does XLOOKUP(..., search_mode = 2) require and achieve?",
        shortAnswer: "Requires lookup_array sorted ascending; performs Binary Search in O(log n) steps (~17 checks for 100k rows instead of 100,000 checks!).",
        explanation: "Note: Unlike VLOOKUP(TRUE), XLOOKUP Binary Search returns #N/A cleanly on miss when match_mode=0!",
        level: "advanced"
      },
      {
        question: "Why is =IF(ISNA(VLOOKUP(...)), \"N/A\", VLOOKUP(...)) an anti-pattern?",
        shortAnswer: "It executes the entire expensive VLOOKUP twice on every successful match; use XLOOKUP's 4th arg or IFNA() instead.",
        explanation: "Double-evaluation was the #1 legacy pre-2007 performance bug.",
        level: "basic"
      }
    ],
    noteText: "TOPIC 12: PERFORMANCE & FUNCTION COST\nAvoid A:A inside array math, share one XMATCH helper across wide joins, and use Binary Search (search_mode=2 / double TRUE) on 100k+ sorted tables."
  },

  // 13
  {
    topicIndex: 13,
    badge: "Matrix Computation",
    title: "Array Calculation Architecture",
    subtitle:
      "Design clean element-wise broadcasting, orthogonal row x column 2D outer products, BYROW/BYCOL aggregations, and MMULT matrix engines without CSE errors.",
    modelTitle: "Broadcasting Vectors, Thunks & Functional Row/Col Reducers",
    modelBody:
      "Modern Excel arrays evaluate vectors natively in RAM. Mastering Array Architecture means understanding shape broadcasting (a vertical N x 1 column multiplied by a horizontal 1 x M row produces an N x M 2D matrix!), avoiding 'Array of Arrays' limits via REDUCE/VSTACK or BYROW, and composing MAKEARRAY dynamically.",
    comparisonTable: {
      headers: ["Array Engine Pattern", "Signature Example", "Output Geometry", "Note"],
      rows: [
        ["Vertical * Horizontal Broadcast", "=A2:A10 * B1:E1", "9 x 4 2D Grid", "Auto-broadcasts orthogonal dimensions!"],
        ["Row-Wise Aggregation", "=BYROW(B2:E10, LAMBDA(r, SUM(r)))", "9 x 1 Column Spill", "Works dynamically over spilled 2D ranges!"],
        ["Cumulative Running Balance", "=SCAN(0, C2:C20, LAMBDA(a, v, a + v))", "Vertical Running Sum", "Replaces slow dragged `=SUM($C$2:C2)`!"],
        ["Matrix Linear Transform", "=MMULT(Weights, Scores)", "Matrix Dot Product", "Use TRANSPOSE() when dimensions need alignment"]
      ]
    },
    patternTitle: "O(n) Cumulative Running Total via SCAN vs O(n²) Expanding SUM",
    optimalFormula: "=SCAN(0, tbl[CashFlow], LAMBDA(acc, val, acc + val))",
    antiPattern: "=SUM($C$2:C2)   // Dragged down 20,000 rows triggers 200,000,000 cell additions (O(n^2))!",
    patternNote: "SCAN runs a single linear pass O(n) from top to bottom inside one formula cell.",
    pitfalls: [
      "Returning nested ranges/arrays inside BYROW() or MAP()—Excel raises #CALC! Nested arrays aren't supported (every BYROW lambda must return a 1x1 scalar!).",
      "Using expanding `=SUM($C$2:C2)` across 50,000 rows—quadratic O(n^2) sum escalation."
    ],
    standards: [
      "Use SCAN for single-pass running totals and BYROW/BYCOL whenever summarizing spilled 2D arrays."
    ],
    sheetName: "2_Legacy_vs_Modern_Refactor",
    questions: [
      {
        question: "Why does `=SUM($C$2:C2)` dragged 50,000 rows degrade performance dramatically?",
        shortAnswer: "Row 50,000 re-sums all 50,000 prior rows—total work scales quadratically O(n^2) (~1.25 billion additions).",
        explanation: "Use single-pass SCAN() or N(C1)+C2 for O(n) running sums.",
        level: "moderate"
      },
      {
        question: "What causes #CALC! Nested arrays inside BYROW(range, LAMBDA(r, ...))?",
        shortAnswer: "Returning a multi-cell array from inside a single BYROW/MAP iteration; each step must collapse to a scalar value.",
        explanation: "Use TEXTJOIN, SUM, MAX, or REDUCE/VSTACK when stacking variable-row outputs.",
        level: "advanced"
      },
      {
        question: "What is produced when multiplying a 5x1 column range by a 1x3 row range?",
        shortAnswer: "Excel broadcasts both vectors orthogonally to spill a 5x3 two-dimensional grid.",
        explanation: "Powerful for multi-rate sensitivity tables in one formula.",
        level: "moderate"
      },
      {
        question: "Which function stacks multiple separate tables vertically into one unified spilled list?",
        shortAnswer: "VSTACK(table1, table2, ...) (and HSTACK side-by-side).",
        explanation: "Pair with FILTER or TRIMRANGE to skip blank trailing rows.",
        level: "basic"
      }
    ],
    noteText: "TOPIC 13: ARRAY CALCULATION ARCHITECTURE\nUse orthogonal vector broadcasting, O(n) SCAN running balances, BYROW/BYCOL scalars, and VSTACK for multi-table consolidation."
  },

  // 14
  {
    topicIndex: 14,
    badge: "Resilience Engineering",
    title: "Error Propagation and Error Containment",
    subtitle:
      "Design strict failure boundaries using targeted IFNA, ISNA, XLOOKUP [if_not_found], and explicit pre-guards instead of dangerously masking #REF!/#NAME? bugs with blanket IFERROR().",
    modelTitle: "Fail Loudly on Structural Bugs, Recover Gracefully on Data Misses",
    modelBody:
      "An uncontained #N/A poisons every downstream SUM(), AVERAGE(), and Executive KPI card! Yet wrapping complex formulas in a blind IFERROR(..., 0) is equally dangerous: if someone breaks a range (#REF!) or misspells a function (#NAME?), blanket IFERROR silently reports 0 and hides a million-dollar audit defect! Targeted error handling traps ONLY expected data absences (IFNA, zero-denominator guards).",
    comparisonTable: {
      headers: ["Trap Strategy", "Catches #N/A?", "Masks #REF! / #NAME??", "Enterprise Verdict"],
      rows: [
        ["Blanket IFERROR(expr, 0)", "Yes", "YES (DANGEROUS!)", "Avoid around complex math/lookups"],
        ["Targeted IFNA(expr, \"Missing\")", "Yes", "NO (Structural bugs surface!)", "Gold standard for MATCH / VLOOKUP!"],
        ["XLOOKUP(..., \"Not Found\")", "Yes", "NO (Clean targeted miss)", "Best modern built-in boundary"],
        ["IF(Denom=0, 0, Num/Denom)", "Explicit #DIV/0! guard", "NO (Preserves real bugs)", "Best for ratios & margin metrics"]
      ]
    },
    patternTitle: "Targeted Data-Miss Recovery Without Swallowing Structural #REF! Bugs",
    optimalFormula: "=LET(price, XLOOKUP(A2, PriceList[SKU], PriceList[Rate], NA()), IF(ISNA(price), \"SKU Pending\", price * B2))",
    antiPattern: "=IFERROR(VLOOKUP(A2, PriceList!A:Z, 5, FALSE) * B2, 0)   // Masks broken columns silently as 0!",
    patternNote: "Notice structural #REF! or typo #NAME? errors still alert reviewers immediately while expected missing SKUs display 'SKU Pending'.",
    pitfalls: [
      "Wrapping massive nested 5-function pipelines inside outer IFERROR(..., \"\")—impossible to debug when numbers mysteriously disappear!",
      "Leaving one unguarded #DIV/0! cell inside an upstream column feeding SUM(), poisoning the whole dashboard."
    ],
    standards: [
      "Prefer IFNA() or XLOOKUP's if_not_found over blanket IFERROR() whenever capturing missing lookup keys.",
      "Always pair IF(denom=0, ...) around margin/ratio denominators."
    ],
    sheetName: "2_Legacy_vs_Modern_Refactor",
    questions: [
      {
        question: "Why do senior financial modelers forbid wrapping complex formulas in blanket IFERROR(..., 0)?",
        shortAnswer: "IFERROR silently catches #REF!, #NAME?, and #VALUE! structural errors along with #N/A, hiding real modeling bugs behind fake zeros.",
        explanation: "Use IFNA() for missing keys and explicit denominator checks for #DIV/0!.",
        level: "moderate"
      },
      {
        question: "What does ERROR.TYPE(cell) return and how can an audit dashboard use it?",
        shortAnswer: "Returns integers 1 (#NULL!), 2 (#DIV/0!), 3 (#VALUE!), 4 (#REF!), 5 (#NAME?), 6 (#NUM!), 7 (#N/A) for automated QA diagnostics.",
        explanation: "Lets QA sheets classify and tally error sources across an entire workbook.",
        level: "advanced"
      },
      {
        question: "How does AGGREGATE(..., 6, range) handle upstream errors cleanly?",
        shortAnswer: "Option 6 tells AGGREGATE to ignore all error values inside range when computing SUM, AVERAGE, MAX, etc.",
        explanation: "Useful for raw noisy data while still fixing upstream causes separately.",
        level: "basic"
      },
      {
        question: "What happens if an unguarded #N/A cell feeds into =SUM(A1:A10)?",
        shortAnswer: "The entire SUM() collapses and outputs #N/A (error propagation).",
        explanation: "Errors propagate downward through all dependent cells until intercepted.",
        level: "basic"
      }
    ],
    noteText: "TOPIC 14: ERROR PROPAGATION & CONTAINMENT\nAn unguarded error poisons downstream KPIs, yet blanket IFERROR masks structural #REF!/#NAME? bugs. Prefer IFNA, XLOOKUP fallback, and explicit denominator guards."
  },

  // 15
  {
    topicIndex: 15,
    badge: "Complexity Control",
    title: "Function Nesting Strategy",
    subtitle:
      "Flatten 6-level 'pyramid of doom' formulas using IFS, SWITCH, LET intermediate bindings, and disciplined helper columns so no reviewer has to decode deeply nested parentheses.",
    modelTitle: "Flat Pipelines & Named Stages vs Deeply Indented Parentheses",
    modelBody:
      "Every nested IF(..., IF(..., IF(...))) multiplies cognitive load and risks mismatched parentheses (#VALUE! / missing argument errors). Replace multi-branch nested IF chains with flat IFS() or SWITCH(), decompose multi-step logic inside LET() with indented line breaks (Alt+Enter), or extract reusable rules into named LAMBDA functions!",
    comparisonTable: {
      headers: ["Nesting Anti-Pattern", "Clean Architectural Refactor", "Maximum Readability Benefit"],
      rows: [
        ["5 nested IF(x=1, ..., IF(x=2, ...))", "SWITCH(x, 1, ..., 2, ..., \"Other\")", "Eliminates repeated x= & parenthesis ladder"],
        ["5 nested threshold IF(s>=90, ..., IF(...))", "IFS(s>=90, \"A+\", s>=75, \"A\", TRUE, \"C\") or XLOOKUP(..., -1)!", "Flat sequential rules; slab lookup beats huge IFS!"],
        ["Same sub-expression repeated 4x inside formula", "LET(sub, expr, ...) binding", "Evaluated ONCE and self-documented"],
        ["7 nested functions across 400 characters", "Split cleanly into 2 named helper columns or a LAMBDA", "Zero debugging friction for junior analysts"]
      ]
    },
    patternTitle: "Replacing a 5-Tier Nested IF() with an Extensible Slab XLOOKUP()",
    optimalFormula: "=XLOOKUP(B2, {0,40,60,75,90}, {\"Retest\",\"Pass\",\"B\",\"A\",\"A+\"}, , -1)",
    antiPattern: "=IF(B2>=90,\"A+\",IF(B2>=75,\"A\",IF(B2>=60,\"B\",IF(B2>=40,\"Pass\",\"Retest\"))))",
    patternNote: "Using XLOOKUP with match_mode = -1 (exact or next smaller item) eliminates ALL nested parentheses and scales to 50 tiers trivially!",
    pitfalls: [
      "Reaching Excel's technical limit (up to 64 nested levels) as an excuse—any formula nested deeper than **3–4 levels** is already an architectural failure!",
      "Putting complex multi-branch rules inline when a dedicated 2-column lookup table makes rules data-driven and auditable."
    ],
    standards: [
      "Format multi-step LET()/IFS() formulas with Alt+Enter indentation in the Formula Bar.",
      "Replace nested score/tax brackets with a visible lookup table + XLOOKUP(..., -1) or HLOOKUP(..., TRUE)."
    ],
    sheetName: "2_Legacy_vs_Modern_Refactor",
    questions: [
      {
        question: "Why is a 2-column Lookup Table + XLOOKUP(score, min_col, grade_col, , -1) superior to a 7-level nested IF/IFS?",
        shortAnswer: "Rules live cleanly in visible spreadsheet cells where non-programmers can audit and update thresholds without editing formula code.",
        explanation: "Data-driven design beats hardcoded formula constants.",
        level: "moderate"
      },
      {
        question: "When should you choose SWITCH() over IFS()?",
        shortAnswer: "Choose SWITCH() when testing ONE expression against exact discrete values (1, 2, 'North', 'South'); choose IFS() for inequality ranges (>=90).",
        explanation: "SWITCH evaluates the selector expression strictly once.",
        level: "basic"
      },
      {
        question: "What happens in =IFS(A1>50, \"Pass\", A1>80, \"Distinction\") when A1 = 92?",
        shortAnswer: "Returns 'Pass' (WRONG)! Both IFS and nested IF exit at the FIRST TRUE branch (92 > 50).",
        explanation: "Order descending inequalities strictly from highest threshold (>80) down to lowest (>50).",
        level: "moderate"
      },
      {
        question: "How many nesting levels are safe before refactoring into LET or helper columns?",
        shortAnswer: "Aim for <= 3 levels; anything deeper should move into indented LET variables, a lookup table, or helper columns.",
        explanation: "Prioritize clarity for human model auditors.",
        level: "basic"
      }
    ],
    noteText: "TOPIC 15: FUNCTION NESTING STRATEGY\nNever exceed ~3 levels of nesting. Replace nested IFs with XLOOKUP(..., -1) tables, SWITCH, IFS, or indented LET blocks."
  },

  // 16
  {
    topicIndex: 16,
    badge: "Clean Code Standards",
    title: "Formula Readability and Maintainability",
    subtitle:
      "Write self-documenting corporate formulas using LET() variable names, Alt+Enter multi-line formatting, Structured Table references (tbl[Col]), and color-coded input/calculation standards.",
    modelTitle: "Excel Formulas Are Production Source Code Read 10x More Than Written",
    modelBody:
      "Imagine inheriting a workbook full of `=SUMPRODUCT(('Sheet3'!$G$4:$G$892='Sheet1'!$B14)*('Sheet3'!$K$4:$K$892))! Six months later, nobody knows what G or K mean! Replacing raw cell ranges with **Structured Table Column Names** (SalesTbl[Branch]), naming variables inside LET(), formatting multi-line formulas with Alt+Enter`, and applying FAST financial modeling standards turns opaque spreadsheets into maintainable software.",
    comparisonTable: {
      headers: ["Readability Practice", "Opaque Anti-Pattern", "Clean Self-Documenting Standard"],
      rows: [
        ["Named Ranges / Tables", "`'RawData'!$D$2:$D$5000", "tblSales[NetRevenue]`"],
        ["Local Formula Variables", "Inline raw math (E2-F2)/E2", "LET(rev, E2, cost, F2, (rev-cost)/rev)"],
        ["Multi-Line Layout", "280-char single line scroll", "Alt+Enter indented logical steps"],
        ["Hardcoded Constants", "=B2 * 0.18 buried inside 400 cells", "`=B2 * Assumptions!$C$4 (Named GST_Rate`)!"]
      ]
    },
    patternTitle: "Self-Documenting Indented LET() Formula vs Cryptic One-Liner",
    optimalFormula: "=LET(\n  gross, tblSales[Gross_INR],\n  net,   tblSales[Net_INR],\n  discount_rate, (gross - net) / gross,\n  ROUND(AVERAGE(discount_rate), 4)\n)",
    antiPattern: "=ROUND(AVERAGE((Sheet1!$H$3:$H$10-Sheet1!$I$3:$I$10)/Sheet1!$H$3:$H$10),4)",
    patternNote: "Notice tblSales[Gross_INR] and discount_rate eliminate cross-referencing guesswork immediately.",
    pitfalls: [
      "Hardcoding tax rates (0.18), inflation (0.06), or currency rates directly inside formulas instead of an Assumptions tab.",
      "Overusing cryptic single-letter LET names (a, b, c) when descriptive names (rev, cost, margin) make formulas readable."
    ],
    standards: [
      "Use standard color coding: Blue font = Hardcoded Inputs, Black font = Same-Sheet Formulas, Green font = Cross-Sheet Links.",
      "Zero hardcoded business assumptions inside formulas—always point to a visible, labeled Assumption cell."
    ],
    sheetName: "2_Legacy_vs_Modern_Refactor",
    questions: [
      {
        question: "Why must business constants like GST 18% NEVER be typed literally inside formulas (=A2*0.18)?",
        shortAnswer: "If the tax rate changes, finding and updating hardcoded constants scattered across hundreds of cells risks silent partial updates.",
        explanation: "Place 18% once in an Assumption/Input cell (e.g., named GST_Rate) and reference it cleanly.",
        level: "basic"
      },
      {
        question: "What does the N(\"comment\") trick do inside numeric legacy formulas?",
        shortAnswer: "N(\"Explanation\") evaluates to 0, letting analysts append inline comments like =A2*B2 + N(\"Includes freight\") in numeric cells!",
        explanation: "In Excel 365, LET() variable names largely eliminate the need for N().",
        level: "advanced"
      },
      {
        question: "How do you insert a clean line break inside the Excel Formula Bar?",
        shortAnswer: "Press Alt + Enter (Windows) or Option + Command + Enter / Control + Option + Enter (Mac).",
        explanation: "Expand the formula bar downward (Ctrl+Shift+U) to inspect indented logic comfortably.",
        level: "basic"
      },
      {
        question: "Explain the standard Blue / Black / Green font color convention in financial modeling.",
        shortAnswer: "Blue = Hardcoded user inputs/assumptions; Black = Formulas referencing the same sheet; Green = Links pulling from other worksheets.",
        explanation: "Lets auditors spot unexpected overrides immediately.",
        level: "moderate"
      }
    ],
    noteText: "TOPIC 16: FORMULA READABILITY & MAINTAINABILITY\nUse Excel Tables, descriptive LET names, Alt+Enter line breaks, centralized Assumption cells (never hardcoded tax rates), and Blue/Black/Green modeling colors."
  },

  // 17
  {
    topicIndex: 17,
    badge: "Auditing & Diagnostics",
    title: "Formula Auditing and Dependency Analysis",
    subtitle:
      "Debug complex calculation chains systematically with Trace Precedents/Dependents (Alt+M+P), Formula View (Ctrl+~), F9 partial evaluation, FORMULATEXT, and circular-reference elimination.",
    modelTitle: "X-Raying the Calculation Graph Before Trusting Any Output",
    modelBody:
      "Never sign off on an enterprise workbook without auditing its dependency graph! Use **Trace Precedents / Dependents** to verify no stray blank or hardcoded constant sits inside a summed column, highlight sub-expressions in the Formula Bar and press **F9** (followed by Esc so you don't freeze values!) to inspect intermediate arrays, and scan sheets visually with **Ctrl + ~** (FORMULATEXT) for inconsistent copy-paste overrides.",
    comparisonTable: {
      headers: ["Auditing Tool / Shortcut", "What It Reveals", "Pro Execution Tip"],
      rows: [
        ["Ctrl + ~ (Grave Accent)", "Toggles entire sheet to Formula View", "Spot hardcoded overrides inside formula columns in 2 seconds!"],
        ["Highlight sub-expr + F9", "Computes ONLY highlighted inner array", "ALWAYS press Esc afterwards—NEVER Enter!"],
        ["Alt + M + P / Alt + M + D", "Arrows tracing Precedents / Dependents", "Double-click dashed arrow to jump across sheets!"],
        ["Go To Special -> Formulas/Constants", "Highlights numeric overrides vs formulas", "F5 -> Special -> Constants catches stealth manual edits!"],
        ["=FORMULATEXT(cell)", "Exposes cell formula dynamically as text", "Build QA Documentation columns automatically!"]
      ]
    },
    patternTitle: "Automated QA Consistency Check Column with FORMULATEXT & ISFORMULA",
    optimalFormula: "=IF(NOT(ISFORMULA(C2)), \"HARDCODED INPUT!\", IF(COUNTIF($C$2:$C$50, FORMULATEXT(C2))<1, \"OK\", \"Check\"))",
    antiPattern: "Checking a 5,000-row column visually by clicking 4 random cells",
    patternNote: "ISFORMULA() paired with Go To Special catches silent manual overrides inside calculated models immediately.",
    pitfalls: [
      "Pressing Enter after auditing a sub-expression with F9—permanently overwrites your live formula with a hardcoded static value! Always press Esc.",
      "Accidentally enabling Iterative Calculation just to silence a circular reference warning—masks structural model flaws!"
    ],
    standards: [
      "Always run Go To Special -> Constants (Numbers) on formula zones before finalizing quarterly dashboards.",
      "Press Esc after every F9 partial evaluation."
    ],
    sheetName: "3_Performance_Volatility",
    questions: [
      {
        question: "What critical mistake happens if you press Enter instead of Esc after pressing F9 inside the Formula Bar?",
        shortAnswer: "Excel permanently replaces the dynamic sub-expression with the static evaluated value, silently corrupting your formula!",
        explanation: "Always hit Esc (or Ctrl+Z immediately) to restore the original formula.",
        level: "basic"
      },
      {
        question: "How can an auditor detect if someone manually typed a hardcoded number inside a 2,000-row formula column?",
        shortAnswer: "Use F5 -> Special -> Constants (Numbers) or Conditional Formatting rule =NOT(ISFORMULA(C2)).",
        explanation: "Highlights every cell lacking a formula in seconds.",
        level: "moderate"
      },
      {
        question: "What shortcut toggles between calculated values and raw formula syntax across the whole sheet?",
        answer: "Ctrl + ` (Grave Accent / Tilde key above Tab).",
        shortAnswer: "Ctrl + ` (Grave Accent key).",
        explanation: "Reveals formula structural consistency visually across rows and columns.",
        level: "basic"
      },
      {
        question: "What is a Watch Window (Alt + M + W) used for during modeling?",
        shortAnswer: "Monitors key KPI cells from Sheet 1 continuously in a floating window while you tweak driver inputs on Sheet 8.",
        explanation: "Avoids endlessly switching tabs while debugging.",
        level: "moderate"
      }
    ],
    noteText: "TOPIC 17: FORMULA AUDITING & DEPENDENCY ANALYSIS\nAudit with Ctrl+` (formula view), F9 + Esc (sub-expr inspection), Alt+M+P (precedents), and ISFORMULA() / Go To Special."
  },

  // 18
  {
    topicIndex: 18,
    badge: "Modernization Playbook",
    title: "Legacy-to-Modern Formula Migration",
    subtitle:
      "Upgrade legacy CSE array hacks, brittle VLOOKUP/HLOOKUP chains, CONCATENATE, and INDEX-SMALL-IF drag-downs to crisp Excel 365 primitives (XLOOKUP, FILTER, TEXTJOIN, TEXTSPLIT, LET) while managing backward compatibility.",
    modelTitle: "De-risking Legacy Spreadsheets Without Breaking Pre-365 Collaborators",
    modelBody:
      "Legacy workbooks carry decades of technical debt: CONCATENATE (no ranges!), VLOOKUP with column counts, HLOOKUP brittle row counts, INDEX-SMALL-IF CSE arrays, and OFFSET dynamic ranges. Migrating to Excel 365 shrinks workbook formula count by 80%—provided you verify every recipient runs Excel 365/2021/Web first (_xlfn. prefix risk on older Excel 2016/2019 desktops!).",
    comparisonTable: {
      headers: ["Legacy Workaround (Pre-2019)", "Modern Excel 365 Upgrade", "Minimum Safe Version"],
      rows: [
        ["VLOOKUP / HLOOKUP + IFERROR", "XLOOKUP(key, lk, ret, \"Missing\")", "Excel 365 / 2021 / Web"],
        ["MATCH()", "XMATCH() (supports reverse & binary)", "Excel 365 / 2021 / Web"],
        ["INDEX + SMALL + IF (CSE Array)", "FILTER() + SORT()", "Excel 365 / 2021 / Web"],
        ["CONCATENATE / manual &", "TEXTJOIN(\", \", TRUE, range)", "Excel 2019 / 365 / Web"],
        ["LEFT/MID/FIND text parsing", "TEXTSPLIT / TEXTBEFORE / TEXTAFTER", "Excel 365 / Web ONLY!"]
      ]
    },
    patternTitle: "Migrating Legacy CSE Top-N Filtered List -> Modern 1-Line Spill",
    optimalFormula: "=TAKE(SORT(FILTER(tbl, tbl[Branch]=\"Kolkata HQ\"), 9, -1), 3)",
    antiPattern: "{=INDEX($A$3:$A$10,MATCH(LARGE(IF($B$3:$B$10=\"Kolkata HQ\",$I$3:$I$10),ROW(1:1)),IF($B$3:$B$10=\"Kolkata HQ\",$I$3:$I$10),0))}",
    patternNote: "TAKE(SORT(FILTER(...), ...), 3) pulls the Top 3 Kolkata orders cleanly from a single cell.",
    pitfalls: [
      "Sending Excel 365 FILTER() / XLOOKUP() / LET() formulas to a client still running Excel 2016—if recalculated on 2016, _xlfn.XLOOKUP evaluates to #NAME?!",
      "Migrating VLOOKUP without checking whether duplicate keys or exact/approximate flags match existing behavior."
    ],
    standards: [
      "Check recipient Excel versions (File -> Account) before upgrading models to 365-only functions (TEXTSPLIT, GROUPBY, TAKE).",
      "Run side-by-side diff checks comparing legacy vs refactored outputs on historical periods before cutover."
    ],
    sheetName: "2_Legacy_vs_Modern_Refactor",
    questions: [
      {
        question: "What causes #NAME? with _xlfn. prefix when an Excel 2016 user edits a modern workbook?",
        shortAnswer: "Excel 2016 lacks Excel 365 engine functions like XLOOKUP, FILTER, or LET, flagging unknown XML tokens with _xlfn. and #NAME?.",
        explanation: "Confirm audience compatibility or use INDEX-MATCH / SUMIFS for 2016 clients.",
        level: "moderate"
      },
      {
        question: "Which modern function replaces complex nested LEFT/FIND/MID/SUBSTITUTE delimiter parsing?",
        shortAnswer: "TEXTSPLIT, TEXTBEFORE, and TEXTAFTER (in Excel 365 / Web).",
        explanation: "Extracts nth tokens cleanly without index math.",
        level: "basic"
      },
      {
        question: "Upgrade =CONCATENATE(A2, \", \", B2, \", \", C2) cleanly to ignore blanks.",
        shortAnswer: "=TEXTJOIN(\", \", TRUE, A2:C2)",
        explanation: "TRUE skips empty cells automatically so you never get dangling commas.",
        level: "basic"
      },
      {
        question: "What is the safest validation step after migrating a legacy financial formula?",
        shortAnswer: "Run a numeric parity check column (=ROUND(Legacy - Modern, 6) = 0) across all historical rows before deleting legacy formulas.",
        explanation: "Proves zero regression across edge cases.",
        level: "moderate"
      }
    ],
    noteText: "TOPIC 18: LEGACY-TO-MODERN MIGRATION\nUpgrade CSE arrays -> FILTER/SORT, VLOOKUP/HLOOKUP -> XLOOKUP, LEFT/FIND -> TEXTSPLIT, and validate compatibility against Excel 2016/2019 clients."
  },

  // 19
  {
    topicIndex: 19,
    badge: "Solution Blueprint",
    title: "Function Selection Decision Tree",
    subtitle:
      "Follow a deterministic 5-step engineering decision tree mapping Business Question -> Data Shape -> Row Volume -> Collaboration Platform -> Optimal Function / Engine.",
    modelTitle: "Systematic 5-Gate Architecture Triage",
    modelBody:
      "Instead of guessing functions ad-hoc, trace every new request through five gates: Gate 1 (Input Cleanliness -> Power Query ETL vs Formula), Gate 2 (Scale -> <200k Formulas/Pivot vs 1M+ DAX), Gate 3 (Operation Type -> Scalar Aggregate, Lookup Join, Array Filter, or Matrix Reshape), Gate 4 (Compatibility -> 365 vs Legacy 2016), Gate 5 (Side-Effects -> VBA Desktop vs Office Scripts Cloud).",
    comparisonTable: {
      headers: ["Decision Gate", "Key Question", "If YES -> Select", "If NO -> Proceed"],
      rows: [
        ["Gate 1: Messy/Multi-File Import?", "Need combine/unpivot/clean?", "Power Query (M Code)", "Proceed to Gate 2"],
        ["Gate 2: >300k Rows / Star Schema?", "Multiple huge tables + YoY?", "Power Pivot + DAX", "Proceed to Gate 3"],
        ["Gate 3: Interactive Summary vs Custom?", "Ad-hoc slicing sufficient?", "Pivot Table (+ Slicers)", "Use Formulas (365/Legacy)"],
        ["Gate 4: Repeating Logic Across Sheets?", "Reused in >3 places?", "Named LAMBDA Function", "Clean LET Formula"],
        ["Gate 5: External PDF/OS/Schedule?", "Web schedule vs Desktop?", "Office Scripts / VBA", "Done (Macro-free .xlsx!)"]
      ]
    },
    patternTitle: "Result of Applying the 5-Gate Tree to an Order Audit Requirement",
    optimalFormula: "Power Query (clean CSV) -> Excel Table -> =GROUPBY(tbl[Branch], tbl[Net], SUM)   [Zero VBA, zero volatile cells!]",
    antiPattern: "Jumping straight into nested VBA + VLOOKUP + INDIRECT before checking data cleanliness and table scale",
    patternNote: "Decisions made at Gate 1 and Gate 2 save weeks of downstream formula patchwork.",
    pitfalls: [
      "Choosing exotic functions (OFFSET + INDIRECT) just to look clever when a Pivot Table or SUMIFS is clearer and 20x faster.",
      "Ignoring platform target (desktop Windows vs SharePoint Excel Online vs Mac)."
    ],
    standards: [
      "Apply the simplest maintainable solution that satisfies performance, compatibility, and audit requirements."
    ],
    sheetName: "1_Architecture_Matrix",
    questions: [
      {
        question: "Walk through Gate 1..5 for: 'Merge 12 monthly supplier CSVs (80k rows total) and calculate branch YoY margin KPIs inside SharePoint Web.'",
        shortAnswer: "Gate 1: Power Query combines CSVs; Gate 2/3: DAX or grouped Table + clean formulas; Gate 5: Office Scripts + Power Automate (not VBA) if automated refresh/export in SharePoint is required.",
        explanation: "Every gate selects the native best-in-class tool cleanly.",
        level: "advanced"
      },
      {
        question: "Why evaluate Pivot Table BEFORE building complex SUMIFS matrices?",
        shortAnswer: "Pivot Tables deliver interactive exploration in seconds with zero formula authoring or range-alignment bugs.",
        explanation: "Only invest in custom SUMIFS grids when bespoke layout or instant recalc is required.",
        level: "basic"
      },
      {
        question: "When does Gate 4 trigger converting a formula into a named LAMBDA?",
        shortAnswer: "When identical multi-step domain math (e.g., tiered Indian GST/TDS or custom business day aging) is copied across multiple sheets.",
        explanation: "Single source of truth inside Name Manager.",
        level: "moderate"
      },
      {
        question: "What defines an 'over-engineered' Excel formula?",
        shortAnswer: "Any complex formula solving a problem already handled cleanly by Data Validation, Conditional Formatting, Power Query, or a Pivot Table.",
        explanation: "Maintainability beats cleverness.",
        level: "basic"
      }
    ],
    noteText: "TOPIC 19: FUNCTION SELECTION DECISION TREE\nGate 1 ETL (Power Query) -> Gate 2 Scale (DAX) -> Gate 3 Layout (Pivot vs Formula) -> Gate 4 Reuse (LAMBDA) -> Gate 5 Automation (Office Scripts/VBA)."
  },

  // 20
  {
    topicIndex: 20,
    badge: "Governance & Reuse",
    title: "Building a Corporate Excel Function Reference Library",
    subtitle:
      "Standardize team modeling across an organization using reusable LAMBDA Name Manager libraries, Advanced Formula Environment (Excel Labs) Gists, docstring naming conventions, and unit test tabs.",
    modelTitle: "Treating Corporate LAMBDA Libraries Like Shared Software Packages",
    modelBody:
      "When 20 analysts implement Indian GST slabs or Fiscal Quarter conversions slightly differently, financial reports diverge! By centralizing audited LAMBDA utilities inside a Corporate Template (_Lib_FiscalQtr, _Lib_CalcGST, _Lib_SafePct)—documented in Name Manager comments and backed by a Unit_Tests verification tab—organizations eliminate copy-paste business logic drift.",
    comparisonTable: {
      headers: ["Governance Component", "Implementation in Excel", "Corporate Benefit"],
      rows: [
        ["Namespace Prefix", "_fn.FiscalQtr, TAX.CalcGST", "Prevents collisions with built-in Excel names"],
        ["Parameter Descriptions", "Name Manager -> Comment box", "Shows tooltip hints while analysts type =TAX.CalcGST(!"],
        ["Excel Labs (AFE)", "GitHub Gist Sync Module", "Version-controlled corporate LAMBDA distribution"],
        ["Automated Unit Tests", "Dedicated _QA_Tests sheet with =Expected=Actual", "Instant regression test (ALL TRUE) after edits!"]
      ]
    },
    patternTitle: "Documented Reusable Named LAMBDA + Unit Test Assertion",
    optimalFormula: "// Name Manager: TAX.CalcNet\n=LAMBDA(gross, disc_pct, IF(gross<0, NA(), ROUND(gross * (1 - disc_pct), 2)))",
    antiPattern: "Each team copying unverified 180-character GST formulas from old emails every month",
    patternNote: "Using Name Manager -> Comment surfaces real parameter guidance to users and standardizes rounding everywhere.",
    pitfalls: [
      "Naming custom LAMBDAs with ambiguous names (FN1, X) or cell-like names (Q1, FY24)—raises conflicts (#NAME? or invalid name error)!",
      "Shipping LAMBDA updates without a QA assertion tab proving historical test cases still pass."
    ],
    standards: [
      "Prefix corporate functions consistently (e.g., CORP. or FN.) and attach Name Manager comments.",
      "Maintain a _Unit_Tests sheet asserting every edge case (zero, negative, missing, boundary)."
    ],
    sheetName: "2_Legacy_vs_Modern_Refactor",
    questions: [
      {
        question: "Why avoid naming a LAMBDA Q1 or AB2 in Name Manager?",
        shortAnswer: "Excel forbids or conflicts with valid A1-style cell references (Q1 refers to Column Q, Row 1!).",
        explanation: "Use descriptive prefixes like FIN.Quarter() or FN_Qtr().",
        level: "basic"
      },
      {
        question: "How do you give analysts helpful syntax descriptions when they type your custom LAMBDA?",
        shortAnswer: "Write clear argument and purpose notes inside Name Manager's Comment field (or use Excel Labs Advanced Formula Environment).",
        explanation: "Comments display cleanly in the autocomplete prompt.",
        level: "moderate"
      },
      {
        question: "What makes a _Unit_Tests worksheet essential for corporate libraries?",
        shortAnswer: "Predefined input-vs-expected rows verify zero regressions across edge cases (=AND(TestAssertions) must evaluate TRUE).",
        explanation: "Brings software CI unit-testing discipline into Excel.",
        level: "moderate"
      },
      {
        question: "How can Excel Labs help share corporate LAMBDA libraries across teams?",
        shortAnswer: "Allows exporting/importing clean plain-text modules via GitHub Gists cleanly without copy-pasting one Name Manager item at a time.",
        explanation: "Enables peer review and version tracking.",
        level: "advanced"
      }
    ],
    noteText: "TOPIC 20: CORPORATE FUNCTION REFERENCE LIBRARY\nPrefix names (`CORP.`), document parameters in Name Manager comments, sync via Excel Labs, and maintain a _Unit_Tests assertion tab."
  },

  // 21
  {
    topicIndex: 21,
    badge: "Refactoring Mastery",
    title: "Advanced Formula Refactoring",
    subtitle:
      "Refactor ugly monolithic formulas step-by-step: deduplicate repeated lookups via LET, strip volatile INDIRECT/OFFSET, replace brittle indices with XMATCH, and isolate edge-case handling.",
    modelTitle: "The 4-Pass Safe Formula Refactoring Protocol",
    modelBody:
      "Refactoring changes internal design WITHOUT changing observable outputs! Follow four disciplined passes: Pass 1 (Measure & Freeze Parity Assertion Expected = Actual), Pass 2 (Eliminate Volatility & Full-Column Array Scans), Pass 3 (Bind Repeated Expressions Once via LET()), Pass 4 (Upgrade Error Masks & Readability via IFNA + Alt+Enter).",
    comparisonTable: {
      headers: ["Refactoring Pass", "Target Smell", "Refactored Form", "Outcome"],
      rows: [
        ["Pass 1: Parity Lock", "Unverified legacy value", "Snapshot values in Col Z (=ABS(New-Old)<1e-6)", "Zero silent calculation drift!"],
        ["Pass 2: De-Volatilize", "OFFSET / INDIRECT bounds", "INDEX:INDEX or Structured Table col", "Stops idle sheet freezes"],
        ["Pass 3: Deduplicate", "Repeating VLOOKUP(...) 3x in IF/math", "LET(val, XLOOKUP(...), ...)", "Evaluates lookup 1x instead of 3x!"],
        ["Pass 4: Clarify Errors", "Outer blanket IFERROR(...,0)", "XLOOKUP(..., NA()) + explicit IFNA", "Surfaces structural #REF! safely"]
      ]
    },
    patternTitle: "Real Refactoring: Triple-Nested VLOOKUP -> Clean LET + XLOOKUP",
    optimalFormula: "=LET(\n  rate, XLOOKUP(A2, Rates[Code], Rates[INR], NA()),\n  IF(ISNA(rate), \"Invalid Code\", IF(rate > 1000, rate * 0.9, rate))\n)",
    antiPattern: "=IFERROR(IF(VLOOKUP(A2,Rates!A:C,3,FALSE)>1000, VLOOKUP(A2,Rates!A:C,3,FALSE)*0.9, VLOOKUP(A2,Rates!A:C,3,FALSE)), \"Err\")",
    patternNote: "Notice how legacy anti-pattern runs VLOOKUP 2–3 times and masks column breakage! Refactor runs ONE XLOOKUP.",
    pitfalls: [
      "Refactoring directly over production formulas without snapping a parity comparison column first.",
      "Introducing subtle off-by-one boundary differences (> vs >=) during cleanup."
    ],
    standards: [
      "Always prove mathematical equivalence (New == Legacy) across min, max, zero, and missing cases before retiring legacy logic."
    ],
    sheetName: "2_Legacy_vs_Modern_Refactor",
    questions: [
      {
        question: "Why should Pass 1 ALWAYS snapshot legacy values before refactoring?",
        shortAnswer: "So you can assert parity (=AND(ABS(New-Old)<1e-6) or exact equality) across all records and prove zero accidental behavioral change.",
        explanation: "Never trust visual eye-balling across thousands of rows.",
        level: "basic"
      },
      {
        question: "How much faster is LET(x, VLOOKUP(...), IF(x>100, x*0.9, x)) compared to repeating VLOOKUP twice inside IF?",
        shortAnswer: "Up to 2x faster on lookups because x is looked up ONCE and reused from memory.",
        explanation: "Also makes editing column indices single-point safe.",
        level: "basic"
      },
      {
        question: "In the anti-pattern =IF(ISERROR(X), \"Err\", X), why did pre-2007 workbooks waste half their CPU?",
        shortAnswer: "Because X had to evaluate completely twice on every non-error cell; LET / IFNA / IFERROR evaluate X only once.",
        explanation: "Eliminating double-evaluation is one of the highest-ROI refactors.",
        level: "moderate"
      },
      {
        question: "Can refactoring also mean deleting formulas altogether?",
        shortAnswer: "Yes! Replacing 20,000 formula-driven ETL rows with a Power Query pipeline or Pivot Table is often the cleanest ultimate refactor.",
        explanation: "Architecture beats syntax tuning.",
        level: "moderate"
      }
    ],
    noteText: "TOPIC 21: ADVANCED FORMULA REFACTORING\n4-Pass Refactor: 1) Lock Output Parity, 2) Strip Volatility/A:A arrays, 3) Bind duplicates via LET, 4) Replace blanket IFERROR with IFNA."
  },

  // 22
  {
    topicIndex: 22,
    badge: "Scale Architecture",
    title: "Enterprise Formula Performance Optimization",
    subtitle:
      "Diagnose and fix multi-second sluggish enterprise models: dependency bottlenecks, multi-threaded recalculation tuning, .xlsb binary storage, conditional formatting bloat, and Power Query/DAX offloading.",
    modelTitle: "Finding the True 5% Formula Bottleneck Using Pareto Measurement",
    modelBody:
      "In slow corporate workbooks, 90% of calculation lag usually hides in just 5% of cells: duplicated full-column conditional formatting rules, volatile OFFSET chart ranges, unsorted exact VLOOKUPs across 200k rows, or bloated .xlsx XML overhead! Measure sheet-by-sheet recalc times cleanly, fix the worst bottleneck first, and verify .xlsb binary format if file I/O > 20 MB.",
    comparisonTable: {
      headers: ["Enterprise Bottleneck", "Root Symptom", "Production Optimization", "Verified Impact"],
      rows: [
        ["Conditional Formatting Fragmentation", "Hundreds of duplicate CF rules on row inserts", "Consolidate into 2 clean whole-table rules", "Cuts UI scroll & redraw lag drastically!"],
        ["200k Exact Match Lookups", "Linear scans repeated per cell", "Binary sorted double-TRUE or Power Query Merge", "Minutes -> Sub-second"],
        ["Massive Formula-Heavy File (>30MB)", "Slow Open / Save in XML .xlsx", "Save as .xlsb Binary OR move raw data to Power Pivot", "30%–60% faster save & load"],
        ["Volatile Dashboard Wrappers", "10+ INDIRECT/OFFSET charts", "CHOOSE / INDEX:INDEX / Slicer Pivot Charts", "Zero typing lag during input edits"]
      ]
    },
    patternTitle: "Enterprise Optimization Checklist Formula Pattern",
    optimalFormula: "Helper XMATCH Col E = XMATCH(A2, Ref[ID], 0, 2)  ==>  Col F..M = INDEX(Ref[Attr], $E2)",
    antiPattern: "8 Columns x 100k Rows calling full unsorted VLOOKUP + Conditional Format volatile TODAY() rules",
    patternNote: "Sorted Binary XMATCH(..., 0, 2) paired with O(1) INDEX retrieval and clean conditional formats eliminates enterprise bottlenecks.",
    pitfalls: [
      "Leaving Manual Calculation Mode (Alt+M+X -> Manual) turned on as a lazy Band-Aid—causes stale untracked figures to circulate in executive meetings!",
      "Ignoring Conditional Formatting rules—volatile formulas inside CF run across the visible screen on EVERY scroll/click!"
    ],
    standards: [
      "Keep Calculation Mode set to **Automatic** in production models after optimizing bottlenecks properly.",
      "Audit Home -> Conditional Formatting -> Manage Rules -> This Workbook periodically to purge fragmented duplicated rules."
    ],
    sheetName: "3_Performance_Volatility",
    questions: [
      {
        question: "Why is setting Calculation Mode to Manual a dangerous long-term performance fix?",
        shortAnswer: "Users forget to press F9, causing stale mismatched figures to be exported or emailed without warning.",
        explanation: "Optimize formulas (strip volatility, share XMATCH, offload ETL to Power Query) so Automatic mode runs fast cleanly.",
        level: "basic"
      },
      {
        question: "How does Conditional Formatting silently ruin workbook scrolling speed?",
        shortAnswer: "Every Conditional Formatting formula behaves virtually like a volatile check re-evaluating visible cells on scroll, and copy-pasting fragments rules into hundreds of tiny duplicate entries.",
        explanation: "Always inspect Manage Rules -> Entire Worksheet and keep CF formulas simple.",
        level: "moderate"
      },
      {
        question: "When should an enterprise team use .xlsb (Excel Binary Workbook) vs .xlsx?",
        shortAnswer: "Use .xlsb for massive 25MB+ legacy desktop workbooks to cut save/open time; keep .xlsx when Office Scripts, Python, Power Automate, or XML parsers interact with the file.",
        explanation: "Cloud Power Automate connectors often require .xlsx.",
        level: "advanced"
      },
      {
        question: "Enable Multi-Threaded Calculation cleanly in Excel—where is it configured and when does it shine?",
        shortAnswer: "File -> Options -> Advanced -> Formulas -> Enable multi-threaded calculation (uses all CPU cores across independent dependency branches).",
        explanation: "Note: single-chain dependencies and legacy COM VBA UDFs cannot parallelize across cores.",
        level: "moderate"
      }
    ],
    noteText: "TOPIC 22: ENTERPRISE PERFORMANCE OPTIMIZATION\nAudit recalculation bottlenecks scientifically: purge CF rule bloat, remove volatile OFFSET/INDIRECT, share XMATCH columns, keep Automatic mode fast, and use Power Query/DAX above 200k rows."
  }
];
