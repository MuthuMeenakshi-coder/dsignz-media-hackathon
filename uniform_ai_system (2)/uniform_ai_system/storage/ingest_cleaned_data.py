import pandas as pd
import sqlite3
from storage.db import get_connection

CLEANED_FILE = "output/cleaned_data.xlsx"
SCHEMA_FILE = "storage/schema.sql"

def create_schema(conn):
    with open(SCHEMA_FILE, "r") as f:
        conn.executescript(f.read())
    conn.commit()

def insert_version(conn):
    cur = conn.cursor()
    cur.execute(
        "INSERT INTO data_versions (source_file) VALUES (?)",
        (CLEANED_FILE,)
    )
    conn.commit()
    return cur.lastrowid

def bulk_insert(df, table, conn, version_id):
    df = df.copy()
    df["version_id"] = version_id
    df.to_sql(table, conn, if_exists="append", index=False)

def main():
    print("▶ Connecting to SQLite database...")
    conn = get_connection()

    print("▶ Creating schema (if not exists)...")
    create_schema(conn)

    print("▶ Creating data version...")
    version_id = insert_version(conn)
    print(f"✔ Version ID: {version_id}")

    xls = pd.ExcelFile(CLEANED_FILE)

    print("▶ Ingesting student_enrollment...")
    bulk_insert(pd.read_excel(xls, "student_enrollment"), "student_enrollment", conn, version_id)

    print("▶ Ingesting uniform_orders...")
    bulk_insert(pd.read_excel(xls, "uniform_orders"), "uniform_orders", conn, version_id)

    print("▶ Ingesting stitching_production...")
    bulk_insert(pd.read_excel(xls, "stitching_production"), "stitching_production", conn, version_id)

    print("▶ Ingesting delivery_logistics...")
    bulk_insert(pd.read_excel(xls, "delivery_logistics"), "delivery_logistics", conn, version_id)

    print("▶ Ingesting new_year_inputs...")
    bulk_insert(pd.read_excel(xls, "new_year_inputs"), "new_year_inputs", conn, version_id)

    conn.close()
    print("✅ MODULE 3 COMPLETE: DATA STORED IN SQLITE")

if __name__ == "__main__":
    main()
