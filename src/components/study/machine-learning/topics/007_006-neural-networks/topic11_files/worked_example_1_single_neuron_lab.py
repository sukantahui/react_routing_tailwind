import numpy as np

# Topic 11 Lab: Worked Example 1 - Exact Single Neuron Forward Pass Audit!
x = np.array([2.0, 3.0])
w = np.array([0.5, -0.4])
b = 0.7

# 1. Exact dot product & pre-activation z
dot_prod = float(w @ x)
z = dot_prod + b
assert np.isclose(dot_prod, -0.20, atol=1e-12)
assert np.isclose(z, 0.50, atol=1e-12)

# 2. All 4 Activations & Local Derivatives at z = +0.50
a_lin  = z
a_relu = float(max(0.0, z))
a_sig  = float(1.0 / (1.0 + np.exp(-z)))
a_tanh = float(np.tanh(z))

assert np.isclose(a_lin,  0.50,     atol=1e-12)
assert np.isclose(a_relu, 0.50,     atol=1e-12)
assert np.isclose(a_sig,  0.622459, atol=1e-5)
assert np.isclose(a_tanh, 0.462117, atol=1e-5)

d_relu = 1.0 if z > 0 else 0.0
d_sig  = a_sig * (1.0 - a_sig)
d_tanh = 1.0 - a_tanh ** 2
assert d_relu == 1.0 and np.isclose(d_sig, 0.235004, atol=1e-5) and np.isclose(d_tanh, 0.786448, atol=1e-5)

# 3. Without bias (b = 0.0): z flips negative (-0.20) -> ReLU zeroes completely!
z_nb = dot_prod + 0.0
assert np.isclose(z_nb, -0.20, atol=1e-12) and max(0.0, z_nb) == 0.0

# 4. Hint Prompt Check: x_new = [4.0, 5.0] -> 0.5*4 - 0.4*5 + 0.7 = 2.0 - 2.0 + 0.7 = +0.70!
z_new = float(w @ np.array([4.0, 5.0]) + b)
assert np.isclose(z_new, 0.70, atol=1e-12)

print(f"z={z:.2f} -> Lin={a_lin:.2f}, ReLU={a_relu:.2f}, Sig={a_sig:.4f}, Tanh={a_tanh:.4f} | b=0 z={z_nb:.2f} (ReLU=0) | x_new z={z_new:.2f} | PASS")
