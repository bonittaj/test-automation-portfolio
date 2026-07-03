"""Extended user API tests with fixtures."""
import pytest
from api.utils import validate_response, validate_json_response


@pytest.mark.nondestructive
@pytest.mark.integration
def test_get_users(http_client):
    """Test retrieving all users."""
    response = http_client.get("/users")
    validate_response(response, 200)
    data = validate_json_response(response)
    assert "users" in data
    assert isinstance(data["users"], list)


@pytest.mark.nondestructive
@pytest.mark.integration
def test_get_users_count(http_client):
    """Test that users endpoint returns data."""
    response = http_client.get("/users")
    validate_response(response, 200)
    data = validate_json_response(response)
    assert data["total"] > 0


@pytest.mark.nondestructive
@pytest.mark.smoke
def test_get_single_user(http_client):
    """Test retrieving a single user."""
    response = http_client.get("/users/1")
    validate_response(response, 200)
    data = validate_json_response(response)
    assert data["id"] == 1
    assert "firstName" in data


@pytest.mark.nondestructive
@pytest.mark.parametrize("user_id", [1, 2, 3, 4, 5])
@pytest.mark.integration
def test_get_multiple_users(http_client, user_id):
    """Test retrieving multiple users by ID."""
    response = http_client.get(f"/users/{user_id}")
    validate_response(response, 200)
    data = validate_json_response(response)
    assert data["id"] == user_id
