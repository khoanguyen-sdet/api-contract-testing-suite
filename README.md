# 🔌 API & Contract Testing Suite

> Shift-left REST API contract verification and latency SLA enforcement using **Vitest** and **Zod**.

## ✨ Capabilities
- **Strict Runtime Schema Contracts**: Validates every response payload against versioned Zod schemas.
- **Latency SLA Assertions**: Enforces response time budgets per endpoint (`< 2000ms`).
- **Request Correlation**: Injects `X-Correlation-Id` headers for distributed trace debugging.

## 🚀 Quick Start
```bash
npm install
npm test
```
