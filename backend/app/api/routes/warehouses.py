from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.warehouse import Warehouse as WarehouseModel
from app.schemas.warehouse import Warehouse, WarehouseCreate, WarehouseUpdate

router = APIRouter()

@router.get("/", response_model=List[Warehouse])
def read_warehouses(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    warehouses = db.query(WarehouseModel).offset(skip).limit(limit).all()
    return warehouses

@router.post("/", response_model=Warehouse)
def create_warehouse(
    warehouse_in: WarehouseCreate,
    db: Session = Depends(get_db)
):
    db_warehouse = WarehouseModel(**warehouse_in.model_dump())
    db.add(db_warehouse)
    db.commit()
    db.refresh(db_warehouse)
    return db_warehouse
