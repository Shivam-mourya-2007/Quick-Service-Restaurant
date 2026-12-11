import { Router } from 'express'
import { requireAuth } from '../../middleware/requireAuth.js'
import { getMe } from './controller.js'

export function createUsersRouter() {
  const router = Router()
  router.get('/me', requireAuth, getMe)
  return router
}
