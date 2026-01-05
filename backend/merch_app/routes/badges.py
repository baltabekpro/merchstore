from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from merch_app.database import get_db
from merch_app import models
from merch_app.schemas import Badge
from merch_app.dependencies import get_current_user

router = APIRouter()

@router.get("/", response_model=list[Badge])
def read_badges(db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    badges = db.query(models.Badge).filter(models.Badge.user_id == current_user.id).all()
    return badges

@router.post("/{badge_id}/take", response_model=Badge)
def take_badge(badge_id: str, db: Session = Depends(get_db), current_user: models.User = Depends(get_current_user)):
    badge = db.query(models.Badge).filter(models.Badge.id == badge_id, models.Badge.status == models.BadgeStatus.AVAILABLE).first()
    if not badge:
        raise HTTPException(status_code=404, detail="Badge not found or not available")
    badge.status = models.BadgeStatus.IN_PROGRESS
    badge.user_id = current_user.id
    db.commit()
    db.refresh(badge)
    return badge