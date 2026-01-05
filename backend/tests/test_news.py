import pytest
from merch_app.utils.auth import create_access_token

def get_auth_header(email):
    """Вспомогательная функция для получения заголовка авторизации"""
    token = create_access_token(data={"sub": email})
    return {"Authorization": f"Bearer {token}"}

def test_get_transactions(client, test_user):
    """Тест получения транзакций пользователя"""
    headers = get_auth_header(test_user.email)
    response = client.get("/api/v1/transactions/", headers=headers)
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)

def test_get_news(client):
    """Тест получения новостей (публичный эндпоинт)"""
    response = client.get("/api/v1/news/")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)