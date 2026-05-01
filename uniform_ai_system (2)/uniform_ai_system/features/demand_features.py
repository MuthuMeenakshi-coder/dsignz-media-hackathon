import pandas as pd

def build_demand_features(conn):
    df = pd.read_sql(
        """
        SELECT school_id, academic_year, class_grade,
               SUM(enrolled_students) AS students
        FROM student_enrollment
        GROUP BY school_id, academic_year, class_grade
        """,
        conn
    )

    df["year"] = df["academic_year"].str[:4].astype(int)
    df = df.sort_values(["school_id", "class_grade", "year"])

    df["prev_students"] = df.groupby(
        ["school_id", "class_grade"]
    )["students"].shift(1)

    df["growth_rate"] = (
        (df["students"] - df["prev_students"]) / df["prev_students"]
    )

    df["growth_rate"] = df["growth_rate"].fillna(0)

    return df[[
        "school_id",
        "academic_year",
        "class_grade",
        "students",
        "growth_rate"
    ]]
