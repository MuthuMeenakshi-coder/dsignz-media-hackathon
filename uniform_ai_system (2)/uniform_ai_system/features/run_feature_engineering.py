import sqlite3

from features.demand_features import build_demand_features
from features.size_features import build_size_features
from features.production_features import build_production_features
from features.delivery_features import build_delivery_features
from features.profit_features import build_profit_features

DB_PATH = "uniform_ai.db"

def main():
    print("▶ Connecting to database...")
    conn = sqlite3.connect(DB_PATH)

    print("▶ Building demand features...")
    demand = build_demand_features(conn)
    demand.to_sql("feat_demand", conn, if_exists="replace", index=False)

    print("▶ Building size features...")
    size = build_size_features(conn)
    size.to_sql("feat_size_distribution", conn, if_exists="replace", index=False)

    print("▶ Building production features...")
    production = build_production_features(conn)
    production.to_sql("feat_production_capacity", conn, if_exists="replace", index=False)

    print("▶ Building delivery risk features...")
    delivery = build_delivery_features(conn)
    delivery.to_sql("feat_delivery_risk", conn, if_exists="replace", index=False)

    print("▶ Building profit proxy features...")
    profit = build_profit_features(conn)
    profit.to_sql("feat_profit_proxy", conn, if_exists="replace", index=False)

    conn.close()
    print("✅ MODULE 4 COMPLETE: FEATURES READY")

if __name__ == "__main__":
    main()
