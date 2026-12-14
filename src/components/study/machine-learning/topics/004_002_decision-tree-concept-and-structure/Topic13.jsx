import React from "react";
import DtTopicShell from "../../decision-tree/DtTopicShell";
import labCode from "./topic13_files/worked_example_1_student_pass_fail_decision_tree_lab.py?raw";
import noteText from "./topic13_files/topic13_note.txt?raw";
import questions from "./topic13_files/topic13_questions.js";

const TOPIC_DATA = {
  "topicIndex": 13,
  "title": "Worked Example 1: Student pass/fail decision tree",
  "badgeCategory": "Worked Case Study 1 • End-to-End Academic Risk Classifier",
  "heroSummary": "Full hand-traced and coded Student Pass/Fail classifier on 12 Barrackpore institute records (`Attendance%, MockScore%, LabsDone`): computing Root Gini selection (`Attendance >= 75%`), conditional Depth-1/2 sub-splits, extracting all 4 IF-THEN rules, and scoring unseen peers (`Sachin, Mahima, Tuhina`).",
  "kpis": [
    {
      "label": "Training Cohort",
      "value": "12 Labeled Students",
      "sub": "3 numeric features -> PASS/FAIL"
    },
    {
      "label": "Elected Root",
      "value": "Attendance >= 75%",
      "sub": "Instant pure FAIL branch!"
    },
    {
      "label": "Final Tree Size",
      "value": "3 Splits -> 4 Leaves",
      "sub": "Clean Max Depth = 3"
    },
    {
      "label": "Unseen Eval",
      "value": "100% Rule Traceable",
      "sub": "Mentor action plan per leaf"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Makes Student Pass/Fail Ideal for Teaching Trees?",
      "body": "All 3 columns carry completely different scales (`Attendance 45–96%`, `Mock 35–92%`, `Labs 1–10`) yet CART requires ZERO scaling and compiles into clear mentoring rules parents immediately grasp!"
    },
    {
      "heading": "Why Did `Attendance >= 75%` Win Root Over `MockScore`?",
      "body": "Because EVERY student below `75%` attendance failed (`pure [0 PASS, 4 FAIL] leaf right at Depth 1!`), yielding sharper Gini Gain than cutting MockScore first."
    },
    {
      "heading": "How Does Depth 2 Handle Borderline Regular Attendees?",
      "body": "Students attending `>= 75%` yet scoring `Mock < 50%` route into Internal Node 2 (`Labs >= 6?`), recovering diligent practical learners (`PASS`) while catching passive absentees (`FAIL`)!"
    },
    {
      "heading": "When Should Mentors Inspect Borderline Leaves?",
      "body": "Before final board exams—running the tree mid-semester flags `Att < 75%` early while time remains to improve attendance & complete missing labs!"
    }
  ],
  "metaphors": [
    {
      "icon": "📋",
      "title": "Mid-Term Academic Safety Net",
      "text": "Instead of generic 'Study harder!', each Leaf points cleanly to the exact missing habit: `'Attendance Recovery'` vs `'Mock Exam Practice'` vs `'Complete Lab Backlog'`!"
    },
    {
      "icon": "🚦",
      "title": "Three-Checkpoint Passing Gate",
      "text": "Gate 1 checks Presence (`Att >= 75%`); Gate 2 checks Theory (`Mock >= 50%`); Gate 3 rescues Practical Consistency (`Labs >= 6`)!"
    },
    {
      "icon": "🛡️",
      "title": "Immediate Pure Fail Exit",
      "text": "Once Gate 1 fails, Gate 2 & 3 don't even run—clean short-circuit!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Leaf Path (Rule)",
      "Route Profile",
      "Training Counts",
      "Mentor Action Plan"
    ],
    "rows": [
      [
        "Rule 1: `Att < 75%`",
        "Low attendance drop",
        "`[0 PASS, 4 FAIL]` (`100% FAIL`)",
        "Urgent parent call + attendance catch-up"
      ],
      [
        "Rule 2: `Att >= 75% AND Mock >= 50%`",
        "Steady all-rounders",
        "`[5 PASS, 0 FAIL]` (`100% PASS`)",
        "Advance to Mock Papers & Capstone projects"
      ],
      [
        "Rule 3: `Att >= 75% AND Mock < 50% AND Labs >= 6`",
        "Dedicated practical rescue",
        "`[2 PASS, 0 FAIL]` (`100% PASS`)",
        "Timed theory MCQ drills (labs strong!)"
      ],
      [
        "Rule 4: `Att >= 75% AND Mock < 50% AND Labs < 6`",
        "At-risk high presence, low output",
        "`[0 PASS, 1 FAIL]` (pruning caution!)",
        "Mandatory 1-on-1 lab + concept clinic"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Pure Early Exit",
      "definition": "Right-side Root child `[0 PASS, 4 FAIL]` terminates immediately at Depth 1 (`Gini = 0.000`).",
      "relevance": "Asymmetric depth cuts wasted checks."
    },
    {
      "term": "Subgroup Recovery Split",
      "definition": "Feature `Labs >= 6` appearing only under `Mock < 50%` subgroup.",
      "relevance": "Captures real pedagogical interaction!"
    },
    {
      "term": "Unseen Batch Inference",
      "definition": "Routing unseen students (`Abhronila, Swadeep, Arjun`) down learned predicates without touching `y_test`.",
      "relevance": "Strict train/test integrity."
    },
    {
      "term": "Support Count Watch",
      "definition": "Checking small `[0, 1]` leaves before relying overly on narrow rules.",
      "relevance": "Gather more cohorts cleanly."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Root Impurity (7 PASS, 5 FAIL out of 12)",
      "equation": "Gini_Root = 1 − ( (7/12)² + (5/12)² ) = 1 − (49+25)/144 = 70/144 ≈ 0.4861",
      "notes": "High mixed initial chaos before first split."
    },
    {
      "name": "Root Split Weighted Child Impurity (Att < 75% -> [0,4] & Att >= 75% -> [7,1])",
      "equation": "Gini_W = (4/12)·0.000 + (8/12)·[1 − (7/8)² − (1/8)²] = (2/3)·(14/64) = 0.1458",
      "notes": "Massive Gini Gain = 0.4861 - 0.1458 = +0.3403!"
    },
    {
      "name": "Depth 1 Sub-Split (`Mock >= 50%` on Att>=75 subgroup [7, 1])",
      "equation": "Splits [7 PASS, 1 FAIL] cleanly into [5 PASS, 0 FAIL] (Gini=0) and [2 PASS, 1 FAIL]!",
      "notes": "Almost pure immediately; Depth 2 resolves final split!"
    },
    {
      "name": "Final Depth & Leaf Check",
      "equation": "3 Decision Splits (Root + 2 Internal)  ⇒  4 Disjoint Leaves (Max Depth = 3)",
      "notes": "Matches `TreeAnatomyExplorer` diagram verbatim!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Tuition Center",
      "title": "Early Warning Prediction 45 Days Pre-Board",
      "detail": "Trained on 2025 cohort to forecast 2026 mid-term risks cleanly without opaque math."
    },
    {
      "location": "Naihati Polytechnic Lab",
      "title": "Why Unscaled Percentages & Lab Counts Need Zero StandardScaler",
      "detail": "Threshold `75.0` (%) and `5.5` (labs) kept readable crystal labels automatically."
    },
    {
      "location": "Chandan Pukur Mentor Sync",
      "title": "Turning Rule 3 Into Positive Reinforcement",
      "detail": "Learners finishing `>= 6` practical labs despite low theory mocks gained targeted theory guidance rather than blanket remedial warnings."
    },
    {
      "location": "Data Hygiene Check",
      "title": "Stripping Student Roll IDs First",
      "detail": "Keeping only behavioral columns prevented memorizing alphabetical surname patterns."
    }
  ],
  "pitfalls": [
    "Including final term practical grades inside `X` (`severe target leakage!`—use mid-semester predictors only!).",
    "Forgetting to check unseen validation students separately from the 12 training rows.",
    "Scaling `Attendance` & `Labs` needlessly before plotting (`harder for teachers to read z = +0.42` vs `>= 75%`!).",
    "Expecting every student scoring `Mock < 50%` to automatically fail (`misses Labs >= 6 recovery path!`)."
  ],
  "bestPractices": [
    "Leave numerical features unscaled in `fit` cleanly so node thresholds stay intuitive (`>= 75%`, `>= 6 labs`).",
    "Print exact `[PASS, FAIL]` counts inside every Leaf rule to track small-sample tails honestly.",
    "Route predictions with both final Verdict AND active fired Rule reason string!",
    "Keep tree depth tight (`<= 3`) so teachers memorize & act on all rules easily."
  ],
  "hintPrompt": "Watch `worked_example_1_student_pass_fail_decision_tree_lab.py` compute `Gini_Root = 0.4861`, automatically pick `Attendance <= 73.5` (clean split around 75%), grow Depth 2 `Labs`, and trace predictions cleanly!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "In Worked Example 1, a regular student has `Attendance = 84%`, `MockScore = 44%`, and `LabsDone = 8`. Following our tree (`Att>=75 -> Mock>=50 -> Labs>=6`), what does the tree predict?",
      "options": [
        {
          "label": "A",
          "text": "`PASS` (`via Labs Recovery path: Att >= 75 AND Mock < 50 AND Labs >= 6`!)"
        },
        {
          "label": "B",
          "text": "`FAIL` (`because MockScore < 50%`)"
        },
        {
          "label": "C",
          "text": "`FAIL` (`because Attendance < 90%`)"
        },
        {
          "label": "D",
          "text": "Ambiguous tie `50/50`"
        }
      ],
      "correct": "A",
      "explanation": "Branch `False` off `MockScore >= 50` enters `Labs >= 6` (`8 >= 6 == True`), routing cleanly to `PASS`!"
    },
    {
      "id": 2,
      "scenario": "Why is keeping `Attendance (0-100)` and `LabsDone (0-10)` UNSCALED better here when generating parent counseling reports?",
      "options": [
        {
          "label": "A",
          "text": "Thresholds stay in native human units (`Attendance >= 75%` rather than cryptic `z >= +0.18`), with ZERO change in tree accuracy!"
        },
        {
          "label": "B",
          "text": "Trees refuse StandardScaler inputs completely"
        },
        {
          "label": "C",
          "text": "Scaling causes 100% error"
        },
        {
          "label": "D",
          "text": "Gini only accepts integer numbers"
        }
      ],
      "correct": "A",
      "explanation": "Threshold splits are affine rank-invariant, so native units maximize readability at zero accuracy loss."
    }
  ],
  "labFileName": "worked_example_1_student_pass_fail_decision_tree_lab.py",
  "teacherNote": "Focus carefully on Worked Example 1: Student pass/fail decision tree (Worked Case Study 1 • End-to-End Academic Risk Classifier). Notice how Decision Trees keep native INR and percentage units readable without StandardScaler, always conserve sample counts across branches, and require regularizing depth or pruning ccp_alpha to stop memorizing noise. Step through the attached Python lab line by line before advancing."
};

const Topic13 = () => (
  <DtTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic13;
