from pydantic import BaseModel
from typing import Optional

class DriverBase(BaseModel):
    vehicle_type: str
    capacity: float
    current_lat: Optional[float] = None
    current_lng: Optional[float] = None
    is_available: bool = True
    rating: float = 5.0

class DriverCreate(DriverBase):
    user_id: int

class DriverUpdate(BaseModel):
    vehicle_type: Optional[str] = None
    capacity: Optional[float] = None
    current_lat: Optional[float] = None
    current_lng: Optional[float] = None
    is_available: Optional[bool] = None
    rating: Optional[float] = None

class DriverInDBBase(DriverBase):
    id: int
    user_id: Optional[int] = None

    class Config:
        from_attributes = True

class Driver(DriverInDBBase):
    pass
