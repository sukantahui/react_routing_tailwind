import numpy as np

# Topic 5 Lab: Comparing Step, Bipolar, Sigmoid(k*z), Tanh & ReLU Activations + Derivative Trap
z = np.array([-3.0, -0.1, 0.0, 0.1, 3.0])

step_01 = (z >= 0.0).astype(float)
bipolar = np.where(z >= 0.0, 1.0, -1.0)
sig_k1  = 1.0 / (1.0 + np.exp(-1.0 * z))
sig_k50 = 1.0 / (1.0 + np.exp(-50.0 * z))
relu    = np.maximum(0.0, z)

# Check exact bipolar <-> binary identity: bipolar = 2 * step_01 - 1
assert np.allclose(bipolar, 2.0 * step_01 - 1.0)

# Check steep Sigmoid(50*z) converges tightly to Step(z) everywhere off z=0!
off_zero = z != 0.0
assert np.allclose(sig_k50[off_zero], step_01[off_zero], atol=0.01)

# Check finite-difference derivative of Step vs Sigmoid away from 0:
eps = 1e-4
z_check = np.array([-2.0, 2.0])
d_step = (((z_check + eps) >= 0).astype(float) - ((z_check - eps) >= 0).astype(float)) / (2 * eps)
d_sig  = (1 / (1 + np.exp(-(z_check + eps))) - 1 / (1 + np.exp(-(z_check - eps)))) / (2 * eps)
assert np.all(d_step == 0.0) and np.all(d_sig > 0.1)

print(f"z = {z.tolist()}")
print(f"Step(0/1)     = {step_01.tolist()}")
print(f"Bipolar(-1/1) = {bipolar.tolist()}")
print(f"Sigmoid(k=50) = {np.round(sig_k50, 3).tolist()} (Matches Step off zero!)")
print(f"ReLU(z)       = {relu.tolist()} | Step Slope away from 0 = {d_step.tolist()} vs Sigmoid Slope = {np.round(d_sig, 3).tolist()} | PASS")
