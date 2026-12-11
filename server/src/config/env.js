import dotenv from 'dotenv'
import { fileURLToPath } from 'node:url'
import { z } from 'zod'

dotenv.config({
  path: fileURLToPath(new URL('../../.env', import.meta.url)),
  quiet: true,
})

const envSchema = z
  .object({
    PORT: z.coerce.number().int().positive().default(4000),
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    TRUST_PROXY: z
      .string()
      .default('false')
      .transform((val) => {
        if (val === 'true') return true
        if (val === 'false' || val === '') return false
        const num = Number(val)
        return Number.isNaN(num) ? val : num
      }),
    DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
    DIRECT_URL: z.string().optional().default(''),
    REDIS_URL: z.string().min(1, 'REDIS_URL is required'),
    CORS_ORIGIN: z.string().min(1).default('http://localhost:5173'),
    JWT_ACCESS_SECRET: z
      .string()
      .min(32, 'JWT_ACCESS_SECRET must be at least 32 characters'),
    OTP_PEPPER: z.string().min(32, 'OTP_PEPPER must be at least 32 characters'),
    OTP_PROVIDER: z.enum(['console', 'msg91', 'resend']).default('console'),
    DEV_EXPOSE_OTP: z
      .enum(['true', 'false'])
      .default('false')
      .transform((val) => val === 'true'),
    SEED_ADMIN_EMAIL: z.string().optional().default(''),
    SEED_ADMIN_PASSWORD: z.string().optional().default(''),
  })
  .superRefine((data, ctx) => {
    if (data.NODE_ENV === 'production') {
      if (data.OTP_PROVIDER === 'console') {
        ctx.addIssue({
          code: 'custom',
          path: ['OTP_PROVIDER'],
          message: 'OTP_PROVIDER=console is forbidden in production',
        })
      }
      if (data.DEV_EXPOSE_OTP) {
        ctx.addIssue({
          code: 'custom',
          path: ['DEV_EXPOSE_OTP'],
          message: 'DEV_EXPOSE_OTP=true is forbidden in production',
        })
      }
    }
  })

export function parseEnv(rawEnv = process.env) {
  const result = envSchema.safeParse(rawEnv)
  if (!result.success) {
    const issues = result.error.issues
      .map((i) => `  - ${i.path.join('.') || 'env'}: ${i.message}`)
      .join('\n')
    throw new Error(`Invalid server environment configuration:\n${issues}`)
  }

  const parsed = result.data
  const corsOrigins = parsed.CORS_ORIGIN.split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)

  return {
    ...parsed,
    corsOrigins,
    isProduction: parsed.NODE_ENV === 'production',
  }
}

let cachedEnv = null

export function getEnv() {
  if (!cachedEnv) {
    cachedEnv = parseEnv(process.env)
  }
  return cachedEnv
}
