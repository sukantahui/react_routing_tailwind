# Topic 0: Easy Introduction to File Pointer (Think of a Bookmark!)
with open("notes.txt", "w") as f:
    f.write("HELLO PYTHON")

with open("notes.txt", "r") as f:
    print("1. Just opened -> Pointer is at:", f.tell())   # 0

    first_5 = f.read(5)
    print("2. Read 5 chars:", first_5)                      # HELLO
    print("3. Now Pointer is at:", f.tell())                # 5

    f.seek(0)                                               # Jump back to start!
    print("4. After f.seek(0), Pointer:", f.tell())         # 0
    print("5. Read 5 chars again:", f.read(5))              # HELLO
