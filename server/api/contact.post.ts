import { z } from 'zod'
import { prisma } from '../utils/prisma'

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().email().max(190),
  message: z.string().trim().min(10).max(5000)
})

export default defineEventHandler(async (event) => {
  const body = schema.safeParse(await readBody(event))
  if (!body.success) throw createError({ statusCode: 400, statusMessage: 'اطلاعات فرم معتبر نیست.' })
  await prisma.contactMessage.create({ data: body.data })
  return { success: true }
})
