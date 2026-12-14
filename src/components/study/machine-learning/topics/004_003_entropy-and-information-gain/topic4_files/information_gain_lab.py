import numpy as np

def entropy(counts):
    c = np.asarray(counts, dtype=float)
    n = c.sum()
    if n == 0: return 0.0
    p = c[c > 0] / n
    return float(-np.sum(p * np.log2(p)))

def info_gain_and_ratio(parent_counts, children_counts_list):
    h_parent = entropy(parent_counts)
    total_n = sum(parent_counts)
    w_child = 0.0
    split_sizes = []
    for ch in children_counts_list:
        nc = sum(ch)
        split_sizes.append(nc)
        w_child += (nc / total_n) * entropy(ch)
    ig = h_parent - w_child
    split_info = entropy(split_sizes)  # Branch scatter entropy (independent of y!)
    gr = ig / split_info if split_info > 0 else 0.0
    return h_parent, w_child, ig, split_info, gr

if __name__ == "__main__":
    # Compare legitimate predictor vs ID3 Trap (Unique StudentID splitting 10 rows into 10 pure 1-row bins!)
    parent = [6, 4]
    valid_feat = [[0, 4], [6, 0]]                 # Attendance <75 vs >=75
    id_trap    = [[1, 0]]*6 + [[0, 1]]*4          # 10 distinct StudentIDs!

    print("=" * 84)
    print("TOPIC 4 LAB: INFORMATION GAIN vs C4.5 GAIN RATIO (DEFEATING THE ID TRAP!)")
    print("=" * 84)
    for nm, sp in [("Real Attendance (2-way)", valid_feat), ("Unique ID Trap (10-way)", id_trap)]:
        hp, wc, ig, si, gr = info_gain_and_ratio(parent, sp)
        print(f"{nm:24s} | H_par={hp:.4f} -> H_ch={wc:.4f} | IG=+{ig:.4f} | SplitInfo={si:.4f} | GainRatio={gr:.4f}")
    print("=" * 84)

