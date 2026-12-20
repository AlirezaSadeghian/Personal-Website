
import { randomUUID } from 'node:crypto'
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3'
import { requireAdmin } from '../../utils/auth'

const allowed = new Map([
  ['image/jpeg', '.jpg'],
  ['image/png', '.png'],
  ['image/webp', '.webp'],
  ['image/gif', '.gif']
])

export default defineEventHandler(async (event) => {
  await requireAdmin(event)

  const parts = await readMultipartFormData(event)
  const file = parts?.find(
      part => part.name === 'file' && part.filename && part.data
  )

  if (!file || !file.type || !allowed.has(file.type)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'فرمت تصویر پشتیبانی نمی‌شود.'
    })
  }

  if (file.data.length > 5 * 1024 * 1024) {
    throw createError({
      statusCode: 413,
      statusMessage: 'حجم تصویر باید کمتر از ۵ مگابایت باشد.'
    })
  }

  const {
    S3_ENDPOINT,
    S3_REGION,
    S3_BUCKET,
    S3_ACCESS_KEY_ID,
    S3_SECRET_ACCESS_KEY,
    S3_PUBLIC_URL
  } = process.env

  const missing: string[] = []

  if (!S3_ENDPOINT) missing.push('S3_ENDPOINT')
  if (!S3_REGION) missing.push('S3_REGION')
  if (!S3_BUCKET) missing.push('S3_BUCKET')
  if (!S3_ACCESS_KEY_ID) missing.push('S3_ACCESS_KEY_ID')
  if (!S3_SECRET_ACCESS_KEY) missing.push('S3_SECRET_ACCESS_KEY')
  if (!S3_PUBLIC_URL) missing.push('S3_PUBLIC_URL')

  if (missing.length) {
    console.error('[S3] Missing environment variables:', missing)

    throw createError({
      statusCode: 500,
      statusMessage: `متغیرهای زیر در محیط اجرا در دسترس نیستند: ${missing.join(', ')}`
    })
  }

  const s3 = new S3Client({
    endpoint: S3_ENDPOINT,
    region: S3_REGION || 'us-east-1',
    forcePathStyle: true,
    credentials: {
      accessKeyId: S3_ACCESS_KEY_ID,
      secretAccessKey: S3_SECRET_ACCESS_KEY
    }
  })

  const extension = allowed.get(file.type)!
  const filename = `${randomUUID()}${extension}`
  const key = `uploads/${filename}`

  await s3.send(new PutObjectCommand({
    Bucket: S3_BUCKET,
    Key: key,
    Body: file.data,
    ContentType: file.type,
    CacheControl: 'public, max-age=31536000'
  }))

  return {
    url: `${S3_PUBLIC_URL.replace(/\/$/, '')}/${key}`
  }
})
