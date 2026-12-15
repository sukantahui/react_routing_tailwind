import numpy as np

# Topic 2 Lab: Deterministic Schema-Validated Ingestion, Sentinel Cleaning & Key Assertions
raw_rows = [
    {"id": "00101", "age": "34",   "income": "52000", "dt": "2025-01-12", "target": "0"},
    {"id": "00102", "age": "-999", "income": "?",     "dt": "2025-01-15", "target": "1"},
    {"id": "00103", "age": "47",   "income": "78500", "dt": "2025-02-01", "target": "0"},
    {"id": "00101", "age": "34",   "income": "52000", "dt": "2025-01-12", "target": "0"},  # Silent duplicate ID!
]

NA_TOKENS = {"?", "NA", "N/A", "null", "-", "", "-999"}
seen_ids = set()
clean_records = []
dup_skipped = 0

for row in raw_rows:
    rid = str(row["id"]).strip()  # Keep string ID preserving leading '00' cleanly!
    if rid in seen_ids:
        dup_skipped += 1
        continue
    seen_ids.add(rid)
    age = np.nan if row["age"].strip() in NA_TOKENS else float(row["age"])
    inc = np.nan if row["income"].strip() in NA_TOKENS else float(row["income"])
    y = int(row["target"])
    assert rid.startswith("00")  # Verify leading zeros NOT eaten as int!
    clean_records.append((rid, age, inc, y))

ages = np.array([r[1] for r in clean_records], dtype=float)
incomes = np.array([r[2] for r in clean_records], dtype=float)
assert len(clean_records) == 3 and dup_skipped == 1
assert np.isnan(ages[1]) and np.isnan(incomes[1])  # Sentinel -999 and '?' mapped properly to NaN!

print(f"Loaded Raw={len(raw_rows)} -> Unique Valid={len(clean_records)} (Duplicates Quarantined={dup_skipped})")
print(f"Preserved String ID example: '{clean_records[0][0]}' | Null Ages={int(np.isnan(ages).sum())}, Null Incomes={int(np.isnan(incomes).sum())} | PASS")

