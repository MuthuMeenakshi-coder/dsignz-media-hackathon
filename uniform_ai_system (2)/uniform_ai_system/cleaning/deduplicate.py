import pandas as pd

# ---------------- STUDENT ENROLLMENT ----------------
def dedupe_student_enrollment(df: pd.DataFrame) -> pd.DataFrame:
    key_cols = ["school_id", "academic_year", "class_grade", "gender"]

    df = (
        df.groupby(key_cols, as_index=False)
        .agg({
            "school_name": "first",
            "enrolled_students": "sum",
            "record_created_at": "max"
        })
    )
    return df


# ---------------- UNIFORM ORDERS ----------------
def dedupe_uniform_orders(df: pd.DataFrame) -> pd.DataFrame:
    key_cols = [
        "school_id", "academic_year", "class_grade",
        "gender", "uniform_item", "size", "order_date"
    ]

    df = (
        df.groupby(key_cols, as_index=False)
        .agg({
            "order_id": "first",
            "quantity_ordered": "sum",
            "order_type": "first"
        })
    )
    return df


# ---------------- NEW YEAR INPUTS ----------------
def dedupe_new_year_inputs(df: pd.DataFrame) -> pd.DataFrame:
    key_cols = ["school_id", "academic_year", "class_grade"]

    df = (
        df.groupby(key_cols, as_index=False)
        .agg({
            "expected_student_count": "max",
            "size_data_available": "first",
            "delivery_deadline": "max",
            "created_at": "max"
        })
    )
    return df
