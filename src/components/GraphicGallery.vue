<script setup>
import { computed, ref } from 'vue'
import { graphicDesign as works } from '../data/graphicDesign.js'
import IconArrow from './icons/IconArrow.vue'

const viewer = ref(null)
const zoom = ref(false)
const index = ref(null)
const current = computed(() => works[index.value])
const number = n => String(n).padStart(2, '0')

function open(n) {
  zoom.value = false
  index.value = n
  viewer.value.showModal()
}
function step(direction) {
  zoom.value = false
  index.value = (index.value + direction + works.length) % works.length
}
let touch
function begin(event) {
  touch = !zoom.value && event.touches.length === 1 ? event.touches[0] : null
}
function swipe(event) {
  if (!touch) return
  const dx = event.changedTouches[0].clientX - touch.clientX
  const dy = event.changedTouches[0].clientY - touch.clientY
  touch = null
  if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) step(dx < 0 ? 1 : -1)
}
</script>

<template>
  <div class="graphic-gallery">
    <button v-for="(item, n) in works" :key="item.image" class="graphic-item" type="button"
      aria-haspopup="dialog" :aria-label="item.alt + 'を拡大'" @click="open(n)">
      <img :src="item.image" :alt="item.alt" :width="item.width" :height="item.height" loading="lazy">
    </button>
  </div>
  <dialog ref="viewer" class="art-viewer" aria-label="グラフィック作品の拡大表示"
    @keydown.left.prevent="step(-1)" @keydown.right.prevent="step(1)"
    @close="index = null" @click.self="viewer.close()">
    <header>
      <span class="mono" lang="en">GRAPHIC DESIGN <b>/</b> {{ number(index + 1) }} — {{ number(works.length) }}</span>
      <button type="button" class="zoom" :aria-label="zoom ? '全体を表示' : 'さらに拡大'" @click="zoom = !zoom">
        <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M6 10h8"/><path v-if="!zoom" d="M10 6v8"/>
        </svg>
      </button>
      <button type="button" autofocus aria-label="閉じる" @click="viewer.close()">
        <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
          <path d="M5 5L19 19M5 19L19 5"/>
        </svg>
      </button>
    </header>
    <div class="art-stage" :class="{ zoomed: zoom }" :key="index" @click.self="viewer.close()" @touchstart.passive="begin"
      @touchend.passive="swipe" @touchcancel="touch = null">
      <img v-if="current" :key="current.image" :src="current.image" :alt="current.alt" draggable="false" @click="zoom = !zoom">
    </div>
    <div class="art-caption">
      <div aria-live="polite" aria-atomic="true">
        <template v-if="current">
          <p class="kind">{{ current.category }}</p>
          <h3>{{ current.title }}</h3>
          <p class="description">{{ current.description }}</p>
          <p v-if="current.photography" class="credit"><span lang="en">Photography</span> — {{ current.photography }}</p>
        </template>
      </div>
      <div class="steps">
        <button type="button" aria-label="前の作品" @click="step(-1)"><IconArrow direction="left" /></button>
        <button type="button" aria-label="次の作品" @click="step(1)"><IconArrow direction="left" /></button>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.graphic-item { display:block; width:100%; background:none; border:0; padding:0; cursor:zoom-in; overflow:hidden; }
.graphic-item img { transition:transform .3s ease; }
.art-viewer {
  width:100%; max-width:none; height:100vh; height:100dvh; max-height:none;
  margin:0; border:none; padding:0 clamp(16px,4vw,70px); background:rgb(16 16 15 / 97%);
  color:var(--paper); overscroll-behavior:contain;
}
.art-viewer::backdrop { background:#111; }
.art-viewer[open] {display:grid; grid-template-rows:auto minmax(140px,1fr) auto;}
header,.art-caption,.steps {display:flex;align-items:center;justify-content:space-between;gap:12px}
header {padding:calc(8px + env(safe-area-inset-top)) 0 8px}
header .zoom {margin-left:auto}
header b {color:var(--orange);margin:0 8px}
.art-viewer button {background:none;border:1px solid #ffffff55;color:inherit;cursor:pointer;
  border-radius:50%;width:44px;height:44px;display:grid;place-items:center;font-size:21px;flex:none}
.art-viewer button:focus-visible {outline:2px solid var(--orange);outline-offset:3px}
.art-stage {min-width:0;display:flex;align-items:center;justify-content:center;min-height:0;touch-action:pan-y pinch-zoom}
.art-stage img {width:auto;height:auto;max-height:100%;max-width:100%;object-fit:contain;user-select:none}
.art-stage img {cursor:zoom-in}
.art-stage.zoomed {display:block;overflow:auto;touch-action:auto}
.art-stage.zoomed img {cursor:zoom-out;width:150%;min-width:720px;max-width:none;max-height:none}
.art-caption {width:min(100%,1040px);margin:18px auto 0;padding:16px 0 calc(20px + env(safe-area-inset-bottom));border-top:1px solid #ffffff44}
.kind {font-size:12px;color:#ff8258;font-weight:600}
h3 {text-wrap:balance;word-break:keep-all;overflow-wrap:anywhere;font-size:clamp(24px,2.5vw,36px);line-height:1.1;letter-spacing:-.045em;margin:5px 0}
.description {font-size:13px;line-height:1.65;color:#dddcd4}
.credit {margin-top:10px;font-size:13px;font-weight:600;line-height:1.6}
.steps button:last-child svg {transform:rotate(180deg)}
@media(hover:hover){
  .graphic-item:hover img {transform:scale(1.035)}
  .art-viewer button:hover {background:var(--paper);color:var(--ink)}
}
@media(max-width:680px){
  .art-caption {position:relative;margin-top:12px;padding-top:13px}
  .steps {position:absolute;right:0;top:10px;gap:6px}
  .kind,h3 {padding-right:100px}
  h3 {font-size:clamp(17px,5vw,24px);margin-bottom:12px}
  .description {font-size:12px}
}
@media(min-width:940px) and (min-aspect-ratio:6/5) {
  .art-viewer[open] {grid-template-columns:minmax(0,1fr) 30%;grid-template-rows:auto 1fr;column-gap:4vw;padding-block:22px}
  .art-stage {grid-row:1 / 3;grid-column:1;min-width:0}
  header {grid-column:2}
  .art-caption {margin:auto 0;flex-direction:column;align-items:start;gap:24px}
  .description {line-height:1.9}
}
@media(max-height:520px) and (orientation:landscape) and (max-width:939px){
  .art-viewer[open] {grid-template-columns:56% 1fr;grid-template-rows:1fr;gap:18px;padding-block:12px}
  header {position:absolute;right:16px;top:0;left:60%}
  header .mono {font-size:0}
  header b {margin:0}
  .art-caption {margin:auto 0;padding-top:56px;border:0;flex-direction:column;align-items:start}
  .steps {position:static}
  .kind,h3 {padding:0}
}
@media(prefers-reduced-motion:reduce){.graphic-item img{transition:none}}
</style>
