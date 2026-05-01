import pandas as pd

def build_trend_analysis(conn):
    df = pd.read_sql(
        """
        SELECT school_id, class_grade, growth_rate
        FROM feat_demand
        """,
        conn
    )

    trend = (
        df.groupby(["school_id", "class_grade"])
          .agg(avg_growth=("growth_rate", "mean"))
          .reset_index()
    )

    def classify_trend(x):
        if x > 0.05:
            return "GROWING"
        elif x < -0.05:
            return "DECLINING"
        else:
            return "STABLE"

    trend["trend_type"] = trend["avg_growth"].apply(classify_trend)
    return trend
