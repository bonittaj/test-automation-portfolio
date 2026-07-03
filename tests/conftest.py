import pytest
from api.client.http_client import HttpClient
from api.config import get_config
import os


@pytest.fixture(scope="session")
def base_url():
    """Base URL for the API."""
    env = os.getenv("ENVIRONMENT", "development")
    config = get_config(env)
    return config.base_url


@pytest.fixture(scope="function")
def http_client(base_url):
    """Fixture that provides an HttpClient instance."""
    return HttpClient(base_url)


@pytest.fixture(scope="function")
def sample_user_data():
    """Sample user data for testing."""
    return {
        "id": 1,
        "firstName": "Terry",
        "lastName": "Medhurst",
        "email": "atuny0@sohu.com"
    }
