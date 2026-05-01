from pydantic import BaseModel, Field
from typing import Literal

class UniformOrdersContract(BaseModel):
    order_id: str
    school_id: str
    academic_year: str
    class_grade: str
    gender: Literal["Male", "Female"]
    uniform_item: Literal["Shirt", "Pant", "Skirt"]
    size: Literal["S", "M", "L", "XL"]
    quantity_ordered: int = Field(..., gt=0)
    order_date: str
    order_type: Literal["INITIAL", "REORDER"]
