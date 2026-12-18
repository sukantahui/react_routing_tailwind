# Topic 3: Dynamic File Update using 'r+' + tell() + seek()
with open("exam_score.txt", "w") as f:
    f.write("STUDENT=SACHIN\nMARKS=75\nGRADE=B")

print("--- Modifying MARKS=75 to MARKS=95 dynamically WITHOUT erasing file ---")
with open("exam_score.txt", "r+") as f:
    while True:
        pos = f.tell()                   # Bookmark exact start of current line
        line = f.readline()
        if not line:
            break
        if line.startswith("MARKS="):
            f.seek(pos)                  # Jump back to start of this line!
            f.write("MARKS=95")          # Overwrite matching width in-place
            f.flush()                    # Force buffer write to disk immediately
            break

with open("exam_score.txt", "r") as f:
    print(f.read())
