import sqlite3
import pandas as pd

# Connect to database
conn = sqlite3.connect('uniform_ai.db')
cursor = conn.cursor()

print("=== DATABASE ANALYSIS ===")

# Get all tables
cursor.execute("SELECT name FROM sqlite_master WHERE type='table'")
tables = cursor.fetchall()
print(f"\n📊 TABLES FOUND ({len(tables)} total):")
for table in tables:
    print(f"  - {table[0]}")

print("\n" + "="*50)

# Check each table
for table in tables:
    table_name = table[0]
    print(f"\n📋 TABLE: {table_name}")
    
    # Get row count
    cursor.execute(f"SELECT COUNT(*) FROM {table_name}")
    count = cursor.fetchone()[0]
    print(f"   Records: {count}")
    
    # Get column info
    cursor.execute(f"PRAGMA table_info({table_name})")
    columns = cursor.fetchall()
    print(f"   Columns: {[col[1] for col in columns]}")
    
    # Show sample data (first 3 rows)
    if count > 0:
        cursor.execute(f"SELECT * FROM {table_name} LIMIT 3")
        sample_data = cursor.fetchall()
        print(f"   Sample data:")
        for i, row in enumerate(sample_data, 1):
            print(f"     Row {i}: {row}")

print("\n" + "="*50)
print("🎯 DATA SUMMARY:")

# Student enrollment summary
cursor.execute("SELECT COUNT(*) FROM student_enrollment")
enrollment_count = cursor.fetchone()[0]
print(f"   📚 Student Enrollment Records: {enrollment_count}")

cursor.execute("SELECT COUNT(DISTINCT school_id) FROM student_enrollment")
unique_schools = cursor.fetchone()[0]
print(f"   🏫 Unique Schools in Enrollment: {unique_schools}")

cursor.execute("SELECT SUM(enrolled_students) FROM student_enrollment")
total_students = cursor.fetchone()[0]
print(f"   👥 Total Students: {total_students}")

# Orders summary
cursor.execute("SELECT COUNT(*) FROM uniform_orders")
orders_count = cursor.fetchone()[0]
print(f"   📦 Uniform Orders: {orders_count}")

# Academic years
cursor.execute("SELECT DISTINCT academic_year FROM student_enrollment ORDER BY academic_year")
years = cursor.fetchall()
print(f"   📅 Academic Years: {[year[0] for year in years]}")

# Schools summary
cursor.execute("SELECT COUNT(*) FROM schools")
schools_table_count = cursor.fetchone()[0]
print(f"   🏢 Schools Table Records: {schools_table_count}")

conn.close()
print("\n✅ Analysis Complete!")