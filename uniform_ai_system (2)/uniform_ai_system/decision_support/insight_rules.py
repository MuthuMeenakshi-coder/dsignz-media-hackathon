def generate_rules(metrics):
    insights = []
    
    risk_level = metrics.get("risk_level", "MEDIUM")
    delivery_risk = metrics.get("delivery_risk", 0.5)
    profit_percent = metrics.get("profit_percent", 20)
    bottleneck_days = metrics.get("bottleneck_days", 0)
    expected_students = metrics.get("expected_students", 0)

    # High-level risk assessment
    if risk_level == "HIGH":
        insights.append(
            "HIGH RISK: This order requires immediate attention and careful resource planning."
        )
    elif risk_level == "MEDIUM":
        insights.append(
            "MEDIUM RISK: Monitor this order closely and have contingency plans ready."
        )
    else:
        insights.append(
            "LOW RISK: This order is well within normal operational parameters."
        )

    # Delivery risk specific suggestions
    if delivery_risk >= 0.7:
        insights.append(
            "Plan early production and monitor progress weekly to meet the delivery deadline."
        )
        insights.append(
            "Consider allocating additional resources or overtime to ensure timely delivery."
        )
    elif delivery_risk >= 0.4:
        insights.append(
            "Moderate delivery risk detected. Schedule regular progress reviews."
        )

    # Bottleneck management
    if bottleneck_days > 5:
        insights.append(
            "Split stitching work across multiple units to avoid overloading a single production line."
        )
        insights.append(
            "Consider outsourcing part of the production to meet deadlines."
        )

    # Profit margin analysis
    if profit_percent >= 35:
        insights.append(
            "Excellent profit margin! This order is highly profitable and should be prioritized."
        )
    elif profit_percent >= 25:
        insights.append(
            "Good profit margin. This order is financially attractive."
        )
    elif profit_percent >= 15:
        insights.append(
            "Acceptable profit margin, but monitor costs closely."
        )
    else:
        insights.append(
            "Profit margin is low. Review pricing or reduce production costs before accepting the order."
        )

    # Order size considerations
    if expected_students > 1000:
        insights.append(
            "Large order detected. Ensure adequate inventory and production capacity."
        )
        insights.append(
            "Consider phased delivery to manage production load effectively."
        )
    elif expected_students > 500:
        insights.append(
            "Medium-sized order. Standard production planning should suffice."
        )
    else:
        insights.append(
            "Small order. Can be easily accommodated within current capacity."
        )

    # Combined risk and profit recommendations
    if profit_percent >= 25 and delivery_risk < 0.4:
        insights.append(
            "This order is financially strong and operationally safe. Prioritize this school."
        )
    elif profit_percent < 20 and delivery_risk > 0.6:
        insights.append(
            "Both profit and delivery risks are concerning. Consider renegotiating terms."
        )

    # Cost optimization suggestions
    cost_breakdown = metrics.get("cost_breakdown", {})
    if cost_breakdown:
        total_cost = cost_breakdown.get("total_cost_per_unit", 0)
        if total_cost > 50:
            insights.append(
                "Production costs are high. Review supplier contracts and material costs."
            )

    # Ensure we always have at least some insights
    if not insights:
        insights.append(
            "Standard production planning and monitoring procedures should be sufficient."
        )

    return insights
