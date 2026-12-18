# Topic 2: Mastering seek(offset, whence) - Modes 0, 1, 2
with open("alphabet.txt", "wb") as f:
    f.write(b"ABCDEFGHIJKLMNOPQRSTUVWXYZ")

with open("alphabet.txt", "rb") as f:
    # Mode 0 (whence = 0): Jump from START
    f.seek(4, 0)
    print("At byte 4 from start :", f.read(3))   # b'EFG' (cursor is now at 7)

    # Mode 1 (whence = 1): Jump relative to CURRENT position (Binary mode!)
    f.seek(3, 1)                                 # 7 + 3 = 10
    print("Skipped +3 ahead     :", f.read(3))   # b'KLM' (cursor is now at 13)

    f.seek(-5, 1)                                # 13 - 5 = 8 (step backwards!)
    print("Stepped -5 back      :", f.read(2))   # b'IJ'

    # Mode 2 (whence = 2): Jump backwards from END of file (Binary mode!)
    f.seek(-4, 2)                                # 4 bytes before EOF -> 'WXYZ'
    print("Last 4 letters       :", f.read(4))   # b'WXYZ'
