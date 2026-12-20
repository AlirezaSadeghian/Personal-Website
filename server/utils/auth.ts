import { createHash, randomBytes } from 'node:crypto'
import { prisma } from './prisma'

const hash = (value: string) => createHash('sha256').update(value).digest('hex')

export async function createSession(adminId: string) {
  const token = randomBytes(32).toString('hex')
  await prisma.session.create({
    data: { tokenHash: hash(token), adminId, expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7) }
  })
  return token
}

export async function getAdmin(event: any) {
  const token = getCookie(event, 'portfolio_session')
  if (!token) return null
  const session = await prisma.session.findUnique({
    where: { tokenHash: hash(token) },
    include: { admin: true }
  })
  if (!session || session.expiresAt < new Date()) return null
  return session.admin
}

export async function requireAdmin(event: any) {
  const admin = await getAdmin(event)
  if (!admin) throw createError({ statusCode: 401, statusMessage: 'Unauthorized' })
  return admin
}