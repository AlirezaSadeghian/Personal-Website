<script setup lang="ts">
const { data, isFa, tr } = usePortfolio()
const year = new Date().getFullYear()
</script>
<template>
  <footer class="site-footer">
    <div class="footer-glow"></div>
    <div class="container footer-main">
      <div class="footer-brand"><NuxtLink to="/" class="brand-mark"><span class="brand-symbol">{{ String(tr(data.settings.brandName) || '•').slice(0,1) }}</span><span>{{ tr(data.settings.brandName) }}</span></NuxtLink><p>{{ tr(data.settings.footerText) }}</p><div class="footer-socials"><a v-for="s in data.socials" :key="s.url" :href="s.url" target="_blank" rel="noopener noreferrer">{{ tr(s.label) }} <AppIcon name="external" size="13"/></a></div></div>
      <div class="footer-links"><strong>{{ tr(data.settings.footerLinksTitle) || (isFa?'دسترسی سریع':'Explore') }}</strong><NuxtLink to="/projects">{{ tr(data.settings.nav.projects) }}</NuxtLink><NuxtLink to="/services">{{ tr(data.settings.nav.services) }}</NuxtLink><NuxtLink to="/about">{{ tr(data.settings.nav.about) }}</NuxtLink><NuxtLink to="/contact">{{ tr(data.settings.nav.contact) }}</NuxtLink></div>
      <div class="footer-contact"><strong>{{ tr(data.settings.footerContactTitle) || (isFa?'بیایید صحبت کنیم':'Have an idea?') }}</strong><p>{{ tr(data.settings.footerContactText) || (isFa?'برای شروع یک همکاری تازه پیام بده.':'Let’s discuss your next project.') }}</p><a :href="`mailto:${data.profile.email}`" class="footer-email">{{ tr(data.settings.footerEmailLabel) }} <AppIcon name="arrow" size="16"/></a></div>
    </div>
    <div class="container footer-bottom">
      <span>© {{ year }} {{ tr(data.settings.brandName) }} - {{ isFa?'تمام حقوق محفوظ است.':'All rights reserved.' }}</span>
      <span>
        {{ tr(data.settings.footerCredit) || (isFa?'طراحی و توسعه توسط':'Designed and developed by') }}
        <span class="transition-all duration-300 hover:opacity-75 text-[#1fa5c0]">
         <a target="_blank" :href="data.settings.footerCreditUrl || 'https://arfanweb.ir'">
         {{ isFa?'ARFANـه':'ARFAN' }}
         </a>! 😎❤️
        </span>
      </span>
    </div>

  </footer>
</template>
