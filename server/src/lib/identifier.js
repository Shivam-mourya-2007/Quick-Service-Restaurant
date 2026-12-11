import { z } from 'zod'
import { AppError } from '../utils/AppError.js'

const emailSchema = z.string().email()
const indianPhoneRegex = /^(?:\+91|91)?([6-9]\d{9})$/

export function normalizeIdentifier(raw) {
  if (typeof raw !== 'string') {
    throw new AppError(400, 'INVALID_IDENTIFIER', 'Identifier must be a string')
  }

  const trimmed = raw.trim()
  if (!trimmed) {
    throw new AppError(400, 'INVALID_IDENTIFIER', 'Identifier is required')
  }

  if (trimmed.includes('@')) {
    const email = trimmed.toLowerCase()
    const parsed = emailSchema.safeParse(email)
    if (!parsed.success) {
      throw new AppError(400, 'INVALID_IDENTIFIER', 'Please enter a valid email address')
    }
    return { type: 'email', value: email }
  }

  const match = indianPhoneRegex.exec(trimmed)
  if (!match) {
    throw new AppError(
      400,
      'INVALID_IDENTIFIER',
      'Please enter a valid 10-digit Indian mobile number or email',
    )
  }

  return { type: 'phone', value: `+91${match[1]}` }
}

export function maskIdentifier(identifier) {
  if (!identifier || typeof identifier !== 'string') return ''

  if (identifier.includes('@')) {
    const [local, domain] = identifier.split('@')
    const firstChar = local.length > 0 ? local[0] : '*'
    return `${firstChar}***@${domain}`
  }

  if (identifier.startsWith('+91') && identifier.length === 13) {
    return `+91******${identifier.slice(-4)}`
  }

  return '***'
}
