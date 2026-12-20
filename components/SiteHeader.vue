<script setup lang="ts">
const { lang, theme, isFa, data, tr, toggleLang, toggleTheme } = usePortfolio()
const menuOpen = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => menuOpen.value = false)
const links = computed(() => [
  { to:'/', label:tr(data.value.settings.nav.home) },
  { to:'/projects', label:tr(data.value.settings.nav.projects) },
  { to:'/services', label:tr(data.value.settings.nav.services) },
  { to:'/about', label:tr(data.value.settings.nav.about) },
  { to:'/contact', label:tr(data.value.settings.nav.contact) }
])
</script>
<template>
  <header class="site-header-wrap">
    <div class="site-header container">
      <NuxtLink to="/" class="brand-mark" :aria-label="tr(data.settings.brandName)"><span class="brand-symbol">{{ String(tr(data.settings.brandName) || '•').slice(0,1) }}</span><span>{{ tr(data.settings.brandName) }}</span></NuxtLink>
      <nav class="desktop-nav"><NuxtLink v-for="item in links" :key="item.to" :to="item.to" :class="{active:route.path===item.to || (item.to!=='/' && route.path.startsWith(item.to))}">{{ item.label }}</NuxtLink></nav>
      <div class="header-actions">
        <button class="icon-btn" @click="toggleLang" :aria-label="isFa?'Switch to English':'تغییر زبان'"><AppIcon name="globe" size="17"/><span>{{ isFa?'EN':'فا' }}</span></button>
        <button class="icon-btn theme-toggle" @click="toggleTheme" :aria-label="isFa?'تغییر پوسته':'Toggle theme'"><AppIcon :name="theme==='dark'?'sun':'moon'" size="18"/></button>
        <NuxtLink to="/contact" class="header-cta">{{ tr(data.settings.headerCta) || (isFa?'شروع همکاری':'Let’s talk') }} <AppIcon name="arrow" size="15"/></NuxtLink>
        <button class="mobile-menu-btn" @click="menuOpen=!menuOpen" :aria-label="menuOpen?'بستن منو':'باز کردن منو'"><AppIcon :name="menuOpen?'close':'menu'" size="22"/></button>
      </div>
    </div>
    <Transition name="menu"><nav v-if="menuOpen" class="mobile-nav"><NuxtLink v-for="item in links" :key="item.to" :to="item.to">{{ item.label }}<AppIcon name="arrow" size="16"/></NuxtLink><div class="mobile-nav-note">{{ tr(data.profile.availability) }}</div></nav></Transition>
  </header>
</template>
