def format_vendor_output(scenario, metrics, ranked_insights):
    """
    Converts technical insights into vendor-friendly language
    """

    profit_pct = metrics["profit_percent"]
    delivery_risk = metrics["delivery_risk"]
    bottleneck_days = metrics["bottleneck_days"]

    # ---- PROFIT LABEL ----
    if profit_pct >= 25:
        profit_label = "GOOD"
    elif profit_pct >= 15:
        profit_label = "MODERATE"
    else:
        profit_label = "LOW"

    # ---- RISK LABEL ----
    if delivery_risk >= 0.7:
        risk_label = "HIGH"
    elif delivery_risk >= 0.4:
        risk_label = "MEDIUM"
    else:
        risk_label = "LOW"

    # ---- PRODUCTION LOAD ----
    if bottleneck_days > 5:
        production_load = "HIGH"
    elif bottleneck_days > 2:
        production_load = "MEDIUM"
    else:
        production_load = "LOW"

    # ---- FINAL DECISION ----
    if profit_label == "GOOD" and risk_label == "LOW":
        decision = "ACCEPT"
    elif profit_label in ["GOOD", "MODERATE"] and risk_label != "HIGH":
        decision = "ACCEPT WITH CAUTION"
    else:
        decision = "REVIEW CAREFULLY"

    # ---- OUTPUT ----
    print("\n🏫 ORDER EVALUATION SUMMARY")
    print(f"School            : {scenario['school_id']}")
    print(f"Academic Year     : {scenario['academic_year']}")
    print(f"Expected Students : {scenario['expected_students']}")
    print(f"Delivery Timeline : {scenario['delivery_deadline_days']} days")

    print("\n💰 PROFIT OVERVIEW")
    print(f"Profit Level      : {profit_label}")
    print(f"Profit Margin     : {round(profit_pct, 2)}%")

    print("\n🧵 PRODUCTION STATUS")
    print(f"Production Load   : {production_load}")

    print("\n🚚 DELIVERY RISK")
    print(f"Risk Level        : {risk_label}")

    print("\n🧠 SYSTEM RECOMMENDATION")
    print(f"FINAL DECISION    : {decision}")

    print("\n📌 KEY SUGGESTIONS")
    for idx, ins in enumerate(ranked_insights[:3], 1):
        print(f"{idx}. {ins['suggestion']}")

    print("\n✅ Decision analysis completed\n")
