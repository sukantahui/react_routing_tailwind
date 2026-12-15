import React from "react";
import RegTopicShell from "../../regularization/RegTopicShell";
import labCode from "./topic11_files/effect_of_regularization_on_model_coefficients_lab.py?raw";
import noteText from "./topic11_files/topic11_note.txt?raw";
import questions from "./topic11_files/topic11_questions.js";

const topicData = {
  "topicIndex": 11,
  "title": "Effect of regularization on model coefficients",
  "badgeCategory": "Diagnostics • Regularization Traces, Monotonic Norm Decay & Collinear Absorption",
  "heroSummary": "Tracking **Coefficient Traces (`w_j(λ)` vs `log λ`)** exposes exact regularization mechanics: under **Ridge (L2)** all weights glide smoothly along asymptotic curves sharing correlated signal cleanly without reaching `0.0`; under **Lasso (L1)** piecewise-linear paths hit the **zero floor one by one** as noise columns drop out sequentially!",
  "kpis": [
    {
      "label": "Ridge Trace",
      "value": "Smooth Curves",
      "sub": "Never hits zero for finite λ"
    },
    {
      "label": "Lasso Path",
      "value": "Piecewise Linear",
      "sub": "Snaps sequentially to 0.0"
    },
    {
      "label": "Total Norm",
      "value": "Strictly Drops",
      "sub": "||w|| decreases as λ rises"
    },
    {
      "label": "Rare Quirk",
      "value": "Individual Bumps",
      "sub": "Correlated coefs can shift up!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "How Coefficients Move Across Increasing Regularization `λ`",
      "body": "Plotting each learned parameter `w_j` vertically against rising `log(λ)` produces the classic **Regularization Trace (`Coefficient Path`)**: starting from noisy spread-out OLS values at `λ = 0`, every weight migrates inward toward `0` as `λ` grows—yet **HOW** they travel (`smooth exponential glide vs sharp zero-snapping kinks`) clearly separates L2 from L1!",
      "bulletPoints": [
        "Ridge traces stay smooth `C^infinity` curves trailing asymptotically toward `0` (`non-zero at finite λ`).",
        "Lasso traces are **continuous piecewise-linear rays** (`LARS paths`) breaking sharply wherever another feature joins/exits `0`!",
        "Overall weight norm (`||w||_2` in Ridge; `||w||_1` in Lasso) shrinks **strictly monotonically**!"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why an Individual Weight Can Temporarily *Rise* or *Flip Sign* (`Subtle Reality`)",
      "body": "Wait: Students wrongly assume EVERY single weight shrinks monotonically! Suppose `x_1` (`true weight +2`) and `x_2` (`correlated noise twin`) got fitted by OLS cleanly as `[+100, -98]`, OR `x_1 = +4, x_2 = +0.5` (`positive correlation`). Under increasing penalty, as dominant weight shrinks, an adjacent positively correlated weight might briefly bump **up** to pick up dropped residual correlation before collapsing toward zero!",
      "bulletPoints": [
        "Collinear twins (`+100, -98`) drop *hugely* first (`both shrinking in magnitude -> [+1, +1]`), often **flipping signs** of noisy artifact coefficients!",
        "Positively correlated pairs (`where OLS gave [+4.0, -0.5]`) can see `-0.5` cross cleanly through `0` up into **`+1.5`**!",
        "Never treat single-weight sign switches along a Ridge Trace as code bugs—that's collinear decoupling in action!"
      ]
    },
    {
      "tag": "HOW",
      "heading": "Reading **Ridge Traces** (`Hoerl & Kennard 1970`) to Spot Multicollinear Culprits",
      "body": "Inspecting a **Ridge Trace** visually immediately exposes unstable predictors: **true causal independent features stay calm and flat** even as `λ` nudges from `0 -> 0.5`; **multicollinear artifact pairs** (`e.g. +85 and -84`) plunge wildly toward stable equilibrium (`~ +0.5`) inside the first `0 -> 0.2` sliver!",
      "bulletPoints": [
        "Violent initial plunge (`0 -> 0.1`) pinpoints exact collinear columns (`huge VIF`).",
        "Calm flat horizontal lines across `0.01..1.0` mark rock-solid stable features!",
        "Pick `λ*` right past the initial turbulent chaos (`after traces settle parallel`) and validate with CV!"
      ]
    },
    {
      "tag": "WHEN",
      "heading": "Interpreting Shrunk Coefficients in Model Audits & Reporting",
      "body": "Remember two vital rules when explaining regularized `coef_` arrays to non-technical stakeholders: **(1)** Compare magnitudes strictly in **standardized SD units (`beta per 1-sigma change`)** (`unless unscaled back carefully for raw unit reporting!`), and **(2)** remember **shrunk Ridge/Lasso weights are biased toward zero (`don't run raw OLS p-values on them!`)**.",
      "bulletPoints": [
        "Convert back to raw physical units (`w_raw = w_scaled / std_X`) only *after* penalized fitting ends cleanly!",
        "Don't compute standard textbook OLS `t`-statistics / `p`-values directly on heavily biased Ridge/Lasso estimates (`invalid inference without selective inference/bootstrap!`).",
        "Watch zero vs near-zero cleanly: Lasso `0.000` (`pruned out`) vs Ridge `0.004` (`retained softly`)."
      ]
    }
  ],
  "metaphors": [
    {
      "title": "Settling Stormy Waves into Calm Parallel Streams (`Ridge Trace`)",
      "text": "At `λ = 0`, collinear weights splash wildly `+90` vs `-88`. Turn `λ` slightly positive and those violent opposites collapse immediately into calm steady `+1` streams!"
    },
    {
      "title": "Closing Runways One Flight at a Time (`Lasso Path`)",
      "text": "Increasing `α` in Lasso sequentially cancels marginal flights (`weakest noise covariates hit 0.0 exact runway gates`) until only the most profitable flagship routes remain airborne cleanly above `alpha_max`."
    }
  ],
  "comparisonTable": {
    "title": "Regularization Effects on Individual vs. Group Model Coefficients",
    "headers": [
      "Coefficient Aspect",
      "Ridge (`L2`) Effect",
      "Lasso (`L1`) Effect"
    ],
    "rows": [
      [
        "Path Continuity (`vs log λ`)",
        "Smooth differentiable curves (`C^∞`)",
        "Piecewise linear segments with sharp corner kinks"
      ],
      [
        "Final Destination (`λ -> large`)",
        "Smooth asymptotic approach (`>0` finite `λ`)",
        "Hits exact **`0.000`** cleanly in sequential order"
      ],
      [
        "Collinear Pair (`+90, -88` OLS)",
        "Both plunge fast into calm shared `+1, +1`",
        "One dives to **`0.000`**, survivor absorbs `+2`"
      ],
      [
        "Can Individual `|w_j|` Briefly Bump Up?",
        "**Yes** (`while total ||w||₂ strictly falls`)",
        "**Yes** (`as collinear rival drops, survivor picks up slack`!)"
      ],
      [
        "Sign Flip Under Penalty?",
        "Common when noisy negative OLS suppressor flips positive",
        "Happens cleanly across variable entry/exit knots"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Regularization Path / Trace",
      "definition": "Curve tracing learned weights `w_j(λ)` across logarithmic sweeps of penalty `λ`.",
      "relevance": "Visualizes collinearity & entry rank."
    },
    {
      "term": "Suppressor Noise Weight",
      "definition": "Spurious negative OLS coefficient compensating an opposing collinear partner (`+90 vs -88`).",
      "relevance": "Exposes unstable variance immediately."
    },
    {
      "term": "Piecewise Linearity (`LARS`)",
      "definition": "Mathematical structure of Lasso paths moving straight between exact feature activation breakpoints.",
      "relevance": "Enables ultra-fast path solvers."
    },
    {
      "term": "Selective Inference Trap",
      "definition": "Invalid naive p-values/confidence intervals computed after data-driven Lasso pruning.",
      "relevance": "Avoid false significance claims."
    },
    {
      "term": "Scale Back-Transform",
      "definition": "`w_raw = w_scaled / std_X`, restoring interpretable original units after fitting standardized Ridge/Lasso.",
      "relevance": "Stakeholder unit reporting."
    },
    {
      "term": "Shrinkage Bias",
      "definition": "Deliberate inward shift of non-zero coefficients toward zero (`offset by massive variance reduction`).",
      "relevance": "Always bias-aware when reporting `w`."
    }
  ],
  "studioMode": "shrinkage",
  "formulas": [
    {
      "name": "Back-Transforming Scaled Weights to Original Units",
      "equation": "w_raw_j = w_scaled_j / std(X_j)   |   b_raw = b_scaled - sum( w_raw_j * mean(X_j) )",
      "note": "Allows training fairly in unit-variance coordinates while serving raw-unit predictions & readable slopes cleanly!"
    },
    {
      "name": "Monotonic Global Norm Property",
      "equation": "lambda_2 > lambda_1  ==>  ||w_Ridge(lambda_2)||_2 <= ||w_Ridge(lambda_1)||_2  &  ||w_Lasso(lambda_2)||_1 <= ||w_Lasso(lambda_1)||_1",
      "note": "Applies strictly to the **vector norm**, NOT necessarily every isolated component `|w_j|`!"
    }
  ],
  "caseStudies": [
    {
      "domain": "Collinear Suppressor Sign Flip Observed Directly in Ridge Trace",
      "title": "Watching `w_2 = -42` at `λ=0` Flip Cleanly Positive (`+1.0`) by `λ=0.2`",
      "detail": "When `x_2 = x_1 + noise` and true `y = 2*x_1 + noise`, random measurement error accidentally favors `x_1`, giving OLS `[+44, -42]`. Adding tiny `λ=0.2` reveals true positive signal `[+1.0, +1.0]`!",
      "outcome": "Cures misleading negative coefficient signs on positively correlated metrics."
    },
    {
      "domain": "Lasso Path Entry Order Diagnostic (`First-In Ranking`)",
      "title": "Inferring Predictor Hierarchy by Watching When Features Wake Up Below `alpha_max`",
      "detail": "In standardized gene panels, top driver `Gene_A` breaks away from `0.0` at `alpha = 0.85`, `Gene_B` enters at `0.42`, while 90 noise genes wake only below `0.05`!",
      "outcome": "Natural non-parametric variable importance hierarchy."
    }
  ],
  "pitfalls": [
    "Expecting every single coordinate `|w_j|` to decrease monotonically as `λ` grows (`only the overall vector norm is strictly monotonic!`).",
    "Explaining Ridge's shrunk `w_j = +0.4` vs OLS `+0.9` as 'feature became half as causal' (`no—shrunk coefficient reflects trade-off bias, NOT causal decline!`).",
    "Forgetting to divide `w_scaled / std_X` before publishing regression coefficients against unscaled customer units (`$ / sq ft`)."
  ],
  "bestPractices": [
    "Plot **`w_j` vs `log(alpha)`** alongside your CV validation curve to inspect stability and spot unstable collinear pairs.",
    "Always inspect **total norm (`||w||₂` or `||w||₁`)** + **exact non-zero count (`sum(w != 0)`)** as penalty increases.",
    "If stakeholders need unbiased slopes on selected predictors, check **Relaxed Lasso** (`OLS refit on selected survivors evaluated cleanly via CV`)."
  ],
  "hintPrompt": "Check **Shrinkage Lambda Studio** right above! Toggle `λ = 0 -> 1.5 -> 4.0 -> 10.0` and watch BOTH **`w1..w4`** glide smoothly under sky-blue Ridge vs snap sequentially cleanly to **`0.00 (ZEROED!)`** under emerald Lasso!",
  "diagnosticQuestions": [
    {
      "id": "reg11_q1",
      "scenario": "True data satisfies `y = 3*x_1 + noise` with twin `x_2 ≈ x_1`. OLS outputs `w_OLS = [+95, -92]`. Adding tiny Ridge `λ = 0.5` yields `w_Ridge = [+1.5, +1.5]`. Why did `w_2` flip sign cleanly from `-92 -> +1.5`?",
      "options": [
        {
          "label": "A",
          "text": "Ridge eliminated OLS's wild collinear noise-canceling spike (`+95 - 92`) by splitting shared positive energy evenly (`1.5^2 + 1.5^2 << 95^2 + 92^2`)"
        },
        {
          "label": "B",
          "text": "Ridge always converts negative correlations into positive integers"
        },
        {
          "label": "C",
          "text": "Lasso zeroed `w_1` permanently"
        },
        {
          "label": "D",
          "text": "StandardScaler flipped `x_2`'s sign"
        }
      ],
      "correct": "A",
      "explanation": "Minimizing `w_1^2 + w_2^2` destroys high-norm opposing cancellation spikes and shares positive weight symmetrically!"
    },
    {
      "id": "reg11_q2",
      "scenario": "Is it mathematically possible for ONE individual feature weight `|w_3|` to temporarily **increase slightly** when Ridge `λ` rises from `0.1 -> 1.0` (`while total ||w||_2 decreases`)?",
      "options": [
        {
          "label": "A",
          "text": "**Yes**—when a correlated predictor shrinks heavily, another positively correlated partner can absorb part of the slack while total `||w||_2` still drops monotonically"
        },
        {
          "label": "B",
          "text": "No—every individual coordinate `|w_j|` strictly decreases monotonically without exception"
        },
        {
          "label": "C",
          "text": "Only when penalty is negative (`λ < 0`)"
        },
        {
          "label": "D",
          "text": "Only in `1`-feature regression (`p = 1`)"
        }
      ],
      "correct": "A",
      "explanation": "Convex norm minimization guarantees monotonic decrease of **`||w||_2`** globally (`or ||w||_1`), NOT of every individual scalar entry!"
    }
  ],
  "labFileName": "effect_of_regularization_on_model_coefficients_lab.py",
  "teacherNote": "Demonstrate the **sign-flipping collinear trace** and the **Lasso coefficient path** side by side—those two diagnostic charts make coefficient behavior crystal clear for both engineering audits and viva questions!"
};

export default function Topic11() {
  return (
    <RegTopicShell
      {...topicData}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
