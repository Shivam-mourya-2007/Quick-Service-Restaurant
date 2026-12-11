import crypto from 'node:crypto'
import { getEnv } from '../../config/env.js'
import { recordAuthEvent } from '../../lib/audit.js'
import { getPrisma } from '../../lib/prisma.js'
import { getRedis } from '../../lib/redis.js'
import { redisKeys } from '../../lib/redisKeys.js'
import {
  generateRefreshToken,
  hashRefreshToken,
  REFRESH_TTL_MS,
  SESSION_REDIS_TTL_SECONDS,
  signAccessToken,
} from '../../lib/tokens.js'
import { AppError } from '../../utils/AppError.js'

async function cacheSessionInRedis(sessionId) {
  const redis = getRedis()
  try {
    await redis.set(redisKeys.session(sessionId), '1', 'EX', SESSION_REDIS_TTL_SECONDS)
  } catch {
    throw new AppError(503, 'SERVICE_UNAVAILABLE', 'Session store unavailable')
  }
}

async function deleteSessionsFromRedis(sessionIds) {
  if (!sessionIds.length) return
  const redis = getRedis()
  const keys = sessionIds.map((id) => redisKeys.session(id))
  try {
    await redis.del(...keys)
  } catch {
    throw new AppError(503, 'SERVICE_UNAVAILABLE', 'Session store unavailable')
  }
}

export async function createSessionAndTokens({ user, ip, userAgent }) {
  const prisma = getPrisma()
  const { JWT_ACCESS_SECRET } = getEnv()

  const refreshToken = generateRefreshToken()
  const refreshTokenHash = hashRefreshToken(refreshToken)
  const familyId = crypto.randomUUID()
  const expiresAt = new Date(Date.now() + REFRESH_TTL_MS)

  const session = await prisma.session.create({
    data: {
      userId: user.id,
      familyId,
      refreshTokenHash,
      expiresAt,
      ip: ip || null,
      userAgent: userAgent || null,
    },
  })

  await cacheSessionInRedis(session.id)

  const accessToken = signAccessToken(
    { userId: user.id, role: user.role, sessionId: session.id },
    JWT_ACCESS_SECRET,
  )

  return { session, accessToken, refreshToken }
}

export async function revokeAllUserSessions({ userId, ip, userAgent, eventType = 'LOGOUT_ALL' }) {
  const prisma = getPrisma()
  const activeSessions = await prisma.session.findMany({
    where: { userId, revokedAt: null },
    select: { id: true },
  })

  if (activeSessions.length > 0) {
    await prisma.session.updateMany({
      where: { userId, revokedAt: null },
      data: { revokedAt: new Date() },
    })
    await deleteSessionsFromRedis(activeSessions.map((s) => s.id))
  }

  await recordAuthEvent({
    type: eventType,
    userId,
    ip,
    userAgent,
    metadata: { revokedCount: activeSessions.length },
  })
}

export async function rotateRefreshToken({ refreshToken, ip, userAgent }) {
  if (!refreshToken) {
    throw new AppError(401, 'UNAUTHORIZED', 'Refresh token is missing')
  }

  const prisma = getPrisma()
  const { JWT_ACCESS_SECRET } = getEnv()
  const tokenHash = hashRefreshToken(refreshToken)

  const existing = await prisma.session.findUnique({
    where: { refreshTokenHash: tokenHash },
    include: { user: true },
  })

  if (!existing) {
    throw new AppError(401, 'INVALID_REFRESH_TOKEN', 'Invalid refresh token')
  }

  if (existing.revokedAt !== null) {
    const familySessions = await prisma.session.findMany({
      where: { familyId: existing.familyId, revokedAt: null },
      select: { id: true },
    })

    if (familySessions.length > 0) {
      await prisma.session.updateMany({
        where: { familyId: existing.familyId, revokedAt: null },
        data: { revokedAt: new Date() },
      })
      await deleteSessionsFromRedis(familySessions.map((s) => s.id))
    }

    await recordAuthEvent({
      type: 'REFRESH_REUSE_DETECTED',
      userId: existing.userId,
      ip,
      userAgent,
      metadata: { familyId: existing.familyId, reusedSessionId: existing.id },
    })

    throw new AppError(401, 'REFRESH_REUSE_DETECTED', 'Refresh token reuse detected')
  }

  if (existing.expiresAt <= new Date()) {
    throw new AppError(401, 'REFRESH_EXPIRED', 'Refresh token has expired')
  }

  if (existing.user.status !== 'ACTIVE') {
    await revokeAllUserSessions({
      userId: existing.userId,
      ip,
      userAgent,
      eventType: 'USER_BLOCKED',
    })
    throw new AppError(403, 'USER_BLOCKED', 'Account is blocked')
  }

  const newRefreshToken = generateRefreshToken()
  const newRefreshTokenHash = hashRefreshToken(newRefreshToken)
  const expiresAt = new Date(Date.now() + REFRESH_TTL_MS)

  const newSession = await prisma.$transaction(async (tx) => {
    const created = await tx.session.create({
      data: {
        userId: existing.userId,
        familyId: existing.familyId,
        refreshTokenHash: newRefreshTokenHash,
        expiresAt,
        ip: ip || null,
        userAgent: userAgent || null,
      },
    })

    await tx.session.update({
      where: { id: existing.id },
      data: {
        revokedAt: new Date(),
        replacedBySessionId: created.id,
        lastUsedAt: new Date(),
      },
    })

    return created
  })

  await deleteSessionsFromRedis([existing.id])
  await cacheSessionInRedis(newSession.id)

  await recordAuthEvent({
    type: 'REFRESH_ROTATED',
    userId: existing.userId,
    ip,
    userAgent,
    metadata: { previousSessionId: existing.id, newSessionId: newSession.id },
  })

  const accessToken = signAccessToken(
    { userId: existing.user.id, role: existing.user.role, sessionId: newSession.id },
    JWT_ACCESS_SECRET,
  )

  return {
    user: existing.user,
    session: newSession,
    accessToken,
    refreshToken: newRefreshToken,
  }
}

export async function logoutSession({ sessionId, refreshToken, ip, userAgent }) {
  const prisma = getPrisma()
  let targetSession = null

  if (sessionId) {
    targetSession = await prisma.session.findUnique({ where: { id: sessionId } })
  } else if (refreshToken) {
    targetSession = await prisma.session.findUnique({
      where: { refreshTokenHash: hashRefreshToken(refreshToken) },
    })
  }

  if (!targetSession) return

  if (targetSession.revokedAt === null) {
    await prisma.session.update({
      where: { id: targetSession.id },
      data: { revokedAt: new Date() },
    })
  }

  await deleteSessionsFromRedis([targetSession.id])

  await recordAuthEvent({
    type: 'LOGOUT',
    userId: targetSession.userId,
    ip,
    userAgent,
    metadata: { sessionId: targetSession.id },
  })
}

export async function listUserSessions(userId, currentSessionId) {
  const prisma = getPrisma()
  const sessions = await prisma.session.findMany({
    where: {
      userId,
      revokedAt: null,
      expiresAt: { gt: new Date() },
    },
    orderBy: { lastUsedAt: 'desc' },
    select: {
      id: true,
      userAgent: true,
      ip: true,
      lastUsedAt: true,
      createdAt: true,
    },
  })

  return sessions.map((s) => ({
    id: s.id,
    device: s.userAgent || 'Unknown device',
    ip: s.ip,
    lastUsedAt: s.lastUsedAt,
    createdAt: s.createdAt,
    current: s.id === currentSessionId,
  }))
}

export async function revokeOwnSession({ userId, sessionId, ip, userAgent }) {
  const prisma = getPrisma()
  const session = await prisma.session.findFirst({
    where: { id: sessionId, userId, revokedAt: null },
  })

  if (!session) {
    throw new AppError(404, 'SESSION_NOT_FOUND', 'Active session not found')
  }

  await prisma.session.update({
    where: { id: session.id },
    data: { revokedAt: new Date() },
  })

  await deleteSessionsFromRedis([session.id])

  await recordAuthEvent({
    type: 'LOGOUT',
    userId,
    ip,
    userAgent,
    metadata: { sessionId: session.id, revokedByUser: true },
  })
}
