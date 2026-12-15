import numpy as np

# Topic 9 Lab: Exact Verification of Worked Example 1 (All 5 Activations + Softmax CE Trace!)
x = np.array([1.5, -2.0])
w = np.array([0.8, -0.6])
b = -0.4
z = float(w @ x + b)
assert abs(z - 2.0) < 1e-12

# Part A: Scalar Activations & Derivatives at z = +2.0 and z = -2.0
sig = lambda v: 1.0 / (1.0 + np.exp(-v))
s_pos, s_neg = sig(+2.0), sig(-2.0)
ds_pos = s_pos * (1.0 - s_pos)
t_pos, t_neg = np.tanh(+2.0), np.tanh(-2.0)
dt_pos = 1.0 - t_pos ** 2
r_pos, r_neg = max(0.0, +2.0), max(0.0, -2.0)
lr_neg = 0.1 * (-2.0)

assert abs(s_pos - 0.880797) < 1e-5 and abs(s_neg - 0.119203) < 1e-5
assert abs(ds_pos - 0.104994) < 1e-5
assert abs(t_pos - 0.964028) < 1e-5 and abs(dt_pos - 0.070651) < 1e-5
assert r_pos == 2.0 and r_neg == 0.0 and abs(lr_neg - (-0.20)) < 1e-12

# Part B: 3-Class Softmax & Exact Cross-Entropy Gradient Trace
z_vec = np.array([2.0, 1.0, 0.1])
def softmax(zv, T=1.0):
    zs = (zv / T) - np.max(zv / T)
    ex = np.exp(zs)
    return ex / np.sum(ex)

p_sm = softmax(z_vec)
p_sm_shift100 = softmax(z_vec + 100.0)
p_sm_t2 = softmax(z_vec, T=2.0)
y_onehot = np.array([0.0, 1.0, 0.0])  # True = Dog
grad_ce = p_sm - y_onehot

assert np.allclose(p_sm, [0.659001, 0.242433, 0.098566], atol=1e-5)
assert np.allclose(p_sm, p_sm_shift100, atol=1e-12)
assert np.allclose(p_sm_t2, [0.50169, 0.30430, 0.19401], atol=1e-4)
assert abs(np.sum(grad_ce)) < 1e-12

print(f"z = {z:+.1f} | Step=1 | Sigmoid={s_pos:.4f} (d={ds_pos:.4f}) | Tanh={t_pos:.4f} (d={dt_pos:.4f}) | ReLU={r_pos:.1f}")
print(f"Softmax([2,1,0.1]) = {np.round(p_sm, 4)} | Temp T=2.0 = {np.round(p_sm_t2, 4)} | CE Grad = {np.round(grad_ce, 4)} | PASS")
