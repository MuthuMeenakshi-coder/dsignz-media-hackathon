import sqlite3
import pandas as pd

def calculate_profit_margin(conn):
    revenue = pd.read_sql("SELECT * FROM feat_revenue", conn)
    cost = pd.read_sql("SELECT * FROM feat_total_cost", conn)

    df = revenue.merge(cost, on="class_grade")
    df["profit"] = df["total_revenue"] - df["total_cost"]
    df["profit_margin"] = df["profit"] / df["total_revenue"]

    df.to_sql("feat_profit_margin", conn, if_exists="replace", index=False)
    return df
