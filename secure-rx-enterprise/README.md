
# SecureRx Enterprise Microservices

This directory contains the production-grade, microservice-based architecture for SecureRx.

## Structure

### /services
1.  **gateway**: API Gateway (Entry point).
2.  **auth**: Authentication & Authorization (MFA, RBAC).
3.  **hospital**: Hospital & Doctor Management.
4.  **prescription**: Smart Rx Logic & Validation.
5.  **chain**: Blockchain Integration Service.
6.  **analytics**: Data Pipeline & Dashboard Backend.

### /web-portal
Next.js Enterprise Frontend Application.

## Getting Started

Each service has its own `README.md` and dependencies.
Run `npm install` in each service directory.
