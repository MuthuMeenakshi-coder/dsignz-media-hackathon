import pandas as pd

def build_size_features(conn):
    df = pd.read_sql(
        """
        SELECT class_grade, size, SUM(quantity_ordered) AS qty
        FROM uniform_orders
        GROUP BY class_grade, size
        """,
        conn
    )

    total = df.groupby("class_grade")["qty"].transform("sum")
    df["size_ratio"] = df["qty"] / total

    return df
