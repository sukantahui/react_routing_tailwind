import numpy as np

# Topic 5 Lab: 6-Layer Forward Signal Variance Audit (Under vs He vs Over) + Outer Broadcast Bug Proof!
rng = np.random.default_rng(775)
B, W_dim = 256, 128
X = rng.normal(0, 1.0, (B, W_dim))
relu = lambda z: np.maximum(0.0, z)

def measure_6layer_stds(mult):
    a = X.copy()
    stds = []
    for _ in range(6):
        W = rng.normal(0, mult * np.sqrt(2.0 / W_dim), (W_dim, W_dim))
        a = relu(a @ W)
        stds.append(float(np.std(a)))
    return stds

stds_under = measure_6layer_stds(0.5)   # Shrinks 0.5^6 -> vanishes!
stds_he    = measure_6layer_stds(1.0)   # Holds steady cleanly ~ 0.6..1.2!
stds_over  = measure_6layer_stds(2.0)   # Doubles per layer 2^6 -> explodes!

assert stds_under[-1] < 0.05
assert 0.40 < stds_he[-1] < 1.80
assert stds_over[-1] > 20.0

# 2. Prove the Notorious (B, 1) - (B,) -> (B, B) Silent Outer Broadcast Trap!
P_col = np.ones((32, 1)) * 0.8
y_1d  = np.ones(32) * 1.0
buggy_diff = P_col - y_1d
safe_diff  = P_col - y_1d.reshape(-1, 1)
assert buggy_diff.shape == (32, 32)   # SILENT WRONG MATRIX!!
assert safe_diff.shape  == (32, 1)    # Exact matched residuals!

print(f"Layer-6 ReLU Std: Under={stds_under[-1]:.4f} | He={stds_he[-1]:.3f} | Over={stds_over[-1]:.1f} | Broadcast Trap: Bug={buggy_diff.shape} vs Safe={safe_diff.shape} | PASS")
