import pytest
from merch_app.utils.auth import create_access_token

def get_auth_header(email):
    """Вспомогательная функция для получения заголовка авторизации"""
    token = create_access_token(data={"sub": email})
    return {"Authorization": f"Bearer {token}"}

def test_get_orders(client, test_user):
    """Тест получения заказов пользователя"""
    headers = get_auth_header(test_user.email)
    response = client.get("/api/v1/orders/", headers=headers)
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)

def test_get_orders_unauthorized(client):
    """Тест получения заказов без авторизации"""
    response = client.get("/api/v1/orders/")
    assert response.status_code == 401