import test from 'node:test'
import assert from 'node:assert/strict'
import { listening } from '../src/listening.js'

test('buffering, seeking, pauses and repeated starts do not inflate totals', () => {
  const events = []
  let time = 0
  const s = listening((name, data) => events.push({ name, ...data }), () => time)
  s.play('caster')
  time = 3000
  s.stop()
  time = 10000
  s.play('caster')
  time = 14000
  s.flush('pause')
  s.flush('pause')
  time = 22000
  s.play('caster')
  time = 25000
  s.flush('background')
  s.play('caster')
  time = 26000
  s.flush('ended')
  s.play('noisy')
  assert.deepEqual(events.filter(e => e.name === 'track_started').map(e => e.track), ['caster', 'noisy'])
  assert.deepEqual(events.filter(e => e.name === 'track_listened').map(e => e.seconds), [7, 3, 1])
})
