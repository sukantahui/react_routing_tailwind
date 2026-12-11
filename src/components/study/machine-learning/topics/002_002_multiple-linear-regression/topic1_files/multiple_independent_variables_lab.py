"""
Topic 1: Multiple Independent Variables — Design Matrix, k-1 Dummies & Dummy Trap Proof
Demonstrates safe reference encoding (k-1 dummies) vs exact singular rank failure on k dummies.
"""

def det3(M):
    return (
        M[0][0]*(M[1][1]*M[2][2] - M[1][2]*M[2][1])
        - M[0][1]*(M[1][0]*M[2][2] - M[1][2]*M[2][0])
        + M[0][2]*(M[1][0]*M[2][1] - M[1][1]*M[2][0])
    )

# Rows: (Area_100sqft, Zone) across 2 zones + reference Barrackpore
records = [
    (9.0,  "Barrackpore", 43.0),
    (11.0, "Barrackpore", 51.0),
    (10.0, "NewTown",     58.0),
    (12.0, "NewTown",     68.0),
    (11.0, "SaltLake",    70.0),
    (13.0, "SaltLake",    81.0),
]
n = len(records)

# Safe Design Matrix: [1, Area_100, Is_NewTown, Is_SaltLake] -> k-1 = 2 dummies
X_safe = [[1.0, a, 1.0 if z == "NewTown" else 0.0, 1.0 if z == "SaltLake" else 0.0] for a, z, _ in records]

# Trap Design Matrix (keeping all 3 zone dummies + intercept): 1 = D_Bkp + D_NT + D_SL
X_trap = [[1.0, 1.0 if z == "Barrackpore" else 0.0, 1.0 if z == "NewTown" else 0.0, 1.0 if z == "SaltLake" else 0.0] for _, z, _ in records]

# Check 3x3 determinant on first 3 cols of dummy block [1, D_Bkp+D_NT+D_SL] trick
# Notice any linear combo of trap columns [1, D1, D2, D3] gives column 0 = sum(cols 1..3)
col_sum_err = max(abs(row[0] - (row[1] + row[2] + row[3])) for row in X_trap)
print(f"Dummy Variable Trap exact dependency max|1 - (D1+D2+D3)| = {col_sum_err:.1f} -> Singular X^T X!")
print(f"Safe Design Matrix columns = {len(X_safe[0])} (1 intercept + Area + {3-1} zone dummies).")
for i, (row, (_, zone, price)) in enumerate(zip(X_safe, records)):
    print(f"  Row {i} ({zone:<11}): X_row = {row} | Price = Rs {price}L")
