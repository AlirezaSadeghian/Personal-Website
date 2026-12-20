import { z } from 'zod'
import { prisma } from '../utils/prisma'
import { requireAdmin } from '../utils/auth'

const schema = z.record(z.string(), z.any())
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const parsed = schema.safeParse(await readBody(event))
  if (!parsed.success) throw createError({ statusCode: 400, statusMessage: 'ساختار اطلاعات نامعتبر است.' })
  return prisma.siteContent.upsert({
    where: { id: 'main' },
    update: { data: parsed.data },
    create: { id: 'main', data: parsed.data }
  })
})
