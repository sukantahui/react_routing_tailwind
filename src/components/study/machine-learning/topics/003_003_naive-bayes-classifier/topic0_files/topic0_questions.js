/**
 * Topic 0: Bayes theorem
 * 25 Graded Assessment Questions (Basic to Advanced)
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "nb-t0-q1",
    "question": "Write Bayes' Theorem clearly and label all four probability terms.",
    "shortAnswer": "P(H|E) = [P(E|H)P(H)] / P(E), containing Posterior, Likelihood, Prior, and Marginal Evidence.",
    "explanation": "Reverses conditional direction using the Law of Total Probability in P(E).",
    "hint": "Posterior equals Likelihood times Prior divided by Evidence.",
    "level": "Basic",
    "codeExample": "post = (p_e_given_h * p_h) / p_e"
  },
  {
    "id": "nb-t0-q2",
    "question": "Why does Thomas Bayes' rule flip P(E|H) to P(H|E)?",
    "shortAnswer": "Training counts give forward likelihood P(symptom|class), while prediction needs reverse posterior P(class|symptom).",
    "explanation": "Forward counts are straightforward to tabulate per known class.",
    "hint": "Generative models count per class first.",
    "level": "Basic",
    "codeExample": "# Count words in Spam first, then invert to classify new email"
  },
  {
    "id": "nb-t0-q3",
    "question": "What is the Base-Rate Fallacy?",
    "shortAnswer": "Ignoring low prior prevalence P(H) and falsely assuming high sensitivity P(E|H) equals high posterior P(H|E).",
    "explanation": "False alarms outnumber true hits whenever ¬H vastly outnumbers H.",
    "hint": "Check P(E|¬H) × P(¬H)!",
    "level": "Intermediate",
    "codeExample": "# P(H)=0.01, P(E|H)=0.95, P(E|~H)=0.05 => Post ≈ 16.1%"
  },
  {
    "id": "nb-t0-q4",
    "question": "How do Bayes' numerator and denominator relate?",
    "shortAnswer": "Numerator is one class's joint probability P(H∩E); denominator sums P(C_k∩E) over all disjoint classes.",
    "explanation": "Summing all class numerators automatically recovers P(E).",
    "hint": "Sum of parts = whole evidence.",
    "level": "Basic",
    "codeExample": "p_e = sum(p_e_given_c[k] * p_c[k] for k in classes)"
  },
  {
    "id": "nb-t0-q5",
    "question": "Is Likelihood P(E|H) required to sum to 1 across classes H_1, H_2, ...?",
    "shortAnswer": "No — likelihood sums to 1 over all possible evidence E for a fixed H, NOT across hypotheses.",
    "explanation": "Posterior P(H|E) sums to 1 across hypotheses; likelihood does not.",
    "hint": "Conditioned variable sits right of the bar!",
    "level": "Intermediate",
    "codeExample": "# P(E|Spam) + P(E|Ham) != 1 in general"
  },
  {
    "id": "nb-t0-q6",
    "question": "State Bayes' Theorem in Odds form.",
    "shortAnswer": "Posterior Odds = Prior Odds × Likelihood Ratio = [P(H)/P(¬H)] × [P(E|H)/P(E|¬H)].",
    "explanation": "P(E) cancels automatically in ratios of two hypotheses.",
    "hint": "Denominator disappears in division.",
    "level": "Intermediate",
    "codeExample": "post_odds = (p_h / p_not_h) * (p_e_h / p_e_not_h)"
  },
  {
    "id": "nb-t0-q7",
    "question": "What happens if Prior P(H) = 0?",
    "shortAnswer": "Posterior P(H|E) becomes 0 permanently regardless of how strong likelihood P(E|H) is (Cromwell's Rule warning).",
    "explanation": "Zero multiplied by any likelihood remains strictly zero.",
    "hint": "Avoid hard zero priors unless truly impossible.",
    "level": "Basic",
    "codeExample": "# P(H)=0 => P(E|H)*0 = 0"
  },
  {
    "id": "nb-t0-q8",
    "question": "What does MAP (Maximum A Posteriori) stand for?",
    "shortAnswer": "Selecting the hypothesis C_k that maximizes posterior probability P(C_k | E), equivalently maximizing P(E|C_k)P(C_k).",
    "explanation": "Contrast with MLE which maximizes P(E|C_k) alone without a prior.",
    "hint": "MLE ignores priors; MAP includes priors.",
    "level": "Intermediate",
    "codeExample": "y_hat = max(classes, key=lambda c: likelihood[c] * prior[c])"
  },
  {
    "id": "nb-t0-q9",
    "question": "How does Sequential Bayesian Updating work across two independent tests?",
    "shortAnswer": "The posterior P(H|E_1) from Test 1 becomes the updated prior for Test 2.",
    "explanation": "Mathematically identical to conditioning jointly on (E_1, E_2) when conditionally independent.",
    "hint": "Yesterday's posterior is today's prior.",
    "level": "Advanced",
    "codeExample": "prior = posterior_after_test_1"
  },
  {
    "id": "nb-t0-q10",
    "question": "Calculate P(Spam|Word) if P(Spam)=0.3, P(Word|Spam)=0.6, P(Word|Ham)=0.1.",
    "shortAnswer": "(0.6×0.3) / (0.6×0.3 + 0.1×0.7) = 0.18 / 0.25 = 0.72 (72%).",
    "explanation": "TP share = 0.18, FP share = 0.07, sum = 0.25.",
    "hint": "Use exact Bayes binary ratio.",
    "level": "Intermediate",
    "codeExample": "0.18 / (0.18 + 0.07) == 0.72"
  },
  {
    "id": "nb-t0-q11",
    "question": "Can Bayes' Theorem handle three or more mutually exclusive classes?",
    "shortAnswer": "Yes — expand denominator via Law of Total Probability over all K classes: Σ_{k=1..K} P(E|C_k)P(C_k).",
    "explanation": "Multi-class Naive Bayes predicts spam vs social vs promotions identically.",
    "hint": "Sum across K disjoint classes.",
    "level": "Basic",
    "codeExample": "denom = sum(p_x_c[k] * p_c[k] for k in range(K))"
  },
  {
    "id": "nb-t0-q12",
    "question": "What happens if P(E|H) = P(E|¬H)?",
    "shortAnswer": "Likelihood Ratio equals 1, meaning evidence E is non-informative and Posterior equals Prior exactly.",
    "explanation": "Uninformative evidence leaves belief unchanged.",
    "hint": "Ratio = 1 means no shift.",
    "level": "Intermediate",
    "codeExample": "# LR=1 => Posterior == Prior"
  },
  {
    "id": "nb-t0-q13",
    "question": "Why is Bayes' Theorem central to Naive Bayes classification?",
    "shortAnswer": "Every Naive Bayes classifier evaluates P(C_k) ∏ P(x_i|C_k) directly from Bayes' Rule assuming feature independence.",
    "explanation": "Turns density estimation into simple multiplication.",
    "hint": "Naive Bayes adds independence to Bayes' Rule.",
    "level": "Basic",
    "codeExample": "# P(C|X) ~ P(C) * prod(P(x_i|C))"
  },
  {
    "id": "nb-t0-q14",
    "question": "How does Likelihood Ratio (LR+) interpret screening strength?",
    "shortAnswer": "LR+ = P(E|H) / P(E|¬H); values > 1 raise posterior odds, < 1 lower them.",
    "explanation": "LR+=10 shifts odds tenfold toward H.",
    "hint": "Higher LR+ means stronger positive evidence.",
    "level": "Advanced",
    "codeExample": "lr_plus = sensitivity / fpr"
  },
  {
    "id": "nb-t0-q15",
    "question": "What role does the Normalizing Constant P(E) play when calibrating probability outputs?",
    "shortAnswer": "Scales unnormalized class scores into valid probabilities summing to 1.0 for risk thresholds and ROC analysis.",
    "explanation": "Critical when comparing probabilities or setting rejection thresholds.",
    "hint": "Needed for `.predict_proba()`, optional for `.predict()`.",
    "level": "Intermediate",
    "codeExample": "probs = [s / sum(scores) for s in scores]"
  },
  {
    "id": "nb-t0-q16",
    "question": "What is Generative vs Discriminative classification in the context of Bayes?",
    "shortAnswer": "Generative models learn P(X|Y) and P(Y) via Bayes; discriminative models (Logistic Regression) learn P(Y|X) directly.",
    "explanation": "Naive Bayes is the classic lightweight generative classifier.",
    "hint": "Generative models model feature distribution per class.",
    "level": "Intermediate",
    "codeExample": "# NB: generative P(X|Y)P(Y) | LogReg: discriminative P(Y|X)"
  },
  {
    "id": "nb-t0-q17",
    "question": "Suppose 1,000 students take a mock screen: 100 are weak (P=0.1). Warning flags 80 weak and 90 strong. Find P(Weak|Flag).",
    "shortAnswer": "80 / (80 + 90) = 80 / 170 ≈ 47.06%.",
    "explanation": "Counts on 1,000 samples simplify Bayes into an intuitive ratio.",
    "hint": "Use frequency tree method!",
    "level": "Intermediate",
    "codeExample": "80 / (80 + 90)"
  },
  {
    "id": "nb-t0-q18",
    "question": "What does P(E) = 0 imply theoretically?",
    "shortAnswer": "Evidence E is impossible under all classes considered, leaving conditional probability P(H|E) undefined.",
    "explanation": "In ML, Laplace smoothing prevents zero P(E) for unseen words.",
    "hint": "Division by zero guard!",
    "level": "Advanced",
    "codeExample": "# Avoid 0/0 with Laplace smoothing alpha > 0"
  },
  {
    "id": "nb-t0-q19",
    "question": "In Bayes' formula, which two terms multiply to produce Joint Probability P(H ∩ E)?",
    "shortAnswer": "Likelihood P(E|H) multiplied by Prior P(H).",
    "explanation": "Symmetric definition: P(H ∩ E) = P(E|H)P(H) = P(H|E)P(E).",
    "hint": "Product Rule of Probability.",
    "level": "Basic",
    "codeExample": "joint = p_e_given_h * p_h"
  },
  {
    "id": "nb-t0-q20",
    "question": "Why must classes H_1..H_K be mutually exclusive and exhaustive in Total Probability?",
    "shortAnswer": "To prevent double-counting overlap or missing valid probability mass in denominator P(E).",
    "explanation": "Disjoint partition sums strictly to 1.",
    "hint": "Partition property!",
    "level": "Intermediate",
    "codeExample": "# sum(P(C_k)) == 1.0 and C_i ∩ C_j == empty"
  },
  {
    "id": "nb-t0-q21",
    "question": "If a uniform prior P(C_k) = 1/K is used, what does MAP reduce to?",
    "shortAnswer": "Maximum Likelihood Estimation (MLE): argmax_k P(E|C_k).",
    "explanation": "Constant 1/K factor cancels out cleanly.",
    "hint": "Equal priors turn MAP into MLE.",
    "level": "Advanced",
    "codeExample": "# Uniform priors => argmax P(E|C_k)"
  },
  {
    "id": "nb-t0-q22",
    "question": "How does strong positive evidence overcome a tiny prior?",
    "shortAnswer": "Only if the Likelihood Ratio P(E|H)/P(E|¬H) exceeds inverse Prior Odds P(¬H)/P(H).",
    "explanation": "100× prior disadvantage needs >100× likelihood ratio to cross 50%.",
    "hint": "Check Posterior Odds > 1 condition!",
    "level": "Advanced",
    "codeExample": "# Need LR > (1 - prior) / prior for P(H|E) > 0.5"
  },
  {
    "id": "nb-t0-q23",
    "question": "Which Scikit-learn parameter adjusts class priors manually?",
    "shortAnswer": "`class_prior=[...]` on `GaussianNB`, `MultinomialNB`, or `BernoulliNB` (and `fit_prior=False` for uniform priors).",
    "explanation": "Useful when training sample ratios differ from production rates.",
    "hint": "Check `fit_prior` and `class_prior`.",
    "level": "Intermediate",
    "codeExample": "GaussianNB(priors=[0.9, 0.1])"
  },
  {
    "id": "nb-t0-q24",
    "question": "State one major benefit of working with frequency counts on 1,000 individuals before equations.",
    "shortAnswer": "Eliminates confusion between P(E|H) and P(H|E) by turning decimals into concrete headcounts.",
    "explanation": "Natural frequency framing reduces human base-rate error dramatically.",
    "hint": "TP and FP integer counts are crystal clear.",
    "level": "Basic",
    "codeExample": "# 1000 samples -> 20 sick -> 19 TP, 49 FP"
  },
  {
    "id": "nb-t0-q25",
    "question": "How does Bayes' Theorem connect Topics 0 through 6 of this module?",
    "shortAnswer": "Topic 1 builds conditional rules, Topic 2 factorizes likelihood via naive independence, Topics 3–5 study prior/likelihood/posterior, and Topic 6 integrates the full pipeline.",
    "explanation": "Every downstream step specializes Bayes' Theorem for ML.",
    "hint": "Read Bayes numerator + independence factorization.",
    "level": "Basic",
    "codeExample": "# Full roadmap anchors on Bayes Rule!"
  }
];

export default questions;
