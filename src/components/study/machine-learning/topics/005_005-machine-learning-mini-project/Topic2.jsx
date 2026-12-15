import React from "react";
import MiniProjectTopicShell from "../../miniproject/MiniProjectTopicShell";
import labCode from "./topic2_files/data_loading_lab.py?raw";
import noteText from "./topic2_files/topic2_note.txt?raw";
import { questions } from "./topic2_files/topic2_questions.js";

const TOPIC_DATA = {
  "topicIndex": 2,
  "title": "Data loading",
  "badgeCategory": "Stage 3 • Deterministic Ingestion, Dtype Schemas, Custom NA Tokens & Key Validation",
  "heroSummary": "Data Loading looks trivial (`pd.read_csv`) until silent bugs bite: `'00421' PIN codes parsed as 421`, `'N/A'` or `'-999'` treated as real strings/integers, **BOM UTF-8 invisible header bugs**, ambiguous **`DD/MM` vs `MM/DD` date flips**, and **duplicate key rows**!",
  "kpis": [
    {
      "label": "Rule 1",
      "value": "Explicit Schema",
      "sub": "dtypes & date parsing upfront"
    },
    {
      "label": "Rule 2",
      "value": "Sentinel NA Map",
      "sub": "Catch '?', -999, 'NA', '--'"
    },
    {
      "label": "Rule 3",
      "value": "Key Integrity",
      "sub": "Assert unique grain & non-empty"
    },
    {
      "label": "Rule 4",
      "value": "Encoding & Sep",
      "sub": "UTF-8-SIG, quotes, decimals"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Silent Corruption Sneaks Into Naive CSV/JSON Data Loading?",
      "body": "Default CSV parsers guess data types per chunk—turning zip codes into integers (`stripping leading zeros!`), leaving `'-'` or `'?'` strings inside numeric Salary columns (`forcing entire column to object dtype!`), or reversing `04/07/2025` (`4th July vs 7th April`)!",
      "bulletPoints": [
        "Hidden sentinel codes (`-1, 9999, 'Unknown', '?'`) distort sample Means wildly!",
        "UTF-8 BOM (`\\ufeffid`) turns first column name silently into invalid key",
        "Duplicate primary keys silently inflate sample count and cause Split leakage"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Catching Ingestion Bugs Immediately Saves Hours of Downstream Debugging",
      "body": "When an integer `Credit_Score` column quietly turns `object` because row #14,202 holds `'Pending'`, `SimpleImputer(strategy='mean')` crashes 40 cells later, OR `OneHotEncoder` explodes creating 8,000 categories out of numbers!",
      "bulletPoints": [
        "Type assertions at ingestion pinpoint dirty source rows instantaneously",
        "Strict `dayfirst=True` / ISO `YYYY-MM-DD` parsing prevents silent month swaps",
        "Logging loaded `(rows, cols, null_counts, memory_mb)` builds audit reproducibility"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How Schema-Validated Ingestion Functions Work Deterministically",
      "body": "Pass explicit `na_values=['?', 'NA', 'null', '-', '--', 'None']`, `encoding='utf-8-sig'`, typed ID strings (`dtype={'pin': str, 'id': str}`), strict `pd.to_datetime(..., format=...)`, and run automated **Ingestion Contract Assertions** (`assert df['id'].is_unique`) immediately!"
    },
    {
      "tag": "WHEN",
      "heading": "When Large Files Require Chunked Streaming, Parquet or Downcasting",
      "body": "Once tables cross hundreds of MBs, binary **Parquet** preserves exact column schemas natively (`10x smaller & faster than CSV`) while explicit `float32`/`category` dtypes cut RAM footprint cleanly."
    }
  ],
  "metaphors": [
    {
      "title": "Customs Inspection at the Border Gate",
      "text": "Verify passports (`dtypes`), scan counterfeit currency (`sentinel -999 nulls`), and verify date stamps (`YYYY-MM-DD`) ONCE at the warehouse door—never after materials mix inside the factory!"
    },
    {
      "title": "One Bad Apple Turning a Float Array Into Generic Objects",
      "text": "A single `'?'` inside 50,000 numbers demotes the entire numeric vector into opaque Python text—catching `na_values` upfront keeps numeric algebra fast and clean."
    }
  ],
  "comparisonTable": {
    "title": "Naive Loading vs Schema-Validated Ingestion",
    "headers": [
      "Ingestion Step",
      "Naive `read_csv('data.csv')`",
      "Contract-Validated Data Loader"
    ],
    "rows": [
      [
        "Missing Strings",
        "Only recognizes standard `NaN` (`misses '?' / 'nil'`)",
        "Maps `na_values=['?', 'N/A', 'nil', '-', 'None']` + sentinel `-999`"
      ],
      [
        "ID / PIN Codes",
        "Parses `'00124'` as float `124.0` (`broken joins!`)",
        "Locks `dtype={'pin': str, 'cust_id': str}` preserving leading zeros"
      ],
      [
        "Dates",
        "Ambiguous text or flipped `MM/DD` vs `DD/MM`",
        "Explicit ISO/`format='%d-%m-%Y'` verified non-NaT"
      ],
      [
        "Post-Load Check",
        "Skips straight to `.head()` visually",
        "Automated assertions (`shape > 0`, `unique key`, `required cols`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Sentinel Missing Value",
      "definition": "Fake domain value (`-999, 99999, 'Unknown'`) stored historically inside numeric fields to stand for Null.",
      "relevance": "Must convert to NaN before any math!"
    },
    {
      "term": "Dtype Coercion Drift",
      "definition": "Numeric column silently coerced to generic `object/string` by one dirty text entry (`'Pending'`).",
      "relevance": "Crashes scalers or balloons OHE columns."
    },
    {
      "term": "UTF-8 BOM (`utf-8-sig`)",
      "definition": "Invisible byte-order marker prepended by Excel CSV exports corrupting the first header string.",
      "relevance": "Always specify `utf-8-sig` in Windows CSVs."
    },
    {
      "term": "Ingestion Data Contract",
      "definition": "Automated assertion script verifying required columns, non-null primary keys, & expected dtypes right post-load.",
      "relevance": "Fails loudly on corrupt upstream exports."
    }
  ],
  "studioMode": "scoping",
  "formulas": [
    {
      "name": "Post-Load Ingestion Contract Check",
      "equation": "Assert( Required_Cols ⊆ Columns  AND  PrimaryKey_Unique  AND  MinRows <= N )",
      "note": "Turns silent malformed spreadsheets into instant actionable error lines."
    },
    {
      "name": "Memory Footprint Reduction",
      "equation": "RAM_ratio = sizeof(float32 / category) / sizeof(float64 / object)  (~ 0.2x–0.5x)",
      "note": "Using Parquet + tight dtypes avoids Out-of-Memory laptop crashes."
    }
  ],
  "caseStudies": [
    {
      "domain": "Hospital Discharge CSV Export",
      "title": "Sentinel `-1` Lab Values Inflated Average Error Before Schema Guard",
      "detail": "Legacy hospital database exported unrecorded Sodium values as `-1` alongside normal `135–145` readings (`no NaN warning!`).",
      "outcome": "Mapping `-1 -> np.nan` inside Stage 3 ingestion stopped biased mean imputation cleanly."
    },
    {
      "domain": "Excel PIN Code Join Bug",
      "title": "Fixing `dtype={'pin': str}` Restored 18% Dropped Geography Joins",
      "detail": "East-coast PIN/ZIP codes starting with zero turned into integers on load, failing string merge lookups.",
      "outcome": "Explicit string schemas preserved exact keys 100% cleanly."
    }
  ],
  "pitfalls": [
    "Using raw `pd.read_csv(path)` without checking custom `na_values` (`'?', 'nil', '-'`).",
    "Allowing Excel-style `utf-8-sig` BOM characters silently into column `#0` name.",
    "Forgetting `assert df['id'].is_unique` before joins (`causing silent row multiplication!`)."
  ],
  "bestPractices": [
    "Encapsulate loading inside one pure tested `load_dataset(path)` function returning schema logs.",
    "Convert CSVs cleanly to **Parquet** once parsed when working interactively across notebooks.",
    "Always inspect `df.info()`, duplicate key counts, & explicit sentinel min/max right post-load."
  ],
  "hintPrompt": "Select `2. Load & Schema Audit` inside the Scoping Studio checklist below and run Topic 2's pure-Python Data Loading Contract script!",
  "diagnosticQuestions": [
    {
      "id": "mp2_d1",
      "scenario": "You inspect `df['age'].min()` right after loading a hospital CSV and spot `-999`, while `df['salary'].dtype` shows `object`. What two ingestion fixes are required?",
      "options": [
        {
          "label": "A",
          "text": "Map sentinel `-999 -> NaN` (`do NOT treat as real age!`) AND coerce/strip non-numeric tokens (`'?', 'N/A'`) in `salary` -> float"
        },
        {
          "label": "B",
          "text": "Run StandardScaler directly on `-999` and OneHotEncode `salary`"
        },
        {
          "label": "C",
          "text": "Replace `-999` with positive `999`"
        },
        {
          "label": "D",
          "text": "Delete both columns permanently"
        }
      ],
      "correct": "A",
      "explanation": "Numerical sentinels represent missingness and text null tokens coerce whole float columns into objects."
    },
    {
      "id": "mp2_d2",
      "scenario": "Joining `orders` (`5,000 rows`) onto `customers` (`unique Customer_ID`) unexpectedly outputs `5,420` rows! Which check failed post-load?",
      "options": [
        {
          "label": "A",
          "text": "Failed to assert `is_unique` on `customers['Customer_ID']` (`duplicate customer rows caused many-to-many blowup!`)"
        },
        {
          "label": "B",
          "text": "Python read UTF-8 too slowly"
        },
        {
          "label": "C",
          "text": "Date parsing used ISO 8601"
        },
        {
          "label": "D",
          "text": "float32 precision lost decimals"
        }
      ],
      "correct": "A",
      "explanation": "Unchecked duplicate keys turn expected N:1 lookups into quiet Cartesian row inflation (`validate='many_to_one'`)."
    }
  ],
  "labFileName": "data_loading_lab.py",
  "teacherNote": "Treat Data Loading as strict Border Customs: declare explicit column dtypes, hunt down `-999`/`'?'` missingness tokens, enforce unique primary keys (`validate='many_to_one'`), and lock dates early."
};

export default function Topic2() {
  return (
    <MiniProjectTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
