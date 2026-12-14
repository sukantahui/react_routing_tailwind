/**
 * Topic 7: Text classification overview
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "nb-t7-q1",
    "question": "Why does MultinomialNB excel on 30,000-column Bag-of-Words matrices where KNN fails?",
    "shortAnswer": "Sparse high-dimensional Euclidean distances collapse in 30k dims, whereas MultinomialNB learns clean linear log-word probabilities in O(N·d).",
    "explanation": "Resists Curse of Dimensionality via smooth additive counts.",
    "hint": "KNN distance concentrates; NB accumulates log-counts!",
    "level": "Basic",
    "codeExample": "# Sparse text: NB fast & accurate; KNN slow & degraded"
  },
  {
    "id": "nb-t7-q2",
    "question": "What is the difference between Word Count and Document Count in MultinomialNB?",
    "shortAnswer": "Priors use Document Count (N_C / N); Word Likelihoods use Total Word Occurrences across class C (N_words_C + α·V).",
    "explanation": "Most frequent beginner formula bug on exams!",
    "hint": "Priors count docs; likelihoods count words!",
    "level": "Intermediate",
    "codeExample": "denom = total_words_in_c + alpha * vocab_size"
  },
  {
    "id": "nb-t7-q3",
    "question": "Explain Bag-of-Words limitation with the two sentences 'Dog bites man' vs 'Man bites dog'.",
    "shortAnswer": "Both yield exact same unigram word counts so BoW cannot distinguish word order/syntax alone.",
    "explanation": "Bigram or sequence models recover partial order.",
    "hint": "Unigram BoW is permutation invariant!",
    "level": "Basic",
    "codeExample": "CountVectorizer(ngram_range=(1, 2))"
  },
  {
    "id": "nb-t7-q4",
    "question": "How does `TfidfVectorizer` differ from `CountVectorizer`?",
    "shortAnswer": "TF-IDF down-weights words occurring in nearly all documents (high DF) and amplifies rare topic-specific words.",
    "explanation": "Reduces noise from generic words like 'email', 'hello', 'please'.",
    "hint": "TF × IDF scales down common words.",
    "level": "Basic",
    "codeExample": "TfidfVectorizer(sublinear_tf=True)"
  },
  {
    "id": "nb-t7-q5",
    "question": "Why is `sublinear_tf=True` helpful for very long essays in `TfidfVectorizer`?",
    "shortAnswer": "Replaces raw term frequency tf with `1 + ln(tf)`, preventing a word repeated 50 times from dominating 50× over one repeated 2 times.",
    "explanation": "Dampens bursty word repetition cleanly.",
    "hint": "Log-scaled term frequency!",
    "level": "Advanced",
    "codeExample": "TfidfVectorizer(sublinear_tf=True)"
  },
  {
    "id": "nb-t7-q6",
    "question": "What does `min_df=3` accomplish in text pipelines?",
    "shortAnswer": "Ignores tokens appearing in fewer than 3 documents—filtering one-off typos, random IDs, and extreme noise.",
    "explanation": "Keeps vocabulary compact without losing signal.",
    "hint": "Prunes ultra-rare noise.",
    "level": "Basic",
    "codeExample": "CountVectorizer(min_df=3, max_df=0.90)"
  },
  {
    "id": "nb-t7-q7",
    "question": "What does `max_df=0.90` prune automatically?",
    "shortAnswer": "Corpus-specific stop words appearing in >90% of all documents (e.g., `'company_footer'`).",
    "explanation": "Learns corpus boilerplate adaptively instead of hardcoding word lists.",
    "hint": "Domain-adaptive stop-word filter.",
    "level": "Intermediate",
    "codeExample": "CountVectorizer(max_df=0.90)"
  },
  {
    "id": "nb-t7-q8",
    "question": "Why should you inspect `'not'` inside stop-word dictionaries before calling `stop_words='english'`?",
    "shortAnswer": "Scikit-learn's English stop-word list deletes `'not'`, `'no'`, `'nor'`, breaking negative sentiment phrases.",
    "explanation": "Can flip `'not bad'` completely to `'bad'`!",
    "hint": "Negation sensitivity!",
    "level": "Intermediate",
    "codeExample": "# Avoid stripping negations on sentiment datasets"
  },
  {
    "id": "nb-t7-q9",
    "question": "Compare `MultinomialNB` vs `BernoulliNB` for 5-word tweets vs 800-word news articles.",
    "shortAnswer": "Short tweets/SMS benefit from BernoulliNB (presence + absence penalty); long articles suit MultinomialNB (frequency counts).",
    "explanation": "Length amplifies repetition signal in articles.",
    "hint": "Short vs long text heuristic.",
    "level": "Intermediate",
    "codeExample": "# Short SMS -> BernoulliNB; Articles -> MultinomialNB"
  },
  {
    "id": "nb-t7-q10",
    "question": "What is `ComplementNB` in `sklearn.naive_bayes`?",
    "shortAnswer": "Variant trained on complement-class token statistics + weight normalization—historically outperforming MultinomialNB on imbalanced text!",
    "explanation": "Introduced by Rennie et al. (2003).",
    "hint": "Fixes skewed class lengths!",
    "level": "Advanced",
    "codeExample": "from sklearn.naive_bayes import ComplementNB"
  },
  {
    "id": "nb-t7-q11",
    "question": "How do out-of-vocabulary (OOV) words behave during prediction on unseen test emails?",
    "shortAnswer": "Dropped during vectorization (`transform()`) because no feature column exists for them—zero crash.",
    "explanation": "Matches training dictionary strictly.",
    "hint": "Vocab is locked at `.fit()` time!",
    "level": "Basic",
    "codeExample": "# Unseen typos simply skipped during transform()"
  },
  {
    "id": "nb-t7-q12",
    "question": "How do you extract most informative Spam/Pos words from a trained sklearn text pipeline?",
    "shortAnswer": "Compute `clf.feature_log_prob_[1] - clf.feature_log_prob_[0]` paired with `vec.get_feature_names_out()`.",
    "explanation": "Produces crystal-clear human audit tables.",
    "hint": "Log-odds ranking across vocabulary!",
    "level": "Intermediate",
    "codeExample": "top_idx = np.argsort(clf.feature_log_prob_[1] - clf.feature_log_prob_[0])"
  },
  {
    "id": "nb-t7-q13",
    "question": "Does lowercasing (`lowercase=True`) risk merging two distinct tokens occasionally?",
    "shortAnswer": "Yes, e.g., `'IT'` (Information Technology) merges with `'it'` pronoun—though lowercasing usually reduces sparsity on small datasets.",
    "explanation": "Domain trade-off worth testing via CV.",
    "hint": "Acronyms vs vocabulary compression.",
    "level": "Intermediate",
    "codeExample": "CountVectorizer(lowercase=True)"
  },
  {
    "id": "nb-t7-q14",
    "question": "What does Stemming/Lemmatization (`running`, `runs` -> `run`) do for small text corpora?",
    "shortAnswer": "Pools inflected variants into one shared base token, shrinking vocab V and improving statistical estimates per word.",
    "explanation": "Reduces rare-word zero counts.",
    "hint": "Helps when N is small!",
    "level": "Intermediate",
    "codeExample": "# runs + running -> run"
  },
  {
    "id": "nb-t7-q15",
    "question": "If a single keyword `'lottery'` occurs twice in one test email, how many times does `MultinomialNB` add `log P('lottery'|Spam)`?",
    "shortAnswer": "Twice (`2 * log P('lottery' | Spam)`), reflecting count exponentiation.",
    "explanation": "Document count vector scales log-probabilities linearly.",
    "hint": "Frequency multiplies log likelihood!",
    "level": "Basic",
    "codeExample": "score += tf * log_prob[word]"
  },
  {
    "id": "nb-t7-q16",
    "question": "What happens if an email contains multilingual Bengali-English script or emojis?",
    "shortAnswer": "Character/UTF-8 aware tokenizers or `analyzer='char_wb', ngram_range=(3, 5)` capture subwords and multilingual cues effortlessly!",
    "explanation": "Char n-grams resist typos and Hinglish spelling variations (`bhalo`/`valo`).",
    "hint": "Try `analyzer='char_wb'` for noisy social text!",
    "level": "Advanced",
    "codeExample": "TfidfVectorizer(analyzer='char_wb', ngram_range=(3, 5))"
  },
  {
    "id": "nb-t7-q17",
    "question": "Why should HTML boilerplate tags like `<tr>`, `<br>` be stripped before `CountVectorizer`?",
    "shortAnswer": "Email client formatting templates might correlate accidentally with Spam folders (target leakage), fooling the classifier.",
    "explanation": "Always clean structural markup first.",
    "hint": "Strip markup to learn genuine semantics.",
    "level": "Intermediate",
    "codeExample": "re.sub(r'<[^>]+>', ' ', html)"
  },
  {
    "id": "nb-t7-q18",
    "question": "Compare text classification complexity of Naive Bayes vs Fine-Tuned Transformer (BERT).",
    "shortAnswer": "NB trains in milliseconds on CPU with 500 samples; BERT captures deep word order/context needing GPU and heavier latency.",
    "explanation": "Production cascades often run NB first as fast filter!",
    "hint": "Speed/small-data vs deep context.",
    "level": "Basic",
    "codeExample": "# Fast CPU NB filter -> heavy neural model only on borderline cases"
  },
  {
    "id": "nb-t7-q19",
    "question": "What does `TfidfVectorizer(token_pattern=r'(?u)\\b\\w+\\b')` drop by default that spam detectors might want?",
    "shortAnswer": "1-character tokens and punctuation like `'₹'`, `'$'`, `'!'` unless pattern includes them!",
    "explanation": "Currency signs and exclamation marks carry huge spam cues!",
    "hint": "Check `token_pattern` carefully on spam!",
    "level": "Advanced",
    "codeExample": "CountVectorizer(token_pattern=r'(?u)\\b\\w+\\b|[₹$!%]')"
  },
  {
    "id": "nb-t7-q20",
    "question": "When can `MultinomialNB` classify multi-label vs multi-class text?",
    "shortAnswer": "Out-of-the-box NB handles mutually exclusive multi-class (1 topic per doc); wrap in `OneVsRestClassifier(MultinomialNB())` for multi-label tags.",
    "explanation": "Allows one article to carry both 'Sports' and 'Finance' tags.",
    "hint": "OneVsRest wrapper unlocks multi-label!",
    "level": "Intermediate",
    "codeExample": "OneVsRestClassifier(MultinomialNB())"
  },
  {
    "id": "nb-t7-q21",
    "question": "Compute smoothed P('exam'|Ham) if 'exam' appears 4 times out of 36 total Ham words, V=14, α=1.",
    "shortAnswer": "(4 + 1) / (36 + 14) = 5 / 50 = 0.10.",
    "explanation": "Total Ham word tokens 36 + V(14) = 50.",
    "hint": "Simple ratio!",
    "level": "Basic",
    "codeExample": "5 / 50 == 0.10"
  },
  {
    "id": "nb-t7-q22",
    "question": "Why is `Precision-Recall` inspection better than Accuracy on toxic-comment text moderation?",
    "shortAnswer": "97% of comments are benign; Precision tracks false censorship while Recall tracks missed abuse.",
    "explanation": "Balances moderation safety vs user frustration.",
    "hint": "Class skew!",
    "level": "Intermediate",
    "codeExample": "classification_report(y_test, y_pred)"
  },
  {
    "id": "nb-t7-q23",
    "question": "What is document length normalization bias in naive multinomial models?",
    "shortAnswer": "Longer training class documents inflate total token denominator, while skewed class text lengths warp raw counts unless normalized.",
    "explanation": "L2 normalization / ComplementNB corrects document-length variance.",
    "hint": "Normalize TF-IDF unit length!",
    "level": "Advanced",
    "codeExample": "TfidfVectorizer(norm='l2')"
  },
  {
    "id": "nb-t7-q24",
    "question": "Can Naive Bayes predict document language (Bengali vs Hindi vs English vs Spanish) with >99% accuracy?",
    "shortAnswer": "Yes — character n-grams `(2, 4)` paired with `MultinomialNB` form one of NLP's fastest language identifiers.",
    "explanation": "Character frequencies follow unmistakable language signatures.",
    "hint": "Char n-grams + NB!",
    "level": "Intermediate",
    "codeExample": "Pipeline([('vec', TfidfVectorizer(analyzer='char', ngram_range=(2,4))), ('nb', MultinomialNB())])"
  },
  {
    "id": "nb-t7-q25",
    "question": "How does Topic 7 set up Topic 8 (Spam Classification)?",
    "shortAnswer": "Spam filtering applies this exact Bag-of-Words + Laplace + Log-Likelihood pipeline against adversarial promotional triggers like 'free', 'win', 'claim'.",
    "explanation": "Direct end-to-end NLP application.",
    "hint": "Spam filtering is binary text classification!",
    "level": "Basic",
    "codeExample": "# Binary Text NB: Class ∈ {Spam, Ham}"
  }
];

export default questions;
