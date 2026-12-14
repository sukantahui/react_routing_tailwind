import React from "react";
import NbTopicShell from "../../nb/NbTopicShell";
import labCode from "./topic9_files/worked_example_1_simple_categorical_naive_bayes_lab.py?raw";
import noteText from "./topic9_files/topic9_note.txt?raw";
import questions from "./topic9_files/topic9_questions.js";

const TOPIC_DATA = {
  "topicIndex": 9,
  "title": "Worked Example 1: Simple categorical Naive Bayes",
  "badgeCategory": "Worked Derivation • Classic 14-Day Weather Play Classification",
  "heroSummary": "Walk line-by-line through the classic 14-record Categorical Naive Bayes problem ('Play Cricket = Yes/No' from Outlook, Temperature, Humidity, and Wind)—computing exact priors, building likelihood frequency tables, catching the Overcast=0 zero-trap, and normalizing posteriors by hand.",
  "kpis": [
    {
      "label": "Dataset Size",
      "value": "N = 14 Days",
      "sub": "9 Play=Yes, 5 Play=No"
    },
    {
      "label": "Priors",
      "value": "9/14 vs 5/14",
      "sub": "0.6429 vs 0.3571"
    },
    {
      "label": "Query Tested",
      "value": "Sunny, Cool, High, Strong",
      "sub": "Classic exam query"
    },
    {
      "label": "Exact Verdict",
      "value": "Play = No (79.5%)",
      "sub": "0.02057 vs 0.00529"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is the Problem & Dataset in Worked Example 1?",
      "body": "Given 14 historical Barrackpore Cricket club match logs with four nominal features—Outlook (Sunny, Overcast, Rain), Temp (Hot, Mild, Cool), Humidity (High, Normal), Wind (Weak, Strong)—predict whether today's match happens for Query X = (Outlook=Sunny, Temp=Cool, Humidity=High, Wind=Strong)."
    },
    {
      "heading": "Why Is This Exact 14-Row Table a Standard University Exam Benchmark?",
      "body": "Every fraction simplifies cleanly (`2/9`, `3/5`, `3/9`, `4/5`), all four steps (Priors -> Likelihood Tables -> Product -> Normalize) fit on one answer sheet, and `Outlook=Overcast | Play=No` carries exact count `0`—testing Laplace smoothing!"
    },
    {
      "heading": "How Are the Steps Executed Arithmetic-by-Arithmetic?",
      "body": "1) Priors: P(Yes)=9/14=0.6429, P(No)=5/14=0.3571. 2) Conditional Likelihoods: P(Sunny|Yes)=2/9, P(Cool|Yes)=3/9, P(High|Yes)=3/9, P(Strong|Yes)=3/9; P(Sunny|No)=3/5, P(Cool|No)=1/5, P(High|No)=4/5, P(Strong|No)=3/5. 3) Raw Scores: U(Yes)=0.00529, U(No)=0.02057. 4) Normalize: P(Yes|X)=20.46%, P(No|X)=79.54%."
    },
    {
      "heading": "When Must You Trigger Categorical Laplace Smoothing (K_i)?",
      "body": "If an exam query asks `Outlook=Overcast`, notice `count(Overcast, No) = 0`! Without smoothing, `U(No)` crashes to `0.000`. Apply Categorical smoothing `(count + 1) / (N_class + K_i)` where `K_Outlook = 3` (`5 + 3 = 8` for No, `9 + 3 = 12` for Yes)."
    }
  ],
  "metaphors": [
    {
      "icon": "🏏",
      "title": "Chandan Pukur Cricket Pitch Logbook",
      "text": "Count Sunny, Cool, High, Strong inside the 9 Match-Played days separately from the 5 Match-Cancelled days—never mix their denominators!"
    },
    {
      "icon": "🧮",
      "title": "Four-Column Exam Scorecard",
      "text": "Tabulate each categorical column side-by-side (`Yes` column denominator 9; `No` column denominator 5) so zero fractions leak across classes."
    },
    {
      "icon": "🩹",
      "title": "Patching the Overcast Zero Cell",
      "text": "Always check if ANY cell in your table equals `0`—for Outlook (3 values), add +1 numerator and +3 denominator (`K_i = 3`) if smoothing is requested!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Attribute Value",
      "Count(Yes) / 9",
      "Count(No) / 5",
      "Notes"
    ],
    "rows": [
      [
        "Outlook = Sunny",
        "2 / 9 (0.222)",
        "3 / 5 (0.600)",
        "Sunny pushes strongly toward No"
      ],
      [
        "Outlook = Overcast",
        "4 / 9 (0.444)",
        "0 / 5 (0.000!)",
        "Classic zero-frequency cell -> smooth with K=3!"
      ],
      [
        "Temp = Cool",
        "3 / 9 (0.333)",
        "1 / 5 (0.200)",
        "Cool favors Yes slightly"
      ],
      [
        "Humidity = High",
        "3 / 9 (0.333)",
        "4 / 5 (0.800)",
        "High humidity strongly favors No"
      ],
      [
        "Wind = Strong",
        "3 / 9 (0.333)",
        "3 / 5 (0.600)",
        "Strong wind tilts 0.60/0.33 toward No"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Empirical Likelihood Table",
      "definition": "Per-column tally showing P(attribute = value | Class) for every feature value inside each target class.",
      "relevance": "Training phase artifact of Categorical Naive Bayes."
    },
    {
      "term": "Cardinality K_i",
      "definition": "Number of distinct categories in feature column i (e.g., K_Outlook = 3, K_Humidity = 2).",
      "relevance": "Exact multiplier for α in Categorical smoothing denominator."
    },
    {
      "term": "Unnormalized Product U(C)",
      "definition": "Prior(C) × ∏ P(x_i | C) prior to dividing by U(Yes) + U(No).",
      "relevance": "For X=(Sunny,Cool,High,Strong): U(Yes)=0.00529, U(No)=0.02057."
    },
    {
      "term": "Normalized Prediction Confidence",
      "definition": "U(No) / (U(Yes) + U(No)) = 0.02057 / 0.02586 = 79.54%.",
      "relevance": "Required final line for full marks in university exams!"
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Step 1 & 2: Unnormalized Score for Play=Yes",
      "equation": "U(Yes) = (9/14) × (2/9) × (3/9) × (3/9) × (3/9) = 0.005291",
      "notes": "Notice 9/14 × 2/9 = 2/14, simplifying mental hand multiplication neatly!"
    },
    {
      "name": "Step 3: Unnormalized Score for Play=No",
      "equation": "U(No)  = (5/14) × (3/5) × (1/5) × (4/5) × (3/5) = 0.020571",
      "notes": "5 cancels neatly with 5 in denominator: 3×1×4×3 / (14×125) = 36/1750!"
    },
    {
      "name": "Step 4: Normalized Posteriors",
      "equation": "P(No|X) = 0.020571 / (0.005291 + 0.020571) = 79.54%  (Win!)",
      "notes": "Play = No wins by nearly a 4-to-1 ratio (0.02057 vs 0.00529)."
    },
    {
      "name": "Categorical Laplace Formula (When Zero Occurs)",
      "equation": "P_smooth(Overcast | No) = (0 + 1) / (5 + 3) = 1/8 = 0.125",
      "notes": "Since Outlook has K_1=3 values {Sunny, Overcast, Rain}, denominator becomes 5 + 3 = 8."
    }
  ],
  "caseStudies": [
    {
      "location": "Chandan Pukur Cricket Association",
      "title": "Weekend Match Scheduling Model",
      "detail": "Validates the exact 14-day table used in university ML examinations, confirming Play=No (79.54%) when Sunny, Cool, High Humidity, and Strong Wind occur together."
    },
    {
      "location": "Barrackpore Exam Revision Hall",
      "title": "Why 9 and 5 Cancel Numerically by Hand",
      "detail": "Sukanta Hui teaches students to keep fractions unrounded (`(9/14)*(2/9)*(3/9)...`) until multiplying out—cutting arithmetic mistakes during timed 3-hour exams."
    },
    {
      "location": "Shyamnagar Monsoon Alert",
      "title": "Zero-Frequency Fix for Overcast Sky",
      "detail": "When evaluating Query `(Overcast, Hot, High, Weak)`, unsmoothed `P(Overcast|No)=0` wipes out No completely; switching to Categorical Laplace α=1 keeps valid comparison."
    },
    {
      "location": "Naihati Transport Roster",
      "title": "Adapting Weather CategoricalNB to Bus Delays",
      "detail": "Replaces Weather/Play labels identically with `[Season, Traffic, Rain, Festival] -> Delay Yes/No`."
    }
  ],
  "pitfalls": [
    "Dividing feature counts by N=14 instead of dividing inside-Yes counts by 9 and inside-No counts by 5!",
    "Reporting `U(Yes)=0.0053, U(No)=0.0206` as final answer without dividing both by their sum `0.0259`!",
    "Rounding every individual fraction to 1 decimal place too early (rounding 2/9 -> 0.2 introduces huge drift).",
    "Forgetting `K_i` differs per feature column when applying Laplace smoothing (`K_Outlook=3`, `K_Humidity=2`)."
  ],
  "bestPractices": [
    "Always write fractions first (`(9/14) × (2/9) × ...`), cancel matching numerators/denominators (`9` cancels `9`, `5` cancels `5`!), and convert to 4 decimals only at the end.",
    "Double-check that every attribute's column conditional probabilities sum cleanly to 1.000 within Yes and within No.",
    "Normalize final scores explicitly and show both `P(Yes|X)` and `P(No|X)` adding to 100.0%.",
    "If any factor equals `0`, re-run cleanly with Categorical Laplace α=1 using feature cardinality K_i."
  ],
  "hintPrompt": "Spot the neat exam shortcut inside `(9/14) × (2/9) × (3/9) × (3/9) × (3/9)`: notice how `9` cancels `9` and `3/9` simplifies immediately to `1/3`!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Using the exact 14-day Weather table (`9 Yes`, `5 No`), what is the simplified fraction for `U(Yes)` on `(Sunny, Cool, High, Strong)`?",
      "options": [
        {
          "label": "A",
          "text": "(9/14) × (2/9) × (3/9) × (3/9) × (3/9) = 1 / 189 ≈ 0.00529"
        },
        {
          "label": "B",
          "text": "(9/14) × (2/14) × (3/14) × (3/14) × (3/14)"
        },
        {
          "label": "C",
          "text": "(5/14) × (2/9) × (1/3)^3"
        },
        {
          "label": "D",
          "text": "0.02057"
        }
      ],
      "correct": "A",
      "explanation": "(9/14)*(2/9) = 1/7, and (1/3)^3 = 1/27, giving 1 / (7 × 27) = 1/189 ≈ 0.005291!"
    },
    {
      "id": 2,
      "scenario": "If a new query has `Outlook = Overcast`, why does unsmoothed `Play = No` collapse cleanly unless Laplace smoothing is active?",
      "options": [
        {
          "label": "A",
          "text": "All 4 Overcast days had Play = Yes, making count(Overcast, No) = 0"
        },
        {
          "label": "B",
          "text": "Prior P(No) = 0"
        },
        {
          "label": "C",
          "text": "Overcast is not in dataset"
        },
        {
          "label": "D",
          "text": "Humidity cancels Overcast"
        }
      ],
      "correct": "A",
      "explanation": "Every historical Overcast row belonged to Yes (4/9 vs 0/5), triggering a zero product without α > 0."
    }
  ],
  "labFileName": "worked_example_1_simple_categorical_naive_bayes_lab.py",
  "teacherNote": "Have every student verify the 14-day Cricket table checksum BEFORE multiplying (`2+4+3=9` and `3+0+2=5`): catching a counting error on line 1 saves 15 minutes of wasted arithmetic!"
};

export default function Topic9() {
  return (
    <NbTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
