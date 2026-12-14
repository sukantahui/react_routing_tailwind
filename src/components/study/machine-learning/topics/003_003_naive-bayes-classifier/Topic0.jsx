import React from "react";
import NbTopicShell from "../../nb/NbTopicShell";
import labCode from "./topic0_files/bayes_theorem_lab.py?raw";
import noteText from "./topic0_files/topic0_note.txt?raw";
import questions from "./topic0_files/topic0_questions.js";

const TOPIC_DATA = {
  "topicIndex": 0,
  "title": "Bayes theorem",
  "badgeCategory": "Foundations • Inverse Probability & Belief Updating",
  "heroSummary": "Bayes' Theorem is the probabilistic backbone of Naive Bayes classification: it reverses conditional direction from 'how likely is this symptom/word given class C?' to 'what is the probability of class C given the observed evidence E?'.",
  "kpis": [
    {
      "label": "Core Equation",
      "value": "P(H|E) = P(E|H)P(H)/P(E)",
      "sub": "Thomas Bayes (1763)"
    },
    {
      "label": "Belief Update",
      "value": "Prior → Posterior",
      "sub": "Data updates base expectation"
    },
    {
      "label": "Classification Role",
      "value": "Generative Inversion",
      "sub": "Flips P(X|Y) into P(Y|X)"
    },
    {
      "label": "Key Trap Avoided",
      "value": "Base-Rate Fallacy",
      "sub": "Never ignore rare priors"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Bayes' Theorem?",
      "body": "Bayes' Theorem expresses the conditional probability of hypothesis H given evidence E using four quantities: Prior P(H), Likelihood P(E|H), Complement Prior P(¬H), and False-Alarm Rate P(E|¬H) combined inside Marginal Evidence P(E)."
    },
    {
      "heading": "Why Do Classifiers Need Bayes' Theorem?",
      "body": "Measuring P(word='lottery' | Spam) directly from archived spam emails is effortless, whereas P(Spam | unseen email) is what a mailbox filter actually needs. Bayes' theorem bridges that gap rigorously without guesswork."
    },
    {
      "heading": "How Does Bayesian Updating Work?",
      "body": "Start with initial domain belief P(H). Multiply by the likelihood P(E|H) measuring how well hypothesis H explains observed data E. Finally normalize across all competing hypotheses so posteriors sum cleanly to 1.000."
    },
    {
      "heading": "When Is Exact Bayes Applied?",
      "body": "Apply exact Bayes on single-evidence medical screening, fraud alert verification, forensic odds updating, and as the core rule driving every Naive Bayes classifier across multi-feature datasets."
    }
  ],
  "metaphors": [
    {
      "icon": "🩺",
      "title": "Hospital Rapid Test in Barrackpore",
      "text": "A positive rapid test alone doesn't mean 95% probability of illness if the infection itself is rare (1%). Bayes balances test accuracy against population base rate."
    },
    {
      "icon": "🔍",
      "title": "Detective Shifting Suspect Odds",
      "text": "Before seeing fingerprints, every suspect starts with a prior likelihood. Matching shoe size doubles one suspect's score relative to innocent suspects."
    },
    {
      "icon": "⚖️",
      "title": "Competing Scales of Evidence",
      "text": "Posterior equals how much total area belongs to H∩E divided by ALL ways evidence E could have occurred (true hits + false alarms)."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Term",
      "Mathematical Symbol",
      "Meaning in Practice",
      "Range"
    ],
    "rows": [
      [
        "Prior",
        "P(H)",
        "Initial belief before observing new evidence E",
        "[0, 1]"
      ],
      [
        "Likelihood",
        "P(E | H)",
        "Probability of seeing E assuming hypothesis H is true",
        "[0, 1]"
      ],
      [
        "Marginal Evidence",
        "P(E)",
        "Total probability of E across all classes: Σ P(E|C_k)P(C_k)",
        "(0, 1]"
      ],
      [
        "Posterior",
        "P(H | E)",
        "Updated probability of H after observing E",
        "[0, 1]"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Prior Probability P(H)",
      "definition": "Baseline prevalence or initial belief before observing any feature values.",
      "relevance": "Anchors classification when evidence is noisy or scarce."
    },
    {
      "term": "Likelihood P(E|H)",
      "definition": "Conditional probability of observing evidence E under hypothesis H (not a probability distribution over H).",
      "relevance": "Quantifies how diagnostic a feature or test result is."
    },
    {
      "term": "Evidence / Normalizer P(E)",
      "definition": "Total probability of observing E across every possible mutually exclusive hypothesis.",
      "relevance": "Guarantees posteriors across classes sum strictly to 1."
    },
    {
      "term": "Posterior P(H|E)",
      "definition": "Final calibrated probability of hypothesis H conditioned on observed data E.",
      "relevance": "Directly drives classification decisions and threshold tuning."
    },
    {
      "term": "Law of Total Probability",
      "definition": "Decomposition P(E) = P(E|H)P(H) + P(E|¬H)P(¬H).",
      "relevance": "Computes exact denominator of Bayes' Theorem."
    },
    {
      "term": "Base-Rate Fallacy",
      "definition": "Mistaking high sensitivity P(+|Disease) for high posterior P(Disease|+) while ignoring rare prevalence P(Disease).",
      "relevance": "Explains why rare-event classifiers trigger many false alarms."
    }
  ],
  "studioMode": "bayes",
  "formulas": [
    {
      "name": "Bayes' Theorem (Two-Class Form)",
      "equation": "P(H | E) = [ P(E | H) · P(H) ] / [ P(E | H)P(H) + P(E | ¬H)P(¬H) ]",
      "notes": "Denominator applies the Law of Total Probability so true hits divide by true hits plus false alarms."
    },
    {
      "name": "Multi-Class Bayes Rule (K Classes)",
      "equation": "P(C_k | x) = P(x | C_k) P(C_k) / Σ_{j=1..K} P(x | C_j) P(C_j)",
      "notes": "During argmax class selection, the shared denominator P(x) cancels across all classes C_k."
    },
    {
      "name": "Bayes Odds Form (Posterior Odds = Prior Odds × LR)",
      "equation": "P(H|E)/P(¬H|E) = [ P(H)/P(¬H) ] × [ P(E|H)/P(E|¬H) ]",
      "notes": "Shows cleanly how each piece of evidence multiplies odds by the Likelihood Ratio LR."
    },
    {
      "name": "MAP Decision Rule",
      "equation": "ŷ = argmax_k  P(x | C_k) · P(C_k)",
      "notes": "Maximum A Posteriori rule chooses the class maximizing numerator alone when exact probabilities aren't required."
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Diagnostic Centre",
      "title": "Dengue NS1 Screening Base-Rate Correction",
      "detail": "In off-season winter (1% prevalence), a 95% sensitive / 5% false-positive kit yields only P(Dengue|+) ≈ 16.1% rather than 95%. Sukanta Hui demonstrates how repeating confirmatory tests raises posterior above 78%."
    },
    {
      "location": "Kolkata FinTech UPI Desk",
      "title": "Midnight Transaction Fraud Alerting",
      "detail": "When 0.2% of UPI payments are fraudulent, an anomalous ₹45,000 late-night swipe triggers Bayesian odds updating before blocking Abhronila's card."
    },
    {
      "location": "Chandan Pukur Library Portal",
      "title": "Automated Tag Suggestion for Study Notes",
      "detail": "Using prior subject ratios alongside keyword likelihoods lets small student portals classify PDFs between Python, SQL, and ML instantly."
    },
    {
      "location": "Jadavpur University Exam Cell",
      "title": "Optical Mark Sheet Anomaly Flagging",
      "detail": "Prior failure rate combined with ink smudge likelihood predicts scanner misreads vs genuine blank responses."
    }
  ],
  "pitfalls": [
    "Equating P(A|B) with P(B|A) — sensitivity (95% positive given sick) is NOT probability of sickness given positive!",
    "Forgetting the denominator P(E) and reporting unnormalized numerators above 1.0 as calibrated probabilities.",
    "Dropping rare class priors by forcing 50/50 assumptions on 1%-prevalence fraud or cancer screens.",
    "Dividing by P(E) = 0 when impossible or mutually inconsistent conditions yield zero support."
  ],
  "bestPractices": [
    "Always write out the four-number contingency budget (TP, FN, FP, TN on 1,000 cases) before computing P(H|E).",
    "Verify Σ_k P(C_k | E) = 1.000 after normalizing any multi-class posterior output.",
    "Keep competing priors realistic to deployment traffic rather than artificially balanced lab datasets.",
    "Switch from raw products to log-odds addition whenever chaining multiple evidence tests sequentially."
  ],
  "hintPrompt": "Why does a test that is 99% accurate on both sick and healthy patients still produce mostly false alarms when screening a 1-in-10,000 rare condition?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "In Ichapur, 2% of emails are phishing (P(H)=0.02). A detector flags 90% of phishing emails (P(E|H)=0.90) and 5% of legitimate emails (P(E|¬H)=0.05). What is P(Phishing | Flagged)?",
      "options": [
        {
          "label": "A",
          "text": "About 26.9% (0.018 / (0.018 + 0.049))"
        },
        {
          "label": "B",
          "text": "90.0% because sensitivity is 0.90"
        },
        {
          "label": "C",
          "text": "95.0% because false alarm rate is 5%"
        },
        {
          "label": "D",
          "text": "2.0% regardless of the flag"
        }
      ],
      "correct": "A",
      "explanation": "TP = 0.02 × 0.90 = 0.018; FP = 0.98 × 0.05 = 0.049; Posterior = 0.018 / 0.067 ≈ 26.87%."
    },
    {
      "id": 2,
      "scenario": "When finding only the winning predicted class ŷ = argmax_k P(C_k | x), can we omit dividing by marginal probability P(x)?",
      "options": [
        {
          "label": "A",
          "text": "Yes, P(x) is identical and positive across every candidate class C_k"
        },
        {
          "label": "B",
          "text": "No, P(x) depends on which class C_k is tested"
        },
        {
          "label": "C",
          "text": "Only when P(x) > 1"
        },
        {
          "label": "D",
          "text": "No, argmax changes direction after division"
        }
      ],
      "correct": "A",
      "explanation": "Dividing positive numbers by the same positive scalar P(x) never alters their relative ranking."
    }
  ],
  "labFileName": "bayes_theorem_lab.py",
  "teacherNote": "Remind students in Barrackpore that reversing P(E|H) into P(H|E) is NOT symmetry—always sketch the 1,000-person frequency box before substituting formulas!"
};

export default function Topic0() {
  return (
    <NbTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
