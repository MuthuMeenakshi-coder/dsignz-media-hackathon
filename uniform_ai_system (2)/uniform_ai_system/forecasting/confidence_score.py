def calculate_confidence(df):
    """
    Confidence score based on data consistency
    """
    df["confidence_score"] = 1 - df["growth"].abs().fillna(0)
    df["confidence_score"] = df["confidence_score"].clip(0.6, 0.95).round(2)
    return df
