/**
 * Topic 10: Worked Example 2: Email spam classification
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "nb-t10-q1",
    "question": "In Worked Example 2, why is `P(Spam) = 2/5` while Spam's word denominator uses `7 + |V|` instead of `2 + |V|`?",
    "shortAnswer": "Priors measure probability of selecting a Spam DOCUMENT (`2/5`); likelihoods measure drawing a word from Spam's 7-word bag.",
    "explanation": "Mixing document count and word count breaks Σ P(w|Spam) = 1.",
    "hint": "Emails vs word slots!",
    "level": "Basic",
    "codeExample": "prior = 2/5; word_denom = 7 + len(vocab)"
  },
  {
    "id": "nb-t10-q2",
    "question": "Why does shared Vocabulary V stay identical inside BOTH Spam and Ham denominators?",
    "shortAnswer": "Both classes must define valid probability distributions over the SAME universe V of training words.",
    "explanation": "Ensures Laplace smoothing spreads mass evenly across all known tokens.",
    "hint": "One shared dictionary V.",
    "level": "Intermediate",
    "codeExample": "vocab = set(words_spam) | set(words_ham)"
  },
  {
    "id": "nb-t10-q3",
    "question": "Compute `U(Spam)` and `U(Ham)` numerically when `|V|=10` for test `'win free'`, N_spam=7, N_ham=9, c_spam(win)=1, c_spam(free)=2, c_ham=0, Priors 2/5 & 3/5.",
    "shortAnswer": "U(Spam)=(0.4)(2/17)(3/17)=0.008304; U(Ham)=(0.6)(1/19)(1/19)=0.001662 -> P(Spam)=83.3%.",
    "explanation": "Always verify exact `len(vocab)` carefully before substituting!",
    "hint": "Check actual distinct word count `|V|`!",
    "level": "Intermediate",
    "codeExample": "(0.4*(2/17)*(3/17)) / (0.4*(2/17)*(3/17) + 0.6*(1/19)*(1/19))"
  },
  {
    "id": "nb-t10-q4",
    "question": "Count unique words in the 5 emails of `topic10` lab: `{win, free, prize, claim, urgent, meeting, notes, barrackpore}`.",
    "shortAnswer": "`|V| = 8` unique words total (`Spam denom = 7+8 = 15`, `Ham denom = 9+8 = 17`)!",
    "explanation": "Listing the unique vocabulary set first prevents human miscounting!",
    "hint": "Count carefully: 8 distinct words!",
    "level": "Intermediate",
    "codeExample": "# len(vocab) == 8 in that 5-email corpus!"
  },
  {
    "id": "nb-t10-q5",
    "question": "In that exact 8-word corpus (`|V|=8`), compute `'win free ticket'`!",
    "shortAnswer": "U(Spam)=(0.4)(2/15)(3/15)=0.010667; U(Ham)=(0.6)(1/17)(1/17)=0.002076 => Spam = 83.71%!",
    "explanation": "Matches Python output cleanly.",
    "hint": "7+8=15; 9+8=17!",
    "level": "Intermediate",
    "codeExample": "0.010667 / (0.010667 + 0.002076)"
  },
  {
    "id": "nb-t10-q6",
    "question": "What happens if an email is simply `'free free free'`?",
    "shortAnswer": "Term `'free'` multiplies 3 times: `(3/15)^3` vs `(1/17)^3` -> Spam probability shoots past 96.3%!",
    "explanation": "Multinomial multiplicity amplifies repeated triggers.",
    "hint": "Cubed token ratio!",
    "level": "Basic",
    "codeExample": "0.4*(3/15)**3 vs 0.6*(1/17)**3"
  },
  {
    "id": "nb-t10-q7",
    "question": "How would Bernoulli Naive Bayes treat `'free free free'` instead?",
    "shortAnswer": "Treats `'free'` as binary `1` (appears once), and multiplies `(1 - P(w|C))` for all 7 absent vocab words!",
    "explanation": "Ignores word count > 1 and scores missing tokens.",
    "hint": "Presence + Absence!",
    "level": "Intermediate",
    "codeExample": "# Binary presence only"
  },
  {
    "id": "nb-t10-q8",
    "question": "If a word appears once in `'ticket'` (unseen in training), why does sklearn drop `'ticket'` rather than plugging `(0+1)/(15+1)`?",
    "shortAnswer": "`CountVectorizer` constructs matrix columns solely for training vocab V (`width 8`), dropping OOV terms cleanly.",
    "explanation": "Vocab stays frozen post-fit.",
    "hint": "Only columns in V exist at predict time!",
    "level": "Intermediate",
    "codeExample": "# transform() filters to known vocabulary columns"
  },
  {
    "id": "nb-t10-q9",
    "question": "What checksum proves your Spam word probability table has zero arithmetic bugs?",
    "shortAnswer": "Summing `(count(w, Spam) + α) / (N_spam + α|V|)` over all `w ∈ V` must equal exactly `1.0000`.",
    "explanation": "Catches missed words or wrong denominators immediately.",
    "hint": "Sum of distribution = 1!",
    "level": "Basic",
    "codeExample": "assert abs(sum(probs) - 1.0) < 1e-9"
  },
  {
    "id": "nb-t10-q10",
    "question": "Suppose an email contains ZERO known vocab words (`'xyz abc'`). What should `MultinomialNB` return?",
    "shortAnswer": "Pure Class Priors: Spam = 40.0%, Ham = 60.0% (Ham wins).",
    "explanation": "Empty feature vector falls back cleanly to prior.",
    "hint": "Zero known tokens -> Prior only!",
    "level": "Basic",
    "codeExample": "# Falls back to [0.60, 0.40]"
  },
  {
    "id": "nb-t10-q11",
    "question": "Compute Spam Log-Odds for the single word `'barrackpore'` given `c_spam=0, N_s=7, c_ham=2, N_h=9, V=8, α=1`.",
    "shortAnswer": "ln( (1/15) / (3/17) ) = ln(17/45) = ln(0.378) ≈ −0.973 (Strongly Ham).",
    "explanation": "Negative log-odds favors Ham.",
    "hint": "Compare 1/15 vs 3/17.",
    "level": "Intermediate",
    "codeExample": "math.log((1/15)/(3/17))"
  },
  {
    "id": "nb-t10-q12",
    "question": "What happens if Laplace smoothing `α` changes from `1.0` to `0.5` on `'win free'`?",
    "shortAnswer": "P(free|Spam)=(2.5)/(7+4)=0.227 vs P(free|Ham)=(0.5)/(9+4)=0.0385 — giving Spam an even sharper lead!",
    "explanation": "Smaller α trusts observed contrast sharper.",
    "hint": "Lower α sharpens contrast against unseen class counts!",
    "level": "Advanced",
    "codeExample": "worked_spam_solve('win free', alpha=0.5)"
  },
  {
    "id": "nb-t10-q13",
    "question": "When could `α = 0.0` blow up on `'win free'`?",
    "shortAnswer": "Ham gets `P(win|Ham) = 0/9 = 0`, collapsing Ham score to 0.0 and failing on mixed unseen words like `'win barrackpore'`!",
    "explanation": "Even a clearly Ham word `'barrackpore'` cannot rescue Ham if `'win'` equals 0!",
    "hint": "Single zero wipes out strong Ham tokens!",
    "level": "Basic",
    "codeExample": "# Without alpha, 'win barrackpore meeting notes' gets Ham=0!"
  },
  {
    "id": "nb-t10-q14",
    "question": "Verify why `'win barrackpore meeting notes'` SHOULD be Ham yet gets P(Ham)=0 if α=0.",
    "shortAnswer": "Because `count('win', Ham)=0` makes `0 × (3/9) × (2/9) × (1/9) = 0.000`!",
    "explanation": "Shows exact harm of α=0 on borderline legit emails.",
    "hint": "Multiplication by zero annihilates Ham evidence!",
    "level": "Intermediate",
    "codeExample": "# With alpha=1: Ham wins easily; with alpha=0: Spam steals it!"
  },
  {
    "id": "nb-t10-q15",
    "question": "What happens if training emails were deduplicated to binary word sets BEFORE training MultinomialNB?",
    "shortAnswer": "Turns word frequency counts per document into presence-only counts (document frequency weighting)—sometimes helpful on bloated emails.",
    "explanation": "Called Boolean Multinomial Naive Bayes (`binary=True` in `CountVectorizer`).",
    "hint": "Try `CountVectorizer(binary=True)` + `MultinomialNB`!",
    "level": "Advanced",
    "codeExample": "CountVectorizer(binary=True)"
  },
  {
    "id": "nb-t10-q16",
    "question": "Why do exams often test small 4–6 email tables rather than real 10,000-email tables?",
    "shortAnswer": "Allows complete closed-form verification of `P(C)`, `N_C`, `|V|`, `α`, and normalization by hand in 10 minutes.",
    "explanation": "Every principle scales identically to 1,000,000 emails.",
    "hint": "Same algebra regardless of corpus size!",
    "level": "Basic",
    "codeExample": "# Exact same math for N=5 or N=5,000,000"
  },
  {
    "id": "nb-t10-q17",
    "question": "Compare `sum(tokens)` in Spam vs `len(vocab)` when emails grow very long.",
    "shortAnswer": "`N_spam` grows linearly with corpus size while `|V|` grows sublinearly (Heaps' Law).",
    "explanation": "So `α·|V|` smoothing term becomes gentler as data grows.",
    "hint": "Laplace impact fades gracefully at large N!",
    "level": "Advanced",
    "codeExample": "# Heaps' Law: |V| ~ N^beta"
  },
  {
    "id": "nb-t10-q18",
    "question": "If a single email has uppercase `'WIN FREE'` while training was lowercase, what prevents total OOV failure?",
    "shortAnswer": "Consistent `.lower()` preprocessing during BOTH training and inference.",
    "explanation": "Never lowercase only train without lowercasing test!",
    "hint": "Uniform preprocessing inside Pipeline!",
    "level": "Basic",
    "codeExample": "query.lower().split()"
  },
  {
    "id": "nb-t10-q19",
    "question": "What does `clf.class_count_` report in Sklearn `MultinomialNB`?",
    "shortAnswer": "Number of training DOCUMENTS per class (`[3.0, 2.0]`), whereas `clf.feature_count_.sum(axis=1)` equals total word tokens (`[9.0, 7.0]`)!",
    "explanation": "Great diagnostic sanity check.",
    "hint": "Doc counts vs word sum!",
    "level": "Intermediate",
    "codeExample": "clf.class_count_, clf.feature_count_.sum(axis=1)"
  },
  {
    "id": "nb-t10-q20",
    "question": "Compute Spam and Ham log-probabilities for `'urgent claim'` cleanly (`V=8, N_s=7, N_h=9`).",
    "shortAnswer": "ln(0.4) + 2·ln(2/15) ≈ -4.946 vs ln(0.6) + 2·ln(2/17) ≈ -4.791 -> Ham edges out (53.9% vs 46.1%)!",
    "explanation": "Equal word occurrences (`1` each) leave priors to settle the balance.",
    "hint": "Equal counts favor higher prior (Ham 3/5 > Spam 2/5)!",
    "level": "Intermediate",
    "codeExample": "worked_spam_solve('urgent claim')"
  },
  {
    "id": "nb-t10-q21",
    "question": "Notice why in `'urgent claim'`, Spam's word fraction `(2/15 = 0.133)` is actually HIGHER than Ham's `(2/17 = 0.118)`, yet Ham wins!",
    "shortAnswer": "Ham's Prior advantage `0.6 / 0.4 = 1.50×` outweighs Spam's slight word-length denominator edge `(17/15)^2 = 1.28×`!",
    "explanation": "Shows prior × likelihood interplay in action!",
    "hint": "1.50 > 1.28!",
    "level": "Advanced",
    "codeExample": "0.4*(2/15)**2 < 0.6*(2/17)**2"
  },
  {
    "id": "nb-t10-q22",
    "question": "What should you double-check first if your hand Spam posterior adds to 0.08 instead of 1.00?",
    "shortAnswer": "Check whether you forgot the final normalization step `score / (score_spam + score_ham)`!",
    "explanation": "Raw joint scores aren't posteriors until normalized.",
    "hint": "Always divide by sum!",
    "level": "Basic",
    "codeExample": "p_s = u_s / (u_s + u_h)"
  },
  {
    "id": "nb-t10-q23",
    "question": "Does Scikit-learn's `MultinomialNB` discard unseen OOV words identically to our Pure Python lab?",
    "shortAnswer": "Yes — `CountVectorizer.transform()` only counts tokens present in `vectorizer.vocabulary_`.",
    "explanation": "100% consistent behavior.",
    "hint": "Same mathematics underneath.",
    "level": "Basic",
    "codeExample": "CountVectorizer().fit(docs)"
  },
  {
    "id": "nb-t10-q24",
    "question": "How do you store the trained spam filter concisely without keeping raw training emails?",
    "shortAnswer": "Save only `vocab`, `class_log_prior` (2 floats), and `feature_log_prob` (2×8 floats)!",
    "explanation": "Tiny JSON dictionary scores new emails offline instantly.",
    "hint": "18 floats replace entire email archive!",
    "level": "Basic",
    "codeExample": "# Compact dictionary deployment"
  },
  {
    "id": "nb-t10-q25",
    "question": "How does Worked Example 3 extend this categorical/text pattern to Student Continuous + Categorical features?",
    "shortAnswer": "Topic 11 solves Student Grade/Pass classification mixing discrete habits with continuous Mock Exam scores via Gaussian Likelihood!",
    "explanation": "Moves from discrete words to continuous bell curves.",
    "hint": "Enter GaussianNB + Mixed Student Tables!",
    "level": "Basic",
    "codeExample": "# Next: Topic 11 Student Classification"
  }
];

export default questions;
