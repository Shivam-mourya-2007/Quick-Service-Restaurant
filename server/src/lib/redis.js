import Redis from 'ioredis'
import { getEnv } from '../config/env.js'
import { logger } from './logger.js'

let redisClient = null

export function getRedis() {
  if (!redisClient) {
    const { REDIS_URL } = getEnv()
    redisClient = new Redis(REDIS_URL, {
      maxRetriesPerRequest: 1,
      enableOfflineQueue: false,
      lazyConnect: true,
    })

    redisClient.on('error', (err) => {
      logger.error({ err: err.message }, 'Redis client error')
    })
  }
  return redisClient
}

export async function connectRedis() {
  const client = getRedis()
  if (client.status === 'wait') {
    await client.connect()
  }
  return client
}

export async function closeRedis() {
  if (redisClient) {
    await redisClient.quit().catch(() => redisClient.disconnect())
    redisClient = null
  }
}
