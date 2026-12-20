import { prisma } from '../../utils/prisma'
import { requireAdmin } from '../../utils/auth'

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  return prisma.contactMessage.findMany({ orderBy: { createdAt: 'desc' } })
})
