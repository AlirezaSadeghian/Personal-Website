<script setup lang="ts">
const route = useRoute();
const {data, isFa, dir, tr} = usePortfolio()
const project = computed(() => data.value.projects.find((p: any) => p.slug === route.params.slug))
const copy = computed(() => data.value.pages.projects)
if (!project.value) throw createError({statusCode: 404, statusMessage: 'Project not found'})
useHead(() => ({
  title: tr(project.value?.title) || 'Project',
  htmlAttrs: {lang: isFa.value ? 'fa' : 'en', dir: dir.value}
}))
</script>
<template>
  <div class="site-shell" :dir="dir">
    <SiteHeader/>
    <main v-if="project" class="inner-page container detail-page">
      <NuxtLink to="/projects" class="back-link">
        <AppIcon name="arrow"/>
        {{ tr(copy.back) }}
      </NuxtLink>
      <div class="detail-heading"><span class="section-eyebrow">{{ tr(copy.detailEyebrow) }} / {{ tr(project.category) }}</span>
        <h1>{{ tr(project.title) }}</h1>
        <p>{{ tr(project.description) }}</p>
        <div class="tags-line"><span v-for="tag in project.tags" :key="tag">{{ tr(tag) }}</span></div>
      </div>
      <div class="detail-cover"><img v-if="project.image" :src="project.image" :alt="tr(project.title)"/>
        <div v-else class="project-art art-2">
          <span>{{ tr(project.title) }}</span><b>{{ tr(project.title).slice(0, 1) }}</b><i></i></div>
      </div>
      <div class="detail-body">
        <div><span class="section-eyebrow">{{ tr(copy.about) }}</span>
          <h2>{{ tr(project.detailsTitle || project.title) }}</h2></div>
        <div><p>{{ tr(project.details || project.description) }}</p><a v-if="project.url" :href="project.url"
                                                                       target="_blank" rel="noopener noreferrer"
                                                                       class="btn-primary">{{ tr(copy.live) }}
          <AppIcon name="external"/>
        </a></div>
      </div>
      <div class="next-project"><span>{{ tr(copy.more) }}</span>
        <NuxtLink to="/projects">{{ tr(copy.all) }}
          <AppIcon name="arrow"/>
        </NuxtLink>
      </div>
    </main>
    <SiteFooter/>
  </div>
</template>
