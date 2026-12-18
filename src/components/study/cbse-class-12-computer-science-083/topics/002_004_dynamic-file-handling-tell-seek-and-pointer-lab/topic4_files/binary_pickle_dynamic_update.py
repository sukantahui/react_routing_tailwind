# Topic 4: Dynamic Binary Record Update (pickle + tell() + seek() in "rb+")
import pickle

# Step 1: Create sample student binary file
records = [
    {"roll": 101, "name": "Tuhina", "marks": 82},
    {"roll": 102, "name": "Swadeep", "marks": 74},
    {"roll": 103, "name": "Mamata", "marks": 91},
]
with open("students.dat", "wb") as f:
    for r in records:
        pickle.dump(r, f)

# Step 2: Dynamically update Roll 102 marks from 74 -> 94 IN-PLACE!
target_roll = 102
with open("students.dat", "rb+") as f:
    try:
        while True:
            pos = f.tell()               # CRITICAL: Save byte position BEFORE load()!
            student = pickle.load(f)
            if student["roll"] == target_roll:
                student["marks"] = 94    # Same integer type/byte size
                f.seek(pos)              # Jump right back to record start!
                pickle.dump(student, f)  # Overwrite this exact record
                print("Updated Roll 102 in place!")
                break
    except EOFError:
        pass

# Step 3: Verify updated file
with open("students.dat", "rb") as f:
    try:
        while True:
            print(pickle.load(f))
    except EOFError:
        pass
