<script setup lang="ts">
const {data, isFa, dir, tr} = usePortfolio()
const copy = computed(() => data.value.pages.projects)
const selected = ref('all')
const categories = computed(() => ['all', ...new Set(data.value.projects.map((p: any) => tr(p.category)).filter(Boolean))])
const filtered = computed(() => selected.value === 'all' ? data.value.projects : data.value.projects.filter((p: any) => tr(p.category) === selected.value))
useHead(() => ({
  title: tr(copy.value.title),
  htmlAttrs: {lang: isFa.value ? 'fa' : 'en', dir: dir.value}
}))
</script>
<template>
  <div class="site-shell" :dir="dir">
    <SiteHeader/>
    <main class="inner-page container">
      <div class="page-hero reveal"><span class="section-eyebrow">{{ tr(copy.eyebrow) }}</span>
        <h1>{{ tr(copy.title) }}<span
            class="gradient-text">{{ tr(copy.titleAccent) }}</span></h1>
        <p>
          {{ tr(copy.description) }}</p>
        <div class="page-orbit"></div>
      </div>
      <div class="filter-row">
        <button v-for="cat in categories" :key="cat" :class="{selected:selected===cat}" @click="selected=cat">
          {{ cat === 'all' ? tr(copy.all) : cat }}
        </button>
      </div>
      <div class="projects-list-grid">
        <NuxtLink v-for="(p,i) in filtered" :key="p.slug" :to="`/projects/${p.slug}`" class="portfolio-tile">
          <div class="tile-image"><img v-if="p.image" :src="p.image" :alt="tr(p.title)" loading="lazy"/>
            <div v-else class="project-art" :class="`art-${i%3+1}`">
              <span>0{{ i + 1 }}</span><b>{{ tr(p.title).slice(0, 1) }}</b><i></i></div>
            <span class="featured-open"><AppIcon name="arrow"/></span></div>
          <div class="tile-copy">
            <div><span class="tile-category">{{ tr(p.category) || (isFa ? 'پروژه دیجیتال' : 'Digital project') }}</span>
              <h2>{{ tr(p.title) }}</h2>
              <p>{{ tr(p.description) }}</p></div>
            <div class="tags-line"><span v-for="tag in p.tags" :key="tag">{{ tr(tag) }}</span></div>
          </div>
        </NuxtLink>
      </div>
      <div v-if="!filtered.length" class="empty-state">
        {{ tr(copy.empty) }}
      </div>
    </main>
    <SiteFooter/>
  </div>
</template>
