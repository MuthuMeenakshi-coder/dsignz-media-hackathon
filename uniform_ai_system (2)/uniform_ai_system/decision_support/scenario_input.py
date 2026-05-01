def get_user_scenario():
    """
    Captures raw user input for decision simulation
    """

    scenario = {
        "school_id": input("Enter School ID: ").strip(),
        "academic_year": input("Enter Academic Year: ").strip(),

        "expected_students": int(input("Expected Student Count: ")),
        "delivery_deadline_days": int(input("Delivery Deadline (days): ")),

        "urgency": input("Urgency (normal / rush): ").strip().lower(),

        # Optional cost overrides
        "cloth_cost_override": input("Cloth cost override (enter to skip): ").strip(),
        "stitching_cost_override": input("Stitching cost override (enter to skip): ").strip(),
        "transport_cost_override": input("Transport cost override (enter to skip): ").strip(),
    }

    return scenario
