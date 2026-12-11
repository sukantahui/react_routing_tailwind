// ============================================================================
// mysqlConnectivityData.js - CBSE Class XII (Code 083) Python-MySQL Examples
// Official Syllabus: mysql.connector, cursor(), execute(), fetchone/many/all,
// rowcount, %s & format() parameterized queries, commit(), rollback(), try-except
// ============================================================================

export const MYSQL_MODULE_SLUG = "006_004_python-mysql-database-connectivity";

export const MYSQL_TOPIC_TITLES = [
  "Need for Database Connectivity",
  "mysql.connector Setup & Driver",
  "connect() Parameters",
  "connection.is_connected()",
  "The Cursor Object",
  "Executing Queries: execute()",
  "fetchall(), fetchone(), fetchmany()",
  "Iterating Cursor Result Sets",
  "INSERT, UPDATE, DELETE & commit()",
  "Parameterized Queries (%s & format)",
  "Exception Handling (try-except)",
  "Complete CRUD App (Student/Bank)",
  "Downloadable Cheatsheet",
  "Output & Coding Practice Lab",
  "10 Sample Papers (20 Marks Each)",
];

export const CBSE_MYSQL_EXAMPLES = [
  {
    id: "ex1",
    category: "Setup & Connect",
    examWeight: "2 Marks · CBSE Basic",
    title: "1. Connect Python to MySQL & Verify with is_connected()",
    syllabusTag: "mysql.connector.connect() + is_connected()",
    code: `import mysql.connector as mc

con = mc.connect(
    host="localhost",
    user="root",
    password="tiger",
    database="SchoolDB"
)

if con.is_connected():
    print("Successfully connected to MySQL Server!")
    print("Server Version:", con.get_server_info())
else:
    print("Connection failed!")

con.close()`,
    output: `Successfully connected to MySQL Server!
Server Version: 8.0.36`,
    boardTip: "CBSE accepts either 'passwd' or 'password' as the keyword parameter in mysql.connector.connect().",
  },
  {
    id: "ex2",
    category: "Setup & Connect",
    examWeight: "3 Marks · DDL via Python",
    title: "2. Create Database & Table Dynamically via Python",
    syllabusTag: "CREATE DATABASE & CREATE TABLE IF NOT EXISTS",
    code: `import mysql.connector as mc

# Step 1: Connect without specifying database first
con = mc.connect(host="localhost", user="root", password="tiger")
cur = con.cursor()

cur.execute("CREATE DATABASE IF NOT EXISTS SchoolDB;")
cur.execute("USE SchoolDB;")

cur.execute("""
    CREATE TABLE IF NOT EXISTS STUDENT (
        RollNo INT PRIMARY KEY,
        SName VARCHAR(35) NOT NULL,
        Stream VARCHAR(20),
        Marks FLOAT
    );
""")

print("Database SchoolDB and Table STUDENT are ready!")
cur.close()
con.close()`,
    output: `Database SchoolDB and Table STUDENT are ready!`,
    boardTip: "DDL statements like CREATE DATABASE and CREATE TABLE auto-commit in MySQL, though calling con.commit() afterward is harmless.",
  },
  {
    id: "ex3",
    category: "INSERT & Parameters",
    examWeight: "3 Marks · Board Favorite",
    title: "3. Insert User-Input Student Record & Commit Changes",
    syllabusTag: "INSERT INTO + input() + %s + con.commit()",
    code: `import mysql.connector as mc

con = mc.connect(host="localhost", user="root", password="tiger", database="SchoolDB")
cur = con.cursor()

rno = int(input("Enter Roll No: "))
name = input("Enter Student Name: ")
stream = input("Enter Stream (Science/Commerce/Humanities): ")
marks = float(input("Enter Marks: "))

query = "INSERT INTO STUDENT (RollNo, SName, Stream, Marks) VALUES (%s, %s, %s, %s);"
cur.execute(query, (rno, name, stream, marks))
con.commit()   # MANDATORY to save INSERT permanently!

print(cur.rowcount, "record inserted into STUDENT table.")
cur.close()
con.close()`,
    output: `Enter Roll No: 105
Enter Student Name: Ananya Sen
Enter Stream (Science/Commerce/Humanities): Science
Enter Marks: 94.5
1 record inserted into STUDENT table.`,
    boardTip: "CRITICAL CBSE RULE: Never put quotes around '%s' in SQL (write VALUES (%s, %s), NOT VALUES ('%s', '%s')). The connector quotes strings automatically!",
  },
  {
    id: "ex4",
    category: "INSERT & Parameters",
    examWeight: "3–4 Marks · Bulk & .format()",
    title: "4. Bulk Insert Using executemany() & .format() Comparison",
    syllabusTag: "cur.executemany() + multiple rows",
    code: `import mysql.connector as mc

con = mc.connect(host="localhost", user="root", password="tiger", database="SchoolDB")
cur = con.cursor()

students = [
    (101, "Aarav Das", "Science", 95.0),
    (102, "RiyaRoy", "Commerce", 88.5),
    (103, "Kabir Bose", "Science", 91.0),
    (104, "Meera Nair", "Humanities", 84.0)
]

sql = "INSERT INTO STUDENT VALUES (%s, %s, %s, %s);"
cur.executemany(sql, students)
con.commit()

print("Total rows inserted in batch:", cur.rowcount)
cur.close()
con.close()`,
    output: `Total rows inserted in batch: 4`,
    boardTip: "executemany() runs a single prepared SQL template over a list of tuples, making multi-row imports clean and fast.",
  },
  {
    id: "ex5",
    category: "SELECT & Fetch",
    examWeight: "3–4 Marks · Most Frequent",
    title: "5. Display All Records Using fetchall() & Tuple Unpacking",
    syllabusTag: "cur.fetchall() + cur.rowcount",
    code: `import mysql.connector as mc

con = mc.connect(host="localhost", user="root", password="tiger", database="SchoolDB")
cur = con.cursor()

cur.execute("SELECT RollNo, SName, Stream, Marks FROM STUDENT ORDER BY Marks DESC;")
records = cur.fetchall()   # Returns a list of tuples

print("Total Students Found:", cur.rowcount)
print("-" * 46)
for rno, name, stream, marks in records:
    print(f"{rno:<6} | {name:<14} | {stream:<12} | {marks:>5.1f}")

cur.close()
con.close()`,
    output: `Total Students Found: 4
----------------------------------------------
101    | Aarav Das      | Science      |  95.0
103    | Kabir Bose     | Science      |  91.0
102    | Riya Roy       | Commerce     |  88.5
104    | Meera Nair     | Humanities   |  84.0`,
    boardTip: "Do NOT call con.commit() after a SELECT statement. Also remember fetchall() returns an empty list [] when zero rows match.",
  },
  {
    id: "ex6",
    category: "SELECT & Fetch",
    examWeight: "3 Marks · Output Question",
    title: "6. Cursor State: fetchone() vs fetchmany(n) Sequential Consumption",
    syllabusTag: "cur.fetchone() + cur.fetchmany(size)",
    code: `import mysql.connector as mc

con = mc.connect(host="localhost", user="root", password="tiger", database="SchoolDB")
cur = con.cursor()

cur.execute("SELECT RollNo, SName, Marks FROM STUDENT ORDER BY RollNo;")

row1 = cur.fetchone()       # Reads 1st tuple (None if empty)
print("Row 1 (fetchone):", row1)

next2 = cur.fetchmany(2)    # Reads NEXT 2 tuples as list
print("Rows 2-3 (fetchmany(2)):", next2)

rest = cur.fetchall()       # Reads only REMAINING unread tuples!
print("Remaining (fetchall):", rest)
print("Total rows fetched so far:", cur.rowcount)

cur.close()
con.close()`,
    output: `Row 1 (fetchone): (101, 'Aarav Das', 95.0)
Rows 2-3 (fetchmany(2)): [(102, 'Riya Roy', 88.5), (103, 'Kabir Bose', 91.0)]
Remaining (fetchall): [(104, 'Meera Nair', 84.0)]
Total rows fetched so far: 4`,
    boardTip: "CBSE Output Trap: fetchone() and fetchmany() advance an internal cursor pointer! Calling fetchall() afterwards ONLY gets remaining unread rows, NOT the whole table again!",
  },
  {
    id: "ex7",
    category: "SELECT & Fetch",
    examWeight: "3–4 Marks · Search Query",
    title: "7. Search & Filter Students by Stream and Minimum Marks",
    syllabusTag: "SELECT ... WHERE Stream = %s AND Marks >= %s",
    code: `import mysql.connector as mc

def search_toppers(stream_name, min_marks):
    con = mc.connect(host="localhost", user="root", password="tiger", database="SchoolDB")
    cur = con.cursor()
    query = "SELECT RollNo, SName, Marks FROM STUDENT WHERE Stream = %s AND Marks >= %s;"
    cur.execute(query, (stream_name, min_marks))
    rows = cur.fetchall()
    if cur.rowcount == 0:
        print(f"No students in {stream_name} with Marks >= {min_marks}.")
    else:
        for row in rows:
            print("Matched:", row)
    cur.close()
    con.close()

search_toppers("Science", 90.0)`,
    output: `Matched: (101, 'Aarav Das', 95.0)
Matched: (103, 'Kabir Bose', 91.0)`,
    boardTip: "Notice if you pass only 1 parameter in a tuple, you MUST include a trailing comma: cur.execute(sql, (roll_no,)) — otherwise Python treats (roll_no) as a plain int and throws TypeError!",
  },
  {
    id: "ex8",
    category: "UPDATE & DELETE",
    examWeight: "3–4 Marks · Board Coding",
    title: "8. Update Student Marks & Verify Affected Row Count",
    syllabusTag: "UPDATE ... SET + con.commit() + cur.rowcount",
    code: `import mysql.connector as mc

con = mc.connect(host="localhost", user="root", password="tiger", database="SchoolDB")
cur = con.cursor()

target_roll = int(input("Enter RollNo to grant 5 bonus marks: "))
cur.execute("UPDATE STUDENT SET Marks = Marks + 5 WHERE RollNo = %s;", (target_roll,))
con.commit()

if cur.rowcount > 0:
    print(f"Updated marks for {cur.rowcount} student successfully.")
else:
    print("RollNo not found; 0 rows updated.")

cur.close()
con.close()`,
    output: `Enter RollNo to grant 5 bonus marks: 102
Updated marks for 1 student successfully.`,
    boardTip: "Without con.commit(), SELECT inside the same Python connection sees temporary changes, but once con.close() runs all uncommitted INSERT/UPDATE/DELETE changes vanish!",
  },
  {
    id: "ex9",
    category: "UPDATE & DELETE",
    examWeight: "3–4 Marks · Transaction Safety",
    title: "9. Safe Delete with User Confirmation & rollback()",
    syllabusTag: "DELETE FROM + con.commit() vs con.rollback()",
    code: `import mysql.connector as mc

con = mc.connect(host="localhost", user="root", password="tiger", database="SchoolDB")
cur = con.cursor()

cur.execute("DELETE FROM STUDENT WHERE Marks < 40.0;")
print(cur.rowcount, "row(s) marked for deletion.")

confirm = input("Permanently save deletion? (Y/N): ")
if confirm.upper() == "Y":
    con.commit()
    print("Changes permanently committed to MySQL.")
else:
    con.rollback()
    print("Transaction rolled back! Zero records lost.")

cur.close()
con.close()`,
    output: `1 row(s) marked for deletion.
Permanently save deletion? (Y/N): N
Transaction rolled back! Zero records lost.`,
    boardTip: "rollback() undoes all pending DML operations since the last commit() (provided InnoDB / transactional storage engine is active, which is default in MySQL 8+).",
  },
  {
    id: "ex10",
    category: "Setup & Connect",
    examWeight: "3 Marks · Error Handling",
    title: "10. Production try-except-finally Block with mysql.connector.Error",
    syllabusTag: "try / except mc.Error / finally close()",
    code: `import mysql.connector as mc

con = None
cur = None
try:
    con = mc.connect(host="localhost", user="root", password="tiger", database="SchoolDB")
    cur = con.cursor()
    cur.execute("SELECT * FROM STUDENT;")
    for row in cur:
        print(row)
except mc.Error as err:
    print("MySQL Error Code:", err.errno)
    print("Error Details:", err.msg)
finally:
    if cur is not None:
        cur.close()
    if con is not None and con.is_connected():
        con.close()
    print("Database resources cleaned up safely.")`,
    output: `(101, 'Aarav Das', 'Science', 95.0)
(102, 'Riya Roy', 'Commerce', 93.5)
(103, 'Kabir Bose', 'Science', 91.0)
Database resources cleaned up safely.`,
    boardTip: "Checking 'con is not None and con.is_connected()' inside finally prevents AttributeError if connect() itself threw an authentication exception.",
  },
  {
    id: "ex11",
    category: "CBSE 5-Mark Board Programs",
    examWeight: "5 Marks · Classic Exam Pattern",
    title: "11. CBSE Question: EMPLOYEE Table Functions (AddEmp & ShowHighPay)",
    syllabusTag: "Table EMPLOYEE(EmpID, EName, Dept, Salary)",
    code: `import mysql.connector as mc

def AddEmp():
    con = mc.connect(host="localhost", user="root", password="tiger", database="CompanyDB")
    cur = con.cursor()
    eid = int(input("EmpID: "))
    ename = input("Name: ")
    dept = input("Dept: ")
    sal = float(input("Salary: "))
    cur.execute("INSERT INTO EMPLOYEE VALUES (%s, %s, %s, %s);", (eid, ename, dept, sal))
    con.commit()
    print("Employee added!")
    cur.close()
    con.close()

def ShowHighPay():
    con = mc.connect(host="localhost", user="root", password="tiger", database="CompanyDB")
    cur = con.cursor()
    # Display employees in IT dept earning > 50000
    cur.execute("SELECT EmpID, EName, Salary FROM EMPLOYEE WHERE Dept=%s AND Salary > %s;", ("IT", 50000))
    for emp in cur.fetchall():
        print(f"ID={emp[0]}, Name={emp[1]}, Salary={emp[2]}")
    cur.close()
    con.close()`,
    output: `EmpID: 204
Name: Sayan Mitra
Dept: IT
Salary: 68500
Employee added!
ID=204, Name=Sayan Mitra, Salary=68500.0`,
    boardTip: "CBSE Section D 5-mark questions almost always ask you to write TWO separate Python functions operating on a given table schema!",
  },
  {
    id: "ex12",
    category: "CBSE 5-Mark Board Programs",
    examWeight: "5 Marks · Practical File Program",
    title: "12. CBSE Practical: Complete Menu-Driven BOOK / Library CRUD System",
    syllabusTag: "Menu Loop: Add, Display, Search, Update Price, Delete",
    code: `import mysql.connector as mc

con = mc.connect(host="localhost", user="root", password="tiger", database="LibraryDB")
cur = con.cursor()

while True:
    print("\\n1. Add Book  2. Show All  3. Update Price  4. Delete Book  5. Exit")
    ch = int(input("Choice: "))
    if ch == 1:
        bid = int(input("BookID: "))
        title = input("Title: ")
        price = float(input("Price: "))
        cur.execute("INSERT INTO BOOK VALUES (%s, %s, %s);", (bid, title, price))
        con.commit()
    elif ch == 2:
        cur.execute("SELECT * FROM BOOK;")
        for b in cur.fetchall():
            print(b)
    elif ch == 3:
        bid = int(input("BookID to revise price: "))
        new_p = float(input("New Price: "))
        cur.execute("UPDATE BOOK SET Price = %s WHERE BookID = %s;", (new_p, bid))
        con.commit()
    elif ch == 4:
        bid = int(input("BookID to delete: "))
        cur.execute("DELETE FROM BOOK WHERE BookID = %s;", (bid,))
        con.commit()
    elif ch == 5:
        break

cur.close()
con.close()`,
    output: `1. Add Book  2. Show All  3. Update Price  4. Delete Book  5. Exit
Choice: 2
(501, 'Computer Science Class XII', 495.0)
(502, 'Python Data Connectivity', 380.0)`,
    boardTip: "This exact menu-driven CRUD pattern is the gold-standard CBSE Class 12 Practical Examination project & viva program!",
  },
];

// Additional CBSE Examples per Topic (Topics 1..11)
export const TOPIC_EXTRA_EXAMPLES = {
  1: [
    {
      title: "Verifying mysql.connector Installation & Version",
      code: `import mysql.connector
print("Connector Version:", mysql.connector.__version__)`,
      output: `Connector Version: 8.3.0`,
    },
    {
      title: "Using Short Alias 'import mysql.connector as mc'",
      code: `import mysql.connector as mc
con = mc.connect(host="localhost", user="root", password="tiger")
print("Connected:", con.is_connected())
con.close()`,
      output: `Connected: True`,
    },
  ],
  2: [
    {
      title: "Using 'passwd' vs 'password' & Custom Port 3306",
      code: `import mysql.connector as mc
con = mc.connect(
    host="127.0.0.1",
    port=3306,
    user="root",
    passwd="tiger",
    database="SchoolDB"
)
print("Connected to DB:", con.database)
con.close()`,
      output: `Connected to DB: SchoolDB`,
    },
    {
      title: "Connecting Without a Database First (Server-Level Admin)",
      code: `import mysql.connector as mc
con = mc.connect(host="localhost", user="root", password="tiger")
cur = con.cursor()
cur.execute("SHOW DATABASES;")
for db in cur.fetchall():
    print(db[0])
con.close()`,
      output: `information_schema
mysql
performance_schema
schooldb`,
    },
  ],
  3: [
    {
      title: "Guard Queries with is_connected() Before Cursor Creation",
      code: `import mysql.connector as mc
con = mc.connect(host="localhost", user="root", password="tiger", database="SchoolDB")
if con.is_connected():
    cur = con.cursor()
    print("Connection ID:", con.connection_id)
    cur.close()
    con.close()
print("After close -> is_connected():", con.is_connected())`,
      output: `Connection ID: 42
After close -> is_connected(): False`,
    },
    {
      title: "Reconnecting Automatically with con.ping(reconnect=True)",
      code: `if not con.is_connected():
    con.ping(reconnect=True, attempts=3, delay=1)
print("Alive:", con.is_connected())`,
      output: `Alive: True`,
    },
  ],
  4: [
    {
      title: "Checking cursor.description (Column Names) & rowcount",
      code: `cur = con.cursor()
cur.execute("SELECT RollNo, SName, Marks FROM STUDENT;")
cols = [col[0] for col in cur.description]
print("Columns:", cols)
rows = cur.fetchall()
print("Row count:", cur.rowcount)`,
      output: `Columns: ['RollNo', 'SName', 'Marks']
Row count: 4`,
    },
    {
      title: "Dictionary Cursor: Accessing Fields by Column Name",
      code: `cur = con.cursor(dictionary=True)
cur.execute("SELECT RollNo, SName FROM STUDENT LIMIT 2;")
for rec in cur.fetchall():
    print(rec["RollNo"], "->", rec["SName"])`,
      output: `101 -> Aarav Das
102 -> Riya Roy`,
    },
  ],
  5: [
    {
      title: "Executing Aggregate SELECT Queries (COUNT, AVG, MAX)",
      code: `cur.execute("SELECT Stream, COUNT(*), AVG(Marks) FROM STUDENT GROUP BY Stream;")
for stream, total, avg_m in cur.fetchall():
    print(f"{stream}: count={total}, avg={avg_m:.2f}")`,
      output: `Science: count=2, avg=93.00
Commerce: count=1, avg=88.50
Humanities: count=1, avg=84.00`,
    },
    {
      title: "Executing ALTER TABLE & DESC Commands via Python",
      code: `cur.execute("ALTER TABLE STUDENT ADD COLUMN IF NOT EXISTS Grade CHAR(2);")
cur.execute("DESC STUDENT;")
for field in cur.fetchall():
    print(field[0], "-", field[1])`,
      output: `RollNo - int
SName - varchar(35)
Stream - varchar(20)
Marks - float
Grade - char(2)`,
    },
  ],
  6: [
    {
      title: "Pagination Loop Using fetchmany(2) Until Exhausted",
      code: `cur.execute("SELECT RollNo, SName FROM STUDENT ORDER BY RollNo;")
batch_no = 1
while True:
    batch = cur.fetchmany(2)
    if not batch:
        break
    print(f"Batch {batch_no}:", batch)
    batch_no += 1`,
      output: `Batch 1: [(101, 'Aarav Das'), (102, 'Riya Roy')]
Batch 2: [(103, 'Kabir Bose'), (104, 'Meera Nair')]`,
    },
    {
      title: "Exhaustion Behavior: Calling fetchone() After fetchall()",
      code: `cur.execute("SELECT SName FROM STUDENT;")
all_rows = cur.fetchall()
extra = cur.fetchone()   # Cursor already at EOF!
print("Fetched all:", len(all_rows))
print("Extra fetchone:", extra)`,
      output: `Fetched all: 4
Extra fetchone: None`,
    },
  ],
  7: [
    {
      title: "Tuple Unpacking Directly Over cur After execute()",
      code: `cur.execute("SELECT RollNo, SName, Marks FROM STUDENT WHERE Marks >= 90;")
for rno, name, marks in cur:
    print(f"Merit Holder -> Roll {rno}: {name} ({marks}%)")`,
      output: `Merit Holder -> Roll 101: Aarav Das (95.0%)
Merit Holder -> Roll 103: Kabir Bose (91.0%)`,
    },
    {
      title: "CBSE Board Question: Count Students Scoring Above Average",
      code: `cur.execute("SELECT RollNo, SName, Marks FROM STUDENT WHERE Marks > (SELECT AVG(Marks) FROM STUDENT);")
cnt = 0
for row in cur.fetchall():
    print(row)
    cnt += 1
print("Total above average:", cnt)`,
      output: `(101, 'Aarav Das', 95.0)
(103, 'Kabir Bose', 91.0)
Total above average: 2`,
    },
  ],
  8: [
    {
      title: "Updating Multiple Rows Based on Stream Condition",
      code: `cur.execute("UPDATE STUDENT SET Marks = Marks + 2 WHERE Stream = 'Science' AND Marks < 98;")
con.commit()
print("Bonus applied to", cur.rowcount, "Science student(s).")`,
      output: `Bonus applied to 2 Science student(s).`,
    },
    {
      title: "Deleting Record by Primary Key & Printing Remaining Table",
      code: `cur.execute("DELETE FROM STUDENT WHERE RollNo = %s;", (104,))
con.commit()
print("Deleted rows:", cur.rowcount)`,
      output: `Deleted rows: 1`,
    },
  ],
  9: [
    {
      title: "Parameterized '%s' Tuple vs Single-Element Trailing Comma Rule",
      code: `roll = int(input("Search RollNo: "))
# CORRECT: (roll,) is a 1-element tuple!
# WRONG:   (roll)  is an integer -> TypeError!
cur.execute("SELECT SName, Marks FROM STUDENT WHERE RollNo = %s;", (roll,))
print(cur.fetchone())`,
      output: `Search RollNo: 101
('Aarav Das', 95.0)`,
    },
    {
      title: "Using str.format() Style Frequently Seen in NCERT Examples",
      code: `stream = "Science"
min_m = 90
# Note: CBSE NCERT shows .format() too, though %s tuple is safer against SQL Injection
q = "SELECT RollNo, SName FROM STUDENT WHERE Stream='{}' AND Marks>{}".format(stream, min_m)
cur.execute(q)
print(cur.fetchall())`,
      output: `[(101, 'Aarav Das'), (103, 'Kabir Bose')]`,
    },
  ],
  10: [
    {
      title: "Handling Duplicate Primary Key (Error 1062) Gracefully",
      code: `import mysql.connector as mc
try:
    cur.execute("INSERT INTO STUDENT VALUES (101, 'Test', 'Science', 80);")
    con.commit()
except mc.IntegrityError as e:
    print("Duplicate RollNo rejected! Code:", e.errno)
    con.rollback()`,
      output: `Duplicate RollNo rejected! Code: 1062`,
    },
    {
      title: "Handling Wrong Password / Missing Database (Error 1045 / 1049)",
      code: `import mysql.connector as mc
try:
    con = mc.connect(host="localhost", user="root", password="wrong", database="MissingDB")
except mc.Error as err:
    print("Login / DB failure:", err.msg)`,
      output: `Login / DB failure: Access denied for user 'root'@'localhost' (using password: YES)`,
    },
  ],
  11: [
    {
      title: "CBSE 5-Mark Banking Account App: Deposit & Withdraw Functions",
      code: `def update_balance(acc_no, amount):
    con = mc.connect(host="localhost", user="root", password="tiger", database="BankDB")
    cur = con.cursor()
    cur.execute("UPDATE ACCOUNT SET Balance = Balance + %s WHERE AccNo = %s;", (amount, acc_no))
    con.commit()
    print("Updated rows:", cur.rowcount)
    cur.close()
    con.close()

update_balance(9001, 2500.0)`,
      output: `Updated rows: 1`,
    },
  ],
};
