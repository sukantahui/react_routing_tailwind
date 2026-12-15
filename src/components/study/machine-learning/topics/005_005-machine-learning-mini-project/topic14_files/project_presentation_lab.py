import numpy as np

# Topic 14 Lab: 5-Minute Presentation Time Budget & Slide Density Validator
slides = [
    {"id": 1, "title": "Loan Default Loss Cuts +3.8L via Bayes PD*", "sec": 45, "words": 26, "font_pt": 24},
    {"id": 2, "title": "Origination Cutoff & Zero Post-Grant Leaks",  "sec": 45, "words": 30, "font_pt": 20},
    {"id": 3, "title": "Temporal Split + Atomic Pipeline Integrity", "sec": 45, "words": 28, "font_pt": 20},
    {"id": 4, "title": "5-Fold CV Showdown: LogReg Ties Inside 1-SE", "sec": 55, "words": 24, "font_pt": 22},
    {"id": 5, "title": "Sealed Test Profit & Reason Codes Output",    "sec": 50, "words": 27, "font_pt": 22},
    {"id": 6, "title": "Error Audit, DI=0.89 Fairness & PSI Monitor", "sec": 40, "words": 29, "font_pt": 20},
    {"id": 7, "title": "Scope Boundaries & Emergency Fallback Rule",  "sec": 20, "words": 22, "font_pt": 22},
]

total_sec = sum(s["sec"] for s in slides)
max_words = max(s["words"] for s in slides)
min_font = min(s["font_pt"] for s in slides)
results_pct = float(sum(s["sec"] for s in slides[3:6]) / total_sec)

assert total_sec == 300        # Exact 5-minute 300s target!
assert max_words <= 35         # Clean glanceable slides!
assert min_font >= 18          # Projector legible!
assert results_pct >= 0.45     # Nearly half time on Core Eval/Impact/Ethics!

print(f"7-Slide 5-Min Deck Validated: Total={total_sec}s, MaxWords/Slide={max_words}, MinFont={min_font}pt")
print(f"Time Share on Selection/Evaluation/Errors/Ethics = {results_pct:.1%} (>=45% Core Impact) | PASS")

