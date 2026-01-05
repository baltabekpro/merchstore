from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from merch_app.database import get_db
from merch_app import models
from merch_app.schemas import Product
from merch_app.dependencies import get_current_user

router = APIRouter()

@router.get("/", response_model=list[Product])
def read_products(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    products = db.query(models.Product).offset(skip).limit(limit).all()
    return products

@router.post("/{product_id}/buy")
def buy_product(product_id: str, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    product = db.query(models.Product).filter(models.Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    if current_user.balance < product.price:
        raise HTTPException(status_code=400, detail="Insufficient balance")
    
    # Create transaction
    transaction = models.Transaction(
        type=models.TransactionType.SPENT,
        amount=product.price,
        description=f"Purchase: {product.name}",
        user_id=current_user.id
    )
    db.add(transaction)
    
    # Create order
    order = models.Order(
        product_id=product.id,
        product_name=product.name,
        product_image=product.image_url,
        price=product.price,
        user_id=current_user.id
    )
    db.add(order)
    
    # Update balance
    current_user.balance -= product.price
    
    db.commit()
    return {"message": "Purchase successful"}