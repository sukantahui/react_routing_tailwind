import React from "react";
import RvmTopicShell from "../../rvm/RvmTopicShell";
import labCode from "./topic11_files/comparison_exercise_rvm_svm_lab.py?raw";
import noteText from "./topic11_files/topic11_note.txt?raw";
import questions from "./topic11_files/topic11_questions.js";

const topicData = {
  "topicIndex": 11,
  "title": "Comparison Exercise: RVM and SVM",
  "badgeCategory": "Capstone Lab • Architecture Audits, Trade-Off Drills & Model Choice",
  "heroSummary": "Put your **SVM (`006_006`) vs. RVM (`006_007`)** engineering judgment to the ultimate practical test across **6 realistic industry scenarios**: auditing `# Vectors`, calibration `Brier Score`, runtime scaling (`N` & `P`), non-Mercer kernels, and regression error bars!",
  "kpis": [
    {
      "label": "Audit Drill 1",
      "value": "IoT Wearable (N=900)",
      "sub": "Compare MCU Flash vs Train Time"
    },
    {
      "label": "Audit Drill 2",
      "value": "Text TF-IDF (200k)",
      "sub": "Primal O(N) vs Dense O(N^3)"
    },
    {
      "label": "Audit Drill 3",
      "value": "Non-Mercer DTW",
      "sub": "QP Failure vs RVM Freedom"
    },
    {
      "label": "Audit Drill 4",
      "value": "Active Bayes Opt",
      "sub": "RVM OOD Risk vs Exact GP"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Side-by-Side Scenario Audits Training Practical Engineering Judgment",
      "body": "Textbook quizzes test definitions (`Who invented RVM?`). Real interviews & system architectures demand **contextual architectural judgment**: given fixed **`N`, `P`, hardware RAM, latency SLA, kernel validity, and uncertainty needs**, prove WHY **SVM, RVM, GP, or LinearSVC** wins—and predict exact failure modes if swapped!",
      "bulletPoints": [
        "Exercise 1 (`Edge IoT Audio`): `N = 1,200`, `12` MFCC features, `10 KB` flash RAM limit, calibrated confidence needed -> **RVM wins!**",
        "Exercise 2 (`Toxic Comment NLP`): `N = 300,000`, `P = 40,000` sparse TF-IDF, strict audit reproducibility -> **`LinearSVC` wins!**",
        "Exercise 3 (`Time-Series DTW Heartbeat`): indefinite similarity matrix `K` (`min eig = -2.4`) -> **RVM (`SVM QP breaks!`)**!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Preventing the Top 3 Architectural Selection Blunders",
      "body": "Notice the exact symmetry traps candidates stumble into repeatedly: **(1)** picking RVM on `N = 100k` rows (`memory/O(N^3) blowup`); **(2)** picking RBF SVM on memory-constrained IoT chips (`400` SVs blow SRAM & battery); **(3)** picking RBF RVM for **out-of-distribution global optimization (`BO`)** (`forgetting Bishop's OOD variance collapse!` -> needs exact `GP`).",
      "bulletPoints": [
        "Never confuse **Training Cost (`SVM faster`)** with **Prediction Cost (`RVM faster for non-linear kernels`)**!",
        "Never confuse **RVM regression error bars (`best inside/near convex hull`)** with **GP global OOD uncertainty (`best everywhere far out`)**!",
        "Always include **Platt `SVC` + `LogReg`** alongside RVM in probabilistic Brier Score benchmarks!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Structured 5-Question Audit Protocol for Every Kernel Decision",
      "body": "Run every problem cleanly past these **5 questions**: `(1)` Does `Linear` suffice cleanly? `(2)` Is `N > 10,000`? `(3)` Does `K` satisfy **Mercer PSD**? `(4)` Are **calibrated probabilities / local error bars** mission-critical? `(5)` Does **prediction footprint / latency** constrain `# stored vectors`?",
      "bulletPoints": [
        "Yes to `(1)` & `(2)` -> **`LinearSVC` / `SGDClassifier`** (`done cleanly!`).",
        "No to `(1)`, Yes to `(2)` -> **`RBFSampler / Nystroem + LinearSVC`** (`or LightGBM`).",
        "No to `(1)` & `(2)` + Yes to `(4)` or `(5)` (`or No to (3)`) -> **`RVM` wins hands down!**"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Capstone Preparation Toward Topic 12 (`130-Q Master Assessment`)",
      "body": "Run `comparison_exercise_rvm_svm_lab.py` cleanly—comparing **Kernel Ridge (`0% sparse`), Soft RBF SVM (`margin boundary SVs`), and Sparse RVM (`prototype RVs + calibrated Brier`)** simultaneously on a shared non-linear regression + classification suite before taking Topic 12's Master Exam!",
      "bulletPoints": [
        "Check `Sparsity Rate` vs `Clean RMSE` vs `Brier Calibration Score` across all three side-by-side.",
        "Inspect exact retained prototype count (`#KRR vs #SVM vs #RVM`).",
        "Verify understanding of all 12 topics before entering Topic 12 (`Short Questions`)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Architectural Triage Funnel (`5 Gates to Exact Algorithm`)",
      "text": "Instead of picking favorites emotionally (`Team SVM` vs `Team RVM`), pass every dataset through 5 crisp engineering valves (`Linear? -> N > 10k? -> Mercer? -> Calibrated? -> Edge SRAM?`)—dropping out cleanly onto the optimal solver!"
    },
    {
      "title": "One Dataset, Three Competing Blueprints (`KRR`, `SVM`, `RVM`)",
      "text": "**Kernel Ridge** buys 100% overkill (`heavy, zero tuning`). **SVM** hires strict margin guards (`fast convex train, many edge guards`). **RVM** distills minimal probabilistic lighthouses (`slow build, ultra-fast pocket inference`)."
    }
  ],
  "comparisonTable": {
    "title": "6-Scenario Comparison Exercise Matrix: Exact Recommended Winner & Reasoning",
    "headers": [
      "Real-World Scenario",
      "Key Constraints (`N, P, Kernel, SLA`)",
      "Recommended Winner",
      "Critical Eliminating Factor"
    ],
    "rows": [
      [
        "**1. Edge ECG Wearable**",
        "`N=1,000, P=16`, `20 KB` flash, needs `P(arrhythmia)`",
        "**RVM Classification**",
        "Cuts ~180 SVs -> ~10 RVs (`fits flash + native prob!` )"
      ],
      [
        "**2. Email Spam Filter**",
        "`N=300,000, P=50,000` sparse TF-IDF, `<1s` train",
        "**`LinearSVC`**",
        "RVM crashes `O(N^3)` & `O(P^3)`; Linear O(N*nnz) finishes in 1s!"
      ],
      [
        "**3. Indefinite DTW Speech**",
        "`N=600`, asymmetric DTW (`eig_min = -3.1`)",
        "**RVM**",
        "Dual SVM breaks Mercer QP concavity cleanly!"
      ],
      [
        "**4. Regulated Loan Audit**",
        "`N=15,000`, tabular, strictly deterministic weights",
        "**`LinearSVC` / `SVC` / `LogReg`**",
        "Global convexity -> zero seed local minima (`RVM non-convex`)"
      ],
      [
        "**5. Drug Discovery BO**",
        "`N=120`, must search **far-OOD** unexplored space",
        "**Gaussian Process (`GP`)**",
        "Avoids Bishop's far-OOD RBF variance collapse cleanly!"
      ],
      [
        "**6. Medium Curved Sensor (`No Prob`)**",
        "`N=25,000, P=20`, smooth moons, fast train",
        "**`SVC(rbf)` / `Nystroem+LinearSVC`**",
        "Batch RVM too slow at `N=25k` cleanly without fast approximations"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Selection Gate Protocol",
      "definition": "5-step sequential engineering checklist (`Linear? -> Scale N? -> Mercer? -> Uncertainty? -> Edge Budget?`).",
      "relevance": "Prevents misapplying RVM or SVM."
    },
    {
      "term": "Pareto Runtime Trade-Off",
      "definition": "Evaluating model quality jointly on Test Error, Vector Count, Train Latency, and Prediction Latency.",
      "relevance": "Holistic production model benchmarking."
    },
    {
      "term": "Reproducibility Guarantee",
      "definition": "Strict deterministic global minimum independent of random seeding (`holds in Convex SVM, NOT non-convex RVM`).",
      "relevance": "Mandatory in regulated finance & auditability."
    },
    {
      "term": "Calibrated Brier Advantage",
      "definition": "RVM's native margin on probability calibration metrics over raw uncalibrated or post-hoc Platt scores.",
      "relevance": "Decisive in asymmetric cost decisions."
    },
    {
      "term": "Ecosystem Tooling Check",
      "definition": "Evaluating C++ `LIBSVM`/`LIBLINEAR` built-in readiness vs custom NumPy/third-party RVM solvers.",
      "relevance": "Real maintenance factor in teams."
    },
    {
      "term": "Hybrid Nyström + ARD",
      "definition": "Using `M = 200` landmark bases (`Nystroem`) inside RVM/ARD to break `O(N^3)` scaling up to larger datasets cleanly.",
      "relevance": "Practical escape hatch for medium-large data."
    }
  ],
  "studioMode": "worked",
  "formulas": [
    {
      "name": "Empirical Model Selection Heuristic (`Training vs Inference Complexity`)",
      "equation": "LinearSVC: Train O(N*P), Test O(P)   |   SVC(rbf): Train O(N^2*P), Test O(#SV*P)   |   RVM(rbf): Train O(N*M^2..N^3), Test O(#RV*P)",
      "note": "Remember: **`#RV << #SV`**, while **LinearSVC beats ALL** in `O(P)` when data is flat!"
    },
    {
      "name": "Brier Calibration Error Benchmark Formula",
      "equation": "Brier_Score = (1 / N_test) * sum_{i=1..N_test} ( P_hat(t_i = 1 | x_i) - t_i )^2     (Lower is Strictly Better; 0.0 = Perfect!)",
      "note": "Compare `SVM(Platt)` vs `RVM` directly on **Brier Score** (`proper calibration rule`) alongside accuracy!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Multi-Metric Audit Across All 3 Kernel Models (`Topic 11 Lab`)",
      "title": "Benchmarking `KRR`, `SVM`, and `RVM` on One Synthetic Curved Suite",
      "detail": "Executing our final verification script computes side-by-side: `(1)` Active Retained Vectors (`N` vs `#SV` vs `#RV`), `(2)` Test Accuracy / Error, `(3)` Brier Calibration Score, and `(4)` Theoretical Prediction FLOP Compression Ratio.",
      "outcome": "Quantifies exact trade-offs numerically cleanly before moving to the Topic 12 exam."
    },
    {
      "domain": "Upgrading an Existing RBF SVM Microservice to Sparse RVM (`N = 1,500`)",
      "title": "Slashing Cloud AWS Lambda Cold-Start Memory & Latency 10x",
      "detail": "An existing fraud scoring lambda loaded `420` Support Vectors per request across `60` features. Training an offline RVM (`1.1s`) shrunk serialized artifact size from `210 KB -> 14 KB` (`28` RVs!), cutting P99 scoring latency cleanly from `18 ms -> 1.9 ms`.",
      "outcome": "Matching `95.2%` AUC with **10x faster serverless scoring + calibrated risk probabilities**."
    }
  ],
  "pitfalls": [
    "Using **`N > 50,000`** rows cleanly inside Exercise prompts without noticing RVM hits cubic `O(N^3)` memory & runtime failure (`always check N first!`).",
    "Forgetting to check **Mercer PSD** in Scenario 3 (`asymmetric DTW similarity eliminates Dual SVM immediately cleanly in favor of RVM`!).",
    "Recommending **RVM** over **GP** cleanly in far-OOD exploration (`BO`!) despite knowing Bishop's variance collapse warning."
  ],
  "bestPractices": [
    "Whenever justifying an architecture in exams/interviews, name ALL 3 factors: **Training Scale (`N, P`)**, **Convexity / Kernel Constraints**, and **Test Latency / Calibration Needs**!",
    "Always benchmark **`LinearSVC` (`O(P)` fast baseline)** FIRST before invoking any quadratic/cubic kernel solver.",
    "Review the **Comparison Table** above once more cleanly before launching Topic 12's 130-question Master Assessment!"
  ],
  "hintPrompt": "You are evaluating **4 candidate architectures (`LinearSVC`, `SVC(kernel='rbf')`, `RVM`, `Exact Gaussian Process`)** for **Scenario A (`200k news articles TF-IDF`)**, **Scenario B (`400 heart signals with asymmetric DTW + edge MCU`)**, and **Scenario C (`80 rocket nozzles needing far-outside exploration BO`)**. Match each scenario uniquely to its single best solver!",
  "diagnosticQuestions": [
    {
      "id": "rvm11_q1",
      "scenario": "A researcher must classify N = 500 time-series pulses using a non-symmetric DTW similarity matrix (which has negative eigenvalues) on a tiny wearable watch chip (`need < 20 prototypes + probabilities`). Winner?",
      "options": [
        {
          "label": "A",
          "text": "LinearSVC"
        },
        {
          "label": "B",
          "text": "RVM Classification (handles non-Mercer matrix cleanly + compresses to ~10 RVs + outputs calibrated probs)"
        },
        {
          "label": "C",
          "text": "SVC(kernel='precomputed') dual QP"
        },
        {
          "label": "D",
          "text": "Dense Kernel Ridge Regression"
        }
      ],
      "correct": "B",
      "explanation": "Non-Mercer negative eigenvalues defeat Dual SVM QP, tiny flash kills dense KRR, and linear fails curved DTW — RVM satisfies all constraints cleanly."
    },
    {
      "id": "rvm11_q2",
      "scenario": "A streaming team needs to classify N = 350,000 customer comments over 30,000 sparse TF-IDF columns cleanly with zero local minima drift. Winner?",
      "options": [
        {
          "label": "A",
          "text": "Batch EM RVM"
        },
        {
          "label": "B",
          "text": "Exact Gaussian Process Classifier"
        },
        {
          "label": "C",
          "text": "LinearSVC (`LIBLINEAR convex O(N*nnz) collapsing permanently to 1 sparse vector w`)"
        },
        {
          "label": "D",
          "text": "SVC(kernel='rbf', cache_size=200)"
        }
      ],
      "correct": "C",
      "explanation": "Large sparse high-D text belongs squarely to convex O(N) LinearSVC; both RVM and GP collapse completely on 350k x 30k matrices."
    }
  ],
  "labFileName": "comparison_exercise_rvm_svm_lab.py",
  "teacherNote": "Celebrate finishing Segment 6 (`Modules 006_003 -> 006_007`)! By contrasting **DBSCAN (`006_003`)**, **Perceptron (`006_004`)**, **Poly/Ridge/Lasso (`006_005`)**, **SVM (`006_006`)**, and **RVM (`006_007`)**, students hold a complete unified toolkit of convex, margin, sparse-L1, and Sparse Bayesian models—ready to crush **Topic 12**!"
};

export default function Topic11() {
  return (
    <RvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
