// Follow the platter continuously between pointer samples. Negative velocity
// reads the decoded song backwards. The gain envelope softens starts/stops.
class ScratchProcessor extends AudioWorkletProcessor {
  constructor() {
    super()
    this.gain = 0
    this.active = false
    this.port.onmessage = ({ data }) => {
      if (data.samples) {
        this.samples = data.samples
        this.rate = data.rate
        this.gain = 0
        this.active = false
      } else if (data.start != null) {
        this.position = this.target = data.start * this.rate
        this.active = true
        this.gain = 0
      } else if (data.to != null) this.target = data.to * this.rate
      else this.active = false
    }
  }
  process(inputs, outputs) {
    const samples = this.samples
    if (!samples || (!this.active && this.gain < .001)) return true
    const out = outputs[0][0]
    const ratio = this.rate / sampleRate
    const follow = 1 / (sampleRate * .024)
    for (let i = 0; i < out.length; i++) {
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
