"""
=============================================================================
TOPIC 10: WORKED EXAMPLE 2 - EMAIL SPAM BAG-OF-WORDS DERIVATION
Module: Naive Bayes Classifier (Slug: 003_003_naive-bayes-classifier)
Executable Pure-Python Laboratory: Exact Verification of All Hand Fractions
=============================================================================
"""

from collections import Counter

CORPUS = [
    ("win free prize", "Spam"),             # 3 words
    ("free claim prize urgent", "Spam"),    # 4 words => Spam total = 7 words
    ("meeting notes barrackpore", "Ham"),   # 3 words
    ("urgent notes meeting", "Ham"),        # 3 words
    ("claim notes barrackpore", "Ham")      # 3 words => Ham total = 9 words
]


def worked_spam_solve(query: str, alpha: float = 1.0):
    words_spam = [w for text, y in CORPUS if y == "Spam" for w in text.split()]
    words_ham = [w for text, y in CORPUS if y == "Ham" for w in text.split()]
    vocab = sorted(set(words_spam) | set(words_ham))
    v_size = len(vocab)

    c_spam = Counter(words_spam)
    c_ham = Counter(words_ham)
    n_spam_w, n_ham_w = len(words_spam), len(words_ham)
    p_spam_prior, p_ham_prior = 2 / 5, 3 / 5

    # Checksum proof that smoothed probabilities sum strictly to 1.000
    assert abs(sum((c_spam[w] + alpha) / (n_spam_w + alpha * v_size) for w in vocab) - 1.0) < 1e-9
    assert abs(sum((c_ham[w] + alpha) / (n_ham_w + alpha * v_size) for w in vocab) - 1.0) < 1e-9

    tokens = [w for w in query.lower().split() if w in vocab]
    score_spam = p_spam_prior
    score_ham = p_ham_prior

    for w in tokens:
        score_spam *= (c_spam[w] + alpha) / (n_spam_w + alpha * v_size)
        score_ham *= (c_ham[w] + alpha) / (n_ham_w + alpha * v_size)

    total = score_spam + score_ham
    print(f"Query: '{query}' (Recognized vocab tokens: {tokens})")
    print(f"  U(Spam) = {score_spam:.6f}, U(Ham) = {score_ham:.6f}")
    print(f"  Posteriors -> Spam: {(score_spam/total)*100:.2f}%, Ham: {(score_ham/total)*100:.2f}%\n")


if __name__ == "__main__":
    print("=" * 76)
    print("TOPIC 10 LAB: HAND-SOLVED 5-EMAIL MULTINOMIAL SPAM VERIFICATION")
    print("=" * 76)
    worked_spam_solve("win free ticket")
    worked_spam_solve("free free prize")
    worked_spam_solve("urgent claim meeting barrackpore")
    print("=" * 76)
