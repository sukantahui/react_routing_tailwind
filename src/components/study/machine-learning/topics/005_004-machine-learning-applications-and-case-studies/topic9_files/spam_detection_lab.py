import numpy as np

# Topic 9 Lab: Pure-NumPy Multinomial Naive Bayes Spam Detector + High-Precision Thresholding
spam_train = [
    "win free cash prize urgent claim now",
    "urgent claim lottery cash bonus link",
    "free credit loan approved instant transfer",
    "claim free crypto bonus urgent offer",
    "win iphone free click urgent link",
    "exclusive free voucher instant claim"
]
ham_train = [
    "meeting agenda project review tomorrow morning",
    "please verify bank otp transaction alert",
    "assignment deadline friday upload lab code",
    "quarterly budget sheet attached review",
    "lunch schedule team sync project update",
    "invoice payment receipt project services"
]

vocab = sorted(set(" ".join(spam_train + ham_train).split()))
w2i = {w: i for i, w in enumerate(vocab)}

def vectorize(docs):
    mat = np.zeros((len(docs), len(vocab)), dtype=float)
    for r, d in enumerate(docs):
        for w in d.split():
            if w in w2i:
                mat[r, w2i[w]] += 1.0
    return mat

X_s, X_h = vectorize(spam_train), vectorize(ham_train)
alpha = 1.0  # Laplace smoothing cleanly handles unseen words!
V = len(vocab)
log_p_s = np.log((X_s.sum(0) + alpha) / (X_s.sum() + alpha * V))
log_p_h = np.log((X_h.sum(0) + alpha) / (X_h.sum() + alpha * V))
log_prior_s = np.log(len(spam_train) / (len(spam_train) + len(ham_train)))
log_prior_h = np.log(len(ham_train) / (len(spam_train) + len(ham_train)))

def predict_spam_prob(docs):
    X = vectorize(docs)
    ls = X @ log_p_s + log_prior_s
    lh = X @ log_p_h + log_prior_h
    m = np.maximum(ls, lh)
    ps = np.exp(ls - m)
    ph = np.exp(lh - m)
    return ps / (ps + ph)

# Unseen test inbox mixing hard deceptive ham ('urgent project review') with obfuscated spam ('win free cash')!
test_docs = [
    "urgent win free cash prize link",
    "claim instant free bonus transfer",
    "urgent project budget meeting tomorrow",
    "verify transaction otp bank update",
    "free lunch team meeting agenda"
]
y_test = np.array([1, 1, 0, 0, 0])
probs = predict_spam_prob(test_docs)

# High-precision Bayes threshold tau* = 0.85 protects legit urgent project/lunch emails cleanly!
pred_50 = (probs >= 0.50).astype(int)
pred_85 = (probs >= 0.85).astype(int)

fp_50 = int(np.sum((pred_50 == 1) & (y_test == 0)))
fp_85 = int(np.sum((pred_85 == 1) & (y_test == 0)))
tp_85 = int(np.sum((pred_85 == 1) & (y_test == 1)))

assert tp_85 == 2 and fp_85 == 0
print(f"Test Spam Probabilities: {np.round(probs, 3)}")
print(f"Threshold 0.50 -> Legit Blocked (FP)={fp_50} | High-Precision Cutoff 0.85 -> Spam Caught={tp_85}/2, Legit Blocked (FP)={fp_85} | PASS")

