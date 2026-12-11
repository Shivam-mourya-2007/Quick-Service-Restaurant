import { logger } from './logger.js'
import { getPrisma } from './prisma.js'

export async function recordAuthEvent({
  type,
  userId = null,
  identifierMasked = null,
  ip = null,
  userAgent = null,
  metadata = undefined,
}) {
  try {
    const prisma = getPrisma()
    await prisma.authEvent.create({
      data: {
        type,
        userId,
        identifierMasked,
        ip,
        userAgent,
        ...(metadata !== undefined ? { metadata } : {}),
      },
    })
  } catch (err) {
    logger.error({ err, type, userId }, 'Failed to write AuthEvent')
  }
}
