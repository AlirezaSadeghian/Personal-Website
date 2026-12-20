import { prisma } from '../utils/prisma'
export default defineEventHandler(async () => {
  const content = await prisma.siteContent.findUnique({ where: { id: 'main' } })
  return content?.data ?? null
})