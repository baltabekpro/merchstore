#!/usr/bin/env python
import sys
import os
sys.path.insert(0, os.path.dirname(__file__))

from app.database import SessionLocal, engine, Base
from app.models import Product, NewsItem, User
from app.utils.auth import get_password_hash
import uuid
from datetime import datetime

def create_initial_data():
    # Create tables
    Base.metadata.create_all(bind=engine)

    db = SessionLocal()
    try:
        # Check if data already exists
        if db.query(Product).first():
            print("Data already exists")
            return

        # Create products
        products = [
            Product(
                id=str(uuid.uuid4()),
                name="Фирменное худи",
                description="Теплое и уютное худи с логотипом компании.",
                price=1000,
                image_url="https://picsum.photos/seed/hoodie/400/400",
                category="Одежда",
                is_new=True
            ),
            Product(
                id=str(uuid.uuid4()),
                name="Эко-бутылка",
                description="Для воды и напитков.",
                price=250,
                image_url="https://picsum.photos/seed/bottle/400/400",
                category="Аксессуары"
            ),
            Product(
                id=str(uuid.uuid4()),
                name="Беспроводная мышь",
                description="Высокая точность и удобство.",
                price=800,
                image_url="https://picsum.photos/seed/mouse/400/400",
                category="Электроника"
            ),
            Product(
                id=str(uuid.uuid4()),
                name="Набор блокнотов",
                description="Премиальная бумага для записей.",
                price=150,
                image_url="https://picsum.photos/seed/notebook/400/400",
                category="Канцелярия"
            ),
            Product(
                id=str(uuid.uuid4()),
                name="Кружка для кофе",
                description="Для бодрого утра.",
                price=100,
                image_url="https://picsum.photos/seed/mug/400/400",
                category="Аксессуары",
                is_new=True
            )
        ]

        # Create news
        news = [
            NewsItem(
                id=str(uuid.uuid4()),
                title="Цели Q3 достигнуты!",
                summary="Отличная работа, мы выполнили квартальный план.",
                date=datetime(2023, 10, 25),
                image_url="https://picsum.photos/seed/news1/800/400"
            ),
            NewsItem(
                id=str(uuid.uuid4()),
                title="Новый мерч",
                summary="В магазине появилась зимняя коллекция одежды.",
                date=datetime(2023, 10, 20),
                image_url="https://picsum.photos/seed/news2/800/400"
            )
        ]

        # Create admin user
        admin = User(
            id=str(uuid.uuid4()),
            name="Admin User",
            email="admin@example.com",
            password_hash=get_password_hash("admin"),
            balance=10000,
            is_admin=True
        )

        db.add_all(products)
        db.add_all(news)
        db.add(admin)
        db.commit()
        print("Initial data created")

    except Exception as e:
        print(f"Error: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    create_initial_data()