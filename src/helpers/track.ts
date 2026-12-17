import '../types/analytics'

/** Fires the same click event to gtag and Segment, if they are loaded. */
export function trackClick(
  gtagEvent: string,
  category: string,
  label: string,
  segmentEvent: string,
  props: Record<string, unknown> = {}
) {
  if (typeof window === 'undefined') return
  window.gtag?.('event', gtagEvent, { event_category: category, event_label: label, value: 1 })
  window.analytics?.track(segmentEvent, props)
}

/**
 * Smooth-scrolls to a home-page section. Off the home page, navigates to
 * "/#id" so the browser lands on it after load.
 */
export function goToSection(id: string) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    history.replaceState(null, '', `#${id}`)
  } else {
    window.location.href = `/#${id}`
  }
}
