from pydantic import BaseModel
from typing import Optional

class WarehouseBase(BaseModel):
    name: str
    lat: float
    lng: float

class WarehouseCreate(WarehouseBase):
    pass

class WarehouseUpdate(BaseModel):
    name: Optional[str] = None
    lat: Optional[float] = None
    lng: Optional[float] = None

class WarehouseInDBBase(WarehouseBase):
    id: int

    class Config:
        from_attributes = True

class Warehouse(WarehouseInDBBase):
    pass
