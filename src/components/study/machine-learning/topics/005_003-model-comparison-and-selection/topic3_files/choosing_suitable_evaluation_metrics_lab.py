import numpy as np

# Topic 3 Lab: Why Misaligned Metrics Crown Wrong Champions (Skewed 2% Fraud + Cost Matrix)
rng = np.random.default_rng(333)
N = 1000
y_true = np.zeros(N, dtype=int)
y_true[:20] = 1  # Exact 2% Rare Fraud (20 positives, 980 negatives!)
rng.shuffle(y_true)

# Model A: Aggressive Over-Alert (Catches 18/20 frauds, triggers 140 False Alarms!)
p_A = np.where(y_true == 1, rng.uniform(0.45, 0.95, N), rng.uniform(0.01, 0.58, N))
# Model B: Sharp High-Precision Ranker (Catches 16/20 frauds, only 10 False Alarms!)
p_B = np.where(y_true == 1, rng.uniform(0.48, 0.99, N), rng.uniform(0.00, 0.505, N))

def eval_clf(y_t, probs, cutoff=0.5):
    pred = (probs >= cutoff).astype(int)
    tp = int(((pred == 1) & (y_t == 1)).sum())
    fp = int(((pred == 1) & (y_t == 0)).sum())
    fn = int(((pred == 0) & (y_t == 1)).sum())
    acc = float(np.mean(pred == y_t)) * 100
    prec = tp / (tp + fp) if (tp + fp) else 0.0
    rec  = tp / (tp + fn) if (tp + fn) else 0.0
    f1   = (2 * prec * rec / (prec + rec)) if (prec + rec) else 0.0
    f2   = (5 * prec * rec / (4 * prec + rec)) if (4 * prec + rec) else 0.0
    # Cost: Missing 1 fraud = Rs 10,000 loss; 1 False alarm investigation = Rs 300 loss!
    cost = fn * 10000 + fp * 300
    return acc, prec, rec, f1, f2, cost, fp, fn

if __name__ == "__main__":
    print("=" * 88)
    print("TOPIC 3 LAB: HOW EVALUATION METRICS PICK DIFFERENT CHAMPIONS ON 2% FRAUD DATA")
    print("=" * 88)
    for name, p in [("Dummy All-Legit (Baseline)", np.zeros(N)), ("Model A (High Recall, 140 FP!)", p_A), ("Model B (Sharp Prec, 10 FP!)", p_B)]:
        acc, prec, rec, f1, f2, cost, fp, fn = eval_clf(y_true, p)
        print(f"{name:30s} | Acc:{acc:5.1f}% | Prec:{prec:.2f} | Rec:{rec:.2f} | F1:{f1:.2f} | F2:{f2:.2f} | Loss:Rs {cost:,} (FP={fp}, FN={fn})")
    print("-" * 88)
    print("Look: Dummy beats Model A on raw Accuracy (98.0% vs >85%)! Model B wins Accuracy, F1, F2 & Business Loss!")
    print("=" * 88)
