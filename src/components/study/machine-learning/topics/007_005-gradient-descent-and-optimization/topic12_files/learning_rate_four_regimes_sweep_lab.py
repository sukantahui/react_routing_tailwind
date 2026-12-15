import numpy as np

# Topic 12 Lab: Exact Verification of All 4 Learning Rate Regimes on J(w) = 0.5 * w^2 (L=1.0)
def simulate(eta, w0=10.0, steps=10):
    w = float(w0)
    traj = [w]
    for _ in range(steps):
        grad = w  # d/dw (0.5 * w^2) = w
        w = w - eta * grad
        traj.append(w)
    return np.array(traj)

# Exact theory check: w[t] == ((1 - eta)**t) * w0
t_idx = np.arange(11)
for eta_val in [0.05, 0.70, 1.70, 2.15]:
    tr = simulate(eta_val)
    assert np.allclose(tr, ((1.0 - eta_val) ** t_idx) * 10.0, atol=1e-12)

tr_crawl = simulate(0.05)   # Monotonic positive yet slow (5.98 after 10 steps!)
tr_clean = simulate(0.70)   # Monotonic fast plunge (< 1e-4!)
tr_ring  = simulate(1.70)   # Alternating +/- signs yet shrinking amplitude!
tr_blow  = simulate(2.15)   # Alternating +/- signs growing explosively (> 30!)

assert np.all(tr_crawl > 0) and tr_crawl[-1] > 5.0
assert np.all(tr_clean > 0) and tr_clean[-1] < 1e-4
assert tr_ring[1] < 0 and tr_ring[2] > 0 and abs(tr_ring[-1]) < 0.35
assert abs(tr_blow[-1]) > abs(tr_blow[0]) * 3.0

print(f"After 10 steps from w0=10: Crawl={tr_crawl[-1]:.3f} | Clean={tr_clean[-1]:.6f} | Ring={tr_ring[-1]:+.4f} | Diverge={tr_blow[-1]:+.2f} | PASS")
