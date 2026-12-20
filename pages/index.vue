<script setup lang="ts">
const {data, pending, isFa, dir, tr} = usePortfolio()
const featured = computed(() => data.value.projects.filter((p: any) => p.featured !== false).slice(0, 3))
const home = computed(() => data.value.home)
useHead(() => ({htmlAttrs: {lang: isFa.value ? 'fa' : 'en', dir: dir.value}, title: tr(data.value.settings.siteTitle)}))
</script>
<template>
  <div :dir="dir" class="site-shell">
    <SiteHeader/>
    <main>
      <section class="hero-section container">
        <div class="hero-orb orb-one"></div>
        <div class="hero-orb orb-two"></div>
        <div class="hero-copy reveal">
          <div class="eyebrow"><span class="status-pulse"></span>{{ tr(home.heroEyebrow) }}</div>
          <p class="hero-pretitle">{{ tr(home.pretitle) }}</p>
          <h1>{{ tr(home.headline) }}<br/><span class="gradient-text">{{ tr(home.headlineAccent) }}</span>
          </h1>
          <p class="hero-description">{{ tr(data.profile.intro) }}</p>
          <div class="hero-actions">
            <NuxtLink to="/projects" class="btn-primary">{{ tr(home.projectsButton) || (isFa ? 'دیدن پروژه‌ها' : 'Explore projects') }}
              <AppIcon name="arrow"/>
            </NuxtLink>
            <NuxtLink to="/contact" class="btn-ghost">{{ tr(home.contactButton) || (isFa ? 'شروع یک گفتگو' : 'Start a conversation') }}
              <AppIcon name="arrow"/>
            </NuxtLink>
          </div>
          <div class="hero-footnote"><span>✳ {{ tr(data.profile.location) }}</span><span class="tiny-line"></span><span>{{ tr(home.heroFootnote) }}</span></div>
        </div>
        <div class="hero-visual reveal">
          <div class="visual-grid"></div>
          <div class="visual-ring ring-a"></div>
          <div class="visual-ring ring-b"></div>
          <div class="w-[200px] sm:w-[300px] h-[200px] sm:h-[300px] rounded-[50%] overflow-hidden">
            <img :src="data.profile.avatar || 'assets/images/user-image.png'" class="h-full w-full object-cover" :alt="tr(data.profile.name)">
          </div>
          <div class="floating-label label-top"><span class="label-dot"></span> {{ tr(home.visualLabelTop) || (isFa ? "طراح و توسعه‌دهنده خلاق" : "CREATIVE DEVELOPER") }}</div>
          <div class="floating-label label-bottom">{{ tr(home.visualLabelBottom) || "DESIGN × CODE × IDEAS" }}</div>
          <div class="visual-index">{{ tr(home.visualIndex) || "01 — 05" }}</div>
        </div>
        <div class="hero-scroll"><span></span>{{ tr(home.scrollLabel) }}</div>
      </section>
      <section class="intro-strip">
        <div class="container intro-strip-inner"><span>{{ tr(home.introLabel) || (isFa ? 'از ایده تا اجرا' : 'FROM IDEA TO EXECUTION') }}</span>
          <div class="marquee">
            <div class="marquee-track">{{ Array(3).fill(tr(home.introStrip)).join('　') }}</div>
          </div>
        </div>
      </section>
      <section v-if="data.settings.showServices !== false" class="section-block container reveal">
        <div class="section-heading-row">
          <div><span class="section-eyebrow">01 / {{ tr(home.servicesEyebrow) || (isFa ? 'توانمندی‌ها' : 'WHAT I DO') }}</span>
            <h2>{{ tr(home.servicesTitle) || (isFa ? 'از فکر تا محصول،' : 'From concept to product,') }} <span
                class="gradient-text">{{ tr(home.servicesAccent) || (isFa ? 'کنارت هستم.' : 'I build with you.') }}</span></h2></div>
          <NuxtLink to="/services" class="text-link">{{ tr(home.servicesLink) || (isFa ? 'همه خدمات' : 'All services') }}
            <AppIcon name="arrow"/>
          </NuxtLink>
        </div>
        <div class="service-preview-grid">
          <article v-for="(service,i) in data.services.slice(0,3)" :key="service.slug"
                   class="service-preview glass-card">
            <div class="service-number">0{{ i + 1 }}</div>
            <div class="service-icon">
              <img v-if="service.image" :src="service.image" :alt="tr(service.title)" class="h-full w-full object-cover rounded-xl"/>
              <AppIcon v-else name="spark" size="23"/>
            </div>
            <h3>{{ tr(service.title) }}</h3>
            <p>{{ tr(service.description) }}</p>
            <NuxtLink :to="`/services#${service.slug}`" class="card-arrow">
              <AppIcon name="arrow"/>
            </NuxtLink>
          </article>
        </div>
      </section>
      <section v-if="data.settings.showProjects !== false" class="section-block container reveal">
        <div class="section-heading-row">
          <div><span class="section-eyebrow">02 / {{ tr(home.projectsEyebrow) || (isFa ? 'نمونه کارها' : 'SELECTED WORK') }}</span>
            <h2>{{ tr(home.projectsTitle) || (isFa ? 'چیزهایی که ساخته‌ام' : 'Things I have built') }}</h2></div>
          <NuxtLink to="/projects" class="text-link">{{ tr(home.projectsLink) || (isFa ? 'مشاهده همه پروژه‌ها' : 'View all projects') }}
            <AppIcon name="arrow"/>
          </NuxtLink>
        </div>
        <div class="featured-grid">
          <NuxtLink v-for="(project,i) in featured" :key="project.slug" :to="`/projects/${project.slug}`"
                    class="featured-card">
            <div class="featured-image"><img v-if="project.image" :src="project.image" :alt="tr(project.title)"
                                             loading="lazy"/>
              <div v-else class="project-art" :class="`art-${i+1}`">
                <span>0{{ i + 1 }}</span><b>{{ tr(project.title).slice(0, 1) }}</b><i></i></div>
              <span class="featured-open"><AppIcon name="arrow"/></span></div>
            <div class="featured-meta">
              <div><h3>{{ tr(project.title) }}</h3>
                <p>{{ tr(project.description) }}</p></div>
              <span class="project-type">{{ tr(project.category) || (isFa ? 'پروژه دیجیتال' : 'Digital') }}</span></div>
          </NuxtLink>
        </div>
      </section>
      <section class="stats-band reveal">
        <div class="container stats-grid">
          <div v-for="(stat,i) in data.settings.stats" :key="i"><strong>{{ stat.value }}</strong><small>{{ tr(stat.label) }}</small></div>
          <div class="stats-cta"><span>{{ tr(home.statsCta) || (isFa ? 'پروژه بعدی تو؟' : 'Your project next?') }}</span>
            <NuxtLink to="/contact">{{ tr(home.statsButton) || (isFa ? 'با من در میان بگذار' : 'Let’s talk') }}
              <AppIcon name="arrow"/>
            </NuxtLink>
          </div>
        </div>
      </section>
      <section v-if="data.settings.showTestimonials !== false && data.testimonials.length" class="section-block container reveal">
        <div class="section-heading-row"><div>
          <span class="section-eyebrow">{{ tr(home.testimonialsEyebrow) }}</span>
          <h2>{{ tr(home.testimonialsTitle) }}</h2>
        </div></div>
        <div class="testimonial-grid">
          <article v-for="(item,i) in data.testimonials" :key="i" class="glass-card testimonial-card">
            <img v-if="item.image" :src="item.image" :alt="tr(item.name)"/>
            <div><h3>{{ tr(item.name) }}</h3><small>{{ tr(item.role) }}</small></div>
            <p>{{ tr(item.quote) }}</p>
          </article>
        </div>
      </section>
      <section class="section-block container reveal">
        <div class="contact-banner">
          <div class="contact-banner-glow"></div>
          <span class="section-eyebrow">03 / {{ tr(home.contactEyebrow) || (isFa ? 'شروع همکاری' : 'LET’S CREATE') }}</span>
          <h2>{{ tr(home.contactTitle) || (isFa ? 'یک ایده خوب،' : 'A good idea') }}<br/><span
              class="gradient-text">{{ tr(home.contactAccent) || (isFa ? 'ارزش ساخته شدن دارد.' : 'deserves to be built.') }}</span></h2>
          <NuxtLink to="/contact" class="btn-primary">
            {{ tr(home.contactButton) || (isFa ? 'درباره پروژه‌ات صحبت کنیم' : 'Tell me about your project') }}
            <AppIcon name="arrow"/>
          </NuxtLink>
        </div>
      </section>
    </main>
    <SiteFooter/>
  </div>
</template>
