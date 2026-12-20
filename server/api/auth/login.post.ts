import bcrypt from 'bcryptjs'
import { z } from 'zod'
import { prisma } from '../../utils/prisma'
import { createSession } from '../../utils/auth'

const schema = z.object({ email: z.string().email(), password: z.string().min(1) })

export default defineEventHandler(async (event) => {
  const body = schema.safeParse(await readBody(event))
  if (!body.success) throw createError({ statusCode: 400, statusMessage: 'اطلاعات ورود نامعتبر است.' })
  const admin = await prisma.admin.findUnique({ where: { email: body.data.email } })
  if (!admin || !(await bcrypt.compare(body.data.password, admin.passwordHash))) {
    throw createError({ statusCode: 401, statusMessage: 'ایمیل یا رمز عبور اشتباه است.' })
  }
  const token = await createSession(admin.id)
  setCookie(event, 'portfolio_session', token, {
    httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production',
    path: '/', maxAge: 60 * 60 * 24 * 7
  })
  return { success: true }
})