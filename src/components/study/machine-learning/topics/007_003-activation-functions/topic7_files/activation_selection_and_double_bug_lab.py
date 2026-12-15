import numpy as np

# Topic 7 Lab: Multi-Label (Sigmoids) vs Exclusive (Softmax) + Double-Sigmoid [0.50, 0.731] Bug Verification!
sigmoid = lambda z: 1.0 / (1.0 + np.exp(-np.clip(z, -50, 50)))
def softmax(z):
    e = np.exp(z - np.max(z))
    return e / np.sum(e)

# 1. Multi-Label Scene ("Dog" + "Park" BOTH strongly active: z = [6.0, 6.0, -5.0])
logits_scene = np.array([6.0, 6.0, -5.0])
multi_label_probs = sigmoid(logits_scene)     # [0.9975, 0.9975, 0.0067] -> BOTH Dog & Park ~99.8%!
wrong_softmax_probs = softmax(logits_scene)   # [0.4999, 0.4999, 0.0000] -> Artificially diluted to 50%!
assert multi_label_probs[0] > 0.99 and multi_label_probs[1] > 0.99
assert wrong_softmax_probs[0] < 0.51

# 2. Prove Double-Sigmoid Bug Trapping Confidences Inside [0.500, 0.7311]!
extreme_logits = np.array([-50.0, 0.0, +50.0])
double_squashed = sigmoid(sigmoid(extreme_logits))
assert abs(double_squashed[0] - 0.5000) < 1e-6
assert abs(double_squashed[2] - sigmoid(1.0)) < 1e-6  # Exact upper cap 0.731059!

# 3. Output Regression Check: Linear vs Sigmoid vs ReLU on Target y_true = [-4.5, 0.2, 8.0]
raw_out = np.array([-4.5, 0.2, 8.0])
assert np.allclose(raw_out, [-4.5, 0.2, 8.0])         # Linear keeps exact negative & >1 targets
assert np.max(sigmoid(raw_out)) < 1.0                 # Sigmoid clips 8.0 below 1.0!
assert np.min(np.maximum(0.0, raw_out)) == 0.0        # ReLU destroys -4.5!

print(f"Co-Occurring Tags: K-Sigmoids={np.round(multi_label_probs,3)} vs Wrong Softmax={np.round(wrong_softmax_probs,3)}")
print(f"Double-Sigmoid [-50..+50] Compression Trap Range = [{double_squashed[0]:.4f}, {double_squashed[2]:.4f}] | PASS")
