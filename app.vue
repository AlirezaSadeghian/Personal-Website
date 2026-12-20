<script setup lang="ts">
const {theme,pending,data,tr,isFa}=usePortfolio()
const booting=ref(true)
onMounted(()=>{document.documentElement.dataset.theme=theme.value;window.setTimeout(()=>booting.value=false,850)})
watch(theme,value=>{if(import.meta.client)document.documentElement.dataset.theme=value})
useHead({
  titleTemplate:(title)=>title?`${title} | ${tr(data.value.settings.brandName)}`:tr(data.value.settings.siteTitle),
  meta:[{name:'theme-color',content:'#090b14'},{name:'description',content:tr(data.value.settings.siteDescription)}]
})
</script>
<template>
  <div class="app-root" :style="{ '--accent': data.settings.accent || '#a78bfa', '--accent2': data.settings.accent2 || '#22d3ee', '--gradient': `linear-gradient(115deg, ${data.settings.accent || '#a78bfa'} 0%, #6d8cff 48%, ${data.settings.accent2 || '#22d3ee'} 100%)` }">
    <NuxtLoadingIndicator color="linear-gradient(90deg,#a78bfa,#22d3ee)" :height="3"/>
    <NuxtPage/>
    <div v-if="pending" class="skeleton-overlay" aria-label="Loading content"><div class="skeleton-wrap"><div class="skeleton-nav"><i></i><i></i><i></i></div><div class="skeleton-hero"><i class="sk sk-tag"></i><i class="sk sk-title"></i><i class="sk sk-title short"></i><i class="sk sk-line"></i><i class="sk sk-line"></i><div class="sk-actions"><i class="sk sk-button"></i><i class="sk sk-button"></i></div></div><div class="skeleton-cards"><i v-for="n in 3" :key="n" class="sk sk-card"></i></div></div></div>
    <Transition name="boot"><div v-if="booting" class="boot-loader"><div class="boot-mark"><span>✳</span><i></i><b></b></div><div class="boot-word">{{tr(data.settings.brandName)}}</div><div class="boot-caption">{{tr(data.home.pretitle)}}</div><div class="boot-progress"><span></span></div></div></Transition>
  </div>
</template>
