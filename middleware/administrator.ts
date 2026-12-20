export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) {
    const headers = useRequestHeaders(['cookie'])
    try {
      const auth = await $fetch<{ authenticated: boolean }>('/api/auth/me', { headers })
      if (!auth.authenticated) return navigateTo('/administrator/login')
    } catch { return navigateTo('/administrator/login') }
  }
  if (import.meta.client) {
    try {
      const auth = await $fetch<{ authenticated: boolean }>('/api/auth/me')
      if (!auth.authenticated) return navigateTo('/administrator/login')
    } catch { return navigateTo('/administrator/login') }
  }
})
