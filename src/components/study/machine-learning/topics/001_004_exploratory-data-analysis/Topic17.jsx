import React from "react";
import EdaTopicShell from "../../eda/EdaTopicShell";
import labCode from "./topic17_files/practice_problems_lab.py?raw";
import noteText from "./topic17_files/topic17_note.txt?raw";
import questions from "./topic17_files/topic17_questions.js";

const TOPIC_DATA = {
  "topicIndex": 17,
  "title": "Practice Problems",
  "badgeCategory": "Graded Problem Set & Verification",
  "heroSummary": "Sharpen every quantitative and visual EDA skill through graded numerical exercises, Python verification labs, and real West Bengal dataset debugging drills — covering Central Tendency, Bessel Variance, Tukey Fences, Frequency Bins, Pearson Traps, and Visualization Selection.",
  "kpis": [
    {
      "label": "Problem Sets",
      "value": "6 Graded Numericals",
      "sub": "Step-by-step proofs"
    },
    {
      "label": "Python Script",
      "value": "Auto-Verified Assert Suite",
      "sub": "Exact math verification"
    },
    {
      "label": "Coverage",
      "value": "Topics 0 – 16",
      "sub": "Comprehensive Synthesis"
    },
    {
      "label": "Focus Areas",
      "value": "Math + Edge Cases + Plots",
      "sub": "Exam & Interview Ready"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Does This Practice Module Build?",
      "body": "Hands-on calculation fluency and diagnostic judgment across all descriptive, bivariate, and visual EDA concepts."
    },
    {
      "heading": "Why Practice Pen-and-Paper + Python Together?",
      "body": "Computing quartiles, sample variance (`N-1`), and Tukey fences by hand ensures formulas become second nature while Python asserts catch off-by-one bugs."
    },
    {
      "heading": "How to Tackle Each Practice Problem?",
      "body": "Solve the numbers cleanly first without running Python, predict which visual or transform applies, then verify exact numeric decimals using the Python lab."
    },
    {
      "heading": "When Are You Ready for Topic 18 Master Quiz?",
      "body": "When you can identify skew direction, pick `ddof=1` vs `ddof=0`, compute Tukey whiskers cleanly, spot Simpson's Paradox, and choose the right plot 100% accurately."
    }
  ],
  "metaphors": [
    {
      "icon": "🏋️",
      "title": "Mock Gym Before Competition",
      "text": "Reading how weights work never builds muscle; solving concrete numeric tables and Python asserts locks formulas permanently."
    },
    {
      "icon": "🧪",
      "title": "Lab Test Assert Bench",
      "text": "Just as Coder & AccoTax learners run unit tests on Java/Python labs, verifying EDA hand-calculations with `assert` builds total confidence."
    },
    {
      "icon": "🎯",
      "title": "Root-Cause Error Checklist",
      "text": "Each problem pairs raw numbers with one subtle trap (unsorted lists, ddof mismatch, r=0 curve, truncated bar axis)."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Practice Skill",
      "Common Exam Trap",
      "Verified Golden Check"
    ],
    "rows": [
      [
        "Median & Quartiles",
        "Forgetting to sort raw input list first",
        "Always write sorted indices `0..N-1` before indexing"
      ],
      [
        "Sample Variance `s²`",
        "Dividing by `N` instead of `N - 1`",
        "Use `(N - 1)` for sample variance (`ddof=1`)"
      ],
      [
        "Box Plot Whisker",
        "Drawing whisker to `Q3 + 1.5*IQR` instead of max inlier",
        "Whisker stops on farthest actual element inside fence"
      ],
      [
        "Correlation Reading",
        "Claiming `r = 0` means zero relationship",
        "Check scatter plot for parabola/curves first"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Assertion Verification",
      "definition": "Writing programmatic `assert abs(val - expected) < 1e-6` checks to prove hand derivations match exact formulas.",
      "relevance": "Zero guesswork in quantitative labs."
    },
    {
      "term": "Edge-Case Testing",
      "definition": "Checking formulas on even vs odd N, tied modes, zero IQR, and negative values.",
      "relevance": "Eliminates subtle exam/interview slips."
    },
    {
      "term": "Diagnostic Triage",
      "definition": "Deciding Fix vs Flag vs Cap vs Log-Transform based on domain validity.",
      "relevance": "Translates raw flags into clean ML pipelines."
    },
    {
      "term": "Unit Invariance Check",
      "definition": "Confirming whether scaling by ×100 leaves a metric (`r`, skew, Z-score) invariant or scales it (`s`, `s²`).",
      "relevance": "Great quick conceptual sanity test."
    }
  ],
  "studioMode": "practice_workbench",
  "formulas": [
    {
      "name": "Practice Quick-Reference Equations",
      "equation": "s^2 = SS/(N-1)  |  IQR = Q3-Q1  |  Fence = [Q1-1.5*IQR, Q3+1.5*IQR]  |  M = 0.6745*(x-Med)/MAD",
      "notes": "Keep these four core expressions memorized cleanly for rapid problem solving."
    },
    {
      "name": "Transformation Scaling Laws",
      "equation": "Var(a*X + b) = a^2 * Var(X)   |   r(a*X + b, c*Y + d) = sign(a*c) * r(X, Y)",
      "notes": "Notice additive shift `+b` never alters Variance, Std Dev, Range, IQR, or Correlation!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Revision Sprint",
      "title": "Solving Unsorted Quartile & Variance Drills",
      "detail": "Students caught unsorted-input traps and `ddof=0` vs `ddof=1` discrepancies in under 15 minutes."
    },
    {
      "location": "Kolkata Mock Data Audit Challenge",
      "title": "Spotting 4 Planted Bugs in 1 CSV",
      "detail": "Cohort uncovered `-999` nulls, `\"₹\"` strings, 1 duplicate ID, and skewed `log1p` targets systematically."
    }
  ],
  "pitfalls": [
    "Using raw `np.var(x)` without `ddof=1` when checking sample variance homework.",
    "Reporting Mean of an even count incorrectly or forgetting to sort first.",
    "Applying Z-score `|z| > 3` blindly on 6-element outlier arrays."
  ],
  "bestPractices": [
    "Solve numerically on paper first, then verify using `practice_problems_lab.py`.",
    "Test every metric with one known edge case (e.g., adding constant `+10` checks shift rules).",
    "Cross-verify chart choices against variable type (`1 Num`, `1 Cat`, `2 Num`)."
  ],
  "hintPrompt": "If every student at Coder & AccoTax gets `+5` bonus marks on a test, which TWO metrics change by `+5` (`Mean`, `Median`) and which FOUR metrics remain completely unchanged (`Range`, `IQR`, `Std Dev`, `Correlation`)?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Every salary in dataset X is multiplied by 2 and then ₹1,000 bonus is added (`Y = 2*X + 1000`). What happens to Standard Deviation?",
      "options": [
        {
          "label": "A",
          "text": "Doubles (multiplied by 2; +1000 cancels)"
        },
        {
          "label": "B",
          "text": "2*OldStd + 1000"
        }
      ],
      "correct": "A",
      "explanation": "Shifts (+1000) leave spread unchanged; multiplying by 2 scales Std Dev by 2."
    },
    {
      "id": 2,
      "scenario": "Sample `[2, 4, 6, 8, 10]` has Mean = 6. What is its Sample Variance `s²` (N-1)?",
      "options": [
        {
          "label": "A",
          "text": "8.0"
        },
        {
          "label": "B",
          "text": "10.0"
        }
      ],
      "correct": "B",
      "explanation": "Deviations [-4,-2,0,2,4] square to [16,4,0,4,16], sum = 40. Divide by (5 - 1) = 4 => 40/4 = 10.0!"
    }
  ],
  "labFileName": "practice_problems_lab.py",
  "teacherNote": "Work through the 4 verified assertions in `practice_problems_lab.py` and trace every constant-shift/scaling law by hand before launching Topic 18's Master Quiz! — Sukanta Hui"
};

export default function Topic17() {
  return (
    <EdaTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
