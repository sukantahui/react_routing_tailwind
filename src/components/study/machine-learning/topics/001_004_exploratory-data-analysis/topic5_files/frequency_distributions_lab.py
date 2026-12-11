"""
TOPIC 5: FREQUENCY DISTRIBUTIONS — PURE PYTHON LAB
Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
"""
from collections import Counter

CAMPUS_LOGS = ["Barrackpore", "Kolkata", "Barrackpore", "Ichapur", "Kolkata", "Kolkata", None, "Shyamnagar", "Barrackpore"]
MARKS = [44, 52, 58, 61, 64, 67, 71, 73, 76, 78, 82, 85, 89, 93]

def frequency_tables():
    print("--- Categorical Frequency (with NaN/None preserved) ---")
    counts = Counter(CAMPUS_LOGS)
    total = len(CAMPUS_LOGS)
    for k, v in counts.most_common():
        label = "<MISSING>" if k is None else k
        print(f"{label:12s} | count={v:2d} | rel={v/total*100:5.1f}%")

    print("\n--- Grouped Frequency & Cumulative Distribution (Marks) ---")
    bins = [(40, 55), (55, 70), (70, 85), (85, 100)]
    cum = 0
    for lo, hi in bins:
        freq = sum(1 for m in MARKS if (m >= lo and (m < hi if hi < 100 else m <= hi)))
        cum += freq
        print(f"[{lo:3d}, {hi:3d}{']' if hi==100 else ')'} | freq={freq:2d} | rel={freq/len(MARKS)*100:5.1f}% | cum={cum:2d} ({cum/len(MARKS)*100:5.1f}%)")

if __name__ == "__main__":
    frequency_tables()
