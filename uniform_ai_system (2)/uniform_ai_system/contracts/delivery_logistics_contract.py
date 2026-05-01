from pydantic import BaseModel
from typing import Literal

class DeliveryLogisticsContract(BaseModel):
    shipment_id: str
    order_id: str
    dispatch_date: str
    expected_delivery: str
    actual_delivery: str
    delivery_status: Literal["ON_TIME", "DELAYED"]
