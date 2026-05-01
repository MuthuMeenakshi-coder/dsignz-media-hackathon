import sqlite3
import pandas as pd

CLOTH_PER_SIZE = {
    "XS": 1.2,
    "S": 1.4,
    "M": 1.6,
    "L": 1.8,
    "XL": 2.0
}

def estimate_cloth(conn):
    df = pd.read_sql("SELECT * FROM size_quantity_forecast", conn)

    df["cloth_meters"] = df.apply(
        lambda x: x["quantity"] * CLOTH_PER_SIZE.get(x["size"], 1.5),
        axis=1
    )

    result = df.groupby("grade").agg(
        total_cloth_meters=("cloth_meters", "sum")
    ).reset_index()

    result.to_sql("feat_cloth_requirement", conn, if_exists="replace", index=False)
    return result
