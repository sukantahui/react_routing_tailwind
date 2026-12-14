import React from "react";
import DtPracticeTopicShell from "../../dt-practice/DtPracticeTopicShell";
import labCode from "./topic5_files/interpreting_decision_rules_lab.py?raw";
import noteText from "./topic5_files/topic5_note.txt?raw";
import { questions } from "./topic5_files/topic5_questions.js";

const TOPIC_DATA = {
  "topicIndex": 5,
  "title": "Interpreting decision rules",
  "badgeCategory": "Human Governance • Explaining Model Paths to Stakeholders",
  "heroSummary": "Interpreting Decision Rules bridges pure math outputs (`export_text`) into actionable executive policies and plain-English client explanations—checking **Rule Coverage (Support)**, **Leaf Precision (Confidence)**, **Lift over Baseline**, and **Simplifying Redundant Interval Bounds**.",
  "kpis": [
    {
      "label": "Support Share",
      "value": "n_Leaf / N_Total",
      "sub": "Population covered by rule"
    },
    {
      "label": "Rule Confidence",
      "value": "Correct / n_Leaf",
      "sub": "Empirical accuracy in leaf"
    },
    {
      "label": "Rule Lift",
      "value": "Conf / BaselineRate",
      "sub": "Signal multiplier vs random"
    },
    {
      "label": "Rule Cleanup",
      "value": "Merge Nested Bounds",
      "sub": "x>=20 & x>=50 -> x>=50"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Makes a Decision Rule Truly Useful vs Misleading to Stakeholders?",
      "body": "Reporting `'Rule 4 gives 100% PASS!'` looks impressive until noticing it came from `[1 PASS, 0 FAIL]` (`Support = 0.5%`!). Meaningful interpretation always evaluates **Rule Support** (`% traffic`), **Rule Confidence** (`exact numerator/denominator`), and **Lift** (`confidence / global positive base rate`)!"
    },
    {
      "heading": "Why Simplify Repeated Feature Bounds Before Publishing Rules?",
      "body": "Machine-extracted paths often read: `CIBIL >= 650 AND CIBIL >= 710 AND Income >= 35,000`. Merging nested conditions into crisp **`CIBIL >= 710 AND Income >= ₹35,000`** immediately eliminates stakeholder confusion!"
    },
    {
      "heading": "How Do We Explain ONE Specific Rejection (`Local Explainability`)?",
      "body": "Print ONLY the active Root-to-Leaf predicates evaluated on that applicant (`Customer CIBIL=640 failed >= 695 AND Collateral=No failed == 1`)—never dump all 15 rules of the whole tree onto one person's rejection SMS!"
    },
    {
      "heading": "When Can Interpreted Tree Rules Expose Hidden Data Bias?",
      "body": "Whenever an interpretable split isolates proxy socio-economic variables cleanly (`e.g. School_Code` or `Pincode_Prefix`), allowing compliance teams to audit fairness BEFORE shipping!"
    }
  ],
  "metaphors": [
    {
      "icon": "📰",
      "title": "Newspaper Headline (`Plain English`) vs Raw Tree Dump (`Code`)",
      "text": "Don't hand store managers `X[2] <= 0.50 & X[1] > 34250.0`—translate cleanly into `'Unsecured applicants earning over ₹34,250/mo'`!"
    },
    {
      "icon": "📊",
      "title": "Lift = `'How Much Stronger Than Coin-Flip Average?'`",
      "text": "If overall pass rate is `50%` and Rule A yields `95% PASS`, Rule A carries **`1.90x Lift`** (`almost double population odds!`)."
    },
    {
      "icon": "🎯",
      "title": "Local vs Global Explanation",
      "text": "Global = full rulebook (`how whole bank policy works`); Local = 1 highlighted GPS trail (`why Applicant #42 got declined`)."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Interpretation Metric",
      "Formula",
      "Good Benchmark Example",
      "Warning Flag"
    ],
    "rows": [
      [
        "**Rule Support**",
        "`n_Leaf / N_train`",
        "`15% – 40%` (`solid volume`)",
        "`< 2%` (`tiny anecdotal edge!` )"
      ],
      [
        "**Rule Confidence**",
        "`n_class / n_Leaf`",
        "`85% – 98%` backed by `[38/42]`",
        "`100%` backed ONLY by `[1/1]`"
      ],
      [
        "**Class Lift**",
        "`Rule_Conf / Global_Base_Rate`",
        "`1.6x – 4.0x` lift on target event",
        "`~1.0x` (`barely beats guessing blind base rate!`)"
      ],
      [
        "**Rule Complexity**",
        "`Num unique features in path`",
        "`2–4` readable conditions",
        "`8+` tangled clauses"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Rule Lift",
      "definition": "Ratio comparing leaf target rate against overall baseline dataset rate (`Confidence / P(target)`).",
      "relevance": "Spotlights which rules genuinely concentrate rare events (`e.g. 5% fraud -> 45% leaf = 9.0x Lift!!`)."
    },
    {
      "term": "Global vs Local Interpretability",
      "definition": "Global explains overall model rulebook across all leaves; Local traces ONE single prediction path cleanly.",
      "relevance": "Required differently by Executives (Global) vs Consumers (Local)."
    },
    {
      "term": "Interval Bracket Tightening",
      "definition": "Collapsing redundant bounds (`x <= 100 AND x <= 60 -> x <= 60`) AND merging lower+upper bounds (`30k <= x <= 60k`).",
      "relevance": "Clean human readable intervals."
    },
    {
      "term": "Falsified Assumption Audit",
      "definition": "Checking whether learned rules obey domain physics (`e.g. higher salary should NOT lower loan approval!`).",
      "relevance": "Catches hidden data anomalies or inverted biases cleanly."
    }
  ],
  "studioMode": "pipeline",
  "formulas": [
    {
      "name": "Rule Lift Ratio",
      "equation": "Lift(Rule_L -> c) = Confidence(Rule_L -> c) / Baseline_Rate(c)",
      "notes": "Lift > 1.0 confirms positive concentration; Lift ~ 1.0 means noisy split!"
    },
    {
      "name": "Exact Tightened Numeric Bounds",
      "equation": "Lower(j) = max(t_lower_k),   Upper(j) = min(t_upper_k)   ⇒   j ∈ (Lower, Upper]",
      "notes": "Always simplify multiple thresholds on the same axis!"
    },
    {
      "name": "One-Hot Decoding Translation",
      "equation": "City_Kolkata <= 0.5  ⇒  City ≠ Kolkata   |   City_Kolkata > 0.5  ⇒  City == Kolkata",
      "notes": "Translates One-Hot dummy checks back into clean readable text!"
    },
    {
      "name": "Confidence Interval Awareness (`Wilson / Rule n`)",
      "equation": "Always display [Success / Total] alongside %, never bare %!",
      "notes": "90% [90/100] >> 100% [2/2] empirically."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata FinTech Adverse Notice",
      "title": "Replacing One-Hot Jargon (`<= 0.5`) With Plain English",
      "detail": "`Job_Salaried <= 0.5 AND Job_Business <= 0.5` translated cleanly into `'Applicant Employment = Contract / Other'` cleanly."
    },
    {
      "location": "Barrackpore Tuition Risk Review",
      "title": "Rule Lift Highlighted High-Impact Lab Intervention",
      "detail": "While baseline failure stood at `30%`, students matching `Att >= 75% AND Mock < 50% AND Labs < 6` hit `85% FAIL` (**`2.83x Lift`**), justifying urgent coaching!"
    },
    {
      "location": "Shyamnagar Fraud Audit",
      "title": "Inverted Monotonicity Rule Caught Corrupted CSV Column!",
      "detail": "Rule interpretation showed `'Higher Verified Income -> HIGHER Fraud'`; manual check caught two swapped column headers in ETL script!"
    },
    {
      "location": "Interval Merging Cleanup",
      "title": "Compressing `Age > 21 AND Age > 25 AND Age <= 40` -> `Age ∈ (25, 40]`",
      "detail": "Cut executive policy document wordiness cleanly in half."
    }
  ],
  "pitfalls": [
    "Celebrating high Rule Confidence without checking tiny `Support` (`[2/2 = 100%]` overfits badly!).",
    "Publishing raw `OneHot_Column <= 0.5` directly to business teams instead of translating `'!= Category'`.",
    "Thinking higher Rule Lift means high overall Accuracy (`note a 9.0x Lift rule only catching 5% of fraud still needs other leaves cleanly!`).",
    "Forgetting to merge redundant repeated bounds (`Income > 30k AND Income > 50k`)."
  ],
  "bestPractices": [
    "Print structured rule summary cards containing: **Simplified Conditions | Verdict | Support (`n/N %`) | Confidence (`%`) | Lift**.",
    "Translate `Dummy <= 0.5` cleanly to `'is NOT Category'` (`> 0.5` -> `'is Category'`).",
    "Sort exported executive policies by `(Lift, Support)` so highest-leverage truths lead page 1.",
    "Check domain logic sanity: do rule directions match physical intuition?"
  ],
  "hintPrompt": "Check `interpreting_decision_rules_lab.py`! Watch it automatically simplify redundant bounds (`Mock <= 65 AND Mock <= 50 -> Mock <= 50`), compute exact **Support**, **Confidence**, and **Lift over Base Rate** cleanly!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "In a dataset where global loan Default Rate is **`10%`**, Leaf Rule 3 captures `50` applicants (`40` Defaults, `10` Repaid). What are its **Confidence** AND **Default Lift**?",
      "options": [
        {
          "label": "A",
          "text": "Confidence = **`80%`** (`40/50`) and Default Lift = **`8.0x`** (`80% / 10%` baseline!)"
        },
        {
          "label": "B",
          "text": "Confidence = `10%` and Lift = `0.8x`"
        },
        {
          "label": "C",
          "text": "Confidence = `50%` and Lift = `5.0x`"
        },
        {
          "label": "D",
          "text": "Confidence = `80%` and Lift = `0.8x`"
        }
      ],
      "correct": "A",
      "explanation": "Rule concentrates Defaults at 8x the overall portfolio default rate cleanly!"
    },
    {
      "id": 2,
      "scenario": "How should an interpreter translate exported scikit-learn One-Hot rule `City_Kolkata <= 0.5` into clear human English?",
      "options": [
        {
          "label": "A",
          "text": "`City is NOT Kolkata` (`since 0 <= 0.5 holds whenever Kolkata flag is 0!`) — contrast `> 0.5` meaning `City == Kolkata`!"
        },
        {
          "label": "B",
          "text": "`City == Kolkata`"
        },
        {
          "label": "C",
          "text": "`Kolkata Population <= 50%`"
        },
        {
          "label": "D",
          "text": "Drop condition completely"
        }
      ],
      "correct": "A",
      "explanation": "One-hot binary flags map `<= 0.5` cleanly to absence (`False`) and `> 0.5` to presence (`True`)."
    }
  ],
  "labFileName": "interpreting_decision_rules_lab.py"
};

export default function Topic5() {
  return (
    <DtPracticeTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
