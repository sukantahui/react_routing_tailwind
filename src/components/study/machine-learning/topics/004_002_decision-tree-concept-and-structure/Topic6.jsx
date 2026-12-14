import React from "react";
import DtTopicShell from "../../decision-tree/DtTopicShell";
import labCode from "./topic6_files/decision_rules_lab.py?raw";
import noteText from "./topic6_files/topic6_note.txt?raw";
import questions from "./topic6_files/topic6_questions.js";

const TOPIC_DATA = {
  "topicIndex": 6,
  "title": "Decision rules",
  "badgeCategory": "Rule Extraction • IF-THEN Logical Conjunctions",
  "heroSummary": "Every Root-to-Leaf path in a Decision Tree translates identically into one conjunctive IF...AND...THEN rule—guaranteeing mutually exclusive coverage (`every input fires exactly 1 rule!`) and crystal-clear stakeholder compliance.",
  "kpis": [
    {
      "label": "1-to-1 Rule Map",
      "value": "1 Path = 1 IF Rule",
      "sub": "L leaves -> L exact rules"
    },
    {
      "label": "Path Operator",
      "value": "Logical AND (∧)",
      "sub": "Root ∧ Internal -> Leaf"
    },
    {
      "label": "Across Leaves",
      "value": "Disjoint OR (∨)",
      "sub": "Two PASS leaves = two paths"
    },
    {
      "label": "Sklearn Helper",
      "value": "export_text(tree)",
      "sub": "Instant rule dump!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Are Decision Rules Inside a Tree?",
      "body": "A symbolic `IF cond_1 AND cond_2 ... THEN outcome` sentence constructed by walking down edges from the Root Node to any single terminal Leaf Node."
    },
    {
      "heading": "Why Do Banks & Auditors Love Extracted Decision Rules?",
      "body": "Law & credit compliance requires human reason codes ('Declined because CreditScore < 700 AND Collateral == No'). Decision Rules give verbatim plain-English justifications!"
    },
    {
      "heading": "How Do Multiple Leaves for the Same Class Combine?",
      "body": "Within one rule path conditions join via `AND`; across two separate `PASS` leaves, rules combine via disjoint `OR`: `PASS iff (Path A) OR (Path B)`!"
    },
    {
      "heading": "When Can Redundant Rule Clauses Be Simplified?",
      "body": "When an interval test appears twice on a path (`Income >= 30k AND Income >= 55k`), collapse directly to the tighter condition (`Income >= 55k`) cleanly!"
    }
  ],
  "metaphors": [
    {
      "icon": "📜",
      "title": "Automated Policy Handbook",
      "text": "Instead of analysts guessing 15 manual Excel rules with accidental gaps, the tree compiles an exhaustive gap-free policy book!"
    },
    {
      "icon": "🔗",
      "title": "Chain of ANDs Down, ORs Across",
      "text": "Every branch step tightens your filter (`AND`), while alternative winning leaves offer parallel roads (`OR`) to PASS!"
    },
    {
      "icon": "⚖️",
      "title": "Legal Reason-Code Generator",
      "text": "Walking the firing rule prints exact auditable proof of why Application #409 got approved vs declined."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Rule System Aspect",
      "Extracted Tree Rules",
      "Hand-Written Nested Rules"
    ],
    "rows": [
      [
        "Coverage Completeness",
        "Guaranteed 100% exhaustive (`zero blind spots!`)",
        "Easy to accidentally omit boundary `==` cases"
      ],
      [
        "Rule Overlap Conflict",
        "Impossible (`disjoint rectangles never collide!`)",
        "Frequent `2 rules match same person differently!` bug"
      ],
      [
        "Threshold Tuning",
        "Learned strictly from impurity data `(X, y)`",
        "Guessed manually from subjective intuition"
      ],
      [
        "Clause Count / Rule",
        "Equals Leaf's depth (`e.g. Depth 3 -> 3 AND clauses`)",
        "Unbounded ad-hoc spaghetti conditions"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Rule Antecedent (`IF ...`)",
      "definition": "Conjunction (`AND`) of all threshold conditions along the Root-to-Leaf path.",
      "relevance": "Defines exact rectangular hyperbox in feature space."
    },
    {
      "term": "Rule Consequent (`THEN ...`)",
      "definition": "Terminal Leaf verdict (`PASS / FAIL`, probability, and sample support `n`).",
      "relevance": "Actionable output of rule."
    },
    {
      "term": "Rule Support & Confidence",
      "definition": "Support = `% of dataset hitting this leaf`; Confidence = `accuracy inside leaf` (`e.g. 18/19 = 94.7%`).",
      "relevance": "Audits strong general laws vs noisy 1-sample rules."
    },
    {
      "term": "Disjunctive Normal Form (`DNF`)",
      "definition": "Logical `(A ∧ B) ∨ (A ∧ ¬B ∧ C)` sum-of-products summarizing ALL rules for class 1.",
      "relevance": "Mathematically exact translation of classification trees!"
    }
  ],
  "studioMode": "anatomy",
  "formulas": [
    {
      "name": "Single Rule Representation",
      "equation": "Rule_L:  IF  (x_{j1} ⋈ t_1) ∧ (x_{j2} ⋈ t_2) ∧ ... ∧ (x_{jd} ⋈ t_d)  THEN  ŷ_L",
      "notes": "Conjunction of every edge encountered from Root to Leaf L."
    },
    {
      "name": "Class Rule Union (DNF)",
      "equation": "Predict(PASS) ⇔ Rule_{L1}(x) ∨ Rule_{L3}(x)   [Disjoint OR across PASS leaves]",
      "notes": "Since leaves never intersect, at most ONE disjunct fires!"
    },
    {
      "name": "Rule Support Fraction",
      "equation": "Support(Rule_L) = N_L / N_total",
      "notes": "Measures how common that rule scenario is."
    },
    {
      "name": "Rule Confidence (Precision inside Leaf)",
      "equation": "Confidence(Rule_L -> c) = N_{L, c} / N_L",
      "notes": "Pure leaves carry 1.00 confidence (`watch small N_L!`)."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Coaching Institute",
      "title": "Converting Depth-3 Tree Into Parent Counseling Letter",
      "detail": "Extracted 4 clean IF-THEN rules so mentors spotted `Attendance >= 75% AND Mock < 50% AND Labs < 6` immediately as actionable lab recovery plans!"
    },
    {
      "location": "Kolkata Bank Compliance Audit",
      "title": "Eliminating Duplicate Conflicting Excel Rules",
      "detail": "Replaced 18 conflicting spreadsheet underwriting tabs with 7 non-overlapping Decision Tree leaves."
    },
    {
      "location": "Shyamnagar Retail Promotion",
      "title": "High-Support Discount Rule Selection",
      "detail": "Targeted ONLY rules exceeding `Support >= 10%` and `Confidence >= 85%` so marketing skipped fragile edge paths."
    },
    {
      "location": "Salt Lake DevOps Alerting",
      "title": "Compiling Tree Directly Into Zero-Latency `if/else` Code",
      "detail": "Exported a 4-level tree cleanly into pure Python `if/else` micro-service scoring 50,000 requests/sec without importing heavy ML runtimes!"
    }
  ],
  "pitfalls": [
    "Thinking multiple leaves can fire simultaneously (`impossible in a single Decision Tree—only ONE leaf matches any point!`).",
    "Forgetting to merge redundant bounds along the same axis (`Attendance >= 75 AND Attendance >= 82` simplifies cleanly to `Attendance >= 82`!).",
    "Deploying rules with high confidence (`100%`) yet tiny support (`1/1` single sample) into production policy!",
    "Confusing `Rule Precision` (`Confidence` inside leaf) with `Global Accuracy` across all leaves."
  ],
  "bestPractices": [
    "Sort extracted rules by `(Confidence, Support)` descending so stakeholders verify highest-impact laws first.",
    "Simplify repeated single-feature bounds (`tightest lower & upper bracket`) before exporting to human handbooks.",
    "Compile production trees via recursive `export_rules` into audit logs displaying exact firing clauses.",
    "Always pair numeric confidence with raw leaf denominator (`e.g. 94.7% [18/19]`, not bare `%`!)."
  ],
  "hintPrompt": "Notice Topic 0 SVG exports `4 Leaves = 4 mutually exclusive IF-THEN rules`. Check that every possible `(Attendance, MockScore, Labs)` tuple satisfies EXACTLY ONE rule!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "If a binary CART tree has `9` terminal Leaves, how many distinct IF-THEN decision rules exist across the whole tree?",
      "options": [
        {
          "label": "A",
          "text": "Exactly `9` mutually exclusive rules (`one per Leaf`), partitioning 100% of inputs without overlap!"
        },
        {
          "label": "B",
          "text": "`18` overlapping rules"
        },
        {
          "label": "C",
          "text": "`8` rules (`Nodes - 1`)"
        },
        {
          "label": "D",
          "text": "Depends on test set row count"
        }
      ],
      "correct": "A",
      "explanation": "Each Root-to-Leaf walk defines 1 unique conjunctive rule."
    },
    {
      "id": 2,
      "scenario": "Along a single path from Root to Leaf you read `Income >= 30,000` at Root and `Income >= 55,000` at Depth 2. How should you report this cleaner rule?",
      "options": [
        {
          "label": "A",
          "text": "Simplify redundant lower bound cleanly down to `Income >= 55,000` (`55k` strictly dominates `30k`!)"
        },
        {
          "label": "B",
          "text": "Replace with `OR`"
        },
        {
          "label": "C",
          "text": "Keep `30,000` and discard `55,000`"
        },
        {
          "label": "D",
          "text": "Average them into `42,500`"
        }
      ],
      "correct": "A",
      "explanation": "Conjunction `A >= 30k AND A >= 55k` simplifies logically to `A >= 55k`."
    }
  ],
  "labFileName": "decision_rules_lab.py",
  "teacherNote": "Focus carefully on Decision rules (Rule Extraction • IF-THEN Logical Conjunctions). Notice how Decision Trees keep native INR and percentage units readable without StandardScaler, always conserve sample counts across branches, and require regularizing depth or pruning ccp_alpha to stop memorizing noise. Step through the attached Python lab line by line before advancing."
};

const Topic6 = () => (
  <DtTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic6;
