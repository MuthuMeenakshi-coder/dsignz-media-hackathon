import pandas as pd

def check_production_logic(df: pd.DataFrame):
    invalid = df[df["actual_produced"] > df["daily_capacity"]]
    if not invalid.empty:
        raise ValueError(
            f"Production logic error: actual_produced > daily_capacity\n{invalid}"
        )


def check_delivery_logic(df: pd.DataFrame):
    invalid = df[df["actual_delivery"] < df["dispatch_date"]]
    if not invalid.empty:
        raise ValueError(
            f"Delivery logic error: actual_delivery < dispatch_date\n{invalid}"
        )
