"""
=============================================================================
TOPIC 3: TRUE POSITIVE (TP) & CONSERVATION WITH FALSE NEGATIVES
Module: Classification Model Evaluation (Slug: 003_004-classification-model-evaluation)
=============================================================================
"""

y_true = [1, 1, 1, 1, 1, 0, 0, 0, 0, 0]


def inspect_tp(name: str, y_pred: list[int], gain_per_tp_inr: int = 18500):
    tp = sum(1 for a, b in zip(y_true, y_pred) if a == 1 and b == 1)
    fn = sum(1 for a, b in zip(y_true, y_pred) if a == 1 and b == 0)
    fp = sum(1 for a, b in zip(y_true, y_pred) if a == 0 and b == 1)
    assert tp + fn == sum(y_true), "Conservation law broken!"
    tpr = tp / (tp + fn)
    print(f"  {name:<26} | TP={tp} + FN={fn} = {tp+fn} (Fixed!) | FP={fp} | TPR={tpr*100:5.1f}% | Saved Rs.{tp*gain_per_tp_inr:,}")


if __name__ == "__main__":
    print("=" * 82)
    print("TOPIC 3 LAB: TRUE POSITIVE (TP) CONSERVATION LAW & FRAUD SAVINGS")
    print("=" * 82)
    inspect_tp("Baseline Model",       [1, 1, 0, 0, 1, 0, 0, 0, 0, 0])
    inspect_tp("Upgraded Model",       [1, 1, 1, 1, 1, 0, 1, 0, 0, 0])
    inspect_tp("Naive Alarm-All (Bad!)",[1, 1, 1, 1, 1, 1, 1, 1, 1, 1])
    print("=" * 82)
