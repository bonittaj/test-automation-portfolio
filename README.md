# API Automation Python - Pytest Framework

A comprehensive pytest-based API automation framework with support for multiple environments (QA, Staging, Production).

## 📁 Project Structure

```
api-automation-python/
├── api/
│   ├── __init__.py
│   ├── client/
│   │   ├── __init__.py
│   │   └── http_client.py          # HTTP client wrapper using httpx
│   ├── config.py                   # Environment configuration management
│   └── utils.py                    # Utility functions for testing
├── tests/
│   ├── __init__.py
│   ├── conftest.py                 # Pytest fixtures and configuration
│   ├── test_users.py               # Basic user endpoint tests
│   └── test_users_extended.py      # Extended tests with parametrization
├── .env                            # Development environment (default)
├── .env.qa                         # QA environment configuration
├── .env.staging                    # Staging environment configuration
├── .env.production                 # Production environment configuration
├── pytest.ini                      # Pytest configuration
├── requirements.txt                # Project dependencies
└── README.md                       # This file
```

## 🚀 Quick Start

### Installation

1. **Clone the repository**
   ```bash
   cd api-automation-python
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run tests (development environment)**
   ```bash
   pytest tests/ -v
   ```

## 🌍 Environment Configurations

The framework supports multiple environments with different settings:

### QA Environment (.env.qa)
```
BASE_URL=https://dummyjson.com
ENVIRONMENT=qa
TIMEOUT=10
RETRY_ATTEMPTS=3
```

### Staging Environment (.env.staging)
```
BASE_URL=https://dummyjson.com
ENVIRONMENT=staging
TIMEOUT=15
RETRY_ATTEMPTS=2
```

### Production Environment (.env.production)
```
BASE_URL=https://api.dummyjson.com
ENVIRONMENT=production
TIMEOUT=20
RETRY_ATTEMPTS=1
```

## 🔧 Configuration Management

The `api/config.py` module provides a centralized configuration system:

```python
from api.config import get_config

# Get configuration for specific environment
config = get_config("qa")
print(config.base_url)           # https://dummyjson.com
print(config.timeout)            # 10
print(config.retry_attempts)     # 3
```

## 🧪 Running Tests

### Run all tests
```bash
pytest tests/ -v
```

### Run with specific environment
```bash
export ENVIRONMENT=qa && pytest tests/ -v
# or
pytest tests/ -v --env=qa
```

### Run smoke tests only
```bash
pytest tests/ -v -m smoke
```

### Run integration tests only
```bash
pytest tests/ -v -m integration
```

### Run specific test file
```bash
pytest tests/test_users.py -v
```

### Run with detailed output
```bash
pytest tests/ -v --tb=short
```

## 📊 Test Structure

### Basic Tests (test_users.py)
Simple test demonstrating basic pytest setup with fixtures:
- `test_get_users`: Validates the users endpoint returns 200 status

### Extended Tests (test_users_extended.py)
Comprehensive tests showcasing advanced pytest features:
- `test_get_users`: Integration test for retrieving all users
- `test_get_users_count`: Validates response data structure
- `test_get_single_user`: Smoke test for single user endpoint
- `test_get_multiple_users`: Parametrized test for multiple user IDs

## 🔌 Fixtures (conftest.py)

Shared fixtures available to all tests:

- **base_url**: Session-scoped fixture providing the API base URL from environment
- **http_client**: Function-scoped fixture providing HttpClient instance
- **sample_user_data**: Function-scoped fixture with sample test data

```python
def test_example(http_client, base_url, sample_user_data):
    response = http_client.get("/users")
    assert response.status_code == 200
```

## 🛠️ Utilities (api/utils.py)

Helper functions for common testing operations:

- `validate_response()`: Validate HTTP response status codes
- `validate_json_response()`: Validate and parse JSON responses

```python
from api.utils import validate_response, validate_json_response

def test_api(http_client):
    response = http_client.get("/users")
    validate_response(response, 200)
    data = validate_json_response(response)
    assert "users" in data
```

## 📝 Test Markers

The framework uses pytest markers for test categorization:

- **@pytest.mark.smoke**: Critical smoke tests
- **@pytest.mark.integration**: Integration tests
- **@pytest.mark.nondestructive**: Tests that don't modify data

## 📦 Dependencies

- **pytest**: Testing framework
- **httpx**: Async HTTP client
- **python-dotenv**: Environment variable management

Install all dependencies:
```bash
pip install -r requirements.txt
```

## 🔑 Key Features

✅ **Multi-environment support** - QA, Staging, Production configurations  
✅ **Fixtures & conftest** - Shared test setup and teardown  
✅ **Parametrization** - Test multiple scenarios efficiently  
✅ **Test markers** - Organize tests by type (smoke, integration)  
✅ **Utility functions** - Common assertion helpers  
✅ **Environment management** - Centralized config management  
✅ **Clean separation** - API client, tests, and config are modular  

## 📚 Best Practices

1. **Use fixtures** for common setup instead of repeating code
2. **Parametrize tests** to avoid test duplication
3. **Add markers** to tests for better organization
4. **Use environment files** for different testing scenarios
5. **Keep API client separate** from test logic
6. **Create utility functions** for repeated assertions

## 🤝 Contributing

When adding new tests:
1. Add to appropriate test file (or create new one)
2. Use fixtures from conftest.py
3. Add proper markers (@pytest.mark.smoke, etc.)
4. Include docstrings explaining test purpose
5. Run tests locally before committing

## 📋 Example: Adding a New Test

```python
@pytest.mark.nondestructive
@pytest.mark.integration
def test_get_user_by_email(http_client):
    """Test retrieving a user by email address."""
    response = http_client.get("/users/search?q=atuny0@sohu.com")
    validate_response(response, 200)
    data = validate_json_response(response)
    assert len(data["users"]) > 0
    assert data["users"][0]["email"] == "atuny0@sohu.com"
```

## 🐛 Troubleshooting

**Issue**: Tests are skipped with "sensitive URL" warning
- **Solution**: Tests are marked with `@pytest.mark.nondestructive` to bypass this warning

**Issue**: `ModuleNotFoundError: No module named 'httpx'`
- **Solution**: Run `pip install httpx` or `pip install -r requirements.txt`

**Issue**: Environment variables not loading
- **Solution**: Ensure the correct `.env.*` file is in the project root

## 📞 Support

For issues or questions, refer to the test docstrings and inline comments in the code.

---

**Last Updated**: July 2026  
**Python Version**: 3.8+  
**Pytest Version**: 7.4.4+
