import React from "react";
import EntropyTopicShell from "../../entropy/EntropyTopicShell";
import labCode from "./topic5_files/calculating_entropy_lab.py?raw";
import noteText from "./topic5_files/topic5_note.txt?raw";
import questions from "./topic5_files/topic5_questions.js";

const TOPIC_DATA = {
  "topicIndex": 5,
  "title": "Calculating entropy",
  "badgeCategory": "Step-by-Step Drills • Computing H(S) on Real Subsets Cleanly",
  "heroSummary": "Fluent hand-and-code workflow for calculating Shannon Entropy across arbitrary multi-class nodes (`[9Y, 5N]`, `[6P, 4F]`, `[4, 4, 4]`, `[3, 2, 0]`)—eliminating fraction slip-ups with GCD simplification, positive masking, and mental reference anchors.",
  "kpis": [
    {
      "label": "Step 1: Count",
      "value": "Tally N_c per Class",
      "sub": "Verify sum(N_c) == N"
    },
    {
      "label": "Step 2: Simplify",
      "value": "GCD Ratio Check",
      "sub": "e.g. [12, 4] -> [3, 1]"
    },
    {
      "label": "Step 3: Sum Positive",
      "value": "Skip Zero Counts!",
      "sub": "Only N_c >= 1 terms"
    },
    {
      "label": "Play Tennis Root",
      "value": "H([9, 5]) = 0.9403",
      "sub": "Classic benchmark number!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is the Cleanest 4-Step Method to Calculate Node Entropy Without Errors?",
      "body": "(1) Count class totals `N_1..N_C` and total `N`; (2) Divide by GCD cleanly if integers simplify (`[15, 5] -> [3, 1]`); (3) Evaluate `(N_c/N) * log₂(N/N_c)` ONLY for non-zero classes (`positive flip form!`); (4) Sum cleanly and verify `0 <= H <= log₂(C)`!"
    },
    {
      "heading": "Why Memorize Key Benchmark Values (`0.5/0.5 -> 1.0`, `0.75/0.25 -> 0.811`, `0.6/0.4 -> 0.971`, `9/14 & 5/14 -> 0.940`)?",
      "body": "Because spotting `[15, 5]` (`= 3:1 -> 0.8113`) or `[9, 5]` (`0.9403`) or `[3, 2]` (`= 0.6/0.4 -> 0.9710`) immediately catches arithmetic glitches in exams and coding interviews within 2 seconds!"
    },
    {
      "heading": "How Do We Handle `3+` Classes When Calculating Manually?",
      "body": "Resist the binary shortcut! Add ALL non-zero `p_c log₂(1/p_c)` terms cleanly—Notice `PlayTennis` stays binary (`2` classes -> max `1.0`), whereas a `3-class` SKU subset (`[4, 4, 4]`) tops cleanly out at `1.585` bits!"
    },
    {
      "heading": "When Should You Switch to Exact Code Checks vs Mental Math?",
      "body": "Use GCD + anchor lookups mentally for quick splits (`50/50, 75/25, 60/40`), then run `calculating_entropy_lab.py` cleanly across arbitrary large tables."
    }
  ],
  "metaphors": [
    {
      "icon": "✂️",
      "title": "Reduce Fractions Before Cooking (`GCD Rule`)",
      "text": "Computing Entropy for `[300 Yes, 100 No]` directly looks scary until dividing by `100` reveals `[3, 1]` -> instant mental recall `0.8113 bits`!"
    },
    {
      "icon": "⚓",
      "title": "Four Mental Anchor Buoys",
      "text": "`[1,0] -> 0.000`, `[9,1] -> 0.469`, `[3,1] -> 0.811`, `[3,2] -> 0.971`, `[1,1] -> 1.000` cover almost every split intuition visually!"
    },
    {
      "icon": "📏",
      "title": "Line-by-Line Audit Column",
      "text": "Checking `sum(N_c) == N` and `sum(p_c) == 1.00` before logs guarantees zero omitted samples."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Exact Node Counts",
      "Simplified GCD Ratio",
      "Class Fractions",
      "Exact Entropy `H` (bits)"
    ],
    "rows": [
      [
        "`[4, 0]` (Overcast Leaf)",
        "`[1, 0]`",
        "`1.00, 0.00`",
        "`0.0000 bits` (Pure!)"
      ],
      [
        "`[6, 1]` (Humidity Normal)",
        "`[6, 1]`",
        "`0.8571, 0.1429`",
        "`0.5917 bits`"
      ],
      [
        "`[6, 2]` (Windy Weak)",
        "`[3, 1]` (`÷2!`)",
        "`0.7500, 0.2500`",
        "`0.8113 bits`"
      ],
      [
        "`[9, 5]` (Play Tennis Root)",
        "`[9, 5]`",
        "`0.6429, 0.3571`",
        "`0.9403 bits`"
      ],
      [
        "`[3, 2]` (Sunny / Rain)",
        "`[3, 2]`",
        "`0.6000, 0.4000`",
        "`0.9710 bits`"
      ],
      [
        "`[3, 4]` (Humidity High)",
        "`[3, 4]`",
        "`0.4286, 0.5714`",
        "`0.9852 bits`"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "GCD Simplification",
      "definition": "Dividing all class counts by Greatest Common Divisor (`[6, 2] -> [3, 1]`) leaves probabilities & Entropy 100% invariant.",
      "relevance": "Dramatically speeds up hand calculations!"
    },
    {
      "term": "Anchor Ratios",
      "definition": "Classic exact values (`[1,1]=1.0`, `[3,2]=0.971`, `[3,1]=0.811`, `[9,5]=0.940`) appearing across textbooks & exams.",
      "relevance": "Instant sanity verification anchors."
    },
    {
      "term": "Play Tennis Benchmark (`N=14`)",
      "definition": "Quinlan's famous `[9 Yes, 5 No]` dataset (`H = 0.9403`) testing `Outlook, Humidity, Windy, Temp`.",
      "relevance": "Universal textbook standard."
    },
    {
      "term": "Zero-Class Omission",
      "definition": "Never pass `0` inside `log₂`; drop empty zero categories safely first.",
      "relevance": "Exact limit conservation `0 * log2(0) = 0`."
    }
  ],
  "studioMode": "weighted",
  "formulas": [
    {
      "name": "Play Tennis Root `[9, 5]` Detailed Steps",
      "equation": "−(9/14)log₂(9/14) − (5/14)log₂(5/14) = −(0.6429)(−0.6374) − (0.3571)(−1.4854) = 0.4098 + 0.5305 = 0.9403",
      "notes": "Verified exact to 4 decimals!"
    },
    {
      "name": "Ratio `[3, 2]` (`[6, 4]` / `[30, 20]`) Detailed Steps",
      "equation": "−(0.6)·log₂(0.6) − (0.4)·log₂(0.4) = 0.4422 + 0.5288 = 0.9710 bits",
      "notes": "Appears on Sunny `[2,3]` and Rain `[3,2]` simultaneously!"
    },
    {
      "name": "Ratio `[6, 2]` -> `[3, 1]` Fast Calc",
      "equation": "−(0.75)log₂(0.75) − (0.25)log₂(0.25) = 0.75(0.4150) + 0.25(2.000) = 0.3113 + 0.5000 = 0.8113",
      "notes": "Notice `log2(0.25) = -2` gives exact integer `0.5000` right away!"
    },
    {
      "name": "Ratio `[3, 4]` (`Humidity=High`) Exact Calc",
      "equation": "−(3/7)log₂(3/7) − (4/7)log₂(4/7) = 0.5239 + 0.4613 = 0.9852 bits",
      "notes": "Extremely close to 50/50 (`0.985 bits`)."
    }
  ],
  "caseStudies": [
    {
      "location": "Play Tennis Table Walk",
      "title": "Every Single Child Node Entropy Computed Once cleanly",
      "detail": "Notice BOTH `Sunny [2, 3]` AND `Rain [3, 2]` equal exact same `0.9710` by symmetry, saving duplicate work!"
    },
    {
      "location": "Barrackpore Classroom Audit",
      "title": "Reducing `[60 PASS, 20 FAIL]` -> `[3, 1]`",
      "detail": "Students skipped `60/80` decimals immediately by recognizing `3:1 -> 0.8113` right away!"
    },
    {
      "location": "Kolkata FinTech Risk Score",
      "title": "Spotting Unnormalized Frequency Input Bug",
      "detail": "Passing `[0.6, 0.3]` (`sum = 0.9 != 1.0`) yielded broken sum `1.05`; verifying `sum(p) == 1.0` caught bug instantly."
    },
    {
      "location": "Multi-Class Inventory",
      "title": "Evaluating `[5 Budget, 3 Mid, 2 Flagship]` -> `1.4855`",
      "detail": "Checking `<= log2(3) = 1.585` confirmed precision rapidly."
    }
  ],
  "pitfalls": [
    "Re-computing `Sunny [2, 3]` AND `Rain [3, 2]` from scratch with opposite decimals—notice by symmetry both equal exact **`0.9710 bits`** cleanly!",
    "Rounding intermediate fractions `9/14 ≈ 0.6` too aggressively (`0.643` keeps 4-decimal accuracy cleanly, whereas rounding `0.64` -> `0.6` shifts Entropy from `0.940` all the way to `0.971`!!).",
    "Forgetting to divide by `N` (`e.g. computing -9*log2(9) - 5*log2(5)` without dividing by `14`!).",
    "Thinking `Entropy([3, 3])` equals `0.500` instead of `1.000` (`that's Gini 0.500!`)."
  ],
  "bestPractices": [
    "Keep at least 4 decimal precision during intermediate `(p_c)` divisions (`e.g. 9/14 = 0.6429`, not `0.6`).",
    "Simplify class vectors via GCD first (`[6, 2] -> [3, 1]`) and exploit symmetry (`H([a, b]) == H([b, a])`)!",
    "Sanity-check answer against nearby anchor values (`e.g. [3, 4]` is closer to 50/50 than `[3, 2]`, so `H([3, 4]) = 0.9852 > H([3, 2]) = 0.9710`!).",
    "Verify `sum(counts) == N` and drop zero entries before touching logs."
  ],
  "hintPrompt": "Check our Play Tennis studio above (`Outlook`, `Humidity`, `Windy`, `Temp`): spot why `Windy Weak [6, 2]` has exact Entropy `0.8113` (`= [3, 1]`) while `Strong [3, 3]` hits `1.0000`!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Without typing full logs, a student spots class counts `[120 PASS, 40 FAIL]` (`total 160`). Dividing cleanly by `40` yields `[3, 1]`. Exact Entropy?",
      "options": [
        {
          "label": "A",
          "text": "`0.8113 bits` (`identical to [3, 1]`!)"
        },
        {
          "label": "B",
          "text": "`0.9710 bits`"
        },
        {
          "label": "C",
          "text": "`0.9403 bits`"
        },
        {
          "label": "D",
          "text": "`32.45 bits` (`scaled by 40`)"
        }
      ],
      "correct": "A",
      "explanation": "Entropy depends exclusively on proportions (`[0.75, 0.25]`), never absolute scale!"
    },
    {
      "id": 2,
      "scenario": "Why is rounding `9/14` down coarsely to `0.6` bad when computing Play Tennis Root Entropy?",
      "options": [
        {
          "label": "A",
          "text": "Shifts answer falsely from true **`0.9403 bits`** all the way up to `0.9710 bits` (`since [0.6, 0.4] belongs to [3,2]!`)—keep >= 4 decimals!"
        },
        {
          "label": "B",
          "text": "Makes `log2(0.6)` turn positive"
        },
        {
          "label": "C",
          "text": "Turns Entropy negative"
        },
        {
          "label": "D",
          "text": "Zero effect past 1 decimal"
        }
      ],
      "correct": "A",
      "explanation": "Preserve >= 4 decimal places on proportions (or use integer-factored formula!) for sharp split comparisons."
    }
  ],
  "labFileName": "calculating_entropy_lab.py",
  "teacherNote": "Master Calculating entropy (Step-by-Step Drills • Computing H(S) on Real Subsets Cleanly) step by step: always filter non-zero proportions cleanly before applying log2, verify population weights (N_v / N) in weighted entropy sums, double-check that removed Information Gain + remaining Child Entropy equals Parent Entropy, and execute the attached Python lab cleanly."
};

const Topic5 = () => (
  <EntropyTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic5;
