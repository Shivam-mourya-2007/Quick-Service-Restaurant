import { Router } from 'express'
import { requireAuth } from '../../middleware/requireAuth.js'
import { validate } from '../../middleware/validate.js'
import * as controller from './controller.js'
import {
  adminLoginSchema,
  otpRequestSchema,
  otpVerifySchema,
  sessionIdParamSchema,
} from './schemas.js'

export function createAuthRouter({ authRateLimiter, adminLoginRateLimiter }) {
  const router = Router()

  router.post(
    '/otp/request',
    authRateLimiter,
    validate({ body: otpRequestSchema }),
    controller.postOtpRequest,
  )
  router.post(
    '/otp/verify',
    authRateLimiter,
    validate({ body: otpVerifySchema }),
    controller.postOtpVerify,
  )
  router.post('/refresh', authRateLimiter, controller.postRefresh)
  router.post('/logout', controller.postLogout)
  router.post('/logout-all', requireAuth, controller.postLogoutAll)
  router.get('/sessions', requireAuth, controller.getSessions)
  router.delete(
    '/sessions/:id',
    requireAuth,
    validate({ params: sessionIdParamSchema }),
    controller.deleteSession,
  )
  router.post(
    '/admin/login',
    adminLoginRateLimiter,
    validate({ body: adminLoginSchema }),
    controller.postAdminLogin,
  )

  return router
}
