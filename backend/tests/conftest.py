import pytest
import sys
import importlib

# Clear any cached modules to ensure we get fresh models
for mod_name in list(sys.modules.keys()):
    if 'merch_app' in mod_name:
        del sys.modules[mod_name]

from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from merch_app.database import Base, get_db
from merch_app.main import app
from merch_app import models
from merch_app.utils.auth import get_password_hash

# Create test database
SQLALCHEMY_DATABASE_URL = "sqlite:///./test.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Drop and recreate all tables
Base.metadata.drop_all(bind=engine)
Base.metadata.create_all(bind=engine)

def override_get_db():
    try:
        db = TestingSessionLocal()
        yield db
    finally:
        db.close()

app.dependency_overrides[get_db] = override_get_db

@pytest.fixture
def client():
    Base.metadata.create_all(bind=engine)
    yield TestClient(app)
    Base.metadata.drop_all(bind=engine)

@pytest.fixture
def test_user(client):
    """Создать тестового пользователя"""
    db = TestingSessionLocal()
    user = models.User(
        id="test-user-1",
        name="Test User",
        email="test@example.com",
        password_hash=get_password_hash("password123"),
        avatar="https://example.com/avatar.jpg",
        balance=1000,
        department="Testing",
        job_title="Tester",
        is_admin=False
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    db.close()
    return user

@pytest.fixture
def admin_user(client):
    """Создать админ пользователя"""
    db = TestingSessionLocal()
    user = models.User(
        id="admin-user-1",
        name="Admin User",
        email="admin@example.com",
        password_hash=get_password_hash("admin123"),
        avatar="https://example.com/admin.jpg",
        balance=5000,
        department="Admin",
        job_title="Administrator",
        is_admin=True
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    db.close()
    return user

@pytest.fixture
def test_product(client):
    """Создать тестовый продукт"""
    db = TestingSessionLocal()
    product = models.Product(
        id="product-1",
        name="Test Product",
        description="A test product",
        price=100,
        image_url="https://example.com/product.jpg",
        category="Test",
        is_new=True
    )
    db.add(product)
    db.commit()
    db.refresh(product)
    db.close()
    return product