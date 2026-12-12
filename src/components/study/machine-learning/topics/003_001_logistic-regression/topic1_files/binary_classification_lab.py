"""
Topic 1: Binary Classification & Bernoulli Likelihood Mechanics
Pure Python demonstration of {0,1} encoding, Bernoulli likelihood, and class skew.
"""
import math

records = [
    ("Tuhina (Ichapur)", "Yes", 0.91),
    ("Debangshu (Salt Lake)", "No ", 0.18),
    ("Susmita (Barrackpore)", "yes", 0.68),
    ("Swadeep (Shyamnagar)", "NO", 0.31),
    ("Mahima (Jadavpur)", "Yes", 0.77),
]

def normalize_label(raw):
    return 1 if raw.strip().lower() == "yes" else 0

nll = 0.0
for name, raw_lbl, p in records:
    y = normalize_label(raw_lbl)
    bernoulli = (p ** y) * ((1 - p) ** (1 - y))
    loss = -math.log(bernoulli)
    nll += loss
    print(f"{name:<25} | y={y} | p(1)={p:.2f} | P(Y=y)={bernoulli:.3f} | LogLoss={loss:.3f}")

print(f"\nAverage Bernoulli Log-Loss: {nll / len(records):.4f}")
