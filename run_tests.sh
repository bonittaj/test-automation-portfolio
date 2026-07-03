#!/bin/bash
# Script to run tests with specific environment

ENVIRONMENT=${1:-development}
PYTEST_ARGS=${@:2}

echo "Running tests with ENVIRONMENT=$ENVIRONMENT"
echo "========================================"

export ENVIRONMENT=$ENVIRONMENT
python -m pytest tests/ -v $PYTEST_ARGS

echo ""
echo "Tests completed with ENVIRONMENT=$ENVIRONMENT"
