import pytest
from fastapi import status
from merch_app.utils.auth import create_access_token

def get_auth_header(email):
    """Вспомогательная функция для получения заголовка авторизации"""
    token = create_access_token(data={"sub": email})
    return {"Authorization": f"Bearer {token}"}

def test_get_current_user(client, test_user):
    """Тест получения информации о текущем пользователе"""
    headers = get_auth_header(test_user.email)
    response = client.get("/api/v1/users/me", headers=headers)
    assert response.status_code == 200
    data = response.json()
    assert data["email"] == test_user.email
    assert data["name"] == test_user.name

def test_get_current_user_unauthorized(client):
    """Тест получения текущего пользователя без авторизации"""
    response = client.get("/api/v1/users/me")
    assert response.status_code == 401

def test_update_user(client, test_user):
    """Тест обновления профиля пользователя"""
    headers = get_auth_header(test_user.email)
    response = client.put(
        "/api/v1/users/me",
        json={
            "name": "Updated Name",
            "avatar": "https://example.com/new-avatar.jpg"
        },
        headers=headers
    )
    assert response.status_code == 200
    data = response.json()
    assert data["name"] == "Updated Name"
    assert data["avatar"] == "https://example.com/new-avatar.jpg"

def test_list_users(client, test_user):
    """Тест получения списка пользователей"""
    headers = get_auth_header(test_user.email)
    response = client.get("/api/v1/users/", headers=headers)
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) > 0