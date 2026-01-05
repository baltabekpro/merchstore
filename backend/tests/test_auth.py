import pytest
from fastapi import status

def test_register(client):
    """Тест регистрации нового пользователя"""
    response = client.post(
        "/api/v1/auth/register",
        json={
            "name": "New User",
            "email": "newuser@example.com",
            "password": "password123",
            "avatar": "https://example.com/avatar.jpg",
            "department": "Development",
            "job_title": "Developer"
        }
    )
    assert response.status_code == 200
    data = response.json()
    assert data["email"] == "newuser@example.com"
    assert data["name"] == "New User"

def test_register_duplicate_email(client, test_user):
    """Тест регистрации с дублирующимся email"""
    response = client.post(
        "/api/v1/auth/register",
        json={
            "name": "Another User",
            "email": "test@example.com",
            "password": "password123",
            "avatar": "https://example.com/avatar.jpg",
            "department": "Development",
            "job_title": "Developer"
        }
    )
    assert response.status_code == 400
    assert "already registered" in response.json()["detail"]

def test_login(client, test_user):
    """Тест логина пользователя"""
    response = client.post(
        "/api/v1/auth/login",
        data={
            "username": "test@example.com",
            "password": "password123"
        }
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"

def test_login_wrong_password(client, test_user):
    """Тест логина с неправильным паролем"""
    response = client.post(
        "/api/v1/auth/login",
        data={
            "username": "test@example.com",
            "password": "wrongpassword"
        }
    )
    assert response.status_code == 401

def test_login_nonexistent_user(client):
    """Тест логина несуществующего пользователя"""
    response = client.post(
        "/api/v1/auth/login",
        data={
            "username": "nonexistent@example.com",
            "password": "password123"
        }
    )
    assert response.status_code == 401