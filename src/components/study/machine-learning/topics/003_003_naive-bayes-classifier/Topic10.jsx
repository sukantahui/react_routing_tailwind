import React from "react";
import NbTopicShell from "../../nb/NbTopicShell";
import labCode from "./topic10_files/worked_example_2_email_spam_classification_lab.py?raw";
import noteText from "./topic10_files/topic10_note.txt?raw";
import questions from "./topic10_files/topic10_questions.js";

const TOPIC_DATA = {
  "topicIndex": 10,
  "title": "Worked Example 2: Email spam classification",
  "badgeCategory": "Worked Derivation • Multinomial Bag-of-Words Email Spam Calculation",
  "heroSummary": "Execute a complete hand-solvable Email Spam Naive Bayes derivation from raw corpus sentences to final normalized posteriors: counting documents for priors, counting total word tokens per class, applying Laplace smoothing (α = 1, |V| = vocabulary size), handling repeated keywords, and dropping unknown OOV tokens.",
  "kpis": [
    {
      "label": "Training Corpus",
      "value": "5 Emails (2 Spam, 3 Ham)",
      "sub": "Exact hand-traceable dataset"
    },
    {
      "label": "Class Priors",
      "value": "2/5 (0.40) vs 3/5 (0.60)",
      "sub": "Document count ratios"
    },
    {
      "label": "Token Totals",
      "value": "N_s = 7, N_h = 9, V = 8",
      "sub": "Laplace denom: 15 vs 17"
    },
    {
      "label": "Test Query",
      "value": "'win free ticket' -> Spam!",
      "sub": "Zero-word 'ticket' handled"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is the Exact Worked Email Corpus?",
      "body": "5 Emails (Vocab V=8 unique words): Spam(2 docs): 'win free prize' (3w), 'free claim prize urgent' (4w) => N_spam = 7 words! Ham(3 docs): 'meeting notes barrackpore' (3w), 'urgent notes meeting' (3w), 'claim notes barrackpore' (3w) => N_ham = 9 words!"
    },
    {
      "heading": "Why Does This Example Teach Multinomial Spam Perfectly?",
      "body": "Notice `'urgent'` and `'claim'` appear inside BOTH Spam AND Ham, `'free'` appears twice ONLY in Spam (so `count('free', Ham)=0`), and a test email `'win free ticket'` contains OOV word `'ticket'` AND unseen-in-Ham word `'free'`!"
    },
    {
      "heading": "How Do We Score `'win free ticket'` Step by Step?",
      "body": "1) Priors: P(Spam)=2/5=0.4, P(Ham)=3/5=0.6. 2) Laplace denominators (α=1, V=8): Spam denom = 7+8 = 15; Ham denom = 9+8 = 17. 3) Skip OOV `'ticket'` cleanly. 4) Spam: `0.4 × (1+1)/15 × (2+1)/15 = 0.01067`. Ham: `0.6 × (0+1)/17 × (0+1)/17 = 0.00208`. 5) Normalize: Spam = 83.7%, Ham = 16.3%!"
    },
    {
      "heading": "When Do Repeated Words Like `'free free'` Shift Confidence?",
      "body": "Under Multinomial Bag-of-Words, seeing `'free'` twice squares `P('free'|C)`: `(3/15)^2` vs `(1/17)^2`, boosting `P(Spam)` cleanly from 83.7% up to 96.3%!"
    }
  ],
  "metaphors": [
    {
      "icon": "📨",
      "title": "Document Priors vs Word Denominators",
      "text": "Think of TWO distinct buckets: Count ENVELOPES to get Priors (`2 Spam / 5 Total`), then dump all words out of those envelopes and count WORDS (`7 Spam words`, `9 Ham words`) for word likelihoods!"
    },
    {
      "icon": "🎫",
      "title": "Unknown Word `'ticket'` Gets Skipped Fairly",
      "text": "Because `'ticket'` never appeared anywhere in training, we don't invent wild odds—we skip it (or equivalently multiply both classes by identical constant)!"
    },
    {
      "icon": "🔁",
      "title": "Word Repetition Power Exponent",
      "text": "Writing `'free'` twice gives MultinomialNB two votes `(3/15)²` for Spam vs `(1/17)²` for Ham."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Word w (V = 8)",
      "count(w, Spam)",
      "P̂(w | Spam) denom 7+8=15",
      "count(w, Ham)",
      "P̂(w | Ham) denom 9+8=17"
    ],
    "rows": [
      [
        "win",
        "1",
        "(1+1)/15 = 2/15 (0.133)",
        "0",
        "(0+1)/17 = 1/17 (0.059)"
      ],
      [
        "free",
        "2",
        "(2+1)/15 = 3/15 (0.200)",
        "0",
        "(0+1)/17 = 1/17 (0.059)"
      ],
      [
        "urgent",
        "1",
        "(1+1)/15 = 2/15 (0.133)",
        "1",
        "(1+1)/17 = 2/17 (0.118)"
      ],
      [
        "barrackpore",
        "0",
        "(0+1)/15 = 1/15 (0.067)",
        "2",
        "(2+1)/17 = 3/17 (0.176)"
      ],
      [
        "meeting",
        "0",
        "(0+1)/15 = 1/15 (0.067)",
        "2",
        "(2+1)/17 = 3/17 (0.176)"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Corpus Token Sum N_C",
      "definition": "Sum of ALL word lengths across every email inside Class C (`7` for Spam, `9` for Ham).",
      "relevance": "Exact base denominator in MultinomialNB before `+ α·V`."
    },
    {
      "term": "Vocabulary V",
      "definition": "Distinct unique words across ALL classes combined (`|V| = 8` here).",
      "relevance": "Remember: V stays identical across Spam and Ham denominators!"
    },
    {
      "term": "OOV Word Handling",
      "definition": "Dropping unseen test words (`'ticket'`) absent from V during inference.",
      "relevance": "Keeps unknown strings neutral."
    },
    {
      "term": "Multinomial Multiplicity",
      "definition": "Multiplying `P(w|C)^tf` when word w occurs `tf` times inside one email.",
      "relevance": "Reward or penalizes repetitive trigger words automatically."
    }
  ],
  "studioMode": "textspam",
  "formulas": [
    {
      "name": "Spam Unnormalized Score ('win free ticket')",
      "equation": "U(Spam) = P(Spam) × P̂(win|Spam) × P̂(free|Spam) = (2/5) × (2/15) × (3/15) = 0.010667",
      "notes": "Unknown token 'ticket' skipped outside V."
    },
    {
      "name": "Ham Unnormalized Score ('win free ticket')",
      "equation": "U(Ham)  = P(Ham) × P̂(win|Ham) × P̂(free|Ham) = (3/5) × (1/17) × (1/17) = 0.002076",
      "notes": "Notice both 'win' and 'free' had count=0 in Ham, safeguarded smoothly by +1/17!"
    },
    {
      "name": "Normalized Verdict",
      "equation": "P(Spam | d) = 0.010667 / (0.010667 + 0.002076) = 83.71% -> SPAM",
      "notes": "Clean 83.7% vs 16.3% split!"
    },
    {
      "name": "Check Sum of Smoothed Vocab Words",
      "equation": "Σ_{w∈V} P̂(w | Spam) = (2+3+2+2+2+2+1+1)/15 = 15/15 = 1.000",
      "notes": "Always sum all 8 tokens in V to verify your denominator equals numerator sum!"
    }
  ],
  "caseStudies": [
    {
      "location": "Barrackpore Office Inbox",
      "title": "Testing Ambiguous Email `'urgent claim meeting barrackpore'`",
      "detail": "Notice `'urgent'` & `'claim'` lean slightly Spam while `'meeting'` (2 in Ham) and `'barrackpore'` (2 in Ham) swing score straight to Ham (92.8%)!"
    },
    {
      "location": "Kolkata University Answer Key",
      "title": "Why Adding Documents vs Words Breaks Marks",
      "detail": "Using doc counts (2+8=10, 3+8=11) instead of word counts (7+8=15, 9+8=17) causes vocab probabilities to sum to 15/10 = 1.50 (>1.0!)."
    },
    {
      "location": "Jadavpur Lab Assignment",
      "title": "Matching Hand Fractions to `MultinomialNB`",
      "detail": "Feeding the exact 5 emails into `CountVectorizer` + `MultinomialNB(alpha=1.0)` produces identical probabilities `[0.1629, 0.8371]`!"
    },
    {
      "location": "Ichapur Mail Gateway",
      "title": "Checking OOV Impact on Short Texts",
      "detail": "Demonstrating numerically that multiplying both classes by 1/(V+1) changes zero decisions compared to dropping OOV words."
    }
  ],
  "pitfalls": [
    "Counting `|V|` per class (`V_spam=5`, `V_ham=5`) instead of shared corpus vocabulary `|V|=8` across ALL training classes!",
    "Using training document count (`2`, `3`) instead of total word occurrences (`7`, `9`) inside word likelihood denominators!",
    "Letting unseen word `'ticket'` enter the formula by mistakenly dividing by `(0+1)/15` for Spam vs `(0+1)/17` for Ham—unseen OOV words weren't in training vocab and should be ignored (or given equal non-corpus smoothing)!",
    "Forgetting to multiply word probability TWICE when a word appears twice in the test email."
  ],
  "bestPractices": [
    "Always list out the 4 integers FIRST: `Docs_C`, `TotalWords_C`, `|V|`, and `α`.",
    "Perform the quick checksum: sum all `count(w, C)` across every word in V — it MUST equal `TotalWords_C`!",
    "Check both Spam and Ham smoothed columns sum to `1.000` before scoring test emails.",
    "Ignore OOV words not present in training vocabulary V just like `CountVectorizer.transform()`."
  ],
  "hintPrompt": "Why MUST you check that `sum(count(w, Spam) + 1 for w in V)` equals `(N_spam + V)` before classifying a single test email?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "In the 5-email corpus (`N_spam = 7 words`, `N_ham = 9 words`, `|V| = 8 unique words`, `α = 1`), verify smoothed `P('free' | Spam)` given `count('free', Spam) = 2`.",
      "options": [
        {
          "label": "A",
          "text": "(2 + 1) / (7 + 8) = 3 / 15 = 0.200"
        },
        {
          "label": "B",
          "text": "(2 + 1) / (2 + 8) = 3 / 10 = 0.300"
        },
        {
          "label": "C",
          "text": "2 / 7 = 0.286"
        },
        {
          "label": "D",
          "text": "(2 + 1) / (16 + 8) = 3 / 24 = 0.125"
        }
      ],
      "correct": "A",
      "explanation": "Total word occurrences in Spam = 7, plus Laplace α·|V| = 8 gives denominator 15."
    },
    {
      "id": 2,
      "scenario": "When test email `'urgent claim meeting barrackpore'` runs against the same corpus, `'meeting'` and `'barrackpore'` each occurred 2 times in Ham and 0 in Spam. How does this resolve?",
      "options": [
        {
          "label": "A",
          "text": "Ham wins convincingly (>90%) because Barrackpore and meeting strongly signal Ham"
        },
        {
          "label": "B",
          "text": "Spam wins strictly because 'urgent' appeared"
        },
        {
          "label": "C",
          "text": "Exact 50/50 tie"
        },
        {
          "label": "D",
          "text": "Spam becomes 0.000 despite α = 1"
        }
      ],
      "correct": "A",
      "explanation": "With α=1, Spam's (1/15)^2 loses badly against Ham's (3/17)^2 plus stronger Ham prior (3/5 vs 2/5)."
    }
  ],
  "labFileName": "worked_example_2_email_spam_classification_lab.py",
  "teacherNote": "Wait for Sachin and Mahima to double-check `len(vocab) = 8` by listing every distinct word once—one missed word shifts every single denominator in Worked Example 2!"
};

export default function Topic10() {
  return (
    <NbTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
