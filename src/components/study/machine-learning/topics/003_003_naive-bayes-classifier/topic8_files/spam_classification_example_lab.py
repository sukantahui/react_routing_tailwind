"""
=============================================================================
TOPIC 8: SPAM CLASSIFICATION EXAMPLE (COST THRESHOLD & LOG-ODDS)
Module: Naive Bayes Classifier (Slug: 003_003_naive-bayes-classifier)
Executable Pure-Python Laboratory: Bayesian Spam Filter + Threshold Audit
=============================================================================
"""

import math
from collections import Counter, defaultdict


def fit_spam_filter(emails: list[tuple[str, str]], alpha: float = 1.0):
    word_counts = defaultdict(Counter)
    class_word_totals = Counter()
    class_doc_totals = Counter()
    vocab = set()

    for text, label in emails:
        class_doc_totals[label] += 1
        for tok in text.lower().split():
            vocab.add(tok)
            word_counts[label][tok] += 1
            class_word_totals[label] += 1

    return word_counts, class_word_totals, class_doc_totals, vocab, alpha


def score_email(text: str, model, threshold: float = 0.75):
    word_counts, tot_w, tot_d, vocab, alpha = model
    n_docs = sum(tot_d.values())
    v_size = len(vocab)
    tokens = [w for w in text.lower().split() if w in vocab]

    log_spam = math.log(tot_d["Spam"] / n_docs)
    log_ham = math.log(tot_d["Ham"] / n_docs)

    for w in tokens:
        p_s = (word_counts["Spam"][w] + alpha) / (tot_w["Spam"] + alpha * v_size)
        p_h = (word_counts["Ham"][w] + alpha) / (tot_w["Ham"] + alpha * v_size)
        log_spam += math.log(p_s)
        log_ham += math.log(p_h)

    m = max(log_spam, log_ham)
    p_spam = math.exp(log_spam - m) / (math.exp(log_spam - m) + math.exp(log_ham - m))
    verdict = "SPAM" if p_spam >= threshold else "HAM (SAFE)"
    return p_spam, verdict


if __name__ == "__main__":
    corpus = [
        ("win free cash prize urgent claim", "Spam"),
        ("free offer click lottery bonus now", "Spam"),
        ("urgent account lottery prize win", "Spam"),
        ("barrackpore python lecture notes tomorrow", "Ham"),
        ("free python practice notes attached invoice", "Ham"),
        ("exam schedule project deadline barrackpore", "Ham"),
        ("homework lab python notes review", "Ham"),
    ]
    model = fit_spam_filter(corpus, alpha=1.0)
    queries = [
        "win urgent prize",
        "free python notes barrackpore",
        "free offer urgent",
    ]
    print("=" * 72)
    print("TOPIC 8 LAB: SPAM FILTERING WITH THRESHOLD tau = 0.75 (HAM PROTECTION)")
    print("=" * 72)
    for q in queries:
        prob, label = score_email(q, model, threshold=0.75)
        print(f"  '{q:<32}' -> P(Spam)={prob*100:6.2f}% | Verdict: {label}")
    print("=" * 72)
