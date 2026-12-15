import numpy as np

# Topic 14 Lab: Worked Example 2 - Exact 4-Step Arithmetic Comparison across eta = 0.1, 0.5, 0.9, 1.0, 1.1!
# J(w) = (w - 1)^2 -> grad(w) = 2*(w - 1), L = 2 -> critical 2/L = 1.0, optimal 1/L = 0.5!
def trace(eta, w0=4.0, steps=4):
    w = float(w0)
    ws, js = [w], [(w - 1.0) ** 2]
    for _ in range(steps):
        g = 2.0 * (w - 1.0)
        w = w - eta * g
        ws.append(w)
        js.append((w - 1.0) ** 2)
    return np.array(ws), np.array(js)

w_01, j_01 = trace(0.1)
w_05, j_05 = trace(0.5)
w_09, j_09 = trace(0.9)
w_10, j_10 = trace(1.0)
w_11, j_11 = trace(1.1)

# Exact hand table assertions!
assert np.allclose(w_01, [4.0, 3.4, 2.92, 2.536, 2.2288], atol=1e-12)
assert np.allclose(w_09, [4.0, -1.4, 2.92, -0.536, 2.2288], atol=1e-12)
assert np.allclose(j_01, j_09, atol=1e-12)  # Same |0.8| magnitude decay!
assert np.allclose(w_05, [4.0, 1.0, 1.0, 1.0, 1.0], atol=1e-12)
assert np.allclose(w_10, [4.0, -2.0, 4.0, -2.0, 4.0], atol=1e-12)
assert np.allclose(w_11, [4.0, -2.6, 5.32, -4.184, 7.2208], atol=1e-12)
assert np.allclose(j_11, [9.0, 12.96, 18.6624, 26.873856, 38.69835264], atol=1e-10)

print(f"w^(4): eta=0.1->{w_01[-1]:.4f} | eta=0.5->{w_05[-1]:.1f} | eta=0.9->{w_09[-1]:.4f} (osc) | eta=1.0->{w_10[-1]:.1f} (lock) | eta=1.1->{w_11[-1]:.4f} (J={j_11[-1]:.2f} BLOW!) | PASS")
