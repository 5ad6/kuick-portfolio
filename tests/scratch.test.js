import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

const source = readFileSync(new URL('../public/scratch-processor.js', import.meta.url), 'utf8')
for (const hz of [30, 60, 120]) {
  test('steady touch rotation in both directions at ' + hz + ' Hz', () => {
    const ctx = {
      currentTime: 0, sampleRate: 48000,
      AudioWorkletProcessor: class { port = {} },
      registerProcessor: (_, processor) => { ctx.Processor = processor },
    }
    runInNewContext(source, ctx)
    const p = new ctx.Processor()
    const send = data => p.port.onmessage({ data })
    send({ samples: new Float32Array(24000*5), rate: 24000 })
    for (const direction of [1, -1]) {
      send({ start: 2 })
      let next = 0
      const out = new Float32Array(128)
      for (let n = 0; n < 48000; n += out.length) {
        ctx.currentTime = n / ctx.sampleRate
        if (ctx.currentTime >= next/hz + .003*(1+Math.sin(next*5))) {
          send({ to: 2 + direction*next/hz, touchMs: next*1000/hz })
          next++
        }
        const previous = p.position
        p.process([], [[out]])
        if (n > 12000) {
          const speed = (p.position - previous) / 64
          assert.ok(Math.abs(speed - direction) < .025)
        }
      }
      send({ stop: true })
    }
  })
}
