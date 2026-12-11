# NoCapDeals API v1 Reference

Base URL: `/api/v1`

All errors follow:
```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable message",
    "details": {},
    "requestId": "uuid"
  }
}
```

## Health

### `GET /health`
Liveness check.
- **200**: `{ "status": "ok" }`

### `GET /health/ready`
Readiness check (verifies PostgreSQL and Redis).
- **200**: `{ "status": "ok", "postgres": "up", "redis": "up" }`
- **503**: `{ "status": "degraded", "postgres": "up|down", "redis": "up|down" }`

---

## Authentication (`/auth`)

### `POST /auth/otp/request`
Rate limit: 10/min/IP + 5/hr/identifier + 20/hr/IP + 30s cooldown.
- **Body**: `{ "identifier": "+919876543210" | "user@example.com" }`
- **202**: `{ "message": "...", "resendAfterSeconds": 30, "expiresInSeconds": 300 }` (`devOtp` included only when `NODE_ENV=development` and `DEV_EXPOSE_OTP=true`)
- **400**: `INVALID_IDENTIFIER`, `VALIDATION_ERROR`
- **429**: `OTP_COOLDOWN`, `OTP_RATE_LIMIT`, `RATE_LIMIT_EXCEEDED`
- **503**: `SERVICE_UNAVAILABLE` (Redis down — fail closed)

### `POST /auth/otp/verify`
Verifies 6-digit OTP atomically in Redis, creates user if new, sets `ncd_at` and `ncd_rt` httpOnly cookies.
- **Body**: `{ "identifier": "...", "code": "123456" }`
- **200**: `{ "user": { ...safeUser } }`
- **400**: `OTP_INVALID`, `OTP_INVALID_OR_EXPIRED`, `VALIDATION_ERROR`
- **403**: `USER_BLOCKED`
- **429**: `OTP_LOCKED` (after 5 wrong attempts, 6th attempt deletes OTP)

### `POST /auth/refresh`
Rotates refresh token (`ncd_rt` cookie). Reusing a revoked refresh token revokes the entire session family.
- **200**: `{ "user": { ...safeUser } }` + new `ncd_at` & `ncd_rt` cookies
- **401**: `UNAUTHORIZED`, `INVALID_REFRESH_TOKEN`, `REFRESH_EXPIRED`, `REFRESH_REUSE_DETECTED`
- **403**: `USER_BLOCKED`

### `POST /auth/logout`
Revokes current session in Postgres, deletes Redis session key, and clears auth cookies.
- **204**: No content

### `POST /auth/logout-all` *(requireAuth)*
Revokes all active sessions for the current user and deletes all their Redis session keys.
- **204**: No content

### `GET /auth/sessions` *(requireAuth)*
Lists active sessions for the current user.
- **200**: `{ "sessions": [{ "id", "device", "ip", "lastUsedAt", "createdAt", "current" }] }`

### `DELETE /auth/sessions/:id` *(requireAuth)*
Revokes one of the user's own active sessions.
- **204**: No content
- **404**: `SESSION_NOT_FOUND`

### `POST /auth/admin/login`
Rate limit: 5/15min/IP + Redis lockout after 5 failed attempts per email.
- **Body**: `{ "email": "admin@example.com", "password": "..." }`
- **200**: `{ "user": { ...safeAdminUser } }` + `ncd_at` & `ncd_rt` cookies
- **401**: `INVALID_CREDENTIALS`
- **403**: `USER_BLOCKED`
- **429**: `ADMIN_LOCKED`

---

## Users (`/users`)

### `GET /users/me` *(requireAuth)*
- **200**: `{ "user": { ...safeUser } }`
- **401**: `UNAUTHORIZED`
