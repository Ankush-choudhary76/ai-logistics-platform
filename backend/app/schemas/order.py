from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from app.models.order import OrderStatus

class OrderBase(BaseModel):
    customer_name: str
    customer_phone: str
    delivery_address: str
    delivery_lat: float
    delivery_lng: float
    status: OrderStatus = OrderStatus.pending
    priority: int = 1
    target_delivery_time: Optional[datetime] = None
    warehouse_id: int

class OrderCreate(OrderBase):
    pass

class OrderUpdate(BaseModel):
    status: Optional[OrderStatus] = None
    driver_id: Optional[int] = None
    actual_delivery_time: Optional[datetime] = None
    predicted_eta: Optional[datetime] = None

class OrderInDBBase(OrderBase):
    id: int
    created_at: datetime
    driver_id: Optional[int] = None
    actual_delivery_time: Optional[datetime] = None
    predicted_eta: Optional[datetime] = None

    class Config:
        from_attributes = True

class Order(OrderInDBBase):
    pass
