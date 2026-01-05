from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from merch_app.database import get_db
from merch_app import models
from merch_app.schemas import Order
from merch_app.dependencies import get_current_user

router = APIRouter()

@router.get("/", response_model=list[Order])
def read_orders(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    orders = db.query(models.Order).filter(models.Order.user_id == current_user.id).all()
    return orders