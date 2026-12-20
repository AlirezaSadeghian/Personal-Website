import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

const mimeTypes: Record<string, string> = {
    jpg: 'image/jpeg',
    jpeg: 'image/jpeg',
    png: 'image/png',
    webp: 'image/webp',
    gif: 'image/gif'
}

export default defineEventHandler(async (event) => {
    const filename = getRouterParam(event, 'filename')

    if (!filename || !/^[a-f0-9-]+\.(jpg|jpeg|png|webp|gif)$/i.test(filename)) {
        throw createError({
            statusCode: 404,
            statusMessage: 'تصویر پیدا نشد.'
        })
    }

    const extension = filename.split('.').pop()!.toLowerCase()

    try {
        const file = await readFile(join(process.cwd(), 'uploads', filename))

        setResponseHeader(event, 'Content-Type', mimeTypes[extension])
        setResponseHeader(event, 'Cache-Control', 'public, max-age=31536000, immutable')

        return file
    } catch {
        throw createError({
            statusCode: 404,
            statusMessage: 'تصویر پیدا نشد.'
        })
    }
})