import bcrypt from 'bcryptjs'
import { getEnv } from '../src/config/env.js'
import { closePrisma, getPrisma } from '../src/lib/prisma.js'

async function main() {
  const { SEED_ADMIN_EMAIL, SEED_ADMIN_PASSWORD } = getEnv()

  if (!SEED_ADMIN_EMAIL || !SEED_ADMIN_PASSWORD) {
    throw new Error('SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD must be set to run seed')
  }

  const email = SEED_ADMIN_EMAIL.trim().toLowerCase()
  if (SEED_ADMIN_PASSWORD.length < 12) {
    throw new Error('SEED_ADMIN_PASSWORD must be at least 12 characters long')
  }

  const passwordHash = await bcrypt.hash(SEED_ADMIN_PASSWORD, 12)
  const prisma = getPrisma()
  const now = new Date()

  const admin = await prisma.user.upsert({
    where: { email },
    update: {
      role: 'ADMIN',
      status: 'ACTIVE',
      passwordHash,
      emailVerifiedAt: now,
    },
    create: {
      email,
      name: 'Admin',
      role: 'ADMIN',
      status: 'ACTIVE',
      passwordHash,
      emailVerifiedAt: now,
    },
  })

  console.log(`Seeded admin user: ${admin.email} (${admin.id})`)
}

main()
  .catch((err) => {
    console.error('Seed failed:', err.message)
    process.exit(1)
  })
  .finally(async () => {
    await closePrisma()
  })
