import crypto from 'node:crypto'
import jwt from 'jsonwebtoken'

export const ACCESS_COOKIE_NAME = 'ncd_at'
export const REFRESH_COOKIE_NAME = 'ncd_rt'
export const REFRESH_COOKIE_PATH = '/api/v1/auth'

export const ACCESS_TTL_SECONDS = 15 * 60
export const SESSION_REDIS_TTL_SECONDS = ACCESS_TTL_SECONDS + 60
export const REFRESH_TTL_DAYS = 30
export const REFRESH_TTL_MS = REFRESH_TTL_DAYS * 24 * 60 * 60 * 1000

export function signAccessToken({ userId, role, sessionId }, secret) {
  return jwt.sign({ sub: userId, role, sid: sessionId }, secret, {
    algorithm: 'HS256',
    expiresIn: ACCESS_TTL_SECONDS,
  })
}

export function verifyAccessToken(token, secret) {
  return jwt.verify(token, secret, { algorithms: ['HS256'] })
}

export function generateRefreshToken() {
  return crypto.randomBytes(48).toString('base64url')
}

export function hashRefreshToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex')
}

export function getAccessCookieOptions(isProduction) {
  return {
    httpOnly: true,
    secure: Boolean(isProduction),
    sameSite: 'lax',
    path: '/',
    maxAge: ACCESS_TTL_SECONDS * 1000,
  }
}

export function getRefreshCookieOptions(isProduction) {
  return {
    httpOnly: true,
    secure: Boolean(isProduction),
    sameSite: 'lax',
    path: REFRESH_COOKIE_PATH,
    maxAge: REFRESH_TTL_MS,
  }
}

export function setAuthCookies(res, { accessToken, refreshToken, isProduction }) {
  res.cookie(ACCESS_COOKIE_NAME, accessToken, getAccessCookieOptions(isProduction))
  res.cookie(REFRESH_COOKIE_NAME, refreshToken, getRefreshCookieOptions(isProduction))
}

export function clearAuthCookies(res, isProduction) {
  const accessOpts = getAccessCookieOptions(isProduction)
  delete accessOpts.maxAge
  const refreshOpts = getRefreshCookieOptions(isProduction)
  delete refreshOpts.maxAge

  res.clearCookie(ACCESS_COOKIE_NAME, accessOpts)
  res.clearCookie(REFRESH_COOKIE_NAME, refreshOpts)
}
