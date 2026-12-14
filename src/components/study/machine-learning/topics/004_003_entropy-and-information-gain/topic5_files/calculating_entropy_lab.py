import numpy as np
from math import gcd
from functools import reduce

def calc_entropy_detailed(name, counts):
    c = np.asarray(counts, dtype=int)
    g = int(reduce(gcd, c.tolist())) if np.any(c > 0) else 1
    reduced = (c // g).tolist()
    n = int(c.sum())
    terms = []
    h_tot = 0.0
    for cnt in c:
        if cnt == 0:
            terms.append("0 -> 0.0000")
        else:
            p = cnt / n
            val = -p * np.log2(p)
            h_tot += val
            terms.append(f"{cnt}/{n}({p:.4f})->+{val:.4f}")
    print(f"{name:22s} | Ratio={reduced} | H={h_tot:.4f} bits | Terms: {', '.join(terms)}")
    return float(h_tot)

if __name__ == "__main__":
    print("=" * 88)
    print("TOPIC 5 LAB: STEP-BY-STEP NODE ENTROPY CALCULATOR (WITH GCD REDUCTION)")
    print("=" * 88)
    calc_entropy_detailed("PlayTennis Root",   [9, 5])
    calc_entropy_detailed("Sunny / Rain",      [2, 3])
    calc_entropy_detailed("Overcast Pure",     [4, 0])
    calc_entropy_detailed("Humidity High",     [3, 4])
    calc_entropy_detailed("Humidity Normal",   [6, 1])
    calc_entropy_detailed("Windy Weak [6,2]",  [6, 2])
    calc_entropy_detailed("Batch [120, 40]",   [120, 40])
    print("=" * 88)

