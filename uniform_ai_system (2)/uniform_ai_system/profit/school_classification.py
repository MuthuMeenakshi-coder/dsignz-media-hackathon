import sqlite3
import pandas as pd

def classify_schools(conn):
    df = pd.read_sql("SELECT * FROM feat_profit_margin", conn)

    def label(margin):
        if margin > 0.4:
            return "High Profit"
        elif margin > 0.2:
            return "Medium Profit"
        return "Low Profit"

    df["school_category"] = df["profit_margin"].apply(label)

    df.to_sql("feat_school_classification", conn, if_exists="replace", index=False)
    return df
