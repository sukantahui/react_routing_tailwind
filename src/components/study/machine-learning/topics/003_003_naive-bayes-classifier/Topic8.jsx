import React from "react";
import NbTopicShell from "../../nb/NbTopicShell";
import labCode from "./topic8_files/spam_classification_example_lab.py?raw";
import noteText from "./topic8_files/topic8_note.txt?raw";
import questions from "./topic8_files/topic8_questions.js";

const TOPIC_DATA = {
  "topicIndex": 8,
  "title": "Spam classification example",
  "badgeCategory": "Industry Classic • Paul Graham Bayesian Filtering & Cost Asymmetry",
  "heroSummary": "Email Spam Filtering is the historic killer application that made Bayesian classification famous: combining prior inbox spam rates, trigger word log-odds ('free', 'prize', 'urgent'), Laplace smoothing against disguised words, and cost-sensitive decision thresholds so legitimate mail (Ham) rarely lands in Junk.",
  "kpis": [
    {
      "label": "Classes",
      "value": "Spam vs Ham",
      "sub": "Asymmetric error cost"
    },
    {
      "label": "Cost Trade-Off",
      "value": "Minimize False Positives",
      "sub": "Never block real bills/jobs"
    },
    {
      "label": "Threshold τ",
      "value": "0.80 – 0.95 Cut-Off",
      "sub": "Strict Ham protection"
    },
    {
      "label": "Adversarial Issue",
      "value": "Bayes Poisoning",
      "sub": "Spammers inject Ham words"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Makes Spam Filtering Different From Ordinary Classification?",
      "body": "Mistakenly letting 1 promotional spam email into Inbox is a mild annoyance (False Negative), whereas deleting an urgent job offer or college exam notice as Spam (False Positive!) can cause serious damage. Therefore spam filters optimize high Precision on Spam!"
    },
    {
      "heading": "Why Did Rule-Based Blacklists Fail Before Bayesian Filters?",
      "body": "Static `if 'Viagra' in email` rules broke immediately when spammers wrote `V1agra` or shifted campaigns weekly. Bayesian filters adapt automatically via online token retraining (`partial_fit`), weighing dozens of weak Spam AND Ham clues together."
    },
    {
      "heading": "How Does Asymmetric Threshold Tuning Work in Spam Engines?",
      "body": "Instead of predicting Spam whenever `P(Spam | Email) >= 0.50`, administrators tune probability cutoff τ (e.g. `τ = 0.85` to Junk folder, `0.50–0.85` marked Promotions) using Precision-Recall curves."
    },
    {
      "heading": "When Do Spammers Try 'Bayesian Poisoning' & How Do We Defend?",
      "body": "Adversaries append random dictionary paragraphs ('lecture', 'university', 'weather') in invisible white text to pull Ham posterior upward. Defenses pair MultinomialNB with header/sender reputation features, HTML stripping, and character n-grams."
    }
  ],
  "metaphors": [
    {
      "icon": "🛡️",
      "title": "Airport Security vsVIP Gate",
      "text": "Blocking a real offer letter (False Positive) hurts 10× worse than letting one extra discount flyer slip past (False Negative)—so set Spam threshold strictly!"
    },
    {
      "icon": "🎭",
      "title": "Disguised Typo Attack ('FR33 PR1ZE')",
      "text": "Word-only bag-of-words drops disguised tokens into unseen OOV land; adding character trigrams catches `'pr1ze'` and `'fr33'` right alongside standard words."
    },
    {
      "icon": "📊",
      "title": "Log-Odds Tug-of-War",
      "text": "Words like `'lottery'` (+2.5 Spam) pull the scale toward Spam while `'barrackpore'` (-2.1 Ham) and `'notes'` (-1.9 Ham) pull straight back toward Ham."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Decision Cutoff τ for P(Spam|Email)",
      "Effect on Spam Precision",
      "Effect on Spam Recall",
      "Real Inbox Risk Profile"
    ],
    "rows": [
      [
        "τ = 0.50 (Default)",
        "Moderate Precision",
        "High Recall",
        "Borderline receipts/newsletters occasionally flagged"
      ],
      [
        "τ = 0.85 (Recommended)",
        "Very High Precision (99%+)",
        "Slightly lower Recall",
        "Genuine job/exam emails stay protected in Inbox"
      ],
      [
        "τ = 0.99 (Ultra-Strict)",
        "Near 100% Precision",
        "Many clever spams slip",
        "User cleans inbox manually too often"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Ham",
      "definition": "Legitimate wanted email (contrasted with unsolicited Spam).",
      "relevance": "Standard anti-spam literature terminology since 1998."
    },
    {
      "term": "False Positive (Ham -> Spam)",
      "definition": "Blocking a valid email as junk—the single worst anti-spam mistake.",
      "relevance": "Minimized by raising cutoff threshold τ > 0.50."
    },
    {
      "term": "Paul Graham's Heuristic",
      "definition": "Selecting top 15 most extreme token probabilities per email in early Bayesian spam filters ('A Plan for Spam', 2002).",
      "relevance": "Popularized Bayesian filtering worldwide."
    },
    {
      "term": "Bayesian Poisoning",
      "definition": "Appending harmless vocabulary lists inside spam payloads to raise P(Ham|Email).",
      "relevance": "Requires HTML visibility parsing and metadata features alongside BoW."
    },
    {
      "term": "Log-Odds Weight Ratio",
      "definition": "`ln P(w|Spam) − ln P(w|Ham)` ranking each token's pull.",
      "relevance": "Transparent explainability when users ask why a message got filtered."
    }
  ],
  "studioMode": "textspam",
  "formulas": [
    {
      "name": "Asymmetric Cost Cutoff Rule",
      "equation": "Predict Spam  iff  P(Spam | d)  ≥  Cost(FP) / [ Cost(FP) + Cost(FN) ]",
      "notes": "If blocking a valid email (FP) is 9× worse than missing 1 spam (FN), optimal cutoff shifts to 9/(9+1) = 0.90!"
    },
    {
      "name": "Spam Posterior Log-Odds",
      "equation": "LogOdds(Spam | d) = ln[P(Spam)/P(Ham)] + Σ_{w∈d} count(w,d) · ln[ P(w|Spam)/P(w|Ham) ]",
      "notes": "Positive sum favors Spam; negative sum favors Ham."
    },
    {
      "name": "Posterior Recovery From Log-Odds",
      "equation": "P(Spam | d) = 1 / ( 1 + exp(−LogOdds(Spam | d)) )",
      "notes": "Exact Sigmoid conversion for UI confidence badges."
    },
    {
      "name": "Precision Focus Metric",
      "equation": "Precision_Spam = TP / (TP + FP) ,   F_{0.5} = (1.25 · P · R) / (0.25·P + R)",
      "notes": "F_0.5 weights Precision twice as heavily as Recall!"
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata Corporate Mail Server",
      "title": "Lowering False Positives Using `τ = 0.88`",
      "detail": "Invoices and GST PDFs mentioning 'free consultation' were hitting Spam at τ=0.50. Raising cutoff to 0.88 + adding `'invoice'` Ham counts cut False Positives by 92%."
    },
    {
      "location": "Barrackpore Student Placement Cell",
      "title": "Catching Fake Job Offer Scams",
      "detail": "Combining unigram counts with bigram cues (`'processing_fee'`, `'instant_registration'`) flagged phishing scams cleanly while keeping real TCS/Infosys interview mails safe."
    },
    {
      "location": "Shyamnagar Local ISP Gateway",
      "title": "Defeating White-Font Dictionary Poisoning",
      "detail": "Stripping hidden zero-font/white CSS spans before tokenization neutralized adversarial Bayesian poisoning."
    },
    {
      "location": "Naihati Courier SMS Filter",
      "title": "Short Phishing Link Screening With BernoulliNB",
      "detail": "SMS tracking updates vs fake KYC alerts compared binary presence of `['kyc', 'suspended', 'parcel', 'otp']` cleanly."
    }
  ],
  "pitfalls": [
    "Using accuracy alone or threshold `0.50` blindly when one missed invoice costs far more than ten spam ads.",
    "Treating `'free'` alone as instant spam without letting strong Ham context words (`'lecture'`, `'syllabus'`, `'receipt'`) balance it out!",
    "Letting hidden white-text HTML words stay inside input text, poisoning Ham score.",
    "Forgetting to keep training spam vocabulary updated (`partial_fit`) as phishing scams evolve every quarter."
  ],
  "bestPractices": [
    "Tune decision cutoff τ via Precision-Recall curve (`precision_recall_curve`) maximizing `F0.5` or targeting >=99% Spam Precision.",
    "Route borderline range `0.50 ≤ P(Spam) < 0.85` into a separate 'Promotions / Review' tab rather than hard-deleting.",
    "Combine header/domain features (`has_spf_fail`, `sender_known`) cleanly alongside text Bag-of-Words.",
    "Add user 'Report Spam' / 'Not Spam' clicks back into `.partial_fit()` weekly updates."
  ],
  "hintPrompt": "Why did Paul Graham note in 2002 that Naive Bayes handles words like `'free'` inside `'free python lecture notes'` far better than simple keyword blacklists?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "If falsely sending a genuine client contract to Spam (False Positive) costs ₹5,000 while letting 1 spam slip to Inbox (False Negative) costs ₹50, what optimal probability threshold τ triggers Spam flagging?",
      "options": [
        {
          "label": "A",
          "text": "τ = 5000 / (5000 + 50) ≈ 0.99 (Ultra-high confidence needed before junking)"
        },
        {
          "label": "B",
          "text": "τ = 0.50 regardless of business cost"
        },
        {
          "label": "C",
          "text": "τ = 0.01 to block everything remotely suspicious"
        },
        {
          "label": "D",
          "text": "τ = 0.10"
        }
      ],
      "correct": "A",
      "explanation": "Cost-optimal Bayesian decision theory sets threshold = Cost(FP) / (Cost(FP) + Cost(FN)) = 5000/5050 ≈ 0.990!"
    },
    {
      "id": 2,
      "scenario": "What is 'Bayesian Poisoning' in email security?",
      "options": [
        {
          "label": "A",
          "text": "Spammers hiding large blocks of benign Ham words inside spam HTML to bias log-odds back toward Ham"
        },
        {
          "label": "B",
          "text": "Dividing likelihoods by Laplace α=1"
        },
        {
          "label": "C",
          "text": "Removing stop words from headers"
        },
        {
          "label": "D",
          "text": "Using Logistic Regression instead of NB"
        }
      ],
      "correct": "A",
      "explanation": "Injecting legitimate words drags Σ log P(w|Ham) higher unless filtered."
    }
  ],
  "labFileName": "spam_classification_example_lab.py",
  "teacherNote": "Ask Swadeep: if an email says `'Win a free lottery ticket'`, it's Spam; if it says `'Free Python revision notes in Barrackpore tomorrow'`, only Naive Bayes' competing Ham words save it cleanly!"
};

export default function Topic8() {
  return (
    <NbTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
