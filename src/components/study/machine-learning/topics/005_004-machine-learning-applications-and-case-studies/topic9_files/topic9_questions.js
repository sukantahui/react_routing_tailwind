/**
 * Topic 9: Spam detection
 * 25 Domain Viva, Exam & Interview Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore
 */

export const questions = [
  {
    "id": 1,
    "question": "Why prioritize Precision (`F_0.5`) over Recall in inbox spam filtering?",
    "shortAnswer": "Blocking an interview, invoice, or OTP causes severe real loss (`C_FP >> C_FN`), while 1 spam email is minor.",
    "explanation": "Blocking an interview, invoice, or OTP causes severe real loss (`C_FP >> C_FN`), while 1 spam email is minor.",
    "hint": "Set high probability threshold tau*.",
    "level": "Basic",
    "codeExample": "# Topic 9: Spam detection\n# Key Takeaway Check\nrule_check = \"tau* = C_fp/(C_fp+C_fn)\""
  },
  {
    "id": 2,
    "question": "How does global TF-IDF outside Pipeline leak information?",
    "shortAnswer": "IDF computes `log(N/df)` across all rows—including test documents' rare words.",
    "explanation": "IDF computes `log(N/df)` across all rows—including test documents' rare words.",
    "hint": "Fit Tfidf strictly inside train folds.",
    "level": "Basic",
    "codeExample": "# Topic 9: Spam detection\n# Key Takeaway Check\nrule_check = \"Pipeline(Tfidf, Logistic)\""
  },
  {
    "id": 3,
    "question": "Why is Laplace smoothing (`alpha=1.0`) essential in Multinomial Naive Bayes?",
    "shortAnswer": "Without smoothing, one unseen word in a test email gives P=0, wiping out the entire score!",
    "explanation": "Without smoothing, one unseen word in a test email gives P=0, wiping out the entire score!",
    "hint": "Adds pseudocount alpha > 0.",
    "level": "Basic",
    "codeExample": "# Topic 9: Spam detection\n# Key Takeaway Check\nrule_check = \"(count + a)/(tot + a*V)\""
  },
  {
    "id": 4,
    "question": "How do character n-grams defeat leetspeak spam (`w1n cr3dit`)?",
    "shortAnswer": "Breaks misspelled words into overlapping 3–5 letter chunks (`win`, `cr3`, `dit`) retaining statistical matches.",
    "explanation": "Breaks misspelled words into overlapping 3–5 letter chunks (`win`, `cr3`, `dit`) retaining statistical matches.",
    "hint": "Combine word + char TF-IDF.",
    "level": "Basic",
    "codeExample": "# Topic 9: Spam detection\n# Key Takeaway Check\nrule_check = \"analyzer='char_wb'\""
  },
  {
    "id": 5,
    "question": "Why does TF-IDF + L2 Logistic Regression often outperform Naive Bayes on calibration?",
    "shortAnswer": "Naive Bayes multiplies correlated phrases (`win + prize + urgent`) naively pushing predictions to extremes 0.00/0.99.",
    "explanation": "Naive Bayes multiplies correlated phrases (`win + prize + urgent`) naively pushing predictions to extremes 0.00/0.99.",
    "hint": "Use calibrated Logistic Regression.",
    "level": "Basic",
    "codeExample": "# Topic 9: Spam detection\n# Key Takeaway Check\nrule_check = \"log_loss_logreg < nb\""
  },
  {
    "id": 6,
    "question": "Why check `sublinear_tf=True` on long spam emails?",
    "shortAnswer": "Limits repeated keyword stuffing (`free free free free x50`) via `1 + log(tf)`.",
    "explanation": "Limits repeated keyword stuffing (`free free free free x50`) via `1 + log(tf)`.",
    "hint": "Dampens keyword repetition tricks.",
    "level": "Basic",
    "codeExample": "# Topic 9: Spam detection\n# Key Takeaway Check\nrule_check = \"sublinear_tf=True\""
  },
  {
    "id": 7,
    "question": "What two-stage UI mitigation balances medium-confidence borderline scores (`0.55..0.85`)?",
    "shortAnswer": "Route `>0.90` directly to Spam, `0.55..0.85` to Promotions/Warning banner, leaving real inbox clean.",
    "explanation": "Route `>0.90` directly to Spam, `0.55..0.85` to Promotions/Warning banner, leaving real inbox clean.",
    "hint": "Three-zone triage protects FP=0.",
    "level": "Basic",
    "codeExample": "# Topic 9: Spam detection\n# Key Takeaway Check\nrule_check = \"clean / warn / quarantine\""
  },
  {
    "id": 8,
    "question": "Why should URL & Sender Domain Authentication (`SPF/DKIM/DMARC`) complement NLP?",
    "shortAnswer": "Body text alone can mimic bank notices cleanly; domain mismatch exposes phishing instantaneously.",
    "explanation": "Body text alone can mimic bank notices cleanly; domain mismatch exposes phishing instantaneously.",
    "hint": "Combine metadata + text features.",
    "level": "Basic",
    "codeExample": "# Topic 9: Spam detection\n# Key Takeaway Check\nrule_check = \"domain_age + spf_fail\""
  },
  {
    "id": 9,
    "question": "Why avoid random shuffling across reply-thread emails?",
    "shortAnswer": "Reply chains copy earlier subject lines and quoted text across train and validation.",
    "explanation": "Reply chains copy earlier subject lines and quoted text across train and validation.",
    "hint": "Split chronologically or by Thread_ID.",
    "level": "Intermediate",
    "codeExample": "# Topic 9: Spam detection\n# Key Takeaway Check\nrule_check = \"GroupKFold(Thread_ID)\""
  },
  {
    "id": 10,
    "question": "Why does Stopword Removal occasionally hurt spam accuracy?",
    "shortAnswer": "Phrases like `'you won'`, `'for free'`, `'to claim'` rely on short prepositions—check CV before dropping stopwords!",
    "explanation": "Phrases like `'you won'`, `'for free'`, `'to claim'` rely on short prepositions—check CV before dropping stopwords!",
    "hint": "Validate stopword impact empirically.",
    "level": "Intermediate",
    "codeExample": "# Topic 9: Spam detection\n# Key Takeaway Check\nrule_check = \"cv_check(stop_words)\""
  },
  {
    "id": 11,
    "question": "How fast is linear/NB scoring over 20,000-word sparse TF-IDF?",
    "shortAnswer": "Sparse dot products evaluate only active words present in a single email (`O(nnz)` — under 0.5ms!).",
    "explanation": "Sparse dot products evaluate only active words present in a single email (`O(nnz)` — under 0.5ms!).",
    "hint": "Real-time mail-server ready.",
    "level": "Intermediate",
    "codeExample": "# Topic 9: Spam detection\n# Key Takeaway Check\nrule_check = \"O(words_in_email)\""
  },
  {
    "id": 12,
    "question": "What causes Vocabulary Drift (`out-of-vocabulary growth`) in spam models?",
    "shortAnswer": "Spammers coin brand-new crypto/phish templates monthly while legit tech jargon evolves.",
    "explanation": "Spammers coin brand-new crypto/phish templates monthly while legit tech jargon evolves.",
    "hint": "Track OOV word fraction monthly.",
    "level": "Intermediate",
    "codeExample": "# Topic 9: Spam detection\n# Key Takeaway Check\nrule_check = \"oov_rate + rolling_retrain\""
  },
  {
    "id": 13,
    "question": "Why inspect Confusion Matrix False Positives carefully?",
    "shortAnswer": "Often exposes legitimate marketing receipts (`'50% off order confirmation'`) sharing words with phishing!",
    "explanation": "Often exposes legitimate marketing receipts (`'50% off order confirmation'`) sharing words with phishing!",
    "hint": "Add negative merchant examples cleanly.",
    "level": "Intermediate",
    "codeExample": "# Topic 9: Spam detection\n# Key Takeaway Check\nrule_check = \"inspect_fp_emails\""
  },
  {
    "id": 14,
    "question": "Why convert NB probability computation cleanly into Log-Space?",
    "shortAnswer": "Multiplying 500 small probabilities (`1e-4^500`) underflows IEEE floats cleanly to zero!",
    "explanation": "Multiplying 500 small probabilities (`1e-4^500`) underflows IEEE floats cleanly to zero!",
    "hint": "Sum log-probabilities + LogSumExp.",
    "level": "Intermediate",
    "codeExample": "# Topic 9: Spam detection\n# Key Takeaway Check\nrule_check = \"sum(log_p) + log_prior\""
  },
  {
    "id": 15,
    "question": "What is Hash Vectorizer (`HashingVectorizer`) used for?",
    "shortAnswer": "Fixed-memory streaming text pipelines when dictionaries explode past millions of unique spam URLs.",
    "explanation": "Fixed-memory streaming text pipelines when dictionaries explode past millions of unique spam URLs.",
    "hint": "Low RAM fixed sparse slots.",
    "level": "Intermediate",
    "codeExample": "# Topic 9: Spam detection\n# Key Takeaway Check\nrule_check = \"n_features=2**18\""
  },
  {
    "id": 16,
    "question": "How do user `'Report Spam'` & `'Not Spam'` clicks train models safely?",
    "shortAnswer": "Weight verified manual un-spam clicks heavily to fix recurring false positive receipts rapidly.",
    "explanation": "Weight verified manual un-spam clicks heavily to fix recurring false positive receipts rapidly.",
    "hint": "Active human feedback loop.",
    "level": "Intermediate",
    "codeExample": "# Topic 9: Spam detection\n# Key Takeaway Check\nrule_check = \"human_unspam_weight\""
  },
  {
    "id": 17,
    "question": "Why strip HTML tags & decode base64/punycode before tokenization?",
    "shortAnswer": "Raw HTML boilerplate (`<table>, font color`) hides text or fools naive whitespace splitters.",
    "explanation": "Raw HTML boilerplate (`<table>, font color`) hides text or fools naive whitespace splitters.",
    "hint": "Canonical text normalization upfront.",
    "level": "Intermediate",
    "codeExample": "# Topic 9: Spam detection\n# Key Takeaway Check\nrule_check = \"clean_html + unicode_norm\""
  },
  {
    "id": 18,
    "question": "Why does Multinomial NB beat Gaussian NB on text?",
    "shortAnswer": "Word counts are non-negative discrete counts (`sparse multinomial`), never symmetric bell curves.",
    "explanation": "Word counts are non-negative discrete counts (`sparse multinomial`), never symmetric bell curves.",
    "hint": "Use MultinomialNB or ComplementNB.",
    "level": "Advanced",
    "codeExample": "# Topic 9: Spam detection\n# Key Takeaway Check\nrule_check = \"MultinomialNB\""
  },
  {
    "id": 19,
    "question": "What is Complement Naive Bayes (`ComplementNB`)?",
    "shortAnswer": "Estimates weights using words from ALL OTHER classes, stabilizing imbalanced datasets (`e.g. 5% spam`).",
    "explanation": "Estimates weights using words from ALL OTHER classes, stabilizing imbalanced datasets (`e.g. 5% spam`).",
    "hint": "Strong baseline on skewed text.",
    "level": "Advanced",
    "codeExample": "# Topic 9: Spam detection\n# Key Takeaway Check\nrule_check = \"ComplementNB\""
  },
  {
    "id": 20,
    "question": "Why verify latency when considering heavy LLM / Transformer embeddings on email gateways?",
    "shortAnswer": "Large transformers add 50–200ms GPU cost per mail; distill fast rules + TF-IDF first-pass cascade!",
    "explanation": "Large transformers add 50–200ms GPU cost per mail; distill fast rules + TF-IDF first-pass cascade!",
    "hint": "Tiered cascade (`TF-IDF -> deep`).",
    "level": "Advanced",
    "codeExample": "# Topic 9: Spam detection\n# Key Takeaway Check\nrule_check = \"cascade_sla\""
  },
  {
    "id": 21,
    "question": "Can unsupervised topic clustering identify emerging scam waves?",
    "shortAnswer": "Yes—clustering unhandled user-reported spam discovers fresh lottery/phish templates rapidly.",
    "explanation": "Yes—clustering unhandled user-reported spam discovers fresh lottery/phish templates rapidly.",
    "hint": "Guides rapid label curation.",
    "level": "Advanced",
    "codeExample": "# Topic 9: Spam detection\n# Key Takeaway Check\nrule_check = \"cluster_new_reports\""
  },
  {
    "id": 22,
    "question": "Why guard against poisoning attacks on collaborative `'Report Spam'` buttons?",
    "shortAnswer": "Competitors mass-flagging valid business newsletters shouldn't auto-poison weights (`require consensus + reputation`).",
    "explanation": "Competitors mass-flagging valid business newsletters shouldn't auto-poison weights (`require consensus + reputation`).",
    "hint": "Audit user label trust scores.",
    "level": "Advanced",
    "codeExample": "# Topic 9: Spam detection\n# Key Takeaway Check\nrule_check = \"reporter_reputation\""
  },
  {
    "id": 23,
    "question": "Why keep `max_df=0.95` and `min_df=3` inside `TfidfVectorizer`?",
    "shortAnswer": "Drops meaningless 1-time random URLs (`min_df=3`) and universal boilerplate (`max_df=0.95`) shrinking model size cleanly.",
    "explanation": "Drops meaningless 1-time random URLs (`min_df=3`) and universal boilerplate (`max_df=0.95`) shrinking model size cleanly.",
    "hint": "Reduces dimensionality & variance.",
    "level": "Advanced",
    "codeExample": "# Topic 9: Spam detection\n# Key Takeaway Check\nrule_check = \"min_df=3, max_df=0.95\""
  },
  {
    "id": 24,
    "question": "How should evaluation check SMS vs Corporate Email separately?",
    "shortAnswer": "SMS relies heavily on short links & urgency (`avg 18 words`); Email carries headers & long threads.",
    "explanation": "SMS relies heavily on short links & urgency (`avg 18 words`); Email carries headers & long threads.",
    "hint": "Evaluate slices independently.",
    "level": "Advanced",
    "codeExample": "# Topic 9: Spam detection\n# Key Takeaway Check\nrule_check = \"slice_by_channel\""
  },
  {
    "id": 25,
    "question": "Summarize Spam Detection engineering:",
    "shortAnswer": "Pipeline-isolated TF-IDF (word + char) + Calibrated NB/LogReg + High-Precision cutoff (`F_0.5`).",
    "explanation": "Pipeline-isolated TF-IDF (word + char) + Calibrated NB/LogReg + High-Precision cutoff (`F_0.5`).",
    "hint": "Protect real emails fiercely.",
    "level": "Advanced",
    "codeExample": "# Topic 9: Spam detection\n# Key Takeaway Check\nrule_check = \"F_0.5 + Pipeline\""
  }
];

export default questions;
