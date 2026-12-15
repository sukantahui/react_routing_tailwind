import React from "react";
import BayesianSurfacesTopicShell from "../../bayesian-surfaces/BayesianSurfacesTopicShell";
import labCode from "./topic9_files/worked_example1_bayesian_decision_lab.py?raw";
import noteText from "./topic9_files/topic9_note.txt?raw";
import questions from "./topic9_files/topic9_questions.js";

const topicData = {
  "topicIndex": 9,
  "title": "Worked Example 1: Bayesian decision concept",
  "badgeCategory": "Numerical Walkthrough • Base-Rate Bayes Calculation + Asymmetric Cost Flip",
  "heroSummary": "Walk through a complete end-to-end **Bayesian Decision Numerical Problem** step by step: compute the exact **Bayes Posterior `P(Defect | Alarm)` (`= 19.51%`)** under low `2%` prevalence—and watch how **Asymmetric Loss (`L_FN = 100` vs `L_FP = 2`) flips the optimal action cleanly to `Shutdown` even though `19.51% < 50%`**!",
  "kpis": [
    {
      "label": "Given Prior",
      "value": "P(Fault) = 0.02",
      "sub": "Rare 2% industrial sensor fault"
    },
    {
      "label": "Bayes Posterior",
      "value": "P(Fault | +) = 19.51%",
      "sub": "Below 50% despite 95% sensitivity!"
    },
    {
      "label": "Cost Matrix Flip",
      "value": "Shutdown Wins!",
      "sub": "R(Shut)=1.61 << R(Run)=19.51"
    },
    {
      "label": "Cutoff Rule",
      "value": "p* = 2/102 = 1.96%",
      "sub": "Any posterior > 1.96% shuts down"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "PROBLEM",
      "heading": "Exact Given Numbers: Industrial Turbine Crack Detector + Risk Table",
      "body": "A power plant acoustic monitor inspects turbine blades continuously. Historical records show genuine hairline cracks are rare: **Prior `P(Crack) = 0.02` (`P(Safe) = 0.98`)**. Calibration tests give **Sensitivity `P(Alarm | Crack) = 0.95`** and **False Alarm Rate `P(Alarm | Safe) = 0.08`**. Wait—when an alarm rings, what is `P(Crack | Alarm)` AND should engineers **Run** (`miss penalty $100k`) or **Inspect/Shutdown** (`unnecessary check cost $2k`)?",
      "bulletPoints": [
        "**Hypotheses**: `omega_1 = Crack (0.02)`, `omega_0 = Safe (0.98)`.",
        "**Likelihoods for Alarm (`+`)**: `P(+ | Crack) = 0.95`, `P(+ | Safe) = 0.08`.",
        "**Loss Table (in `$1,000`s)**: `L(Shut, Crack) = 0`, `L(Shut, Safe) = 2`, `L(Run, Crack) = 100`, `L(Run, Safe) = 0`."
      ]
    },
    {
      "tag": "STEP 1-2",
      "heading": "Computing Unnormalized Joint Numerators & Normalizing Evidence `P(Alarm)`",
      "body": "First resist jumping straight to `0.95`! Compute BOTH joint likelihood-times-prior numerators cleanly: **Crack Joint = `P(+ | Crack) * P(Crack) = 0.95 * 0.02 = 0.0190`**; **Safe False-Alarm Joint = `P(+ | Safe) * P(Safe) = 0.08 * 0.98 = 0.0784`**. Summing both disjoint paths gives exact **Total Evidence `P(Alarm) = 0.0190 + 0.0784 = 0.0974`**!",
      "bulletPoints": [
        "Natural Frequency check out of `10,000` blades: `200` cracked (`190` ring alarm!) + `9,800` safe (`784` false alarms!).",
        "Total Alarms = `190 + 784 = 974` alarms (`= 9.74%` of all blades!).",
        "**Exact Bayes Posterior**: `P(Crack | Alarm) = 0.0190 / 0.0974 = 190 / 974 = 0.19507` (**`19.51%`**)!"
      ]
    },
    {
      "tag": "STEP 3-4",
      "heading": "Evaluating Conditional Expected Risks: Naive `50%` vs. Optimal Bayesian Action",
      "body": "Under naive `0-1` accuracy (`threshold = 50%`), since `19.51% < 50%` (`80.49%` safe!), an unthinking rule keeps running! Computing exact Expected Posterior Risk exposes the danger: **`R(Run | +) = L(Run, Crack)*0.1951 + 0*0.8049 = $19.51k`**, whereas **`R(Shut | +) = 0*0.1951 + L(Shut, Safe)*0.8049 = 2 * 0.8049 = $1.61k`**! Shutting down saves **`$17.90k` expected loss PER ALARM**!",
      "bulletPoints": [
        "Equivalently verify threshold formula: **`p* = L_FP / (L_FP + L_FN) = 2 / (2 + 100) = 0.01961` (`1.96%`)**.",
        "Since **`19.51% >> 1.96%`**, Bayesian Decision Theory overwhelmingly commands **`Inspect / Shutdown`**!",
        "Wait: what if NO alarm rang (`Alarm = -`)? Let's verify safely!"
      ]
    },
    {
      "tag": "STEP 5",
      "heading": "Sanity Check: What Action Applies When Sensor Stays Quiet (`Alarm = -`)?",
      "body": "Always check BOTH outcomes to prove the detector adds real value! When no alarm sounds (`-`): **`P(- | Crack) = 1 - 0.95 = 0.05`**, `P(- | Safe) = 1 - 0.08 = 0.92`. Crack silent joint = `0.05 * 0.02 = 0.0010`; Safe silent joint = `0.92 * 0.98 = 0.9016`. **`P(Crack | -) = 0.0010 / 0.9026 = 0.001108` (`0.111% < 1.96%` cutoff!)** -> Keep Running cleanly!",
      "bulletPoints": [
        "Notice **`0.111% < 1.96%`**: `R(Run | -) = $0.111k << R(Shut | -) = $1.998k` -> **Action = Keep Running!**",
        "Without the sensor (`Prior = 2.00% > 1.96%`), plant would shut down blind! The **`0.95` sensor unlocks safe running** whenever quiet!",
        "Complete end-to-end validation verifies BOTH `+` (`Shut`) and `-` (`Run`) behaviors!"
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Counting `10,000` Real Turbine Blades Inside Two Buckets (`Natural Frequencies`)",
      "text": "Skip abstract decimal confusion (`190 real crack alarms` vs `784 false alarms = 974 total alarms`). `190 / 974 = 19.51%` jumps off the page! Yet even `190` potential blown turbines at `$100k` each (`$19M`!) dwarfs `784` quick `$2k` inspections (`$1.57M`!)—making Shutdown unmistakably obvious!"
    }
  ],
  "comparisonTable": {
    "title": "Complete Numerical Audit Table Across Sensor States (`Worked Example 1`)",
    "headers": [
      "Observation Event",
      "Exact `P(Crack | Obs)`",
      "`R(Keep Running)`",
      "`R(Shutdown Inspect)`",
      "Bayes Optimal Action"
    ],
    "rows": [
      [
        "**Prior Baseline (`No Data`)**",
        "`2.00%`",
        "`$2.00k`",
        "`$1.96k`",
        "`Shutdown` (`borderline`)"
      ],
      [
        "**Sensor Rings Alarm (`+`)**",
        "**`19.51%`** (`190 / 974`)",
        "**`$19.51k`**",
        "**`$1.61k`** (`12x` cheaper!)",
        "**SHUTDOWN / INSPECT**"
      ],
      [
        "**Sensor Stays Quiet (`-`)**",
        "**`0.11%`** (`10 / 9,026`)",
        "**`$0.11k`** (`18x` cheaper!)",
        "`$2.00k`",
        "**KEEP RUNNING SAFELY**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Joint Likelihood-Prior Product",
      "definition": "Unnormalized path weight P(Obs | Class_k) * P(Class_k) summing directly to Evidence P(Obs).",
      "relevance": "Core numerator step before division."
    },
    {
      "term": "Cost-Threshold Inversion",
      "definition": "Optimal decision flipping completely below 0.50 posterior (19.51% -> Action=Positive) due to 50:1 damage asymmetry.",
      "relevance": "Demonstrates real-world value of risk-weighted Bayes."
    },
    {
      "term": "Value of Sensor Information",
      "definition": "Expected cost savings unlocked by partitioning silent vs alarming states cleanly compared to blind prior choice.",
      "relevance": "Proves ROI of deploying diagnostic models."
    },
    {
      "term": "False-Alarm Dominance",
      "definition": "Why ~80.5% of positive alarms come from healthy turbines solely because healthy blades outnumber cracks 49-to-1.",
      "relevance": "Classic low-prevalence intuition check."
    }
  ],
  "studioMode": "decision_risk",
  "formulas": [
    {
      "name": "Worked Exact Numbers (`Bayes + Cost Flip`)",
      "equation": "P(C | +) = (0.95 * 0.02) / (0.95*0.02 + 0.08*0.98) = 0.0190 / 0.0974 = 0.19507\nCutoff p* = 2 / (2 + 100) = 0.01961  ==>  0.19507 > 0.01961  ==>  Inspect / Shutdown!",
      "note": "Remember BOTH numbers for exams: **`P(Crack | +) = 19.51%`** (`posterior`) and **`$1.61k vs $19.51k`** (`expected risk comparison`)!"
    },
    {
      "name": "Negative Observation Verification (`P(Crack | -)`)",
      "equation": "P(C | -) = (0.05 * 0.02) / (0.05*0.02 + 0.92*0.98) = 0.0010 / 0.9026 = 0.001108  <  0.01961",
      "note": "When silent (`-`), risk drops cleanly below the `1.96%` threshold, authorizing continuous safe operation!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Naive Accuracy Bug Check (`Why Ignoring Losses Fails`)",
      "title": "Quantifying Total Plant Loss Across 10,000 Hours: Naive 0.50 Rule vs Bayes Optimal",
      "detail": "Across `10,000` blade checks: **Naive `0.50` threshold** ignores ALL alarms (`since 19.51% < 50%`), suffering all `200` cracked blades x `$100k` = **`$20,000k` (`$20M` disaster!)**. **Bayes Risk Optimal (`Shut on +, Run on -`)** catches `190` cracks via `$2k` checks + suffers only `10` silent misses = **`974 * $2k`? No (`784 false checks * $2k + 190*0 + 10*$100k`) = `$2,568k`**—saving **`$17.43M` (`87.2%` risk reduction!)**!",
      "outcome": "Quantifies huge exact dollar savings across full population simulation."
    },
    {
      "domain": "Adding a Second Independent Confirmatory Test (`Two-Stage Updating`)",
      "title": "Raising `19.51%` to `74.0%` Before Expensive Tear-Downs",
      "detail": "If a second independent ultrasonic scan (`Sens=0.90, FP=0.08`) ALSO flashes `+` using `19.51%` as new sequential prior: **`(0.90 * 0.1951) / (0.90*0.1951 + 0.08*0.8049) = 0.1756 / 0.2400 = 73.17%`**! One extra cheap scan jumps confidence nearly `4x`!",
      "outcome": "Combines Topic 3 sequential updating with Topic 4 cost decision rules."
    }
  ],
  "pitfalls": [
    "Stopping after computing **`P(Crack | +) = 19.51%`** and concluding *'`19.5% < 50%`, keep running!'*—completely ignoring the **`$100k` vs `$2k`** cost matrix!",
    "Dividing solely by `P(+ | Crack) = 0.95` while forgetting the `784` healthy false alarms (`0.08 * 0.98`) in denominator **`P(+)`**.",
    "Multiplying **`L(Shut, Crack)`** against `1 - P(Crack|+)` (`backwards loss row/column indexing!` Double-check every cell index!)."
  ],
  "bestPractices": [
    "Always draw the **2x2 Natural Frequency Tree (`N = 10,000`)** beside Bayes decimals to spot arithmetic slips instantly.",
    "Verify **Expected Risks `R(Action A)` vs `R(Action B)` directly in currency** AND cross-check against `L_FP / (L_FP + L_FN)` cutoff.",
    "Test **both `Obs = +` and `Obs = -`** to confirm positive net Value of Information."
  ],
  "hintPrompt": "Without looking above, suppose **`L_Shut_Safe` doubles from `$2k` to `$4k`** while `L_Run_Crack = $100k` stays fixed. Does `P(Crack | +) = 19.51%` change AT ALL, and does **Shutdown** still win?",
  "diagnosticQuestions": [
    {
      "id": "bs9_q1",
      "scenario": "In Worked Example 1 (Prior=0.02, Sens=0.95, FP=0.08), why does Bayes Posterior P(Crack | Alarm) equal only 19.51% despite 95% test sensitivity?",
      "options": [
        {
          "label": "A",
          "text": "Because the detector's sensitivity was miscalculated"
        },
        {
          "label": "B",
          "text": "Because the 98% Safe majority generates 0.08 * 0.98 = 0.0784 false alarms, outnumbering the 0.95 * 0.02 = 0.0190 true detections 4-to-1"
        },
        {
          "label": "C",
          "text": "Because L(Run, Crack) = 100 reduces posterior probabilities"
        },
        {
          "label": "D",
          "text": "Because Bayesian models always divide probabilities by 5"
        }
      ],
      "correct": "B",
      "explanation": "Low 2% base rate means healthy false positives (784 out of 10,000) outnumber true crack detections (190 out of 10,000)."
    },
    {
      "id": "bs9_q2",
      "scenario": "Even though P(Crack | Alarm) = 19.51% < 50%, why does Bayesian Decision Theory still command Inspect / Shutdown?",
      "options": [
        {
          "label": "A",
          "text": "Because Expected Risk R(Shutdown) = $2k * 0.8049 = $1.61k is over 12x smaller than R(Keep Running) = $100k * 0.1951 = $19.51k"
        },
        {
          "label": "B",
          "text": "Because Shutdown always has zero loss in every state"
        },
        {
          "label": "C",
          "text": "Because 19.51% rounds up to 100% under L2 priors"
        },
        {
          "label": "D",
          "text": "Because P(Crack | Quiet) exceeds 50%"
        }
      ],
      "correct": "A",
      "explanation": "Minimizing Expected Posterior Risk incorporates both posterior uncertainty AND the 50:1 harm asymmetry ($100k vs $2k)."
    }
  ],
  "teacherNote": "Ensure every student can walk **Worked Example 1** cleanly from scratch on paper! Our `Topic 9 Lab` verifies ALL worked numbers (`P(C|+) = 19.51%`, `P(C|-) = 0.11%`, `R(Shut) = $1.61k`, `R(Run) = $19.51k`, two-test `73.17%`, and 10,000-blade Monte Carlo total cost check) automatically!"
};

export default function Topic9() {
  return (
    <BayesianSurfacesTopicShell
      {...topicData}
      labCode={labCode}
      labFileName="worked_example1_bayesian_decision_lab.py"
      noteText={noteText}
      questions={questions}
    />
  );
}
