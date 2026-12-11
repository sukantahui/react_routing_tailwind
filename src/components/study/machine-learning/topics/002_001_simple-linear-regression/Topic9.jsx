import React from "react";
import SlrTopicShell from "../../slr/SlrTopicShell";
import labCode from "./topic9_files/residuals_and_prediction_errors_lab.py?raw";
import noteText from "./topic9_files/topic9_note.txt?raw";
import questions from "./topic9_files/topic9_questions.js";

const TOPIC_DATA = {
  "topicIndex": 9,
  "title": "Residuals and prediction errors",
  "badgeCategory": "Diagnostics • Model Checking",
  "heroSummary": "A residual e_i = y_i - ŷ_i measures what remains unexplained after subtracting the regression line. Inspecting residuals numerically (SSE, MSE, RMSE, MAE, R²) and visually (Residuals vs Fitted plots) reveals whether your model actually succeeded or missed hidden patterns.",
  "kpis": [
    {
      "label": "Residual Formula",
      "value": "e_i = y_i - ŷ_i",
      "sub": "Actual minus Predicted"
    },
    {
      "label": "Zero Sum Rule",
      "value": "Σe_i = 0",
      "sub": "Guaranteed with intercept"
    },
    {
      "label": "RMSE Units",
      "value": "Same as Y",
      "sub": "Sqrt(SSE / n)"
    },
    {
      "label": "Residual Plot",
      "value": "Random Cloud",
      "sub": "No curve, no fan shape!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is a Residual?",
      "body": "For row i, residual e_i = y_i - ŷ_i is the vertical gap from the fitted line up to actual observation y_i. Positive e_i means the model under-predicted (actual > forecast); negative e_i means it over-predicted."
    },
    {
      "heading": "Why Inspect Residuals Instead of R² Alone?",
      "body": "Even a dataset with R² = 0.88 can follow a parabola where a straight line systematically under-predicts both ends and over-predicts the middle. Plotting e_i vs ŷ_i exposes this U-shape immediately!"
    },
    {
      "heading": "How Do Error Metrics Summarize Residuals?",
      "body": "MSE averages e_i²; RMSE = sqrt(MSE) brings errors back to original target units (₹ or marks); MAE averages |e_i|; Residual Standard Error s_e divides SSE by (n - 2); R² = 1 - SSE/TSS gives proportion of variance explained."
    },
    {
      "heading": "When Is a Residual Plot Healthy vs Broken?",
      "body": "Healthy = structureless horizontal star-field centered cleanly around 0. Broken = U-curve (missing nonlinearity), funnel/megaphone spread (heteroscedasticity), or runaway isolated spike (outlier)."
    }
  ],
  "metaphors": [
    {
      "icon": "🩺",
      "title": "Doctor's Residual X-Ray",
      "text": "A patient may look fine by total weight (R²), but a residual X-ray exposes internal curvature or growing variance fans hidden beneath the equation."
    },
    {
      "icon": "🧹",
      "title": "Sweeping Up Leftovers",
      "text": "Once the broom (regression line) sweeps away all linear signal, only patternless dust (zero-mean random noise) should remain in the dustpan (residuals)."
    },
    {
      "icon": "🎯",
      "title": "Positive = Under-shoot, Negative = Over-shoot",
      "text": "Wait carefully with sign! e_i = Actual - Predicted: scoring 82 when the line predicted 75 leaves +7 positive leftover above the line."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Diagnostic Metric",
      "Formula",
      "Units",
      "Key Use Case"
    ],
    "rows": [
      [
        "SSE (Residual Sum Sq)",
        "Σ (y_i - ŷ_i)²",
        "(Units of Y)²",
        "Minimized objective during OLS fitting"
      ],
      [
        "RMSE",
        "sqrt( (1/n) Σ e_i² )",
        "Original Y units (₹, marks)",
        "Typical magnitude of forecast miss"
      ],
      [
        "Residual SE (s_e)",
        "sqrt( SSE / (n - 2) )",
        "Original Y units",
        "Unbiased noise spread for t-tests & intervals"
      ],
      [
        "MAE",
        "(1/n) Σ |y_i - ŷ_i|",
        "Original Y units",
        "Median-friendly typical error less skewed by outliers"
      ],
      [
        "R² (Coeff of Det.)",
        "1 - SSE / TSS",
        "Unitless [0, 1]",
        "Fraction of Y variance explained by X"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Residual (e_i)",
      "definition": "Observed sample gap y_i - ŷ_i.",
      "relevance": "Observable proxy for theoretical error ε_i; remember Var(e_i) is slightly smaller near leverage points."
    },
    {
      "term": "Heteroscedasticity (Fan Pattern)",
      "definition": "Residual spread growing wider or narrower across fitted values ŷ_i.",
      "relevance": "Violates Equal Variance assumption; often fixed via log(Y) transformation."
    },
    {
      "term": "Coefficient of Determination (R²)",
      "definition": "Ratio SSR / TSS = 1 - SSE / TSS representing explained variance share.",
      "relevance": "In Simple Linear Regression (with intercept), R² equals Pearson correlation squared: r²!"
    },
    {
      "term": "Variance Decomposition (TSS = SSR + SSE)",
      "definition": "Total variation around mean splits cleanly into Regression-explained SSR plus Residual error SSE.",
      "relevance": "Cornerstone ANOVA identity of linear regression."
    }
  ],
  "studioMode": "residuals_diagnostics",
  "formulas": [
    {
      "name": "Residual Orthogonality Identities",
      "equation": "Σ e_i = 0   |   Σ x_i·e_i = 0   |   Σ ŷ_i·e_i = 0",
      "notes": "Residuals have zero sum and zero correlation with both predictors X and predictions ŷ."
    },
    {
      "name": "ANOVA Sum-of-Squares Partition & R²",
      "equation": "TSS = Σ(y_i - ȳ)² = SSR + SSE   =>   R² = 1 - SSE / TSS",
      "notes": "Cross-product Σ(y_i - ŷ_i)(ŷ_i - ȳ) vanishes strictly thanks to OLS orthogonality."
    }
  ],
  "caseStudies": [
    {
      "location": "New Town Rental Modeling",
      "title": "Detecting a Fan Pattern (Heteroscedasticity)",
      "detail": "1 BHK flats predicted around ₹14,000 varied by ±₹1,500, while luxury 4 BHK penthouses around ₹65,000 scattered by ±₹14,000. A Residuals vs Fitted plot flagged the funnel instantly."
    },
    {
      "location": "Barrackpore Study Marks Lab",
      "title": "Spotting a Curvilinear Diminishing Return",
      "detail": "Beyond 10 daily hours, exam gains plateau. Residual plot curved upward in the middle (positive e_i) and negative at extremes (0h and 14h), warning us a straight line missed saturation."
    }
  ],
  "pitfalls": [
    "Reversing residual sign to (ŷ_i - y_i), which flips under-prediction vs over-prediction alerts.",
    "Celebrated R² = 0.90 blindly when a simple U-shaped curve sits inside the residuals.",
    "Dividing Residual Standard Error by n instead of (n - 2), underestimating noise spread on small cohorts."
  ],
  "bestPractices": [
    "Plot Residuals (e_i) vs Fitted Values (ŷ_i) after every regression fit — look specifically for U-curves or widening cones.",
    "Report BOTH RMSE/MAE (practical error in ₹/marks) and R² (relative explanatory share).",
    "Check Σe_i ≈ 0 and Σ(ŷ_i · e_i) ≈ 0 in unit tests for custom OLS solvers."
  ],
  "hintPrompt": "Suppose Mamata checks residuals on a straight-line model and sees a clean U-shape (+ at ends, - in middle). Can changing OLS slope or intercept ever flatten that U-shape?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "A student scores actual 86 marks while the regression model predicted 79 marks. What is the residual e_i and what does it mean?",
      "options": [
        {
          "label": "A",
          "text": "e_i = +7 marks; the model under-predicted actual performance"
        },
        {
          "label": "B",
          "text": "e_i = -7 marks; the model under-predicted actual performance"
        },
        {
          "label": "C",
          "text": "e_i = +7 marks; the model over-predicted actual performance"
        },
        {
          "label": "D",
          "text": "e_i = 0 marks"
        }
      ],
      "correct": "A",
      "explanation": "Residual e_i = Actual - Predicted = 86 - 79 = +7; positive residuals lie above the line (under-prediction)."
    },
    {
      "id": 2,
      "scenario": "If Total Sum of Squares TSS = 400 and Residual Sum of Squares SSE = 64 for an SLR fit, compute R².",
      "options": [
        {
          "label": "A",
          "text": "0.84 (84% variance explained)"
        },
        {
          "label": "B",
          "text": "0.16 (16% variance explained)"
        },
        {
          "label": "C",
          "text": "6.25"
        },
        {
          "label": "D",
          "text": "0.92"
        }
      ],
      "correct": "A",
      "explanation": "R² = 1 - SSE / TSS = 1 - 64 / 400 = 1 - 0.16 = 0.84."
    }
  ],
  "labFileName": "residuals_and_prediction_errors_lab.py",
  "teacherNote": "Have students toggle through Healthy vs Curved vs Funnel datasets in the Interactive Studio (`residuals_diagnostics` mode) — visual pattern recognition is the fastest diagnostic skill in ML."
};

export default function Topic9() {
  return (
    <SlrTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
