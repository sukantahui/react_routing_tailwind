import numpy as np

# Topic 5 Lab: 4 LR Regimes (Crawl, Crisp, Bounce, Explode) + Cosine Decay Beating Fixed Noisy SGD!
# Part 1: Deterministic J(w) = 0.5*(w - 1)^2 (L = 1.0 -> Critical 2/L = 2.0!)
run_det = lambda eta, n=12: [None] and (lambda w=5.0: [w := w - eta * (w - 1.0) for _ in range(n)][-1])()
# Clean explicit loop check across all 4 regimes
def eval_12_steps(eta):
    w = 5.0
    for _ in range(12): w -= eta * (w - 1.0)
    return 0.5 * (w - 1.0) ** 2

loss_crawl   = eval_12_steps(0.02)   # Still high (> 4.0)
loss_opt     = eval_12_steps(0.50)   # Converged (< 1e-6!)
loss_bounce  = eval_12_steps(1.80)   # Decaying oscillation (~0.038)
loss_explode = eval_12_steps(2.20)   # Exploded violently (> 50!)
assert loss_crawl > 4.0 and loss_opt < 1e-6 and 0.01 < loss_bounce < 0.5 and loss_explode > 50.0

# Part 2: Noisy SGD (Noise SD = 1.2) Over 120 Steps -> Fixed Small vs Fixed Big vs Cosine Decay!
rng = np.random.default_rng(755)
noises = rng.normal(0, 1.2, size=120)
def eval_noisy_sgd(sched_fn):
    w = 5.0
    tail_losses = []
    for t in range(120):
        eta_t = sched_fn(t)
        grad_noisy = (w - 1.0) + noises[t]
        w -= eta_t * grad_noisy
        if t >= 100: tail_losses.append(0.5 * (w - 1.0) ** 2)
    return float(np.mean(tail_losses))

tail_small  = eval_noisy_sgd(lambda t: 0.015)   # Crawls, didn't finish reaching w=1!
tail_big    = eval_noisy_sgd(lambda t: 0.30)    # Reached fast, stuck bouncing inside big noise ball!
tail_cosine = eval_noisy_sgd(lambda t: 0.005 + 0.5 * (0.30 - 0.005) * (1.0 + np.cos(np.pi * t / 120.0)))
assert tail_cosine < tail_big * 0.40 and tail_cosine < tail_small * 0.40

print(f"12-Step L=1 Losses: Crawl(0.02)={loss_crawl:.2f} | Opt(0.5)={loss_opt:.1e} | Bounce(1.80)={loss_bounce:.3f} | Explode(2.2)={loss_explode:.1f}")
print(f"Noisy SGD Tail Loss: Small(0.015)={tail_small:.3f} | Big(0.30)={tail_big:.3f} | Cosine Decay={tail_cosine:.4f} (WINNER!) | PASS")
