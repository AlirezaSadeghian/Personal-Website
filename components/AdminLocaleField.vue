<script setup lang="ts">
const props = defineProps<{ label: string; modelValue: any; multiline?: boolean }>()
const emit = defineEmits<{ 'update:modelValue': [value: {fa:string;en:string}] }>()
const local = computed(() => ({
  fa: props.modelValue?.fa ?? '',
  en: props.modelValue?.en ?? ''
}))
function update(key: 'fa'|'en', value: string) {
  emit('update:modelValue', { ...local.value, [key]: value })
}
</script>
<template>
  <div class="cms-field cms-locale-field">
    <strong>{{ label }}</strong>
    <div class="cms-locale-grid">
      <label>فارسی
        <textarea v-if="multiline" :value="local.fa" rows="3" @input="update('fa', ($event.target as HTMLTextAreaElement).value)"></textarea>
        <input v-else :value="local.fa" @input="update('fa', ($event.target as HTMLInputElement).value)"/>
      </label>
      <label>English
        <textarea v-if="multiline" :value="local.en" rows="3" dir="ltr" @input="update('en', ($event.target as HTMLTextAreaElement).value)"></textarea>
        <input v-else :value="local.en" dir="ltr" @input="update('en', ($event.target as HTMLInputElement).value)"/>
      </label>
    </div>
  </div>
</template>
