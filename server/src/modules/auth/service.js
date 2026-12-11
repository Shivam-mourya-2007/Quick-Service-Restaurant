import bcrypt from 'bcryptjs'
import { getEnv } from '../../config/env.js'
import { recordAuthEvent } from '../../lib/audit.js'
import { maskIdentifier, normalizeIdentifier } from '../../lib/identifier.js'
import { sendOtp } from '../../lib/notifier.js'
import {
  generateOtp,
  hashOtp,
  OTP_HOURLY_IDENTIFIER_LIMIT,
  OTP_HOURLY_IP_LIMIT,
  OTP_MAX_ATTEMPTS,
  OTP_RESEND_COOLDOWN_SECONDS,
  OTP_TTL_SECONDS,
} from '../../lib/otp.js'
import { getPrisma } from '../../lib/prisma.js'
import { getRedis } from '../../lib/redis.js'
import { redisKeys } from '../../lib/redisKeys.js'
import { VERIFY_OTP_LUA } from '../../lib/redisScripts.js'
import { AppError } from '../../utils/AppError.js'
import { createSessionAndTokens, revokeAllUserSessions } from './sessions.service.js'

const ADMIN_LOCK_WINDOW_SECONDS = 15 * 60
const ADMIN_MAX_FAILED_ATTEMPTS = 5

export function toSafeUser(user) {
  return {
    id: user.id,
    phone: user.phone,
    email: user.email,
    name: user.name,
    role: user.role,
    status: user.status,
    phoneVerifiedAt: user.phoneVerifiedAt,
    emailVerifiedAt: user.emailVerifiedAt,
    lastLoginAt: user.lastLoginAt,
    createdAt: user.createdAt,
  }
}

async function incrementWithExpiry(redis, key, ttlSeconds) {
  const count = await redis.incr(key)
  if (count === 1) {
    await redis.expire(key, ttlSeconds)
  }
  return count
}

export async function requestOtp({ identifier, ip, userAgent }) {
  const { type, value } = normalizeIdentifier(identifier)
  const masked = maskIdentifier(value)
  const env = getEnv()
  const redis = getRedis()

  try {
    const ipCount = await incrementWithExpiry(redis, redisKeys.otpIp(ip || 'unknown'), 3600)
    if (ipCount > OTP_HOURLY_IP_LIMIT) {
      throw new AppError(429, 'OTP_RATE_LIMIT', 'Too many OTP requests from this IP')
    }

    const idCount = await incrementWithExpiry(redis, redisKeys.otpHourly(value), 3600)
    if (idCount > OTP_HOURLY_IDENTIFIER_LIMIT) {
      throw new AppError(429, 'OTP_RATE_LIMIT', 'Too many OTP requests for this contact')
    }

    const cooldownSet = await redis.set(
      redisKeys.otpCooldown(value),
      '1',
      'EX',
      OTP_RESEND_COOLDOWN_SECONDS,
      'NX',
    )
    if (!cooldownSet) {
      throw new AppError(
        429,
        'OTP_COOLDOWN',
        `Please wait ${OTP_RESEND_COOLDOWN_SECONDS} seconds before requesting another code`,
      )
    }

    const code = generateOtp()
    const codeHash = hashOtp(code, env.OTP_PEPPER)
    const otpKey = redisKeys.otp(value)

    await redis
      .multi()
      .hset(otpKey, {
        codeHash,
        attempts: '0',
        ip: ip || '',
        createdAt: new Date().toISOString(),
      })
      .expire(otpKey, OTP_TTL_SECONDS)
      .exec()

    await sendOtp({
      channel: type === 'email' ? 'email' : 'sms',
      to: value,
      code,
      provider: env.OTP_PROVIDER,
    })

    await recordAuthEvent({
      type: 'OTP_REQUESTED',
      identifierMasked: masked,
      ip,
      userAgent,
      metadata: { channel: type },
    })

    return {
      message: 'If the contact is valid, a verification code has been sent.',
      resendAfterSeconds: OTP_RESEND_COOLDOWN_SECONDS,
      expiresInSeconds: OTP_TTL_SECONDS,
      ...(env.NODE_ENV === 'development' && env.DEV_EXPOSE_OTP ? { devOtp: code } : {}),
    }
  } catch (err) {
    if (err instanceof AppError) throw err
    throw new AppError(503, 'SERVICE_UNAVAILABLE', 'OTP service unavailable')
  }
}

export async function verifyOtp({ identifier, code, ip, userAgent }) {
  const { type, value } = normalizeIdentifier(identifier)
  const masked = maskIdentifier(value)
  const env = getEnv()
  const redis = getRedis()
  const prisma = getPrisma()

  const expectedHash = hashOtp(code, env.OTP_PEPPER)

  let luaResult
  try {
    luaResult = await redis.eval(
      VERIFY_OTP_LUA,
      1,
      redisKeys.otp(value),
      expectedHash,
      String(OTP_MAX_ATTEMPTS),
    )
  } catch {
    throw new AppError(503, 'SERVICE_UNAVAILABLE', 'OTP verification service unavailable')
  }

  if (luaResult === 'NOT_FOUND') {
    await recordAuthEvent({
      type: 'OTP_FAILED',
      identifierMasked: masked,
      ip,
      userAgent,
      metadata: { reason: 'missing_or_expired' },
    })
    throw new AppError(400, 'OTP_INVALID_OR_EXPIRED', 'Verification code is invalid or expired')
  }

  if (luaResult === 'LOCKED') {
    await recordAuthEvent({
      type: 'OTP_LOCKED',
      identifierMasked: masked,
      ip,
      userAgent,
    })
    throw new AppError(429, 'OTP_LOCKED', 'Too many failed attempts. Please request a new code.')
  }

  if (luaResult !== 'OK') {
    await recordAuthEvent({
      type: 'OTP_FAILED',
      identifierMasked: masked,
      ip,
      userAgent,
      metadata: { reason: 'mismatch' },
    })
    throw new AppError(400, 'OTP_INVALID', 'Invalid verification code')
  }

  const now = new Date()
  const where = type === 'email' ? { email: value } : { phone: value }
  let user = await prisma.user.findUnique({ where })

  if (!user) {
    user = await prisma.user.create({
      data: {
        ...(type === 'email' ? { email: value, emailVerifiedAt: now } : { phone: value, phoneVerifiedAt: now }),
        lastLoginAt: now,
      },
    })
  } else {
    if (user.status !== 'ACTIVE') {
      await revokeAllUserSessions({ userId: user.id, ip, userAgent, eventType: 'USER_BLOCKED' })
      throw new AppError(403, 'USER_BLOCKED', 'Account is blocked')
    }

    user = await prisma.user.update({
      where: { id: user.id },
      data: {
        lastLoginAt: now,
        ...(type === 'email' && !user.emailVerifiedAt ? { emailVerifiedAt: now } : {}),
        ...(type === 'phone' && !user.phoneVerifiedAt ? { phoneVerifiedAt: now } : {}),
      },
    })
  }

  await recordAuthEvent({
    type: 'OTP_VERIFIED',
    userId: user.id,
    identifierMasked: masked,
    ip,
    userAgent,
  })

  await recordAuthEvent({
    type: 'LOGIN_SUCCESS',
    userId: user.id,
    identifierMasked: masked,
    ip,
    userAgent,
    metadata: { method: 'otp' },
  })

  const { accessToken, refreshToken } = await createSessionAndTokens({ user, ip, userAgent })

  return {
    user: toSafeUser(user),
    accessToken,
    refreshToken,
  }
}

export async function adminLogin({ email, password, ip, userAgent }) {
  const normalizedEmail = email.trim().toLowerCase()
  const masked = maskIdentifier(normalizedEmail)
  const redis = getRedis()
  const prisma = getPrisma()
  const lockKey = redisKeys.adminLock(normalizedEmail)

  let failedCount = 0
  try {
    const rawCount = await redis.get(lockKey)
    failedCount = rawCount ? Number(rawCount) : 0
  } catch {
    throw new AppError(503, 'SERVICE_UNAVAILABLE', 'Authentication service unavailable')
  }

  if (failedCount >= ADMIN_MAX_FAILED_ATTEMPTS) {
    await recordAuthEvent({
      type: 'ADMIN_LOCKED',
      identifierMasked: masked,
      ip,
      userAgent,
    })
    throw new AppError(429, 'ADMIN_LOCKED', 'Too many failed login attempts. Try again later.')
  }

  const user = await prisma.user.findUnique({ where: { email: normalizedEmail } })
  const passwordValid =
    user && user.role === 'ADMIN' && user.passwordHash
      ? await bcrypt.compare(password, user.passwordHash)
      : false

  if (!passwordValid) {
    let nextCount = 1
    try {
      nextCount = await redis.incr(lockKey)
      await redis.expire(lockKey, ADMIN_LOCK_WINDOW_SECONDS)
    } catch {
      throw new AppError(503, 'SERVICE_UNAVAILABLE', 'Authentication service unavailable')
    }

    await recordAuthEvent({
      type: nextCount >= ADMIN_MAX_FAILED_ATTEMPTS ? 'ADMIN_LOCKED' : 'ADMIN_LOGIN_FAILED',
      userId: user?.id || null,
      identifierMasked: masked,
      ip,
      userAgent,
    })

    throw new AppError(401, 'INVALID_CREDENTIALS', 'Invalid email or password')
  }

  if (user.status !== 'ACTIVE') {
    await revokeAllUserSessions({ userId: user.id, ip, userAgent, eventType: 'USER_BLOCKED' })
    throw new AppError(403, 'USER_BLOCKED', 'Account is blocked')
  }

  try {
    await redis.del(lockKey)
  } catch {
    throw new AppError(503, 'SERVICE_UNAVAILABLE', 'Authentication service unavailable')
  }

  const updatedUser = await prisma.user.update({
    where: { id: user.id },
    data: { lastLoginAt: new Date() },
  })

  await recordAuthEvent({
    type: 'ADMIN_LOGIN_SUCCESS',
    userId: updatedUser.id,
    identifierMasked: masked,
    ip,
    userAgent,
  })

  const { accessToken, refreshToken } = await createSessionAndTokens({
    user: updatedUser,
    ip,
    userAgent,
  })

  return {
    user: toSafeUser(updatedUser),
    accessToken,
    refreshToken,
  }
}
