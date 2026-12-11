import { createApp } from './app.js'
import { getEnv } from './config/env.js'
import { logger } from './lib/logger.js'
import { closePrisma, getPrisma } from './lib/prisma.js'
import { closeRedis, connectRedis } from './lib/redis.js'

async function start() {
  const env = getEnv()

  await connectRedis()
  await getPrisma().$connect()

  const app = createApp()
  const server = app.listen(env.PORT, () => {
    logger.info({ port: env.PORT, env: env.NODE_ENV }, 'NoCapDeals API server listening')
  })

  let shuttingDown = false
  async function shutdown(signal) {
    if (shuttingDown) return
    shuttingDown = true
    logger.info({ signal }, 'Shutting down server gracefully')

    server.close(async () => {
      await Promise.allSettled([closePrisma(), closeRedis()])
      logger.info('Shutdown complete')
      process.exit(0)
    })

    setTimeout(() => {
      logger.error('Forced shutdown after timeout')
      process.exit(1)
    }, 10_000).unref()
  }

  process.on('SIGTERM', () => shutdown('SIGTERM'))
  process.on('SIGINT', () => shutdown('SIGINT'))
}

start().catch((err) => {
  logger.fatal({ err }, 'Failed to start server')
  process.exit(1)
})
