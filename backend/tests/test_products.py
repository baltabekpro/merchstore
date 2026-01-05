import pytest
from merch_app.utils.auth import create_access_token

def get_auth_header(email):
    """Вспомогательная функция для получения заголовка авторизации"""
    token = create_access_token(data={"sub": email})
    return {"Authorization": f"Bearer {token}"}

def test_list_products(client):
    """Тест получения списка продуктов"""
    response = client.get("/api/v1/products/")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)

def test_buy_product(client, test_user, test_product):
    """Тест покупки продукта"""
    headers = get_auth_header(test_user.email)
    response = client.post(
        f"/api/v1/products/{test_product.id}/buy",
        headers=headers
    )
    assert response.status_code == 200
    assert "success" in response.json()["message"].lower()

def test_buy_product_insufficient_balance(client, test_user, test_product):
    """Тест покупки при недостаточном балансе"""
    # Создаем дорогой продукт
    from tests.conftest import TestingSessionLocal
    from merch_app import models
    
    db = TestingSessionLocal()
    expensive_product = models.Product(
        id="expensive-product",
        name="Expensive Product",
        description="Very expensive",
        price=10000,
        image_url="https://example.com/expensive.jpg",
        category="Luxury"
    )
    db.add(expensive_product)
    db.commit()
    expensive_product_id = expensive_product.id  # Save ID before closing
    db.close()
    
    headers = get_auth_header(test_user.email)
    response = client.post(
        f"/api/v1/products/{expensive_product_id}/buy",
        headers=headers
    )
    assert response.status_code == 400
    assert "Insufficient" in response.json()["detail"]

def test_buy_nonexistent_product(client, test_user):
    """Тест покупки несуществующего продукта"""
    headers = get_auth_header(test_user.email)
    response = client.post(
        "/api/v1/products/nonexistent-id/buy",
        headers=headers
    )
    assert response.status_code == 404