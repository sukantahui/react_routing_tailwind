import numpy as np
import time

# Topic 6 Lab: Timing Scalar Loop vs Batched Vectorized GEMM (W @ X) + Compute/VRAM Scaling Audit (Pure NumPy!)
rng = np.random.default_rng(6060)
B, D_in, D_out = 256, 128, 64
X = rng.normal(0, 1, size=(B, D_in))
W = rng.normal(0, 0.1, size=(D_in, D_out))
b = np.zeros((1, D_out))

# 1. Naive Pure-Python Nested Loop Matrix Multiply vs Contiguous Vectorized BLAS GEMM:
t0 = time.perf_counter()
out_loop = np.zeros((B, D_out))
for i in range(B):
    for j in range(D_out):
        s = float(b[0, j])
        for k in range(D_in):
            s += float(X[i, k]) * float(W[k, j])
        out_loop[i, j] = max(0.0, s)
t_loop_ms = (time.perf_counter() - t0) * 1000.0

t1 = time.perf_counter()
out_gemm = np.maximum(0.0, X @ W + b)
t_gemm_ms = (time.perf_counter() - t1) * 1000.0

speedup = t_loop_ms / max(1e-6, t_gemm_ms)
assert np.allclose(out_loop, out_gemm, atol=1e-10)
assert speedup > 50.0  # Contiguous batched matrix math beats nested scalar Python loops 50x–500x+!

# 2. Chinchilla FLOPs & Static Adam FP32 VRAM Calculator Check:
N_params = 1_000_000_000      # 1B parameter dense Transformer
D_tokens = 20 * N_params      # 20B tokens (Chinchilla balanced!)
total_flops = 6 * N_params * D_tokens
static_vram_gb = (16 * N_params) / (1024 ** 3)  # FP32 Weight(4B)+Grad(4B)+Adam m(4B)+v(4B) = 16B/param

assert total_flops == 120_000_000_000_000_000_000  # 1.2e20 FLOPs (120 ExaFLOPs)
assert 14.5 < static_vram_gb < 15.5                # ~14.90 GB BEFORE batch activations!

print(f"Vectorized BLAS GEMM vs Python Loops (256x128x64): Loop={t_loop_ms:.2f}ms vs GEMM={t_gemm_ms:.4f}ms -> {speedup:.0f}x Speedup!")
print(f"Chinchilla 1B-Param x 20B-Token Audit: FLOPs={total_flops:.2e} | Static FP32 Adam VRAM={static_vram_gb:.2f} GB | PASS")
