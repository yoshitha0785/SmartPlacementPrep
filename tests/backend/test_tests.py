import pytest
from fastapi.testclient import TestClient
from backend.app.main import app

client = TestClient(app)


def test_get_aptitude_questions():
    res = client.get("/api/v1/aptitude/questions")
    assert res.status_code == 200
    questions = res.json()
    assert isinstance(questions, list)
    if len(questions) > 0:
        assert "title" in questions[0]
        assert "option_a" in questions[0]


def test_get_coding_problems():
    res = client.get("/api/v1/coding/problems")
    assert res.status_code == 200
    problems = res.json()
    assert isinstance(problems, list)


def test_get_technical_questions():
    res = client.get("/api/v1/technical/questions")
    assert res.status_code == 200
    assert isinstance(res.json(), list)
