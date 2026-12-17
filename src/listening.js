// Count time while media is actually playing, not the position of the seek bar.
export function listening(send, now = () => performance.now()) {
  let track, since, total = 0
  function stop() {
    if (since == null) return
    total += Math.max(0, now() - since)
    since = undefined
  }
  function flush(reason) {
    stop()
    if (track && total > 0) send('track_listened', { track, seconds: Math.round(total / 100) / 10, reason })
    total = 0
    if (reason === 'ended' || reason === 'skip') track = undefined
  }
  function play(slug) {
    if (track !== slug) {
      flush('skip')
      track = slug
      send('track_started', { track })
    }
    since ??= now()
  }
  return { play, stop, flush }
}
