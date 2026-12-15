import React from "react";
import RvmTopicShell from "../../rvm/RvmTopicShell";
import labCode from "./topic9_files/rvm_vs_svm_head_to_head_lab.py?raw";
import noteText from "./topic9_files/topic9_note.txt?raw";
import questions from "./topic9_files/topic9_questions.js";

const topicData = {
  "topicIndex": 9,
  "title": "RVM vs SVM",
  "badgeCategory": "Architectural Synthesis • Complete Head-to-Head Matrix",
  "heroSummary": "Comparing **RVM vs. SVM** reveals a textbook ML design trade-off over the exact same prediction equation `Σ w_i K(x, x_i) + b`: **SVM** guarantees a fast, globally optimal **convex margin boundary** at scale, while **RVM** sacrifices training speed & convexity for **`5x–15x` prototype compression**, **calibrated uncertainty**, and **Mercer freedom**!",
  "kpis": [
    {
      "label": "Training Speed / Scale",
      "value": "SVM Wins Cleanly",
      "sub": "Convex QP & O(N) LinearSVC"
    },
    {
      "label": "Inference Speed / Size",
      "value": "RVM Wins (5x–15x)",
      "sub": "Far fewer kept prototypes (#RV << #SV)"
    },
    {
      "label": "Uncertainty / Probs",
      "value": "RVM Native Bayes",
      "sub": "SVM relies on post-hoc Platt"
    },
    {
      "label": "Optimization Guarantee",
      "value": "SVM Strictly Convex",
      "sub": "RVM EM has non-convex local peaks"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "Same Kernel Prediction Surface — Radically Opposite Optimization Philosophies",
      "body": "Put both predictors under a microscope: **both evaluate `f(x) = Σ_{i} w_i K(x, x_i) + w_0`!** Yet **Vapnik's SVM** asks cleanly for a *geometric street width maximization (`0.5||w||^2 + C Σ xi_i`)* via KKT Convex Quadratic Programming, whereas **Tipping's RVM** asks for a *Bayesian posterior weight distribution (`p(w | t, alpha)`)* maximizing Marginal Evidence!",
      "bulletPoints": [
        "SVM zeros interior safe samples -> keeps **borderline Support Vectors** (`~15–45%` of `N`).",
        "RVM zeros overlapping edges -> keeps **central Relevance Vectors** (`~2–10%` of `N`).",
        "One optimizes **Frequentist Hinge Geometry**; the other optimizes **Bayesian Posterior Probability**."
      ]
    },
    {
      "tag": "WHY",
      "heading": "Mapping Every Structural Difference Across All 9 Core Engineering Dimensions",
      "body": "Interviewers and final exams consistently test whether you understand **HOW every downstream behavior follows logically from those two engines**: why SVM needs Mercer PSD (`dual concavity`) yet scales cleanly to 500k rows (`primal`), while RVM skips `C` and outputs probabilities yet stalls past 5k rows (`matrix inverse`)!",
      "bulletPoints": [
        "Convexity (`SVM`) vs Non-Convexity (`RVM`).",
        "Mercer PSD mandatory (`SVM`) vs Any arbitrary basis allowed (`RVM`).",
        "Manual `(C, eps)` tuning (`SVM`) vs Automatic `alpha, beta` learning (`RVM`)."
      ]
    },
    {
      "tag": "HOW",
      "heading": "Systematic Decision Flowchart for Real Project Selection",
      "body": "Walk cleanly through 4 diagnostic gates before choosing: **(Gate 1)** `N > 10,000` or sparse high-D text? **Pick SVM (`LinearSVC`)**! **(Gate 2)** `N < 5,000` AND **edge size / microsecond latency / calibrated `P(y|x)`** paramount? **Pick RVM**! **(Gate 3)** Asymmetric/Non-PSD custom domain kernel? **Pick RVM**! **(Gate 4)** Far-OOD active exploration? **Pick GP**!",
      "bulletPoints": [
        "Always test **SVM first as rock-solid reproducible baseline** (`fast LIBSVM/LIBLINEAR tooling`).",
        "Benchmark **RVM** directly against **Platt `SVC`** on **Brier Score + `# Active Vectors`** (`not accuracy alone!`).",
        "Remember neither replaces Trees (`LightGBM/XGBoost`) cleanly on messy unscaled heterogeneous categorical tables!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Domain Scenarios Where SVM Wins vs. Where RVM Wins",
      "body": "**SVM wins cleanly** on spam/document TF-IDF categorization (`50k dims`), large tabular pipelines needing deterministic audit trails, and crisp hard-separated classes. **RVM wins cleanly** on wearable embedded IoT ECG detectors, low-latency robotics torque controllers, non-Mercer DTW time series, and calibrated clinical risk scoring!",
      "bulletPoints": [
        "Never use RVM on `N = 100k` web logs (`O(N^3)` training crash).",
        "Never force uncalibrated SVM margins onto strict expected-cost clinical matrices without calibration (`or use RVM!`).",
        "Respect **Train Time (`SVM wins`) vs Test Time (`RVM wins`)** trade-off cleanly."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Cargo Freight Train (`SVM`) vs. Custom Carbon Racing Drone (`RVM`)",
      "text": "Need to haul 500,000 tons reliably down guaranteed convex rails? Take **SVM (`LinearSVC / LIBSVM`)**! Need a whisper-light **8-gram racing drone** (`8` Relevance Vectors!) executing sub-millisecond calibrated maneuvers on tiny battery power? Deploy **RVM**!"
    },
    {
      "title": "Fence Builders (`SVM`) vs. Beacon Astronomers (`RVM`)",
      "text": "SVM stands strictly along disputed boundary fences (`Support Vectors`); RVM triangulates positions smoothly from just **3 glowing lighthouse beacons (`Relevance Vectors`)** anchored deep inside safe territory."
    }
  ],
  "comparisonTable": {
    "title": "Master Comparison Ledger: RVM vs. SVM Across Every Syllabus Axis",
    "headers": [
      "Comparison Dimension",
      "Support Vector Machine (SVM)",
      "Relevance Vector Machine (RVM)"
    ],
    "rows": [
      [
        "Mathematical Framework",
        "Convex Quadratic Programming (`Margin Maximization`)",
        "**Sparse Bayesian Inference (`ARD + Type-II ML`)**"
      ],
      [
        "Kept Vector Role & Location",
        "Support Vectors (**borderline gutter & violators**)",
        "Relevance Vectors (**central cluster prototypes**)"
      ],
      [
        "Typical Retained Count",
        "`~15% – 45%` of `N` (`scales up with overlap noise`)",
        "**`~2% – 10%` of `N` (`nearly flat wrt N!`)**"
      ],
      [
        "Predictive Output",
        "Deterministic margin sign (`+ post-hoc Platt`)",
        "**Native `P(y|x)` & Variance Error Bars `sigma*`!**"
      ],
      [
        "Regularization Hyperparams",
        "**Must CV tune `C` (`+ epsilon` in SVR)**",
        "**Zero `C` or `epsilon` (`auto-learned alpha, beta`)!**"
      ],
      [
        "Kernel PSD Constraint",
        "**Strict Mercer Symmetry + PSD mandatory**",
        "**None! Accepts ANY `N x M` arbitrary matrix**"
      ],
      [
        "Optimization Convexity",
        "**Strictly Convex (`Unique Global Optimum`)**",
        "**Non-Convex (`Local Maxima Possible`)**"
      ],
      [
        "Training Speed & Scale",
        "**Fast (`O(N)` LinearSVC, `O(N^2)` LIBSVM)**",
        "**Slow (`O(M^3)` / `O(N^3)` dense inversions)**"
      ],
      [
        "Test Inference Speed",
        "Moderate (`O(#SV * P)` for RBF, `O(P)` Linear)",
        "**Fastest Kernel Eval (`O(#RV * P)` — `5x–15x` faster!)**"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Train-vs-Test Speed Flip",
      "definition": "SVM trains vastly faster (`O(N..N^2)`), while sparse RVM predicts vastly faster on non-linear kernels (`#RV << #SV`).",
      "relevance": "Core engineering selection rule."
    },
    {
      "term": "Convex vs Non-Convex",
      "definition": "SVM guarantees single global solution cleanly; RVM marginal optimization can settle across distinct local modes.",
      "relevance": "Governs audit reproducibility."
    },
    {
      "term": "Calibration Fidelity",
      "definition": "Match between predicted probabilities `p` and true event rates (`RVM native Bayes vs SVM post-hoc Platt`).",
      "relevance": "Vital for thresholded cost decisions."
    },
    {
      "term": "Mercer Freedom vs Strict QP",
      "definition": "RVM optimizes freely over asymmetric/indefinite bases where Dual SVM breaks concavity.",
      "relevance": "Decisive on DTW & custom domain kernels."
    },
    {
      "term": "Boundary Guards vs Core Anchors",
      "definition": "Geometric contrast explaining why SVs cluster near errors while RVs sit inside healthy hubs.",
      "relevance": "Visual fingerprint distinguishing both models."
    },
    {
      "term": "SVR `epsilon` vs RVM `beta`",
      "definition": "Manual SVR tube hyperparameter (`C, eps`) vs automatic Bayesian residual precision estimator `beta`.",
      "relevance": "Saves extensive regression CV loops."
    }
  ],
  "studioMode": "compare",
  "formulas": [
    {
      "name": "Unified Functional Hypothesis (`Identical Shape, Different Optimization`)",
      "equation": "SVM: sum_{i in SV} (alpha_i y_i) K(x_i, x) + b     |     RVM: sum_{i in RV} (mu_i) K(x_i, x) + mu_0",
      "note": "Notice literally the **same additive kernel expansion**—differing purely in *how weights are inferred* and *how few survive*!"
    },
    {
      "name": "Runtime Cost Decision Inequality (`Train Budget + Inference Calls Q`)",
      "equation": "Deploy RVM When:   Q * (#SV - #RV) * P_ops  >>  Train_RVM - Train_SVM    (for tiny N <= 5,000 & massive Q edge queries!)",
      "note": "When a trained tiny model runs **millions of edge queries `Q`** on IoT/mobile, RVM's inference speedup pays back heavier training effortlessly!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Choosing SVM (`Winner: 200k E-Commerce Reviews, 35k Words`)",
      "title": "Why `LinearSVC` Destroys RVM Here Cleanly",
      "detail": "Rows `N = 200,000`, Features `P = 35,000`: batch RVM explodes RAM `100x` over `inv()`, while `LinearSVC` finishes in `1.8 seconds`, collapses `200,000` rows down to `1` sparse linear vector `w` (`faster even than 1 RV!`), and hits `95.4%` F1.",
      "outcome": "Linear huge-`N` sparse text ALWAYS belongs to `LinearSVC`!"
    },
    {
      "domain": "Choosing RVM (`Winner: 600-Patient Wearable Sleep Apnea Non-PSD Kernel`)",
      "title": "Why RVM Beats `SVC(rbf)` Cleanly on MCU Battery & Uncertainty",
      "detail": "Rows `N = 600`, wearable MCU has only `32 KB` weight budget + DTW heart-rate pulses + needs probabilistic alerts `P > 0.7`. RVM fit cleanly in `0.9s`, compressed to **`9` RVs (`vs 148 SVs`)**, handled non-Mercer DTW seamlessly, and halved Brier calibration error!",
      "outcome": "Small `N` + non-Mercer + calibrated probability + edge hardware = textbook RVM slam dunk."
    }
  ],
  "pitfalls": [
    "Declaring **'RVM is strictly better than SVM everywhere'** (`FALSE! RVM crashes past large N, lacks global convexity, and loses linear O(P) speed vs LinearSVC!`).",
    "Comparing **accuracy ONLY** while ignoring **Brier Log-Loss, Vector Compression `#SV vs #RV`, Train Time, and Non-Mercer Flexibility**!",
    "Forgetting **`LinearSVC`** solves linear problems in `O(P)` (`faster at inference than even a 5-vector RBF RVM!` — compare RBF RVM strictly against **RBF SVM** cleanly!)."
  ],
  "bestPractices": [
    "Always evaluate **SVM vs RVM** across BOTH **`# Vectors`** (`inference speed`), **`Calibration (Log-Loss/Brier)`**, AND **`Train Time`**!",
    "Pick **SVM** as fast reproducible default (`especially N > 5,000` or sparse linear text).",
    "Pick **RVM** specifically for **compact edge kernel inference**, **calibrated probabilities / regression intervals**, and **unrestricted non-Mercer similarity dictionaries** (`N <= 5,000`)."
  ],
  "hintPrompt": "Suppose an interviewer draws two curves on `N = 1,200` noisy 2D points: **Curve A** keeps `290` highlighted circles densely lining the noisy border trench; **Curve B** keeps strictly `7` highlighted circles sitting peacefully in the centers of the data pockets while predicting smooth `0.1..0.9` probabilities. Identify **Model A** and **Model B** cleanly and explain 3 reasons!",
  "diagnosticQuestions": [
    {
      "id": "rvm9_q1",
      "scenario": "Which model guarantees strictly CONVEX optimization (single unique global solution) vs NON-CONVEX Evidence local maxima?",
      "options": [
        {
          "label": "A",
          "text": "SVM is strictly convex QP (single unique optimum); RVM Evidence optimization is non-convex (local optima possible)"
        },
        {
          "label": "B",
          "text": "RVM is strictly convex; SVM suffers local minima traps"
        },
        {
          "label": "C",
          "text": "Both are globally convex"
        },
        {
          "label": "D",
          "text": "Both optimize using greedy non-convex k-means"
        }
      ],
      "correct": "A",
      "explanation": "SVM solves convex quadratic optimization cleanly; RVM's Type-II Marginal Likelihood surface wrt alpha_i possesses multiple local maxima."
    },
    {
      "id": "rvm9_q2",
      "scenario": "You are deploying a non-linear kernel classifier onto a tiny wearable microcontroller (`200k queries/day` on battery) trained from `N = 800` noisy clinical samples. Which wins?",
      "options": [
        {
          "label": "A",
          "text": "RVM (`trains once offline cleanly at N=800, stores ~10x fewer Relevance Vectors on MCU, and supplies calibrated clinical probabilities natively`)"
        },
        {
          "label": "B",
          "text": "Dense Kernel Ridge Regression (`stores all 800 rows`)"
        },
        {
          "label": "C",
          "text": "Brute-force 1-NN (`stores all 800 rows`)"
        },
        {
          "label": "D",
          "text": "High-gamma RBF SVM retaining 450 SVs"
        }
      ],
      "correct": "A",
      "explanation": "Tiny N = 800 trains effortlessly offline, giving massive MCU battery/memory compression plus calibrated uncertainty."
    }
  ],
  "labFileName": "rvm_vs_svm_head_to_head_lab.py",
  "teacherNote": "Make the **Interview Question Prompt (`Curve A: 290 fence circles` vs `Curve B: 7 pocket circles`)** a class centerpiece! Every single student should identify **`Curve A = Soft RBF SVM`** and **`Curve B = Sparse Bayesian RVM`** within two seconds!"
};

export default function Topic9() {
  return (
    <RvmTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
