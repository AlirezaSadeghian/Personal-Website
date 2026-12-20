<script setup lang="ts">
const {data, pending, isFa, dir, tr} = usePortfolio()
useHead(() => ({htmlAttrs: {lang: isFa.value ? 'fa' : 'en', dir: dir.value}, title: tr(data.value.settings.siteTitle)}))

const props = defineProps<{
  error: {
    statusCode?: number
    statusMessage?: string
    message?: string
  }
}>()

const errorCode = computed(() => props.error?.statusCode || 500)


const errorInfo = computed(() => {
  const errors: Record<number, { title: string; description: string }> = {
    400: {
      title: isFa.value ? 'درخواست نامعتبر است!' : 'Invalid request!',
      description: isFa.value
          ? 'درخواستی که ارسال کردی قابل پردازش نیست.'
          : 'The request you submitted could not be processed.'
    },
    401: {
      title: isFa.value ? 'نیاز به احراز هویت!' : 'Authentication required!',
      description: isFa.value
          ? 'برای دسترسی به این بخش باید وارد حساب کاربری خودت بشی.'
          : 'You need to sign in to access this section.'
    },
    403: {
      title: isFa.value ? 'دسترسی محدود شده!' : 'Access denied!',
      description: isFa.value
          ? 'متأسفانه اجازه دسترسی به این صفحه رو نداری.'
          : 'Unfortunately, you do not have permission to access this page.'
    },
    404: {
      title: isFa.value ? 'اینجا خبری نیست!' : 'Nothing here!',
      description: isFa.value
          ? 'صفحه‌ای که دنبالش می‌گردی پیدا نشد یا ممکنه حذف شده باشه.'
          : 'The page you are looking for could not be found or may have been deleted.'
    },
    408: {
      title: isFa.value ? 'زمان درخواست تموم شد!' : 'Request timed out!',
      description: isFa.value
          ? 'ارتباط با سرور بیش از حد طول کشید. دوباره تلاش کن.'
          : 'The connection to the server took too long. Please try again.'
    },
    429: {
      title: isFa.value ? 'کمی آروم‌تر!' : 'Too many requests!',
      description: isFa.value
          ? 'تعداد درخواست‌ها بیش از حد مجاز بوده. کمی بعد دوباره امتحان کن.'
          : 'Too many requests have been made. Please try again later.'
    },
    500: {
      title: isFa.value ? 'یه مشکلی پیش اومده!' : 'Something went wrong!',
      description: isFa.value
          ? 'سرور با یک خطای غیرمنتظره مواجه شده. به‌زودی دوباره تلاش کن.'
          : 'The server encountered an unexpected error. Please try again later.'
    },
    502: {
      title: isFa.value ? 'ارتباط برقرار نشد!' : 'Bad gateway!',
      description: isFa.value
          ? 'پاسخ معتبری از سرور دریافت نکردیم.'
          : 'We received an invalid response from the server.'
    },
    503: {
      title: isFa.value ? 'سرویس موقتاً در دسترس نیست!' : 'Service unavailable!',
      description: isFa.value
          ? 'سرور در حال حاضر آماده پاسخ‌گویی نیست. کمی بعد برگرد.'
          : 'The server is temporarily unable to handle your request. Please try again later.'
    }
  }

  return errors[errorCode.value] || {
    title: isFa.value ? 'اوه! یه خطایی رخ داده' : 'Oops! Something went wrong',
    description: isFa.value
        ? 'در حال حاضر امکان انجام درخواستت وجود نداره.'
        : 'Your request cannot be completed right now.'
  }
})


const goHome = () => {
  clearError({ redirect: '/' })
}

const retry = () => {
  if (import.meta.client) {
    window.location.reload()
  }
}

</script>

<template>
    <main :dir="dir" class="error-page">
      <div class="grid-pattern"></div>
      <SiteHeader/>
      <section class="error-content">
        <div class="error-visual">
          <div class="visual-ring ring-one"></div>
          <div class="visual-ring ring-two"></div>
          <div class="visual-ring ring-three"></div>

          <div class="visual-center">
            <svg
                viewBox="0 0 120 120"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
              <path
                  d="M60 13L108 99H12L60 13Z"
                  stroke="currentColor"
                  stroke-width="2.5"
                  stroke-linejoin="round"
              />
              <path
                  d="M60 43V68"
                  stroke="currentColor"
                  stroke-width="5"
                  stroke-linecap="round"
              />
              <circle cx="60" cy="83" r="3" fill="currentColor" />
            </svg>
          </div>

          <span class="floating-code">{{ errorCode }}</span>
          <span class="visual-caption">OOPS! SOMETHING WENT WRONG</span>
        </div>

        <div class="error-details">
          <div class="error-tag">
            <span class="tag-line"></span>
            ERROR CODE {{ errorCode }}
          </div>

          <h1>{{ errorInfo.title }}</h1>

          <p class="error-description">
            {{ errorInfo.description }}
          </p>

          <div class="error-actions">
            <button class="home-button" @click="goHome">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                    d="M3 10.5L12 3L21 10.5V20H14.5V14H9.5V20H3V10.5Z"
                    stroke="currentColor"
                    stroke-width="1.7"
                    stroke-linejoin="round"
                />
              </svg>
              {{tr(isFa?'بازگشت به صفحه اصلی':'Return to the home page')}}
            </button>

            <button class="retry-button" @click="retry">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                    d="M20 7V12H15M4 17V12H9M5.5 9A7 7 0 0 1 18 6L20 12M4 12L6 18A7 7 0 0 0 18.5 15"
                    stroke="currentColor"
                    stroke-width="1.7"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
              </svg>
              {{tr(isFa? 'تلاش مجدد':'try again')}}
            </button>
          </div>

          <div class="error-footer">
            <span>WE ARE HERE TO HELP</span>
            <span class="footer-divider"></span>
            <NuxtLink to="/">ARFAN WEB</NuxtLink>
          </div>
        </div>
      </section>
      <SiteFooter/>
    </main>
</template>

<style>
.site-footer {
  margin-top: 0 !important;
}

.error-page {
  --error-bg: #08090d;
  --error-surface: #101116;
  --error-orange: #22d3ee;
  --error-text: #f5f5f5;
  --error-muted: #85858e;

  position: relative;
  background: var(--bg);
  color: var(--text);
}


.error-page * {
  box-sizing: border-box;
}

.grid-pattern {
  position: absolute;
  inset: 0;
  z-index: -2;
  pointer-events: none;
  opacity: .16;
  background-image:
      linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px);
  background-size: 55px 55px;
  mask-image: linear-gradient(to bottom, black, transparent 85%);
}

.ambient {
  position: absolute;
  z-index: -1;
  pointer-events: none;
  border-radius: 50%;
  filter: blur(110px);
  opacity: .12;
}

.ambient-one {
  width: 400px;
  height: 400px;
  background: var(--error-orange);
  top: 10%;
  right: -200px;
}

.ambient-two {
  width: 350px;
  height: 350px;
  background: #6635ff;
  bottom: -180px;
  left: -150px;
  opacity: .08;
}

.error-header,
.page-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  color: white;
  text-decoration: none;
  font-size: 19px;
  font-weight: 900;
  letter-spacing: 2px;
}

.brand-symbol {
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  color: var(--error-orange);
  border-radius: 10px;
  font-size: 21px;
  letter-spacing: 0;
  box-shadow: 0 0 22px rgba(109, 140, 255, 0.28);
}

.brand-dot {
  color: var(--error-orange);
}

.header-label,
.visual-caption,
.error-tag,
.error-footer,
.page-footer {
  font-size: 10px;
  letter-spacing: 2px;
  color: var(--error-muted);
  font-weight: 700;
}

.header-label,
.footer-status {
  display: flex;
  align-items: center;
  gap: 9px;
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--error-orange);
  box-shadow: 0 0 12px var(--error-orange);
}

.error-content {
  width: 100%;
  max-width: 1050px;
  margin: 55px auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 80px;
}

.error-visual {
  position: relative;
  aspect-ratio: 1;
  max-width: 440px;
  width: 100%;
  margin: auto;
  display: grid;
  place-items: center;
}

.visual-ring {
  position: absolute;
  border: 1px solid rgba(109, 140, 255, 0.27);
  border-radius: 50%;
  animation: ring-pulse 4s ease-in-out infinite;
}

.ring-one {
  inset: 8%;
}

.ring-two {
  inset: 19%;
  border-style: dashed;
  animation-direction: reverse;
  animation-duration: 22s;
}

.ring-three {
  inset: 30%;
  border-color: rgba(255,255,255,.1);
}

.visual-center {
  width: 130px;
  height: 130px;
  display: grid;
  place-items: center;
  color: var(--error-orange);
  background: rgba(109, 140, 255, 0.29);
  border: 1px solid rgba(109, 140, 255, 0.47);
  border-radius: 35px;
  transform: rotate(-8deg);
  box-shadow: 0 0 80px rgba(109, 140, 255, 0.31);
}

.visual-center svg {
  width: 75px;
  height: 75px;
  transform: rotate(8deg);
}

.floating-code {
  position: absolute;
  top: 40px;
  left: 0;
  color: var(--error-orange);
  font-size: 40px;
  font-weight: 900;
  letter-spacing: 3px;
}

.visual-caption {
  position: absolute;
  bottom: 50px;
  font-size: 16px;
  letter-spacing: 3px;
}

.error-details {
  max-width: 470px;
}

.error-tag {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  color: var(--error-orange);
  margin-bottom: 24px;
}

.tag-line {
  width: 28px;
  height: 1px;
  background: var(--error-orange);
}

.error-details h1 {
  margin: 0 0 20px;
  font-size: clamp(30px, 4vw, 48px);
  line-height: 1.5;
  font-weight: 900;
  letter-spacing: -1.5px;
}

.error-description {
  color: var(--error-muted);
  font-size: 15px;
  line-height: 2.2;
  margin: 0;
  max-width: 420px;
}

.error-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 35px;
}

.error-actions button {
  min-height: 52px;
  padding: 0 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border-radius: 12px;
  font-family: inherit;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: .25s ease;
}

.error-actions svg {
  width: 19px;
  height: 19px;
}

.home-button {
  background: var(--error-orange);
  color: #130c08;
  border: 1px solid var(--error-orange);
}

.home-button:hover {
  background: #15161c;
  transform: translateY(-3px);
  color: var(--error-orange);
}

.retry-button {
  color: white;
  background: #15161c;
  border: 1px solid #2a2b33;
}

.retry-button:hover {
  border-color: var(--error-orange);
  color: var(--error-orange);
  transform: translateY(-3px);
}

.error-footer {
  display: flex;
  align-items: center;
  gap: 13px;
  margin-top: 45px;
  font-size: 14px;
}

.footer-divider {
  height: 13px;
  width: 1px;
  background: #36363d;
}

.error-footer a {
  color: var(--error-orange);
  text-decoration: none;
}

.page-footer {
  border-top: 1px solid rgba(255,255,255,.07);
  padding-top: 23px;
  font-size: 9px;
  letter-spacing: 1.5px;
}

@keyframes ring-pulse {
  0%, 100% {
    transform: scale(1);
    opacity: .7;
  }
  50% {
    transform: scale(1.035);
    opacity: 1;
  }
}

@media (max-width: 760px) {
  .error-page {
    padding: 24px 6%;
  }

  .error-content {
    grid-template-columns: 1fr;
    gap: 30px;
    margin: 35px auto;
    text-align: center;
  }

  .error-visual {
    max-width: 280px;
  }

  .visual-center {
    width: 95px;
    height: 95px;
    border-radius: 25px;
  }

  .visual-center svg {
    width: 58px;
    height: 58px;
  }

  .error-details {
    margin: auto;
  }

  .error-tag {
    justify-content: center;
  }

  .error-description {
    margin: auto;
    font-size: 14px;
  }

  .error-actions {
    justify-content: center;
  }

  .error-footer {
    justify-content: center;
    margin-top: 30px;
  }

  .page-footer {
    font-size: 8px;
    letter-spacing: .5px;
  }
}

@media (max-width: 400px) {
  .header-label {
    font-size: 8px;
  }

  .error-actions {
    flex-direction: column;
  }

  .error-actions button {
    width: 100%;
  }

  .page-footer {
    flex-direction: column;
    text-align: center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .visual-ring {
    animation: none;
  }

  .error-actions button {
    transition: none;
  }
}
</style>
