import numpy as np

# Comparing stopping gates on synthetic noisy student pass/fail data (N=24)
rng = np.random.default_rng(7)
att = np.concatenate([rng.uniform(45, 72, 10), rng.uniform(76, 96, 14)])
y   = np.array([0]*10 + [1]*14)
# Inject 2 noisy anomalies (one low-att fluke pass, one high-att sick fail)
y[2] = 1
y[18] = 0

def eval_stop_rules(min_split, min_leaf):
    # Test candidate cutoffs separating att <= t vs > t
    vals = np.sort(np.unique(att))
    valid_cuts = 0
    blocked_leaf = 0
    for i in range(len(vals) - 1):
        t = 0.5 * (vals[i] + vals[i+1])
        nl, nr = int((att <= t).sum()), int((att > t).sum())
        if len(att) < min_split:
            continue
        if nl < min_leaf or nr < min_leaf:
            blocked_leaf += 1
        else:
            valid_cuts += 1
    return valid_cuts, blocked_leaf

if __name__ == "__main__":
    print("=" * 80)
    print("TOPIC 9 LAB: EFFECT OF STOPPING GATES ON CANDIDATE CUTS (N=24)")
    print("=" * 80)
    for ms, ml in [(2, 1), (10, 1), (10, 5), (30, 5)]:
        vc, bl = eval_stop_rules(ms, ml)
        status = "PARENT FROZEN (Leaf)" if len(att) < ms else f"{vc} valid cuts ({bl} noisy tail cuts blocked!)"
        print(f"min_samples_split={ms:2d}, min_samples_leaf={ml:2d}  =>  {status}")
    print("=" * 80)

