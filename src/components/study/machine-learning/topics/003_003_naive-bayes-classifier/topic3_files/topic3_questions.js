/**
 * Topic 3: Prior probability
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "nb-t3-q1",
    "question": "What does Prior Probability P(C_k) represent conceptually?",
    "shortAnswer": "Expected probability of observing Class C_k before examining any input features.",
    "explanation": "Reflects overall baseline population ratio.",
    "hint": "Pre-evidence belief!",
    "level": "Basic",
    "codeExample": "prior = class_count / total_samples"
  },
  {
    "id": "nb-t3-q2",
    "question": "Compute empirical priors for 35 Yes, 15 No records.",
    "shortAnswer": "P(Yes) = 35/50 = 0.70, P(No) = 15/50 = 0.30.",
    "explanation": "Sum equals 1.00.",
    "hint": "Divide class totals by 50.",
    "level": "Basic",
    "codeExample": "35/50, 15/50"
  },
  {
    "id": "nb-t3-q3",
    "question": "What happens in Naive Bayes when an email has neutral evidence (P(x|Spam) == P(x|Ham))?",
    "shortAnswer": "The class with larger Prior Probability wins automatically.",
    "explanation": "Equal likelihood factors cancel out cleanly.",
    "hint": "Tie breaks in favor of prior!",
    "level": "Basic",
    "codeExample": "# P(x|C1)==P(x|C0) => predict higher prior"
  },
  {
    "id": "nb-t3-q4",
    "question": "Explain sklearn's `fit_prior=False` option.",
    "shortAnswer": "Replaces empirical proportions N_k/N with uniform prior 1/K across all K classes.",
    "explanation": "Stops dataset sampling imbalance from biasing predictions.",
    "hint": "Uniform 1/K fallback!",
    "level": "Intermediate",
    "codeExample": "MultinomialNB(fit_prior=False)"
  },
  {
    "id": "nb-t3-q5",
    "question": "How do `priors` in `GaussianNB` vs `class_prior` in `MultinomialNB` differ?",
    "shortAnswer": "Same role with slightly different argument names (`priors` in GaussianNB, `class_prior` in MultinomialNB/BernoulliNB).",
    "explanation": "Common exam & coding trivia in sklearn.",
    "hint": "Check sklearn docs signature!",
    "level": "Intermediate",
    "codeExample": "GaussianNB(priors=[0.8, 0.2])"
  },
  {
    "id": "nb-t3-q6",
    "question": "In log-probability scoring, what geometric role does `log P(C_k)` play?",
    "shortAnswer": "Acts directly as the scalar bias/intercept offset added to the sum of feature log-likelihoods.",
    "explanation": "Shifts the hyperplane away from equal split.",
    "hint": "Equivalent to `b` in `w·x + b`!",
    "level": "Intermediate",
    "codeExample": "score = np.log(prior) + log_likelihood_sum"
  },
  {
    "id": "nb-t3-q7",
    "question": "Why shouldn't a fraud classifier trained on oversampled 50/50 data keep 0.50 priors in live banking?",
    "shortAnswer": "Live fraud happens at ~0.1%–1%; a 0.50 prior inflates false positive card blocks wildly.",
    "explanation": "Base-rate mismatch harms Precision.",
    "hint": "Adjust priors to live prevalence!",
    "level": "Intermediate",
    "codeExample": "GaussianNB(priors=[0.99, 0.01])"
  },
  {
    "id": "nb-t3-q8",
    "question": "What is Cromwell's Rule regarding priors?",
    "shortAnswer": "Never assign exact prior 0 or 1 to empirically uncertain hypotheses, since no finite evidence can revise a zero prior.",
    "explanation": "Multiplication by zero cannot be recovered.",
    "hint": "Keep priors strictly inside (0, 1).",
    "level": "Advanced",
    "codeExample": "# 0 * 999999 == 0"
  },
  {
    "id": "nb-t3-q9",
    "question": "Why can Naive Bayes adapt to Label/Prior Shift faster than Discriminative Logistic Regression?",
    "shortAnswer": "P(X|Y) stays stable under label shift; updating `P(Y)` fixes Naive Bayes immediately without gradient optimization.",
    "explanation": "Major deployment advantage of generative models.",
    "hint": "Generative decoupling of P(Y) and P(X|Y).",
    "level": "Advanced",
    "codeExample": "# Update prior only, keep likelihood matrix!"
  },
  {
    "id": "nb-t3-q10",
    "question": "Verify whether empirical priors sum to 1 for K mutually exclusive classes.",
    "shortAnswer": "Yes, Σ (N_k / N) = N / N = 1.0.",
    "explanation": "Every training observation holds exactly one label.",
    "hint": "Sum of parts = N.",
    "level": "Basic",
    "codeExample": "sum(class_counts.values()) == len(y)"
  },
  {
    "id": "nb-t3-q11",
    "question": "When does MLE agree exactly with MAP?",
    "shortAnswer": "When all candidate classes share equal uniform priors P(C_k) = 1/K.",
    "explanation": "Uniform prior contributes zero differential preference.",
    "hint": "Uniform prior -> argmax P(X|C).",
    "level": "Intermediate",
    "codeExample": "# Equal priors => argmax Likelihood"
  },
  {
    "id": "nb-t3-q12",
    "question": "Suppose training data has 900 Class A and 100 Class B, what is log-prior difference log P(A) − log P(B)?",
    "shortAnswer": "ln(0.9) − ln(0.1) = ln(9) ≈ +2.197 natural log units.",
    "explanation": "Class B must overcome a +2.20 nat feature log-likelihood gap just to catch up.",
    "hint": "ln(0.9 / 0.1) = ln(9).",
    "level": "Intermediate",
    "codeExample": "math.log(9) # 2.1972"
  },
  {
    "id": "nb-t3-q13",
    "question": "What sklearn attribute stores learned log priors after `.fit()`?",
    "shortAnswer": "`model.class_log_prior_` (in MultinomialNB/BernoulliNB) and `model.class_prior_` (in GaussianNB).",
    "explanation": "Handy for auditing what baseline distribution the model memorized.",
    "hint": "Inspect attributes ending with underscore `_`.",
    "level": "Intermediate",
    "codeExample": "print(clf.class_log_prior_)"
  },
  {
    "id": "nb-t3-q14",
    "question": "How can minority class recall be boosted in Naive Bayes without resampling data?",
    "shortAnswer": "Increase minority class prior slightly or lower prediction probability threshold below 0.5.",
    "explanation": "Shifts log-prior headstart toward sensitive minority detection.",
    "hint": "Compare cost of FN vs FP!",
    "level": "Intermediate",
    "codeExample": "probs[:, 1] >= 0.30"
  },
  {
    "id": "nb-t3-q15",
    "question": "Does standard stratified k-fold CV keep class priors identical across folds?",
    "shortAnswer": "Yes! `StratifiedKFold` preserves exact class ratios N_k/N inside every fold.",
    "explanation": "Critical when rare classes could otherwise disappear from small splits.",
    "hint": "Use StratifiedKFold on imbalanced targets.",
    "level": "Basic",
    "codeExample": "StratifiedKFold(n_splits=5)"
  },
  {
    "id": "nb-t3-q16",
    "question": "Can prior probability ever depend on input features X?",
    "shortAnswer": "No — by definition, prior P(C) exists strictly BEFORE seeing features X.",
    "explanation": "Once X enters the equation, it becomes Posterior P(C|X).",
    "hint": "Prior precedes data!",
    "level": "Basic",
    "codeExample": "# P(C) has no X!"
  },
  {
    "id": "nb-t3-q17",
    "question": "Why might seasonal spam filters update priors weekly?",
    "shortAnswer": "Promotional/festival phishing surges (e.g. Puja sales in Kolkata) alter base Spam rate even if trigger keywords remain similar.",
    "explanation": "Tracking rolling class prevalence preserves calibration.",
    "hint": "Seasonal base-rate drift.",
    "level": "Intermediate",
    "codeExample": "# Rolling window prior estimate"
  },
  {
    "id": "nb-t3-q18",
    "question": "Compute posterior if Prior(Pass)=0.8, Prior(Fail)=0.2, Likelihood(StudyLow|Pass)=0.1, Likelihood(StudyLow|Fail)=0.6.",
    "shortAnswer": "Score(Pass)=0.08, Score(Fail)=0.12 => P(Fail|Low)=0.12/0.20 = 60%.",
    "explanation": "Strong likelihood ratio (6×) overcomes the 4× prior headstart.",
    "hint": "0.08 vs 0.12!",
    "level": "Intermediate",
    "codeExample": "0.12 / (0.08 + 0.12)"
  },
  {
    "id": "nb-t3-q19",
    "question": "What happens if training set contains only Class 0 (`P(C1)=0`)?",
    "shortAnswer": "Binary model collapses trivially and never predicts Class 1.",
    "explanation": "Always pass `classes=[0, 1]` and ensure representative samples exist.",
    "hint": "Check `np.unique(y_train)`!",
    "level": "Basic",
    "codeExample": "assert len(np.unique(y_train)) >= 2"
  },
  {
    "id": "nb-t3-q20",
    "question": "How does `ComplementNB` interact with class priors under heavy imbalance?",
    "shortAnswer": "Models weights using statistics from the COMPLEMENT of each class, improving accuracy on skewed multi-class text.",
    "explanation": "Specifically fixes class-imbalance bias in `MultinomialNB`.",
    "hint": "Often outperforms MultinomialNB on imbalanced text.",
    "level": "Advanced",
    "codeExample": "from sklearn.naive_bayes import ComplementNB"
  },
  {
    "id": "nb-t3-q21",
    "question": "True or False: Class Priors automatically update during `partial_fit()` batches.",
    "shortAnswer": "True — sklearn accumulates `class_count_` incrementally across `partial_fit` calls and recomputes `class_log_prior_`.",
    "explanation": "Assuming `class_prior=None`.",
    "hint": "Streaming sufficient statistics!",
    "level": "Intermediate",
    "codeExample": "clf.partial_fit(X1, y1, classes=[0,1]); clf.partial_fit(X2, y2)"
  },
  {
    "id": "nb-t3-q22",
    "question": "Why does `class_prior=[0.5, 0.5]` differ subtly from undersampling?",
    "shortAnswer": "All training samples remain intact when estimating high-precision P(X|Y) variance/word counts, while only priors are equalized.",
    "explanation": "Undersampling discards valuable feature information unnecessarily.",
    "hint": "Keep full data for P(X|Y)!",
    "level": "Advanced",
    "codeExample": "# Better: full X for likelihoods + custom priors!"
  },
  {
    "id": "nb-t3-q23",
    "question": "What is the Bayes Minimum Error decision rule?",
    "shortAnswer": "Predict argmax_k P(C_k|x), which uses true population priors to minimize overall 0-1 classification error.",
    "explanation": "No classifier can achieve lower error rate than Bayes Optimal when true distributions are known.",
    "hint": "Uses true prior P(C_k).",
    "level": "Advanced",
    "codeExample": "# Bayes optimal classifier"
  },
  {
    "id": "nb-t3-q24",
    "question": "If a 3-class medical dataset has priors [0.7, 0.2, 0.1] and a completely missing feature vector x=[], what is predicted?",
    "shortAnswer": "Class 0 with 70% probability—falling straight back to priors cleanly.",
    "explanation": "Empty evidence leaves prior untouched.",
    "hint": "Bayes with zero features returns prior!",
    "level": "Basic",
    "codeExample": "# No features => return class_prior_"
  },
  {
    "id": "nb-t3-q25",
    "question": "Summarize how Topic 3 (Prior) combines with Topic 4 (Likelihood).",
    "shortAnswer": "Prior provides the starting prevalence weight P(C_k); Likelihood multiplies it by feature-specific support P(X|C_k) to form Posterior.",
    "explanation": "Prior + Data Likelihood = Informed Posterior.",
    "hint": "Posterior ∝ Prior × Likelihood.",
    "level": "Basic",
    "codeExample": "unnorm_post = prior * likelihood"
  }
];

export default questions;
