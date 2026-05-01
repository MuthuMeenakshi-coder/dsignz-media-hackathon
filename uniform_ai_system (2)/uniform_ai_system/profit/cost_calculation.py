import sqlite3
import pandas as pd

COST_PER_UNIT = 250

def calculate_cost(conn):
    df = pd.read_sql("SELECT * FROM feat_demand", conn)
    df["total_cost"] = df["students"] * COST_PER_UNIT

    df.to_sql("feat_total_cost", conn, if_exists="replace", index=False)
    return df
