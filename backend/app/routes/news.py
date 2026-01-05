from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app import models
from app.schemas import NewsItem

router = APIRouter()

@router.get("/", response_model=list[NewsItem])
def read_news(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    news = db.query(models.NewsItem).offset(skip).limit(limit).all()
    return news