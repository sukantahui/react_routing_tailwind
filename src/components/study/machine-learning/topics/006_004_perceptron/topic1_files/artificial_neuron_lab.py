import numpy as np

# Topic 1 Lab: Modular Artificial Neuron Simulation (Excitatory, Inhibitory, Veto & Linear Collapse Proof!)
class ArtificialNeuron:
    def __init__(self, weights, bias, activation="step"):
        self.w = np.array(weights, dtype=float)
        self.b = float(bias)
        self.activation = activation

    def pre_activation(self, x):
        return float(np.dot(self.w, x) + self.b)

    def fire(self, x):
        z = self.pre_activation(x)
        if self.activation == "step":
            return 1 if z >= 0.0 else 0, z
        if self.activation == "sigmoid":
            return float(1.0 / (1.0 + np.exp(-z))), z
        if self.activation == "relu":
            return max(0.0, z), z
        return z, z  # linear identity

# Emergency Veto Neuron: fires ONLY if pressure_ok(x1)=1 AND emergency_stop(x2)=0
veto_neuron = ArtificialNeuron(weights=[1.0, -2.5], bias=-0.5, activation="step")
out_safe, _ = veto_neuron.fire(np.array([1.0, 0.0]))
out_halt, _ = veto_neuron.fire(np.array([1.0, 1.0]))
assert out_safe == 1 and out_halt == 0

# Proof of Linear Layer Collapse (without activation phi): 3 stacked matrices == 1 matrix!
rng = np.random.default_rng(7)
W1, W2, W3 = rng.normal(size=(4, 3)), rng.normal(size=(5, 4)), rng.normal(size=(2, 5))
x_in = rng.normal(size=(3,))
deep_linear = W3 @ (W2 @ (W1 @ x_in))
collapsed_one = (W3 @ W2 @ W1) @ x_in
assert np.allclose(deep_linear, collapsed_one)

print(f"Veto Neuron (x1=1, x2=0 -> {out_safe} SAFE; x1=1, x2=1 -> {out_halt} VETOED) | Linear Collapse Diff = {np.max(np.abs(deep_linear - collapsed_one)):.2e} | PASS")
