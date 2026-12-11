"""
TOPIC 14: WORKED EXAMPLE 1 — STUDENT PERFORMANCE EDA LAB
Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
"""
import math

RAW_STUDENTS = [
    {"name": "Mamata", "campus": "Barrackpore", "hrs": 22, "att": 94, "score": 91},
    {"name": "Mahima", "campus": "Kolkata", "hrs": 19, "att": 90, "score": 86},
    {"name": "Susmita", "campus": "Ichapur", "hrs": 16, "att": 85, "score": 79},
    {"name": "Debangshu", "campus": "Salt Lake", "hrs": 9, "att": 68, "score": 61},
    {"name": "Abhronila", "campus": "Jadavpur", "hrs": 25, "att": 96, "score": 108},  # Typo > 100!
    {"name": "Swadeep", "campus": "Shyamnagar", "hrs": None, "att": 74, "score": 69},  # Missing hrs!
    {"name": "Tuhina", "campus": "Barrackpore", "hrs": 14, "att": 81, "score": 76},
]

def pearson(xs, ys):
    mx, my = sum(xs)/len(xs), sum(ys)/len(ys)
    num = sum((x-mx)*(y-my) for x, y in zip(xs, ys))
    den = math.sqrt(sum((x-mx)**2 for x in xs) * sum((y-my)**2 for y in ys))
    return num / den if den else 0.0

def run_student_eda():
    valid = []
    for s in RAW_STUDENTS:
        if s["hrs"] is None or not (0 <= s["score"] <= 100):
            print(f"[FLAGGED] {s['name']}: hrs={s['hrs']}, score={s['score']}")
        else:
            valid.append(s)

    scores = [s["score"] for s in valid]
    hrs = [s["hrs"] for s in valid]
    att = [s["att"] for s in valid]
    print(f"Clean Cohort N={len(valid)} | Mean Score={sum(scores)/len(scores):.2f}")
    print(f"Pearson r(Hours, Score)      = {pearson(hrs, scores):+.3f}")
    print(f"Pearson r(Attendance, Score) = {pearson(att, scores):+.3f}")

if __name__ == "__main__":
    run_student_eda()
