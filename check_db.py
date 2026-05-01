import sqlite3

# Connect to database
conn = sqlite3.connect('uniform_ai.db')
cursor = conn.cursor()

# Get all tables
cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
tables = cursor.fetchall()
print("Tables in database:")
for table in tables:
    print(f"  - {table[0]}")

# Check feat_demand table structure if it exists
try:
    cursor.execute("PRAGMA table_info(feat_demand);")
    columns = cursor.fetchall()
    if columns:
        print("\nfeat_demand table columns:")
        for col in columns:
            print(f"  - {col[1]} ({col[2]})")
    else:
        print("\nfeat_demand table does not exist")
except:
    print("\nfeat_demand table does not exist")

# Check a few sample records from student_enrollment
try:
    cursor.execute("SELECT * FROM student_enrollment LIMIT 3;")
    records = cursor.fetchall()
    print(f"\nSample student_enrollment records:")
    for record in records:
        print(f"  {record}")
except Exception as e:
    print(f"\nError reading student_enrollment: {e}")

conn.close()