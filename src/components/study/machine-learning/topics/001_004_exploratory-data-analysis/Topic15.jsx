import React from "react";
import EdaTopicShell from "../../eda/EdaTopicShell";
import labCode from "./topic15_files/worked_example_2_eda_of_house_prices_lab.py?raw";
import noteText from "./topic15_files/topic15_note.txt?raw";
import questions from "./topic15_files/topic15_questions.js";

const TOPIC_DATA = {
  "topicIndex": 15,
  "title": "Worked Example 2: EDA of house prices",
  "badgeCategory": "End-to-End Case Study 2",
  "heroSummary": "Perform complete Real Estate EDA across Kolkata and Barrackpore localities (`Area sq.ft.`, `BHK`, `Metro Distance`, `Locality`, `Price ₹ Lakhs`) — tackling classic positive skewness, Mean vs Median ₹ divergence, derived `Price per sq.ft.` domain normalization, and `log1p(Price)` symmetry stabilization.",
  "kpis": [
    {
      "label": "Distribution",
      "value": "Strongly Right-Skewed",
      "sub": "Luxury villas stretch tail"
    },
    {
      "label": "Transform",
      "value": "np.log1p(Price_INR)",
      "sub": "Restores near-normality"
    },
    {
      "label": "Domain Ratio",
      "value": "₹ / sq.ft. Metric",
      "sub": "Exposes hidden locality tier"
    },
    {
      "label": "Location Effect",
      "value": "Interaction Slope",
      "sub": "Area × Locality varies"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Makes Housing Prices Classic for EDA?",
      "body": "Real estate targets (`₹ Lakhs`) almost always exhibit strong positive skewness, heteroscedasticity (larger flats spread wider in ₹), and strong geographic confounding."
    },
    {
      "heading": "Why Derive `₹ per sq.ft.` During EDA?",
      "body": "Raw price mixes flat size and location value; dividing Price by Area isolates locality premium (`₹4,200/sqft` in Barrackpore vs `₹9,500/sqft` in Salt Lake)."
    },
    {
      "heading": "How Does `log1p(Price)` Help Modeling?",
      "body": "Applying `log(1 + price)` compresses multi-crore right tails, stabilizes variance, reduces skewness toward 0, and lets linear regression model percentage price growth naturally."
    },
    {
      "heading": "When Is a Luxury Villa Kept vs Separated?",
      "body": "Ballygunge ₹3.9Cr mansions are genuine luxury sales, NOT typos — either transform `log(price)`, stratify train/test by price tier, or analyze mainstream vs luxury segments distinctly."
    }
  ],
  "metaphors": [
    {
      "icon": "🏘️",
      "title": "Locality Multiplier (₹/sq.ft.)",
      "text": "Two 1,200 sq.ft. flats look identical in Area alone, yet one in Shyambazar costs ₹1.1Cr while one in Barrackpore costs ₹52L — Locality sets the slope!"
    },
    {
      "icon": "🔭",
      "title": "Log-Scale Telescope Compression",
      "text": "Comparing ₹35L flats beside ₹4Cr mansions stretches linear rulers flat; log-scale zooms in cleanly so 2x price jumps look equal everywhere."
    },
    {
      "icon": "📐",
      "title": "Checking Zero/Tiny Area Corruption",
      "text": "Calculating `Price / Area` exposes division-by-zero or corrupted `Area = 10 sq.ft.` rows immediately as `₹5,00,000/sqft` impossibilities!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Scale",
      "Sample Mean",
      "Sample Median",
      "Skewness",
      "Spread Behaviour"
    ],
    "rows": [
      [
        "Raw Price (₹ Lakhs)",
        "Pulled high by luxury tail",
        "Much lower than Mean",
        "Strong Positive (> +1.5)",
        "Heteroscedastic fan spread"
      ],
      [
        "log1p(Price)",
        "Aligns closely with Median",
        "Smooth central symmetry",
        "Near Symmetric (~ 0.0 to +0.5)",
        "Stabilized homoscedastic variance"
      ],
      [
        "Derived ₹ / sq.ft.",
        "Highlights neighborhood tier",
        "Clean median per locality",
        "Moderate right tail",
        "Spots corrupted Area/Price ratios"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Log Transformation (`log1p`)",
      "definition": "Applying `log(1 + x)` (inverse `expm1`) to compress right-skewed positive distributions cleanly without log(0) crashes.",
      "relevance": "Top feature/target engineering insight from Housing EDA."
    },
    {
      "term": "Domain Ratio Feature",
      "definition": "Combining two raw columns (`Price / Area`) to inspect unit-normalized rates during EDA.",
      "relevance": "Uncovers hidden typos and geographic pricing tiers instantly."
    },
    {
      "term": "Heteroscedastic Variance",
      "definition": "Variance growing proportionally with house price (₹30L flat fluctuates ±₹3L; ₹3Cr mansion fluctuates ±₹40L).",
      "relevance": "Log-scale turns proportional % errors into constant-variance errors."
    },
    {
      "term": "Geographic Stratification",
      "definition": "Inspecting price distributions grouped by `locality` rather than pooling all districts blindly.",
      "relevance": "Prevents mixing affordable suburbs with prime luxury corridors."
    }
  ],
  "studioMode": "worked_case_eda",
  "formulas": [
    {
      "name": "Log-Normal Target Transform & Inverse",
      "equation": "z = log(1 + Price)   <===>   Price_hat = exp(z_hat) - 1   (np.expm1)",
      "notes": "Remember: optimizing MSE on log(Price) optimizes percentage/relative error rather than raw Rupee error!"
    },
    {
      "name": "Unit Normalization Metric",
      "equation": "Rate_per_sqft = (Price_Lakhs * 100,000) / Area_sqft",
      "notes": "Instantly validates whether a flat listing entered Area in sq.meters vs sq.ft."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore–Kolkata Corridor",
      "title": "Log Compression Taming Right-Skew (2.1 -> 0.3)",
      "detail": "Transforming raw Prices (₹38L–₹390L) with `log1p()` cut skewness dramatically and revealed clean linear growth against `log(Area)`."
    },
    {
      "location": "Salt Lake vs Ichapur Rate Audit",
      "title": "Spotting Unit Confusion (`sq.m.` vs `sq.ft.`)",
      "detail": "One flat listed 110 Area at ₹55L flagged `₹50,000/sqft` — immediately revealing 110 sq.meters (`~1,184 sq.ft.`) entry mistake!"
    }
  ],
  "pitfalls": [
    "Using Mean ₹ price to report market affordability when luxury outliers pull Mean 40% above Median.",
    "Applying linear `MinMaxScaler` on unlogged skewed prices without clipping or log transform.",
    "Forgetting to convert `log(Price)` predictions back via `np.expm1()` when reporting errors in `₹`."
  ],
  "bestPractices": [
    "Compute both Mean and Median `Price (₹)` + per-locality Median `₹ / sq.ft.`.",
    "Compare histograms and skewness of raw `Price` vs `np.log1p(Price)` before regression modeling.",
    "Use `Price / Area` sanity limits (`₹1,500–₹25,000/sqft`) to catch unit errors (sq.m vs sq.ft)."
  ],
  "hintPrompt": "Wait — if a flat listing shows `Area = 105` and `Price = ₹48 Lakhs`, why did computing `₹ / sq.ft.` (`₹45,714/sqft`) instantly expose a hidden metric unit error?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Kolkata flat prices have Mean = ₹128L, Median = ₹64L, and Skew = +2.1. Which transformation reduces skewness cleanly before OLS regression?",
      "options": [
        {
          "label": "A",
          "text": "Apply `np.log1p(price)`"
        },
        {
          "label": "B",
          "text": "Multiply all prices by 100"
        }
      ],
      "correct": "A",
      "explanation": "Multiplying preserves skewness identically; log1p compresses the elongated right tail."
    },
    {
      "id": 2,
      "scenario": "A listing shows `Price = ₹45L` and `Area = 95`. Rate = `₹47,368/sq.ft.` vs city median `₹4,500/sq.ft.`. What likely happened?",
      "options": [
        {
          "label": "A",
          "text": "Area was entered in square meters (~1,022 sq.ft.) instead of square feet"
        },
        {
          "label": "B",
          "text": "Normal Barrackpore apartment pricing"
        }
      ],
      "correct": "A",
      "explanation": "1 sq.m. = 10.76 sq.ft. — domain ratio audit catches mixed area units immediately."
    }
  ],
  "labFileName": "worked_example_2_eda_of_house_prices_lab.py",
  "teacherNote": "Real estate prices (`₹`) teach the single most valuable lesson in ML EDA: never compare raw averages on right-skewed money columns, check `₹ / sq.ft.` for unit bugs, and test `np.log1p(Price)` immediately! — Sukanta Hui"
};

export default function Topic15() {
  return (
    <EdaTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
