def enhance_insights(insights, scorer):
    enhanced = []

    for ins in insights:
        # Handle both string insights and dict insights
        text = ins if isinstance(ins, str) else ins.get("message", "")
        confidence = scorer(text)

        enhanced.append({
            "suggestion": text,
            "confidence": confidence
        })

    return enhanced
