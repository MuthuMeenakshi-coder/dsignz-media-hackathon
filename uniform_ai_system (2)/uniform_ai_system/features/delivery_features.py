import pandas as pd

def build_delivery_features(conn):
    df = pd.read_sql(
        """
        SELECT school_id,
               COUNT(*) AS total_shipments,
               SUM(CASE WHEN delivery_status = 'DELAYED' THEN 1 ELSE 0 END)
                   AS delayed_shipments
        FROM delivery_logistics d
        JOIN uniform_orders u
          ON d.order_id = u.order_id
        GROUP BY school_id
        """,
        conn
    )

    df["delay_rate"] = df["delayed_shipments"] / df["total_shipments"]
    return df
