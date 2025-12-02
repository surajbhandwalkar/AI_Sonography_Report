import pytest
from fastapi.testclient import TestClient
from backend.src.main import app

client = TestClient(app)

def test_upload_image():
    response = client.post("/api/sonography/upload", files={"file": ("test_image.png", open("test_image.png", "rb"))})
    assert response.status_code == 200
    assert "image_id" in response.json()

def test_get_report():
    response = client.get("/api/reports/1")
    assert response.status_code == 200
    assert "report" in response.json()

def test_generate_report():
    response = client.post("/api/reports/generate", json={"image_id": 1})
    assert response.status_code == 200
    assert "report_url" in response.json()