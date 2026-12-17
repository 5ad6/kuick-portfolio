export function deltaAngle(next, previous) {
  return Math.atan2(Math.sin(next - previous), Math.cos(next - previous))
}
export function positionAt(seconds, angle, duration) {
  return Math.max(0, Math.min(duration, seconds + angle * 1.8 / (2*Math.PI)))
}

export function createScratch() {
  let context, node, loading, controller, url, ready = false, position = null
  async function initialize() {
    await context.audioWorklet.addModule('/scratch-processor.js?v=2')
    node = new AudioWorkletNode(context, 'kuick-scratch', {numberOfInputs:0, numberOfOutputs:1, outputChannelCount:[1]})
    node.connect(context.destination)
  }
  async function prepare(src) {
    if (!window.AudioContext || !window.AudioWorkletNode) return
    try {
      if (!context) {
        context = new AudioContext({latencyHint:'interactive'})
        loading = initialize()
      }
      context.resume().catch(() => {})
      if (url === src) return
      controller?.abort()
      controller = new AbortController()
      const {signal} = controller
      url = src
      ready = false
      await loading
      const response = await fetch(src, {signal})
      if (!response.ok) throw Error('Unavailable track')
      const data = await response.arrayBuffer()
      if (signal.aborted) return
      const buffer = await new OfflineAudioContext(1, 1, 24000).decodeAudioData(data)
      if (signal.aborted) return
      const samples = new Float32Array(buffer.length)
      for (let i=0; i<buffer.numberOfChannels; i++) {
        const channel = buffer.getChannelData(i)
        for (let n=0; n<samples.length; n++) samples[n] += channel[n] / buffer.numberOfChannels
      }
      node.port.postMessage({samples, rate:buffer.sampleRate}, [samples.buffer])
      ready = true
      if (position != null) node.port.postMessage({start:position})
    } catch {
      if (url === src) url = null // Keep ordinary seeking available.
    }
  }
  return {
    prepare,
    start(seconds) { position = seconds; if (ready) node.port.postMessage({start:seconds}) },
    move(seconds, touchMs) {
      position = seconds
      if (ready) node.port.postMessage({to:seconds, touchMs})
    },
    stop() { position = null; node?.port.postMessage({stop:true}) },
    dispose() { controller?.abort(); node?.disconnect(); context?.close() },
    get ready() { return ready && context?.state === 'running' },
  }
}
