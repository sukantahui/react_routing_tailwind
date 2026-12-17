const questions = [
  {
    question: "What does HLOOKUP stand for and when should you choose it over VLOOKUP?",
    shortAnswer: "HLOOKUP stands for Horizontal Lookup; use it whenever lookup headers/keys run left-to-right across the TOP ROW of a table rather than down the leftmost column.",
    explanation: "Financial multi-year statements (FY 2021..FY 2026 across columns), quarterly scorecards (Q1..Q4), and horizontal commission tiers store lookup keys in Row 1 and return rows underneath.",
    hint: "VLOOKUP scans vertically down Col 1; HLOOKUP scans horizontally across Row 1.",
    level: "basic",
    codeExample: '=HLOOKUP("FY 2024", $A$3:$G$11, 6, FALSE)'
  },
  {
    question: "Explain all 4 arguments of =HLOOKUP(lookup_value, table_array, row_index_num, [range_lookup]).",
    shortAnswer: "1) Key to search in top row, 2) Table range starting at the header row, 3) 1-based row number to return downward, 4) FALSE (0) for exact match or TRUE (1, default) for approximate slab match.",
    explanation: "row_index_num is always measured relative to table_array (so Row 1 returns the header row itself, Row 2 returns the first row below the header).",
    hint: "Never confuse sheet row numbers with table-relative row_index_num!",
    level: "basic",
    codeExample: '=HLOOKUP(B14, $A$3:$G$11, 6, FALSE)'
  },
  {
    question: "What happens if you omit the 4th argument [range_lookup] in =HLOOKUP(\"FY 2024\", $A$3:$G$11, 6)?",
    shortAnswer: "Excel defaults [range_lookup] to TRUE (approximate match), assuming the top row is sorted ascending left-to-right—often returning the wrong column or #N/A on unsorted labels.",
    explanation: "Omitting the 4th parameter triggers binary search. Unless your horizontal top row contains sorted numeric/alphabetical brackets, ALWAYS write FALSE or 0.",
    hint: "Default is TRUE, NOT FALSE!",
    level: "basic",
    codeExample: '=HLOOKUP("FY 2024", $A$3:$G$11, 6, FALSE)'
  },
  {
    question: "When does HLOOKUP raise a #REF! error vs a #VALUE! error?",
    shortAnswer: "#REF! occurs when row_index_num is greater than the total rows in table_array; #VALUE! occurs when row_index_num is less than 1 (e.g., 0 or negative).",
    explanation: "For example, in a 9-row range $A$3:$G$11, row_index_num = 10 causes #REF!, whereas row_index_num = 0 causes #VALUE!.",
    hint: "Check valid bounds: 1 <= row_index_num <= ROWS(table_array).",
    level: "moderate",
    codeExample: '=HLOOKUP("FY 2024", $A$3:$G$11, 9, FALSE)'
  },
  {
    question: "Why can HLOOKUP NEVER search a row above its lookup row (the 'upward lookup limitation')?",
    shortAnswer: "HLOOKUP strictly requires the lookup keys to be the TOPMOST row of table_array and only extracts values from rows BELOW (row_index_num >= 1).",
    explanation: "Just as VLOOKUP cannot look left, HLOOKUP cannot return values above the key row. Use INDEX-MATCH or XLOOKUP whenever the return row sits above the key row.",
    hint: "XLOOKUP works on horizontal rows regardless of whether return_array is above or below lookup_array.",
    level: "moderate",
    codeExample: '=XLOOKUP("FY 2024", $B$3:$G$3, $B$2:$G$2)'
  },
  {
    question: "How do you protect an HLOOKUP formula against users inserting a new metric row inside the table?",
    shortAnswer: "Replace the hardcoded row_index_num integer with a dynamic MATCH(metric_name, colA_labels, 0) call.",
    explanation: "When someone inserts a row above EBITDA Earnings, static row_index_num = 6 starts returning the wrong metric, whereas MATCH(\"EBITDA Earnings\", $A$3:$A$11, 0) updates automatically to 7.",
    hint: "Combine HLOOKUP + MATCH just like VLOOKUP + MATCH.",
    level: "moderate",
    codeExample: '=HLOOKUP(B16, $A$3:$G$11, MATCH(C16, $A$3:$A$11, 0), FALSE)'
  },
  {
    question: "How does approximate match (TRUE) choose a column in a horizontal slab table with thresholds 0, 10, 25, 50, 100?",
    shortAnswer: "It finds the LARGEST threshold less than or equal to lookup_value—so 37 units matches column 25, and 9 units matches column 0.",
    explanation: "The top row thresholds MUST be sorted strictly ascending from left to right. If lookup_value is smaller than the leftmost threshold (e.g., -5), HLOOKUP returns #N/A.",
    hint: "Think 'step down to the qualified tier bracket'.",
    level: "moderate",
    codeExample: '=HLOOKUP(37, $B$3:$G$6, 2, TRUE)'
  },
  {
    question: "How can you drag one HLOOKUP formula vertically downward to extract rows 2, 3, 4, ... automatically?",
    shortAnswer: "Pass ROWS($A$1:A2) as the row_index_num argument.",
    explanation: "As the cell copies down, the relative end A2 increments to A3, A4, ..., making ROWS() evaluate to 2, 3, 4 sequentially without manual typing.",
    hint: "Keep the start of ROWS($A$1:A2) locked with $.",
    level: "moderate",
    codeExample: '=HLOOKUP($B$14, $A$3:$G$11, ROWS($A$1:A2), FALSE)'
  },
  {
    question: "Why does HLOOKUP return #N/A when searching numeric 2024 against a top row containing \"2024\" stored as text?",
    shortAnswer: "Excel treats text '2024' and number 2024 as incompatible data types in Exact Match (FALSE) mode.",
    explanation: "Normalize both sides—either convert headers to true numbers/strings consistently, or coerce text key via \"\"&A1 / VALUE(A1).",
    hint: "Right-aligned numbers vs left-aligned text in Excel headers!",
    level: "basic",
    codeExample: '=HLOOKUP(TEXT(B14,"0"), $A$3:$G$11, 6, FALSE)'
  },
  {
    question: "How do wildcards (* and ?) behave inside HLOOKUP?",
    shortAnswer: "* (any character sequence) and ? (single character) match partial column headers ONLY when [range_lookup] is FALSE (0).",
    explanation: "For instance, =HLOOKUP(\"Kolkata*\", $A$3:$F$8, 6, FALSE) matches \"Kolkata Salt Lake\". In TRUE mode, asterisks are treated literally.",
    hint: "Prefix/suffix wildcard matching requires Exact Match mode.",
    level: "moderate",
    codeExample: '=HLOOKUP("Kolkata*", $A$3:$F$8, 6, FALSE)'
  },
  {
    question: "What happens if duplicate column headers exist in Row 1 of an HLOOKUP table?",
    shortAnswer: "In Exact Match (FALSE) mode, HLOOKUP always matches the FIRST (leftmost) occurrence and ignores subsequent duplicate columns.",
    explanation: "In Approximate Match (TRUE) mode on ascending duplicates, binary search tends to match the rightmost duplicate, making unique headers essential.",
    hint: "Use unique column IDs across Row 1.",
    level: "moderate",
    codeExample: '=COUNTIF($B$3:$G$3, "FY 2024") = 1'
  },
  {
    question: "How can you pull MULTIPLE rows (e.g., Rows 4, 6, and 9) with a single HLOOKUP call in Excel 365?",
    shortAnswer: "Pass an array constant {4, 6, 9} for row_index_num when range_lookup is FALSE.",
    explanation: "In Dynamic Array Excel (365/2021), =HLOOKUP(\"FY 2026\", $A$3:$G$11, {4,6,9}, FALSE) spills Gross Profit, EBITDA, and PAT cleanly.",
    hint: "Use curly braces {} for array constants inside row_index_num.",
    level: "advanced",
    codeExample: '=HLOOKUP("FY 2026", $A$3:$G$11, {4,6,9}, FALSE)'
  },
  {
    question: "Why should you wrap HLOOKUP inside IFERROR() in executive dashboards?",
    shortAnswer: "To prevent raw #N/A or #REF! errors from cascading into downstream SUM(), AVERAGE(), or KPI cards when an empty or missing lookup key is selected.",
    explanation: "Any downstream aggregation referencing an unguarded #N/A cell will itself turn into #N/A.",
    hint: "Wrap =IFERROR(HLOOKUP(...), 0) for numeric calculations.",
    level: "basic",
    codeExample: '=IFERROR(HLOOKUP(B17, $A$3:$G$11, 4, FALSE), "Not Found")'
  },
  {
    question: "How do you convert a horizontal table into an equivalent vertical lookup (or vice versa) cleanly without rewriting data?",
    shortAnswer: "You can query horizontal tables directly with HLOOKUP or XLOOKUP, or reshape the view with TRANSPOSE() / TOCOL() / WRAPROWS() for reporting.",
    explanation: "In Excel 365, XLOOKUP works equally on horizontal row ranges ($B$3:$G$3, $B$8:$G$8) and vertical column ranges.",
    hint: "XLOOKUP unifies both VLOOKUP and HLOOKUP in one function.",
    level: "moderate",
    codeExample: '=XLOOKUP("FY 2024", $B$3:$G$3, $B$8:$G$8, "Missing")'
  },
  {
    question: "Why must $A$3:$G$11 be locked with $ dollar signs ($A$3:$G$11) before copying an HLOOKUP formula across cells?",
    shortAnswer: "Without absolute F4 locking, Excel shifts the table coordinates on every copied row/column, dropping top headers out of the table array and producing #N/A.",
    explanation: "Relative references like A3:G11 shift down to A4:G12 in the next row, losing Row 3 fiscal headers completely!",
    hint: "Press F4 immediately after selecting table_array.",
    level: "basic",
    codeExample: '=HLOOKUP($B14, $A$3:$G$11, 6, FALSE)'
  },
  {
    question: "How does INDEX + MATCH replace HLOOKUP horizontally?",
    shortAnswer: "=INDEX(return_row_range, MATCH(lookup_value, top_header_row, 0)) locates the column index dynamically without passing the entire 2D table.",
    explanation: "Because INDEX binds directly to the target row (even above the header row!), it is faster on massive sheets and immune to row insertions.",
    hint: "Notice MATCH goes into INDEX's column/position slot.",
    level: "moderate",
    codeExample: '=INDEX($B$8:$G$8, MATCH("FY 2024", $B$3:$G$3, 0))'
  },
  {
    question: "What does HLOOKUP return if the matched intersection cell in the target row is completely blank?",
    shortAnswer: "Excel returns 0 (zero) by default instead of blank!",
    explanation: "Blank numeric references evaluate to 0 in lookup functions; append &\"\" or wrap IF(res=\"\", \"\", res) to display clean blanks for missing text.",
    hint: "Watch out when empty target cells falsely display 0!",
    level: "moderate",
    codeExample: '=IF(HLOOKUP("FY 2024",$A$3:$G$11,6,FALSE)="", "", HLOOKUP("FY 2024",$A$3:$G$11,6,FALSE))'
  },
  {
    question: "Is HLOOKUP case-sensitive when matching text headers like \"fy 2024\" against \"FY 2024\"?",
    shortAnswer: "No, HLOOKUP is completely case-insensitive in both FALSE and TRUE modes.",
    explanation: "For case-sensitive horizontal lookups, pair INDEX with EXACT inside MATCH/FILTER.",
    hint: "Standard Excel lookups ignore uppercase vs lowercase.",
    level: "basic",
    codeExample: '=INDEX($B$8:$G$8, MATCH(TRUE, EXACT("FY 2024", $B$3:$G$3), 0))'
  },
  {
    question: "What is the 255-character lookup limitation in HLOOKUP?",
    shortAnswer: "If lookup_value is longer than 255 characters, HLOOKUP returns #VALUE!.",
    explanation: "For long sentence/JSON keys exceeding 255 characters, switch to INDEX-MATCH or XLOOKUP which have no 255-character key crash.",
    hint: "Applies equally to VLOOKUP and HLOOKUP.",
    level: "advanced",
    codeExample: '=XLOOKUP(LongKey, HeaderRow, TargetRow)'
  },
  {
    question: "Summarize the 3 modern improvements of XLOOKUP over HLOOKUP.",
    shortAnswer: "1) Defaults to Exact Match (no accidental TRUE bug), 2) Searches upward as well as downward, 3) Immune to row insertion and includes built-in [if_not_found] fallback.",
    explanation: "Understanding HLOOKUP remains essential for auditing legacy corporate models, while XLOOKUP is preferred for new Excel 365 horizontal dashboards.",
    hint: "One function replaces both VLOOKUP and HLOOKUP cleanly.",
    level: "basic",
    codeExample: '=XLOOKUP("FY 2024", $B$3:$G$3, $B$8:$G$8, "Not Found")'
  }
];

export default questions;
