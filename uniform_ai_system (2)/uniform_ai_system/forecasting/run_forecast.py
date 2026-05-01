import sys
from pathlib import Path
import sqlite3

# Add project root to path
PROJECT_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(PROJECT_ROOT))

from config.settings import DB_PATH
from forecasting.demand_forecast import forecast_demand
from forecasting.confidence_score import calculate_confidence

def main():
    print("▶ Running Demand Forecasting Engine...")
    print("USING DB:", DB_PATH)

    conn = sqlite3.connect(DB_PATH)

    forecast_df = forecast_demand(conn)
    forecast_df = calculate_confidence(forecast_df)

    forecast_df.to_sql(
        "forecast_demand",
        conn,
        if_exists="replace",
        index=False
    )

    conn.close()

    print("✅ Module 6 COMPLETE: forecast_demand table created")

if __name__ == "__main__":
    main()
