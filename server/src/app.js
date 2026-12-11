import cookieParser from 'cookie-parser'
import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import pinoHttp from 'pino-http'
import { getEnv } from './config/env.js'
import { logger } from './lib/logger.js'
import { getPrisma } from './lib/prisma.js'
import { getRedis } from './lib/redis.js'
import { errorHandler } from './middleware/errorHandler.js'
import { notFoundMiddleware } from './middleware/notFound.js'
import { originCheckMiddleware } from './middleware/originCheck.js'
import { createRateLimiters } from './middleware/rateLimit.js'
import { requestIdMiddleware } from './middleware/requestId.js'
import { createAuthRouter } from './modules/auth/routes.js'
import { createUsersRouter } from './modules/users/routes.js'

export function createApp() {
  const env = getEnv()
  const app = express()

  app.set('trust proxy', env.TRUST_PROXY)
  app.disable('x-powered-by')

  app.use(requestIdMiddleware)
  app.use(
    pinoHttp({
      logger,
      genReqId: (req) => req.id,
      customProps: (req) => ({ requestId: req.id }),
    }),
  )
  app.use(helmet())
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || env.corsOrigins.includes(origin)) {
          return callback(null, true)
        }
        return callback(new Error('Not allowed by CORS'))
      },
      credentials: true,
    }),
  )
  app.use(express.json({ limit: '10kb' }))
  app.use(cookieParser())
  app.use(originCheckMiddleware)

  const { globalRateLimiter, authRateLimiter, adminLoginRateLimiter } = createRateLimiters()

  const apiV1 = express.Router()

  apiV1.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok' })
  })

  apiV1.get('/health/ready', async (req, res) => {
    let postgres = 'down'
    let redis = 'down'

    try {
      await getPrisma().$queryRaw`SELECT 1`
      postgres = 'up'
    } catch (err) {
      req.log.error({ err }, 'Readiness check failed for Postgres')
    }

    try {
      const pong = await getRedis().ping()
      if (pong === 'PONG') redis = 'up'
    } catch (err) {
      req.log.error({ err }, 'Readiness check failed for Redis')
    }

    const ready = postgres === 'up' && redis === 'up'
    res.status(ready ? 200 : 503).json({
      status: ready ? 'ok' : 'degraded',
      postgres,
      redis,
    })
  })

  apiV1.use(globalRateLimiter)
  apiV1.use('/auth', createAuthRouter({ authRateLimiter, adminLoginRateLimiter }))
  apiV1.use('/users', createUsersRouter())

  app.use('/api/v1', apiV1)

  app.use(notFoundMiddleware)
  app.use(errorHandler)

  return app
}
