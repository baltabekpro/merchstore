from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime
from app.models import BadgeStatus, TransactionType, OrderStatus

class UserBase(BaseModel):
    name: str
    avatar: Optional[str] = None
    department: Optional[str] = None
    job_title: Optional[str] = None
    email: EmailStr

class UserCreate(UserBase):
    password: str

class UserUpdate(BaseModel):
    name: Optional[str] = None
    avatar: Optional[str] = None
    department: Optional[str] = None
    job_title: Optional[str] = None

class User(UserBase):
    id: str
    balance: int
    is_admin: bool

    class Config:
        from_attributes = True

class BadgeBase(BaseModel):
    title: str
    description: Optional[str] = None
    reward: int
    image_url: Optional[str] = None
    category: Optional[str] = None

class BadgeCreate(BadgeBase):
    pass

class Badge(BadgeBase):
    id: str
    status: BadgeStatus
    user_id: Optional[str] = None

    class Config:
        from_attributes = True

class ProductBase(BaseModel):
    name: str
    description: Optional[str] = None
    price: int
    image_url: Optional[str] = None
    category: Optional[str] = None
    is_new: bool = False

class ProductCreate(ProductBase):
    pass

class Product(ProductBase):
    id: str

    class Config:
        from_attributes = True

class TransactionBase(BaseModel):
    type: TransactionType
    amount: int
    description: Optional[str] = None
    from_user_id: Optional[str] = None
    to_user_id: Optional[str] = None

class Transaction(TransactionBase):
    id: str
    date: datetime
    user_id: str

    class Config:
        from_attributes = True

class OrderBase(BaseModel):
    product_id: str
    product_name: str
    product_image: Optional[str] = None
    price: int

class Order(OrderBase):
    id: str
    date: datetime
    status: OrderStatus
    user_id: str

    class Config:
        from_attributes = True

class NewsItemBase(BaseModel):
    title: str
    summary: Optional[str] = None
    image_url: Optional[str] = None

class NewsItemCreate(NewsItemBase):
    pass

class NewsItem(NewsItemBase):
    id: str
    date: datetime

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None