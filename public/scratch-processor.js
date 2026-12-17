// Follow the platter continuously between pointer samples. Negative velocity
// reads the decoded song backwards. The gain envelope softens starts/stops.
class ScratchProcessor extends AudioWorkletProcessor {
  constructor() {
    super()
    this.gain = 0
    this.active = false
    this.points = []
    this.port.onmessage = ({ data }) => {
      if (data.samples) {
        this.samples = data.samples
        this.rate = data.rate
        this.gain = 0
        this.active = false
      } else if (data.start != null) {
        this.points.length = 0
        this.touch = false
        this.position = this.target = data.start * this.rate
        this.active = true
        this.gain = 0
      } else if (data.to != null) {
        if (Number.isFinite(data.touchMs)) this.queueTouch(data.touchMs, data.to * this.rate)
        else this.target = data.to * this.rate
      }
      else this.active = false
    }
  }
  // Reconstruct touch motion on the audio clock. A staircase of raw positions
  // otherwise modulates the pitch once per touchmove, even at constant speed.
  queueTouch(ms, target) {
    const points = this.points
    const last = points[points.length - 1]
    const dt = last ? (ms - last.ms) / 1000 : 0
    if (!last || dt > .080 || dt < 0) {
      this.touch = true
      points.length = 0
      points.push({time: currentTime, target: this.target})
      points.push({time: currentTime + .023, ms, target})
      return
    }
    if (!dt) { last.target = target; return }
    // If updates are slow or late, ramp to the new position rather than jump.
    const lead = Math.min(.039, Math.max(.009, dt + .004))
    const time = Math.min(currentTime + .048, Math.max(currentTime + lead, last.time + dt))
    if (last.time < currentTime) last.time = currentTime
    points.push({time, ms, target})
  }
  process(inputs, outputs) {
    const samples = this.samples
    if (!samples || (!this.active && this.gain < .001)) return true
    const out = outputs[0][0]
    const ratio = this.rate / sampleRate
    const follow = 1 / (sampleRate * (this.touch ? .008 : .024))
    for (let i = 0; i < out.length; i++) {
      if (this.touch && this.points.length > 1) {
        const now = currentTime + i / sampleRate
        const a = this.points[0], b = this.points[1]
        if (now >= b.time) {
          this.target = b.target
          this.points.shift()
        } else {
          this.target = a.target + (b.target - a.target) * ((now - a.time) / (b.time - a.time))
        }
      }
      const step = Math.max(-5 * ratio, Math.min(5 * ratio, (this.target - this.position) * follow))
      const level = this.active ? Math.min(1, Math.abs(step / ratio) * 12) : 0
      this.gain += (level - this.gain) / (sampleRate * .003)
      this.position = Math.max(0, Math.min(samples.length - 2, this.position + step))
      const index = Math.floor(this.position)
      out[i] = .88 * this.gain * (samples[index] + (samples[index+1]-samples[index]) * (this.position-index))
    }
    return true
  }
}
registerProcessor('kuick-scratch', ScratchProcessor)
