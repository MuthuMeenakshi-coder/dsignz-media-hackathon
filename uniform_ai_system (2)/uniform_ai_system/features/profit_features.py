import pandas as pd

def build_profit_features(conn):
    df = pd.read_sql(
        """
        SELECT school_id,
               SUM(quantity_ordered) AS total_units,
               COUNT(DISTINCT order_id) AS order_count
        FROM uniform_orders
        GROUP BY school_id
        """,
        conn
    )

    df["avg_units_per_order"] = df["total_units"] / df["order_count"]
    return df
