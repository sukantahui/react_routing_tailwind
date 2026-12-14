import React from "react";
import NbTopicShell from "../../nb/NbTopicShell";
import labCode from "./topic7_files/text_classification_overview_lab.py?raw";
import noteText from "./topic7_files/topic7_note.txt?raw";
import questions from "./topic7_files/topic7_questions.js";

const TOPIC_DATA = {
  "topicIndex": 7,
  "title": "Text classification overview",
  "badgeCategory": "NLP Applications • Tokenization, Bag-of-Words, TF-IDF & Sentiment",
  "heroSummary": "Text Classification maps unstructured sentences, reviews, support tickets, and news headlines into discrete topics or sentiment tags—where Multinomial and Complement Naive Bayes transform sparse word vectors into high-accuracy classifiers.",
  "kpis": [
    {
      "label": "Feature Vectorizer",
      "value": "Bag-of-Words / TF-IDF",
      "sub": "Text -> numeric sparse rows"
    },
    {
      "label": "Typical Dimension",
      "value": "10k – 100k Tokens",
      "sub": "Ultra-high-dimensional sparse"
    },
    {
      "label": "Best NB Variant",
      "value": "Multinomial / Complement",
      "sub": "Respects counts & weights"
    },
    {
      "label": "Key Preproc Risk",
      "value": "Stopwords Deleting 'not'",
      "sub": "Preserves negation bigrams"
    }
  ],
  "whatWhyHowWhen": [
    {
      "heading": "What Is Text Classification in Machine Learning?",
      "body": "Text Classification assigns predefined categorical labels (Topic, Language, Urgency, Positive/Negative Sentiment) to variable-length human text strings such as customer reviews, WhatsApp inquiries, or news articles."
    },
    {
      "heading": "Why Is Naive Bayes Still Famous in Text Analytics?",
      "body": "Text produces ultra-sparse feature matrices with 20,000+ columns and relatively few training samples per tag. Distance-based KNN slows down and suffers from Curse of Dimensionality in 20,000 dimensions, whereas MultinomialNB learns clean linear token weights in milliseconds."
    },
    {
      "heading": "How Does Text Turn Into Naive Bayes Features?",
      "body": "1) Normalize text (lowercase, strip HTML/URLs). 2) Tokenize into words or n-grams `(1, 2)`. 3) Count frequencies (`CountVectorizer`) or weight distinctive words (`TfidfVectorizer`). 4) Score log-prior + Σ weight_j · log P(word_j | C_k)."
    },
    {
      "heading": "When Do You Pick Bag-of-Words vs TF-IDF vs N-Grams?",
      "body": "Use Bag-of-Words (`CountVectorizer`) for pure probabilistic document generation and textbook hand problems; use `TfidfVectorizer(ngram_range=(1,2))` when common boilerplate words need down-weighting and negation phrases ('not good') matter!"
    }
  ],
  "metaphors": [
    {
      "icon": "🛍️",
      "title": "Bag-of-Words Word Jumble",
      "text": "Pour all words from a Barrackpore student review into one unordered pouch and tally word frequencies—ignoring grammar while preserving key clue intensity ('excellent'×2 vs 'poor'×0)."
    },
    {
      "icon": "🔦",
      "title": "TF-IDF Spotlight Filter",
      "text": "Every college email contains 'Dear' and 'Student' (low IDF spotlight), whereas 'hackathon' or 'scholarship' flashes brightly across only a few relevant categories!"
    },
    {
      "icon": "🧩",
      "title": "Unigram vs Bigram Blind Spot ('Not Bad!')",
      "text": "Unigrams split `'not helpful'` into `'not'` + `'helpful'` separately! Adding bigrams `(1,2)` keeps `'not_helpful'` intact as a crystal-clear negative token."
    }
  ],
  "comparisonTable": {
    "headers": [
      "Representation",
      "What It Stores",
      "Pros for Naive Bayes",
      "Watch-Out"
    ],
    "rows": [
      [
        "Bag-of-Words (BoW)",
        "Raw integer frequency of word w in doc d",
        "Exact match for generative MultinomialNB counts",
        "Common filler words get large raw counts"
      ],
      [
        "Binary Indicator (0/1)",
        "1 if word appears, else 0",
        "Pairs directly with BernoulliNB on short SMS",
        "Loses intensity when keyword repeats 5×"
      ],
      [
        "TF-IDF Weighting",
        "TF × log((1+N)/(1+df))",
        "Suppresses ubiquitous corpus words cleanly",
        "Must fit IDF strictly inside training split!"
      ],
      [
        "N-Grams (1, 2)",
        "Unigrams + adjacent 2-word pairs",
        "Preserves negation ('not clear', 'no refund')",
        "Vocab V grows rapidly -> use `min_df` pruning"
      ]
    ]
  },
  "jargonTerms": [
    {
      "term": "Vocabulary V",
      "definition": "Ordered dictionary of unique tokens extracted from training corpus.",
      "relevance": "Determines denominator V·α in Laplace smoothing."
    },
    {
      "term": "Stop Words",
      "definition": "High-frequency structural words ('the', 'is', 'at') optionally dropped during cleaning.",
      "relevance": "Caution: standard stop-word lists often include 'not'/'no', breaking sentiment!"
    },
    {
      "term": "TF-IDF",
      "definition": "Term Frequency × Inverse Document Frequency weighting.",
      "relevance": "Boosts rare diagnostic keywords while dampening shared boilerplate."
    },
    {
      "term": "min_df / max_df",
      "definition": "Thresholds pruning ultra-rare typos (`min_df=2`) or ubiquitous header words (`max_df=0.90`).",
      "relevance": "Shrinks noisy columns cleanly without hurting accuracy."
    },
    {
      "term": "Negation Bigrams",
      "definition": "Adjacent pairs like `'not_recommended'` created by `ngram_range=(1, 2)`.",
      "relevance": "Fixes unigram sentiment inversion."
    }
  ],
  "studioMode": "textspam",
  "formulas": [
    {
      "name": "Multinomial Document Log Score",
      "equation": "score(d, C_k) = ln P(C_k) + Σ_{w ∈ d} count(w, d) · ln P(w | C_k)",
      "notes": "Multiplying token frequency count(w,d) inside log space matches raising P(w|C_k)^count."
    },
    {
      "name": "Sklearn Smoothed IDF",
      "equation": "idf(w) = ln[ (1 + N) / (1 + df(w)) ] + 1",
      "notes": "Down-weights ubiquitous words appearing across many documents df(w)."
    },
    {
      "name": "Vocab Token Likelihood With Laplace",
      "equation": "P̂(w | C_k) = ( Σ_{d∈C_k} tf(w, d) + α ) / ( Σ_{d∈C_k} |d| + α·|V| )",
      "notes": "Total word count in Class C_k sums word occurrences—not document count N_k!"
    },
    {
      "name": "Discriminative Token Log-Odds",
      "equation": "LogOdds(w) = ln [ P̂(w | Pos) / P̂(w | Neg) ]",
      "notes": "Instantly ranks the most positive vs most negative diagnostic keywords."
    }
  ],
  "caseStudies": [
    {
      "location": "Kolkata E-Commerce Sentiment Tracker",
      "title": "Bengali-English Hinglish Review Tagging",
      "detail": "Customer reviews mixing 'bhalo product' and 'bad battery' work seamlessly with `TfidfVectorizer(ngram_range=(1,2))` + `ComplementNB`, hitting 91% F1."
    },
    {
      "location": "Barrackpore Coaching Inquiry Router",
      "title": "Classifying Admissions vs Tech Support Tickets",
      "detail": "Short admission queries route automatically into Python, Tally GST, or ML counselor queues under 1ms latency."
    },
    {
      "location": "Jadavpur News Headline Tagging",
      "title": "Sports vs Economy vs Tech Multi-Class Routing",
      "detail": "Handling 4 news categories shows why `ComplementNB` handles uneven topic article counts cleanly."
    },
    {
      "location": "Ichapur EdTech Forum Moderation",
      "title": "Detecting Irrelevant Promo Links in Doubt Threads",
      "detail": "Inspecting `LogOdds(w)` flags spam URLs and promo words transparently."
    }
  ],
  "pitfalls": [
    "Using document count `N_class` instead of TOTAL WORD OCCURRENCE count `Σ|d|` in the MultinomialNB denominator!",
    "Deleting `'not'`, `'no'`, and `'never'` via blind default stop-word lists on movie/product sentiment tasks.",
    "Passing unigram BoW alone when reviews heavily use sarcasm or negated adjectives ('not happy').",
    "Calling `CountVectorizer().fit_transform(all_docs)` prior to `train_test_split`—leaking test words!"
  ],
  "bestPractices": [
    "In MultinomialNB, always sum TOTAL WORD TOKENS inside each class (`len(all_words_in_C)`), NOT number of emails/documents!",
    "Keep negation tokens intact (`not`, `never`, `no`) and benchmark `ngram_range=(1, 2)`.",
    "Use `ComplementNB` when class document counts are uneven across multi-class text categories.",
    "Inspect top 10 highest and lowest log-odds tokens after every run to verify sane learned signals."
  ],
  "hintPrompt": "Why must the denominator in Multinomial Text Naive Bayes count TOTAL WORDS across all Spam emails rather than simply counting HOW MANY Spam emails exist?",
  "diagnosticQuestions": [
    {
      "id": 1,
      "scenario": "In a training corpus, Class Positive has 3 documents totaling 30 word tokens, Class Negative has 3 documents totaling 60 word tokens, and Vocab V=20. For Laplace α=1, what is the Multinomial denominator for Positive?",
      "options": [
        {
          "label": "A",
          "text": "30 + 20 = 50 (Total class word tokens + α·V)"
        },
        {
          "label": "B",
          "text": "3 + 20 = 23 (Document count + V)"
        },
        {
          "label": "C",
          "text": "90 + 20 = 110 (Corpus total + V)"
        },
        {
          "label": "D",
          "text": "3 + 30 = 33"
        }
      ],
      "correct": "A",
      "explanation": "Multinomial Naive Bayes normalizes a probability distribution over VOCABULARY WORDS inside class C, so denominators sum all token slots in C plus V!"
    },
    {
      "id": 2,
      "scenario": "Why might dropping default English stop words hurt sentiment classification on `'This laptop is not good'`?",
      "options": [
        {
          "label": "A",
          "text": "Default stop lists strip `'not'`, leaving `'laptop good'` which flips prediction falsely to Positive!"
        },
        {
          "label": "B",
          "text": "Stop words increase TF-IDF zero errors"
        },
        {
          "label": "C",
          "text": "Naive Bayes cannot score 2-word sentences"
        },
        {
          "label": "D",
          "text": "Stopping removes verbs only"
        }
      ],
      "correct": "A",
      "explanation": "Removing `'not'` destroys negation polarity—keep negation words and enable bigrams `(1,2)`!"
    }
  ],
  "labFileName": "text_classification_overview_lab.py",
  "teacherNote": "Have Abhronila and Susmita remember the single biggest NLP exam trap: Multinomial Naive Bayes divides by TOTAL WORDS inside each class—not total number of documents!"
};

export default function Topic7() {
  return (
    <NbTopicShell
      {...TOPIC_DATA}
      labCode={labCode}
      noteText={noteText}
      questions={questions}
    />
  );
}
