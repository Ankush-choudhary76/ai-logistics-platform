from sqlalchemy import Column, Integer, String, Boolean, Enum
import enum
from app.models.base import Base

class RoleEnum(str, enum.Enum):
    admin = "admin"
    dispatcher = "dispatcher"
    driver = "driver"

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    full_name = Column(String)
    role = Column(Enum(RoleEnum), default=RoleEnum.dispatcher)
    is_active = Column(Boolean, default=True)
