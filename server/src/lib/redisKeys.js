export const REDIS_PREFIX = 'ncd:'

export const redisKeys = {
  otp: (identifier) => `${REDIS_PREFIX}otp:${identifier}`,
  otpCooldown: (identifier) => `${REDIS_PREFIX}otp:cooldown:${identifier}`,
  otpHourly: (identifier) => `${REDIS_PREFIX}otp:hourly:${identifier}`,
  otpIp: (ip) => `${REDIS_PREFIX}otp:ip:${ip}`,
  session: (sessionId) => `${REDIS_PREFIX}sess:${sessionId}`,
  adminLock: (email) => `${REDIS_PREFIX}lock:admin:${email}`,
  rateLimitPrefix: `${REDIS_PREFIX}rl:`,
}
