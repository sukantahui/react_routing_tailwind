# Topic 5: CBSE Class XII CS (083) Exam Output Prediction Practice
# Suppose poem.txt contains: "CODING IN PYTHON IS FUN" (23 characters)

with open("poem.txt", "w") as f:
    f.write("CODING IN PYTHON IS FUN")

with open("poem.txt", "rb") as f:
    print("A:", f.read(6))        # b'CODING' -> ptr = 6
    print("B:", f.tell())         # 6
    f.seek(4, 1)                  # ptr = 6 + 4 = 10
    print("C:", f.read(6))        # b'PYTHON' -> ptr = 16
    f.seek(-3, 2)                 # 23 - 3 = 20
    print("D:", f.read())         # b'FUN'    -> ptr = 23
    f.seek(0)                     # rewind to 0
    print("E:", f.tell())         # 0
