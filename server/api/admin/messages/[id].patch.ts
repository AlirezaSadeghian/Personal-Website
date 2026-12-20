import { z } from 'zod'
import { prisma } from '../../../utils/prisma'
import { requireAdmin } from '../../../utils/auth'

const schema = z.object({ status: z.enum(['new', 'read', 'done']) })
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = getRouterParam(event, 'id')
  const body = schema.safeParse(await readBody(event))
  if (!id || !body.success) throw createError({ statusCode: 400, statusMessage: 'درخواست نامعتبر است.' })
  return prisma.contactMessage.update({ where: { id }, data: body.data })
})
