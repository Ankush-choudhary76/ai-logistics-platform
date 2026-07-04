from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Enum
from sqlalchemy.orm import relationship
import enum
from datetime import datetime
from app.models.base import Base

class OrderStatus(str, enum.Enum):
    pending = "pending"
    assigned = "assigned"
    picked_up = "picked_up"
    delivered = "delivered"
    delayed = "delayed"

class Order(Base):
    __tablename__ = "orders"

    id = Column(Integer, primary_key=True, index=True)
    customer_name = Column(String)
    customer_phone = Column(String)
    delivery_address = Column(String)
    delivery_lat = Column(Float)
    delivery_lng = Column(Float)
    
    status = Column(Enum(OrderStatus), default=OrderStatus.pending)
    priority = Column(Integer, default=1) # Higher is higher priority
    
    created_at = Column(DateTime, default=datetime.utcnow)
    target_delivery_time = Column(DateTime, nullable=True)
    actual_delivery_time = Column(DateTime, nullable=True)
    predicted_eta = Column(DateTime, nullable=True)
    
    warehouse_id = Column(Integer, ForeignKey("warehouses.id"))
    driver_id = Column(Integer, ForeignKey("drivers.id"), nullable=True)
    
    warehouse = relationship("Warehouse", back_populates="orders")
    driver = relationship("Driver", back_populates="orders")
