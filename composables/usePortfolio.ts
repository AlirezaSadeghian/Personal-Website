export type Lang = 'fa' | 'en'

const defaults = {
  home: {
    heroEyebrow:{fa:'آماده همکاری در پروژه‌های جدید',en:'Available for new projects'},
    pretitle:{fa:'استودیو طراحی و توسعه دیجیتال',en:'DIGITAL DESIGN & DEVELOPMENT STUDIO'},
    headline:{fa:'ایده‌های بزرگ،',en:'Big ideas,'}, headlineAccent:{fa:'تجربه‌های ماندگار.',en:'lasting experiences.'},
    introStrip:{fa:'طراحی تجربه دیجیتال ✳ توسعه وب ✳ خلق محصول ✳',en:'DIGITAL EXPERIENCE ✳ WEB DEVELOPMENT ✳ PRODUCT CRAFT ✳'},
    servicesEyebrow:{fa:'توانمندی‌ها',en:'WHAT I DO'}, servicesTitle:{fa:'از فکر تا محصول،',en:'From concept to product,'}, servicesAccent:{fa:'کنارت هستم.',en:'I build with you.'},
    projectsEyebrow:{fa:'نمونه کارها',en:'SELECTED WORK'}, projectsTitle:{fa:'چیزهایی که ساخته‌ام',en:'Things I have built'},
    contactEyebrow:{fa:'شروع همکاری',en:'LET’S CREATE'}, contactTitle:{fa:'یک ایده خوب،',en:'A good idea'}, contactAccent:{fa:'ارزش ساخته شدن دارد.',en:'deserves to be built.'}, contactButton:{fa:'درباره پروژه‌ات صحبت کنیم',en:'Tell me about your project'},
    projectsButton:{fa:'دیدن پروژه‌ها',en:'Explore projects'}, introLabel:{fa:'از ایده تا اجرا',en:'FROM IDEA TO EXECUTION'},
    visualIndex:{fa:'۰۱ — ۰۵',en:'01 — 05'}, visualLabelTop:{fa:'طراح و توسعه‌دهنده خلاق',en:'CREATIVE DEVELOPER'}, visualLabelBottom:{fa:'طراحی × کدنویسی × ایده',en:'DESIGN × CODE × IDEAS'},
    heroFootnote:{fa:'طراحی · توسعه · خلاقیت',en:'DESIGN · DEVELOPMENT · CREATIVITY'},
    scrollLabel:{fa:'برای کشف بیشتر اسکرول کنید',en:'SCROLL TO EXPLORE'}, statsCta:{fa:'پروژه بعدی تو؟',en:'Your project next?'},
    statsButton:{fa:'با من در میان بگذار',en:'Let’s talk'}, servicesLink:{fa:'همه خدمات',en:'All services'},
    projectsLink:{fa:'مشاهده همه پروژه‌ها',en:'View all projects'}, testimonialsEyebrow:{fa:'دیدگاه‌ها',en:'TESTIMONIALS'}, testimonialsTitle:{fa:'همکاری از نگاه دیگران',en:'What people say'}
  },
  pages: {
    projects: {
      eyebrow:{fa:'نمونه‌کارها',en:'PORTFOLIO'}, title:{fa:'پروژه‌هایی که',en:'Selected'},
      titleAccent:{fa:'با دقت ساخته‌ام',en:'work & experiments'},
      description:{fa:'هر پروژه ترکیبی از ایده، طراحی و اجرای دقیق است.',en:'A collection of ideas shaped through design and thoughtful engineering.'},
      all:{fa:'همه پروژه‌ها',en:'All projects'}, empty:{fa:'هنوز پروژه‌ای در این دسته ثبت نشده است.',en:'No projects in this category yet.'},
      back:{fa:'بازگشت به پروژه‌ها',en:'Back to projects'}, about:{fa:'درباره پروژه',en:'ABOUT THE PROJECT'},
      more:{fa:'پروژه‌های بیشتر',en:'MORE SELECTED WORK'}, detailEyebrow:{fa:'مطالعه موردی',en:'CASE STUDY'}, live:{fa:'مشاهده پروژه زنده',en:'Visit live project'}
    },
    services: {
      eyebrow:{fa:'خدمات من',en:'WHAT I OFFER'}, title:{fa:'راهکارهایی برای',en:'Digital solutions'},
      titleAccent:{fa:'رشد دیجیتال',en:'for meaningful growth'},
      description:{fa:'از طراحی اولیه تا توسعه و تحویل محصول، در تمام مسیر همراهت هستم.',en:'From the first sketch to a polished product, I help bring your digital vision to life.'},
      ctaEyebrow:{fa:'گام بعدی',en:'NEXT STEP'}, ctaTitle:{fa:'برای شروع آماده‌ای؟',en:'Ready to get started?'},
      ctaButton:{fa:'درخواست همکاری',en:'Start a project'}
    },
    about: {
      eyebrow:{fa:'کمی درباره من',en:'A LITTLE ABOUT ME'}, greeting:{fa:'سلام، من',en:'Hello, I’m'},
      storyEyebrow:{fa:'داستان من',en:'THE STORY'}, storyTitle:{fa:'نگاهی به مسیر من',en:'The story so far'},
      skillsEyebrow:{fa:'مهارت‌ها',en:'SKILLS'}, skillsTitle:{fa:'مهارت‌ها و ابزارها',en:'Skills & tools'},
      experienceEyebrow:{fa:'سوابق',en:'EXPERIENCE'}, experienceTitle:{fa:'مسیر حرفه‌ای',en:'Professional journey'},
      educationEyebrow:{fa:'تحصیلات',en:'EDUCATION'}, educationTitle:{fa:'مسیر آموزشی',en:'Education'}
    },
    contact: {
      eyebrow:{fa:'ارتباط با من',en:'LET’S CONNECT'}, title:{fa:'بیایید چیزی',en:'Let’s build'},
      titleAccent:{fa:'فوق‌العاده بسازیم.',en:'something great.'},
      description:{fa:'اگر ایده‌ای داری یا می‌خواهی درباره یک پروژه صحبت کنیم، پیام بده.',en:'Have an idea or want to discuss a project? Send me a message.'},
      name:{fa:'نام شما',en:'Your name'}, email:{fa:'ایمیل',en:'Email'}, message:{fa:'درباره پروژه',en:'Tell me about your project'},
      namePlaceholder:{fa:'نام و نام خانوادگی',en:'Full name'}, messagePlaceholder:{fa:'کمی درباره ایده‌ات بنویس...',en:'A few details about your idea...'},
      submit:{fa:'ارسال پیام',en:'Send message'}, direct:{fa:'راه‌های ارتباطی',en:'Reach out directly'},
      directEyebrow:{fa:'ارتباط مستقیم',en:'DIRECT CONTACT'}, success:{fa:'پیام شما با موفقیت ارسال شد.',en:'Your message was sent successfully.'}
    }
  },
  profile: {
    name: { fa: 'نام شما', en: 'Your Name' },
    role: { fa: 'طراح و توسعه‌دهنده وب و اپلیکیشن', en: 'Web & App Designer / Developer' },
    intro: { fa: 'ایده‌ها را به تجربه‌های دیجیتال سریع، زیبا و کاربردی تبدیل می‌کنم.', en: 'I turn ideas into fast, beautiful, and useful digital experiences.' },
    location: { fa: 'ایران', en: 'Iran' }, email: 'hello@arfanweb.ir', avatar: '', resumeUrl: '', availability: { fa: 'آماده همکاری در پروژه‌های جدید', en: 'Available for new projects' }
  },
  about: { title: { fa: 'طراحی با فکر، توسعه با دقت', en: 'Thoughtful design. Precise development.' }, body: { fa: 'در زمینه طراحی و توسعه وب‌سایت و اپلیکیشن فعالیت می‌کنم. تمرکزم ساخت محصولاتی است که در کنار ظاهر حرفه‌ای، تجربه‌ای روان و قابل اعتماد ارائه دهند.', en: 'Focused on website and application design and development. I build products that pair a polished visual identity with a smooth, reliable experience.' }, highlights: [{ title: {fa:'طراحی محصول',en:'Product design'}, value:'01' },{title:{fa:'توسعه وب',en:'Web development'},value:'02'},{title:{fa:'تجربه کاربری',en:'User experience'},value:'03'}] },
  skills: [{name:{fa:'Nuxt / Vue',en:'Nuxt / Vue'},level:92,category:{fa:'فرانت‌اند',en:'Frontend'}},{name:{fa:'Laravel',en:'Laravel'},level:88,category:{fa:'بک‌اند',en:'Backend'}},{name:{fa:'UI / UX',en:'UI / UX'},level:86,category:{fa:'طراحی',en:'Design'}},{name:{fa:'پایگاه داده',en:'Database'},level:82,category:{fa:'بک‌اند',en:'Backend'}}],
  projects: [
    { slug:'maze', title:{fa:'مزه | منوی دیجیتال',en:'Maze | Digital Menu'}, description:{fa:'طراحی و توسعه سامانه منوی دیجیتال و سفارش آنلاین رستوران.',en:'A digital menu and online ordering platform for restaurants.'}, details:{fa:'یک تجربه یکپارچه برای مشاهده منو، انتخاب محصولات و ثبت سفارش؛ با رابط کاربری واکنش‌گرا و مدیریت ساده محتوا.',en:'An integrated experience for browsing menus, selecting products, and placing orders with a responsive interface and simple content management.'}, url:'https://shop-mazeh.webinobit.ir', image:'', tags:['Nuxt','Laravel','PWA'], category:'Web App', featured:true },
    { slug:'ufopory', title:{fa:'یوفوپوری | فروشگاه آنلاین',en:'UFOPORY | Online Store'}, description:{fa:'فروشگاه اینترنتی با هویت بصری فضایی و تجربه خرید مدرن.',en:'An online store with a space-inspired identity and modern shopping experience.'}, details:{fa:'طراحی تجربه فروشگاهی، صفحات محصول و دسته‌بندی با تمرکز بر هویت بصری منسجم و مسیر خرید ساده.',en:'An e-commerce experience with product and category pages focused on a consistent visual identity and a simple purchase journey.'}, url:'https://ufopory.ir', image:'', tags:['WordPress','WooCommerce','UI'], category:'E-commerce', featured:true },
    { slug:'maddesignshop', title:{fa:'MAD Design Shop',en:'MAD Design Shop'}, description:{fa:'فروشگاه تخصصی قطعات خودرو با پنل مدیریت اختصاصی.',en:'A specialized auto-parts store with a dedicated management panel.'}, details:{fa:'پیاده‌سازی فروشگاه تخصصی با ساختار دسته‌بندی و مدیریت محصولات.',en:'A specialized store implementation with product categorization and management.'}, url:'https://maddesignshop.ir', image:'', tags:['Laravel','E-commerce'], category:'E-commerce', featured:true }
  ],
  experience: [{role:{fa:'طراح و توسعه‌دهنده مستقل',en:'Independent Designer & Developer'},company:{fa:'مستقل',en:'Independent'},period:{fa:'۱۴۰۲ تا اکنون',en:'2023 — Present'},description:{fa:'طراحی و توسعه وب‌سایت‌ها، اپلیکیشن‌ها و محصولات دیجیتال.',en:'Designing and developing websites, applications, and digital products.'}}],
  education: [],
  services: [
    {slug:'website-design',title:{fa:'طراحی وب‌سایت',en:'Website Design'},description:{fa:'وب‌سایت‌های اختصاصی، سریع و واکنش‌گرا متناسب با هویت برند شما.',en:'Custom, fast, responsive websites tailored to your brand.'},features:[{fa:'طراحی اختصاصی رابط کاربری',en:'Custom UI design'},{fa:'واکنش‌گرایی کامل',en:'Fully responsive'},{fa:'بهینه‌سازی سرعت و SEO',en:'Performance and SEO'}]},
    {slug:'web-app',title:{fa:'توسعه اپلیکیشن وب',en:'Web Application Development'},description:{fa:'ساخت پنل‌ها و سامانه‌های تحت وب با معماری قابل توسعه.',en:'Scalable web applications, dashboards, and platforms.'},features:[{fa:'پنل مدیریت اختصاصی',en:'Custom admin panel'},{fa:'اتصال به API و سرویس‌ها',en:'API and service integrations'},{fa:'امنیت و توسعه‌پذیری',en:'Security and scalability'}]},
    {slug:'online-store',title:{fa:'فروشگاه اینترنتی',en:'E-commerce Solutions'},description:{fa:'راه‌اندازی فروشگاه آنلاین با مسیر خرید ساده و مدیریت آسان.',en:'Online stores with simple checkout and easy management.'},features:[{fa:'مدیریت محصول و سفارش',en:'Product and order management'},{fa:'درگاه پرداخت',en:'Payment gateway'},{fa:'طراحی موبایل‌محور',en:'Mobile-first design'}]}
  ],
  testimonials: [],
  socials: [{label:{fa:'اینستاگرام',en:'Instagram'},url:'https://instagram.com/arfan_web'},{label:{fa:'وب‌سایت',en:'Website'},url:'https://arfanweb.ir'}],
  settings: { siteDescription:{fa:'طراحی و توسعه تجربه‌های دیجیتال',en:'Digital design and development'}, brandName:{fa:'نام شما',en:'Your Name'}, footerCredit:{fa:'طراحی و توسعه توسط',en:'Designed and developed by'}, footerCreditUrl:'https://arfanweb.ir',
    footerLinksTitle:{fa:'دسترسی سریع',en:'Explore'}, footerContactTitle:{fa:'بیایید صحبت کنیم',en:'Have an idea?'},
    footerContactText:{fa:'برای شروع یک همکاری تازه پیام بده.',en:'Let’s discuss your next project.'}, footerEmailLabel:{fa:'ارسال ایمیل',en:'Send an email'},
    headerCta:{fa:'شروع همکاری',en:'Let’s talk'}, stats:[{value:'03+',label:{fa:'پروژه شاخص',en:'Featured projects'}},{value:'04+',label:{fa:'حوزه تخصصی',en:'Core skills'}},{value:'100%',label:{fa:'تعهد به کیفیت',en:'Quality focused'}}], accent:'#8b5cf6', accent2:'#22d3ee', showProjects:true, showServices:true, showSkills:true, showEducation:true, showExperience:true, showTestimonials:true, siteTitle:{fa:'طراحی و توسعه وب',en:'Web & App Development'}, footerText:{fa:'ساخت تجربه‌های دیجیتال ماندگار',en:'Building meaningful digital experiences'}, nav:{home:{fa:'خانه',en:'Home'},projects:{fa:'پروژه‌ها',en:'Projects'},services:{fa:'خدمات',en:'Services'},about:{fa:'درباره من',en:'About'},contact:{fa:'تماس',en:'Contact'}} }
}

function merge(base: any, incoming: any): any {
  if (Array.isArray(base)) return Array.isArray(incoming) ? incoming : base
  if (base && typeof base === 'object') {
    const result: any = { ...base }
    if (incoming && typeof incoming === 'object' && !Array.isArray(incoming)) {
      for (const key of Object.keys(incoming)) result[key] = key in base ? merge(base[key], incoming[key]) : incoming[key]
    }
    return result
  }
  return incoming ?? base
}

export const usePortfolio = () => {
  const lang = useState<Lang>('lang', () => 'fa')
  const theme = useState<'dark' | 'light'>('theme', () => 'dark')
  const { data: rawData, refresh, pending, error } = useFetch<any>('/api/content', { default: () => null })
  const data = computed(() => {
    const merged = merge(defaults, rawData.value || {})
    merged.projects = (merged.projects || []).map((project: any, index: number) => ({
      ...project, slug: project.slug || `project-${index + 1}`, tags: Array.isArray(project.tags) ? project.tags : [],
      category: project.category || 'Project', featured: project.featured ?? true, details: project.details || project.description
    }))
    return merged
  })
  const isFa = computed(() => lang.value === 'fa')
  const dir = computed(() => isFa.value ? 'rtl' : 'ltr')
  const tr = (value: any) => {
    const raw = typeof value === 'object' && value !== null ? (value[lang.value] ?? value.fa ?? value.en ?? '') : (value ?? '')
    return typeof raw === 'string' ? raw.replace(/arfan/gi, '').replace(/آرفان/g, '') : raw
  }
  const toggleLang = () => { lang.value = lang.value === 'fa' ? 'en' : 'fa' }
  const toggleTheme = () => { theme.value = theme.value === 'dark' ? 'light' : 'dark' }
  if (import.meta.client) {
    onMounted(() => {
      const savedTheme = localStorage.getItem('portfolio-theme')
      const savedLang = localStorage.getItem('portfolio-lang')
      if (savedTheme === 'light' || savedTheme === 'dark') theme.value = savedTheme
      if (savedLang === 'fa' || savedLang === 'en') lang.value = savedLang
      watch(theme, value => { document.documentElement.dataset.theme = value; localStorage.setItem('portfolio-theme', value) }, { immediate: true })
      watch(lang, value => localStorage.setItem('portfolio-lang', value))
    })
  }
  return { lang, theme, data, rawData, refresh, pending, error, isFa, dir, tr, toggleLang, toggleTheme }
}
