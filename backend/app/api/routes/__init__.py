from fastapi import APIRouter

from app.api.routes import auth, orders, drivers, warehouses, ml, routing

api_router = APIRouter()
api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(orders.router, prefix="/orders", tags=["orders"])
api_router.include_router(drivers.router, prefix="/drivers", tags=["drivers"])
api_router.include_router(warehouses.router, prefix="/warehouses", tags=["warehouses"])
api_router.include_router(ml.router, prefix="/ml", tags=["machine_learning"])
api_router.include_router(routing.router, prefix="/routing", tags=["routing"])
