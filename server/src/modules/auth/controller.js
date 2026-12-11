import { getEnv } from '../../config/env.js'
import {
  ACCESS_COOKIE_NAME,
  clearAuthCookies,
  REFRESH_COOKIE_NAME,
  setAuthCookies,
  verifyAccessToken,
} from '../../lib/tokens.js'
import { asyncHandler } from '../../utils/asyncHandler.js'
import * as authService from './service.js'
import * as sessionsService from './sessions.service.js'

function getClientMeta(req) {
  return {
    ip: req.ip,
    userAgent: req.get('user-agent') || null,
  }
}

export const postOtpRequest = asyncHandler(async (req, res) => {
  const result = await authService.requestOtp({
    identifier: req.body.identifier,
    ...getClientMeta(req),
  })
  res.status(202).json(result)
})

export const postOtpVerify = asyncHandler(async (req, res) => {
  const { isProduction } = getEnv()
  const { user, accessToken, refreshToken } = await authService.verifyOtp({
    identifier: req.body.identifier,
    code: req.body.code,
    ...getClientMeta(req),
  })

  setAuthCookies(res, { accessToken, refreshToken, isProduction })
  res.status(200).json({ user })
})

export const postRefresh = asyncHandler(async (req, res) => {
  const { isProduction } = getEnv()
  const refreshToken = req.cookies?.[REFRESH_COOKIE_NAME]
  const result = await sessionsService.rotateRefreshToken({
    refreshToken,
    ...getClientMeta(req),
  })

  setAuthCookies(res, {
    accessToken: result.accessToken,
    refreshToken: result.refreshToken,
    isProduction,
  })
  res.status(200).json({ user: authService.toSafeUser(result.user) })
})

export const postLogout = asyncHandler(async (req, res) => {
  const { isProduction, JWT_ACCESS_SECRET } = getEnv()
  let sessionId = null

  const accessToken = req.cookies?.[ACCESS_COOKIE_NAME]
  if (accessToken) {
    try {
      const payload = verifyAccessToken(accessToken, JWT_ACCESS_SECRET)
      sessionId = payload?.sid || null
    } catch {
      sessionId = null
    }
  }

  await sessionsService.logoutSession({
    sessionId,
    refreshToken: req.cookies?.[REFRESH_COOKIE_NAME] || null,
    ...getClientMeta(req),
  })

  clearAuthCookies(res, isProduction)
  res.status(204).send()
})

export const postLogoutAll = asyncHandler(async (req, res) => {
  const { isProduction } = getEnv()
  await sessionsService.revokeAllUserSessions({
    userId: req.auth.userId,
    ...getClientMeta(req),
  })
  clearAuthCookies(res, isProduction)
  res.status(204).send()
})

export const getSessions = asyncHandler(async (req, res) => {
  const sessions = await sessionsService.listUserSessions(req.auth.userId, req.auth.sessionId)
  res.status(200).json({ sessions })
})

export const deleteSession = asyncHandler(async (req, res) => {
  await sessionsService.revokeOwnSession({
    userId: req.auth.userId,
    sessionId: req.params.id,
    ...getClientMeta(req),
  })
  res.status(204).send()
})

export const postAdminLogin = asyncHandler(async (req, res) => {
  const { isProduction } = getEnv()
  const { user, accessToken, refreshToken } = await authService.adminLogin({
    email: req.body.email,
    password: req.body.password,
    ...getClientMeta(req),
  })

  setAuthCookies(res, { accessToken, refreshToken, isProduction })
  res.status(200).json({ user })
})
