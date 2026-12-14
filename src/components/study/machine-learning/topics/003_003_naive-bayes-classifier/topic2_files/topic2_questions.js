/**
 * Topic 2: Naive Bayes assumption
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "nb-t2-q1",
    "question": "State the Naive Bayes assumption precisely.",
    "shortAnswer": "Each feature x_i is conditionally independent of every other feature x_j given class label C.",
    "explanation": "Mathematically P(X|C) = ∏ P(x_i|C).",
    "hint": "Conditioned on C, not marginally independent!",
    "level": "Basic",
    "codeExample": "prod(P(x_i | C) for x_i in X)"
  },
  {
    "id": "nb-t2-q2",
    "question": "How many parameters does Full Joint Bayes require for 10 binary features vs Naive Bayes per class?",
    "shortAnswer": "Full Joint: 2^10 − 1 = 1,023 parameters; Naive Bayes: only 10 parameters.",
    "explanation": "Linear O(d) growth avoids exponential combinatorial explosion.",
    "hint": "Check 2^d - 1 vs d.",
    "level": "Basic",
    "codeExample": "(2**10) - 1 == 1023"
  },
  {
    "id": "nb-t2-q3",
    "question": "What is the Zero-Frequency Problem?",
    "shortAnswer": "When a single test feature never appeared with Class C in training, P(x_j|C)=0 wipes out the entire class likelihood product.",
    "explanation": "Zero absorbs every strong positive vote multiplied alongside it.",
    "hint": "a * b * 0 == 0!",
    "level": "Basic",
    "codeExample": "# Need alpha > 0 smoothing!"
  },
  {
    "id": "nb-t2-q4",
    "question": "Write the Laplace smoothing formula for vocabulary size V.",
    "shortAnswer": "P(w|C) = (count(w,C) + 1) / (N_C + V).",
    "explanation": "Adding 1 per vocab token adds V to the total denominator so sums still equal 1.",
    "hint": "Add 1 on top, V below.",
    "level": "Basic",
    "codeExample": "(count + 1) / (N_c + V)"
  },
  {
    "id": "nb-t2-q5",
    "question": "Differentiate Laplace smoothing from Lidstone smoothing.",
    "shortAnswer": "Laplace fixes α = 1; Lidstone generalizes α to any positive constant (often 0 < α < 1).",
    "explanation": "In sklearn, `alpha=1.0` defaults to Laplace.",
    "hint": "Laplace is α=1 special case.",
    "level": "Intermediate",
    "codeExample": "MultinomialNB(alpha=0.5) # Lidstone"
  },
  {
    "id": "nb-t2-q6",
    "question": "Why can Naive Bayes still achieve high classification accuracy when independence fails?",
    "shortAnswer": "Decision boundaries depend only on which class achieves highest argmax score, not exact probability calibration.",
    "explanation": "Correlated likelihood inflation often preserves the winning class rank.",
    "hint": "Rank order survives magnitude distortion!",
    "level": "Intermediate",
    "codeExample": "# 0.99 vs 0.82 still selects Class 1 correctly"
  },
  {
    "id": "nb-t2-q7",
    "question": "Why does duplicating a single feature hurt Naive Bayes?",
    "shortAnswer": "Conditional independence squares that feature's likelihood contribution, over-weighting it twofold vs all other features.",
    "explanation": "One reason feature collinearity degrades NB calibration.",
    "hint": "P(x|C) * P(x|C) doubles log-odds!",
    "level": "Intermediate",
    "codeExample": "# Drop Salary_INR if Salary_USD exists!"
  },
  {
    "id": "nb-t2-q8",
    "question": "When does Naive Bayes produce optimal Bayes error despite dependence?",
    "shortAnswer": "When feature log-likelihoods happen to align cleanly or dependencies balance evenly across competing classes (Domingos & Pazzani 1997).",
    "explanation": "Explains why Naive Bayes thrives empirically on real NLP benchmarks.",
    "hint": "0-1 loss cares only about sign/rank.",
    "level": "Advanced",
    "codeExample": "# Domingos & Pazzani optimality condition"
  },
  {
    "id": "nb-t2-q9",
    "question": "What denominator change is needed when smoothing a 3-category feature (Outlook ∈ {Sunny, Overcast, Rain}) vs text vocab?",
    "shortAnswer": "Use `K_i = 3` (distinct feature categories), NOT full text vocabulary V: `(count + α)/(count(C) + 3α)`.",
    "explanation": "Ensures probabilities across the 3 Outlook values sum to 1.",
    "hint": "Sum over categories of THIS attribute!",
    "level": "Intermediate",
    "codeExample": "(0 + 1) / (5 + 1*3) = 1/8"
  },
  {
    "id": "nb-t2-q10",
    "question": "What happens if Laplace α is set extremely large (e.g., α = 10000)?",
    "shortAnswer": "Every likelihood collapses toward uniform 1/V, destroying all signal learned from data (High Bias underfitting).",
    "explanation": "Massive pseudocounts drown out real empirical frequencies.",
    "hint": "α acts like strong uniform regularization!",
    "level": "Intermediate",
    "codeExample": "# (count + 10000)/(N + 10000*V) -> 1/V"
  },
  {
    "id": "nb-t2-q11",
    "question": "Does the Naive assumption say P(X_1, X_2) = P(X_1)P(X_2) marginally?",
    "shortAnswer": "No — only GIVEN class Y! Marginally, X_1 and X_2 usually remain correlated through Y.",
    "explanation": "Words 'free' and 'prize' appear together across all emails because Spam generates both.",
    "hint": "Watch for `| Y`!",
    "level": "Intermediate",
    "codeExample": "# Marginal correlation exists; conditional given Y vanishes"
  },
  {
    "id": "nb-t2-q12",
    "question": "How does sklearn handle `alpha=0` if requested?",
    "shortAnswer": "Warns about tiny numerical clipping (`_ALPHA_MIN = 1e-10`) or throws zero-probability issues if unsmoothed.",
    "explanation": "True zero risks log(0) = -inf.",
    "hint": "Keep α > 0 cleanly.",
    "level": "Basic",
    "codeExample": "MultinomialNB(alpha=1.0)"
  },
  {
    "id": "nb-t2-q13",
    "question": "Why are Naive Bayes and Logistic Regression mathematically linked in binary classification?",
    "shortAnswer": "Both produce a linear decision boundary w·x + b = 0 in log-odds space under exponential-family/Gaussian-equal-variance distributions!",
    "explanation": "Naive Bayes fits generative parameters quickly; LogReg fits discriminative w directly.",
    "hint": "Generative-Discriminative pair!",
    "level": "Advanced",
    "codeExample": "# Equal-variance GaussianNB boundary is linear!"
  },
  {
    "id": "nb-t2-q14",
    "question": "Between Naive Bayes and Logistic Regression, which learns faster on tiny datasets (n=30)?",
    "shortAnswer": "Naive Bayes converges with fewer samples O(log d) vs O(d) for Logistic Regression when independence holds fairly well.",
    "explanation": "Ng & Jordan (2001) classic finding.",
    "hint": "NB hits asymptote faster on small N; LogReg wins on large N.",
    "level": "Advanced",
    "codeExample": "# Small N -> NB; Large N -> LogReg"
  },
  {
    "id": "nb-t2-q15",
    "question": "Given Overcast|No = 0 out of 5 No rows, compute smoothed P(Overcast|No) with α=1 and 3 Outlook types.",
    "shortAnswer": "(0 + 1) / (5 + 1×3) = 1/8 = 0.125.",
    "explanation": "Sum across Sunny, Overcast, Rain becomes (4+1+3)/8 = 1.0.",
    "hint": "Divide by 5+3=8.",
    "level": "Intermediate",
    "codeExample": "(0 + 1) / (5 + 3)"
  },
  {
    "id": "nb-t2-q16",
    "question": "How does Bag-of-Words represent text under the Naive assumption?",
    "shortAnswer": "Discards word grammar/order entirely—treating each position/token occurrence as drawn independently given class.",
    "explanation": "'Free prize now' and 'Now prize free' share identical Bag-of-Words features.",
    "hint": "Order-blind word multiset!",
    "level": "Basic",
    "codeExample": "CountVectorizer()"
  },
  {
    "id": "nb-t2-q17",
    "question": "How does Bigram TF-IDF relax strict unigram independence slightly?",
    "shortAnswer": "Captures adjacent 2-word phrases ('not good') as single compound tokens while keeping Naive Bayes speed.",
    "explanation": "Great accuracy boost for sentiment negation.",
    "hint": "ngram_range=(1, 2).",
    "level": "Intermediate",
    "codeExample": "CountVectorizer(ngram_range=(1, 2))"
  },
  {
    "id": "nb-t2-q18",
    "question": "Why is Naive Bayes extraordinarily fast to train (`O(N·d)`)?",
    "shortAnswer": "Requires only ONE single pass counting features per class—zero iterative epochs or matrix inversions!",
    "explanation": "Scales cleanly to millions of emails and streaming online updates (`partial_fit`).",
    "hint": "Single counting pass!",
    "level": "Basic",
    "codeExample": "nb.partial_fit(X_batch, y_batch, classes=[0,1])"
  },
  {
    "id": "nb-t2-q19",
    "question": "What is `partial_fit()` in Scikit-learn Naive Bayes?",
    "shortAnswer": "Out-of-core incremental learning method updating class/feature counts batch by batch without loading entire datasets in RAM.",
    "explanation": "Powered by additive counts in Naive Bayes.",
    "hint": "Additive sufficient statistics!",
    "level": "Intermediate",
    "codeExample": "clf.partial_fit(X_new, y_new)"
  },
  {
    "id": "nb-t2-q20",
    "question": "What does `GaussianNB` smooth instead of integer counts?",
    "shortAnswer": "Adds `var_smoothing` (tiny fraction of max feature variance, default 1e-9) to every Gaussian variance σ² so zero variance never divides by zero.",
    "explanation": "Gaussian equivalent of Laplace smoothing!",
    "hint": "Prevents zero variance division error.",
    "level": "Advanced",
    "codeExample": "GaussianNB(var_smoothing=1e-9)"
  },
  {
    "id": "nb-t2-q21",
    "question": "If a new test word was NEVER seen in ANY training class (`w not in Vocab`), what should happen?",
    "shortAnswer": "Skip/ignore out-of-vocabulary (OOV) words during prediction so they don't unfairly distort known words.",
    "explanation": "`CountVectorizer` drops unseen test tokens automatically.",
    "hint": "OOV tokens carry zero learned signal.",
    "level": "Intermediate",
    "codeExample": "# Ignore words absent from training vocabulary V"
  },
  {
    "id": "nb-t2-q22",
    "question": "Can missing feature values (`NaN`) at test time be skipped naturally in Naive Bayes?",
    "shortAnswer": "Yes — simply omit that feature term P(x_missing | C) from every class product cleanly without imputation!",
    "explanation": "Each class multiplies only the available observed features.",
    "hint": "Natural marginalization over missing coordinate!",
    "level": "Advanced",
    "codeExample": "# Omit NaN features cleanly across all classes"
  },
  {
    "id": "nb-t2-q23",
    "question": "Why is Naive Bayes called 'embarrassingly parallel'?",
    "shortAnswer": "Class counts per shard map-reduce linearly by simple integer summation across distributed nodes.",
    "explanation": "Ideal for large distributed log/document pipelines.",
    "hint": "Counts add cleanly across servers!",
    "level": "Advanced",
    "codeExample": "total_counts = shard1_counts + shard2_counts"
  },
  {
    "id": "nb-t2-q24",
    "question": "Does standardizing features (`StandardScaler`) change `GaussianNB` decision accuracy?",
    "shortAnswer": "Mathematically NO—linear rescaling shifts μ and σ equally per class, leaving standardized Gaussian exponent unchanged!",
    "explanation": "Scale-invariant per coordinate! (Though numerical stability benefits slightly.)",
    "hint": "(x-μ)/σ is shift & scale invariant!",
    "level": "Advanced",
    "codeExample": "# ((a*x+b) - (a*mu+b)) / (a*sigma) == (x - mu)/sigma"
  },
  {
    "id": "nb-t2-q25",
    "question": "When would you choose Logistic Regression or Tree Ensembles OVER Naive Bayes?",
    "shortAnswer": "When complex feature interactions (XOR logic, non-linear combinations) dominate prediction and N is plentiful.",
    "explanation": "Independent factorizers cannot natively express XOR intersections like (A AND ¬B) OR (¬A AND B).",
    "hint": "Naive Bayes struggles on XOR logic!",
    "level": "Intermediate",
    "codeExample": "# XOR cannot be solved by linear log-odds Naive Bayes"
  }
];

export default questions;
