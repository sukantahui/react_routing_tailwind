import React from "react";
import NbTopicShell from "../../nb/NbTopicShell";
import labCode from "./topic4_files/likelihood_lab.py?raw";
import noteText from "./topic4_files/topic4_note.txt?raw";
import questions from "./topic4_files/topic4_questions.js";

const TOPIC_DATA = {
  "topicIndex": 4,
  "title": "Likelihood",
  "badgeCategory": "Components • Categorical, Multinomial, Bernoulli & Gaussian Models",
  "heroSummary": "Likelihood P(x_i | C_k) quantifies how expected each feature value is inside Class C_k—determining which mathematical variant of Naive Bayes (Gaussian, Multinomial, Bernoulli, or Categorical) matches your feature types.",
  "kpis": [
    {
      "label": "Discrete Count",
      "value": "(count + α)/(N_c + Kα)",
      "sub": "Categorical / Weather data"
    },
    {
      "label": "Continuous Height/Marks",
      "value": "Gaussian PDF N(μ, σ²)",
      "sub": "Mean & variance per class"
    },
    {
      "label": "Text Token Counts",
      "value": "Multinomial NB",
      "sub": "Word frequency proportional"
    },
    {
      "label": "Binary Indicators",
      "value": "Bernoulli NB",
      "sub": "Penalizes absent 0s too!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Likelihood P(x_i | C_k)?",
      "body": "Likelihood measures the conditional probability (for discrete/text counts) or probability density (for continuous measurements) of observing feature value x_i if the true label is C_k."
    },
    {
      "heading": "Why Do Different Data Types Need Different Likelihood Formulas?",
      "body": "Counting discrete words like 'free' fails for continuous student test scores like 84.5 (which never repeat identically!). GaussianNB fits a bell curve (μ, σ²) for floats, MultinomialNB models integer word counts, and BernoulliNB tracks binary True/False flags."
    },
    {
      "heading": "How Is Gaussian vs Categorical Likelihood Evaluated?",
      "body": "For Categorical features, divide smoothed category counts inside Class C_k by Class C_k total. For Continuous features under GaussianNB, compute mean μ_{i,k} and variance σ²_{i,k} per class during `.fit()`, then plug query x_i into the bell-curve PDF!"
    },
    {
      "heading": "When Do You Pick Multinomial vs Bernoulli vs Gaussian NB?",
      "body": "Use GaussianNB for continuous sensor/medical/grade numbers; MultinomialNB for Bag-of-Words or TF-IDF counts; BernoulliNB when short text documents care strictly about binary word presence/absence; CategoricalNB for discrete nominal tables."
    }
  ],
  "metaphors": [
    {
      "icon": "🔔",
      "title": "Twin Height Bell Curves (Gaussian NB)",
      "text": "Class 'Basketball Center' has mean height 198cm ± 6cm; Class 'Jockey' has mean 162cm ± 5cm. Measuring a 192cm query scores way higher on the right bell curve!"
    },
    {
      "icon": "📝",
      "title": "Word Jar vs Checklist (Multinomial vs Bernoulli)",
      "text": "Multinomial checks how many times 'urgent' appeared (3× weighs 3× more); Bernoulli uses a binary Yes/No checklist and explicitly penalizes missing words."
    },
    {
      "icon": "🏷️",
      "title": "Notice Likelihood Sum Is NOT Over Classes",
      "text": "Likelihood P('free'|Spam)=0.04 and P('free'|Ham)=0.002 do NOT sum to 1—probabilities sum across vocabulary words INSIDE Spam!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "NB Variant",
      "Feature Type Assumed",
      "Training Parameters Learned",
      "Typical Domain"
    ],
    "rows": [
      [
        "GaussianNB",
        "Continuous real numbers",
        "Mean μ_{i,k} & Variance σ²_{i,k}",
        "Iris petals, sensor readings, exam scores"
      ],
      [
        "MultinomialNB",
        "Non-negative word counts / TF-IDF",
        "Smoothed word probability θ_{w,k}",
        "Long articles, spam, document topic routing"
      ],
      [
        "BernoulliNB",
        "Binary {0, 1} presence indicators",
        "Presence P(w=1|C) & Absence (1 − P)",
        "Short SMS/tweets, binary symptom checklists"
      ],
      [
        "CategoricalNB",
        "Discrete nominal categories",
        "Smoothed category table per column",
        "Weather (Sunny/Rain), Credit Risk tiers"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Gaussian PDF Likelihood",
      "definition": "Bell-curve density f(x|μ,σ²) = (1/√(2πσ²)) · exp(−(x−μ)² / (2σ²)).",
      "relevance": "Can technically exceed 1.0 slightly for ultra-narrow σ < 0.39 without breaking Bayes!"
    },
    {
      "term": "Bernoulli Absence Penalty",
      "definition": "Explicitly multiplies `1 − P(w_j=1 | C)` for every vocabulary word NOT found in the document.",
      "relevance": "Distinguishes BernoulliNB sharply from MultinomialNB."
    },
    {
      "term": "Sufficient Statistics (μ, σ²)",
      "definition": "Tiny summary pairs stored during GaussianNB fitting—raw training rows aren't needed afterwards.",
      "relevance": "Makes Naive Bayes memory tiny compared to lazy KNN!"
    },
    {
      "term": "Variance Smoothing (`var_smoothing`)",
      "definition": "Floor added to σ² preventing division by zero when a training class has zero spread.",
      "relevance": "Gaussian analog of Laplace α."
    },
    {
      "term": "Probability vs Likelihood",
      "definition": "Probability integrates over random outcome X for fixed model θ; Likelihood views data X fixed while comparing competing classes θ.",
      "relevance": "Subtle mathematical distinction tested in interviews."
    }
  ],
  "studioMode": "likelihood",
  "formulas": [
    {
      "name": "Gaussian Likelihood Density",
      "equation": "f(x_i | C_k) = [ 1 / √(2π σ²_{i,k}) ] · exp( −(x_i − μ_{i,k})² / (2 σ²_{i,k}) )",
      "notes": "In log space: −0.5·ln(2πσ²) − (x−μ)²/(2σ²)."
    },
    {
      "name": "Multinomial Document Likelihood",
      "equation": "P(d | C_k) ∝ ∏_{w ∈ V} P(w | C_k)^{count(w, d)}",
      "notes": "Repeated word counts raise likelihood exponentially."
    },
    {
      "name": "Bernoulli Document Likelihood",
      "equation": "P(b | C_k) = ∏_{w ∈ V} [ b_w·P(w|C_k) + (1 − b_w)·(1 − P(w|C_k)) ]",
      "notes": "Accounts for BOTH present words (b_w=1) and missing words (b_w=0)."
    },
    {
      "name": "Categorical Likelihood",
      "equation": "P(x_i = v | C_k) = ( count(x_i=v, C_k) + α ) / ( count(C_k) + α·K_i )",
      "notes": "Denominator adjusts by attribute cardinality K_i."
    }
  ],
  "caseStudies": [
    {
      "location": "Jadavpur Physics Lab",
      "title": "Sensor Calibration With GaussianNB",
      "detail": "Classifying Motor Faulty vs Normal using temperature (°C) and vibration (mm/s). Only μ and σ² per fault class are stored on tiny microcontrollers."
    },
    {
      "location": "Kolkata SMS Gateway",
      "title": "Short 15-Word Alert Filtering With BernoulliNB",
      "detail": "Because SMS messages rarely repeat words multiple times, binary presence/absence of ['OTP', 'KYC', 'blocked'] gives sharper separation than raw counts."
    },
    {
      "location": "Barrackpore Weather Station",
      "title": "Nominal Outlook & Wind CategoricalNB",
      "detail": "Categorical weather tables cannot use Gaussian bell curves because 'Sunny' < 'Rain' has no numerical ordering."
    },
    {
      "location": "Chandan Pukur Helpdesk",
      "title": "Hybrid Features (Text + Numeric Urgency)",
      "detail": "Handling mixed numeric age + Bag-of-Words requires stacking log-probabilities from GaussianNB and MultinomialNB cleanly!"
    }
  ],
  "pitfalls": [
    "Feeding raw categorical codes like City={1: Kolkata, 2: Barrackpore, 3: Delhi} into GaussianNB—making the model falsely average city IDs!",
    "Panicking when a Gaussian PDF density value prints `1.85` (>1.0): probability DENSITY can exceed 1.0 when σ is tight; only area under the curve equals 1!",
    "Using MultinomialNB on negative standardized numbers (Z-scores < 0 throw ValueError: Negative values in data passed to MultinomialNB).",
    "Ignoring heavily skewed/bimodal continuous features where Gaussian bell curves misplace probability mass."
  ],
  "bestPractices": [
    "Match NB class strictly to feature distribution: Gaussian (continuous), Multinomial (non-negative counts/TF-IDF), Bernoulli (binary 0/1), Categorical (nominal categories).",
    "Pass positive counts or MinMax-scaled features [0,1] into MultinomialNB; never pass negative Z-scores.",
    "Log-transform heavily right-skewed positive features (like Income ₹ or Word Length) before running GaussianNB.",
    "Always inspect per-class histograms before trusting Gaussian mean/variance assumptions."
  ],
  "hintPrompt": "Why does `MultinomialNB` crash with ValueError if you apply `StandardScaler()` first, while `GaussianNB` works fine?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "You want to classify students Pass/Fail from two continuous float features: `StudyHours` (e.g. 6.4) and `MockScore` (e.g. 78.2). Which likelihood model applies cleanly?",
      "options": [
        {
          "label": "A",
          "text": "Gaussian Naive Bayes (`GaussianNB`), modeling per-class μ and σ²"
        },
        {
          "label": "B",
          "text": "Multinomial Naive Bayes on raw integer floats"
        },
        {
          "label": "C",
          "text": "Bernoulli Naive Bayes thresholding at 0"
        },
        {
          "label": "D",
          "text": "Exact string dictionary matching"
        }
      ],
      "correct": "A",
      "explanation": "Continuous real measurements require GaussianNB bell curves rather than discrete word counting."
    },
    {
      "id": 2,
      "scenario": "How does BernoulliNB treat a vocabulary word that does NOT appear in a test document?",
      "options": [
        {
          "label": "A",
          "text": "Multiplies explicitly by `1 − P(w=1 | Class)` as negative evidence"
        },
        {
          "label": "B",
          "text": "Skips absent words completely like MultinomialNB"
        },
        {
          "label": "C",
          "text": "Sets document probability to zero"
        },
        {
          "label": "D",
          "text": "Squares the prior"
        }
      ],
      "correct": "A",
      "explanation": "BernoulliNB explicitly uses indicator b_w ∈ {0,1}, multiplying (1-p) when b_w=0."
    }
  ],
  "labFileName": "likelihood_lab.py",
  "teacherNote": "Point out to Mahima and Debangshu why Gaussian PDF values can print > 1.0 when variance is small—only the AREA under the curve equals 1, never worry about a density height of 2.4!"
};

export default function Topic4() {
  return (
    <NbTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
