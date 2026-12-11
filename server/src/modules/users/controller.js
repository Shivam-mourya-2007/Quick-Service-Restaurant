import { getPrisma } from '../../lib/prisma.js'
import { AppError } from '../../utils/AppError.js'
import { asyncHandler } from '../../utils/asyncHandler.js'
import { toSafeUser } from '../auth/service.js'

export const getMe = asyncHandler(async (req, res) => {
  const prisma = getPrisma()
  const user = await prisma.user.findUnique({
    where: { id: req.auth.userId },
  })

  if (!user || user.status !== 'ACTIVE') {
    throw new AppError(401, 'UNAUTHORIZED', 'User not found or inactive')
  }

  res.status(200).json({ user: toSafeUser(user) })
})
