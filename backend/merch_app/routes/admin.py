from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from merch_app.database import get_db
from merch_app import models
from merch_app.schemas import BadgeCreate, ProductCreate, Badge, Product
from merch_app.dependencies import get_current_admin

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