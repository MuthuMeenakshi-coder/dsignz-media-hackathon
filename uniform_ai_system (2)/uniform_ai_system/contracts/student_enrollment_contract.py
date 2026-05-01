from pydantic import BaseModel, Field, validator
from typing import Literal
import re

class StudentEnrollmentContract(BaseModel):
    school_id: str = Field(..., min_length=1)
    school_name: str = Field(..., min_length=1)
    academic_year: str
    class_grade: str
    gender: Literal["Male", "Female"]
    enrolled_students: int = Field(..., gt=0)
    record_created_at: str

    @validator("academic_year")
    def academic_year_format(cls, v):
        if not re.match(r"^\d{4}-\d{2}$", v):
            raise ValueError("academic_year must be in YYYY-YY format")
        return v

    @validator("class_grade")
    def class_grade_valid(cls, v):
        if not re.match(r"^Grade ([1-9]|10)$", v):
            raise ValueError("class_grade must be Grade 1 to Grade 10")
        return v
