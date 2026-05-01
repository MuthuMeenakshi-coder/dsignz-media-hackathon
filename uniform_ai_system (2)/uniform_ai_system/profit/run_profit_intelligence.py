def main():
    print("▶ Running Profit & Risk Intelligence Module...")

    from storage.db import get_connection
    from profit.cost_calculation import calculate_cost
    from profit.revenue_calculation import calculate_revenue
    from profit.profit_margin import calculate_profit_margin
    from profit.risk_scoring import calculate_risk
    from profit.school_classification import classify_schools

    conn = get_connection()

    calculate_cost(conn)
    calculate_revenue(conn)
    calculate_profit_margin(conn)
    calculate_risk(conn)
    classify_schools(conn)

    print("✅ Module 9 COMPLETE: Profitability & risk intelligence generated")


if __name__ == "__main__":
    main()
