/**
 * Topic 8: Spam classification example
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "nb-t8-q1",
    "question": "Why is a False Positive far worse than a False Negative in email spam classification?",
    "shortAnswer": "False Positive hides vital job offers, bills, or exam alerts in Junk, whereas a False Negative merely requires clicking Delete.",
    "explanation": "Asymmetric business cost.",
    "hint": "Missing important mail vs seeing 1 ad!",
    "level": "Basic",
    "codeExample": "pred = (p_spam >= 0.85)"
  },
  {
    "id": "nb-t8-q2",
    "question": "If FP cost is ₹2,000 and FN cost is ₹50, compute Bayes cost-optimal cutoff τ.",
    "shortAnswer": "2000 / (2000 + 50) = 2000/2050 ≈ 0.9756.",
    "explanation": "Requires >97.6% certainty before blocking.",
    "hint": "Cost(FP) / (Cost(FP) + Cost(FN)).",
    "level": "Intermediate",
    "codeExample": "2000 / (2000 + 50)"
  },
  {
    "id": "nb-t8-q3",
    "question": "How does Naive Bayes rescue the valid email `'Free Python seminar notes tomorrow in Barrackpore'`?",
    "shortAnswer": "Single spam clue `'Free'` is easily outweighed by multiple strong negative-log-odds Ham words `'Python'`, `'seminar'`, `'notes'`, `'Barrackpore'`.",
    "explanation": "Context summation beats naive keyword blacklists.",
    "hint": "Joint evidence balances single triggers!",
    "level": "Basic",
    "codeExample": "# Ham context words overwhelm single 'Free'"
  },
  {
    "id": "nb-t8-q4",
    "question": "What F-beta score prioritizes high Spam Precision over Recall?",
    "shortAnswer": "`F_{0.5}` (beta < 1) weights Precision twice as heavily as Recall.",
    "explanation": "`beta > 1` (like F2) weights Recall; `beta = 0.5` protects Inbox Ham.",
    "hint": "beta = 0.5 for Precision priority!",
    "level": "Intermediate",
    "codeExample": "fbeta_score(y_true, y_pred, beta=0.5)"
  },
  {
    "id": "nb-t8-q5",
    "question": "Define Bayesian Poisoning and name two defenses.",
    "shortAnswer": "Injecting invisible/random Ham paragraphs inside Spam; defend via CSS/HTML stripping, n-grams, and header/SPF metadata.",
    "explanation": "Cat-and-mouse security battle.",
    "hint": "Clean hidden text + structural metadata.",
    "level": "Intermediate",
    "codeExample": "# Parse visible text only + SPF/DKIM score"
  },
  {
    "id": "nb-t8-q6",
    "question": "How can an email filter adapt quickly when a brand-new scam phrase goes viral this morning?",
    "shortAnswer": "Feed user 'Mark as Spam' flags directly into `.partial_fit(X_new, y_new)` hourly without full historic rebuild.",
    "explanation": "Online count updates preserve historical priors cleanly.",
    "hint": "Streaming incremental counts!",
    "level": "Intermediate",
    "codeExample": "clf.partial_fit(X_reported, [1]*len(X_reported))"
  },
  {
    "id": "nb-t8-q7",
    "question": "Why did `CountVectorizer(ngram_range=(1,2))` outperform unigrams on `'claim your free gift'`?",
    "shortAnswer": "Captures distinctive multi-word scam phrases (`'claim_your'`, `'free_gift'`) rarely used in college circulars.",
    "explanation": "Bigrams amplify phrase specificity.",
    "hint": "Phrase pairs separate marketing from genuine mail.",
    "level": "Basic",
    "codeExample": "ngram_range=(1, 2)"
  },
  {
    "id": "nb-t8-q8",
    "question": "What happens if training Spam corpus had 90% spam while real inbox has 15% spam?",
    "shortAnswer": "Trained empirical priors would over-block valid Ham by ~6× odds unless overridden via `class_prior=[0.85, 0.15]`.",
    "explanation": "Prior mismatch directly triggers false alerts!",
    "hint": "Calibrate priors to real inbox traffic!",
    "level": "Intermediate",
    "codeExample": "MultinomialNB(class_prior=[0.85, 0.15])"
  },
  {
    "id": "nb-t8-q9",
    "question": "Why shouldn't accuracy be shown as sole KPI if test inbox contains 95% Ham and 5% Spam?",
    "shortAnswer": "Predicting ALL mail Ham yields 95% Accuracy while catching 0% Spam.",
    "explanation": "Report Spam Precision, Spam Recall, and PR-AUC.",
    "hint": "Dummy Ham baseline gets 95%!",
    "level": "Basic",
    "codeExample": "average_precision_score(y_test, p_spam)"
  },
  {
    "id": "nb-t8-q10",
    "question": "What is Paul Graham's 'Top-N Interesting Words' trick in classic Bayesian spam filters?",
    "shortAnswer": "Ranks all words by distance from 0.5 probability and combines the 15 strongest positive/negative clues.",
    "explanation": "Prevents filler words from diluting extreme triggers.",
    "hint": "Historical milestone in SpamAssassin/CRM114.",
    "level": "Advanced",
    "codeExample": "# Top 15 max |P(Spam|w) - 0.5| tokens"
  },
  {
    "id": "nb-t8-q11",
    "question": "Why do spammers write `FR33` or `L0TTERY` and how does tokenization respond?",
    "shortAnswer": "Exact word dictionaries treat `FR33` as OOV; character n-grams or fuzzy normalizers restore recognition.",
    "explanation": "L33tspeak evasion defense.",
    "hint": "Replace 0->o, 3->e or use char n-grams.",
    "level": "Intermediate",
    "codeExample": "text.replace('3','e').replace('0','o')"
  },
  {
    "id": "nb-t8-q12",
    "question": "How does zero-frequency Laplace smoothing prevent disguised unknown words from crashing a spam score?",
    "shortAnswer": "Applies tiny smooth positive likelihood so no single missing word forces class probability to exact zero.",
    "explanation": "Prevents zero-product wipeouts cleanly.",
    "hint": "Keeps scoring stable even with typos.",
    "level": "Basic",
    "codeExample": "alpha=1.0"
  },
  {
    "id": "nb-t8-q13",
    "question": "Which numeric threshold creates a three-way Inbox / Promotions / Spam triage?",
    "shortAnswer": "`p < 0.45` -> Inbox; `0.45 <= p < 0.85` -> Promotions/Review; `p >= 0.85` -> Spam.",
    "explanation": "Practical multi-tier enterprise mail UI pattern.",
    "hint": "Use probabilities for confidence tiers!",
    "level": "Intermediate",
    "codeExample": "# 3-bucket threshold triage"
  },
  {
    "id": "nb-t8-q14",
    "question": "In SMS spam datasets (UCI SMS Spam Collection), why does `BernoulliNB` often rival `MultinomialNB`?",
    "shortAnswer": "160-character SMS messages rarely repeat trigger words multiple times, making binary presence + absence clues highly informative.",
    "explanation": "Short-text empirical pattern.",
    "hint": "Word repetition is rare in tiny texts.",
    "level": "Intermediate",
    "codeExample": "BernoulliNB(alpha=0.5)"
  },
  {
    "id": "nb-t8-q15",
    "question": "What feature leakage mistake happens if spam emails keep mailing-list `[SPAM-HEADER]` tags during training?",
    "shortAnswer": "Model memorizes header tag instead of email content and fails completely on live un-tagged emails!",
    "explanation": "Always audit top log-odds words for leaks.",
    "hint": "Check `feature_log_prob_` top weights!",
    "level": "Intermediate",
    "codeExample": "# Inspect top 20 weights for leaked headers"
  },
  {
    "id": "nb-t8-q16",
    "question": "Can Naive Bayes filter spam across multiple languages without rewriting hardcoded regex rules?",
    "shortAnswer": "Yes — retrain on labeled corpora in any UTF-8 language (Bengali, Hindi, English) automatically.",
    "explanation": "Statistical counts generalize across scripts.",
    "hint": "Data-driven vs brittle manual rules.",
    "level": "Basic",
    "codeExample": "# Language-agnostic statistical counting"
  },
  {
    "id": "nb-t8-q17",
    "question": "Suppose P(Spam|Email) log-odds = +2.2. Estimate approximate P(Spam|Email).",
    "shortAnswer": "σ(2.2) = 1 / (1 + e^-2.2) ≈ 1 / 1.1108 ≈ 90.0%.",
    "explanation": "e^2.2 ≈ 9, so odds 9:1 -> 90%.",
    "hint": "ln(9) ≈ 2.197 -> 9/(9+1) = 90%!",
    "level": "Intermediate",
    "codeExample": "1 / (1 + math.exp(-2.2))"
  },
  {
    "id": "nb-t8-q18",
    "question": "Why should links (`http://...`) often be normalized to domain token or `__URL__`?",
    "shortAnswer": "Every spam email carries unique random tracking URLs (`?id=98234`) that become useless OOV tokens unless generalized.",
    "explanation": "Preserving presence of external links without infinite unique query strings boosts recall!",
    "hint": "Normalize URLs & numbers into semantic placeholders!",
    "level": "Intermediate",
    "codeExample": "re.sub(r'https?://\\S+', ' __URL__ ', text)"
  },
  {
    "id": "nb-t8-q19",
    "question": "True or False: Calibration (`CalibratedClassifierCV`) improves probability cutoffs when choosing τ=0.90.",
    "shortAnswer": "True — uncalibrated NB probabilities bunch too close to 0 and 1, making calibrated cutoffs much more reliable.",
    "explanation": "Especially valuable when exact risk probabilities drive automated filtering.",
    "hint": "Calibrate before trusting exact thresholds like 0.90!",
    "level": "Advanced",
    "codeExample": "CalibratedClassifierCV(MultinomialNB(), cv=5)"
  },
  {
    "id": "nb-t8-q20",
    "question": "How do you combine sender domain counts with email body text inside one spam detector?",
    "shortAnswer": "Use `ColumnTransformer([('subject', TfidfVectorizer(), 'subj'), ('body', TfidfVectorizer(), 'body'), ('sender', OneHotEncoder(), ['domain'])])` + `ComplementNB`.",
    "explanation": "All non-negative count/TF-IDF columns unify cleanly.",
    "hint": "ColumnTransformer concatenates sparse feature matrices cleanly!",
    "level": "Intermediate",
    "codeExample": "ColumnTransformer(...) + ComplementNB()"
  },
  {
    "id": "nb-t8-q21",
    "question": "Why do `α = 0.1` or `0.5` sometimes outperform `α = 1.0` on 100k-email enterprise corpora?",
    "shortAnswer": "With massive corpora, empirical token counts are already dense, so full `+1` smooths genuine weak spam signals too aggressively.",
    "explanation": "Always grid-search α across [0.05..2.0].",
    "hint": "Less smoothing needed on huge datasets!",
    "level": "Intermediate",
    "codeExample": "alpha in [0.05, 0.1, 0.5, 1.0]"
  },
  {
    "id": "nb-t8-q22",
    "question": "What happens if training Ham contains 500 newsletters yet user starts receiving GitHub notifications never seen in training?",
    "shortAnswer": "Unseen technical words skip OOV while shared terms guide priors; user 'Not Spam' feedback updates via `partial_fit()`.",
    "explanation": "Continuous feedback adapts smoothly.",
    "hint": "OOV safe + online updates.",
    "level": "Basic",
    "codeExample": "clf.partial_fit(X_github, [0])"
  },
  {
    "id": "nb-t8-q23",
    "question": "Contrast Spam Filter latency of Naive Bayes vs Deep Transformer per incoming email.",
    "shortAnswer": "NB evaluates in <0.2ms on CPU; large Transformers need ~20-100ms or GPU batching.",
    "explanation": "NB serves millions of emails/hour on minimal hardware.",
    "hint": "Sub-millisecond CPU inference.",
    "level": "Basic",
    "codeExample": "# < 0.2ms per email scoring"
  },
  {
    "id": "nb-t8-q24",
    "question": "If a 5-word spam email has P('win'|Spam)=0.2, P('win'|Ham)=0.01, and prior P(Spam)=0.5, compute P(Spam|'win').",
    "shortAnswer": "(0.5×0.2) / (0.5×0.2 + 0.5×0.01) = 0.10 / 0.105 ≈ 95.24%.",
    "explanation": "20:1 Likelihood Ratio turns 50/50 prior into 20:1 odds.",
    "hint": "20 / 21 ≈ 95.24%!",
    "level": "Basic",
    "codeExample": "0.2 / (0.2 + 0.01)"
  },
  {
    "id": "nb-t8-q25",
    "question": "How do Topics 9 and 10 walk through Spam & Categorical Naive Bayes step by step by hand?",
    "shortAnswer": "Topic 9 solves the classic 14-row Categorical Weather table by hand, and Topic 10 works every Bag-of-Words fraction in an Email Spam calculation.",
    "explanation": "Hands-on numerical mastery for Board/University exams.",
    "hint": "Zero shortcuts—full tables shown!",
    "level": "Basic",
    "codeExample": "# Topics 9-12: complete worked numerical derivations"
  }
];

export default questions;
