import sqlite3
import pandas as pd

from decision_support.scenario_input import get_user_scenario
from decision_support.scenario_validation import validate_scenario
from decision_support.scenario_evaluator import evaluate_scenario

from decision_support.insight_rules import generate_rules
from decision_support.suggestion_generator import enhance_insights
from decision_support.insight_nlp import score_insight
from decision_support.priority_ranking import rank_insights
from decision_support.vendor_output_formatter import format_vendor_output


DB_PATH = "uniform_ai.db"


def main():
    print("▶ Running Decision Support Engine...")

    # ---------------------------
    # STEP 1 & 2: USER SCENARIO
    # ---------------------------
    scenario = get_user_scenario()
    scenario = validate_scenario(scenario)
    print(f"▶ Scenario accepted for school: {scenario['school_id']}")

    # ---------------------------
    # STEP 4: SCENARIO EVALUATION
    # ---------------------------
    metrics = evaluate_scenario(scenario)

    # ---------------------------
    # STEP 5: INSIGHT GENERATION
    # ---------------------------
    raw_insights = generate_rules(metrics)

    if not raw_insights:
        print("⚠ No insights generated for this scenario")
        return

    enhanced = enhance_insights(raw_insights, score_insight)
    ranked = rank_insights(enhanced)

    # ---------------------------
    # OUTPUT TO CONSOLE
    # ---------------------------
    format_vendor_output(scenario, metrics, ranked)

    # ---------------------------
    # OPTIONAL: PERSIST RESULTS
    # ---------------------------
    conn = sqlite3.connect(DB_PATH)

    try:
        output_df = pd.DataFrame([
            {
                "school_id": scenario["school_id"],
                "suggestion": ins["suggestion"],
                "confidence": ins["confidence"]
            }
            for ins in ranked
        ])

        output_df.to_sql(
            "decision_support_insights",
            conn,
            if_exists="replace",
            index=False
        )

    finally:
        conn.close()

    print("✅ Module 10 COMPLETE: Decision support insights ready")


if __name__ == "__main__":
    main()
