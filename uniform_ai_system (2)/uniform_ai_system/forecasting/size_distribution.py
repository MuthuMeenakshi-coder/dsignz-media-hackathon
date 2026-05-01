import pandas as pd

def predict_size_distribution(conn):
    """
    Predict size-wise probability & quantity
    """

    # Historical size distribution
    hist = pd.read_sql("""
        SELECT class_grade, size, SUM(quantity_ordered) AS size_qty
        FROM uniform_orders
        GROUP BY class_grade, size
    """, conn)

    hist["size_prob"] = hist.groupby("class_grade", as_index=False)["size_qty"] \
                             .transform(lambda x: x / x.sum())

    # Forecasted total quantity
    forecast = pd.read_sql("""
        SELECT class_grade, forecast_quantity
        FROM forecast_demand
    """, conn)

    # Merge
    merged = hist.merge(forecast, on="class_grade")

    # Final size-wise quantity
    merged["forecast_size_qty"] = (
        merged["size_prob"] * merged["forecast_quantity"]
    ).round()

    return merged[[
        "class_grade",
        "size",
        "size_prob",
        "forecast_size_qty"
    ]]
