import numpy as np

# Topic 9 Lab: Pure-NumPy Verifier for Numerical Exercises N1..N6!
# N1: 4*x1 - 3*x2 - 12 = 0 -> Norm=5, Origin=2.40, Street=0.40, Geom(7,2)=+2.00
w1 = np.array([4.0, -3.0]); b1 = -12.0; nw1 = float(np.linalg.norm(w1))
assert nw1 == 5.0 and abs(abs(b1)/nw1 - 2.40) < 1e-12 and abs(2.0/nw1 - 0.40) < 1e-12
assert abs(((w1 @ np.array([7.0, 2.0]) + b1) * (+1.0)) / nw1 - 2.00) < 1e-12

# N2: Hinge vs Squared Hinge on f=[1.5, -0.2, -0.4], y=[+1, +1, -1]
m2 = np.array([+1.0, +1.0, -1.0]) * np.array([1.5, -0.2, -0.4])
sum_h2 = float(np.sum(np.maximum(0.0, 1.0 - m2)))
sum_sq2 = float(np.sum(np.maximum(0.0, 1.0 - m2) ** 2))
assert abs(sum_h2 - 1.80) < 1e-12 and abs(sum_sq2 - 1.80) < 1e-12

# N3: Weights w=[0.5, -1.0], b=0, C=3.0 on A=([2,1],+1) and B=([0,-2],-1), Step lr=0.05
X3 = np.array([[2.0, 1.0], [0.0, -2.0]]); y3 = np.array([+1.0, -1.0])
w3 = np.array([0.5, -1.0]); b3 = 0.0; C3 = 3.0
J3_old = float(0.5 * np.dot(w3, w3) + C3 * np.sum(np.maximum(0.0, 1.0 - y3 * (X3 @ w3 + b3))))
grad_w3 = w3 - C3 * (X3.T @ y3)
grad_b3 = -C3 * float(np.sum(y3))
w3_new = w3 - 0.05 * grad_w3
J3_new = float(0.5 * np.dot(w3_new, w3_new) + C3 * np.sum(np.maximum(0.0, 1.0 - y3 * (X3 @ w3_new + b3))))
assert abs(J3_old - 12.625) < 1e-12 and np.allclose(grad_w3, [-5.5, -10.0]) and grad_b3 == 0.0
assert np.allclose(w3_new, [0.775, -0.50]) and abs(J3_new - 6.4253125) < 1e-6

# N4: C=0.25, N=400 -> lambda = 0.010
assert abs((1.0 / (400 * 0.25)) - 0.010) < 1e-12

# N5: Q=(1,1) Counterfactual on w=[1,2], b=-5 -> (1.40, 1.80)
w5 = np.array([1.0, 2.0]); b5 = -5.0; q5 = np.array([1.0, 1.0])
q5_proj = q5 - ((w5 @ q5 + b5) / np.dot(w5, w5)) * w5
assert np.allclose(q5_proj, [1.40, 1.80]) and abs(w5 @ q5_proj + b5) < 1e-12

# N6: Hinge vs Logistic at m=[-2, 0, +2]
m6 = np.array([-2.0, 0.0, +2.0])
h6 = np.maximum(0.0, 1.0 - m6)
l6 = np.log1p(np.exp(-m6))
assert np.allclose(h6, [3.0, 1.0, 0.0]) and abs(l6[1] - np.log(2.0)) < 1e-12

print(f"N1 Geom=+2.00 | N2 Ties={sum_h2:.2f}=={sum_sq2:.2f} | N3 J={J3_old:.3f}->{J3_new:.3f}")
print(f"N4 lam=0.010 | N5 Proj={q5_proj} | N6 Log(0)={l6[1]:.4f} (Hinge=1.0) | PASS")
