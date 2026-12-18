# Topic 1: Mastering tell() with Super Easy Examples
with open("story.txt", "w") as f:
    f.write("APPLE\nBANANA\nCHERRY")

# Example 1: Measuring exact file size in bytes without reading loops
with open("story.txt", "rb") as f:
    f.seek(0, 2)                                # Jump straight to End of File
    print("Total File Size (bytes):", f.tell()) # Returns total bytes!

# Example 2: Tracking byte offset of each line (Line Index!)
with open("story.txt", "r") as f:
    line_num = 1
    while True:
        start_pos = f.tell()                    # Bookmark line start
        line = f.readline()
        if not line:
            break
        print(f"Line {line_num} starts at byte {start_pos}: {line.strip()}")
        line_num += 1
