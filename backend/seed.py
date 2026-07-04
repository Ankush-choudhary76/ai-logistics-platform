import os
from sqlalchemy.orm import Session
from app.db.session import engine, SessionLocal
from app.models.base import Base
from app.models.user import User, RoleEnum
from app.models.warehouse import Warehouse
from app.models.driver import Driver
from app.models.order import Order, OrderStatus
from app.core.security import get_password_hash

def seed_db():
    # Ensure tables exist
    Base.metadata.create_all(bind=engine)
    
    db: Session = SessionLocal()
    
    # 1. Check if seeded
    if db.query(User).count() > 0:
        print("Database already seeded.")
        db.close()
        return

    print("Seeding database...")
    
    # 2. Seed Users
    admin = User(
        email="admin@logistics.ai",
        hashed_password=get_password_hash("admin123"),
        full_name="Admin User",
        role=RoleEnum.admin
    )
    db.add(admin)
    db.commit()

    # 3. Seed Warehouses
    wh1 = Warehouse(name="Mumbai Central Hub", lat=19.0760, lng=72.8777)
    wh2 = Warehouse(name="Andheri Depot", lat=19.1136, lng=72.8697)
    db.add_all([wh1, wh2])
    db.commit()
    db.refresh(wh1)
    db.refresh(wh2)

    # 4. Seed Drivers
    d1 = Driver(user_id=admin.id, vehicle_type="Van", capacity=500, current_lat=19.0900, current_lng=72.9000, is_available=True, rating=4.8)
    d2 = Driver(vehicle_type="Scooter", capacity=50, current_lat=19.0850, current_lng=72.8850, is_available=True, rating=4.5)
    d3 = Driver(vehicle_type="Bike", capacity=20, current_lat=19.1200, current_lng=72.8500, is_available=True, rating=4.9)
    d4 = Driver(vehicle_type="Van", capacity=800, current_lat=19.1000, current_lng=72.8900, is_available=True, rating=4.2)
    db.add_all([d1, d2, d3, d4])
    db.commit()

    # 5. Seed Orders (Pending for WH1 and WH2)
    orders = [
        Order(customer_name="John Doe", customer_phone="1234567890", delivery_address="Bandra West", delivery_lat=19.0596, delivery_lng=72.8295, status=OrderStatus.pending, priority=1, warehouse_id=wh1.id),
        Order(customer_name="Alice Smith", customer_phone="1234567890", delivery_address="Juhu", delivery_lat=19.1075, delivery_lng=72.8263, status=OrderStatus.pending, priority=2, warehouse_id=wh1.id),
        Order(customer_name="Bob Johnson", customer_phone="1234567890", delivery_address="Powai", delivery_lat=19.1176, delivery_lng=72.9060, status=OrderStatus.pending, priority=1, warehouse_id=wh2.id),
        Order(customer_name="Sara Williams", customer_phone="1234567890", delivery_address="Dadar", delivery_lat=19.0178, delivery_lng=72.8478, status=OrderStatus.pending, priority=3, warehouse_id=wh1.id),
        Order(customer_name="Mike Brown", customer_phone="1234567890", delivery_address="Goregaon", delivery_lat=19.1663, delivery_lng=72.8526, status=OrderStatus.pending, priority=1, warehouse_id=wh2.id),
    ]
    db.add_all(orders)
    db.commit()

    print("Database seeded successfully!")
    db.close()

if __name__ == "__main__":
    seed_db()
