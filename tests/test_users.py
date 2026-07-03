import pytest
from api.client.http_client import HttpClient

@pytest.mark.nondestructive
def test_get_users():
    client = HttpClient("https://dummyjson.com")
    response = client.get("/users")
    assert response.status_code == 200