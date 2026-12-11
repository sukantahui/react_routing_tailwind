"""
TOPIC 9: BAR CHART & ZERO-BASELINE INTEGRITY — PURE PYTHON LAB
Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
"""
DATA = [("Kolkata", 210), ("Jadavpur", 164), ("Barrackpore", 145), ("Ichapur", 88), ("Shyamnagar", 72)]

def render_sorted_barh(rows):
    total = sum(v for _, v in rows)
    ordered = sorted(rows, key=lambda x: -x[1])
    max_v = ordered[0][1]
    print("Sorted Horizontal Bar Chart (True Zero Baseline):")
    for label, val in ordered:
        bar = "█" * int((val / max_v) * 30)
        print(f"{label:12s} | {bar:30s} {val:3d} ({val/total*100:4.1f}%)")

if __name__ == "__main__":
    render_sorted_barh(DATA)
