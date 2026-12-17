<script setup>
import { ref, inject, onBeforeUnmount, watch } from 'vue'
import { createScratch, deltaAngle, positionAt } from '../scratch.js'

const props = defineProps({ playing: Boolean, track: Object })
const emit = defineEmits(['toggle'])
const rimTitles = ['GLINT STUDIO', 'DESIGN & SOUND', 'TOKYO JAPAN']
const deck = inject('deck')
const sound = createScratch()
const offset = ref(0)
const dragging = ref(false)
const readout = ref('')
let hand, holdTimer, suppress = false

function begin(point, element, id) {
  const rect = element.getBoundingClientRect()
  const x = rect.left + rect.width/2, y = rect.top + rect.height/2
  hand = { id, x, y, px:point.clientX, py:point.clientY, media:deck.value.audio,
    angle:Math.atan2(point.clientY-y,point.clientX-x),
    straight:Math.hypot(point.clientX-x,point.clientY-y) < rect.width*.12 }
  suppress = false
}
function engage() {
  if (!hand || dragging.value) return
  suppress = true
  const { media } = hand
  if (!Number.isFinite(media.duration)) return
  sound.prepare(props.track.audio)
  dragging.value = true
  readout.value = 'SCRATCH'
  hand.resume = !media.paused
  hand.time = media.currentTime
  media.pause()
  sound.start(hand.time)
}
function down(e) {
  if (e.pointerType === 'touch' || !e.isPrimary || e.button !== 0 || hand) return
  begin(e, e.currentTarget, e.pointerId)
  sound.prepare(props.track.audio)
  e.currentTarget.setPointerCapture(e.pointerId)
}
function move(e) {
  if (!hand || e.pointerId !== hand.id) return
  if (!dragging.value && Math.hypot(e.clientX-hand.px,e.clientY-hand.py) >= 5) engage()
  if (dragging.value) turnDisc(e)
}

// Leave the first swipe native. Only cancel touchmove once the hold has fired.
// Changing touch-action halfway through a gesture cannot take ownership of it.
function touchStart(e) {
  if (e.touches.length !== 1) { touchEnd(); return }
  if (hand) return
  begin(e.touches[0], e.currentTarget, 'touch')
  holdTimer = setTimeout(engage, 300)
}
function touchMove(e) {
  if (hand?.id !== 'touch') return
  if (e.touches.length !== 1 || !e.cancelable) { touchEnd(); return }
  const point = e.touches[0]
  if (!dragging.value) {
    if (Math.hypot(point.clientX-hand.px, point.clientY-hand.py) >= 6) {
      suppress = true
      finish()
    }
    return
  }
  e.preventDefault()
  turnDisc(point, e.timeStamp)
}
function touchEnd(e) {
  if (hand?.id !== 'touch') return
  if (dragging.value && e?.cancelable) e.preventDefault()
  finish()
}
function turnDisc(e, touchMs) {
  const h = hand, media = h.media
  const dx = e.clientX-h.x, dy = e.clientY-h.y
  const angle = Math.atan2(dy,dx)
  const turn = h.straight ? (e.clientX-h.px)/110 : Math.hypot(dx,dy)<16 ? 0 : deltaAngle(angle,h.angle)
  h.angle = angle
  h.px = e.clientX
  offset.value += turn
  const previous = h.time
  h.time = positionAt(previous,turn,media.duration)
  sound.move(h.time, touchMs)
  deck.value.elapsed = h.time
  const seconds = (h.time % 60).toFixed(2).padStart(5,'0')
  readout.value = (turn < 0 ? 'REV' : 'FWD') + '  /  ' + Math.floor(h.time/60) + ':' + seconds + (sound.ready ? '' : '  ·  SEEK')
}
function finish(e, cancel = false) {
  if (!hand || (e && e.pointerId !== hand.id)) return
  clearTimeout(holdTimer)
  const h = hand
  hand = null
  if (!dragging.value) return
  dragging.value = false
  sound.stop()
  if (cancel || !deck.value) return
  h.media.currentTime = h.time
  if (h.resume && h.time < h.media.duration) deck.value.startPlayback()
}
function click(e) {
  if (suppress && e.detail !== 0) { suppress = false; return }
  sound.prepare(props.track.audio)
  emit('toggle')
}
watch(() => props.track.slug, () => { finish(null,true); offset.value = 0 })
onBeforeUnmount(() => { finish(); sound.dispose() })
</script>

<template>
  <button class="vinyl" @pointerdown.capture="!hand && (suppress = false)" :aria-label="track.title + (playing ? ' を一時停止' : ' を再生')" @click="click" aria-describedby="scratch-tip">
    <span class="disc" :class="{ held: dragging }" aria-hidden="true"
      @touchstart.passive="touchStart" @touchmove="touchMove" @touchend="touchEnd" @touchcancel="touchEnd"
      @pointerdown="down" @pointermove="move" @pointerup="finish($event)"
      @pointercancel="finish($event)" @lostpointercapture="finish($event)" @contextmenu.prevent>
      <svg class="label" viewBox="0 0 200 200" :class="{ spinning: playing && !dragging }" :style="{rotate:offset+'rad'}">
        <defs><path id="rim" d="M55.5 22.924A89 89 0 0 1 144.5 22.924"/></defs>
        <circle cx="100" cy="100" r="99" fill="var(--orange)"/>
        <circle cx="100" cy="100" r="83" fill="none" stroke="currentColor"/>
        <g v-for="n in 6" :key="n" :transform="'rotate(' + (n - 1) * 60 + ' 100 100)'">
          <text font-size="7.4" font-weight="bold" letter-spacing="1.1" text-anchor="middle">
            <textPath href="#rim" startOffset="50%">{{ rimTitles[(n - 1) % 3] }}</textPath>
          </text>
          <path transform="rotate(30 100 100) translate(100 8.5)" stroke="currentColor"
            stroke-width="1.15" d="M-3.1 0h6.2M0-3.1v6.2M-2.2-2.2l4.4 4.4M-2.2 2.2l4.4-4.4"/>
        </g>
        <text x="98" y="79" text-anchor="middle" font-weight="900" font-size="56" letter-spacing="-4">kuick.</text>
        <text x="35" y="103" font-size="9" font-weight="bold">SIDE A</text>
        <text x="132" y="103" font-size="9" font-weight="bold">33 ⅓</text>
        <circle cx="100" cy="100" r="6" fill="var(--paper)" stroke="black" stroke-width="2"/>
        <g transform="translate(100 138)">
          <path v-for="n in 12" :key="n" :transform="'rotate('+n*30+')'" d="M-3 0v-22h6V0Z"/>
        </g>
        <text x="100" y="174" font-size="7" text-anchor="middle">KCK–001</text>
      </svg>
    </span>
    <span v-if="dragging" class="listen mono time">{{ readout }}</span>
    <span v-else class="listen mono"><b aria-hidden="true">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
        <path :d="playing ? 'M2 1h3v10H2zM7 1h3v10H7z' : 'M2 1l9 5-9 5z'" />
      </svg>
    </b>{{ playing ? 'PAUSE' : 'PLAY' }} &nbsp;/&nbsp; {{ track.title }} — {{ track.artist }}</span>
    <span id="scratch-tip"><span class="touch-tip">タップで再生・停止　/　長押しして回す</span><span class="mouse-tip">クリックで再生・停止　/　ドラッグでスクラッチ</span></span>
  </button>
</template>

<style scoped>
.vinyl{display:grid;justify-items:center;gap:20px;background:none;border:0;padding:0;color:inherit;cursor:pointer;width:100%;font-family:inherit}
.disc{
  width:92%;aspect-ratio:1;border-radius:50%;display:grid;place-items:center;
  background:
  radial-gradient(circle,transparent 68%,#080808 68.5%,#333 69%,#101010 69.4%),
  repeating-radial-gradient(circle,#0006 0 .55px,#fff1 .8px 1px,transparent 1.5px 2.4px),
  radial-gradient(circle,#0c0c0c 29%,transparent 30% 37%,#080808 37.2% 37.7%,transparent 38% 49%,#080808 49.2% 49.8%,transparent 50% 60%,#080808 60.3% 60.8%,transparent 61%),
  repeating-conic-gradient(from 2deg,#101010,#222 22deg,#101010 42deg,#070707 78deg,#282828 105deg,#585856 120deg,#333 128deg,#484846 136deg,#111 155deg,#101010 180deg);
  box-shadow:0 2px 2px #0008,3px 12px 18px #37270d36,9px 22px 36px #37270d14;
  transition:transform .16s,box-shadow .16s;
}
.disc{cursor:grab;touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.disc.held{cursor:grabbing;transform:translateY(3px) scale(.976);
  box-shadow:0 0 0 3px var(--orange),0 0 22px #ff501f99,0 4px 8px #24180445}
.touch-tip{display:none}
@media(any-pointer:coarse), (hover:none){.touch-tip{display:inline}.mouse-tip{display:none}}
.label{pointer-events:none;transform-origin:center;width:38%;animation:turn 8s linear infinite paused;transform:rotate(-12deg)}
.spinning{animation-play-state:running}
@keyframes turn{to{transform:rotate(348deg)}}
.listen{display:flex;align-items:center;gap:8px;letter-spacing:.04em}
.listen b{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--orange);color:black;font-size:11px}
@media(hover:hover){.vinyl:hover .disc:not(.held){transform:translateY(-5px)}.vinyl:hover b{background:black;color:white}}
@media(prefers-reduced-motion:reduce){.label{animation:none}.disc,.disc.held,.vinyl:hover .disc:not(.held){transition:none;transform:none}}
.time{min-height:26px;color:var(--blue);white-space:pre}
#scratch-tip{font-size:11px;color:var(--muted);margin-top:-8px}
</style>
