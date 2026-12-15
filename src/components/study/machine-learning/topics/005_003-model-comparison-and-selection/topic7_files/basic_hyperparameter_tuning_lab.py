import numpy as np

# Topic 7 Lab: Empirical Grid Search vs Random Search Race on Asymmetric Hyperparam Sensitivity!
rng = np.random.default_rng(777)

# Synthetic CV landscape: Performance strongly depends on log10(alpha) (sharp optimum near log10(alpha)=-1.3),
# while second knob 'tol_factor' barely changes score at all (realistic ML landscape!).
def cv_score_oracle(log_alpha, tol_factor):
    # Optimal sweet ridge sits strictly around log_alpha in [-1.6, -1.0] (say ~89.5% CV!)
    main_curve = 90.0 - 9.5 * ((log_alpha - (-1.32)) ** 2)
    minor_ripple = 0.15 * np.sin(tol_factor * np.pi)
    return float(main_curve + minor_ripple)

if __name__ == "__main__":
    print("=" * 84)
    print("TOPIC 7 LAB: 9-FIT BUDGET RACE — RIGID 3x3 GRID vs RANDOM SEARCH EXPLORATION")
    print("=" * 84)

    # 1) Rigid 3x3 Grid across log_alpha in [-3, 2] x tol in [0, 1] (only 3 values of log_alpha tested!)
    grid_alphas = np.linspace(-3.0, 2.0, 3)  # [-3.0, -0.5, +2.0] -> Hops clean over [-1.32]!
    grid_tols   = np.linspace(0.0, 1.0, 3)
    grid_scores = [cv_score_oracle(a, t) for a in grid_alphas for t in grid_tols]
    best_grid = max(grid_scores)

    # 2) Same Exact 9-Fit Budget via Random Uniform Sampling across [-3, 2] x [0, 1]
    rand_alphas = rng.uniform(-3.0, 2.0, size=9)
    rand_tols   = rng.uniform(0.0, 1.0, size=9)
    rand_scores = [cv_score_oracle(a, t) for a, t in zip(rand_alphas, rand_tols)]
    best_rand = max(rand_scores)

    print(f"Grid Tested Only 3 Alphas : {[round(float(v),2) for v in grid_alphas]} -> Best CV Found = {best_grid:5.2f}%")
    print(f"Random Tested 9 Unique    : {[round(float(v),2) for v in sorted(rand_alphas)]} -> Best CV Found = {best_rand:5.2f}%")
    print(f"Same 9-Fit Cost Advantage : Random Search Beat Rigid Grid by {best_rand - best_grid:+.2f}%!")

    # Bonus 3) Coarse-to-Fine Log Refinement Check
    zoom_grid = np.linspace(rand_alphas[np.argmax(rand_scores)] - 0.5, rand_alphas[np.argmax(rand_scores)] + 0.5, 5)
    zoom_best = max(cv_score_oracle(a, 0.5) for a in zoom_grid)
    print(f"Coarse-to-Fine Refinement : Best Zoomed Score = {zoom_best:5.2f}% (near true 90.0% peak!)")
    print("=" * 84)
