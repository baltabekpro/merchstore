from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey, Enum as SQLEnum
from sqlalchemy.orm import relationship
import uuid
from datetime import datetime
from enum import Enum
from app.database import Base

class BadgeStatus(str, Enum):
    AVAILABLE = "AVAILABLE"
    IN_PROGRESS = "IN_PROGRESS"
    PENDING_APPROVAL = "PENDING_APPROVAL"
    COMPLETED = "COMPLETED"
    RETURNED = "RETURNED"
    EXPIRED = "EXPIRED"

class TransactionType(str, Enum):
    EARNED = "EARNED"
    SPENT = "SPENT"
    SENT = "SENT"
    RECEIVED = "RECEIVED"

class OrderStatus(str, Enum):
    PENDING = "В ожидании"
    ACCEPTED = "Принятые"
    REJECTED = "Отклонённые"
    COMPLETED = "Выполненные"

class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    name = Column(String, nullable=False)
    avatar = Column(String)
    balance = Column(Integer, default=0)
    department = Column(String)
    job_title = Column(String)
    email = Column(String, unique=True, nullable=False)
    password_hash = Column(String, nullable=False)
    is_admin = Column(Boolean, default=False)

    badges = relationship("Badge", back_populates="user")
    transactions = relationship("Transaction", back_populates="user", foreign_keys="Transaction.user_id")
    orders = relationship("Order", back_populates="user")

class Badge(Base):
    __tablename__ = "badges"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    title = Column(String, nullable=False)
    description = Column(String)
    reward = Column(Integer, nullable=False)
    image_url = Column(String)
    status = Column(SQLEnum(BadgeStatus), default=BadgeStatus.AVAILABLE)
    category = Column(String)
    user_id = Column(String, ForeignKey("users.id"))

    user = relationship("User", back_populates="badges")

class Product(Base):
    __tablename__ = "products"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    name = Column(String, nullable=False)
    description = Column(String)
    price = Column(Integer, nullable=False)
    image_url = Column(String)
    category = Column(String)
    is_new = Column(Boolean, default=False)

class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    type = Column(SQLEnum(TransactionType), nullable=False)
    amount = Column(Integer, nullable=False)
    date = Column(DateTime, default=datetime.utcnow)
    description = Column(String)
    from_user_id = Column(String, ForeignKey("users.id"))
    to_user_id = Column(String, ForeignKey("users.id"))
    user_id = Column(String, ForeignKey("users.id"), nullable=False)

    user = relationship("User", back_populates="transactions", foreign_keys=[user_id])
    from_user = relationship("User", foreign_keys=[from_user_id])
    to_user = relationship("User", foreign_keys=[to_user_id])

class Order(Base):
    __tablename__ = "orders"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    product_id = Column(String, ForeignKey("products.id"), nullable=False)
    product_name = Column(String, nullable=False)
    product_image = Column(String)
    price = Column(Integer, nullable=False)
    date = Column(DateTime, default=datetime.utcnow)
    status = Column(SQLEnum(OrderStatus), default=OrderStatus.PENDING)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)

    user = relationship("User", back_populates="orders")

class NewsItem(Base):
    __tablename__ = "news"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    title = Column(String, nullable=False)
    summary = Column(String)
    date = Column(DateTime, default=datetime.utcnow)
    image_url = Column(String)