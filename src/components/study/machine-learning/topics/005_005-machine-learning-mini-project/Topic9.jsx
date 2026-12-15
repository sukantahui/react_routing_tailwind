import React from "react";
import MiniProjectTopicShell from "../../miniproject/MiniProjectTopicShell";
import labCode from "./topic9_files/prediction_lab.py?raw";
import noteText from "./topic9_files/topic9_note.txt?raw";
import { questions } from "./topic9_files/topic9_questions.js";

const TOPIC_DATA = {
  "topicIndex": 9,
  "title": "Prediction",
  "badgeCategory": "Stage 10 • Inference Pipeline, .predict_proba() vs .predict(), Inverse Transforms & Contracts",
  "heroSummary": "Inference (`Prediction`) bridges trained weights to live decisions—demanding **exact raw-to-Pipeline parity**, using **`predict_proba()[:, 1]` with cost threshold `tau*`** (`never blind .predict() = 0.50!`), enforcing **`expm1()` inversion**, and **validating malformed inputs** gracefully!",
  "kpis": [
    {
      "label": "Cls Interface",
      "value": ".predict_proba()",
      "sub": "Apply Bayes tau*, not blind 0.50!"
    },
    {
      "label": "Reg Interface",
      "value": "expm1(y_log)",
      "sub": "Emit true INR / Marks units"
    },
    {
      "label": "Contract Check",
      "value": "Handle NaNs & OOV",
      "sub": "Never crash HTTP 500!"
    },
    {
      "label": "Output Log",
      "value": "Score + Reason + Ver",
      "sub": "Full prediction auditability"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Executes During One Production `.predict()` / Inference API Call?",
      "body": "Raw JSON / Test rows enter the **exact serialized Pipeline** -> Schema Validator clamps ranges & logs OOD flags -> Imputer/OHE transforms using frozen training constants -> Estimator outputs continuous calibrated `p` (`or y_log`) -> Post-processor applies **Cost Threshold `tau*`** (or `expm1`) + attaches **Top-3 Reason Codes**!",
      "bulletPoints": [
        "Never re-fit StandardScaler on the incoming Test batch (`giant batch-leak bug!`)",
        "Single-row JSON scoring must work cleanly (`batch size = 1`, zero batch mean dependency!)",
        "Keep model version tag & raw input audit log for monitoring/appeals"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why `.predict()` at `0.50`, Missing `expm1()`, & Test Re-Scaling Cause Production Outages",
      "body": "Calling `pipe.predict(X_test)` defaults silently to `p >= 0.50`, breaking F2/Credit profit cutoffs completely! Even worse, calling `scaler.fit_transform(X_test)` re-centers test inputs (`single-row prediction becomes 0.0 -> all NaN variance crashes!`), and forgetting `expm1` prints house price `'14.6'` instead of `'₹22,00,000'`!",
      "bulletPoints": [
        "`scaler.fit_transform(1 row)` divides `(x - x) / 0` -> crashes or zeroes every single API user!",
        "Hard `0/1` `.predict()` loses confidence ranking required for 3-tier `Pass / Docs / Decline` routing",
        "OOD extreme values (`Age = 240`) silently extrapolate linear slopes wildly unless guarded!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How the Safe `predict_decision(raw_payload)` Wrapper Operates",
      "body": "Validate schema keys & numeric ranges -> Transform using **frozen `mu_tr, sd_tr`** inside Pipeline -> Score `prob = model.predict_proba` -> Compare against **frozen `tau*`** -> Emit crisp JSON `{prob, decision, tier, top_reasons, ood_warning, model_ver}`!"
    },
    {
      "tag": "WHEN",
      "heading": "When Batch Scoring vs Real-Time Streaming Inference Should Run",
      "body": "Daily CRM churn retention or weekly student mentor queues score comfortably in **nightly batch jobs** (`throughput prioritized`); UPI fraud gateways or interactive checkout home appraisers need **< 20–50ms single-row REST endpoints**."
    }
  ],
  "metaphors": [
    {
      "title": "Read-Only Recipe Card at Runtime",
      "text": "A bakery chef following a printed recipe never recalculates flour ratios (`fit_transform`) from a single customer's muffin order (`1 row`)—`.transform()` applies frozen constants cleanly!"
    },
    {
      "title": "Continuous Thermometer Reading vs Binary Light Switch",
      "text": "`.predict_proba()` hands you `38.2°C` (`allowing nuanced medical triage / stepped loan offers`); `.predict()` throws away magnitude into blunt `Hot / Cold` at fixed `0.50`."
    }
  ],
  "comparisonTable": {
    "title": "Broken Prediction Anti-Patterns vs Safe Inference Wrapper",
    "headers": [
      "Inference Step",
      "Dangerous Anti-Pattern",
      "Safe Production Standard"
    ],
    "rows": [
      [
        "Scaling at Predict",
        "`StandardScaler().fit_transform(X_test)`",
        "`frozen_pipeline.predict_proba(X_test)` (`.transform` only!)"
      ],
      [
        "Single-Row Input",
        "Fails on `1D` shapes or `NaN` fields",
        "2D DataFrame/Schema guard + Imputer fallback cleanly"
      ],
      [
        "Classification Output",
        "Bare `model.predict()` (`hard 0.50 cutoff`)",
        "`probs = predict_proba[:, 1]` -> apply `tau*` / 3-tier bands"
      ],
      [
        "Log-Target Output",
        "Returns `13.6` uninverted log predictions",
        "Automatic **`expm1()`** returning true INR / Marks"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Batch vs Real-Time Scoring",
      "definition": "Offline scheduled table evaluation (`nightly CRM`) vs live single-request millisecond API prediction (`checkout/fraud`).",
      "relevance": "Governs model complexity & latency architecture."
    },
    {
      "term": "Frozen `.transform()` Contract",
      "definition": "Applying exclusively saved training mean/SD/medians (`zero refitting!`) during test & live inference.",
      "relevance": "Stops 1-row NaN division crashes."
    },
    {
      "term": "Three-Tier Decision Routing",
      "definition": "Mapping probability cleanly into `Auto-Approve (<0.08) / Manual Review (0.08..0.22) / Auto-Decline (>0.22)`.",
      "relevance": "Minimizes borderline human/model error cost."
    },
    {
      "term": "OOD (Out-of-Distribution) Flag",
      "definition": "Warning flag raised when live input falls far outside training `[min, max]` boundaries (`e.g. |Z| > 5`).",
      "relevance": "Triggers human review instead of wild extrapolation."
    }
  ],
  "studioMode": "modeling",
  "formulas": [
    {
      "name": "Frozen Inference Standardization (Never Re-Fit!)",
      "equation": "z_live = (x_live - mu_TRAIN) / sd_TRAIN   (works cleanly even for N = 1 single row!)",
      "note": "Calling `(x_live - mean(x_live)) / std(x_live)` on 1 row yields `0/0 = NaN` crash!"
    },
    {
      "name": "Three-Tier Cost & Uncertainty Routing",
      "equation": "Approve if p < tau_low  |  Human Verify if tau_low <= p < tau_high  |  Flag/Reject if p >= tau_high",
      "note": "Routes uncertain middle band cleanly toward human judgment or OTP verification."
    }
  ],
  "caseStudies": [
    {
      "domain": "Single-Row API Crash Fix",
      "title": "Eliminating `fit_transform(X_live)` Rescued Live Microservice NaN Outage",
      "detail": "API worked in 100-row CSV tests yet crashed 100% on 1-customer mobile requests because `fit_transform` divided single-row SD = 0!",
      "outcome": "Switching to frozen `.transform()` inside serialized Pipeline passed 100k load tests smoothly."
    },
    {
      "domain": "Three-Tier Borderline Triage",
      "title": "Adding `'Verify Bank Statement'` Band Cut False Declines 34%",
      "detail": "Applicants sitting within `±0.05` of Bayes `PD* = 0.14` triggered light 1-step income proof instead of flat rejection.",
      "outcome": "Unlocked safe loans for steady gig/self-employed borrowers."
    }
  ],
  "pitfalls": [
    "Calling `.fit_transform(X_test)` cleanly at test/prediction time (`both leaks AND crashes N=1 APIs!`).",
    "Passing `.predict()` hard `0/1` outputs into `roc_auc_score` or `threshold tau* != 0.50` logic.",
    "Forgetting `expm1()` target un-logging when serving house prices or revenue predictions."
  ],
  "bestPractices": [
    "Always test inference explicitly on `N = 1` single row AND `N = 1` dirty row containing `NaN` + unseen strings!",
    "Serve calibrated `.predict_proba()[:, 1]` combined with domain threshold `tau*` & Reason Codes.",
    "Emit structured OOD warnings whenever inputs stray past `[Q_0.001, Q_0.999]` training bounds."
  ],
  "hintPrompt": "Run Topic 9's pure-NumPy Prediction Contract Lab confirming how `scaler.fit_transform` breaks 1-row inference vs Frozen Pipeline `.transform()` handling `N=1`, missing fields, `tau*`, and OOD flags!",
  "diagnosticQuestions": [
    {
      "id": "mp9_d1",
      "scenario": "An inference microservice crashes cleanly with `NaN` outputs strictly on live single-user mobile calls (`N=1`) even though 500-row batch evaluation worked! Probable bug?",
      "options": [
        {
          "label": "A",
          "text": "Called `.fit_transform(payload)` at inference (`SD of 1 row = 0 -> 0/0 NaN!`) instead of frozen `pipeline.transform(payload)` / `pipeline.predict_proba(payload)`!"
        },
        {
          "label": "B",
          "text": "Mobile JSON strings lack float64 bits"
        },
        {
          "label": "C",
          "text": "Bayes cutoff tau* requires batch sizes > 10"
        },
        {
          "label": "D",
          "text": "Missing `expm1()` inversion"
        }
      ],
      "correct": "A",
      "explanation": "Re-fitting scalers during live inference fails immediately when a batch contains 1 observation (and ruins batch independence)."
    },
    {
      "id": "mp9_d2",
      "scenario": "Why use `probs = pipe.predict_proba(X_test)[:, 1]` even when final UI displays binary Approve/Flag labels?",
      "options": [
        {
          "label": "A",
          "text": "Enables applying domain cost threshold `tau*` (`!= 0.50`), 3-tier human review zones, & proper PR-AUC / ROC-AUC ranking checks!"
        },
        {
          "label": "B",
          "text": "Because `.predict()` takes 50x longer CPU time"
        },
        {
          "label": "C",
          "text": "Because `.predict()` disables Pipeline scalers"
        },
        {
          "label": "D",
          "text": "Because integers can't enter JSON"
        }
      ],
      "correct": "A",
      "explanation": "Probabilities unlock asymmetric cutoffs, calibration metrics, ranking curves, and uncertainty triage bands."
    }
  ],
  "labFileName": "prediction_lab.py",
  "teacherNote": "Test every Mini Project pipeline on ONE dirty single JSON/dict row (`containing one NaN and an unseen category`) prior to declaring done—if single-row inference returns clean calibrated output + Reason Codes + OOD guard, it is truly production ready!"
};

export default function Topic9() {
  return (
    <MiniProjectTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
