/**
 * Topic 1: Regression vs classification
 * 25 Authentic Graded Assessment Questions
 * Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
 */

const questions = [
  {
    "id": "slr-t1-q1",
    "question": "What is the primary difference between regression and classification?",
    "answer": "Regression predicts continuous numerical quantities on a real number line, whereas classification predicts discrete categorical class labels.",
    "level": "Basic"
  },
  {
    "id": "slr-t1-q2",
    "question": "Classify these tasks: (a) House price in ₹, (b) Email Spam detection, (c) Daily rainfall in mm.",
    "answer": "(a) Regression, (b) Classification, (c) Regression.",
    "level": "Basic"
  },
  {
    "id": "slr-t1-q3",
    "question": "Which evaluation metric belongs strictly to regression: Accuracy or RMSE?",
    "answer": "RMSE (Root Mean Squared Error) belongs to regression; Accuracy is designed for discrete class labels.",
    "level": "Basic"
  },
  {
    "id": "slr-t1-q4",
    "question": "Why does a classifier draw a boundary while regression fits a trend curve?",
    "answer": "A classifier must divide input space into class regions; regression must estimate the conditional mean value at every input point.",
    "level": "Basic"
  },
  {
    "id": "slr-t1-q5",
    "question": "Is predicting student GPA (0.00 to 10.00) regression or classification?",
    "answer": "Regression, because GPA is a continuous quantitative variable with meaningful fractional differences.",
    "level": "Basic"
  },
  {
    "id": "slr-t1-q6",
    "question": "Is predicting blood group (A, B, AB, O) regression or classification?",
    "answer": "Multi-class classification, because blood groups are unordered discrete categories.",
    "level": "Basic"
  },
  {
    "id": "slr-t1-q7",
    "question": "Why is Logistic Regression actually a classification algorithm?",
    "answer": "Although it fits a linear combination inside the sigmoid function, its output represents class probability and predicts binary/multi-class labels.",
    "level": "Basic"
  },
  {
    "id": "slr-t1-q8",
    "question": "Can the same dataset support both regression and classification tasks?",
    "answer": "Yes! In a student dataset, predicting exact marks is regression while predicting 'Pass vs Fail' is classification.",
    "level": "Basic"
  },
  {
    "id": "slr-t1-q9",
    "question": "Why shouldn't Accuracy be used to judge a salary regressor?",
    "answer": "Continuous predictions like ₹4,85,120 vs ₹4,85,000 are close in business value yet register 0% exact-match accuracy.",
    "level": "Basic"
  },
  {
    "id": "slr-t1-q10",
    "question": "What happens when you bin continuous marks into grades before training?",
    "answer": "You convert a regression problem into classification, losing fine-grained information about whether someone scored 61 or 79 inside Grade B.",
    "level": "Basic"
  },
  {
    "id": "slr-t1-q11",
    "question": "How does training a regressor first and thresholding afterward often outperform direct binary classification?",
    "answer": "Continuous targets retain richer gradient signal about margin of safety (e.g. scoring 85 vs 61 both mean Pass, yet contain very different evidence).",
    "level": "Intermediate"
  },
  {
    "id": "slr-t1-q12",
    "question": "Why is fitting Linear Regression to binary targets {0, 1} problematic?",
    "answer": "Predicted values can fall below 0 or above 1 (violating probability axioms), and extreme high-confidence points shift the slope disproportionately.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t1-q13",
    "question": "What loss function replaces MSE in classification?",
    "answer": "Binary or Categorical Cross-Entropy (Log Loss), which properly penalizes confident wrong probabilities.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t1-q14",
    "question": "Where do ordinal variables like {1: Poor, 2: Fair, 3: Good, 4: Excellent} sit?",
    "answer": "They occupy a middle ground: ordered classes where ordinal classification or regression approximations may be tested depending on spacing assumptions.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t1-q15",
    "question": "How do regression trees and classification trees differ in splitting criteria?",
    "answer": "Regression trees split to minimize leaf variance (MSE), while classification trees split to maximize purity (Gini or Entropy).",
    "level": "Intermediate"
  },
  {
    "id": "slr-t1-q16",
    "question": "Why does linear regression fail catastrophically on nominal multi-class integer IDs {0,1,2}?",
    "answer": "Minimizing squared error assumes class 1 is literally halfway between class 0 and class 2, injecting artificial ordering.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t1-q17",
    "question": "Contrast Mean Absolute Error (MAE) with Cross-Entropy conceptually.",
    "answer": "MAE measures linear distance on an unbounded numeric axis; Cross-Entropy measures surprise/divergence between categorical probability distributions.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t1-q18",
    "question": "In a medical test, when is a regression prediction safer than a bare classification label?",
    "answer": "Predicting exact blood glucose level in mg/dL lets clinicians see proximity to danger zones (e.g., 124 vs 180) rather than hiding severity behind 'Diabetic'.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t1-q19",
    "question": "Can K-Nearest Neighbors (KNN) perform both regression and classification?",
    "answer": "Yes — KNN classification takes a majority class vote among k neighbors, while KNN regression averages their continuous target values.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t1-q20",
    "question": "What visual plot suits regression vs classification best on a single feature X?",
    "answer": "A scatter plot (X vs Y) with a fitted line suits regression, while class-colored rugs/boxplots or probability curves suit classification.",
    "level": "Intermediate"
  },
  {
    "id": "slr-t1-q21",
    "question": "Explain how Bayes optimal decision theory unifies classification and regression.",
    "answer": "Both minimize expected loss under posterior P(Y|X): squared loss yields the posterior mean E[Y|X] (regression), while 0-1 loss yields argmax P(Y=c|X) (classification).",
    "level": "Advanced"
  },
  {
    "id": "slr-t1-q22",
    "question": "Under what noise model does Linear Regression coincide mathematically with Maximum Likelihood?",
    "answer": "Under Gaussian conditional noise Y | X ~ N(w^T x, σ²), maximizing log-likelihood is strictly equivalent to minimizing Sum of Squared Errors.",
    "level": "Advanced"
  },
  {
    "id": "slr-t1-q23",
    "question": "Compare asymmetric business cost handling in regression vs classification.",
    "answer": "Classification alters decision probability thresholds or class weights, whereas regression replaces symmetric squared loss with quantile/pinball loss.",
    "level": "Advanced"
  },
  {
    "id": "slr-t1-q24",
    "question": "Why might converting an imbalanced continuous problem into classification worsen calibration?",
    "answer": "Rare tail thresholds create severe class imbalance where classifiers bias toward the majority bin unless calibrated.",
    "level": "Advanced"
  },
  {
    "id": "slr-t1-q25",
    "question": "How does regression calibration differ from classifier probability calibration?",
    "answer": "Regression checks residual normality/homoscedasticity and coverage of prediction intervals; classifiers verify predicted probabilities match empirical frequencies.",
    "level": "Advanced"
  }
];

export default questions;
