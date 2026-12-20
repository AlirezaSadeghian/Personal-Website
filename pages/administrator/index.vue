<script setup lang="ts">
definePageMeta({ middleware: 'administrator' })
const { data, refresh } = usePortfolio()
const draft = ref<any>(null)
const tab = ref('home')
const saving = ref(false)
const notice = ref('')
const error = ref('')
const messages = ref<any[]>([])
const loadingMessages = ref(false)
const tabs = [
  {id:'home',label:'صفحه اصلی'},{id:'profile',label:'اطلاعات فردی'},{id:'about',label:'درباره من'},
  {id:'projects',label:'پروژه‌ها'},{id:'services',label:'خدمات'},{id:'skills',label:'مهارت‌ها'},
  {id:'experience',label:'سوابق کاری'},{id:'education',label:'تحصیلات'},{id:'testimonials',label:'دیدگاه‌ها'},
  {id:'socials',label:'شبکه‌های اجتماعی'},{id:'pages',label:'متن صفحات'},{id:'settings',label:'تنظیمات و فوتر'},
  {id:'messages',label:'درخواست‌های تماس'}
]
watch(data, value => {
  if (value) {
    draft.value = JSON.parse(JSON.stringify(value))
    draft.value.projects = (draft.value.projects || []).map((p:any) => ({...p, category: typeof p.category === 'string' ? {fa:p.category,en:p.category} : p.category}))
    draft.value.skills = (draft.value.skills || []).map((x:any) => ({...x, name: typeof x.name === 'string' ? {fa:x.name,en:x.name} : x.name, category: typeof x.category === 'string' ? {fa:x.category,en:x.category} : x.category}))
    draft.value.socials = (draft.value.socials || []).map((x:any) => ({...x, label: typeof x.label === 'string' ? {fa:x.label,en:x.label} : x.label}))
    draft.value.testimonials = (draft.value.testimonials || []).map((x:any) => ({...x, name: typeof x.name === 'string' ? {fa:x.name,en:x.name} : x.name}))
  }
}, { immediate:true })
const ensure = (key:string) => { if (!draft.value[key]) draft.value[key] = [] }
const addItem = (key:string, value:any) => { ensure(key); draft.value[key].push(JSON.parse(JSON.stringify(value))) }
const removeItem = (key:string, index:number) => draft.value[key].splice(index,1)
const save = async () => {
  saving.value = true; notice.value=''; error.value=''
  try {
    await $fetch('/api/content', { method:'PUT', body:draft.value })
    await refresh()
    notice.value='تغییرات با موفقیت ذخیره شد.'
  } catch (e:any) { error.value=e?.data?.statusMessage || 'ذخیره اطلاعات انجام نشد.' }
  finally { saving.value=false }
}
const loadMessages = async () => {
  loadingMessages.value=true
  try { messages.value=await $fetch('/api/admin/messages') }
  catch { error.value='دریافت درخواست‌ها انجام نشد.' }
  finally { loadingMessages.value=false }
}
const updateMessage = async (m:any, status:string) => {
  await $fetch(`/api/admin/messages/${m.id}`, {method:'PATCH',body:{status}})
  await loadMessages()
}
const deleteMessage = async (m:any) => {
  if (!confirm('این درخواست حذف شود؟')) return
  await $fetch(`/api/admin/messages/${m.id}`, {method:'DELETE'})
  await loadMessages()
}
const uploadImage = async (event:Event, target:any, key:string) => {
  const input=event.target as HTMLInputElement
  const file=input.files?.[0]
  if (!file) return
  const form=new FormData(); form.append('file',file)
  try { const result=await $fetch<{url:string}>('/api/admin/upload',{method:'POST',body:form}); target[key]=result.url; notice.value='تصویر بارگذاری شد.' }
  catch(e:any) { error.value=e?.data?.statusMessage || 'بارگذاری تصویر انجام نشد.' }
  input.value=''
}
const logout = async () => { await $fetch('/api/auth/logout',{method:'POST'}); await navigateTo('/administrator/login') }
watch(tab, value => { if (value==='messages') loadMessages() })
useHead({title:'مدیریت وب‌سایت'})
</script>

<template>
  <main class="cms-shell" dir="rtl">
    <aside class="cms-sidebar">
      <NuxtLink to="/" class="cms-brand"><span class="cms-brand-icon">✳</span><span>مدیریت سایت</span></NuxtLink>
      <p class="cms-sidebar-caption">پنل مدیریت محتوا</p>
      <nav>
        <button v-for="item in tabs" :key="item.id" :class="{active:tab===item.id}" @click="tab=item.id">
          <span class="cms-nav-dot"></span>{{item.label}}
          <small v-if="item.id==='messages'">{{messages.filter(m=>m.status==='new').length || ''}}</small>
        </button>
      </nav>
      <div class="cms-sidebar-bottom">
        <NuxtLink to="/" target="_blank">مشاهده سایت ↗</NuxtLink>
        <button @click="logout">خروج از حساب</button>
      </div>
    </aside>
    <section class="cms-main">
      <header class="cms-topbar">
        <div><span class="cms-kicker">CONTENT MANAGEMENT</span><h1>{{tabs.find(t=>t.id===tab)?.label}}</h1><p>مدیریت کامل محتوای فارسی، انگلیسی، تصاویر و اطلاعات سایت</p></div>
        <button v-if="tab!=='messages'" class="btn-primary" :disabled="saving || !draft" @click="save">{{saving?'در حال ذخیره...':'ذخیره تغییرات'}}</button>
        <button v-else class="btn-primary" @click="loadMessages">بروزرسانی درخواست‌ها</button>
      </header>
      <div v-if="notice" class="cms-alert success">{{notice}}</div><div v-if="error" class="cms-alert error">{{error}}</div>
      <div v-if="!draft && tab!=='messages'" class="cms-loading">در حال دریافت اطلاعات...</div>

      <template v-if="draft && tab==='home'">
        <section class="cms-card"><h2>بخش اصلی / Hero</h2>
          <AdminLocaleField label="متن بالای عنوان" v-model="draft.home.pretitle"/>
          <AdminLocaleField label="عنوان اصلی" v-model="draft.home.headline"/>
          <AdminLocaleField label="بخش رنگی عنوان" v-model="draft.home.headlineAccent"/>
          <AdminLocaleField label="متن نوار متحرک" v-model="draft.home.introStrip"/>
          <AdminLocaleField label="متن وضعیت همکاری" v-model="draft.profile.availability"/>
          <div class="cms-grid"><label>تصویر اصلی (آدرس)<input v-model="draft.profile.avatar" placeholder="/uploads/profile.webp"/></label><label>بارگذاری تصویر<input type="file" accept="image/*" @change="uploadImage($event,draft.profile,'avatar')"/></label></div>
          <AdminLocaleField label="متن دکمه پروژه‌ها" v-model="draft.home.projectsButton"/>
          <AdminLocaleField label="متن دکمه تماس" v-model="draft.home.contactButton"/>
          <AdminLocaleField label="متن راهنمای اسکرول" v-model="draft.home.scrollLabel"/>
          <AdminLocaleField label="متن پایین معرفی" v-model="draft.home.heroFootnote"/>
          <AdminLocaleField label="وضعیت همکاری بالای صفحه" v-model="draft.home.heroEyebrow"/>
          <AdminLocaleField label="شماره نمایشی تصویر" v-model="draft.home.visualIndex"/><AdminLocaleField label="برچسب شناور بالا" v-model="draft.home.visualLabelTop"/>
          <AdminLocaleField label="برچسب شناور پایین" v-model="draft.home.visualLabelBottom"/>
          <AdminLocaleField label="عنوان نوار متحرک" v-model="draft.home.introLabel"/>
          <AdminLocaleField label="عنوان دعوت به همکاری آمار" v-model="draft.home.statsCta"/>
          <AdminLocaleField label="دکمه دعوت به همکاری آمار" v-model="draft.home.statsButton"/>
        </section>
        <section class="cms-card"><h2>بخش خدمات در صفحه اصلی</h2>
          <AdminLocaleField label="عنوان کوچک" v-model="draft.home.servicesEyebrow"/>
          <AdminLocaleField label="عنوان بخش" v-model="draft.home.servicesTitle"/>
          <AdminLocaleField label="ادامه عنوان" v-model="draft.home.servicesAccent"/>
        </section>
        <section class="cms-card"><h2>بخش پروژه‌ها در صفحه اصلی</h2>
          <AdminLocaleField label="عنوان کوچک" v-model="draft.home.projectsEyebrow"/>
          <AdminLocaleField label="عنوان بخش" v-model="draft.home.projectsTitle"/>
          <AdminLocaleField label="لینک مشاهده همه" v-model="draft.home.projectsLink"/>
        </section>
        <section class="cms-card"><h2>آمار و دعوت به همکاری</h2>
          <div v-for="(item,i) in draft.settings.stats" :key="i" class="cms-item">
            <button class="cms-remove" @click="draft.settings.stats.splice(i,1)">حذف</button>
            <label>مقدار<input v-model="item.value"/></label><AdminLocaleField label="عنوان آمار" v-model="item.label"/>
          </div>
          <button class="cms-add" @click="addItem('settings.stats',{value:'01+',label:{fa:'عنوان جدید',en:'New label'}})">افزودن آمار</button>
          <AdminLocaleField label="عنوان بخش پایانی" v-model="draft.home.contactTitle"/>
          <AdminLocaleField label="ادامه عنوان" v-model="draft.home.contactAccent"/>
          <AdminLocaleField label="عنوان کوچک دیدگاه‌ها" v-model="draft.home.testimonialsEyebrow"/>
          <AdminLocaleField label="عنوان بخش دیدگاه‌ها" v-model="draft.home.testimonialsTitle"/>
        </section>
      </template>

      <template v-if="draft && tab==='profile'">
        <section class="cms-card"><h2>اطلاعات پروفایل</h2>
          <AdminLocaleField label="نام نمایشی" v-model="draft.profile.name"/>
          <AdminLocaleField label="عنوان شغلی" v-model="draft.profile.role"/>
          <AdminLocaleField label="معرفی کوتاه" multiline v-model="draft.profile.intro"/>
          <AdminLocaleField label="موقعیت مکانی" v-model="draft.profile.location"/>
          <AdminLocaleField label="وضعیت همکاری" v-model="draft.profile.availability"/>
          <div class="cms-grid"><label>ایمیل تماس<input v-model="draft.profile.email" type="email"/></label><label>لینک رزومه<input v-model="draft.profile.resumeUrl"/></label>
          <label>آدرس تصویر پروفایل<input v-model="draft.profile.avatar"/></label><label>بارگذاری تصویر<input type="file" accept="image/*" @change="uploadImage($event,draft.profile,'avatar')"/></label></div>
        </section>
      </template>

      <template v-if="draft && tab==='about'">
        <section class="cms-card"><h2>محتوای صفحه درباره من</h2>
          <AdminLocaleField label="عنوان صفحه" v-model="draft.about.title"/>
          <AdminLocaleField label="متن معرفی" multiline v-model="draft.about.body"/>
          <h3>نکات برجسته</h3>
          <div v-for="(item,i) in draft.about.highlights" :key="i" class="cms-item">
            <button class="cms-remove" @click="removeItem('about.highlights',i);draft.about.highlights.splice(i,1)">حذف</button>
            <AdminLocaleField label="عنوان" v-model="item.title"/><label>شماره / مقدار<input v-model="item.value"/></label>
          </div>
          <button class="cms-add" @click="draft.about.highlights.push({title:{fa:'عنوان',en:'Title'},value:'04'})">افزودن مورد</button>
        </section>
      </template>

      <template v-if="draft && tab==='projects'">
        <section class="cms-card"><div class="cms-card-heading"><h2>مدیریت پروژه‌ها</h2><button class="cms-add" @click="draft.projects.push({slug:'new-project-'+Date.now(),title:{fa:'پروژه جدید',en:'New project'},description:{fa:'',en:''},details:{fa:'',en:''},url:'',image:'',tags:[],category:'',featured:true})">افزودن پروژه جدید +</button></div>
          <article v-for="(item,i) in draft.projects" :key="item.slug" class="cms-item">
            <div class="cms-item-title"><strong>پروژه {{i+1}}</strong><button class="cms-remove" @click="removeItem('projects',i)">حذف پروژه</button></div>
            <div class="cms-grid"><label>شناسه / Slug<input v-model="item.slug"/></label><AdminLocaleField label="دسته‌بندی پروژه" v-model="item.category"/><label>لینک پروژه<input v-model="item.url"/></label><label>برچسب‌ها (با کاما جدا شود)<input :value="item.tags?.join(', ')" @input="item.tags=($event.target as HTMLInputElement).value.split(',').map((x:string)=>x.trim()).filter(Boolean)"/></label></div>
            <AdminLocaleField label="نام پروژه" v-model="item.title"/><AdminLocaleField label="توضیح کوتاه" multiline v-model="item.description"/><AdminLocaleField label="شرح کامل پروژه" multiline v-model="item.details"/>
            <div class="cms-grid"><label>آدرس تصویر<input v-model="item.image"/></label><label>بارگذاری تصویر<input type="file" accept="image/*" @change="uploadImage($event,item,'image')"/></label><label class="cms-check"><input type="checkbox" v-model="item.featured"/> نمایش در صفحه اصلی</label></div>
          </article>
        </section>
      </template>

      <template v-if="draft && tab==='services'">
        <section class="cms-card"><div class="cms-card-heading"><h2>مدیریت خدمات</h2><button class="cms-add" @click="draft.services.push({slug:'new-service-'+Date.now(),title:{fa:'خدمت جدید',en:'New service'},description:{fa:'',en:''},features:[]})">افزودن خدمت +</button></div>
          <article v-for="(item,i) in draft.services" :key="item.slug" class="cms-item">
            <div class="cms-item-title"><strong>خدمت {{i+1}}</strong><button class="cms-remove" @click="removeItem('services',i)">حذف</button></div>
            <label>شناسه / Slug<input v-model="item.slug"/></label><AdminLocaleField label="عنوان خدمت" v-model="item.title"/><AdminLocaleField label="توضیحات" multiline v-model="item.description"/>
            <div class="cms-grid"><label>آدرس تصویر<input v-model="item.image"/></label><label>بارگذاری تصویر<input type="file" accept="image/*" @change="uploadImage($event,item,'image')"/></label></div>
            <label>ویژگی‌ها (هر خط یک مورد فارسی | انگلیسی با علامت |)</label>
            <div v-for="(feature,j) in item.features" :key="j" class="cms-feature-row"><input v-model="feature.fa" placeholder="ویژگی فارسی"/><input v-model="feature.en" placeholder="Feature in English" dir="ltr"/><button @click="item.features.splice(j,1)">×</button></div>
            <button class="cms-add small" @click="item.features.push({fa:'',en:''})">افزودن ویژگی</button>
          </article>
        </section>
      </template>

      <template v-if="draft && ['skills','experience','education','testimonials'].includes(tab)">
        <section class="cms-card">
          <div class="cms-card-heading"><h2>{{tabs.find(t=>t.id===tab)?.label}}</h2>
            <button class="cms-add" @click="tab==='skills'?draft.skills.push({name:{fa:'مهارت جدید',en:'New skill'},level:80,category:{fa:'دسته‌بندی',en:'Category'}}):tab==='experience'?draft.experience.push({role:{fa:'عنوان شغلی',en:'Role'},company:{fa:'مجموعه',en:'Company'},period:{fa:'',en:''},description:{fa:'',en:''}}):tab==='education'?draft.education.push({degree:{fa:'مدرک',en:'Degree'},school:{fa:'مرکز آموزشی',en:'School'},period:{fa:'',en:''},description:{fa:'',en:''}}):draft.testimonials.push({name:{fa:'نام',en:'Name'},role:{fa:'',en:''},quote:{fa:'',en:''},image:''})">افزودن مورد +</button>
          </div>
          <article v-for="(item,i) in draft[tab]" :key="i" class="cms-item">
            <div class="cms-item-title"><strong>مورد {{i+1}}</strong><button class="cms-remove" @click="draft[tab].splice(i,1)">حذف</button></div>
            <template v-if="tab==='skills'"><AdminLocaleField label="نام مهارت" v-model="item.name"/><AdminLocaleField label="دسته‌بندی" v-model="item.category"/><label>درصد تسلط<input type="number" min="0" max="100" v-model.number="item.level"/></label></template>
            <template v-else-if="tab==='experience'"><AdminLocaleField label="عنوان شغلی" v-model="item.role"/><AdminLocaleField label="شرکت / مجموعه" v-model="item.company"/><AdminLocaleField label="بازه زمانی" v-model="item.period"/><AdminLocaleField label="شرح فعالیت" multiline v-model="item.description"/></template>
            <template v-else-if="tab==='education'"><AdminLocaleField label="مدرک / رشته" v-model="item.degree"/><AdminLocaleField label="مرکز آموزشی" v-model="item.school"/><AdminLocaleField label="بازه زمانی" v-model="item.period"/><AdminLocaleField label="توضیحات" multiline v-model="item.description"/></template>
            <template v-else><AdminLocaleField label="نام نمایش داده‌شده" v-model="item.name"/><AdminLocaleField label="سمت / عنوان" v-model="item.role"/><AdminLocaleField label="متن دیدگاه" multiline v-model="item.quote"/><label>آدرس تصویر<input v-model="item.image"/></label><label>بارگذاری تصویر<input type="file" accept="image/*" @change="uploadImage($event,item,'image')"/></label></template>
          </article>
        </section>
      </template>

      <template v-if="draft && tab==='socials'">
        <section class="cms-card"><div class="cms-card-heading"><h2>شبکه‌های اجتماعی و لینک‌ها</h2><button class="cms-add" @click="draft.socials.push({label:{fa:'لینک جدید',en:'New link'},url:''})">افزودن لینک +</button></div>
          <div v-for="(item,i) in draft.socials" :key="i" class="cms-grid cms-item"><AdminLocaleField label="عنوان لینک" v-model="item.label"/><label>آدرس لینک<input v-model="item.url" dir="ltr"/></label><button class="cms-remove" @click="draft.socials.splice(i,1)">حذف</button></div>
        </section>
      </template>

      <template v-if="draft && tab==='pages'">
        <section class="cms-card"><h2>متن‌های صفحه پروژه‌ها</h2>
          <AdminLocaleField v-for="key in ['eyebrow','title','titleAccent','description','all','empty','back','about','more','live']" :key="key" :label="key" v-model="draft.pages.projects[key]"/>
        </section>
        <section class="cms-card"><h2>متن‌های صفحه خدمات</h2>
          <AdminLocaleField v-for="key in ['eyebrow','title','titleAccent','description','ctaEyebrow','ctaTitle','ctaButton']" :key="key" :label="key" v-model="draft.pages.services[key]"/>
        </section>
        <section class="cms-card"><h2>متن‌های صفحه درباره من</h2>
          <AdminLocaleField v-for="key in ['eyebrow','greeting','storyEyebrow','storyTitle','skillsEyebrow','skillsTitle','experienceEyebrow','experienceTitle','educationEyebrow','educationTitle']" :key="key" :label="key" v-model="draft.pages.about[key]"/>
        </section>
        <section class="cms-card"><h2>متن‌های صفحه تماس</h2>
          <AdminLocaleField v-for="key in ['eyebrow','title','titleAccent','description','name','email','message','namePlaceholder','messagePlaceholder','submit','direct','directEyebrow','success']" :key="key" :label="key" v-model="draft.pages.contact[key]"/>
        </section>
      </template>

      <template v-if="draft && tab==='settings'">
        <section class="cms-card"><h2>تنظیمات سایت</h2>
          <AdminLocaleField label="عنوان سایت" v-model="draft.settings.siteTitle"/>
          <AdminLocaleField label="توضیحات سایت" v-model="draft.settings.siteDescription"/>
          <AdminLocaleField label="نام برند / عنوان لوگو" v-model="draft.settings.brandName"/>
          <AdminLocaleField label="متن فوتر" multiline v-model="draft.settings.footerText"/>
          <div class="cms-grid"><label>رنگ اصلی<input v-model="draft.settings.accent" type="color"/></label><label>رنگ دوم<input v-model="draft.settings.accent2" type="color"/></label></div>
          <div class="cms-grid cms-toggle-grid">
            <label class="cms-check"><input type="checkbox" v-model="draft.settings.showProjects"/> نمایش پروژه‌ها</label>
            <label class="cms-check"><input type="checkbox" v-model="draft.settings.showServices"/> نمایش خدمات</label>
            <label class="cms-check"><input type="checkbox" v-model="draft.settings.showExperience"/> نمایش سوابق</label>
            <label class="cms-check"><input type="checkbox" v-model="draft.settings.showEducation"/> نمایش تحصیلات</label>
            <label class="cms-check"><input type="checkbox" v-model="draft.settings.showSkills"/> نمایش مهارت‌ها</label>
            <label class="cms-check"><input type="checkbox" v-model="draft.settings.showTestimonials"/> نمایش دیدگاه‌ها</label>
          </div>
          <h3>منوی اصلی</h3>
          <AdminLocaleField v-for="key in ['home','projects','services','about','contact']" :key="key" :label="key" v-model="draft.settings.nav[key]"/>
          <h3>اعتبار طراح فوتر</h3><AdminLocaleField label="متن اعتبار" v-model="draft.settings.footerCredit"/>
          <AdminLocaleField label="دکمه تماس سربرگ" v-model="draft.settings.headerCta"/>
          <AdminLocaleField label="عنوان لینک‌های فوتر" v-model="draft.settings.footerLinksTitle"/>
          <AdminLocaleField label="عنوان تماس فوتر" v-model="draft.settings.footerContactTitle"/>
          <AdminLocaleField label="متن تماس فوتر" v-model="draft.settings.footerContactText"/>
          <label>آدرس طراح فوتر<input v-model="draft.settings.footerCreditUrl" dir="ltr"/></label>

        </section>
      </template>

      <template v-if="tab==='messages'">
        <section class="cms-card"><div class="cms-card-heading"><h2>پیام‌های دریافتی فرم تماس</h2><span>{{messages.length}} درخواست</span></div>
          <div v-if="loadingMessages" class="cms-loading">در حال دریافت...</div>
          <div v-else-if="!messages.length" class="cms-empty">هنوز درخواستی ثبت نشده است.</div>
          <article v-for="m in messages" :key="m.id" class="cms-message">
            <div class="cms-message-head"><strong>{{m.name}}</strong><span>{{new Date(m.createdAt).toLocaleString('fa-IR')}}</span></div>
            <a :href="`mailto:${m.email}`">{{m.email}}</a><p>{{m.message}}</p>
            <div class="cms-message-actions"><select v-model="m.status" @change="updateMessage(m,m.status)"><option value="new">جدید</option><option value="read">خوانده‌شده</option><option value="done">انجام‌شده</option></select><button class="cms-remove" @click="deleteMessage(m)">حذف درخواست</button></div>
          </article>
        </section>
      </template>
    </section>
  </main>
</template>
