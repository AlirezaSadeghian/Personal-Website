<script setup lang="ts">
defineProps<{ name?: string; size?: number }>()
</script>
<template>
  <svg :width="size || 20" :height="size || 20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <template v-if="name==='arrow' || name==='external'"><path d="M7 17 17 7M7 7h10v10"/></template>
    <template v-else-if="name==='menu'"><path d="M4 7h16M4 12h16M4 17h16"/></template>
    <template v-else-if="name==='close'"><path d="m6 6 12 12M18 6 6 18"/></template>
    <template v-else-if="name==='sun'"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></template>
    <template v-else-if="name==='moon'"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5 8.5 8.5 0 1 0 20.5 14.5Z"/></template>
    <template v-else-if="name==='globe'"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></template>
    <template v-else-if="name==='mail'"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></template>
    <template v-else-if="name==='spark'"><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z"/></template>
    <template v-else><circle cx="12" cy="12" r="8"/></template>
  </svg>
</template>
