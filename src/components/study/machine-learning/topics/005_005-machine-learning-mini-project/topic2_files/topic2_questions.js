/**
 * Topic 2: Data loading
 * 25 Mini Project Viva, Defense & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why preserve ZIP/PIN codes and Account IDs explicitly as strings (`dtype=str`) on load?",
    "shortAnswer": "Parsing `'00421'` as an integer strips leading zeros and breaks downstream joins.",
    "explanation": "Parsing `'00421'` as an integer strips leading zeros and breaks downstream joins.",
    "hint": "Declare string ID types upfront.",
    "level": "Basic",
    "codeExample": "# Topic 2: Data loading\n# Key Takeaway Check\nrule_check = \"dtype={'pin': str}\""
  },
  {
    "id": 2,
    "question": "What danger do undocumented numeric sentinels (`-999`, `99999`) pose if loaded blindly?",
    "shortAnswer": "Math calculators treat `-999` literally as customer age or heart rate, destroying means & slopes!",
    "explanation": "Math calculators treat `-999` literally as customer age or heart rate, destroying means & slopes!",
    "hint": "List sentinels inside `na_values`.",
    "level": "Basic",
    "codeExample": "# Topic 2: Data loading\n# Key Takeaway Check\nrule_check = \"na_values=['-999', '?']\""
  },
  {
    "id": 3,
    "question": "Why specify `encoding='utf-8-sig'` on Windows Excel-exported CSVs?",
    "shortAnswer": "Strips invisible Byte-Order Mark (`\\ufeff`) prepended silently onto Column #0's header name.",
    "explanation": "Strips invisible Byte-Order Mark (`\\ufeff`) prepended silently onto Column #0's header name.",
    "hint": "Avoids KeyError on Col 0.",
    "level": "Basic",
    "codeExample": "# Topic 2: Data loading\n# Key Takeaway Check\nrule_check = \"encoding='utf-8-sig'\""
  },
  {
    "id": 4,
    "question": "Why does one `'?'` inside 40,000 floats turn an entire column into `object`?",
    "shortAnswer": "NumPy numeric arrays cannot hold plain text strings, so Pandas falls back to generic Python pointers.",
    "explanation": "NumPy numeric arrays cannot hold plain text strings, so Pandas falls back to generic Python pointers.",
    "hint": "Pass `na_values` cleanly on load.",
    "level": "Basic",
    "codeExample": "# Topic 2: Data loading\n# Key Takeaway Check\nrule_check = \"object -> float64\""
  },
  {
    "id": 5,
    "question": "How can Pandas `merge(..., validate='many_to_one')` prevent silent join bugs?",
    "shortAnswer": "Raises an explicit error automatically whenever duplicate keys sneak into lookup tables.",
    "explanation": "Raises an explicit error automatically whenever duplicate keys sneak into lookup tables.",
    "hint": "Always assert merge cardinality.",
    "level": "Basic",
    "codeExample": "# Topic 2: Data loading\n# Key Takeaway Check\nrule_check = \"validate='many_to_one'\""
  },
  {
    "id": 6,
    "question": "Why avoid ambiguous `DD/MM/YYYY` vs `MM/DD/YYYY` auto-guessing?",
    "shortAnswer": "`04/07/2025` swaps April 7th and July 4th silently unless explicit `format=` parses strictly!",
    "explanation": "`04/07/2025` swaps April 7th and July 4th silently unless explicit `format=` parses strictly!",
    "hint": "Enforce strict ISO dates / explicit format.",
    "level": "Basic",
    "codeExample": "# Topic 2: Data loading\n# Key Takeaway Check\nrule_check = \"format='%Y-%m-%d'\""
  },
  {
    "id": 7,
    "question": "Why inspect loaded CSV `tail()` and `sample()` alongside `head()`?",
    "shortAnswer": "Footer summary rows (`'Total:, 94210'`) or corrupted end truncations sit invisibly at the bottom!",
    "explanation": "Footer summary rows (`'Total:, 94210'`) or corrupted end truncations sit invisibly at the bottom!",
    "hint": "Check head, tail, & random sample.",
    "level": "Basic",
    "codeExample": "# Topic 2: Data loading\n# Key Takeaway Check\nrule_check = \"head_tail_sample\""
  },
  {
    "id": 8,
    "question": "What benefit does Parquet give over CSV during multi-stage Mini Projects?",
    "shortAnswer": "Preserves exact dtypes, slashes disk size ~5x, and skips flaky delimiter/quote parsing.",
    "explanation": "Preserves exact dtypes, slashes disk size ~5x, and skips flaky delimiter/quote parsing.",
    "hint": "Save clean tables as Parquet.",
    "level": "Basic",
    "codeExample": "# Topic 2: Data loading\n# Key Takeaway Check\nrule_check = \"to_parquet()\""
  },
  {
    "id": 9,
    "question": "Why log row counts & null stats automatically inside `load_data()`?",
    "shortAnswer": "Immediate telemetry spots truncated downloads (`120 rows instead of 12,000`) upfront.",
    "explanation": "Immediate telemetry spots truncated downloads (`120 rows instead of 12,000`) upfront.",
    "hint": "Print ingestion health summary.",
    "level": "Intermediate",
    "codeExample": "# Topic 2: Data loading\n# Key Takeaway Check\nrule_check = \"log_shape_nulls\""
  },
  {
    "id": 10,
    "question": "What causes `DtypeWarning: Columns have mixed types` in `pd.read_csv`?",
    "shortAnswer": "Chunk #1 contained integers while Chunk #4 hit strings (`low_memory=False` + explicit dtype spec).",
    "explanation": "Chunk #1 contained integers while Chunk #4 hit strings (`low_memory=False` + explicit dtype spec).",
    "hint": "Declare exact column dtypes upfront.",
    "level": "Intermediate",
    "codeExample": "# Topic 2: Data loading\n# Key Takeaway Check\nrule_check = \"explicit_dtype_dict\""
  },
  {
    "id": 11,
    "question": "How do trailing spaces in categorical strings (`'Yes'` vs `'Yes '`) break One-Hot Encoding?",
    "shortAnswer": "Produces phantom duplicate categories unless stripped cleanly (`str.strip()`) during load/clean.",
    "explanation": "Produces phantom duplicate categories unless stripped cleanly (`str.strip()`) during load/clean.",
    "hint": "Strip whitespace on string cols.",
    "level": "Intermediate",
    "codeExample": "# Topic 2: Data loading\n# Key Takeaway Check\nrule_check = \"s.str.strip()\""
  },
  {
    "id": 12,
    "question": "Why parse exact duplicate primary keys right on load?",
    "shortAnswer": "Identical rows (`double exports`) bias training counts and leak verbatim clones across Train & Validation!",
    "explanation": "Identical rows (`double exports`) bias training counts and leak verbatim clones across Train & Validation!",
    "hint": "Check and quarantine duplicate keys.",
    "level": "Intermediate",
    "codeExample": "# Topic 2: Data loading\n# Key Takeaway Check\nrule_check = \"drop_duplicates(subset='id')\""
  },
  {
    "id": 13,
    "question": "What should happen when a required schema column goes missing cleanly (`renamed upstream`)?",
    "shortAnswer": "Fail fast with a crisp descriptive SchemaContractError rather than crashing deeply inside model code.",
    "explanation": "Fail fast with a crisp descriptive SchemaContractError rather than crashing deeply inside model code.",
    "hint": "Assert `required <= set(df.columns)`.",
    "level": "Intermediate",
    "codeExample": "# Topic 2: Data loading\n# Key Takeaway Check\nrule_check = \"fail_fast_schema\""
  },
  {
    "id": 14,
    "question": "Why keep raw original CSVs read-only (`never overwrite source files`)?",
    "shortAnswer": "Guarantees reproducible rollback whenever cleaning rules get refined later cleanly.",
    "explanation": "Guarantees reproducible rollback whenever cleaning rules get refined later cleanly.",
    "hint": "Immutable `data/raw/` folder.",
    "level": "Intermediate",
    "codeExample": "# Topic 2: Data loading\n# Key Takeaway Check\nrule_check = \"read_only_raw\""
  },
  {
    "id": 15,
    "question": "How do decimal-comma European CSVs (`12,50` vs `12.50`) break loads?",
    "shortAnswer": "Turns decimals into string categories unless passing `decimal=','` / cleaning parser cleanly.",
    "explanation": "Turns decimals into string categories unless passing `decimal=','` / cleaning parser cleanly.",
    "hint": "Audit locale punctuation.",
    "level": "Intermediate",
    "codeExample": "# Topic 2: Data loading\n# Key Takeaway Check\nrule_check = \"decimal=','\""
  },
  {
    "id": 16,
    "question": "Why strip currency symbols (`₹ 1,24,000`) safely during numeric loading?",
    "shortAnswer": "Removes commas/symbols cleanly via regex before float cast while tracking unparseable entries.",
    "explanation": "Removes commas/symbols cleanly via regex before float cast while tracking unparseable entries.",
    "hint": "Sanitize formatted strings -> float.",
    "level": "Intermediate",
    "codeExample": "# Topic 2: Data loading\n# Key Takeaway Check\nrule_check = \"regex_clean_float\""
  },
  {
    "id": 17,
    "question": "When should SQL database pulls check timezone normalization (`UTC` vs `IST`)?",
    "shortAnswer": "Joining event timestamps across UTC server logs and IST human forms shifts cutoffs by 5.5 hours!",
    "explanation": "Joining event timestamps across UTC server logs and IST human forms shifts cutoffs by 5.5 hours!",
    "hint": "Normalize all timestamps to UTC/local.",
    "level": "Intermediate",
    "codeExample": "# Topic 2: Data loading\n# Key Takeaway Check\nrule_check = \"tz_convert('UTC')\""
  },
  {
    "id": 18,
    "question": "What makes JSON Lines (`.jsonl`) safer than deeply nested XML/JSON for ML logs?",
    "shortAnswer": "One record per line streams cleanly chunk-by-chunk without exhausting RAM.",
    "explanation": "One record per line streams cleanly chunk-by-chunk without exhausting RAM.",
    "hint": "Stream line-delimited JSON.",
    "level": "Advanced",
    "codeExample": "# Topic 2: Data loading\n# Key Takeaway Check\nrule_check = \"lines=True\""
  },
  {
    "id": 19,
    "question": "Why verify target column (`y`) contains zero NaNs BEFORE modeling (`or quarantine missing y rows`)?",
    "shortAnswer": "Missing labels cannot score supervised accuracy (`keep cleanly logged unlabeled audit slice if scoring unlabeled prod rows`).",
    "explanation": "Missing labels cannot score supervised accuracy (`keep cleanly logged unlabeled audit slice if scoring unlabeled prod rows`).",
    "hint": "Verify non-null supervised labels.",
    "level": "Advanced",
    "codeExample": "# Topic 2: Data loading\n# Key Takeaway Check\nrule_check = \"assert y.notna().all()\""
  },
  {
    "id": 20,
    "question": "How do you handle giant 2GB CSVs on a 8GB student laptop?",
    "shortAnswer": "Specify `usecols=` dropping unused text blobs upfront + downcast numeric `float32` + load chunks/Parquet.",
    "explanation": "Specify `usecols=` dropping unused text blobs upfront + downcast numeric `float32` + load chunks/Parquet.",
    "hint": "Load strictly needed cols & types.",
    "level": "Advanced",
    "codeExample": "# Topic 2: Data loading\n# Key Takeaway Check\nrule_check = \"usecols + float32\""
  },
  {
    "id": 21,
    "question": "Why never sort rows alphabetically/randomly before verifying chronological order columns?",
    "shortAnswer": "Destroys implicit time sequence if no explicit timestamp column exists (`always inspect order first`).",
    "explanation": "Destroys implicit time sequence if no explicit timestamp column exists (`always inspect order first`).",
    "hint": "Check sequential index meaning.",
    "level": "Advanced",
    "codeExample": "# Topic 2: Data loading\n# Key Takeaway Check\nrule_check = \"audit_row_order\""
  },
  {
    "id": 22,
    "question": "What confirms numeric unit consistency across newly appended quarterly CSVs?",
    "shortAnswer": "Compare column `min, median, max` across files (`spots ₹ vs Lakhs` or `grams vs kg` shifts instantaneously!).",
    "explanation": "Compare column `min, median, max` across files (`spots ₹ vs Lakhs` or `grams vs kg` shifts instantaneously!).",
    "hint": "Compare quantiles per file.",
    "level": "Advanced",
    "codeExample": "# Topic 2: Data loading\n# Key Takeaway Check\nrule_check = \"quantile_drift_check\""
  },
  {
    "id": 23,
    "question": "Why keep PII identifiers (`Name, Email`) excluded from modeling DataFrames right at load (`usecols` hash only)?",
    "shortAnswer": "Prevents accidental PII leak into notebooks, plots, or git commits cleanly.",
    "explanation": "Prevents accidental PII leak into notebooks, plots, or git commits cleanly.",
    "hint": "Load anonymized integer/hashed IDs.",
    "level": "Advanced",
    "codeExample": "# Topic 2: Data loading\n# Key Takeaway Check\nrule_check = \"drop_pii_at_load\""
  },
  {
    "id": 24,
    "question": "What unit test checks any `load_data()` module cleanly?",
    "shortAnswer": "Run ingestion against a tiny 5-row fixture containing `'?'`, `'007'`, `NaN`, & duplicate IDs verifying expected contract output.",
    "explanation": "Run ingestion against a tiny 5-row fixture containing `'?'`, `'007'`, `NaN`, & duplicate IDs verifying expected contract output.",
    "hint": "Test loader against ugly edge rows.",
    "level": "Advanced",
    "codeExample": "# Topic 2: Data loading\n# Key Takeaway Check\nrule_check = \"unit_test_loader\""
  },
  {
    "id": 25,
    "question": "Summarize Data Loading best practices:",
    "shortAnswer": "Read-only raw -> Explicit string IDs & NA sentinels -> Strip whitespace/BOM -> Assert keys & types.",
    "explanation": "Read-only raw -> Explicit string IDs & NA sentinels -> Strip whitespace/BOM -> Assert keys & types.",
    "hint": "Clean input builds clean models.",
    "level": "Advanced",
    "codeExample": "# Topic 2: Data loading\n# Key Takeaway Check\nrule_check = \"schema_keys_na_check\""
  }
];

export default questions;
