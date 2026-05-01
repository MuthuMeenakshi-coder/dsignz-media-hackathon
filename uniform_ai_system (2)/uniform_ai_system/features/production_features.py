import pandas as pd

def build_production_features(conn):
    df = pd.read_sql(
        """
        SELECT vendor_id,
               AVG(actual_produced * 1.0 / daily_capacity) AS avg_utilization,
               AVG(actual_produced) AS avg_output
        FROM stitching_production
        GROUP BY vendor_id
        """,
        conn
    )

    return df
