"""
Topic 5: Probability, Odds & Log-Odds (Logit) Conversion Engine
Shows how Odds Ratio exp(w) scales odds cleanly when x increases by +1 unit.
"""
import math

print(f"{'Prob p':>8} | {'1 - p':>8} | {'Odds p/(1-p)':>13} | {'Logit z=ln(Odds)':>16}")
print("-" * 55)
for p in [0.10, 0.25, 0.50, 0.75, 0.90]:
    odds = p / (1.0 - p)
    logit = math.log(odds)
    print(f"{p:>8.2f} | {1-p:>8.2f} | {odds:>13.3f} | {logit:>+16.3f}")

# Multiplicative Odds Ratio Demo: w = +0.6931 (doubling factor per +1 study hour)
w = 0.6931
p_start = 0.20
odds_start = p_start / (1.0 - p_start)  # 0.25
print(f"\nStart: p={p_start:.2f} -> Odds={odds_start:.3f}")
for step in range(1, 4):
    new_odds = odds_start * (math.exp(w) ** step)
    new_p = new_odds / (1.0 + new_odds)
    print(f" +{step} hr (x{math.exp(w)**step:.1f} Odds) -> Odds={new_odds:.3f} -> Prob={new_p:.4f}")
