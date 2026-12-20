export default defineNuxtPlugin(() => {
  let observer: IntersectionObserver | undefined
  const observe = () => {
    if (!observer) observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer?.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' })
    document.querySelectorAll('.reveal:not(.is-visible)').forEach(el => observer?.observe(el))
  }
  onNuxtReady(() => {
    observe()
    const mutation = new MutationObserver(observe)
    mutation.observe(document.body, { childList: true, subtree: true })
  })
})
