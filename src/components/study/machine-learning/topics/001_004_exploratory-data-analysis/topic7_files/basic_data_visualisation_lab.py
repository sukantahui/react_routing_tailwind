"""
TOPIC 7: BASIC DATA VISUALISATION (ASCII CHART ENGINE & SELECTION MATRIX)
Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
"""
def recommend_chart(var_types, ordered=False):
    num_count = var_types.count("continuous")
    cat_count = var_types.count("categorical")
    if var_types == ["time", "continuous"] or ordered:
        return "Line Chart (preserves sequence continuity)"
    if num_count == 1 and cat_count == 0:
        return "Histogram + Box Plot (distribution & outliers)"
    if num_count <= 1 and cat_count == 1:
        return "Sorted Bar Chart starting at 0"
    if num_count == 2 and cat_count == 0:
        return "Scatter Plot (alpha-blended if N large)"
    return "Grouped Box Plot / Faceted Grid"

def ascii_bar(title, pairs):
    print(f"\n=== {title} ===")
    max_v = max(v for _, v in pairs)
    for label, v in sorted(pairs, key=lambda x: -x[1]):
        bars = "#" * int((v / max_v) * 28)
        print(f"{label:12s} | {bars:28s} {v}")

if __name__ == "__main__":
    print("Rule 1:", recommend_chart(["continuous"]))
    print("Rule 2:", recommend_chart(["categorical", "continuous"]))
    print("Rule 3:", recommend_chart(["continuous", "continuous"]))
    ascii_bar("Kolkata Region Enrollments", [("Kolkata", 210), ("Jadavpur", 164), ("Barrackpore", 145), ("Ichapur", 88)])
