import sqlite3
import pandas as pd

DATE_COLUMNS = {
    "uniform_orders": ["order_date"],
    "stitching_production": ["production_date"],
    "delivery_logistics": ["dispatch_date", "expected_delivery", "actual_delivery"],
    "new_year_inputs": ["delivery_deadline", "created_at"],
    "student_enrollment": ["record_created_at"]
}

def normalize_dates(conn: sqlite3.Connection):
    cursor = conn.cursor()

    for table, columns in DATE_COLUMNS.items():
        df = pd.read_sql(f"SELECT * FROM {table}", conn)

        for col in columns:
            if col in df.columns:
                df[col] = pd.to_datetime(
                    df[col],
                    errors="raise",
                    format="mixed"
                ).dt.strftime("%Y-%m-%d")

        # 🔒 UPDATE ROWS IN-PLACE (NO TABLE REPLACE)
        for _, row in df.iterrows():
            set_clause = ", ".join([f"{col}=?" for col in columns if col in df.columns])
            values = [row[col] for col in columns if col in df.columns]

            query = f"""
            UPDATE {table}
            SET {set_clause}
            WHERE id = ?
            """
            cursor.execute(query, values + [row["id"]])

    conn.commit()
    print("✅ Date normalization completed safely")
