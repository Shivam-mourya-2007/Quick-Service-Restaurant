import crypto from 'node:crypto'

export const OTP_TTL_SECONDS = 300
export const OTP_RESEND_COOLDOWN_SECONDS = 30
export const OTP_MAX_ATTEMPTS = 5
export const OTP_HOURLY_IDENTIFIER_LIMIT = 5
export const OTP_HOURLY_IP_LIMIT = 20

export function generateOtp() {
  return crypto.randomInt(0, 1_000_000).toString().padStart(6, '0')
}

export function hashOtp(code, pepper) {
  return crypto.createHmac('sha256', pepper).update(String(code)).digest('hex')
}

export function constantTimeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false
  const bufA = Buffer.from(a, 'utf8')
  const bufB = Buffer.from(b, 'utf8')
  if (bufA.length !== bufB.length) return false
  return crypto.timingSafeEqual(bufA, bufB)
}
