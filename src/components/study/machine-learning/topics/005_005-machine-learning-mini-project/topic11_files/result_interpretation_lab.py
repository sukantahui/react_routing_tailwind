import numpy as np

# Topic 11 Lab: Local Row Attributions (TP, FP, FN) + Automated Error Taxonomy Breakdown
rng = np.random.default_rng(1111)
n = 150
usage_drop = rng.uniform(0, 1, n)      # High = risky drop
tickets = rng.integers(0, 5, n)        # High = risky friction
hidden_card_exp = rng.binomial(1, 0.20, n)  # Unobserved involuntary trigger!

# True outcome depends on usage_drop + tickets + UNOBSERVED payment expiry
logit = 2.5 * usage_drop + 0.65 * tickets + 4.5 * hidden_card_exp - 2.6
y = (rng.uniform(0, 1, n) < (1.0 / (1.0 + np.exp(-logit)))).astype(int)

# Model sees strictly usage_drop & tickets (standardized)
X = np.column_stack([usage_drop, tickets])
Z = (X - X.mean(0)) / X.std(0)
w, b = np.array([0.85, 0.90]), -1.15  # Clean trained standardized weights
probs = 1.0 / (1.0 + np.exp(-(Z @ w + b)))
pred = (probs >= 0.35).astype(int)

# Inspect False Negatives (y=1 yet pred=0) -> Error Taxonomy check!
fn_idx = np.where((y == 1) & (pred == 0))[0]
fn_due_to_card = float(np.mean(hidden_card_exp[fn_idx])) if len(fn_idx) else 0.0

# Audit Top Risk Row Attribution
top_i = int(np.argmax(probs))
contribs = Z[top_i] * w
assert abs(float(b + np.sum(contribs)) - float(Z[top_i] @ w + b)) < 1e-9

print(f"Top Flagged Sample #{top_i} (Prob={probs[top_i]:.2f}): Base={b:.2f} + [UsageDrop={contribs[0]:+.2f}, Tickets={contribs[1]:+.2f}]")
print(f"Error Taxonomy Audit: {len(fn_idx)} False Negatives found -> {fn_due_to_card:.1%} carried missing Card-Expiry factor!")
assert len(fn_idx) > 0 and fn_due_to_card > 0.25
print("Discovery: Error review pinpointed unobserved Billing/Card-Expiry feature for v2! PASS")

