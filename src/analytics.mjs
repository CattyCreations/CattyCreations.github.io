const consentStorageKey = 'catty-cookie-consent'
const gtmContainerId = import.meta.env.VITE_GTM_CONTAINER_ID?.trim()
const gaMeasurementId = import.meta.env.VITE_GA4_MEASUREMENT_ID?.trim()
const metaPixelId = import.meta.env.VITE_META_PIXEL_ID?.trim() || '1199171955912427'

let initialized = false
let consentGranted = false

export function getCookieConsent() {
  if (typeof window === 'undefined') return null
  const value = window.localStorage.getItem(consentStorageKey)
  return value === 'accepted' || value === 'rejected' ? value : null
}

export function setCookieConsent(consent) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(consentStorageKey, consent)
  updateConsent(consent === 'accepted')
}

function loadScript(src, id) {
  if (document.getElementById(id)) return
  const script = document.createElement('script')
  script.id = id
  script.async = true
  script.src = src
  document.head.appendChild(script)
}

function initializeGoogleAnalytics() {
  if (!/^G-[A-Z0-9]+$/i.test(gaMeasurementId || '')) return
  window.gtag('config', gaMeasurementId, { anonymize_ip: true })
  loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaMeasurementId)}`, 'ga4-script')
}

function initializeGoogleTagManager() {
  if (!/^GTM-[A-Z0-9]+$/i.test(gtmContainerId || '')) return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({
    'gtm.start': Date.now(),
    event: 'gtm.js',
  })
  loadScript(`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmContainerId)}`, 'gtm-script')
}

function initializeGoogleConsent() {
  window.dataLayer = window.dataLayer || []
  window.gtag = window.gtag || function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  })
}

function initializeMetaPixel() {
  if (!/^\d+$/.test(metaPixelId || '')) return
  window.fbq = window.fbq || function fbq() {
    window.fbq.callMethod
      ? window.fbq.callMethod.apply(window.fbq, arguments)
      : window.fbq.queue.push(arguments)
  }
  window.fbq.queue = window.fbq.queue || []
  window.fbq.loaded = true
  window.fbq.version = '2.0'
  window.fbq('init', metaPixelId)
  loadScript('https://connect.facebook.net/en_US/fbevents.js', 'meta-pixel-script')
}

function updateConsent(granted) {
  consentGranted = granted
  if (!window.dataLayer) initializeGoogleConsent()
  if (!granted) {
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
      })
    }
    return
  }
  if (!initialized) {
    initialized = true
    initializeGoogleTagManager()
    if (!/^GTM-[A-Z0-9]+$/i.test(gtmContainerId || '')) {
      initializeGoogleAnalytics()
    }
    initializeMetaPixel()
  }
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      analytics_storage: 'granted',
      ad_storage: 'granted',
      ad_user_data: 'granted',
      ad_personalization: 'granted',
    })
  }
}

export function initializeTracking() {
  updateConsent(getCookieConsent() === 'accepted')
}

export function trackEvent(name, parameters = {}) {
  if (!consentGranted) return
  if (typeof window.gtag === 'function') {
    if (name !== 'PageView') window.gtag('event', name, parameters)
  }
  if (typeof window.fbq === 'function') {
    const metaEventNames = new Set([
      'PageView',
      'ViewContent',
      'AddToCart',
      'InitiateCheckout',
      'Purchase',
    ])
    if (metaEventNames.has(name)) {
      window.fbq('track', name, parameters)
    }
  }
}
