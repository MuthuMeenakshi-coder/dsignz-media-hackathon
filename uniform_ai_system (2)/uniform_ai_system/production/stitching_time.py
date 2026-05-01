import sqlite3
import pandas as pd

TIME_PER_UNIT = 0.5  # hours per uniform

def estimate_stitching_time(conn):
    df = pd.read_sql("SELECT * FROM size_quantity_forecast", conn)

    df["stitching_hours"] = df["quantity"] * TIME_PER_UNIT

    result = df.groupby("grade").agg(
        total_stitching_hours=("stitching_hours", "sum")
    ).reset_index()

    result.to_sql("feat_stitching_time", conn, if_exists="replace", index=False)
    return result
