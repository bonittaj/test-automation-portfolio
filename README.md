# Playwright Test Automation Repo

## Setup

1. Install dependencies:
   ```sh
   npm install
   ```
2. Copy `.env` and set environment variables as needed.

## Scripts
- `npm run test` - Run all tests
- `npm run lint` - Lint code
- `npm run format` - Format code

## Structure
- `tests/smoke/` - Smoke tests
- `tests/regression/` - Regression tests
- `pages/` - Page objects
- `config/` - Constants and test data

## Contributing
- Use page objects for all selectors
- Add test data to `config/`
- Run `npm run lint` and `npm run format` before committing

## CI/CD
- Lint, format, and test run on every PR and push
- Playwright reports are uploaded as artifacts
