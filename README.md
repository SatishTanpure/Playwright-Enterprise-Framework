
# Playwright Enterprise Automation Framework

## 1. Project Overview

An enterprise-oriented UI and API automation framework
built using Playwright and TypeScript.

Application Under Test: OrangeHRM Demo

## 2. Technology Stack

- Playwright
- TypeScript
- Node.js
- npm
- Visual Studio Code
- GitHub Actions

## 3. Framework Architecture

The framework follows Page Object Model (POM)
and a layered architecture.

Main layers:

- Test Layer
- UI Page Object Layer
- API Layer
- Core Framework Layer
- Configuration Layer
- Resources Layer

## 4. Prerequisites

- Node.js
- npm
- Visual Studio Code
- Git

## 5. Installation

Clone the repository.

Install dependencies:

npm install

Install Playwright browsers:

npx playwright install

Create your local .env file using .env.example
and configure the required environment variables.

## 6. Test Execution

Run all tests:

npx playwright test

Run tests in headed mode:

npx playwright test --headed

Run HTML report:

npx playwright show-report

## 7. Test Modules

### UI Automation

- Login
- Dashboard
- Employee Management
- Leave Management
- Admin User Management
- My Info
- Recruitment

### API Automation

- GET
- POST
- PUT
- PATCH
- DELETE
- Response Validation
- Authentication

## 8. Reporting

Playwright HTML reporting.

Screenshots, videos and traces for failed tests
will be configured through Playwright settings.

## 9. CI/CD

GitHub Actions integration.

## 10. Future Enhancements

- Cross-browser execution
- API and UI integration testing
- Allure reporting
- Environment-based execution
- Docker integration
