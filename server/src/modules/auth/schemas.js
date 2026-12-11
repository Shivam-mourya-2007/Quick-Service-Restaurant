import { z } from 'zod'

export const otpRequestSchema = z.object({
  identifier: z.string().trim().min(1, 'Identifier is required'),
})

export const otpVerifySchema = z.object({
  identifier: z.string().trim().min(1, 'Identifier is required'),
  code: z
    .string()
    .trim()
    .regex(/^\d{6}$/, 'Verification code must be 6 digits'),
})

export const adminLoginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Valid email is required'),
  password: z.string().min(1, 'Password is required'),
})

export const sessionIdParamSchema = z.object({
  id: z.string().uuid('Invalid session ID'),
})
