import React from "react";
import ApplicationsTopicShell from "../../applications/ApplicationsTopicShell";
import labCode from "./topic9_files/spam_detection_lab.py?raw";
import noteText from "./topic9_files/topic9_note.txt?raw";
import { questions } from "./topic9_files/topic9_questions.js";

const TOPIC_DATA = {
  "topicIndex": 9,
  "title": "Spam detection",
  "badgeCategory": "NLP & Security • Bag-of-Words / TF-IDF, Multinomial NB, Precision Focus & Drift",
  "heroSummary": "Spam Detection converts raw unstructured email/SMS text into sparse **TF-IDF n-gram vectors** inside CV-isolated Pipelines—favoring **extreme Precision (`protecting legit job offers/OTPs from spam folders!`)**, fast inference, and defending against **adversarial obfuscation (`fr33 pr1z3`)**.",
  "kpis": [
    {
      "label": "Top Priority",
      "value": "Precision (Low FP)",
      "sub": "Never block bank OTPs!"
    },
    {
      "label": "Leak Guard",
      "value": "IDF Fit on Train",
      "sub": "Wrap Tfidf in Pipeline!"
    },
    {
      "label": "Best Baselines",
      "value": "NB vs Logistic TF-IDF",
      "sub": "<1ms dot-product scoring!"
    },
    {
      "label": "Adversarial",
      "value": "Char N-Grams + Rules",
      "sub": "Catch obfuscated spam"
    }
  ],
  "whatWhyHowWhen": [
    {
      "tag": "WHAT",
      "heading": "What Pipeline Steps Turn Raw Text Into Classifiable Spam Signals?",
      "body": "Text flows through Normalization -> Tokenization (`word + character n-grams`) -> Term Frequency-Inverse Document Frequency (`TF-IDF`) weighting inside an atomic Pipeline feeding **Multinomial Naive Bayes** or **L2 Logistic Regression**.",
      "bulletPoints": [
        "Word n-grams (`1,2`) catch phrases like `'urgent claim prize'`",
        "Char n-grams (`3,5`) survive spelling tricks like `'c@sh fr33'`",
        "Header/Sender signals (`SPF/DKIM fail, URL domain age`) reinforce text cleanly"
      ]
    },
    {
      "tag": "WHY",
      "heading": "Why Precision Matters Far More Than Recall & Why Global IDF Leaks",
      "body": "Missing 1 spam ad (`FN`) triggers minor irritation; sending a genuine bank OTP, tax notice, or interview call (`FP`) silently to Spam inflicts severe customer rage (`C_FP >> C_FN -> F_0.5 / high threshold tau*`)!",
      "bulletPoints": [
        "Fitting `TfidfVectorizer().fit_transform(X_all)` before CV leaks vocabulary & IDF weights!",
        "Laplace smoothing (`alpha > 0`) stops zero-probability crashes on rare unseen tokens",
        "Naive `Accuracy` misleads if legitimate mail dominates 92% of inbox"
      ]
    },
    {
      "tag": "HOW",
      "heading": "How Multinomial NB vs TF-IDF Logistic Regression Compare in Production",
      "body": "Multinomial Naive Bayes trains in milliseconds via token log-odds; TF-IDF + L2 Logistic Regression frequently achieves cleaner Precision-Recall calibration at high precision thresholds (`F_0.5`), both scoring in `<0.5ms`!"
    },
    {
      "tag": "WHEN",
      "heading": "When Adversarial Concept Drift Demands Continuous Vocabulary Refresh",
      "body": "Spammers rewrite templates daily (`zero-width characters, image-only links, brand impersonation`). Static 2022 vocabularies rot swiftly—requiring rolling quarantine/feedback retrains & sender reputation."
    }
  ],
  "metaphors": [
    {
      "title": "Airport VIP Security Guard Never Turning Back Valid Ticket Holders",
      "text": "Quarantining a legitimate password-reset email (`False Positive`) hurts 10x worse than letting one promotional coupon slip (`False Negative`)—so raise cutoff tau* toward Precision >= 98% (`F_0.5`)!"
    },
    {
      "title": "Vocabulary Freeze Inside Pipeline",
      "text": "Fitting TF-IDF on the whole corpus before splitting lets the model peek at test-set scam buzzwords ahead of exam day."
    }
  ],
  "comparisonTable": {
    "title": "Spam Classifier Families & Operational Trade-Offs",
    "headers": [
      "Model Family",
      "Probability Calibration",
      "Inference Speed",
      "Strength"
    ],
    "rows": [
      [
        "Multinomial Naive Bayes (`alpha=1.0`)",
        "Moderate (extreme push near 0/1)",
        "Ultra-fast (`O(nnz tokens)`) ",
        "Blazing text baseline & rare-word robustness"
      ],
      [
        "TF-IDF + L2 Logistic Regression",
        "Well Calibrated (low Log-Loss)",
        "Sub-millisecond dot product",
        "Handles correlated n-grams cleanly at high Precision"
      ],
      [
        "Char N-Gram + URL Metadata GBDT",
        "Requires calibration",
        "Fast (`< 5ms` sparse)",
        "Catches obfuscated phishing (`paypa1.com`)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "TF-IDF",
      "definition": "Scales term frequency upward by rarity (`log(N/df)`) down-weighting ubiquitous filler words.",
      "relevance": "Highlights discriminative spam tokens cleanly."
    },
    {
      "term": "Laplace Smoothing (`alpha`)",
      "definition": "Adds pseudocount `alpha` per vocabulary word so unseen tokens never zero-out likelihood products.",
      "relevance": "Essential in Multinomial Naive Bayes."
    },
    {
      "term": "F_0.5 Score",
      "definition": "Harmonic metric with `beta=0.5` weighting Precision 4x stronger than Recall.",
      "relevance": "Matches inbox intolerance for False Positives."
    },
    {
      "term": "Adversarial Obfuscation",
      "definition": "Deliberate leetspeak, homoglyphs (`paypa1`), or invisible Unicode inserted to bypass word blacklists.",
      "relevance": "Combated using char n-grams + normalization."
    }
  ],
  "studioMode": "cases",
  "formulas": [
    {
      "name": "Multinomial NB Log-Odds with Laplace Smoothing",
      "equation": "log P(w_j | Spam) = log( (count(w_j, Spam) + alpha) / (Total_Spam_Tokens + alpha*|V|) )",
      "note": "Prevents zero-multiplication wipeout whenever a test email brings an unknown token!"
    },
    {
      "name": "Precision-Weighted F_0.5",
      "equation": "F_0.5 = (1.25 * P * R) / (0.25 * P + R)",
      "note": "Enforces `C_FP >> C_FN` preference (`missing 1 promo < quarantining 1 job offer`)."
    }
  ],
  "caseStudies": [
    {
      "domain": "University Mail & LMS Notification Filter",
      "title": "F_0.5 Cutoff Stopped Scholarship Announcements Landing in Junk",
      "detail": "Default 0.50 Naive Bayes flagged urgent grant emails using word `'award / urgent'`; raising threshold via calibrated Logistic TF-IDF fixed false alarms.",
      "outcome": "False Positive rate on official university emails dropped from 2.4% down to 0.08%."
    },
    {
      "domain": "UPI SMS Phishing Guard",
      "title": "Character N-Grams Caught `kyc-upda7e` Variations Automatically",
      "detail": "Pure word tokenizer treated every daily random typo as unseen noise; adding 3-to-5 character n-grams inside Pipeline kept recall steady.",
      "outcome": "Caught 93% phishing SMS waves without needing daily manual word lists."
    }
  ],
  "pitfalls": [
    "Calling `vectorizer.fit_transform(all_texts)` outside `Pipeline` prior to train/test split.",
    "Evaluating `alpha=0` Naive Bayes (`breaks instantly on first novel OOV word!`).",
    "Allowing high-recall default 0.50 cutoff to swallow vital bank OTPs (`low Precision`)."
  ],
  "bestPractices": [
    "Always place `TfidfVectorizer` inside the CV `Pipeline`.",
    "Inspect Confusion Matrix FP/FN errors on calibrated cutoffs using `F_0.5` or `Precision >= 99%` tier (`spam folder vs warning banner`).",
    "Use Group/Thread or Temporal splits so ongoing email threads don't split across train & test."
  ],
  "hintPrompt": "Notice in Topic 9's pure-NumPy Multinomial NB lab how Laplace smoothing (`alpha=1.0`) keeps unseen test words stable while thresholding raises Spam Precision to 100%!",
  "diagnosticQuestions": [
    {
      "id": "t9_d1",
      "scenario": "Why MUST `TfidfVectorizer()` reside inside the sklearn `Pipeline` rather than calling `.fit_transform(X_all)` beforehand?",
      "options": [
        {
          "label": "A",
          "text": "Pre-fitting leaks test document vocabulary & IDF frequencies directly into training validation"
        },
        {
          "label": "B",
          "text": "Pipeline automatically translates English into Python bytes"
        },
        {
          "label": "C",
          "text": "Because TF-IDF only works on sorted integers"
        },
        {
          "label": "D",
          "text": "Because Laplace smoothing fails outside Pipelines"
        }
      ],
      "correct": "A",
      "explanation": "IDF weights depend on corpus document frequencies—fitting globally leaks test corpus word distributions."
    },
    {
      "id": "t9_d2",
      "scenario": "Quarantining a legitimate medical report (`FP`) costs 10x more than letting one spam newsletter hit inbox (`FN`). What decision adjustment fixes this cleanly?",
      "options": [
        {
          "label": "A",
          "text": "Raise decision threshold `tau*` toward high Precision (`~0.90+`) & optimize `F_0.5`"
        },
        {
          "label": "B",
          "text": "Lower threshold to `tau=0.05` (`F2`)"
        },
        {
          "label": "C",
          "text": "Set `alpha=0` Laplace smoothing"
        },
        {
          "label": "D",
          "text": "Drop all word unigrams"
        }
      ],
      "correct": "A",
      "explanation": "High FP penalty (`C_FP = 10*C_FN`) yields `tau* = 10/(10+1) = 0.91`, prioritizing precision (`F_0.5`)."
    }
  ],
  "labFileName": "spam_detection_lab.py",
  "teacherNote": "In Spam filtering, blocking one real OTP or interview email ruins user trust permanently (`optimize F_0.5 & high-precision thresholds`), always wrap TF-IDF inside your Pipeline, and include character n-grams against text obfuscation!"
};

export default function Topic9() {
  return (
    <ApplicationsTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
