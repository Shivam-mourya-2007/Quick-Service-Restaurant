import { ZodError } from 'zod'
import { logger } from '../lib/logger.js'
import { AppError } from '../utils/AppError.js'

export function errorHandler(err, req, res, _next) {
  const log = req.log || logger
  const isProd = process.env.NODE_ENV === 'production'

  if (err instanceof AppError) {
    if (err.statusCode >= 500) {
      log.error({ err, requestId: req.id }, err.message)
    }
    return res.status(err.statusCode).json({
      error: {
        code: err.code,
        message: err.message,
        ...(err.details !== undefined ? { details: err.details } : {}),
        requestId: req.id,
      },
    })
  }

  if (err instanceof ZodError) {
    return res.status(400).json({
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Validation failed',
        details: err.flatten().fieldErrors,
        requestId: req.id,
      },
    })
  }

  if (err?.type === 'entity.parse.failed' || err instanceof SyntaxError) {
    return res.status(400).json({
      error: {
        code: 'INVALID_JSON',
        message: 'Malformed JSON request body',
        requestId: req.id,
      },
    })
  }

  if (err?.message === 'Not allowed by CORS') {
    return res.status(403).json({
      error: {
        code: 'CORS_FORBIDDEN',
        message: 'Origin not allowed',
        requestId: req.id,
      },
    })
  }

  log.error({ err, requestId: req.id }, 'Unhandled server error')

  return res.status(500).json({
    error: {
      code: 'INTERNAL_ERROR',
      message: isProd ? 'An unexpected error occurred' : err?.message || 'Internal server error',
      requestId: req.id,
    },
  })
}
