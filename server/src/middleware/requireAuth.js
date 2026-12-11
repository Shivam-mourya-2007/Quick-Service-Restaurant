import { getEnv } from '../config/env.js'
import { getPrisma } from '../lib/prisma.js'
import { getRedis } from '../lib/redis.js'
import { redisKeys } from '../lib/redisKeys.js'
import {
  ACCESS_COOKIE_NAME,
  SESSION_REDIS_TTL_SECONDS,
  verifyAccessToken,
} from '../lib/tokens.js'
import { AppError } from '../utils/AppError.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const requireAuth = asyncHandler(async (req, _res, next) => {
  const token = req.cookies?.[ACCESS_COOKIE_NAME]
  if (!token) {
    throw new AppError(401, 'UNAUTHORIZED', 'Authentication required')
  }

  let payload
  try {
    const { JWT_ACCESS_SECRET } = getEnv()
    payload = verifyAccessToken(token, JWT_ACCESS_SECRET)
  } catch {
    throw new AppError(401, 'UNAUTHORIZED', 'Invalid or expired access token')
  }

  if (!payload?.sub || !payload?.sid) {
    throw new AppError(401, 'UNAUTHORIZED', 'Invalid access token payload')
  }

  const redis = getRedis()
  const sessionKey = redisKeys.session(payload.sid)

  let cachedSession
  try {
    cachedSession = await redis.get(sessionKey)
  } catch {
    throw new AppError(503, 'SERVICE_UNAVAILABLE', 'Session verification service unavailable')
  }

  if (cachedSession !== '1') {
    const prisma = getPrisma()
    const session = await prisma.session.findUnique({
      where: { id: payload.sid },
      include: {
        user: {
          select: { id: true, role: true, status: true },
        },
      },
    })

    if (
      !session ||
      session.userId !== payload.sub ||
      session.revokedAt !== null ||
      session.expiresAt <= new Date() ||
      session.user.status !== 'ACTIVE'
    ) {
      throw new AppError(401, 'UNAUTHORIZED', 'Session is invalid or revoked')
    }

    try {
      await redis.set(sessionKey, '1', 'EX', SESSION_REDIS_TTL_SECONDS)
    } catch {
      throw new AppError(503, 'SERVICE_UNAVAILABLE', 'Session verification service unavailable')
    }
  }

  req.auth = {
    userId: payload.sub,
    role: payload.role,
    sessionId: payload.sid,
  }

  next()
})
