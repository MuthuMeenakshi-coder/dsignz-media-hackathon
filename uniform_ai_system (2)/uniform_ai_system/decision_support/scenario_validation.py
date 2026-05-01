def validate_scenario(scenario: dict):
    """
    Validates and normalizes user scenario input
    """

    required_fields = [
        "school_id",
        "academic_year",
        "expected_students",
        "delivery_deadline_days",
        "urgency"
    ]

    for field in required_fields:
        if field not in scenario or scenario[field] in ("", None):
            raise ValueError(f"Missing required field: {field}")

    if scenario["expected_students"] <= 0:
        raise ValueError("Expected students must be greater than zero")

    if scenario["delivery_deadline_days"] <= 0:
        raise ValueError("Delivery deadline must be positive")

    # Map frontend urgency values to backend values
    urgency_mapping = {
        "low": "normal",
        "medium": "normal", 
        "high": "rush"
    }
    
    if scenario["urgency"] in urgency_mapping:
        scenario["urgency"] = urgency_mapping[scenario["urgency"]]
    elif scenario["urgency"] not in ["normal", "rush"]:
        raise ValueError("Urgency must be 'low', 'medium', 'high', 'normal', or 'rush'")

    # Normalize optional cost overrides
    for cost_key in [
        "cloth_cost_override",
        "stitching_cost_override",
        "transport_cost_override"
    ]:
        if cost_key in scenario:
            if scenario[cost_key] == "" or scenario[cost_key] is None:
                scenario[cost_key] = None
            else:
                scenario[cost_key] = float(scenario[cost_key])

    return scenario
