import sqlite3
from integrity.relational_checks import run_relational_checks
from integrity.date_normalization import normalize_dates

DB_PATH = "uniform_ai.db"

def main():
    print("▶ Running data integrity guard...")
    conn = sqlite3.connect(DB_PATH)

    print("▶ Normalizing dates...")
    normalize_dates(conn)

    print("▶ Checking relational integrity...")
    run_relational_checks(conn)

    conn.close()
    print("✅ DATA INTEGRITY LAYER PASSED")

if __name__ == "__main__":
    main()
