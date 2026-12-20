import { createHash } from 'node:crypto'
import { prisma } from '../../utils/prisma'

export default defineEventHandler(async (event) => {
  const token = getCookie(event, 'portfolio_session')
  if (token) {
    const tokenHash = createHash('sha256').update(token).digest('hex')
    await prisma.session.deleteMany({ where: { tokenHash } })
  }
  deleteCookie(event, 'portfolio_session', { path: '/' })
  return { success: true }
})