// Data for Topics 0..11 of Excel Module 009_013: Function Architecture, Selection & Master Challenge

export const ARCH_TOPICS_PART_1 = [
  // 0
  {
    topicIndex: 0,
    badge: "Taxonomy Blueprint",
    title: "Complete Excel Function Taxonomy",
    subtitle:
      "Classify Excel's 500+ functions into deterministic functional families (Math/Trig, Statistical, Lookup/Reference, Dynamic Array, Text, Date/Time, Logical, Information, Database, Financial, Cube/Web).",
    modelTitle: "Twelve Functional Pillars Inside One Calculation Graph",
    modelBody:
      "Senior Excel architects organize functions by execution contract: scalar evaluators (ABS, ROUND), conditional aggregators (SUMIFS, AVERAGEIFS), coordinate/reference pointers (INDEX, XLOOKUP, ADDRESS), spill transformers (FILTER, SORT, WRAPROWS), and meta-programming combinators (LET, LAMBDA, MAP, REDUCE).",
    comparisonTable: {
      headers: ["Taxonomy Family", "Core Signatures", "Primary Workload", "Sheet Tab"],
      rows: [
        ["Math & Aggregation", "SUM, SUMPRODUCT, ROUND, MOD, AGGREGATE", "Deterministic numeric totals & rounding", "1_Architecture_Matrix"],
        ["Lookup & Reference", "XLOOKUP, XMATCH, INDEX, HLOOKUP, ADDRESS", "Relational joins & 2D grid coordinates", "1_Architecture_Matrix"],
        ["Dynamic Arrays & Functional", "FILTER, SORT, UNIQUE, LET, LAMBDA, MAP", "Whole-table spills & reusable UDFs", "2_Legacy_vs_Modern_Refactor"],
        ["Information & Logic", "IFS, SWITCH, IFNA, ISBLANK, ISFORMULA", "Branch routing & error containment", "2_Legacy_vs_Modern_Refactor"],
        ["Financial & Cube/DB", "XNPV, XIRR, DSUM, CUBEVALUE", "Cash-flow discounting & OLAP cubes", "1_Architecture_Matrix"]
      ]
    },
    patternTitle: "Taxonomy-Driven Formula Design",
    optimalFormula: "=LET(filtered, FILTER(tbl, tbl[Active]=TRUE), SORT(CHOOSECOLS(filtered, 1, 4), 2, -1))",
    antiPattern: "Using nested VLOOKUP + manual copy-paste + AutoFilter across static sheets",
    patternNote: "Combine Spill Transformers (FILTER/CHOOSECOLS) with Sorting and LET variable binding so one cell governs the full output range.",
    pitfalls: [
      "Choosing Text or Math workarounds when a dedicated Lookup or Dynamic Array function already solves it natively.",
      "Using deprecated compatibility functions (STDEV, VAR, VLOOKUP without exact flag) in modern Excel 365 audits."
    ],
    standards: [
      "Document primary function families per workbook module in a dedicated Model Map sheet.",
      "Prefer non-volatile modern functions (XLOOKUP, XMATCH, TEXTSPLIT, SORT) when Excel 365 compatibility is confirmed."
    ],
    sheetName: "1_Architecture_Matrix",
    questions: [
      {
        question: "Why should Excel functions be grouped by Return Shape (Scalar vs Reference vs Dynamic Array) in enterprise taxonomy?",
        shortAnswer: "Return shape determines spill behavior, volatility propagation, and downstream composability inside LET/LAMBDA.",
        explanation: "Reference functions like INDEX() can form range bounds (INDEX:INDEX), dynamic arrays spill across cells automatically, and scalar aggregators collapse arrays to single values.",
        level: "moderate"
      },
      {
        question: "Which modern family replaces Ctrl+Shift+Enter multi-cell helper formulas?",
        shortAnswer: "Dynamic Array & Functional Helpers (FILTER, UNIQUE, SEQUENCE, MAP, BYROW).",
        explanation: "They calculate natively across full arrays from a single anchor formula.",
        level: "basic"
      },
      {
        question: "Compare Database (DSUM/DCOUNT) vs Conditional Aggregators (SUMIFS/COUNTIFS).",
        shortAnswer: "SUMIFS works cleanly in tables and drag-down rows without external criteria ranges, whereas DSUM supports complex OR criteria neatly.",
        explanation: "Choose SUMIFS for standard row-by-row reporting and FILTER+SUM or DSUM when OR/expression criteria tables are required.",
        level: "moderate"
      },
      {
        question: "Why is LET() categorized under Logical/Functional Engineering rather than Math?",
        shortAnswer: "LET defines local lexically-scoped variables to eliminate duplicate sub-expression evaluation inside formulas.",
        explanation: "It improves calculation speed and readability across any taxonomy family.",
        level: "basic"
      }
    ],
    noteText: "TOPIC 0: EXCEL FUNCTION TAXONOMY\nMap business requirements to Return Shape: Scalar, Reference Pointer, Dynamic Array Spill, or Functional Combinator."
  },

  // 1
  {
    topicIndex: 1,
    badge: "Quantitative Choice",
    title: "Mathematical vs Statistical Function Selection",
    subtitle:
      "Distinguish exact arithmetic/matrix functions (SUM, SUMPRODUCT, ROUND, SUBTOTAL, AGGREGATE) from probabilistic distribution functions (STDEV.S, STDEV.P, PERCENTILE.INC/.EXC, QUARTILE).",
    modelTitle: "Arithmetic Precision vs Inferential Sample Geometry",
    modelBody:
      "Mathematical functions compute exact sums, dot products, and modular divisions assuming full certainty. Statistical functions estimate population spread, quartiles, and confidence intervals—where confusing Sample (.S, n-1 Bessel correction) vs Population (.P, n) skews variance reports!",
    comparisonTable: {
      headers: ["Analytical Need", "Math Function", "Statistical Equivalent", "Critical Distinction"],
      rows: [
        ["Weighted Sum / Dot Product", "SUMPRODUCT(w, x) / SUM(w)", "SUMPRODUCT only", "Math dot product; not built into AVERAGEIFS"],
        ["Filtered Subtotaling", "AGGREGATE(9, 5, range)", "STDEV.S vs AGGREGATE(7,5,range)", "AGGREGATE skips hidden rows AND #N/A errors!"],
        ["Spread / Dispersion", "ABS / DEVSQ", "STDEV.S (Sample) vs STDEV.P (Pop)", "Never use STDEV() legacy ambiguous signature"],
        ["Threshold Rank", "LARGE / SMALL", "PERCENTILE.INC vs PERCENTILE.EXC", ".EXC strictly excludes 0th and 100th rank extremes"]
      ]
    },
    patternTitle: "Outlier-Safe Hidden-Row Statistical Summarization",
    optimalFormula: "=AGGREGATE(1, 7, tbl[Score])   // Option 7 ignores BOTH hidden rows and error cells!",
    antiPattern: "=AVERAGE(C2:C500)   // Fails completely with #N/A if even ONE cell holds an error or hidden row leaks in!",
    patternNote: "AGGREGATE(function_num, options) bridges arithmetic/statistics with enterprise error & visibility immunity.",
    pitfalls: [
      "Using STDEV.P when surveying only 50 of 5,000 customers—underestimates true standard deviation!",
      "Using COUNT() when expecting text IDs to be tallied (COUNT ignores text; use COUNTA() or COUNTIF())."
    ],
    standards: [
      "Always pair .S vs .P explicitly on sample vs census workbooks.",
      "Use SUBTOTAL(109, ...) or AGGREGATE(9, 5, ...) for filtered tables so grand totals update dynamically."
    ],
    sheetName: "1_Architecture_Matrix",
    questions: [
      {
        question: "When must you choose AGGREGATE(9, 7, range) instead of SUM(range)?",
        shortAnswer: "Whenever the column may contain filtered/hidden rows or upstream #N/A / #DIV/0! errors.",
        explanation: "Option 7 ignores both hidden rows and error values cleanly.",
        level: "moderate"
      },
      {
        question: "Why does COUNTIFS fail for weighted averages, while SUMPRODUCT succeeds?",
        shortAnswer: "COUNTIFS only counts rows; SUMPRODUCT multiplies element-wise weights by values in one pass.",
        explanation: "Weighted mean = SUMPRODUCT(weights, values) / SUM(weights).",
        level: "basic"
      },
      {
        question: "What is the practical difference between PERCENTILE.INC and PERCENTILE.EXC?",
        shortAnswer: ".INC interpolates across [0, 1] inclusive; .EXC operates strictly inside (0, 1) exclusive bounds.",
        explanation: "Statistical packages like R/SPSS sometimes align closer to .EXC for small sample quantiles.",
        level: "advanced"
      },
      {
        question: "Why does ROUND(2.5, 0) differ in Excel vs Python?",
        shortAnswer: "Excel rounds half away from zero (2.5 -> 3), whereas Python uses banker's rounding (2.5 -> 2).",
        explanation: "Always confirm financial rounding specifications during Python-in-Excel reconciliations.",
        level: "advanced"
      }
    ],
    noteText: "TOPIC 1: MATH VS STATISTICAL SELECTION\nUse .S for samples, .P for populations, SUMPRODUCT for weighted ratios, and AGGREGATE when hiding rows or skipping errors."
  },

  // 2
  {
    topicIndex: 2,
    badge: "Join Architecture",
    title: "Lookup vs Reference Function Selection",
    subtitle:
      "Select strategically between value extractors (XLOOKUP, INDEX-MATCH, VLOOKUP, HLOOKUP) and coordinate/reference engineers (OFFSET, INDIRECT, ADDRESS, ROW, CHOOSECOLS).",
    modelTitle: "Value Retrieval vs Dynamic Memory Pointers",
    modelBody:
      "Lookup functions return cell VALUES matching a search key. Reference functions construct or slice CELL ADDRESSES dynamically. The cardinal enterprise rule: NEVER deploy volatile INDIRECT or OFFSET merely to perform a dynamic lookup when non-volatile XLOOKUP, INDEX-XMATCH, or CHOOSE already resolves the coordinate!",
    comparisonTable: {
      headers: ["Requirement", "Optimal Choice", "Legacy Choice", "Volatility"],
      rows: [
        ["Vertical / Left / Reverse Join", "XLOOKUP(key, lk, ret, \"N/A\", 0, -1)", "INDEX + MATCH + IFNA", "Non-Volatile"],
        ["Horizontal Matrix Row Lookup", "XLOOKUP or HLOOKUP + MATCH", "HLOOKUP w/ hardcoded row int", "Non-Volatile"],
        ["Dynamic Sheet Selection (3-5 tabs)", "CHOOSE(idx, S1!A1, S2!A1)", "INDIRECT(name&\"!A1\")", "CHOOSE Non-Volatile!"],
        ["Sliding Dynamic Window Sum", "INDEX:INDEX or TAKE/DROP", "OFFSET(anchor, r, c, h, w)", "INDEX Non-Volatile!"]
      ]
    },
    patternTitle: "Replacing Volatile Sheet Indirects with CHOOSE + XLOOKUP",
    optimalFormula: "=XLOOKUP(A2, CHOOSE(B2, North!A:A, South!A:A), CHOOSE(B2, North!C:C, South!C:C), \"Missing\")",
    antiPattern: "=VLOOKUP(A2, INDIRECT(B2&\"!A:C\"), 3, FALSE)   // Recalculates entire workbook on EVERY keystroke!",
    patternNote: "CHOOSE(index, ref1, ref2...) dynamically routes references cleanly without INDIRECT volatility.",
    pitfalls: [
      "Hardcoding col_index_num = 4 in VLOOKUP—silently breaks when inserting columns.",
      "Using INDIRECT for simple closed-set tab routing—cripples recalculation on 20k+ row sheets."
    ],
    standards: [
      "Default to XLOOKUP on Excel 365/2021+ models; use INDEX-XMATCH when strict legacy pre-365 compatibility is required."
    ],
    sheetName: "2_Legacy_vs_Modern_Refactor",
    questions: [
      {
        question: "Why does INDEX(B2:B50, MATCH(k, A2:A50, 0)) resist column insertions better than VLOOKUP?",
        shortAnswer: "It binds the return column range B2:B50 directly instead of counting static column offsets.",
        explanation: "Inserting columns updates B2:B50 cleanly via Excel's dependency tracking.",
        level: "basic"
      },
      {
        question: "Why is XLOOKUP search_mode = -1 faster or cleaner for getting the latest log date?",
        shortAnswer: "Search mode -1 scans bottom-to-top in one call, immediately returning the newest transaction matching an ID.",
        explanation: "Replaces multi-step MAXIFS + index lookups cleanly.",
        level: "moderate"
      },
      {
        question: "When is INDIRECT legitimately unavoidable?",
        shortAnswer: "Only when users dynamically select from dozens of arbitrary externally named tabs via dropdown.",
        explanation: "Even then, Power Query consolidation usually beats INDIRECT cleanly.",
        level: "advanced"
      },
      {
        question: "Can VLOOKUP or HLOOKUP look leftward / upward?",
        shortAnswer: "No. Both require keys in the first column/row; use XLOOKUP or INDEX-MATCH for arbitrary directions.",
        explanation: "Symmetric design in XLOOKUP eliminates directional locks.",
        level: "basic"
      }
    ],
    noteText: "TOPIC 2: LOOKUP VS REFERENCE SELECTION\nPrefer XLOOKUP / INDEX-MATCH over VLOOKUP/HLOOKUP, and replace INDIRECT/OFFSET with CHOOSE or INDEX:INDEX whenever possible."
  },

  // 3
  {
    topicIndex: 3,
    badge: "Aggregation Engine",
    title: "Aggregation vs Conditional Aggregation",
    subtitle:
      "Compare unconditional totals (SUM, AVERAGE, COUNT) against multi-criteria conditional engines (SUMIFS, COUNTIFS, MAXIFS, GROUPBY, SUMPRODUCT, DSUM).",
    modelTitle: "Single-Pass Aggregations vs Vectorized Predicate Filtering",
    modelBody:
      "SUMIFS and COUNTIFS are compiled C++ engines optimized for simple AND predicates across matched-length ranges. However, they fail on computed columns (e.g., UnitPrice * Qty > 5000 without a helper column) or mixed OR logic—that is where SUMPRODUCT, FILTER + SUM, or Excel 365 GROUPBY/PIVOTBY take over!",
    comparisonTable: {
      headers: ["Condition Type", "Recommended Approach", "Why?", "Constraint"],
      rows: [
        ["Multiple AND criteria", "SUMIFS(sum_r, c1_r, v1, c2_r, v2)", "Fastest native Excel aggregation", "Ranges MUST share identical size"],
        ["OR criteria across same col", "SUM(SUMIFS(val, branch, {\"East\",\"West\"}))", "Compact array criteria sum", "Wrap outer SUM() around array return!"],
        ["Calculated row expression", "SUM(FILTER(price*qty, flag=\"OK\", 0))", "Avoids intermediate helper column", "Excel 365 dynamic arrays"],
        ["Full Dynamic Summary Table", "GROUPBY(row_fields, vals, SUM)", "Produces sorted multi-col group totals", "Replaces simple summary PivotTables"]
      ]
    },
    patternTitle: "Array-Criteria OR Aggregation vs Legacy Double SUMIFS",
    optimalFormula: "=SUM(SUMIFS(tbl[Rev], tbl[Branch], {\"Barrackpore\",\"Kolkata\"}))",
    antiPattern: "=SUMIFS(tbl[Rev], tbl[Branch], \"Barrackpore\") + SUMIFS(tbl[Rev], tbl[Branch], \"Kolkata\") + ...",
    patternNote: "Passing an inline horizontal array constant inside SUMIFS computes per-branch sums, which outer SUM() collapses cleanly.",
    pitfalls: [
      "Forgetting the outer SUM() around SUMIFS(..., {\"A\",\"B\"})—otherwise it spills two separate cells instead of one grand total!",
      "Mismatched range lengths inside SUMIFS (B2:B100 vs C2:C99) -> raises #VALUE! instantly."
    ],
    standards: [
      "Always pair structured Excel Table column references (tbl[Rev], tbl[Branch]) inside SUMIFS so range lengths remain locked together."
    ],
    sheetName: "4_Enterprise_Capstone_Data",
    questions: [
      {
        question: "Why does SUMIFS(A2:A10, B2:B11, \"Q1\") raise #VALUE!?",
        shortAnswer: "All criteria ranges and sum_range inside SUMIFS must have identical row/column dimensions.",
        explanation: "A2:A10 has 9 rows while B2:B11 has 10 rows.",
        level: "basic"
      },
      {
        question: "How do you sum Sales where Quantity * Price > 10000 without adding a helper column?",
        shortAnswer: "Use SUMPRODUCT((Qty * Price > 10000) * (Qty * Price)) or SUM(FILTER(Qty*Price, Qty*Price>10000, 0)).",
        explanation: "SUMIFS only inspects raw cell ranges, not inline computed expressions.",
        level: "moderate"
      },
      {
        question: "What does Excel 365's GROUPBY() offer over a manual list of UNIQUE + SUMIFS?",
        shortAnswer: "One formula produces headers, sorted distinct labels, totals, and grand totals simultaneously.",
        explanation: "Acts as a live formula-driven Pivot Table.",
        level: "moderate"
      },
      {
        question: "Why wrap SUM() around SUMIFS(val, cat, {\"A\",\"B\"})?",
        shortAnswer: "Because SUMIFS with an array criterion spills one sum per element; outer SUM collapses them into a scalar.",
        explanation: "Works cleanly across both desktop 365 and legacy CSE arrays.",
        level: "basic"
      }
    ],
    noteText: "TOPIC 3: AGGREGATION VS CONDITIONAL AGGREGATION\nUse SUMIFS for simple AND criteria; SUMPRODUCT/FILTER for computed row expressions; wrap SUM() around array OR constants."
  },

  // 4
  {
    topicIndex: 4,
    badge: "Modern Array Paradigm",
    title: "Traditional Functions vs Dynamic Arrays",
    subtitle:
      "Understand how Excel's modern calculation engine spills results automatically from a single cell (# spill operator) vs legacy Ctrl+Shift+Enter (CSE) single-cell dragging.",
    modelTitle: "One Anchor Formula Drives an Elastic Output Grid",
    modelBody:
      "Traditional Excel formulas were scalar: one formula lived in each row and broke whenever data expanded past dragged rows. Dynamic Arrays turn the formula bar into a matrix transformation pipeline (FILTER, SORT, UNIQUE, VSTACK, CHOOSECOLS), accessed downstream cleanly with the # spill reference operator (e.g., =COUNTA(E2#)).",
    comparisonTable: {
      headers: ["Dimension", "Traditional Pre-365", "Dynamic Arrays (365 / 2021+)", "Impact"],
      rows: [
        ["Formula Footprint", "Copied down 10,000 rows", "Single formula in top-left cell", "Zero formula mismatch errors!"],
        ["Array Entry", "Ctrl + Shift + Enter ({...})", "Normal Enter", "No accidental CSE strip on edit"],
        ["Elastic Growth", "Fails silently past dragged rows", "Auto-expands / shrinks spill range", "Eliminates stale trailing reports"],
        ["Downstream Reference", "Fixed bounds ($F$2:$F$100)", "Spill operator F2#", "Auto-tracks exact spilled size"]
      ]
    },
    patternTitle: "Dynamic Filtered Leaderboard with Spill Reference (#)",
    optimalFormula: "=SORT(FILTER(A3:I10, B3:B10=\"Kolkata HQ\", \"None\"), 9, -1)",
    antiPattern: "Dragging 8 separate INDEX-SMALL-IF-ROW arrays across columns A:I with Ctrl+Shift+Enter",
    patternNote: "A single formula in cell K3 filters matching rows and sorts descending by Net Revenue (col 9).",
    pitfalls: [
      "Placing headers or notes inside the spill path—causes #SPILL! obstruction error!",
      "Placing Dynamic Array formulas inside formatted Excel Tables (Ctrl+T)—Tables strictly forbid multi-cell spills (#SPILL!)."
    ],
    standards: [
      "Keep Excel Tables for raw input storage and place Dynamic Array spill reports on clean analysis ranges referencing Table columns."
    ],
    sheetName: "2_Legacy_vs_Modern_Refactor",
    questions: [
      {
        question: "What causes the #SPILL! error in Excel 365?",
        shortAnswer: "Non-empty cells (even a stray space), merged cells, or an Excel Table structure blocking the formula's output rectangle.",
        explanation: "Clear obstructing cells or move the spill formula outside any structured Ctrl+T table.",
        level: "basic"
      },
      {
        question: "What does the hash symbol # do in =SUM(E2#)?",
        shortAnswer: "It dynamically references the entire active spill range anchored at cell E2.",
        explanation: "Whether E2 spills 3 rows or 300 rows, E2# adjusts automatically.",
        level: "basic"
      },
      {
        question: "Why can you NOT put =UNIQUE(tbl[Branch]) inside a column of an Excel Table?",
        shortAnswer: "Structured Excel Tables require row-by-row uniform records and disallow dynamic array spilling inside table columns.",
        explanation: "Place spill outputs in a clean worksheet cell beside or on a summary tab.",
        level: "moderate"
      },
      {
        question: "What does the @ implicit intersection operator indicate when opening older workbooks in Excel 365?",
        shortAnswer: "It forces Excel 365 to evaluate the legacy expression as a single-cell scalar rather than spilling an array.",
        explanation: "Preserves backward compatibility during automated file upgrades.",
        level: "advanced"
      }
    ],
    noteText: "TOPIC 4: TRADITIONAL VS DYNAMIC ARRAYS\nSingle anchor cell + # spill reference removes copy-down drift; watch #SPILL! inside Excel Tables."
  },

  // 5
  {
    topicIndex: 5,
    badge: "Summary Decision",
    title: "Formula vs Pivot Table Decision Framework",
    subtitle:
      "Decide objectively when interactive Pivot Tables + Slicers beat custom SUMIFS/GROUPBY formula grids—and when bespoke financial statement layouts demand formulas instead.",
    modelTitle: "Interactive Exploration Speed vs Custom Row Layout Control",
    modelBody:
      "Pivot Tables aggregate 500,000 rows in milliseconds with drag-and-drop slicing, yet enforce rigid tabular groupings and require Refresh. Formulas recalculate instantaneously in real-time and support asymmetric custom lines (e.g., EBITDA % Margin between custom P&L headers), making them indispensable for formatted statutory models.",
    comparisonTable: {
      headers: ["Criterion", "Choose Pivot Table", "Choose Formulas (SUMIFS / GROUPBY)"],
      rows: [
        ["Real-time Auto Recalc", "No (requires Data -> Refresh All)", "YES (instant calculation on cell edit)"],
        ["Ad-hoc Slicing & Grouping", "Excellent (drag columns/dates/slicers)", "Requires rebuilding dashboard logic"],
        ["Custom Asymmetric P&L Rows", "Rigid (hard to interleave custom ratios)", "Complete visual & math freedom"],
        ["Maintenance & Audit Risk", "Very low (zero cell-level formula bugs)", "High if copied unevenly across grids"]
      ]
    },
    patternTitle: "Hybrid Pattern: Pivot Cache Feeds Clean KPI Formulas via GETPIVOTDATA or Dynamic Groupings",
    optimalFormula: "=GROUPBY(tbl[Branch], tbl[NetRevenue], SUM, 3, 0)   // Real-time Pivot alternative in 365!",
    antiPattern: "Building 400 manual SUMIFS cells across 20 branches x 20 categories when an ad-hoc summary is all users need",
    patternNote: "Consider Excel 365 GROUPBY/PIVOTBY when you need Pivot aggregation WITHOUT forgetting to press Refresh.",
    pitfalls: [
      "Sending a Pivot Table report after editing source rows WITHOUT hitting Refresh All—stale numbers cause executive audit errors!",
      "Using formulas where an interactive multi-dimension exploration tool is requested."
    ],
    standards: [
      "Enable 'Refresh data when opening the file' on Pivot Tables, or use VBA/Power Automate Refresh where strict real-time updates matter."
    ],
    sheetName: "1_Architecture_Matrix",
    questions: [
      {
        question: "State the biggest operational risk of Pivot Tables compared to SUMIFS formulas.",
        shortAnswer: "Pivot Tables read from a cached snapshot and do NOT auto-update immediately when source cells change until refreshed.",
        explanation: "Use Workbook_Open / Worksheet_Activate refresh or formulas if instantaneous updates are mandatory.",
        level: "basic"
      },
      {
        question: "Why do financial controllers prefer formulas over Pivot Tables for statutory Balance Sheets & P&Ls?",
        shortAnswer: "Custom line spacing, mixed sub-calculations (EBITDA Margin = EBITDA/Sales), and strict row ordering.",
        explanation: "Pivot Tables struggle with arbitrary asymmetric row mathematics.",
        level: "moderate"
      },
      {
        question: "How does Excel 365's GROUPBY() bridge Pivot Tables and Formulas?",
        shortAnswer: "It calculates dynamically like a formula (auto-recalcs on edit) while aggregating & sorting groups like a Pivot Table.",
        explanation: "Eliminates manual Refresh risk on simple group summaries.",
        level: "moderate"
      },
      {
        question: "When does GETPIVOTDATA become brittle vs helpful?",
        shortAnswer: "Helpful when extracting named Pivot totals safely; brittle (returns #REF!) if referenced field items are collapsed or filtered out.",
        explanation: "Always wrap GETPIVOTDATA in IFERROR if dashboard slicers can hide rows.",
        level: "advanced"
      }
    ],
    noteText: "TOPIC 5: FORMULA VS PIVOT TABLE\nPivot = fast ad-hoc slicing (needs Refresh); Formula = instant recalc & custom financial layouts; GROUPBY bridges both."
  },

  // 6
  {
    topicIndex: 6,
    badge: "ETL Architecture",
    title: "Formula vs Power Query Decision Framework",
    subtitle:
      "Recognize when upstream ETL reshaping (multi-file CSV combine, unpivoting columns, messy text cleaning, table merges) belongs in Power Query M rather than worksheet formulas.",
    modelTitle: "Extract-Transform-Load Before the Grid vs Live Grid Math",
    modelBody:
      "Worksheet formulas should compute business metrics on clean tables—NEVER parse messy upstream imports across 15 helper columns! Power Query cleans, unpivots, merges 50 monthly CSVs, casts types, and outputs one lightweight normalized table so downstream Excel formulas stay minimal and fast.",
    comparisonTable: {
      headers: ["Task", "Power Query (M)", "Worksheet Formulas", "Verdict"],
      rows: [
        ["Combine 24 monthly CSVs", "Folder connector + Combine (1 step)", "Impossible cleanly without VBA", "Power Query 100%"],
        ["Unpivot wide monthly columns", "Unpivot Other Columns (2 clicks)", "Complex TOCOL/INDEX formulas", "Power Query"],
        ["Large left/merge lookup (500k rows)", "Hash Join Merge before load", "Slow O(n) XLOOKUP across grid", "Power Query Merge!"],
        ["Interactive What-If sensitivity cell", "Requires manual Refresh", "Instant recalc slider/cell", "Worksheet Formula!"]
      ]
    },
    patternTitle: "Upstream Power Query Normalization Feeds Simple Downstream KPI Formulas",
    optimalFormula: "Power Query ETL (Folder -> Clean -> Merge -> Load Table)  ==>  =SUMIFS(CleanSales[Amt], ...)",
    antiPattern: "Importing raw CSVs + creating 12 helper columns with TRIM, SUBSTITUTE, LEFT, MID, VALUE, and VLOOKUP",
    patternNote: "Offload heavy string wrangling and large multi-table joins into Power Query so the Excel grid stays clean and fast.",
    pitfalls: [
      "Rebuilding ETL pipelines with fragile nested MID/SEARCH text formulas across 100,000 rows.",
      "Putting interactive What-If input assumptions inside Power Query instead of leaving live driver cells on the Excel sheet."
    ],
    standards: [
      "Separate ETL (Power Query) cleanly from What-If Financial Calculations (Grid Formulas)."
    ],
    sheetName: "1_Architecture_Matrix",
    questions: [
      {
        question: "Why is Unpivoting wide monthly sheets better done in Power Query than formulas?",
        shortAnswer: "Power Query converts dynamic arbitrary month columns into normalized Date/Value rows in one click with schema resilience.",
        explanation: "Downstream PivotTables and SUMIFS instantly consume unpivoted tall tables.",
        level: "basic"
      },
      {
        question: "How does Power Query reduce Excel workbook file size and CPU lag?",
        shortAnswer: "Transformed static data replaces millions of live recalculating text/lookup cells on every sheet edit.",
        explanation: "Formulas only run on the compact final output table.",
        level: "moderate"
      },
      {
        question: "When should you NOT replace a formula with Power Query?",
        shortAnswer: "When users expect instant recalculation as they tweak What-If driver inputs without hitting Refresh.",
        explanation: "Live interactive calculators belong in worksheet formulas.",
        level: "basic"
      },
      {
        question: "Explain Power Query Query Folding in performance architecture.",
        shortAnswer: "Pushing filters/joins directly back to SQL/database servers before pulling compact rows into Excel.",
        explanation: "Dramatically accelerates enterprise database reporting.",
        level: "advanced"
      }
    ],
    noteText: "TOPIC 6: FORMULA VS POWER QUERY\nPower Query = Repeatable ETL (merge files, clean strings, unpivot); Grid Formulas = instant What-If math."
  },

  // 7
  {
    topicIndex: 7,
    badge: "BI Data Modeling",
    title: "Formula vs DAX Decision Framework",
    subtitle:
      "Compare single-table worksheet formulas against Power Pivot's relational VertiPaq star-schema engine, row/filter context (CALCULATE), and million-row Time Intelligence.",
    modelTitle: "Flat Grid Lookup Constraints vs Relational Columnar Compression",
    modelBody:
      "Standard Excel sheets slow to a crawl above 300,000 VLOOKUP rows and hit the 1,048,576 row wall. Power Pivot + DAX compresses tens of millions of rows in RAM (~10x smaller files), links Fact & Dimension tables via 1-to-many relationships without VLOOKUP, and computes Year-over-Year growth via CALCULATE filter context.",
    comparisonTable: {
      headers: ["Dimension", "Excel Grid Formulas", "Power Pivot + DAX"],
      rows: [
        ["Row Capacity", "Up to ~200k usable (<1.04M max)", "10M–100M+ rows compressed in RAM!"],
        ["Cross-Table Joins", "VLOOKUP / XLOOKUP copy-down columns", "Star-Schema Relationships (zero helper cols)"],
        ["Time Intelligence", "Complex SUMIFS date bracketing", "Built-in SAMEPERIODLASTYEAR / TOTALYTD"],
        ["Cell-Level Flexibility", "Arbitrary single-cell math anywhere", "Columnar measures aggregated over tables"]
      ]
    },
    patternTitle: "Star-Schema DAX Measure Replacing Slow Cross-Sheet SUMIFS",
    optimalFormula: "YoY Growth % := DIVIDE([Total Sales] - CALCULATE([Total Sales], SAMEPERIODLASTYEAR('Date'[Date])), CALCULATE([Total Sales], SAMEPERIODLASTYEAR('Date'[Date])))",
    antiPattern: "50,000 rows of =IFERROR((SUMIFS(...)-SUMIFS(...))/SUMIFS(...), 0)",
    patternNote: "A single DAX measure evaluates dynamically across Year, Quarter, Month, Branch, and Product slicers at sub-second speed.",
    pitfalls: [
      "Using VLOOKUP to flatten 10 lookup attributes into a 500k-row Fact table instead of creating Power Pivot Relationships.",
      "Writing explicit =A/B divisions in DAX instead of error-safe DIVIDE(A, B, 0)."
    ],
    standards: [
      "Model star schemas cleanly (Fact tables linked to Date/Branch/Product Dimensions) and avoid bidirectional filters unless verified."
    ],
    sheetName: "1_Architecture_Matrix",
    questions: [
      {
        question: "Why does Power Pivot + DAX make a workbook SMALLER than raw Excel formula grids?",
        shortAnswer: "VertiPaq uses columnar dictionary compression, often shrinking raw CSV data by 5x–10x while eliminating copied formulas.",
        explanation: "Repeated branch names and dates compress down to tiny integer dictionary codes.",
        level: "moderate"
      },
      {
        question: "Compare DAX CALCULATE() against Excel's SUMIFS().",
        shortAnswer: "Both apply filter predicates, but CALCULATE works across related star-schema tables, modifies active slicer contexts, and nests arbitrary KPI measures.",
        explanation: "CALCULATE is the foundational filter-context modifier in DAX/Power BI.",
        level: "moderate"
      },
      {
        question: "Why prefer DIVIDE(a, b, 0) over a / b in DAX measures?",
        shortAnswer: "DIVIDE handles divide-by-zero cleanly in the VertiPaq engine without IF(b=0...) boilerplate.",
        explanation: "Cleaner and often faster in DAX query plans.",
        level: "basic"
      },
      {
        question: "When are Excel formulas STILL better than DAX?",
        shortAnswer: "Custom small-scale financial projections (DCF, debt corkscrews, row-by-row circular interest checks) where cell coordinates govern logic.",
        explanation: "DAX has no concept of 'cell E14 above E15' easily without index columns.",
        level: "moderate"
      }
    ],
    noteText: "TOPIC 7: FORMULA VS DAX\nDAX excels at 1M+ row Star Schemas, Year-over-Year Time Intelligence, and 10x VertiPaq RAM compression."
  },

  // 8
  {
    topicIndex: 8,
    badge: "Desktop Automation",
    title: "Formula vs VBA Decision Framework",
    subtitle:
      "Establish clear boundaries between declarative worksheet formulas and imperative VBA macros (file I/O, PDF batch exporting, UserForms, event hooks, ADODB SQL).",
    modelTitle: "Pure Reactive Calculation vs Imperative Side-Effects",
    modelBody:
      "Formulas are strictly side-effect free: they can NEVER send an email, save a PDF, rename a folder, or loop over 50 closed workbooks! VBA (Visual Basic for Applications) handles Windows OS & desktop Excel automation. Conversely, writing slow VBA For loops or UDFs just to do work native SUMIFS/XLOOKUP already solves is a major anti-pattern!",
    comparisonTable: {
      headers: ["Capability", "Excel Formulas", "VBA Macros (.xlsm)"],
      rows: [
        ["Real-Time Cell Math", "Best (native C++ parallel recalc)", "Slower (VBA UDFs run single-threaded/slow COM bridge)"],
        ["File Export / PDF / Folders", "Impossible (no side effects)", "Full Windows COM & FileSystemObject control"],
        ["Custom Dialog UI / Validation", "Data Validation only", "Interactive VBA UserForms & Event Hooks"],
        ["Security & Portability", "Zero macro warning (.xlsx)", "Blocked by default on web / strict IT emails (.xlsm)"]
      ]
    },
    patternTitle: "Native Formulas for Math, Thin VBA ONLY for Orchestration",
    optimalFormula: "Sheet formulas compute totals; concise VBA exports PDFs & loops branch printouts via ExportAsFixedFormat",
    antiPattern: "Writing a 40-line VBA Function MyVLookup(...) looping cells one-by-one inside thousands of rows",
    patternNote: "Reserve VBA strictly for actions formulas cannot perform (file/UI/OS integration), keeping calculation inside native formulas.",
    pitfalls: [
      "Replacing native SUMIFS/XLOOKUP with custom VBA UDFs—causes 20x–100x slower recalculation across rows.",
      "Deploying .xlsm macros for Excel Online / SharePoint users—VBA does NOT execute in Excel for the Web!"
    ],
    standards: [
      "Turn off Application.ScreenUpdating and Application.Calculation during bulk VBA loops, then restore cleanly in error handlers."
    ],
    sheetName: "1_Architecture_Matrix",
    questions: [
      {
        question: "Why are native formulas usually 10x–100x faster than custom VBA UDFs across 10,000 rows?",
        shortAnswer: "Native functions execute in compiled multi-threaded C++, whereas every VBA UDF call pays COM marshaling overhead cell-by-cell.",
        explanation: "Use native formulas or LAMBDA instead of VBA UDFs whenever possible.",
        level: "moderate"
      },
      {
        question: "Give 3 valid tasks where VBA is required over formulas.",
        shortAnswer: "Batch exporting per-branch PDF reports, interactive UserForm data entry, and querying local SQL/ADODB databases automatically.",
        explanation: "Formulas cannot mutate files, format UI, or trigger external OS actions.",
        level: "basic"
      },
      {
        question: "What critical limitation blocks VBA in modern Microsoft 365 web teams?",
        shortAnswer: "VBA macros do NOT run in Excel for the Web (browser/cloud); use Office Scripts for web/Power Automate workflows.",
        explanation: "Verify user environment (Desktop Windows vs Web/Mac) before authoring VBA.",
        level: "basic"
      },
      {
        question: "Why prefer Excel 365 LAMBDA over VBA UDFs for reusable custom math?",
        shortAnswer: "LAMBDA stays inside a secure macro-free .xlsx file, runs natively on Excel Web, and avoids macro trust warnings.",
        explanation: "Huge governance advantage in corporate IT environments.",
        level: "moderate"
      }
    ],
    noteText: "TOPIC 8: FORMULA VS VBA\nNever replicate SUMIFS/XLOOKUP in slow VBA UDFs; reserve VBA for desktop OS/PDF/UI side-effects (.xlsm)."
  },

  // 9
  {
    topicIndex: 9,
    badge: "Cloud Automation",
    title: "Formula vs Office Scripts Decision Framework",
    subtitle:
      "Determine when cloud-native TypeScript Office Scripts + Power Automate cloud flows should orchestrate multi-workbook formatting, API sync, and unattended batch updates in Excel Online.",
    modelTitle: "Headless Cloud Orchestration on SharePoint/OneDrive",
    modelBody:
      "Office Scripts (TypeScript running in Excel for the Web) replace VBA specifically for SharePoint/OneDrive cloud automation. Paired with Power Automate, Office Scripts run on a schedule (e.g., 8:00 AM every Monday) to clean incoming Teams CSVs, refresh formatting, and trigger notifications—even while your PC is turned off!",
    comparisonTable: {
      headers: ["Dimension", "Formulas", "VBA (Desktop)", "Office Scripts (Cloud TypeScript)"],
      rows: [
        ["Runs Unattended in Cloud?", "Yes (live in sheet)", "No (needs open Desktop PC)", "YES (via Power Automate schedule)"],
        ["Excel for Web Support", "Full support", "NOT supported", "Full native support!"],
        ["Language / Ecosystem", "Excel Formula / LAMBDA", "VB6 (Windows COM)", "TypeScript + Power Automate JSON"],
        ["Best Workload", "Reactive KPI calculations", "Desktop PDF/COM printers", "Scheduled SharePoint ETL & batch formatting"]
      ]
    },
    patternTitle: "Power Automate -> Office Script Writes Clean Data -> Sheet Formulas Recalculate KPIs",
    optimalFormula: "function main(workbook: ExcelScript.Workbook) { /* Write rows in batch setValues() */ }",
    antiPattern: "Reading/writing cell-by-cell inside a TypeScript loop (triggers thousands of network roundtrips in Excel Online!)",
    patternNote: "Always read and write 2D arrays in bulk using getValues() / setValues() inside Office Scripts.",
    pitfalls: [
      "Calling getRange().getValue() inside a 1,000-iteration loop in Office Scripts—creates extreme web latency!",
      "Expecting Office Scripts to access your local C:\\Users\\ hard drive—scripts run sandboxed in Microsoft cloud."
    ],
    standards: [
      "Batch array reads/writes via getUsedRange().getValues() and setValues(), keeping business math in clean worksheet formulas."
    ],
    sheetName: "1_Architecture_Matrix",
    questions: [
      {
        question: "Why would an enterprise migrate scheduled reporting scripts from VBA to Office Scripts?",
        shortAnswer: "To run headless cloud schedules on SharePoint/OneDrive via Power Automate without keeping a desktop machine logged in.",
        explanation: "VBA cannot execute inside Excel for the Web or Power Automate cloud flows.",
        level: "basic"
      },
      {
        question: "What causes slow Office Script performance and how is it fixed?",
        shortAnswer: "Calling cell-by-cell API methods inside loops causes network roundtrips; fix by pulling and pushing entire 2D ranges via getValues()/setValues().",
        explanation: "Batch array operations reduce execution time from minutes to under 1 second.",
        level: "moderate"
      },
      {
        question: "Can Office Scripts run arbitrary external HTTP calls or local C:\\ drive writes directly?",
        shortAnswer: "Cloud Office Scripts run sandboxed (no local drive access); external API calls are orchestrated securely through Power Automate HTTP connectors.",
        explanation: "Strict cloud security boundary.",
        level: "moderate"
      },
      {
        question: "When are Excel formulas preferable over an Office Script?",
        shortAnswer: "Whenever live recalculation in response to user edits is needed rather than scheduled batch transformation.",
        explanation: "Formulas are reactive; Office Scripts are imperative runs.",
        level: "basic"
      }
    ],
    noteText: "TOPIC 9: FORMULA VS OFFICE SCRIPTS\nUse TypeScript Office Scripts + Power Automate for scheduled SharePoint/OneDrive cloud jobs; batch with getValues()/setValues()."
  },

  // 10
  {
    topicIndex: 10,
    badge: "Next-Gen Data Science",
    title: "Formula vs Python Decision Framework",
    subtitle:
      "Evaluate when native Excel formulas (LET, XLOOKUP, SUMIFS) outperform Python in Excel (=PY(...)) vs when pandas, scikit-learn, scipy, and regex make Python indispensable.",
    modelTitle: "Local Microsecond Grid Recalc vs Azure Cloud Data Science Engine",
    modelBody:
      "Python in Excel (=PY) runs pandas, numpy, matplotlib, and scikit-learn natively inside secure Microsoft cloud containers. However, every =PY cell incurs cloud container latency and executes in row-major order! Therefore, NEVER use Python for basic arithmetic, VLOOKUPs, or daily totals—reserve Python for regex extraction, statistical regressions, clustering, and complex DataFrame pipelines!",
    comparisonTable: {
      headers: ["Workload", "Native Excel Formulas", "Python in Excel (=PY)", "Winner"],
      rows: [
        ["Basic Totals & Financial NPV", "Microseconds locally", "Cloud network latency", "Excel Formulas!"],
        ["Complex Regex Text Parsing", "REGEXEXTRACT (limited/new)", "Full Python re module", "Python (=PY)"],
        ["K-Means Clustering / ML Forecast", "Nearly impossible in formulas", "scikit-learn in 8 lines", "Python (=PY)"],
        ["Correlation Heatmap / Seaborn", "Manual conditional format", "seaborn.heatmap(df.corr())", "Python (=PY)"]
      ]
    },
    patternTitle: "Native Formulas for Core KPIs + Targeted =PY Data Science Models",
    optimalFormula: "=PY(df = xl(\"SalesTbl[#All]\", headers=True); df.groupby(\"Branch\")[\"NetRevenue\"].describe())",
    antiPattern: "Writing =PY(\"xl('A1') + xl('B1')\") inside 5,000 rows instead of =A1+B1",
    patternNote: "Keep Python invocations coarse-grained (pass whole Tables via xl(\"Table[#All]\") once rather than per-row =PY calls).",
    pitfalls: [
      "Spreading thousands of tiny =PY() formulas down table rows—triggers massive cloud recalculation throttling!",
      "Using Python datetime assumptions without converting pandas NaNs (fillna) cleanly back to Excel."
    ],
    standards: [
      "Invoke =PY() once over an entire Excel Table (xl(\"tbl[#All]\", headers=True)) and return summarized DataFrames or charts."
    ],
    sheetName: "1_Architecture_Matrix",
    questions: [
      {
        question: "Why should simple sums or lookups NEVER use Python in Excel (=PY)?",
        shortAnswer: "Native Excel formulas calculate locally in microseconds, whereas =PY executes remotely in cloud containers with latency overhead.",
        explanation: "Reserve =PY for analytical problems Excel formulas cannot easily express.",
        level: "basic"
      },
      {
        question: "Give 3 real-world problems where Python in Excel beats native formulas cleanly.",
        shortAnswer: "1) Statistical ML (clustering, ARIMA/logistic regression via scikit-learn), 2) Complex multi-group DataFrame pipelines via pandas, 3) Rich visual plots (violin/heatmaps via seaborn).",
        explanation: "Data science libraries compress hundreds of formula steps into clean readable Python.",
        level: "basic"
      },
      {
        question: "What is the golden performance rule when calling xl() inside =PY()?",
        shortAnswer: "Load entire tables in one coarse-grained =PY block (xl(\"tbl[#All]\", headers=True)) rather than copying =PY() down 10,000 rows.",
        explanation: "Vectorized pandas operations run once instead of 10,000 separate cell evaluations.",
        level: "moderate"
      },
      {
        question: "What happens if your workbook uses =PY() and is opened without internet connectivity?",
        shortAnswer: "Python formulas cannot recalculate offline without cloud service connectivity (cached values show until recalc).",
        explanation: "Always verify offline requirements before relying on =PY for mission-critical field tools.",
        level: "moderate"
      }
    ],
    noteText: "TOPIC 10: FORMULA VS PYTHON IN EXCEL\nKeep fast totals/lookups in native Excel; run coarse-grained =PY() blocks over full tables for pandas, regex, stats & ML."
  },

  // 11
  {
    topicIndex: 11,
    badge: "Recalculation Safety",
    title: "Volatile vs Non-Volatile Functions",
    subtitle:
      "Identify all 7 classic volatile Excel functions (OFFSET, INDIRECT, TODAY, NOW, RAND, RANDBETWEEN, INFO/CELL) and eliminate silent recalculation cascades.",
    modelTitle: "The Dirty-Chain Cascade Inside Excel's Dependency Tree",
    modelBody:
      "Normal (non-volatile) functions recalculate ONLY when one of their direct upstream precedent cells changes. **Volatile functions** ignore the dependency optimization—Excel marks them AND EVERY single downstream formula referencing them as 'dirty' on EVERY keystroke, edit, row insert, or sheet switch anywhere in the application!",
    comparisonTable: {
      headers: ["Volatile Function", "Why Designers Use It", "Hidden Performance Hazard", "Non-Volatile Replacement"],
      rows: [
        ["OFFSET()", "Dynamic expanding range / moving avg", "Recalculates entire dependency tree on ANY edit!", "INDEX:INDEX or Excel Table or TAKE/DROP"],
        ["INDIRECT()", "Dynamic sheet/range name text pointer", "Breaks formula auditing + volatile every edit", "CHOOSE(idx, Sheet1!A:A, Sheet2!A:A)"],
        ["TODAY() / NOW()", "Current date/time calculation", "Recalculates entire date tree continuously", "Put ONE TODAY() in Control!A1; link cleanly (or static log)"],
        ["RAND() / RANDBETWEEN()", "Test data / Monte Carlo", "Mutates all downstream models on every click!", "RANDARRAY() once + Paste Values, or dedicated Test tab"]
      ]
    },
    patternTitle: "Eliminating Volatile OFFSET Dynamic Ranges with Non-Volatile INDEX:INDEX",
    optimalFormula: "=SUM(INDEX($B:$B, 2):INDEX($B:$B, COUNTA($B:$B)))",
    antiPattern: "=SUM(OFFSET($B$2, 0, 0, COUNTA($B:$B)-1, 1))",
    patternNote: "Notice the colon : between two INDEX calls constructs an identical dynamic range with ZERO volatility!",
    pitfalls: [
      "Thinking volatile cells only slow themselves down—WRONG! Every downstream SUMIFS, XLOOKUP, or chart pointing at ONE OFFSET() cell ALSO becomes volatile and recalculates on every keystroke!",
      "Using RAND() across 10,000 rows without switching calculation mode or pasting values—makes values flicker unpredictably on every input."
    ],
    standards: [
      "Ban OFFSET() and INDIRECT() from large production financial models via code review.",
      "Centralize =TODAY() in a single Assumptions!B2 cell so downstream formulas track without sprinkling volatility."
    ],
    sheetName: "3_Performance_Volatility",
    questions: [
      {
        question: "List the major volatile functions in Excel.",
        shortAnswer: "OFFSET, INDIRECT, TODAY, NOW, RAND, RANDBETWEEN, RANDARRAY, and certain modes of CELL / INFO.",
        explanation: "Every edit in any open workbook forces volatile cells and their dependents to recalculate.",
        level: "basic"
      },
      {
        question: "Why does ONE OFFSET() feeding a summary table freeze a 50,000-row workbook?",
        shortAnswer: "All downstream formulas referencing that volatile cell inherit its recalculation cascade on every trivial cell edit.",
        explanation: "Non-volatile INDEX:INDEX completely eliminates idle recalculations.",
        level: "moderate"
      },
      {
        question: "Replace =OFFSET(B2, 0, 0, COUNTA(B:B)-1, 1) with a non-volatile equivalent.",
        shortAnswer: "=INDEX(B:B, 2):INDEX(B:B, COUNTA(B:B))  (or wrap column B inside a structured Excel Table tbl[Sales]!).",
        explanation: "Excel Tables automatically expand without volatility.",
        level: "moderate"
      },
      {
        question: "Is XLOOKUP volatile?",
        answer: "No!",
        shortAnswer: "No, XLOOKUP, INDEX, MATCH, SUMIFS, and FILTER are all 100% non-volatile.",
        explanation: "They recalculate strictly when upstream precedents change.",
        level: "basic"
      }
    ],
    noteText: "TOPIC 11: VOLATILE VS NON-VOLATILE\nVolatile functions (OFFSET, INDIRECT, TODAY, NOW, RAND) force dirty cascades every edit. Refactor OFFSET -> INDEX:INDEX and INDIRECT -> CHOOSE."
  }
];
