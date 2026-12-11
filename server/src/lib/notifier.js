import { logger } from './logger.js'

export async function sendOtp({ channel, to, code, provider = 'console' }) {
  if (provider === 'console') {
    logger.info({ channel, to, otpCode: code }, '[DEV OTP] Console delivery')
    return { provider: 'console', delivered: true }
  }

  if (provider === 'msg91') {
    // TODO(Phase 1B): Integrate MSG91 SMS API using MSG91_AUTH_KEY and MSG91_TEMPLATE_ID
    throw new Error('MSG91 OTP provider is not configured yet')
  }

  if (provider === 'resend') {
    // TODO(Phase 1B): Integrate Resend Email API using RESEND_API_KEY and RESEND_FROM
    throw new Error('Resend OTP provider is not configured yet')
  }

  throw new Error(`Unsupported OTP provider: ${provider}`)
}
