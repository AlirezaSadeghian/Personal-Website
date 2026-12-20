<script setup lang="ts">
const {data, isFa, dir, tr} = usePortfolio();
const copy = computed(() => data.value.pages.about)
useHead(() => ({
  title: tr(data.value.about.title),
  htmlAttrs: {lang: isFa.value ? 'fa' : 'en', dir: dir.value}
}))
</script>
<template>
  <div class="site-shell" :dir="dir">
    <SiteHeader/>
    <main class="inner-page container">
      <div class="page-hero reveal">
        <span class="section-eyebrow">{{ tr(copy.eyebrow) }}</span>
        <h1>{{ tr(copy.greeting) }}<span class="gradient-text">{{ tr(data.profile.name) }}</span></h1>
        <p>{{ tr(data.about.title) }}</p>
      </div>
      <section class="about-story">
        <div class="about-stamp">{{ String(tr(data.profile.name) || '•').slice(0,1) }}</div>
        <div><span class="section-eyebrow">{{ tr(copy.storyEyebrow) }}</span>
          <h2>{{ tr(copy.storyTitle) }}</h2>
          <p>{{ tr(data.about.body) }}</p></div>
      </section>
      <section v-if="data.about.highlights?.length" class="about-highlights">
        <article v-for="(item,i) in data.about.highlights" :key="i" class="glass-card">
          <span>{{ item.value }}</span><h3>{{ tr(item.title) }}</h3>
        </article>
      </section>
      <section v-if="data.settings.showSkills !== false" class="section-block">
        <div class="section-heading-row">
          <div><span class="section-eyebrow">{{ tr(copy.skillsEyebrow) }}</span>
            <h2>{{ tr(copy.skillsTitle) }}</h2></div>
        </div>
        <div class="skill-cards">
          <div v-for="s in data.skills" :key="s.name" class="skill-card">
            <div class="skill-card-head"><strong>{{ tr(s.name) }}</strong><span>{{ s.level }}%</span></div>
            <div class="skill-meter"><span :style="{width:`${s.level}%`}"></span></div>
            <small>{{ tr(s.category) }}</small></div>
        </div>
      </section>
      <section v-if="data.settings.showExperience !== false && data.experience.length" class="section-block"><span class="section-eyebrow">{{ tr(copy.experienceEyebrow) }}</span>
        <h2 class="section-heading">{{ tr(copy.experienceTitle) }}</h2>
        <div class="experience-list">
          <article v-for="e in data.experience" :key="tr(e.role)+tr(e.company)"><span>{{ tr(e.period) }}</span>
            <div><h3>{{ tr(e.role) }}</h3><b>{{ tr(e.company) }}</b>
              <p>{{ tr(e.description) }}</p></div>
          </article>
        </div>
      </section>
      <section v-if="data.settings.showEducation !== false && data.education?.length" class="section-block">
        <span class="section-eyebrow">{{ tr(copy.educationEyebrow) }}</span>
        <h2 class="section-heading">{{ tr(copy.educationTitle) }}</h2>
        <div class="experience-list">
          <article v-for="e in data.education" :key="tr(e.degree)+tr(e.school)">
            <span>{{ tr(e.period) }}</span>
            <div><h3>{{ tr(e.degree) }}</h3><b>{{ tr(e.school) }}</b><p>{{ tr(e.description) }}</p></div>
          </article>
        </div>
      </section>
    </main>
    <SiteFooter/>
  </div>
</template>
