import { getEnv } from '../config/env.js'
import { AppError } from '../utils/AppError.js'

const STATE_CHANGING_METHODS = new Set(['POST', 'PUT', 'PATCH', 'DELETE'])

export function originCheckMiddleware(req, _res, next) {
  if (!STATE_CHANGING_METHODS.has(req.method)) {
    return next()
  }

  const origin = req.headers.origin
  if (!origin) {
    return next()
  }

  const { corsOrigins } = getEnv()
  if (!corsOrigins.includes(origin)) {
    return next(new AppError(403, 'FORBIDDEN_ORIGIN', 'Request origin is not allowed'))
  }

  return next()
}
