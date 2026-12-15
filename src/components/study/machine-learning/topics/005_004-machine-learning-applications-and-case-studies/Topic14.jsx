import React from "react";
import ApplicationsTopicShell from "../../applications/ApplicationsTopicShell";
import labCode from "./topic14_files/dataset_bias_lab.py?raw";
import noteText from "./topic14_files/topic14_note.txt?raw";
import { questions } from "./topic14_files/topic14_questions.js";

const TOPIC_DATA = {
  "topicIndex": 14,
  "title": "Dataset bias",
  "badgeCategory": "Data Provenance • Sampling, Selection, Historical Label & Measurement Bias",
  "heroSummary": "Dataset Bias enters pipelines BEFORE a single `.fit()` executes (`Garbage/Skew In -> Amplified Prejudice Out`) across **Under-Representation Sampling Bias**, **Selective Outcome Observation (`Survivorship`)**, **Prejudiced Human Labels**, and **Device Measurement Skew**.",
  "kpis": [
    {
      "label": "Origin #1",
      "value": "Sampling Skew",
      "sub": "92% Urban vs 8% Rural"
    },
    {
      "label": "Origin #2",
      "value": "Historical Labels",
      "sub": "Human prejudice in Y"
    },
    {
      "label": "Origin #3",
      "value": "Measurement Bias",
      "sub": "Noisy sensors / forms"
    },
    {
      "label": "Cure Rule",
      "value": "Stratify & Audit Raw",
      "sub": "Balance + re-ground Y!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Are the Four Major Taxonomy Types of Dataset Bias?",
      "body": "Even an unbiased optimizer inherits severe flaws from skewed collection: **Selection/Sampling Bias** (`missing populations`), **Historical Label Bias** (`past discriminatory verdicts stored as ground truth`), **Measurement Bias** (`unevenly accurate tools/sensors`), and **Survivorship Bias**.",
      "bulletPoints": [
        "Selection Bias: smartphone pothole-app sampling ignores roads in poorer non-smartphone districts",
        "Measurement Bias: dark-room cheap cameras lowering test sensitivity unevenly",
        "Survivorship Bias: studying only funded surviving startups!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why 'More Rows From the Same Flawed Funnel' Cannot Fix Dataset Bias",
      "body": "Doubling an imbalanced or label-corrupted dataset from `50,000` to `500,000` rows only sharpens confidence in the exact wrong prejudice! Model tuning (`GridSearch / RandomForest`) optimizes empirical fidelity TO the skewed sample—making bias harder to notice.",
      "bulletPoints": [
        "High global CV AUC on biased Y hides total breakdown in under-sampled slices",
        "Inverse propensity weighting or targeted collection repairs representation",
        "Always document `Datasheets for Datasets` covering who was excluded"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How Datasheets, Coverage Audits & Re-Sampling Cure Raw Skew",
      "body": "Before modeling, tabulate group frequencies (`urban/rural, age, device`), test missingness disparity (`who has Null phone/income?`), and separate objective physical measurements from biased subjective reviewer tags."
    },
    {
      "tag": "WHEN",
      "heading": "When You Must Pause Training to Collect Fair External Cohort Data",
      "body": "When an underrepresented subpopulation comprises `< 2%` of training rows (`e.g. 12 rural elders out of 5,000`), algorithmic reweighting stretches 12 rows dangerously thin—requiring genuine targeted multi-site sampling."
    }
  ],
  "metaphors": [
    {
      "title": "Surveying Strictly Inside an Espresso Bar About Tea Habits",
      "text": "Surveying 10,000 visitors cleanly inside one downtown cafe still utterly misestimates rural household drinking habits (`Sampling Selection Bias`)."
    },
    {
      "title": "Bullet Holes on Returning Bombers (`Abraham Wald`)",
      "text": "Looking strictly at surviving aircraft (`Survivorship Bias`) ignores engines & cockpits where missing planes took fatal hits!"
    }
  ],
  "comparisonTable": {
    "title": "Four Dataset Bias Mechanisms & Practical Remedies",
    "headers": [
      "Dataset Bias Type",
      "Real-World Example",
      "Mitigation Strategy"
    ],
    "rows": [
      [
        "Sampling / Representation Bias",
        "94% training X-rays from metropolitan men",
        "Stratified multi-center collection & sample weighting"
      ],
      [
        "Historical Label Bias",
        "Hiring AI learning old biased HR approvals",
        "Audit outcome proxies (`on-job rating`) & relabel objectively"
      ],
      [
        "Measurement / Instrument Bias",
        "Suburban forms missing verified PAN/UPI fields",
        "Separate missingness indicator vs imputation & check error rates"
      ],
      [
        "Survivorship / Reject Bias",
        "Credit PD fitted strictly on approved loans",
        "Wait for full cohort outcomes & run controlled pilot underwriting"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Sampling Selection Bias",
      "definition": "Systematic mismatch between training collection pool and real deployment population.",
      "relevance": "Causes collapse on omitted cohorts."
    },
    {
      "term": "Historical Label Bias",
      "definition": "Ground-truth target `y` reflects prejudiced past human choices rather than objective reality.",
      "relevance": "Cannot be cured solely by collecting more old records."
    },
    {
      "term": "Survivorship Bias",
      "definition": "Evaluating only surviving/approved/completed rows while ignoring failed dropouts (`missing denominators`).",
      "relevance": "Exaggerates average success severely."
    },
    {
      "term": "Datasheets for Datasets",
      "definition": "Standardized provenance checklist logging collection period, exclusions, consent, and known demographic gaps.",
      "relevance": "Stops accidental misuse downstream."
    }
  ],
  "studioMode": "bias",
  "formulas": [
    {
      "name": "Representation Ratio Check",
      "equation": "Rep_Ratio_g = %_Training(Group g) / %_Target_Pop(Group g)",
      "note": "Values << 1.0 flag severe under-representation requiring collection or weighting!"
    },
    {
      "name": "Inverse Propensity Reweighting",
      "equation": "w_i = 1 / P(Observed_i | x_i)",
      "note": "Restores balance when sampling probability varies knownly across regions/devices."
    }
  ],
  "caseStudies": [
    {
      "domain": "Road Infrastructure App",
      "title": "High-Income Smartphone Skew Fixed via Municipal Bus Dashcams",
      "detail": "Crowdsourced pothole app sent 90% repairs strictly to wealthy iOS neighborhoods (`Selection Bias`).",
      "outcome": "Mounting uniform dashcams onto public buses mapped underserved outer-ward potholes evenly."
    },
    {
      "domain": "University Scholarship Ranking",
      "title": "Uncovering Missingness-Measurement Skew Across Rural Applicants",
      "detail": "Rural scholarship portals had 3x higher missing optional PDF metadata (`imputed as negative 0 signals`).",
      "outcome": "Standardizing mandatory streamlined baseline fields equalized approval fairness cleanly."
    }
  ],
  "pitfalls": [
    "Celebrating large dataset count (`1M rows`) while overlooking glaring demographic exclusions.",
    "Blindly imputing missing sensor/document values as negative risk without checking group missingness rates.",
    "Deploying urban-collected medical/speech models verbatim onto diverse regional accents."
  ],
  "bestPractices": [
    "Complete a **Subgroup Coverage & Missingness Audit** during initial EDA.",
    "Distinguish objective targets (`verified 90-day payment`) from noisy human judgment tags (`'manager impression'`).",
    "Attach Datasheets documenting known coverage limits for downstream teams."
  ],
  "hintPrompt": "Select `2. Historical Label Bias` inside the Fairness Studio below and inspect how past selective records lower Group B TPR cleanly down to 41%!",
  "diagnosticQuestions": [
    {
      "id": "t14_d1",
      "scenario": "Why does increasing training size 10x from the exact same unstratified smartphone-app pipeline fail to fix Sampling Selection Bias?",
      "options": [
        {
          "label": "A",
          "text": "More biased draws tighten confidence around the exact wrong skewed distribution—never expanding excluded populations"
        },
        {
          "label": "B",
          "text": "NumPy runs out of float precision at 10x rows"
        },
        {
          "label": "C",
          "text": "Cross-validation deletes minority cohorts automatically"
        },
        {
          "label": "D",
          "text": "Larger datasets eliminate Variance and Bias together"
        }
      ],
      "correct": "A",
      "explanation": "Sample size shrinks random noise variance, NEVER systematic selection offset (`law of large errors`)."
    },
    {
      "id": "t14_d2",
      "scenario": "Analyzing successful unicorns strictly to discover `'winning founder traits'` commits what classic Dataset Bias error?",
      "options": [
        {
          "label": "A",
          "text": "Survivorship Bias — omitting the thousands of failed founders sharing identical traits!"
        },
        {
          "label": "B",
          "text": "Over-regularization bias"
        },
        {
          "label": "C",
          "text": "Measurement quantization noise"
        },
        {
          "label": "D",
          "text": "Covariate label scaling"
        }
      ],
      "correct": "A",
      "explanation": "Evaluating only survivors hides failed counterfactuals sharing identical habits (`e.g. dropping out`)."
    }
  ],
  "labFileName": "dataset_bias_lab.py",
  "teacherNote": "Never blame an algorithm for dataset provenance rot: audit who was excluded, check whether `y` embeds human prejudice, check missingness rates across cohorts, and publish a clear Datasheet."
};

export default function Topic14() {
  return (
    <ApplicationsTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
