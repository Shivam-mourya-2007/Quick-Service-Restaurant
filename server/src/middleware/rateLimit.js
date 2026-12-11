import { rateLimit } from 'express-rate-limit'
import { RedisStore } from 'rate-limit-redis'
import { getRedis } from '../lib/redis.js'
import { redisKeys } from '../lib/redisKeys.js'

function createRedisLimiter({ prefix, windowMs, limit, message }) {
  const limiter = rateLimit({
    windowMs,
    limit,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    passOnStoreError: false,
    store: new RedisStore({
      prefix: `${redisKeys.rateLimitPrefix}${prefix}:`,
      sendCommand: (...args) => getRedis().call(...args),
    }),
    handler: (req, res) => {
      res.status(429).json({
        error: {
          code: 'RATE_LIMIT_EXCEEDED',
          message,
          requestId: req.id,
        },
      })
    },
  })

  return function failClosedRateLimiter(req, res, next) {
    limiter(req, res, (err) => {
      if (!err) return next()
      return res.status(503).json({
        error: {
          code: 'SERVICE_UNAVAILABLE',
          message: 'Rate limiting service unavailable',
          requestId: req.id,
        },
      })
    })
  }
}

export function createRateLimiters() {
  return {
    globalRateLimiter: createRedisLimiter({
      prefix: 'global',
      windowMs: 60 * 1000,
      limit: 100,
      message: 'Too many requests, please try again shortly.',
    }),
    authRateLimiter: createRedisLimiter({
      prefix: 'auth',
      windowMs: 60 * 1000,
      limit: 10,
      message: 'Too many authentication attempts, please slow down.',
    }),
    adminLoginRateLimiter: createRedisLimiter({
      prefix: 'admin-login',
      windowMs: 15 * 60 * 1000,
      limit: 5,
      message: 'Too many admin login attempts, please try again later.',
    }),
  }
}
