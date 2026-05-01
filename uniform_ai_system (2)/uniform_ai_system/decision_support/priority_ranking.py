def rank_insights(insights):
    return sorted(insights, key=lambda x: x["confidence"], reverse=True)
