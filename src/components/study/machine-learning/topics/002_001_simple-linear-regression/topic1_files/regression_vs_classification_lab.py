"""
Topic 1: Regression vs Classification Comparison in Pure Python
Fits a continuous salary rule AND contrasts it against a classification threshold rule.
"""

def ols_fit(x, y):
    mx, my = sum(x) / len(x), sum(y) / len(y)
    b1 = sum((xi - mx) * (yi - my) for xi, yi in zip(x, y)) / sum((xi - mx) ** 2 for xi in x)
    return my - b1 * mx, b1

# Campus coding test score -> Starting package (INR Lakhs) & Tier label
scores = [52, 58, 63, 70, 76, 82, 88, 93]
ctc_lakhs = [3.1, 3.5, 3.9, 4.6, 5.2, 5.8, 6.5, 7.1]
high_tier = [1 if c >= 5.0 else 0 for c in ctc_lakhs]

b0, b1 = ols_fit(scores, ctc_lakhs)
reg_preds = [b0 + b1 * s for s in scores]
rmse = (sum((y - yp) ** 2 for y, yp in zip(ctc_lakhs, reg_preds)) / len(scores)) ** 0.5

# Classification via derived threshold on continuous forecast
cls_preds = [1 if yp >= 5.0 else 0 for yp in reg_preds]
acc = sum(1 for a, p in zip(high_tier, cls_preds) if a == p) / len(scores)

print(f"Regression Task -> CTC_Lakhs = {b0:.2f} + {b1:.4f}*Score | RMSE = Rs {rmse:.3f}L")
print(f"Classification Task -> High Tier (>=5L) Accuracy = {acc*100:.1f}%")
print()
for s, c, rp, lbl, cp in zip(scores, ctc_lakhs, reg_preds, high_tier, cls_preds):
    print(f"Score={s} | Actual CTC={c:.1f}L | Pred CTC={rp:.2f}L | ActualTier={lbl} | PredTier={cp}")
