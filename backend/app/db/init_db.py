from sqlalchemy.orm import Session
from app.db.session import engine
from app.models.base import Base
# Make sure all models are imported before calling create_all
from app.models import User, Driver, Warehouse, Order

def init_db() -> None:
    # In a real production app, use Alembic migrations
    Base.metadata.create_all(bind=engine)
