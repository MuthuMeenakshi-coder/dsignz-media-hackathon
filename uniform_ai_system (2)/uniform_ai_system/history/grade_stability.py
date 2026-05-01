import pandas as pd

def build_grade_stability(conn):
    df = pd.read_sql(
        """
        SELECT class_grade, students
        FROM feat_demand
        """,
        conn
    )

    stability = (
        df.groupby("class_grade")
          .agg(volatility=("students", "std"))
          .reset_index()
    )

    stability["volatility"] = stability["volatility"].fillna(0)

    stability["stability_flag"] = stability["volatility"].apply(
        lambda x: "STABLE" if x < 10 else "UNSTABLE"
    )

    return stability
