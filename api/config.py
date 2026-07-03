"""Configuration management for different environments."""
import os
from dotenv import load_dotenv


class Config:
    """Base configuration class."""
    
    def __init__(self, env_file=None):
        """Initialize configuration from environment file."""
        if env_file:
            load_dotenv(env_file)
        else:
            load_dotenv()
    
    @property
    def base_url(self):
        """Get BASE_URL from environment."""
        return os.getenv("BASE_URL", "https://dummyjson.com")
    
    @property
    def environment(self):
        """Get ENVIRONMENT from environment."""
        return os.getenv("ENVIRONMENT", "development")
    
    @property
    def timeout(self):
        """Get TIMEOUT from environment."""
        return int(os.getenv("TIMEOUT", 10))
    
    @property
    def retry_attempts(self):
        """Get RETRY_ATTEMPTS from environment."""
        return int(os.getenv("RETRY_ATTEMPTS", 3))


class QAConfig(Config):
    """QA environment configuration."""
    def __init__(self):
        env_file = os.path.join(os.path.dirname(__file__), "..", ".env.qa")
        super().__init__(env_file)


class StagingConfig(Config):
    """Staging environment configuration."""
    def __init__(self):
        env_file = os.path.join(os.path.dirname(__file__), "..", ".env.staging")
        super().__init__(env_file)


class ProductionConfig(Config):
    """Production environment configuration."""
    def __init__(self):
        env_file = os.path.join(os.path.dirname(__file__), "..", ".env.production")
        super().__init__(env_file)


def get_config(env=None):
    """
    Get configuration based on environment.
    
    Args:
        env (str): Environment name (qa, staging, production, development)
    
    Returns:
        Config: Configuration object for the specified environment
    """
    if env is None:
        env = os.getenv("ENVIRONMENT", "development")
    
    env_map = {
        "qa": QAConfig,
        "staging": StagingConfig,
        "production": ProductionConfig,
    }
    
    config_class = env_map.get(env.lower(), Config)
    return config_class()
