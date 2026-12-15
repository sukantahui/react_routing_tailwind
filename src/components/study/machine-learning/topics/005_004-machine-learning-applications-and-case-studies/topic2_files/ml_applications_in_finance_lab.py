import numpy as np

# Topic 2 Lab: Credit Expected Loss Utility vs Flat 0.50 Threshold & Card Fraud PR Check
margin = 12000.0
lgd_loss = 60000.0
pd_break_even = margin / (margin + lgd_loss)

# Portfolio of 6 loan applicants with calibrated default probabilities (PD)
pd_est = np.array([0.04, 0.10, 0.16, 0.22, 0.35, 0.55])
exp_profit = (1.0 - pd_est) * margin - pd_est * lgd_loss

approve_flat50 = pd_est < 0.50
approve_bayes = pd_est < pd_break_even

profit_flat50 = float(exp_profit[approve_flat50].sum())
profit_bayes = float(exp_profit[approve_bayes].sum())

assert round(pd_break_even, 4) == 0.1667
assert profit_bayes > profit_flat50

print(f"Break-even PD* = Margin/(Margin+LGD) = {pd_break_even:.2%}")
print(f"Approve under 0.50 rule: {approve_flat50.sum()} loans -> Expected Profit = Rs {profit_flat50:,.0f}")
print(f"Approve under PD*  rule: {approve_bayes.sum()} loans -> Expected Profit = Rs {profit_bayes:,.0f} | PASS")

