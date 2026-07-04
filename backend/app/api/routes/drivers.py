from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.session import get_db
from app.models.driver import Driver as DriverModel
from app.schemas.driver import Driver, DriverCreate, DriverUpdate
from app.api.dependencies import get_current_active_user
from app.models.user import User

router = APIRouter()

@router.get("/", response_model=List[Driver])
def read_drivers(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    drivers = db.query(DriverModel).offset(skip).limit(limit).all()
    return drivers

@router.post("/", response_model=Driver)
def create_driver(
    driver_in: DriverCreate,
    db: Session = Depends(get_db)
):
    db_driver = DriverModel(**driver_in.model_dump())
    db.add(db_driver)
    db.commit()
    db.refresh(db_driver)
    return db_driver

@router.put("/{driver_id}", response_model=Driver)
def update_driver(
    driver_id: int,
    driver_in: DriverUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    db_driver = db.query(DriverModel).filter(DriverModel.id == driver_id).first()
    if not db_driver:
        raise HTTPException(status_code=404, detail="Driver not found")
    
    update_data = driver_in.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_driver, field, value)
        
    db.add(db_driver)
    db.commit()
    db.refresh(db_driver)
    return db_driver
