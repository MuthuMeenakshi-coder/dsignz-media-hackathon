import pandas as pd

def build_seasonality(conn):
    df = pd.read_sql(
        """
        SELECT order_date, quantity_ordered
        FROM uniform_orders
        """,
        conn
    )

    df["order_date"] = pd.to_datetime(df["order_date"])
    df["month"] = df["order_date"].dt.month

    season = (
        df.groupby("month")
          .agg(avg_order_qty=("quantity_ordered", "mean"))
          .reset_index()
    )

    high = season["avg_order_qty"].quantile(0.75)
    low = season["avg_order_qty"].quantile(0.25)

    def classify_season(x):
        if x >= high:
            return "PEAK"
        elif x <= low:
            return "LOW"
        else:
            return "NORMAL"

    season["season_flag"] = season["avg_order_qty"].apply(classify_season)
    return season
