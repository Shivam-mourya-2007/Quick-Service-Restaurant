# Authentication Architecture (Postgres vs Redis)

## Data Split

```text
+-----------------------------------+      +--------------------------------------+
|            PostgreSQL             |      |                Redis                 |
|       (Source of Truth)           |      |     (Ephemeral State & Hot Path)    |
+-----------------------------------+      +--------------------------------------+
| - User (id, phone, email, role,   |      | - ncd:otp:{id}         (TTL 300s)    |
|   status, passwordHash)           |      | - ncd:otp:cooldown:{id}(TTL 30s)     |
| - Session (id, familyId,          |      | - ncd:otp:hourly:{id}  (TTL 3600s)   |
|   refreshTokenHash, expiresAt,    |      | - ncd:otp:ip:{ip}      (TTL 3600s)   |
|   revokedAt, replacedBySessionId) |      | - ncd:sess:{sid}       (TTL 960s)    |
| - AuthEvent (immutable audit log) |      | - ncd:lock:admin:{em}  (TTL 900s)    |
|                                   |      | - ncd:rl:* (express-rate-limit)      |
+-----------------------------------+      +--------------------------------------+
```

## Token & Instant Revocation Flow

```text
Client                    API Server                      Redis                    Postgres
  |                           |                             |                          |
  |-- POST /auth/otp/verify ->|                             |                          |
  |                           |-- EVAL VERIFY_OTP_LUA ----->|                          |
  |                           |<-- "OK" (atomic + deleted) -|                          |
  |                           |-- upsert User + Session ------------------------------>|
  |                           |-- SET ncd:sess:{sid} "1" -->|                          |
  |<-- 200 + ncd_at, ncd_rt --|                             |                          |
  |                           |                             |                          |
  |-- GET /users/me --------->|                             |                          |
  |   (cookie: ncd_at)        |-- verify JWT (HS256, 15m)   |                          |
  |                           |-- GET ncd:sess:{sid} ------>|                          |
  |                           |   (if miss -> fallback PG + repopulate)                |
  |<-- 200 { user } ----------|   (if Redis down -> 503 fail closed)                   |
  |                           |                             |                          |
  |-- POST /auth/refresh ---->|                             |                          |
  |   (cookie: ncd_rt)        |-- lookup Session by SHA-256 hash --------------------->|
  |                           |-- if revokedAt != null: revoke WHOLE family + DEL keys |
  |                           |-- else: rotate row, DEL old key, SET new ncd:sess:{id} |
  |<-- 200 + rotated cookies -|                             |                          |
```
