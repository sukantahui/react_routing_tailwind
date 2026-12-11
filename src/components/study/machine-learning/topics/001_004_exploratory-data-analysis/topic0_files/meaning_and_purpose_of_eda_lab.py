"""
TOPIC 0: MEANING AND PURPOSE OF EDA — PURE PYTHON LAB
Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
"""
import math

RAW_COHORT = [
    {"name": "Mamata", "campus": "Barrackpore", "hours": 22, "score": 91.0, "fee_inr": 4500},
    {"name": "Mahima", "campus": "Kolkata", "hours": 19, "score": 86.5, "fee_inr": 4500},
    {"name": "Susmita", "campus": "Ichapur", "hours": 15, "score": -1.0, "fee_inr": 4200}, # -1 sentinel
    {"name": "Debangshu", "campus": "Salt Lake", "hours": None, "score": 68.0, "fee_inr": 4800},
    {"name": "Abhronila", "campus": "Jadavpur", "hours": 25, "score": 95.0, "fee_inr": 4500},
    {"name": "Mamata", "campus": "Barrackpore", "hours": 22, "score": 91.0, "fee_inr": 4500}, # Duplicate row
]

def run_eda_audit(rows):
    seen = set()
    duplicates = 0
    null_hours = 0
    invalid_scores = 0
    clean_scores = []

    for r in rows:
        key = (r["name"], r["campus"], r["hours"], r["score"])
        if key in seen:
            duplicates += 1
        seen.add(key)

        if r["hours"] is None:
            null_hours += 1
        if r["score"] < 0 or r["score"] > 100:
            invalid_scores += 1
        else:
            clean_scores.append(r["score"])

    mean_clean = sum(clean_scores) / len(clean_scores)
    print(f"Total rows inspected : {len(rows)}")
    print(f"Duplicate rows found : {duplicates}")
    print(f"Missing hours count  : {null_hours}")
    print(f"Invalid score values : {invalid_scores}")
    print(f"Valid Mean Score     : {mean_clean:.2f}")

if __name__ == "__main__":
    run_eda_audit(RAW_COHORT)
