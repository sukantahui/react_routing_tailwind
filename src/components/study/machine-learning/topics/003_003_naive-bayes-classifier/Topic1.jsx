import React from "react";
import NbTopicShell from "../../nb/NbTopicShell";
import labCode from "./topic1_files/conditional_probability_lab.py?raw";
import noteText from "./topic1_files/topic1_note.txt?raw";
import questions from "./topic1_files/topic1_questions.js";

const TOPIC_DATA = {
  "topicIndex": 1,
  "title": "Conditional probability",
  "badgeCategory": "Foundations • Sample Space Restriction & Joint Tables",
  "heroSummary": "Conditional probability P(A | B) measures the likelihood of event A after narrowing the entire sample space exclusively to outcomes where event B has already occurred—forming every likelihood table in Naive Bayes.",
  "kpis": [
    {
      "label": "Definition",
      "value": "P(A|B) = P(A∩B)/P(B)",
      "sub": "Valid whenever P(B) > 0"
    },
    {
      "label": "Key Symmetry Rule",
      "value": "P(A|B) ≠ P(B|A)",
      "sub": "Prosecutor's Fallacy warning"
    },
    {
      "label": "Product Rule",
      "value": "P(A∩B) = P(A|B)·P(B)",
      "sub": "Decomposes joint events"
    },
    {
      "label": "Independence Test",
      "value": "P(A|B) = P(A)",
      "sub": "No shift under B"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Conditional Probability?",
      "body": "Conditional probability P(A | B) shrinks the universe from all N observations down to only the N(B) records satisfying condition B, then asks what fraction of that restricted group also exhibits A."
    },
    {
      "heading": "Why Is It Essential for Supervised ML?",
      "body": "Every predictive model approximates P(Y | X)—the conditional probability of label Y given observed input features X. In Naive Bayes, we first tabulate P(Feature_i | Class_k) column-by-column inside each known label slice."
    },
    {
      "heading": "How Do We Compute It From Data Tables?",
      "body": "Filter rows matching the given condition (denominator = count(condition)), then count how many filtered rows also satisfy the target event (numerator = count(event AND condition)), or divide joint probability P(A∩B) by marginal P(B)."
    },
    {
      "heading": "When Do Conditional & Marginal Probabilities Match?",
      "body": "Only when A and B are statistically independent (P(A|B) = P(A)). Whenever knowing B lifts or lowers the chance of A, feature B carries predictive signal for classification."
    }
  ],
  "metaphors": [
    {
      "icon": "🔎",
      "title": "Zooming Into One Classroom Row",
      "text": "Instead of checking pass rates across all 100 students in Barrackpore, cover everyone who skipped homework and zoom strictly onto students who practiced weekly."
    },
    {
      "icon": "🎲",
      "title": "Rolling Dice With Partial Info",
      "text": "Probability of rolling a 6 is 1/6 unconditionally. Once told the roll is even {2, 4, 6}, the narrowed sample space doubles the odds to 1/3 immediately."
    },
    {
      "icon": "🚦",
      "title": "Directional Arrow Matters",
      "text": "Almost all rainy clouds carry moisture P(Clouds|Rain)≈100%, but NOT every cloudy afternoon in Kolkata brings rain P(Rain|Clouds)<100%!"
    }
  ],
  "comparisonTable": {
    "headers": [
      "Probability Type",
      "Formula",
      "Universe (Denominator)",
      "Example (Barrackpore Mock Test)"
    ],
    "rows": [
      [
        "Marginal P(Pass)",
        "Count(Pass) / N",
        "All N students",
        "50 / 100 = 0.50"
      ],
      [
        "Joint P(Pass ∩ Revised)",
        "Count(Pass & Revised) / N",
        "All N students",
        "42 / 100 = 0.42"
      ],
      [
        "Conditional P(Pass | Revised)",
        "Count(Pass & Revised) / Count(Revised)",
        "Only Revised group",
        "42 / 52 ≈ 0.808"
      ],
      [
        "Reverse Conditional P(Revised | Pass)",
        "Count(Pass & Revised) / Count(Pass)",
        "Only Passing group",
        "42 / 50 = 0.840"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Sample Space Reduction",
      "definition": "Restricting valid outcomes strictly to rows satisfying the conditioning event right of `|`.",
      "relevance": "Changes the denominator directly."
    },
    {
      "term": "Joint Probability P(A∩B)",
      "definition": "Probability of events A and B occurring simultaneously out of the total N population.",
      "relevance": "Numerator of conditional probability."
    },
    {
      "term": "Marginal Probability P(B)",
      "definition": "Unconditional probability of event B computed from a contingency table's row or column totals.",
      "relevance": "Serves as denominator when dividing P(A∩B)."
    },
    {
      "term": "Chain Rule of Probability",
      "definition": "P(A∩B∩C) = P(A) · P(B|A) · P(C|A,B) generalizing the product rule to any number of features.",
      "relevance": "Motivates why Naive Bayes simplifies multi-feature conditioning."
    },
    {
      "term": "Prosecutor's Fallacy",
      "definition": "Confusing P(Evidence | Innocent) with P(Innocent | Evidence).",
      "relevance": "Classic conditional direction error in law, medicine, and ML debugging."
    },
    {
      "term": "Statistical Independence",
      "definition": "Condition where P(A|B) = P(A) and P(A∩B) = P(A)P(B).",
      "relevance": "Opposite of predictive feature correlation."
    }
  ],
  "studioMode": "conditional",
  "formulas": [
    {
      "name": "Conditional Definition",
      "equation": "P(A | B) = P(A ∩ B) / P(B) = count(A ∧ B) / count(B)",
      "notes": "Valid strictly when P(B) > 0."
    },
    {
      "name": "General Product Rule",
      "equation": "P(A ∩ B) = P(A | B) · P(B) = P(B | A) · P(A)",
      "notes": "Two symmetric ways to expand the same intersection."
    },
    {
      "name": "Chain Rule for d Features",
      "equation": "P(x_1, x_2, ..., x_d | C) = ∏_{i=1..d} P(x_i | x_1..x_{i-1}, C)",
      "notes": "Without independence, history terms explode exponentially."
    },
    {
      "name": "Lift / Predictive Strength",
      "equation": "Lift(A | B) = P(A | B) / P(A)",
      "notes": "Lift > 1 signals positive association useful for classifiers."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Coaching Batch",
      "title": "Attendance vs Distinction Contingency Matrix",
      "detail": "Sukanta Hui tabulates 100 student scores: marginal pass rate is 50%, yet conditioned on regular mock attendance it jumps to 80.8% (Lift 1.62×)."
    },
    {
      "location": "Naihati Railway Weather Alert",
      "title": "Cloud Cover vs Heavy Downpour P(Rain|Overcast)",
      "detail": "95% of rain happens under dark clouds, yet only ~35% of overcast monsoon mornings produce heavy storms—illustrating P(A|B) ≠ P(B|A)."
    },
    {
      "location": "Shyamnagar Retail E-Commerce",
      "title": "Cart Co-Occurrence Recommendations",
      "detail": "Compute P(Buy Laptop Bag | Added Laptop) directly from transaction joint tables without heavy neural networks."
    },
    {
      "location": "Ichapur Diagnostic Screening",
      "title": "Conditional Risk Stratification by Age Group",
      "detail": "Separate age brackets restrict denominators cleanly before reporting symptom likelihood tables."
    }
  ],
  "pitfalls": [
    "Flipping conditioning direction (assuming P(Cloud|Rain) = P(Rain|Cloud)).",
    "Using total dataset N in the denominator when computing conditional P(A|B) instead of count(B).",
    "Assuming conditional probabilities over different conditions sum to 1 (e.g. P(A|B) + P(A|¬B) does NOT need to equal 1!).",
    "Ignoring zero denominators when a filtering slice count(B) = 0 in small test tables."
  ],
  "bestPractices": [
    "Always draw the 2×2 or R×C contingency table with explicit Row and Column Marginals.",
    "Double-check that for a FIXED condition B, Σ_i P(A_i | B) = 1.000.",
    "Inspect feature lift P(C_k | x_i) / P(C_k) to spot which features actually separate classes.",
    "Guard code against ZeroDivisionError whenever filtering rare subgroups."
  ],
  "hintPrompt": "Why must P(Yes | Sunny) + P(No | Sunny) equal 1.0, whereas P(Sunny | Yes) + P(Sunny | No) usually does NOT equal 1.0?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "Among 80 Kolkata students, 40 passed (`P=0.50`). Out of 50 students who solved extra labs, 35 passed. What is P(Pass | Extra Labs)?",
      "options": [
        {
          "label": "A",
          "text": "35 / 50 = 0.70 (70%)"
        },
        {
          "label": "B",
          "text": "35 / 80 = 0.4375"
        },
        {
          "label": "C",
          "text": "35 / 40 = 0.875"
        },
        {
          "label": "D",
          "text": "50 / 80 = 0.625"
        }
      ],
      "correct": "A",
      "explanation": "Conditioned on Extra Labs restricts denominator strictly to the 50 extra-lab students."
    },
    {
      "id": 2,
      "scenario": "If P(Pass ∩ Laptop) = 0.36 and P(Laptop) = 0.60, check whether owning a laptop raises passing probability above marginal P(Pass)=0.60.",
      "options": [
        {
          "label": "A",
          "text": "No — P(Pass | Laptop) = 0.36/0.60 = 0.60, indicating independence"
        },
        {
          "label": "B",
          "text": "Yes — it raises probability to 0.96"
        },
        {
          "label": "C",
          "text": "It drops probability to 0.216"
        },
        {
          "label": "D",
          "text": "Insufficient data without total N"
        }
      ],
      "correct": "A",
      "explanation": "Since P(Pass|Laptop) == P(Pass) == 0.60, Pass and Laptop are statistically independent."
    }
  ],
  "labFileName": "conditional_probability_lab.py",
  "teacherNote": "Have Abhronila and Sachin fill in the 4 numbers on the whiteboard 2×2 matrix first—once they cover the rejected column with one hand, P(A|B) vs P(B|A) clicks permanently."
};

export default function Topic1() {
  return (
    <NbTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
