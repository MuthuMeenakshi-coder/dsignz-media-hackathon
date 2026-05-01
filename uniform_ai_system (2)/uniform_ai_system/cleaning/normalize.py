import pandas as pd

GRADE_MAP = {f"Grade {i}": f"Grade {i}" for i in range(1, 11)}

GENDER_MAP = {
    "male": "Male",
    "female": "Female",
    "Male": "Male",
    "Female": "Female"
}

def normalize_student_enrollment(df: pd.DataFrame) -> pd.DataFrame:
    df["class_grade"] = df["class_grade"].str.strip().map(GRADE_MAP)
    df["gender"] = df["gender"].str.strip().map(GENDER_MAP)
    return df


def normalize_uniform_orders(df: pd.DataFrame) -> pd.DataFrame:
    df["class_grade"] = df["class_grade"].str.strip()
    df["gender"] = df["gender"].str.strip().map(GENDER_MAP)
    df["uniform_item"] = df["uniform_item"].str.strip().str.title()
    df["size"] = df["size"].str.strip().str.upper()
    df["order_type"] = df["order_type"].str.strip().str.upper()
    return df
