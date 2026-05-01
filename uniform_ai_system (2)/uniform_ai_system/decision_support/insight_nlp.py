# Lightweight keyword-based insight scoring (no heavy ML dependencies)
# Replaces sentence_transformers to avoid requiring PyTorch installation

PRIORITY_KEYWORDS = ["high", "low", "risk", "profit", "delay", "bottleneck",
                     "critical", "urgent", "shortage", "overflow", "demand", "capacity"]

def score_insights(insights):
    """Score a list of insight strings based on keyword relevance."""
    if not insights:
        return []
    return [score_insight(text) for text in insights]

def score_insight(text):
    """Score a single insight string using keyword matching."""
    score = sum(word in text.lower() for word in PRIORITY_KEYWORDS)
    return round(min(0.95, 0.5 + score * 0.1), 2)
