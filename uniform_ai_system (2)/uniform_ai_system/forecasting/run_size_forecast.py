import sqlite3
from config.settings import DB_PATH
from forecasting.size_distribution import predict_size_distribution

def main():
    print("▶ Running Size Distribution Prediction...")
    print("USING DB:", DB_PATH)

    conn = sqlite3.connect(DB_PATH)

    size_df = predict_size_distribution(conn)

    size_df.to_sql(
        "size_distribution_forecast",
        conn,
        if_exists="replace",
        index=False
    )

    conn.close()

    print("✅ Module 7 COMPLETE: size_distribution_forecast created")

if __name__ == "__main__":
    main()
