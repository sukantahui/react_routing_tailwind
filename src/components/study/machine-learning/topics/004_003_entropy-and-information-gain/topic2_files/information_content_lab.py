import numpy as np

# Self-Information I(x) = -log2(P(x)) & How Its Weighted Sum Forms Shannon Entropy!
events = [
    ("Sun Rises Today",     0.999),
    ("Regular Attendance",  0.800),
    ("Fair Coin Heads",     0.500),
    ("1-in-8 Rare Fault",   0.125),
    ("1-in-32 Anomaly",     1/32),
    ("1-in-1024 Jackpot",   1/1024),
]

print("=" * 80)
print("TOPIC 2 LAB: SELF-INFORMATION SURPRISE I(x) vs EXPECTED ENTROPY CONTRIBUTION")
print("=" * 80)
for label, p in events:
    info = -np.log2(p)
    weighted = p * info
    print(f"{label:22s} | P={p:6.4f} | Surprise I=-log2(P)={info:6.3f} bits | p*I={weighted:.4f}")

# Prove Additivity Law: P(Coin Heads AND 1-in-8 Fault) = 0.5 * 0.125 = 1/16
p_a, p_b = 0.5, 0.125
print(f"\nAdditivity Proof: I(A)+I(B) = {-np.log2(p_a):.1f} + {-np.log2(p_b):.1f} = {-np.log2(p_a*p_b):.1f} == I(A and B)!")
print("=" * 80)

