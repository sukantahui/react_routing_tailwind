import React from "react";
import EntropyTopicShell from "../../entropy/EntropyTopicShell";
import labCode from "./topic6_files/calculating_weighted_entropy_lab.py?raw";
import noteText from "./topic6_files/topic6_note.txt?raw";
import questions from "./topic6_files/topic6_questions.js";

const TOPIC_DATA = {
  "topicIndex": 6,
  "title": "Calculating weighted entropy",
  "badgeCategory": "Conditional Entropy • Sample-Proportional Child Averaging",
  "heroSummary": "**Weighted Child Entropy (`Conditional Entropy H(Y | A)`)** totals each child node's Entropy weighted strictly by its share of parent samples `(N_v / N)`—preventing tiny 1-sample pure outliers from overpowering massive impure sibling buckets cleanly.",
  "kpis": [
    {
      "label": "Exact Formula",
      "value": "Σ (N_v / N) · H(S_v)",
      "sub": "Conditional entropy H(Y|A)"
    },
    {
      "label": "Size Conservation",
      "value": "Σ N_v == N_parent",
      "sub": "Weights must sum to 1.0!"
    },
    {
      "label": "Lower Value Means",
      "value": "Cleaner Child Split",
      "sub": "Drives Information Gain UP"
    },
    {
      "label": "Common Bug",
      "value": "Skipping Weights (N_v/N)",
      "sub": "Never take bare (H1+H2)/2!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Weighted Entropy After Splitting Data?",
      "body": "Also written as **Conditional Entropy `H(Y | A)`**, it computes `(N_1/N)·H(Child_1) + (N_2/N)·H(Child_2) + ... + (N_k/N)·H(Child_k)`—giving every branch proportional say matching how many records flowed down it."
    },
    {
      "heading": "Why Is Plain Unweighted Mean `(H_L + H_R) / 2` Disastrous?",
      "body": "Suppose Parent `[50 PASS, 50 FAIL]` (`H=1.000`) splits off `1` pure outlier `Left=[1, 0]` (`H=0.000`) & `Right=[49, 50]` (`H=0.9999`). Unweighted average outputs **`0.4999`**, pretending half the disorder disappeared when virtually NONE changed!! Proper weight `(1/100)*0 + (99/100)*0.9999 = 0.9899` (`true tiny Gain +0.010!`)."
    },
    {
      "heading": "How Do You Compute Weighted Entropy Without Fractions Messing Up Precision?",
      "body": "Evaluate each child's entropy `H_v`, keep fractions exact like `(5/14)*0.9710 + (4/14)*0 + (5/14)*0.9710`, multiply counts BEFORE dividing once at the end (`[5*0.9710 + 0 + 5*0.9710] / 14 = 9.710 / 14 = 0.6936 bits`)!"
    },
    {
      "heading": "When Does Weighted Entropy Drop All the Way Down to `0.000`?",
      "body": "ONLY when every single child bucket spawned by attribute `A` reaches `0.000` pure homogeneity (`100% single-class inside every branch`)!"
    }
  ],
  "metaphors": [
    {
      "icon": "🏫",
      "title": "School-Wide Average Across Unequal Classroom Sizes",
      "text": "Class A (`2` students, `100%` pass) and Class B (`98` students, `50%` pass) don't average `(100+50)/2 = 75%`—true school average weights by class size: `(2*100 + 98*50)/100 = 51%`!"
    },
    {
      "icon": "⚖️",
      "title": "Pure Overcast Branch Pulling `Outlook` Down",
      "text": "In Play Tennis, `Overcast [4Y, 0N]` carries weight `4/14` and `0.000` entropy—knocking `Outlook`'s weighted average way down cleanly to `0.6935`!"
    },
    {
      "icon": "📦",
      "title": "Summing Weighted Bits Across Chutes",
      "text": "Compute `(N_v * H_v)` total remaining bits inside each bin, add them up, then divide once by `N_parent`."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Averaging Style",
      "Split `[1,0] (n=1)` vs `[49,50] (n=99)`",
      "Result",
      "Verdict"
    ],
    "rows": [
      [
        "Unweighted `(H_L + H_R)/2`",
        "`(0.000 + 0.9999) / 2`",
        "`0.500 bits` (`+0.50` FAKE Gain!)",
        "BROKEN! Rewards peeling 1 single point off massive chaos!"
      ],
      [
        "Population Weighted `Σ(N_v/N)H_v`",
        "`(1/100)(0.0) + (99/100)(0.9999)`",
        "`0.9899 bits` (`+0.010` Real Gain)",
        "EXACT! Correctly flags useless `1-row` peel!"
      ],
      [
        "Balanced Clean Split `[50,0] & [0,50]`",
        "`0.5*(0) + 0.5*(0)`",
        "`0.0000 bits` (`+1.000` Max Gain)",
        "OPTIMAL! Zero weighted bits left!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Weighted Average Entropy (`H(Y | A)`)",
      "definition": "Sample-size proportional mean of child entropies: `Σ_{v} (N_v / N) · H(S_v)`.",
      "relevance": "Exact remaining conditional uncertainty."
    },
    {
      "term": "Total Sum-of-Bits Numerator",
      "definition": "`Σ_v N_v · H(S_v)` — summing weighted terms once BEFORE dividing once by `N_parent`.",
      "relevance": "Avoids rounding 3 separate `(N_v/N)` decimals!"
    },
    {
      "term": "Singleton-Peel Fallacy",
      "definition": "Thinking splitting off 1 pure sample makes weighted impurity half as messy.",
      "relevance": "Completely eliminated by `(N_v / N)` weights."
    },
    {
      "term": "Convexity Upper Bound",
      "definition": "Weighted child entropy ALWAYS stays `<= H(Parent)`.",
      "relevance": "Guarantees non-negative Information Gain."
    }
  ],
  "studioMode": "weighted",
  "formulas": [
    {
      "name": "Conditional / Weighted Child Entropy",
      "equation": "H(S | A) = Σ_{v ∈ Branches(A)}  ( |S_v| / |S| ) · H(S_v)",
      "notes": "Weights satisfy Σ (|S_v| / |S|) == 1.0."
    },
    {
      "name": "Single-Division Exam Shortcut",
      "equation": "H(S | A) = [ Σ_v  |S_v| · H(S_v) ] / |S|",
      "notes": "Multiply `5 * 0.9710 + 4 * 0 + 5 * 0.9710 = 9.710`, divide once by `14` = **0.6935**!"
    },
    {
      "name": "Outlook Detailed Play Tennis Check",
      "equation": "(5/14)·0.9710 + (4/14)·0.000 + (5/14)·0.9710 = (10/14)·0.9710 = 0.6935 bits",
      "notes": "Matches studio card cleanly!"
    },
    {
      "name": "Humidity Detailed Play Tennis Check",
      "equation": "(7/14)·0.9852 + (7/14)·0.5917 = 0.5 · (1.5769) = 0.7885 bits",
      "notes": "When two children match size `[7, 7]`, weights simplify to `0.5` each!"
    }
  ],
  "caseStudies": [
    {
      "location": "Play Tennis Benchmark (`N=14`)",
      "title": "Why `Humidity` (`[7, 7]`) Simplified to Exact Half-Average!",
      "detail": "High (`7` days) and Normal (`7` days) held identical `50%` weight shares (`7/14 = 0.5`), averaging `(0.9852 + 0.5917) / 2 = 0.7885` cleanly!"
    },
    {
      "location": "Barrackpore Coding Bug Clinic",
      "title": "Student Caught `[99, 1]` Peel Cheating Instantly",
      "detail": "Once student added `(N_v / N)` weights inside their custom CART function, `[99, 1]` drops tumbled from `#1 fake split` down to bottom rank!"
    },
    {
      "location": "Kolkata FinTech Risk Modeling",
      "title": "Evaluating 3-Branch Employment Status Weighted Entropy",
      "detail": "`Salaried (1000 rows)`, `Business (400 rows)`, `Student (100 rows)`: weighting kept `Salaried` accuracy 10x heavier than `Student` noise."
    },
    {
      "location": "Shyamnagar Retail Promotion",
      "title": "Checking Zero-Entropy Sub-Bucket Shortcut",
      "detail": "Whenever a child bucket is 100% pure (`e.g. Overcast [4,0]`), its `N_v * H_v = 4 * 0 = 0` term drops cleanly without computing ANY log!"
    }
  ],
  "pitfalls": [
    "Taking simple unweighted mean `(H_1 + H_2) / 2` when branch counts `N_1 != N_2` differ!",
    "Forgetting that `Σ N_v` MUST equal exact `N_parent` (`never skip samples when summing weights!`).",
    "Dividing by number of branches (`3`) instead of total sample count `N` (`14`)!",
    "Rounding child entropies and weights prematurely to 1 decimal place (`accumulate 4+ decimals, round only at final print!`)."
  ],
  "bestPractices": [
    "Sum `N_v * H_v` first across non-pure children, THEN divide once by `N_parent` at the end (`cleaner & less rounding error!`).",
    "Verify weight sum `(N_1 + N_2 + ...)/N == 1.000` before computing products.",
    "Whenever a child is pure (`0`), skip its term immediately cleanly (`N_v * 0 == 0`).",
    "Double check final weighted value sits strictly `<= H(Parent)` and `>= min(H_children)`."
  ],
  "hintPrompt": "Check `Outlook` vs `Humidity` in the Weighted Split Studio above! Look at each child card's bottom gray line: `Weight Share: (n/14) * H(child)` summing right up to `Weighted Child Entropy`!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Parent `S` (`N = 10`, `H = 1.000`) splits into pure `Left [1 PASS, 0 FAIL]` (`n=1`) and chaotic `Right [4 PASS, 5 FAIL]` (`n=9, H=0.9911`). Compute true **Weighted Child Entropy**:",
      "options": [
        {
          "label": "A",
          "text": "`0.8920 bits` (`(1/10)*0.0 + (9/10)*0.9911 = 0.8920` -> small real Gain `+0.1080`!)"
        },
        {
          "label": "B",
          "text": "`0.4955 bits` (`(0 + 0.9911)/2` unweighted error!)"
        },
        {
          "label": "C",
          "text": "`0.9911 bits`"
        },
        {
          "label": "D",
          "text": "`0.0000 bits`"
        }
      ],
      "correct": "A",
      "explanation": "Never use unweighted `(H1+H2)/2` across unequal children sizes!"
    },
    {
      "id": 2,
      "scenario": "When evaluating `Temperature` (`Hot n=4, Mild n=6, Cool n=4`, total `N=14`), why divide `4*H_Hot + 6*H_Mild + 4*H_Cool` by `14` instead of `3`?",
      "options": [
        {
          "label": "A",
          "text": "Because weighted Entropy averages per **sample observation** (`N=14`), NOT unweighted across 3 categorical folders!"
        },
        {
          "label": "B",
          "text": "Either `14` or `3` produces identical Gain"
        },
        {
          "label": "C",
          "text": "`3` is only used for Gini"
        },
        {
          "label": "D",
          "text": "Dividing by `3` works if Cool=Mild"
        }
      ],
      "correct": "A",
      "explanation": "Population conservation weights each sample equally (`N_v / N`)."
    }
  ],
  "labFileName": "calculating_weighted_entropy_lab.py",
  "teacherNote": "Master Calculating weighted entropy (Conditional Entropy • Sample-Proportional Child Averaging) step by step: always filter non-zero proportions cleanly before applying log2, verify population weights (N_v / N) in weighted entropy sums, double-check that removed Information Gain + remaining Child Entropy equals Parent Entropy, and execute the attached Python lab cleanly."
};

const Topic6 = () => (
  <EntropyTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic6;
