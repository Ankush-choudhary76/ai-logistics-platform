from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Dict, Any

from app.db.session import get_db
from app.models.user import User
from app.models.order import Order, OrderStatus
from app.models.driver import Driver
from app.models.warehouse import Warehouse
from app.api.dependencies import get_current_active_user
from app.services.routing_service import routing_service
from pydantic import BaseModel

router = APIRouter()

class RouteOptimizationRequest(BaseModel):
    warehouse_id: int
    driver_ids: List[int]
    order_ids: List[int]

@router.post("/optimize")
def optimize_routes(req: RouteOptimizationRequest, db: Session = Depends(get_db)):
    # Fetch Warehouse
    warehouse = db.query(Warehouse).filter(Warehouse.id == req.warehouse_id).first()
    if not warehouse:
        raise HTTPException(status_code=404, detail="Warehouse not found")
        
    warehouse_loc = (warehouse.lat, warehouse.lng)
    
    # Fetch Orders
    orders = db.query(Order).filter(Order.id.in_(req.order_ids)).all()
    if not orders:
        raise HTTPException(status_code=404, detail="No valid orders found")
        
    order_locations = [(o.delivery_lat, o.delivery_lng) for o in orders]
    order_ids = [o.id for o in orders]
    
    # Run Optimization
    result = routing_service.optimize_routes(
        warehouse_location=warehouse_loc,
        order_locations=order_locations,
        order_ids=order_ids,
        num_vehicles=len(req.driver_ids)
    )
    
    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])
        
    # Optional: Update DB with driver assignments
    # We map vehicle_id (0 to N) to actual driver_ids
    for route in result["routes"]:
        vehicle_idx = route["vehicle_id"]
        if vehicle_idx < len(req.driver_ids):
            actual_driver_id = req.driver_ids[vehicle_idx]
            route["actual_driver_id"] = actual_driver_id
            
            # Update orders in DB
            for o_id in route["order_sequence"]:
                order_db = next((o for o in orders if o.id == o_id), None)
                if order_db:
                    order_db.driver_id = actual_driver_id
                    order_db.status = OrderStatus.assigned
                    
    db.commit()
    
    return result
