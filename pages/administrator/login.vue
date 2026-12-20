<script setup lang="ts">
const email = ref('');
const password = ref('');
const error = ref('');
const loading = ref(false)
const login = async () => {
  error.value = '';
  loading.value = true;
  try {
    await $fetch('/api/auth/login', {method: 'POST', body: {email: email.value, password: password.value}});
    await navigateTo('/administrator')
  } catch (e: any) {
    error.value = e?.data?.statusMessage || 'ورود ناموفق بود.'
  } finally {
    loading.value = false
  }
}
useHead({title: 'ورود مدیر'})
</script>
<template>
  <main class="admin-login-v2" dir="rtl">
    <div class="login-glow"></div>
    <form class="login-panel" @submit.prevent="login">
      <NuxtLink to="/" class="brand-mark"><span class="brand-symbol">✳</span><span>مدیریت سایت</span></NuxtLink>
      <span class="section-eyebrow">PRIVATE WORKSPACE</span>
      <h1>ورود به مدیریت</h1>
      <p>این بخش فقط برای مدیر وب‌سایت در دسترس است.</p><label>ایمیل مدیر<input v-model="email" type="email" required
                                                                                autocomplete="username"
                                                                                placeholder="admin@example.com"/></label><label>رمز
      عبور<input v-model="password" type="password" required autocomplete="current-password" placeholder="••••••••••"/></label>
      <p v-if="error" class="login-error">{{ error }}</p>
      <button class="btn-primary login-submit" :disabled="loading">{{ loading ? 'در حال بررسی...' : 'ورود امن به پنل' }}
        <AppIcon name="arrow"/>
      </button>
      <NuxtLink to="/" class="login-back">بازگشت به وب‌سایت</NuxtLink>
    </form>
  </main>
</template>
