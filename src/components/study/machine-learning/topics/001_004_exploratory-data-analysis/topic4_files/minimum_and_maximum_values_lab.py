"""
TOPIC 4: MINIMUM AND MAXIMUM VALUES — PURE PYTHON LAB
Author: Sukanta Hui | Coder & AccoTax | Barrackpore, WB
"""
READINGS = [
    ("Sensor-01", 26.4), ("Sensor-02", 28.1), ("Sensor-03", -999.0),
    ("Sensor-04", 31.2), ("Sensor-05", 29.8), ("Sensor-06", 27.5),
]

def audit_extrema_and_scale(records):
    valid = [(sid, v) for sid, v in records if 0.0 <= v <= 60.0]
    faulty = [(sid, v) for sid, v in records if not (0.0 <= v <= 60.0)]
    min_rec = min(valid, key=lambda x: x[1])
    max_rec = max(valid, key=lambda x: x[1])
    lo, hi = min_rec[1], max_rec[1]
    span = hi - lo
    scaled = [(sid, round((v - lo) / span, 3)) for sid, v in valid]

    print(f"Faulty out-of-bounds records: {faulty}")
    print(f"Valid Min={min_rec} | Valid Max={max_rec} | Span={span:.2f}")
    print(f"Min-Max Normalized [0..1]   : {scaled}")

if __name__ == "__main__":
    audit_extrema_and_scale(READINGS)
