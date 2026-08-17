import pytest
from fastapi.testclient import TestClient
from backend.app.main import app
from backend.app.database import Base, engine, SessionLocal
from backend.app.models.user import User

client = TestClient(app)


@pytest.fixture(scope="module", autouse=True)
def setup_database():
    Base.metadata.create_all(bind=engine)
    yield


def test_root_endpoint():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json()["status"] == "online"


def test_register_and_login_flow():
    test_username = "teststudent_2026"
    test_email = "teststudent@placement.edu"
    test_password = "securePassword123"

    # Clean up if exists
    db = SessionLocal()
    existing = db.query(User).filter(User.username == test_username).first()
    if existing:
        db.delete(existing)
        db.commit()
    db.close()

    # 1. Register
    reg_res = client.post("/api/v1/auth/register", json={
        "email": test_email,
        "username": test_username,
        "full_name": "Test Student",
        "password": test_password
    })
    assert reg_res.status_code == 201
    assert reg_res.json()["username"] == test_username

    # 2. Login
    login_res = client.post("/api/v1/auth/login", json={
        "username_or_email": test_username,
        "password": test_password
    })
    assert login_res.status_code == 200
    token_data = login_res.json()
    assert "access_token" in token_data
    token = token_data["access_token"]

    # 3. Access Protected /auth/me
    me_res = client.get("/api/v1/auth/me", headers={"Authorization": f"Bearer {token}"})
    assert me_res.status_code == 200
    assert me_res.json()["email"] == test_email
