import { AppError } from '../utils/AppError.js'

export function validate({ body, params, query } = {}) {
  return function validateMiddleware(req, _res, next) {
    if (body) {
      const parsed = body.safeParse(req.body)
      if (!parsed.success) {
        throw new AppError(400, 'VALIDATION_ERROR', 'Validation failed', parsed.error.flatten().fieldErrors)
      }
      req.body = parsed.data
    }

    if (params) {
      const parsed = params.safeParse(req.params)
      if (!parsed.success) {
        throw new AppError(400, 'VALIDATION_ERROR', 'Invalid route parameters', parsed.error.flatten().fieldErrors)
      }
      req.params = parsed.data
    }

    if (query) {
      const parsed = query.safeParse(req.query)
      if (!parsed.success) {
        throw new AppError(400, 'VALIDATION_ERROR', 'Invalid query parameters', parsed.error.flatten().fieldErrors)
      }
      req.validatedQuery = parsed.data
    }

    next()
  }
}
