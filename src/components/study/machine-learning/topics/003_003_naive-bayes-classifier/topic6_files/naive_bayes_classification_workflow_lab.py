"""
=============================================================================
TOPIC 6: COMPLETE NAIVE BAYES CLASSIFICATION WORKFLOW
Module: Naive Bayes Classifier (Slug: 003_003_naive-bayes-classifier)
Executable Pure-Python End-to-End Categorical + Text Classifier Engine
=============================================================================
"""

import math
from collections import Counter, defaultdict
from typing import Dict, List


class PurePythonNaiveBayes:
    """Clean, leakage-free Multinomial/Categorical NB Classifier with Laplace alpha."""

    def __init__(self, alpha: float = 1.0):
        self.alpha = alpha
        self.class_log_prior: Dict[str, float] = {}
        self.feature_log_prob: Dict[str, Dict[str, float]] = {}
        self.vocab: set = set()
        self.unknown_log_prob: Dict[str, float] = {}

    def fit(self, documents: List[List[str]], labels: List[str]) -> "PurePythonNaiveBayes":
        n_docs = len(labels)
        class_counts = Counter(labels)
        token_counts = defaultdict(Counter)
        total_tokens = Counter()

        for doc, y in zip(documents, labels):
            for tok in doc:
                self.vocab.add(tok)
                token_counts[y][tok] += 1
                total_tokens[y] += 1

        v_size = len(self.vocab)
        for c, c_cnt in class_counts.items():
            self.class_log_prior[c] = math.log(c_cnt / n_docs)
            denom = total_tokens[c] + self.alpha * v_size
            self.unknown_log_prob[c] = math.log(self.alpha / denom)
            self.feature_log_prob[c] = {
                w: math.log((token_counts[c][w] + self.alpha) / denom) for w in self.vocab
            }
        return self

    def predict_proba(self, doc: List[str]) -> Dict[str, float]:
        log_scores = {}
        for c, prior_lp in self.class_log_prior.items():
            score = prior_lp
            for tok in doc:
                if tok in self.vocab:  # OOV tokens outside training vocab ignored cleanly
                    score += self.feature_log_prob[c][tok]
            log_scores[c] = score

        max_l = max(log_scores.values())
        exps = {c: math.exp(l - max_l) for c, l in log_scores.items()}
        tot = sum(exps.values())
        return {c: val / tot for c, val in exps.items()}

    def predict(self, doc: List[str]) -> str:
        probs = self.predict_proba(doc)
        return max(probs, key=probs.get)


if __name__ == "__main__":
    train_docs = [
        ["free", "prize", "win", "offer"],
        ["urgent", "claim", "lottery", "free"],
        ["python", "lecture", "notes", "barrackpore"],
        ["exam", "syllabus", "java", "notes"],
        ["offer", "discount", "free", "click"],
        ["assignment", "python", "deadline", "lab"],
    ]
    train_y = ["Spam", "Spam", "Ham", "Ham", "Spam", "Ham"]

    clf = PurePythonNaiveBayes(alpha=1.0).fit(train_docs, train_y)
    tests = [
        ["free", "notes", "offer"],
        ["python", "lab", "notes"],
        ["urgent", "prize", "crypto"],  # crypto is OOV
    ]
    print("=" * 72)
    print("TOPIC 6 LAB: END-TO-END FIT -> PREDICT_PROBA -> PREDICT WORKFLOW")
    print("=" * 72)
    for t in tests:
        probs = clf.predict_proba(t)
        pred = clf.predict(t)
        print(f"  Query={t} -> Pred={pred:<4} | Probs={{Spam:{probs['Spam']:.3f}, Ham:{probs['Ham']:.3f}}}")
    print("=" * 72)
