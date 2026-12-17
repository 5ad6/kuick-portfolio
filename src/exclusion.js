export const preference = 'kuick-analytics-disabled'
const previewKey = 'kuick-preview-only'

export function exclusionMode(browser) {
  const url = new URL(browser.location.href)
  const mode = url.searchParams.get('kuick-view')
  if (!['exclude', 'preview'].includes(mode)) return null

  // Remove the one-time switch before Vue Router reads it or a URL gets shared.
  url.searchParams.delete('kuick-view')
  try { browser.history.replaceState(browser.history.state, '', url.href) } catch { /* still opt out */ }
  try {
    const [storage, key] = mode === 'exclude'
      ? [browser.localStorage, preference] : [browser.sessionStorage, previewKey]
    storage.setItem(key, '1')
    return storage.getItem(key) === '1' ? mode : 'temporary'
  } catch { return 'temporary' }
}

export function excluded(browser) {
  try {
    return Boolean(browser.navigator.globalPrivacyControl || browser.navigator.doNotTrack === '1'
      || browser.localStorage.getItem(preference) === '1'
      || browser.sessionStorage.getItem(previewKey) === '1')
  } catch { return true }
}

export function resumeTracking(browser) {
  browser.localStorage.removeItem(preference)
  browser.sessionStorage.removeItem(previewKey)
}
