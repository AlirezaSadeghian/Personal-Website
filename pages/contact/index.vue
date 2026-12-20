<script setup lang="ts">
const {data,isFa,dir,tr}=usePortfolio()
const name=ref(''), email=ref(''), message=ref(''), sent=ref(false), sending=ref(false), error=ref('')
const copy=computed(()=>data.value.pages.contact)
const submit=async()=>{
  sending.value=true; error.value=''; sent.value=false
  try { await $fetch('/api/contact',{method:'POST',body:{name:name.value,email:email.value,message:message.value}}); sent.value=true; name.value='';email.value='';message.value='' }
  catch(e:any){error.value=e?.data?.statusMessage || (isFa.value?'ارسال پیام انجام نشد. دوباره تلاش کنید.':'Could not send your message. Please try again.')}
  finally{sending.value=false}
}
useHead(()=>({title:tr(data.value.settings.siteTitle),htmlAttrs:{lang:isFa.value?'fa':'en',dir:dir.value}}))
</script>
<template>
  <div class="site-shell" :dir="dir"><SiteHeader/><main class="inner-page container">
    <div class="page-hero reveal"><span class="section-eyebrow">{{tr(copy.eyebrow)}}</span>
      <h1>{{tr(copy.title)}}<span class="gradient-text">{{tr(copy.titleAccent)}}</span></h1><p>{{tr(copy.description)}}</p>
    </div>
    <div class="contact-layout">
      <form class="contact-form glass-card" @submit.prevent="submit">
        <label>{{tr(copy.name)}}<input v-model="name" required minlength="2" :placeholder="tr(copy.namePlaceholder)"/></label>
        <label>{{tr(copy.email)}}<input v-model="email" type="email" required placeholder="you@example.com"/></label>
        <label>{{tr(copy.message)}}<textarea v-model="message" required minlength="10" rows="6" :placeholder="tr(copy.messagePlaceholder)"/></label>
        <button class="btn-primary" type="submit" :disabled="sending">{{sending?(isFa?'در حال ارسال...':'Sending...'):tr(copy.submit)}}<AppIcon name="arrow"/></button>
        <small v-if="sent">{{tr(copy.success)}}</small><small v-if="error" class="login-error">{{error}}</small>
      </form>
      <aside class="contact-aside"><div><span class="section-eyebrow">{{tr(copy.directEyebrow)}}</span><h2>{{tr(copy.direct)}}</h2>
        <a class="contact-email" :href="`mailto:${data.profile.email}`">{{tr(copy.email)}}<AppIcon name="arrow"/></a></div>
        <div class="contact-social-list"><a v-for="s in data.socials" :key="s.url" :href="s.url" target="_blank" rel="noopener noreferrer">{{tr(s.label)}}<AppIcon name="external" size="15"/></a></div>
        <div class="availability-card"><span class="status-pulse"></span>{{tr(data.profile.availability)}}</div>
      </aside>
    </div>
  </main><SiteFooter/></div>
</template>
