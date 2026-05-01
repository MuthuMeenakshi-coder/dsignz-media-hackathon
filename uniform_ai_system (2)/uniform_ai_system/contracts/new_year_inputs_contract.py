from pydantic import BaseModel, Field
from typing import Literal

class NewYearInputsContract(BaseModel):
    school_id: str
    academic_year: str
    class_grade: str
    expected_student_count: int = Field(..., gt=0)
    size_data_available: Literal["YES", "NO"]
    delivery_deadline: str
    created_at: str
