import pandas as pd

def forecast_demand(conn):
    """
    Predict student & uniform demand using historical data
    """
    df = pd.read_sql("""
        SELECT academic_year, class_grade, SUM(quantity_ordered) AS total_quantity
        FROM uniform_orders
        GROUP BY academic_year, class_grade
    """, conn)

    df["growth"] = df.groupby("class_grade")["total_quantity"].pct_change()
    df["avg_growth"] = df.groupby("class_grade")["growth"].transform("mean")

    df["forecast_quantity"] = (
        df["total_quantity"] * (1 + df["avg_growth"].fillna(0))
    ).round()

    return df
