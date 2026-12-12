import React from "react";
import KnnTopicShell from "../../knn/KnnTopicShell";
import labCode from "./topic5_files/nearest_neighbour_voting_lab.py?raw";
import noteText from "./topic5_files/topic5_note.txt?raw";
import questions from "./topic5_files/topic5_questions.js";

const TOPIC_DATA = {
  "topicIndex": 5,
  "title": "Nearest-neighbour voting",
  "badgeCategory": "Aggregation • Uniform vs Distance-Weighted Votes",
  "heroSummary": "Once K nearest neighbors are identified, how do they combine into one final prediction? Compare equal Uniform Majority Voting (`weights='uniform'`) against Inverse-Distance Weighted Voting (`weights='distance'`, giving closer neighbors 1/d louder voice), tie-breaking protocols, and exact zero-distance edge cases.",
  "kpis": [
    {
      "label": "Uniform Voting",
      "value": "Weight = 1.0 Each",
      "sub": "Simple democratic majority"
    },
    {
      "label": "Distance Weighting",
      "value": "w_i = 1 / d_i",
      "sub": "Closer peers count far more!"
    },
    {
      "label": "Even-K Ties",
      "value": "Risk of Deadlock",
      "sub": "Broken by odd K or 1/d weights"
    },
    {
      "label": "Zero Distance Case",
      "value": "d_i == 0 Guard",
      "sub": "Exact clone gets weight ∞ -> instant win"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Nearest-Neighbour Voting?",
      "body": "Voting aggregates the class labels (or numeric targets) of the K retrieved nearest neighbors into a final scalar prediction and calibrated confidence scores via `.predict_proba()`."
    },
    {
      "heading": "Why Can Equal Uniform Voting Be Unfair When Neighbors Sit Unevenly Far?",
      "body": "Suppose K=3 retrieves one neighbor at tiny distance d=0.10 (Fail) and two far neighbors across a gap at d=5.0 (Pass). Equal uniform weights ignore proximity completely, letting two distant points override an exact neighbor right beside the query!"
    },
    {
      "heading": "How Does Inverse-Distance Weighted Voting (`1/d`) Work?",
      "body": "Each neighbor casts weighted vote `1 / d_i` (or `1 / (d_i + ε)` to avoid ZeroDivisionError). Class totals sum weights per label instead of simple counts — closer matches dominate cleanly and break even-K ties naturally!"
    },
    {
      "heading": "When Should You Prefer Uniform vs Distance Weighting?",
      "body": "Use `weights='uniform'` cleanly when noisy borderline points exist and smoothness matters; choose `weights='distance'` when proximity intensity carries strong confidence or multiclass / even-K ties happen frequently."
    }
  ],
  "metaphors": [
    {
      "icon": "🔊",
      "title": "Acoustic Room Loudness (`1/d`)",
      "text": "A friend whispering right beside your ear (d=0.1 -> weight 10) naturally carries louder weight than two strangers shouting from across a 5-meter hall (d=5.0 -> weight 0.2)!"
    },
    {
      "icon": "🗳️",
      "title": "One Person One Vote vs Proximity Jury",
      "text": "Uniform voting treats every juror identically once admitted inside the circle; Distance weighting weights credibility inversely by distance away."
    },
    {
      "icon": "⚡",
      "title": "Exact Clone Short-Circuit (`d = 0`)",
      "text": "If an identical vector already sits in memory at d=0, `1/0 -> ∞` overrides all other votes immediately to match that stored record!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Voting Scheme",
      "Vote Per Neighbor i",
      "Tie Risk",
      "Sensitivity to Single Noisy Outlier",
      "Sklearn Config"
    ],
    "rows": [
      [
        "Uniform Majority",
        "1.0 identically",
        "High for even binary K or 3-class",
        "Protected if K >= 5 smooths it",
        "weights='uniform'"
      ],
      [
        "Inverse Distance (1/d)",
        "1 / d(q, x_i)",
        "Near zero (continuous float weights)",
        "Vulnerable if noisy point sits tiny d away",
        "weights='distance'"
      ],
      [
        "Gaussian Kernel Weight",
        "exp(-d² / (2σ²))",
        "Near zero + smooth bounds at d=0",
        "Controlled smoothly via bandwidth σ",
        "Custom callable in weights=..."
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Uniform Weighting (`weights='uniform'`)",
      "definition": "Democratic vote counting every K-selected neighbor equally as +1 regardless of distance spread inside radius.",
      "relevance": "Default scikit-learn voting behavior."
    },
    {
      "term": "Inverse Distance Weighting (`1/d`)",
      "definition": "Weighting each neighbor vote inversely proportional to distance from query, giving exact/close matches exponentially stronger sway.",
      "relevance": "Reduces sensitivity to large-K blurring and resolves ties."
    },
    {
      "term": "Zero-Distance Edge Case",
      "definition": "Scenario when query matches stored point `d = 0.0`, requiring `if d == 0` immediate return (or epsilon `+ 1e-9`) so `1 / 0` never crashes!",
      "relevance": "Must-handle defensive check inside custom Python KNN code."
    },
    {
      "term": "Tie-Breaking Strategy",
      "definition": "Deterministic rule deciding winner when two classes receive equal total votes (e.g., shrink K by 1, distance weight, or use odd K).",
      "relevance": "Ensures reproducible non-random predictions."
    }
  ],
  "studioMode": "voting_tiebreak",
  "formulas": [
    {
      "name": "Distance-Weighted Class Score Formula",
      "equation": "Score(Class c) = Σ_{x_i ∈ N_K(q), y_i = c} ( 1 / (d(q, x_i) + ε) )",
      "notes": "Normalized weighted probability P(Y=c|q) = Score(c) / Σ_j Score(j)."
    },
    {
      "name": "Uniform Probability Formula",
      "equation": "P(Y = c | q) = ( Count of Class c in N_K(q) ) / K",
      "notes": "All probabilities across K classes strictly sum to 1.0."
    }
  ],
  "caseStudies": [
    {
      "location": "Salt Lake Fintech Fraud Desk",
      "title": "Resolving 2–2 Ties Safely via Distance Weighting",
      "detail": "Under even K=4, two legitimate matches at d=0.40 and 0.60 tied evenly with two risky cards far out at d=2.10 and 2.50 under uniform voting. Switching to `1/d` scored Legitimate `4.17 vs 0.88`, resolving ties cleanly!"
    },
    {
      "location": "Barrackpore Tuition App",
      "title": "Fixing `ZeroDivisionError` on Duplicate Test Query",
      "detail": "When Swadeep queried exact duplicate values matching a stored student at `d = 0.0`, naive `1 / d` crashed until guarded with `if d == 0: return label`."
    }
  ],
  "pitfalls": [
    "Computing `1.0 / d` in custom Python without handling `d == 0.0` (exact test duplicate crashes with `ZeroDivisionError`!).",
    "Assuming `weights='distance'` is ALWAYS superior — on datasets with noisy borderline duplicates, a single mislabeled point at tiny `d = 0.01` overpowers 10 clean consensus neighbors!",
    "Expecting `weights='uniform'` to break ties automatically across 3+ classes even when K is odd."
  ],
  "bestPractices": [
    "Guard inverse weights cleanly: `if d == 0: ...` or `1.0 / (d + 1e-8)` (sklearn handles `d=0` internally cleanly!).",
    "Always test BOTH `'uniform'` and `'distance'` in `GridSearchCV` alongside K.",
    "Keep `weights='uniform'` + odd K when noisy mislabeled samples exist in training data."
  ],
  "hintPrompt": "Trace quickly: For K=3 around query Q: N1 is Class A at d=0.2, N2 is Class B at d=2.0, N3 is Class B at d=2.5. Who wins under Uniform Majority Voting vs Inverse-Distance (`1/d`) Voting?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Neighbors around Q are: N1=(Class 0, d=0.20), N2=(Class 1, d=2.0), N3=(Class 1, d=2.0). Compare Uniform vs 1/d Distance-Weighted winners.",
      "options": [
        {
          "label": "A",
          "text": "Uniform predicts Class 1 (2 vs 1); Distance-Weighted predicts Class 0 (5.0 vs 1.0)!"
        },
        {
          "label": "B",
          "text": "Both predict Class 1"
        },
        {
          "label": "C",
          "text": "Both predict Class 0"
        },
        {
          "label": "D",
          "text": "Distance-Weighted ties 1.0 vs 1.0"
        }
      ],
      "correct": "A",
      "explanation": "In 1/d weighting, N1 carries vote 1/0.2 = 5.0, beating N2+N3 combined (0.5 + 0.5 = 1.0)!"
    },
    {
      "id": 2,
      "scenario": "In custom Python KNN using `weight = 1.0 / d`, what runtime crash triggers if a test query matches a training sample identically?",
      "options": [
        {
          "label": "A",
          "text": "ZeroDivisionError: float division by zero"
        },
        {
          "label": "B",
          "text": "MemoryError"
        },
        {
          "label": "C",
          "text": "IndexError"
        },
        {
          "label": "D",
          "text": "KeyError"
        }
      ],
      "correct": "A",
      "explanation": "Identical coordinates yield Euclidean d = 0.0; guard with immediate clone return or epsilon `+ 1e-9`."
    }
  ],
  "labFileName": "nearest_neighbour_voting_lab.py",
  "teacherNote": "Always ask two quick edge-case checks on KNN voting: 'What happens if K=4 splits 2-to-2?' and 'What happens if your custom Python divides by distance d=0.0?'. Handle both cleanly!"
};

export default function Topic5() {
  return (
    <KnnTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
