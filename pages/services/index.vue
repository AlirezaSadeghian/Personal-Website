<script setup lang="ts">
const {data, isFa, dir, tr} = usePortfolio();
const copy = computed(() => data.value.pages.services)
useHead(() => ({title: tr(copy.value.title), htmlAttrs: {lang: isFa.value ? 'fa' : 'en', dir: dir.value}}))
</script>
<template>
  <div class="site-shell" :dir="dir">
    <SiteHeader/>
    <main class="inner-page container">
      <div class="page-hero reveal"><span class="section-eyebrow">{{ tr(copy.eyebrow) }}</span>
        <h1>{{
            tr(copy.title)}}<span
              class="gradient-text">{{ tr(copy.titleAccent) }}</span></h1>
        <p>
          {{ tr(copy.description) }}</p>
      </div>
      <div class="service-detail-list">
        <article v-for="(s,i) in data.services" :id="s.slug" :key="s.slug" class="service-detail-card">
          <div class="service-detail-number">0{{ i + 1 }}</div>
          <div class="service-detail-content"><h2>{{ tr(s.title) }}</h2>
            <p>{{ tr(s.description) }}</p>
            <ul>
              <li v-for="f in s.features" :key="tr(f)">
                <AppIcon name="spark" size="16"/>
                {{ tr(f) }}
              </li>
            </ul>
          </div>
          <div class="service-detail-decoration">
            <img v-if="s.image" :src="s.image" :alt="tr(s.title)" class="w-full h-full object-cover rounded-xl"/>
            <AppIcon v-else name="arrow" size="35"/>
          </div>
        </article>
      </div>
      <div class="contact-banner service-cta"><span class="section-eyebrow">{{ tr(copy.ctaEyebrow) }}</span>
        <h2>{{ tr(copy.ctaTitle) }}</h2>
        <NuxtLink to="/contact" class="btn-primary">{{ tr(copy.ctaButton) }}
          <AppIcon name="arrow"/>
        </NuxtLink>
      </div>
    </main>
    <SiteFooter/>
  </div>
</template>
