import sqlite3

from history.trend_analysis import build_trend_analysis
from history.seasonality_analysis import build_seasonality
from history.grade_stability import build_grade_stability

DB_PATH = "uniform_ai.db"

def main():
    print("▶ Connecting to database...")
    conn = sqlite3.connect(DB_PATH)

    print("▶ Running trend analysis...")
    trend = build_trend_analysis(conn)
    trend.to_sql("hist_trend_analysis", conn, if_exists="replace", index=False)

    print("▶ Running seasonality analysis...")
    season = build_seasonality(conn)
    season.to_sql("hist_seasonality", conn, if_exists="replace", index=False)

    print("▶ Running grade stability analysis...")
    stability = build_grade_stability(conn)
    stability.to_sql("hist_grade_stability", conn, if_exists="replace", index=False)

    conn.close()
    print("✅ MODULE 5 COMPLETE: HISTORICAL PATTERNS READY")

if __name__ == "__main__":
    main()
