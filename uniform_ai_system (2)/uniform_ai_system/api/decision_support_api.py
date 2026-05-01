from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional

from decision_support.scenario_validation import validate_scenario
from decision_support.scenario_evaluator import evaluate_scenario
from decision_support.insight_rules import generate_rules
from decision_support.insight_nlp import score_insights
from decision_support.priority_ranking import rank_insights

router = APIRouter()


class DecisionInput(BaseModel):
    school_id: str
    academic_year: str
    expected_students: int
    delivery_deadline_days: int
    urgency: str  # Accept any string value
    cloth_cost_override: Optional[float] = None
    stitching_cost_override: Optional[float] = None
    transport_cost_override: Optional[float] = None


@router.post("/decision-support")
def decision_support(input: DecisionInput):
    try:
        scenario = validate_scenario(input.dict())
        metrics = evaluate_scenario(scenario)

        raw = generate_rules(metrics)
        scores = score_insights(raw)

        insights = [
            {
                "suggestion": text,
                "confidence": round(float(score), 2)
            }
            for text, score in zip(raw, scores)
        ]

        ranked = rank_insights(insights)

        return {
            "decision": metrics["risk_level"],
            "profit_percent": round(metrics["profit_percent"], 2),
            "delivery_risk": round(metrics["delivery_risk"], 2),
            "suggestions": ranked
        }

    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
