import sqlite3
import pandas as pd

def calculate_size_quantity(conn):
    demand = pd.read_sql("SELECT * FROM feat_demand", conn)
    size_dist = pd.read_sql("SELECT * FROM feat_size_distribution", conn)

    # Rename columns for consistent merging
    demand_renamed = demand.rename(columns={"class_grade": "grade", "students": "predicted_students"})
    size_dist_renamed = size_dist.rename(columns={"class_grade": "grade", "size_ratio": "size_probability"})

    merged = demand_renamed.merge(size_dist_renamed, on="grade", how="inner")

    merged["quantity"] = (merged["predicted_students"] * merged["size_probability"]).round().astype(int)

    output = merged[["grade", "size", "quantity"]]
    output.to_sql("size_quantity_forecast", conn, if_exists="replace", index=False)

    return output
