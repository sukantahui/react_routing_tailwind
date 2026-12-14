"""
=============================================================================
TOPIC 7: TEXT CLASSIFICATION OVERVIEW (BOW, N-GRAMS & LOG-ODDS)
Module: Naive Bayes Classifier (Slug: 003_003_naive-bayes-classifier)
Executable Pure-Python Laboratory: Tokenization, Bigrams & Diagnostic Keywords
=============================================================================
"""

import math
import re
from collections import Counter


def tokenize_with_bigrams(text: str, use_bigrams: bool = True) -> list[str]:
    clean = re.sub(r"[^a-z0-9\s]", "", text.lower())
    words = clean.split()
    tokens = list(words)
    if use_bigrams and len(words) >= 2:
        tokens.extend(f"{words[i]}_{words[i+1]}" for i in range(len(words) - 1))
    return tokens


def train_text_nb(samples: list[tuple[str, str]], alpha: float = 1.0):
    docs_by_class = {"Pos": [], "Neg": []}
    for text, label in samples:
        docs_by_class[label].extend(tokenize_with_bigrams(text, use_bigrams=True))

    vocab = set(docs_by_class["Pos"]) | set(docs_by_class["Neg"])
    v_size = len(vocab)
    cnt_pos = Counter(docs_by_class["Pos"])
    cnt_neg = Counter(docs_by_class["Neg"])
    tot_pos = len(docs_by_class["Pos"])
    tot_neg = len(docs_by_class["Neg"])

    log_odds = {}
    for w in vocab:
        p_pos = (cnt_pos[w] + alpha) / (tot_pos + alpha * v_size)
        p_neg = (cnt_neg[w] + alpha) / (tot_neg + alpha * v_size)
        log_odds[w] = math.log(p_pos / p_neg)

    return log_odds, vocab, tot_pos, tot_neg


if __name__ == "__main__":
    reviews = [
        ("Clear notes and great Python coaching in Barrackpore", "Pos"),
        ("Helpful lab explanation and very clear examples", "Pos"),
        ("Not clear at all poor sound and confusing notes", "Neg"),
        ("Not helpful terrible pacing and bad examples", "Neg"),
    ]
    odds, vocab, tp, tn = train_text_nb(reviews)
    ranked = sorted(odds.items(), key=lambda x: x[1], reverse=True)
    print("=" * 72)
    print(f"TOPIC 7 LAB: TEXT CLASSIFICATION TOKENS (Vocab V={len(vocab)})")
    print("=" * 72)
    print("Top Positive Indicators:")
    for w, val in ranked[:4]:
        print(f"  +{val:.3f}  {w}")
    print("Top Negative Indicators (notice 'not_*' negation bigrams!):")
    for w, val in ranked[-4:]:
        print(f"  {val:+.3f}  {w}")
    print("=" * 72)
