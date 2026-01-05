from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app import models
from app.schemas import BadgeCreate, ProductCreate, Badge, Product, UserCreate, User
from app.utils.auth import get_password_hash
from app.dependencies import get_current_admin

router = APIRouter()

@router.get("/stats")
def get_stats(db: Session = Depends(get_db), current_admin: models.User = Depends(get_current_admin)):
    badge_count = db.query(models.Badge).count()
    product_count = db.query(models.Product).count()
    user_count = db.query(models.User).count()
    return {
        "badges": badge_count,
        "products": product_count,
        "users": user_count
    }

@router.post("/badges", response_model=Badge)
def create_badge(badge: BadgeCreate, db: Session = Depends(get_db), current_admin: models.User = Depends(get_current_admin)):
    db_badge = models.Badge(**badge.dict())
    db.add(db_badge)
    db.commit()
    db.refresh(db_badge)
    return db_badge

@router.post("/products", response_model=Product)
def create_product(product: ProductCreate, db: Session = Depends(get_db), current_admin: models.User = Depends(get_current_admin)):
    db_product = models.Product(**product.dict())
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product

@router.post("/users", response_model=User)
def create_user(user: UserCreate, db: Session = Depends(get_db), current_admin: models.User = Depends(get_current_admin)):
    db_user = db.query(models.User).filter(models.User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    hashed_password = get_password_hash(user.password)
    db_user = models.User(**user.dict(), password_hash=hashed_password)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user