import numpy as np

# Topic 13 Lab (Worked Example 2): Exact Epoch-by-Epoch Trace of OR Gate (eta=0.5, Start w=[0,0], b=0)
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)
y = np.array([0, 1, 1, 1])

w = np.zeros(2)
b = 0.0
eta = 0.5
total_updates = 0
ep_errors = []

print("WORKED EXAMPLE 2 TRACE (OR Gate, eta=0.5, Init w=[0,0], b=0):")
for ep in range(1, 10):
    errs = 0
    for r, (xi, yi) in enumerate(zip(X, y), 1):
        z = float(np.dot(w, xi) + b)
        yhat = 1 if z >= 0.0 else 0
        e = int(yi) - yhat
        if e != 0:
            w = w + eta * e * xi
            b = b + eta * e
            errs += 1
            total_updates += 1
            print(f"  Ep {ep} R{r}: x={xi.astype(int).tolist()} y={yi} | z={z:+.1f} yhat={yhat} e={e:+d} -> NEW w={w.tolist()}, b={b:+.1f}")
        else:
            print(f"  Ep {ep} R{r}: x={xi.astype(int).tolist()} y={yi} | z={z:+.1f} yhat={yhat} e= 0 -> UNCHANGED")
    ep_errors.append(errs)
    if errs == 0:
        break

assert ep_errors == [2, 2, 1, 0] and total_updates == 5
assert np.allclose(w, [0.5, 0.5]) and np.isclose(b, -0.5)
print(f"Converged in Epoch {len(ep_errors)} cleanly! Total Updates={total_updates}, Final w={w.tolist()}, b={b:.1f} | PASS")
