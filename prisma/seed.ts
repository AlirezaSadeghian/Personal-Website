import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

const initialContent = {
  profile: {
    name: { fa: 'نام شما', en: 'Your Name' },
    role: { fa: 'طراح و توسعه‌دهنده وب', en: 'Web Designer & Developer' },
    intro: {
      fa: 'من تجربه‌های دیجیتال مدرن، سریع و کاربردی طراحی و توسعه می‌دهم.',
      en: 'I design and build modern, fast, and meaningful digital experiences.'
    },
    location: { fa: 'ایران', en: 'Iran' },
    email: 'hello@example.com',
    avatar: '',
    resumeUrl: ''
  },
  about: {
    title: { fa: 'درباره من', en: 'About me' },
    body: {
      fa: 'اینجا درباره مسیر حرفه‌ای، علاقه‌مندی‌ها و رویکرد کاری خودت بنویس.',
      en: 'Write about your professional journey, interests, and approach here.'
    }
  },
  skills: [
    { name: 'Nuxt', level: 90 }, { name: 'Vue.js', level: 90 },
    { name: 'Laravel', level: 80 }, { name: 'UI Design', level: 85 }
  ],
  projects: [
    {
      title: { fa: 'پروژه نمونه', en: 'Sample project' },
      description: { fa: 'توضیح کوتاه درباره پروژه', en: 'A short project description' },
      url: 'https://example.com', image: '', tags: ['Nuxt', 'UI']
    }
  ],
  experience: [
    {
      role: { fa: 'توسعه‌دهنده وب', en: 'Web Developer' },
      company: { fa: 'نام شرکت', en: 'Company name' },
      period: { fa: '۱۴۰۲ تا اکنون', en: '2023 — Present' },
      description: { fa: 'شرح مسئولیت‌ها و دستاوردها', en: 'Responsibilities and achievements' }
    }
  ],
  education: [],
  socials: [
    { label: 'GitHub', url: 'https://github.com/username' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/username' },
    { label: 'Instagram', url: 'https://instagram.com/username' }
  ],
  settings: { accent: '#ff8b45', showProjects: true, showExperience: true }
}

async function main() {
  const email = process.env.ADMIN_EMAIL
  const password = process.env.ADMIN_PASSWORD
  if (!email || !password) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env')
  const passwordHash = await bcrypt.hash(password, 12)
  await prisma.admin.upsert({
    where: { email },
    update: { passwordHash },
    create: { email, passwordHash }
  })
  await prisma.siteContent.upsert({
    where: { id: 'main' },
    update: {},
    create: { id: 'main', data: initialContent }
  })
  console.log(`Admin ready: ${email}`)
}

main().finally(() => prisma.$disconnect())