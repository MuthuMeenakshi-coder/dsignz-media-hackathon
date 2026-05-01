import sqlite3
import pandas as pd

def calculate_risk(conn):
    delivery = pd.read_sql("SELECT * FROM feat_delivery_risk", conn)
    bottleneck = pd.read_sql("SELECT * FROM feat_bottleneck_risk", conn)

    # Create risk score for delivery
    delivery["risk_score"] = delivery.get("delay_rate", 0) * 0.6

    # Create risk score for bottleneck
    bottleneck["risk_score"] = bottleneck.get("avg_utilization", 0) * 0.4

    # Combine both into a single risk table
    df = pd.concat([delivery[["school_id", "risk_score"]].rename(columns={"school_id": "entity_id"}),
                     bottleneck[["vendor_id", "risk_score"]].rename(columns={"vendor_id": "entity_id"})], 
                    ignore_index=True)

    df.to_sql("feat_business_risk", conn, if_exists="replace", index=False)
    return df
