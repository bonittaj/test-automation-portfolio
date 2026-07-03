"""Utility functions for API testing."""


def validate_response(response, expected_status=200):
    """
    Validate response status code.
    
    Args:
        response: HTTP response object
        expected_status: Expected status code (default: 200)
    
    Returns:
        bool: True if status matches, raises AssertionError otherwise
    """
    assert response.status_code == expected_status, \
        f"Expected {expected_status}, got {response.status_code}"
    return True


def validate_json_response(response):
    """
    Validate that response contains valid JSON.
    
    Args:
        response: HTTP response object
    
    Returns:
        dict: Parsed JSON response
    """
    try:
        return response.json()
    except ValueError:
        raise AssertionError("Response is not valid JSON")
