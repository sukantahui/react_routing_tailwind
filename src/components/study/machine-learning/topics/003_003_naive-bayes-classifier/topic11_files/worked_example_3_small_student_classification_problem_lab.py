"""
=============================================================================
TOPIC 11: WORKED EXAMPLE 3 - STUDENT CLASSIFICATION (CATEGORICAL & GAUSSIAN)
Module: Naive Bayes Classifier (Slug: 003_003_naive-bayes-classifier)
Executable Pure-Python Laboratory: Discrete Habits + Continuous Mock Bell Curves
=============================================================================
"""

import math


def part_a_categorical_student(attendance: str, practice: str):
    # 10 Barrackpore students: 6 Distinction, 4 Merit
    p_dist, p_merit = 6 / 10, 4 / 10
    lik = {
        "Attendance": {"Regular": (5 / 6, 1 / 4), "Irregular": (1 / 6, 3 / 4)},
        "Practice":   {"High":    (5 / 6, 1 / 4), "Low":       (1 / 6, 3 / 4)},
    }
    u_d = p_dist * lik["Attendance"][attendance][0] * lik["Practice"][practice][0]
    u_m = p_merit * lik["Attendance"][attendance][1] * lik["Practice"][practice][1]
    tot = u_d + u_m
    print(f"  Part A ({attendance}, {practice}): U_Dist={u_d:.4f}, U_Merit={u_m:.4f} => P(Dist)={u_d/tot*100:.2f}%, P(Merit)={u_m/tot*100:.2f}%")


def gauss_pdf(x: float, mu: float, var: float) -> float:
    return (1.0 / math.sqrt(2.0 * math.pi * var)) * math.exp(-((x - mu) ** 2) / (2.0 * var))


def part_b_gaussian_placement(hours: float, mock_score: float):
    # 8 Campus Placement Students: 4 Placed (Yes), 4 Not Placed (No)
    yes_rows = [(7.0, 82.0), (8.0, 88.0), (6.0, 78.0), (7.0, 88.0)]  # mu_h=7.0, var_h=0.5 | mu_s=84.0, var_s=18.0
    no_rows  = [(3.0, 56.0), (4.0, 62.0), (5.0, 64.0), (4.0, 58.0)]  # mu_h=4.0, var_h=0.5 | mu_s=60.0, var_s=10.0

    def stats(rows):
        n = len(rows)
        mh = sum(r[0] for r in rows) / n
        ms = sum(r[1] for r in rows) / n
        vh = sum((r[0] - mh) ** 2 for r in rows) / n
        vs = sum((r[1] - ms) ** 2 for r in rows) / n
        return mh, vh, ms, vs

    yh, yvh, ys, yvs = stats(yes_rows)
    nh, nvh, ns, nvs = stats(no_rows)

    u_yes = 0.5 * gauss_pdf(hours, yh, yvh) * gauss_pdf(mock_score, ys, yvs)
    u_no  = 0.5 * gauss_pdf(hours, nh, nvh) * gauss_pdf(mock_score, ns, nvs)
    tot = u_yes + u_no
    print(f"  Yes stats: Hours N({yh},{yvh}), Score N({ys},{yvs})")
    print(f"  No  stats: Hours N({nh},{nvh}), Score N({ns},{nvs})")
    print(f"  Part B Query(Hours={hours}, Score={mock_score}) => Placed={u_yes/tot*100:.2f}%, NotPlaced={u_no/tot*100:.2f}%")


if __name__ == "__main__":
    print("=" * 76)
    print("TOPIC 11 LAB: STUDENT CLASSIFICATION (CATEGORICAL + GAUSSIAN NB)")
    print("=" * 76)
    part_a_categorical_student("Regular", "High")
    part_a_categorical_student("Regular", "Low")
    part_a_categorical_student("Irregular", "Low")
    print()
    part_b_gaussian_placement(hours=6.0, mock_score=74.0)
    print("=" * 76)
