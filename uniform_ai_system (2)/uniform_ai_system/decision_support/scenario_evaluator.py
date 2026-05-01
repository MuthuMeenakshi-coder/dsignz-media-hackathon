import sqlite3
import pandas as pd


def evaluate_scenario(scenario, db_path="uniform_ai.db"):
    """
    Combines user scenario with historical intelligence
    and computes decision-level metrics.
    """

    conn = sqlite3.connect(db_path)

    # --- Pull intelligence tables ---
    # Note: feat_profit_margin is grouped by class_grade, not school_id
    profit_df = pd.read_sql(
        "SELECT profit_margin FROM feat_profit_margin", conn
    )

    risk_df = pd.read_sql(
        "SELECT school_id, delay_rate FROM feat_delivery_risk", conn
    )

    bottleneck_df = pd.read_sql(
        "SELECT bottleneck_days FROM feat_bottleneck_risk", conn
    )

    # --- Match scenario entity ---
    school_id = scenario["school_id"]

    # Use averages since profit_margin is grouped by class_grade
    profit_margin = profit_df["profit_margin"].mean() if len(profit_df) > 0 else 0.0

    delivery_risk = risk_df.loc[
        risk_df["school_id"] == school_id, "delay_rate"
    ].values
    delivery_risk = float(delivery_risk[0]) if len(delivery_risk) else risk_df["delay_rate"].mean() if len(risk_df) > 0 else 0.0

    bottleneck_days = bottleneck_df["bottleneck_days"].mean() if len(bottleneck_df) > 0 else 0
    bottleneck_days = int(bottleneck_days)

    # --- Scenario overrides and calculations ---
    expected_students = scenario["expected_students"]
    delivery_deadline_days = scenario.get("delivery_deadline_days", 30)
    urgency = scenario.get("urgency", "medium").lower()
    
    # Cost calculations with overrides
    cloth_cost = float(scenario.get("cloth_cost_override")) if scenario.get("cloth_cost_override") else 25.0
    stitching_cost = float(scenario.get("stitching_cost_override")) if scenario.get("stitching_cost_override") else 15.0
    transport_cost = float(scenario.get("transport_cost_override")) if scenario.get("transport_cost_override") else 8.0
    
    cost_per_unit = cloth_cost + stitching_cost + transport_cost
    price_per_unit = 450  # Standard selling price
    
    revenue = expected_students * price_per_unit
    cost = expected_students * cost_per_unit
    profit_value = revenue - cost

    profit_percent = (profit_value / revenue) * 100 if revenue > 0 else 0

    # --- Enhanced Risk Logic ---
    # Base risk from historical data
    base_risk = delivery_risk
    
    # Adjust risk based on delivery deadline
    if delivery_deadline_days <= 10:
        deadline_risk = 0.3  # High risk for very tight deadlines
    elif delivery_deadline_days <= 20:
        deadline_risk = 0.15  # Medium risk
    elif delivery_deadline_days <= 30:
        deadline_risk = 0.05  # Low risk
    else:
        deadline_risk = 0.0  # No additional risk for longer deadlines
    
    # Adjust risk based on urgency
    urgency_risk = {
        "high": 0.2,
        "medium": 0.05,
        "low": 0.0
    }.get(urgency, 0.05)
    
    # Adjust risk based on order size (larger orders = higher risk)
    if expected_students > 1000:
        size_risk = 0.2
    elif expected_students > 500:
        size_risk = 0.1
    elif expected_students > 200:
        size_risk = 0.05
    else:
        size_risk = 0.0
    
    # Adjust risk based on profit margin (lower margin = higher risk)
    if profit_percent < 15:
        margin_risk = 0.15
    elif profit_percent < 25:
        margin_risk = 0.05
    else:
        margin_risk = 0.0
    
    # Combine all risk factors
    total_risk = min(1.0, base_risk + deadline_risk + urgency_risk + size_risk + margin_risk)
    
    # Bottleneck consideration - only flag if both conditions are severe
    bottleneck_flag = (bottleneck_days > 10) and (delivery_deadline_days < 15)
    
    # Final risk level determination
    if total_risk > 0.6 or bottleneck_flag:
        risk_level = "HIGH"
    elif total_risk > 0.425:
        risk_level = "MEDIUM"
    else:
        risk_level = "LOW"

    conn.close()
    
    return {
        "school_id": school_id,
        "expected_students": expected_students,
        "expected_revenue": round(revenue, 2),
        "expected_profit": round(profit_value, 2),
        "profit_percent": round(profit_percent, 2),
        "delivery_risk": round(total_risk, 2),
        "bottleneck_days": bottleneck_days,
        "risk_level": risk_level,
        "cost_breakdown": {
            "cloth_cost": cloth_cost,
            "stitching_cost": stitching_cost,
            "transport_cost": transport_cost,
            "total_cost_per_unit": cost_per_unit
        }
    }
