import { describe, expect, it } from 'vitest'
import { parseEnv } from '../src/config/env.js'
import { maskIdentifier, normalizeIdentifier } from '../src/lib/identifier.js'
import { constantTimeEqual, generateOtp, hashOtp } from '../src/lib/otp.js'
import { redisKeys } from '../src/lib/redisKeys.js'
import {
  getAccessCookieOptions,
  getRefreshCookieOptions,
  signAccessToken,
  verifyAccessToken,
} from '../src/lib/tokens.js'

describe('identifier helpers', () => {
  it('normalizes valid Indian phone formats to +91XXXXXXXXXX', () => {
    expect(normalizeIdentifier('9876543210')).toEqual({ type: 'phone', value: '+919876543210' })
    expect(normalizeIdentifier('919876543210')).toEqual({ type: 'phone', value: '+919876543210' })
    expect(normalizeIdentifier(' +916123456789 ')).toEqual({ type: 'phone', value: '+916123456789' })
  })

  it('rejects invalid phone numbers', () => {
    expect(() => normalizeIdentifier('5876543210')).toThrow()
    expect(() => normalizeIdentifier('987654321')).toThrow()
    expect(() => normalizeIdentifier('+14155552671')).toThrow()
  })

  it('normalizes and validates email addresses', () => {
    expect(normalizeIdentifier('  Alice@Example.COM ')).toEqual({
      type: 'email',
      value: 'alice@example.com',
    })
    expect(() => normalizeIdentifier('not-an@email')).toThrow()
  })

  it('masks phone numbers and emails cleanly', () => {
    expect(maskIdentifier('+919876543210')).toBe('+91******3210')
    expect(maskIdentifier('alice@gmail.com')).toBe('a***@gmail.com')
  })
})

describe('OTP helpers', () => {
  it('generates 6-digit zero-padded OTPs', () => {
    for (let i = 0; i < 20; i += 1) {
      expect(generateOtp()).toMatch(/^\d{6}$/)
    }
  })

  it('hashes OTP deterministically with HMAC-SHA256 and compares in constant time', () => {
    const pepper = 'a'.repeat(64)
    const hash1 = hashOtp('042198', pepper)
    const hash2 = hashOtp('042198', pepper)
    const hash3 = hashOtp('042199', pepper)

    expect(hash1).toHaveLength(64)
    expect(constantTimeEqual(hash1, hash2)).toBe(true)
    expect(constantTimeEqual(hash1, hash3)).toBe(false)
  })
})

describe('token and cookie helpers', () => {
  it('signs and verifies HS256 access tokens with sub, role, sid', () => {
    const secret = 'b'.repeat(64)
    const token = signAccessToken(
      { userId: 'user-123', role: 'USER', sessionId: 'sess-456' },
      secret,
    )
    const decoded = verifyAccessToken(token, secret)
    expect(decoded.sub).toBe('user-123')
    expect(decoded.role).toBe('USER')
    expect(decoded.sid).toBe('sess-456')
  })

  it('builds httpOnly cookie options for dev and prod', () => {
    const devAccess = getAccessCookieOptions(false)
    expect(devAccess).toMatchObject({ httpOnly: true, secure: false, sameSite: 'lax', path: '/' })

    const prodRefresh = getRefreshCookieOptions(true)
    expect(prodRefresh).toMatchObject({
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      path: '/api/v1/auth',
    })
  })
})

describe('Redis key builders', () => {
  it('uses the ncd: prefix consistently', () => {
    expect(redisKeys.otp('+919876543210')).toBe('ncd:otp:+919876543210')
    expect(redisKeys.otpCooldown('+919876543210')).toBe('ncd:otp:cooldown:+919876543210')
    expect(redisKeys.otpHourly('+919876543210')).toBe('ncd:otp:hourly:+919876543210')
    expect(redisKeys.otpIp('127.0.0.1')).toBe('ncd:otp:ip:127.0.0.1')
    expect(redisKeys.session('abc')).toBe('ncd:sess:abc')
    expect(redisKeys.adminLock('admin@nocapdeals.in')).toBe('ncd:lock:admin:admin@nocapdeals.in')
  })
})

describe('env validation', () => {
  it('refuses production with OTP_PROVIDER=console or DEV_EXPOSE_OTP=true', () => {
    const base = {
      NODE_ENV: 'production',
      DATABASE_URL: 'postgresql://user:pass@localhost:5432/db',
      REDIS_URL: 'redis://localhost:6379',
      JWT_ACCESS_SECRET: 'x'.repeat(64),
      OTP_PEPPER: 'y'.repeat(64),
      OTP_PROVIDER: 'console',
      DEV_EXPOSE_OTP: 'true',
    }
    expect(() => parseEnv(base)).toThrow(/OTP_PROVIDER=console is forbidden/)
    expect(() => parseEnv({ ...base, OTP_PROVIDER: 'msg91', DEV_EXPOSE_OTP: 'true' })).toThrow(
      /DEV_EXPOSE_OTP=true is forbidden/,
    )
    expect(parseEnv({ ...base, OTP_PROVIDER: 'msg91', DEV_EXPOSE_OTP: 'false' }).isProduction).toBe(
      true,
    )
  })
})
