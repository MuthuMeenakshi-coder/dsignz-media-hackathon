from pydantic import BaseModel, Field
from typing import Literal

class StitchingProductionContract(BaseModel):
    vendor_id: str
    production_date: str
    uniform_item: Literal["Shirt", "Pant", "Skirt"]
    daily_capacity: int = Field(..., gt=0)
    actual_produced: int = Field(..., ge=0)
    delay_flag: Literal["YES", "NO"]
