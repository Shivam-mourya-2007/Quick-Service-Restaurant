import { PrismaPg } from '@prisma/adapter-pg'
import pg from 'pg'
import { getEnv } from '../config/env.js'
import { PrismaClient } from '../generated/prisma/client.ts'

let pool = null
let prismaInstance = null

export function getPrisma() {
  if (!prismaInstance) {
    const { DATABASE_URL } = getEnv()
    pool = new pg.Pool({ connectionString: DATABASE_URL })
    const adapter = new PrismaPg(pool)
    prismaInstance = new PrismaClient({ adapter })
  }
  return prismaInstance
}

export async function closePrisma() {
  if (prismaInstance) {
    await prismaInstance.$disconnect()
    prismaInstance = null
  }
  if (pool) {
    await pool.end()
    pool = null
  }
}
