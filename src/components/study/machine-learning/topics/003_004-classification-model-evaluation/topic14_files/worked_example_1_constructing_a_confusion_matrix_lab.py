"""
=============================================================================
TOPIC 14: WORKED EXAMPLE 1 - CONSTRUCTING CONFUSION MATRICES STEP-BY-STEP
Module: Classification Model Evaluation (Slug: 003_004-classification-model-evaluation)
=============================================================================
"""

y_true_12 = [1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0]
y_pred_12 = [1, 1, 1, 1, 0, 1, 1, 0, 0, 0, 0, 0]


def trace_matrix_construction(yt, yp):
    cm = [[0, 0], [0, 0]]
    print("Step-by-step Pair Assignment (Sklearn layout rows=Actual [0,1], cols=Pred [0,1]):")
    names = {(0, 0): "TN", (0, 1): "FP", (1, 0): "FN", (1, 1): "TP"}
    for i, (a, p) in enumerate(zip(yt, yp), 1):
        cm[a][p] += 1
        print(f"  Sample #{i:2d}: Actual={a}, Pred={p} -> {names[(a, p)]}")
    print("\nFinal Matrix:")
    print(f"  Actual 0: [ TN={cm[0][0]}, FP={cm[0][1]} ]  (Row Sum = {sum(cm[0])})")
    print(f"  Actual 1: [ FN={cm[1][0]}, TP={cm[1][1]} ]  (Row Sum = {sum(cm[1])})")
    assert sum(cm[0]) + sum(cm[1]) == len(yt)
    print(f"  Grand Checksum = {sum(cm[0]) + sum(cm[1])} == N ({len(yt)}) VERIFIED!")


if __name__ == "__main__":
    print("=" * 80)
    print("TOPIC 14 LAB: CONSTRUCTING A 2x2 CONFUSION MATRIX FROM RAW ARRAYS")
    print("=" * 80)
    trace_matrix_construction(y_true_12, y_pred_12)
    print("=" * 80)
