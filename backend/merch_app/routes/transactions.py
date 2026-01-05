from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from merch_app.database import get_db
from merch_app import models
from merch_app.schemas import Transaction
from merch_app.dependencies import get_current_user

router = APIRouter()

@router.get("/", response_model=list[Transaction])
def read_transactions(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    transactions = db.query(models.Transaction).filter(models.Transaction.user_id == current_user.id).all()
    return transactions

@router.post("/send")
def send_currency(to_user_id: str, amount: int, comment: str = "", db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    if current_user.balance < amount:
        raise HTTPException(status_code=400, detail="Insufficient balance")
    to_user = db.query(models.User).filter(models.User.id == to_user_id).first()
    if not to_user:
        raise HTTPException(status_code=404, detail="User not found")
    
    # Create sent transaction
    sent_transaction = models.Transaction(
        type=models.TransactionType.SENT,
        amount=amount,
        description=f"Sent to {to_user.name}: {comment}",
        to_user_id=to_user.id,
        user_id=current_user.id
    )
    db.add(sent_transaction)
    
    # Create received transaction
    received_transaction = models.Transaction(
        type=models.TransactionType.RECEIVED,
        amount=amount,
        description=f"Received from {current_user.name}: {comment}",
        from_user_id=current_user.id,
        user_id=to_user.id
    )
    db.add(received_transaction)
    
    # Update balances
    current_user.balance -= amount
    to_user.balance += amount
    
    db.commit()
    return {"message": "Currency sent successfully"}