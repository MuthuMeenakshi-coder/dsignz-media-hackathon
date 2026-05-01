import sqlite3
import pandas as pd

SELLING_PRICE = 450

def calculate_revenue(conn):
    df = pd.read_sql("SELECT * FROM feat_demand", conn)
    df["total_revenue"] = df["students"] * SELLING_PRICE

    df.to_sql("feat_revenue", conn, if_exists="replace", index=False)
    return df
