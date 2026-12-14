import React from "react";
import EntropyTopicShell from "../../entropy/EntropyTopicShell";
import labCode from "./topic2_files/information_content_lab.py?raw";
import noteText from "./topic2_files/topic2_note.txt?raw";
import questions from "./topic2_files/topic2_questions.js";

const TOPIC_DATA = {
  "topicIndex": 2,
  "title": "Information content",
  "badgeCategory": "Fundamental Atom • Self-Information & Surprise I(x)",
  "heroSummary": "Before averaging into Entropy, **Information Content** (or **Self-Information / Surprise `I(x)`**) measures the bits carried by ONE single outcome `x` (`I(x) = −log₂(P(x))`): common certain outcomes deliver near-zero bits, while astonishingly rare `1-in-128` shocks carry `7.0` full bits!",
  "kpis": [
    {
      "label": "Definition",
      "value": "I(x) = −log₂(p)",
      "sub": "Bits of individual surprise"
    },
    {
      "label": "Certain (`p = 1`)",
      "value": "I(1.0) = 0.0 bits",
      "sub": "Zero surprise when guaranteed"
    },
    {
      "label": "Rare (`p = 1/8`)",
      "value": "I(1/8) = 3.0 bits",
      "sub": "Doubles uncertainty -> +1 bit"
    },
    {
      "label": "Link to Entropy",
      "value": "H(X) = E[ I(x) ]",
      "sub": "Expected weighted surprise!"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Information Content (`Self-Information I(x)`)?",
      "body": "Also called **Surprisal**, `I(x) = −log₂(P(x)) = log₂(1 / P(x))` translates an individual event's probability `P(x)` cleanly into additive binary bits. High probability -> tiny surprise; tiny probability -> huge surprise!"
    },
    {
      "heading": "Why Must Information Content Use Logarithms (`−log₂`) Instead of Linear `1 / p`?",
      "body": "Because independent events MUST ADD bits cleanly! Rolling TWO independent `1/8`-chance outcomes (`combined chance 1/64`) should double bits from `3 + 3 = 6 bits`, NOT explode to `8 × 8 = 64`! Only logarithms satisfy `I(A and B) = I(A) + I(B)`!"
    },
    {
      "heading": "How Does Information Content Connect Directly Into Shannon's Entropy Formula?",
      "body": "Shannon Entropy `H(X)` is literally the **Expected Value (`Weighted Mean`) of Self-Information**: `H = Σ P(c) · I(c) = Σ P(c) · [−log₂ P(c)] = −Σ P(c) log₂ P(c)`! Mystery solved cleanly!"
    },
    {
      "heading": "When Is Self-Information Useful Outside Decision Trees?",
      "body": "Explains Cross-Entropy & Log-Loss penalties (`when true positive arrives despite your model predicting P=0.01, surprise penalty explodes to -log2(0.01) = 6.64 bits!!`), Huffman coding lengths, and rare-event anomaly scoring!"
    }
  ],
  "metaphors": [
    {
      "icon": "☀️",
      "title": "Headline News: 'Sun Rose Today' vs 'Snow in Kolkata!'",
      "text": "'Sun rose today in Barrackpore' (`p ≈ 1.00 -> I = 0 bits`) carries zero news value; 'July Snowstorm hit Kolkata!' (`p ≈ 1/1024 -> I = 10 bits`) stops every conversation with massive surprise!"
    },
    {
      "icon": "🎲",
      "title": "Adding Dice & Coin Bits Cleanly",
      "text": "One fair coin flip gives `log2(2) = 1 bit`; 3 fair flips give `1 + 1 + 1 = 3 bits` (`since p = 1/8 -> -log2(1/8) = 3`)—logarithms turn multiplied odds into clean summed bits!"
    },
    {
      "icon": "⚖️",
      "title": "From Single Surprise to Node Average (`Entropy`)",
      "text": "Think of `I(c)` as height of one surprise bar, and `Entropy H` as average surprise experienced across 100 random draws (`Σ p_c · I(c)`)."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Event Probability `P(x)`",
      "Inverse Odds `1 / P(x)`",
      "Information Content `I(x) = -log2(P)`",
      "Intuition"
    ],
    "rows": [
      [
        "`P = 1.000` (100% Certain)",
        "`1`",
        "`0.000 bits`",
        "Zero surprise—already guaranteed!"
      ],
      [
        "`P = 0.500` (1 in 2)",
        "`2`",
        "`1.000 bit`",
        "Exact fair coin flip outcome"
      ],
      [
        "`P = 0.250` (1 in 4)",
        "`4`",
        "`2.000 bits`",
        "Two consecutive heads (`1 + 1`)"
      ],
      [
        "`P = 0.125` (1 in 8)",
        "`8`",
        "`3.000 bits`",
        "Rare anomaly shock!"
      ],
      [
        "`P = 0.001` (1 in 1000)",
        "`1000`",
        "`9.966 bits`",
        "Nearly 10 binary digits of surprise!"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Self-Information / Surprisal `I(x)`",
      "definition": "`-log₂(P(x))` quantifying surprise of ONE specific event occurring.",
      "relevance": "Atom from which Entropy & Cross-Entropy derive directly!"
    },
    {
      "term": "Additivity Axiom",
      "definition": "`I(x ∩ y) = I(x) + I(y)` for statistically independent events `x, y`.",
      "relevance": "Uniquely forces the `log` functional form mathematically!"
    },
    {
      "term": "Expected Surprise `E[I(X)]`",
      "definition": "Weighted average of all event surprises `Σ P(x) · I(x)` -> identically Shannon Entropy!",
      "relevance": "Shows WHY Entropy carries a minus sign (`I = -log2 p >= 0`)."
    },
    {
      "term": "Zero-Limit `0 * log2(0) -> 0`",
      "definition": "Even as `I(p) -> +∞` for `p -> 0`, multiplying by `p` shrinks faster (`lim p log p = 0`), leaving impossible events zero impact on Entropy!",
      "relevance": "Explains why absent classes add 0 to Entropy cleanly!"
    }
  ],
  "studioMode": "entropyCurve",
  "formulas": [
    {
      "name": "Self-Information Formula",
      "equation": "I(x) = −log₂( P(x) ) = log₂( 1 / P(x) )  bits",
      "notes": "Strictly decreasing function of probability P(x)!"
    },
    {
      "name": "Independent Additivity Proof",
      "equation": "P(A ∧ B) = P(A)·P(B)  ⇒  I(A ∧ B) = −log₂(P(A)·P(B)) = I(A) + I(B)",
      "notes": "Multiplying probabilities turns into additive information bits."
    },
    {
      "name": "Deriving Shannon Entropy Directly!",
      "equation": "H(X) = E[ I(X) ] = Σ_c P(c) · I(c) = Σ_c P(c) · [ −log₂ P(c) ]",
      "notes": "Explains the minus sign intuitively: H averages non-negative surprise `-log2 p`!"
    },
    {
      "name": "Optimal Bit-Length Coding Bound",
      "equation": "Optimal Code Length(x) ≈ ceil( I(x) ) = ceil( −log₂ P(x) )",
      "notes": "Rare events get longer codes (`e.g. 10 bits`), common events get short `1-bit` codes!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Weather & Alerting",
      "title": "Why Extreme Alert Logs Trigger Massive Surprisal",
      "detail": "`Clear Sky in Jan` (`p=0.90 -> 0.15 bits`) needs almost no bandwidth; `Hailstorm Warning` (`p=1/128 -> 7.00 bits`) carries massive alert urgency."
    },
    {
      "location": "Barrackpore Python Class",
      "title": "Explaining `'Why Does Entropy Have a Minus Sign?'` in 10 Seconds",
      "detail": "Because `P(x) <= 1`, `log₂(P(x)) <= 0` (`negative!`); negating makes individual surprise `I(x) = -log2(P) >= 0` strictly positive before taking expected mean `H`!"
    },
    {
      "location": "Logistic Regression & Neural Nets",
      "title": "Why Predicting `p_hat = 0.001` on True Class Explodes Log-Loss!",
      "detail": "Cross-entropy loss penalizes confident mistakes directly with Self-Information `I = −log₂(0.001) = 9.97 bits` of penalty!"
    },
    {
      "location": "Data Compression Engine",
      "title": "Doubling Unlikely `p=1/1024 -> 10 bits` Event Cost",
      "detail": "Cutting probability cleanly in half ALWAYS adds exactly **`+1.000` bit** of self-information (`log2(2) = 1`)!"
    }
  ],
  "pitfalls": [
    "Thinking `Entropy` (`node average across ALL classes`) and `Information Content I(x)` (`surprise of ONE specific outcome`) are identical (`Entropy = expected average of I(x)!`).",
    "Forgetting `I(p = 1.0) = 0`, thinking 100% certain messages hold maximum information (`false—zero news!`).",
    "Forgetting the negative sign (`log2(0.25) = -2`), forgetting `-log2(0.25) = +2.000 bits`.",
    "Confusing `p * (-log2 p)` (`which shrinks toward 0 as p -> 0`) with standalone `I(p) = -log2 p` (`which blows up -> +∞ as rare anomaly p -> 0`!)."
  ],
  "bestPractices": [
    "Remember the `+1 bit per halving` shortcut: `1/2->1`, `1/4->2`, `1/8->3`, `1/16->4`, `1/32->5`!",
    "Explain Entropy cleanly by starting from `I(c) = -log2 P(c)` positive surprise, THEN weighting by `P(c)`!",
    "Keep units crystal clear (`log₂` = **bits**, `ln` = **nats**, `log₁₀` = **hartleys/bans**).",
    "Test rare values like `p = 0.01` in the Binary Entropy Curve readout box above (`Self-Information` card)!"
  ],
  "hintPrompt": "Set `p = 0.125` (or slide close to `0.12`) in the interactive simulator above! Watch `Self-Information I(p)` jump cleanly up to **`3.00 bits`** (`1/8 = 2^-3`), while weighted contribution `0.125 * 3 = 0.375` stays modest!",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "If a rare fraud transaction has probability `P = 1 / 32 = 0.03125`, how much exact **Information Content (`Self-Information`)** in bits does observing one carry?",
      "options": [
        {
          "label": "A",
          "text": "`5.000 bits` (`-log2(1/32) = log2(32) = 5`)"
        },
        {
          "label": "B",
          "text": "`32.00 bits`"
        },
        {
          "label": "C",
          "text": "`0.156 bits` (`1/32 * 5`)"
        },
        {
          "label": "D",
          "text": "`-5.000 bits`"
        }
      ],
      "correct": "A",
      "explanation": "`2^5 = 32` -> `5.0 bits` (`C` multiplied by `P`, which is its weighted piece inside Entropy rather than standalone `I(x)`!)."
    },
    {
      "id": 2,
      "scenario": "Why MUST Self-Information `I(p)` follow a **logarithmic** curve `log2(1/p)` instead of linear `1/p`?",
      "options": [
        {
          "label": "A",
          "text": "So independent combined probabilities `P(A)·P(B)` convert into **additive** bit sums `I(A) + I(B)` (`1/8 & 1/4 -> 3 + 2 = 5 bits`)!"
        },
        {
          "label": "B",
          "text": "To make `I(1.0)` equal `-1`"
        },
        {
          "label": "C",
          "text": "Because Python computes logs faster than division"
        },
        {
          "label": "D",
          "text": "To allow negative surprise values"
        }
      ],
      "correct": "A",
      "explanation": "Additive bit composition for independent events uniquely selects the logarithmic law."
    }
  ],
  "labFileName": "information_content_lab.py",
  "teacherNote": "Master Information content (Fundamental Atom • Self-Information & Surprise I(x)) step by step: always filter non-zero proportions cleanly before applying log2, verify population weights (N_v / N) in weighted entropy sums, double-check that removed Information Gain + remaining Child Entropy equals Parent Entropy, and execute the attached Python lab cleanly."
};

const Topic2 = () => (
  <EntropyTopicShell
    {...TOPIC_DATA}
    labCode={labCode}
    noteText={noteText}
    questions={questions}
  />
);

export default Topic2;
