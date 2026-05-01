import sqlite3
import pandas as pd

def detect_bottlenecks(conn):
    df = pd.read_sql("""
        SELECT vendor_id, production_date,
               daily_capacity, actual_produced
        FROM stitching_production
    """, conn)

    df["capacity_utilization"] = df["actual_produced"] / df["daily_capacity"]
    df["bottleneck_flag"] = df["capacity_utilization"] > 0.9

    output = df.groupby("vendor_id").agg(
        avg_utilization=("capacity_utilization", "mean"),
        bottleneck_days=("bottleneck_flag", "sum")
    ).reset_index()

    output.to_sql("feat_bottleneck_risk", conn, if_exists="replace", index=False)


    return output


def main():
    from storage.db import get_connection
    conn = get_connection()
    detect_bottlenecks(conn)


if __name__ == "__main__":
    main()
