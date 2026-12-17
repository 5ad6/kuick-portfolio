import { exclusionMode, excluded, preference, resumeTracking } from './exclusion.js'
import { nextTick } from 'vue'

const token = import.meta.env.VITE_POSTHOG_TOKEN
const region = import.meta.env.VITE_POSTHOG_REGION
export const enabled = Boolean(import.meta.env.PROD && /^phc_[A-Za-z0-9_-]+$/.test(token)
  && ['us', 'eu'].includes(region)
  && ['www.keisekiguchi.com', 'keisekiguchi.com', 'kuick-portfolio.vercel.app'].includes(location.hostname))
export const mode = enabled ? exclusionMode(window) : null
export function blocked() {
  return mode === 'temporary' || excluded(window)
}
export function changePreference() {
  try {
    if (blocked()) resumeTracking(window)
    else localStorage.setItem(preference, '1')
    location.reload()
  } catch { /* Storage unavailable, leave analytics off. */ }
}

let client
let path
let visibleSince
let observer
const seen = new Set()

export function capture(event, fields = {}) {
  if (!client || !path || blocked()) return
  try {
    const options = document.hidden || event === 'email_clicked' || event === '$pageleave'
      ? { transport: 'sendBeacon', send_instantly: true } : undefined
    client.capture(event, { ...fields, page: path, $pathname: path, $current_url: location.origin + path }, options)
  } catch { /* Analytics must not interrupt playback or navigation. */ }
}

function finish() {
  if (visibleSince == null) return
  const seconds = Math.round((performance.now() - visibleSince) / 100) / 10
  visibleSince = null
  capture('page_visible', { seconds })
}
function resume() {
  if (!document.hidden && path) visibleSince ??= performance.now()
}

async function visit(route) {
  if (route.path === path) return
  finish()
  if (path) capture('$pageleave')
  observer?.disconnect()
  seen.clear()
  path = route.matched.length ? route.path : null
  if (!path) return
  capture('$pageview', { title: route.meta.title })
  resume()
  await nextTick()
  for (const el of document.querySelectorAll('#about, #work, #contact, #graphic')) observer?.observe(el)
}

export async function startAnalytics(router) {
  if (!enabled || blocked()) return
  const { default: posthog } = await import('posthog-js/dist/module.slim.no-external')
  const source = document.referrer ? new URL(document.referrer).hostname : ''
  posthog.init(token, {
    api_host: 'https://' + region + '.i.posthog.com',
    persistence: 'sessionStorage', person_profiles: 'never', ip: false, respect_dnt: true,
    request_batching: false, capture_pageview: false, capture_pageleave: true, autocapture: false,
    capture_performance: false, disable_session_recording: true, enable_heatmaps: false,
    disable_surveys: true, advanced_disable_flags: true, disable_external_dependency_loading: true,
    save_referrer: false, save_campaign_params: false,
    before_send(data) {
      if (!data || blocked() || !path) return null
      if (data.event === '$pageleave') {
        data.properties.page = path
        data.properties.$current_url = location.origin + path
      }
      if (!data.properties?.page) return null
      const props = data.properties
      for (const key of Object.keys(props)) {
        if (/referrer|initial_|utm_|search|query|url|href|\$set/i.test(key) && key !== '$current_url') delete props[key]
      }
      props.$referring_domain = source || '$direct'
      return data
    },
  })
  client = posthog
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting || !target.isConnected || seen.has(target.id) || document.hidden) continue
        seen.add(target.id)
        capture('section_seen', { section: target.id })
      }
    }, { rootMargin: '0px 0px -80px 0px' })
  }
  document.addEventListener('visibilitychange', () => document.hidden ? finish() : resume())
  window.addEventListener('pagehide', finish)
  window.addEventListener('pageshow', resume)
  await router.isReady()
  router.afterEach((to, from, failure) => { if (!failure) visit(to) })
  await visit(router.currentRoute.value)
}
