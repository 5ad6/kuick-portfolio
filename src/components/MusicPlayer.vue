<script setup>
import { computed, onMounted, ref, watch } from 'vue'

const props = defineProps({
  tracks: { type: Array, required: true },
  visible: { type: Boolean, required: true },
})

const audio = ref(null)
const trackIndex = ref(Math.max(0, props.tracks.findIndex(track => track.slug === 'caster')))
const track = computed(() => props.tracks[trackIndex.value])
const duration = ref(0)
const elapsed = ref(0)
const playing = ref(false)
const message = ref('')

const progress = computed(() => duration.value ? (elapsed.value / duration.value) * 100 : 0)

function compactLabel(label) {
  const characters = Array.from(label)
  return characters.length > 10 ? characters.slice(0, 9).join('') + '…' : label
}

function formatTime(seconds) {
  const total = Math.floor(seconds)
  return Math.floor(total / 60) + ':' + String(total % 60).padStart(2, '0')
}

function syncTime() {
  duration.value = Number.isFinite(audio.value.duration) ? audio.value.duration : 0
  elapsed.value = audio.value.currentTime
}

function syncPlayback() {
  playing.value = !audio.value.paused && !audio.value.ended
}

function onAudioError() {
  syncPlayback()
  message.value = '音源を読み込めませんでした。曲を選び直してください。'
}

async function startPlayback() {
  const media = audio.value
  const source = media.src
  message.value = ''
  try {
    await media.play()
  } catch (error) {
    if (error.name !== 'AbortError' && media.src === source) onAudioError()
  }
}

function togglePlayback() {
  const media = audio.value
  if (!media.paused) {
    media.pause()
    return
  }
  if (media.error) media.load()
  startPlayback()
}

function setTrack(index, shouldPlay) {
  if (!props.tracks[index]) return

  const media = audio.value
  media.pause()
  trackIndex.value = index
  duration.value = 0
  elapsed.value = 0
  message.value = ''
  media.src = track.value.audio
  syncPlayback()
  if (shouldPlay) startPlayback()
}

function playTrack(slug) {
  const index = props.tracks.findIndex(item => item.slug === slug)
  if (index === trackIndex.value) {
    togglePlayback()
  } else {
    setTrack(index, true)
  }
}

function skip(direction) {
  setTrack(trackIndex.value + direction, !audio.value.paused)
}

function onEnded() {
  syncPlayback()
  if (props.visible) setTrack(trackIndex.value + 1, true)
}

function seek(event) {
  audio.value.currentTime = Number(event.target.value)
  syncTime()
}

onMounted(() => {
  audio.value.src = track.value.audio
})

watch(() => props.visible, (visible) => {
  if (!visible) audio.value?.pause()
})

defineExpose({ track, playing, playTrack })
</script>

<template>
  <section id="music-player" class="music-player" :hidden="!visible" aria-label="音楽プレイヤー" tabindex="-1">
    <audio
      ref="audio"
      preload="metadata"
      @loadedmetadata="syncTime"
      @durationchange="syncTime"
      @timeupdate="syncTime"
      @play="syncPlayback"
      @pause="syncPlayback"
      @ended="onEnded"
      @error="onAudioError"
    />

    <div class="wrap player-layout">
      <div class="player-track">
        <div class="player-artwork" :style="{ '--record-label-color': track.recordLabelColor }">
          <span class="player-record" :class="{ 'is-playing': playing }" aria-hidden="true"></span>
          <img :src="track.artwork" width="48" height="48" alt="">
        </div>
        <div class="player-track-info" role="group" :aria-label="track.title + ' — ' + track.artist">
          <p class="player-title" :title="track.title" aria-hidden="true">{{ compactLabel(track.title) }}</p>
          <p class="player-artist" :title="track.artist" aria-hidden="true">{{ compactLabel(track.artist) }}</p>
        </div>
      </div>

      <div class="player-controls">
        <span class="player-time" aria-hidden="true">{{ formatTime(elapsed) }}</span>
        <input
          class="player-seek"
          type="range"
          min="0"
          :max="duration"
          :value="elapsed"
          step="0.1"
          :disabled="duration === 0"
          :style="{ '--progress': progress + '%' }"
          :aria-valuetext="formatTime(elapsed) + ' / ' + formatTime(duration)"
          aria-label="再生位置"
          @input="seek"
        >
        <span class="player-time" aria-hidden="true">{{ duration ? formatTime(duration) : '–:–' }}</span>
        <div class="player-transport">
          <button type="button" class="player-skip" aria-label="前の曲" :disabled="trackIndex === 0" @click="skip(-1)">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 5h2v14H6zm12 0L8 12l10 7z"/></svg>
          </button>
          <button
            type="button"
            class="player-play"
            :aria-label="playing ? '一時停止' : track.title + 'を再生'"
            @click="togglePlayback"
          >
            <span v-if="playing" class="pause-mark" aria-hidden="true"></span>
            <span v-else class="play-mark" aria-hidden="true"></span>
          </button>
          <button type="button" class="player-skip" aria-label="次の曲" :disabled="trackIndex === tracks.length - 1" @click="skip(1)">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16 5h2v14h-2zM6 5l10 7-10 7z"/></svg>
          </button>
        </div>
      </div>

      <p v-if="message" class="player-message" role="status">{{ message }}</p>
    </div>
  </section>
</template>

<style scoped>
.music-player {
  position: fixed;
  z-index: 10;
  inset: auto 0 0;
  padding-bottom: env(safe-area-inset-bottom);
  background: var(--paper);
  border-top: 1px solid var(--ink);
}
.music-player:focus { outline-offset: -3px; }
.player-layout {
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  align-items: center;
  gap: 8px clamp(12px, 3vw, 44px);
  min-height: 78px;
  padding-block: 10px;
}
.player-track { display: flex; align-items: center; min-width: 0; gap: 11px; }
.player-artwork {
  --cover-size: 48px;
  position: relative;
  isolation: isolate;
  flex: none;
  width: calc(var(--cover-size) * 1.57);
  height: var(--cover-size);
}
.player-artwork img {
  position: relative;
  z-index: 1;
  width: var(--cover-size);
  height: var(--cover-size);
  object-fit: cover;
  box-shadow: 1px 1px 3px #17171444;
}
.player-record {
  position: absolute;
  inset-block: 0;
  right: 0;
  width: var(--cover-size);
  border: 1px solid #16151a;
  border-radius: 50%;
  background:
    radial-gradient(circle, #171714 0 5%, transparent 6%),
    radial-gradient(circle at 63% 45%, #f5f3eb 0 4%, transparent 5%),
    radial-gradient(circle, var(--record-label-color, var(--blue)) 0 30%, transparent 31%),
    conic-gradient(from 40deg, transparent 8%, #f5f3eb55 19%, transparent 35% 58%, #f5f3eb2f 69%, transparent 83%),
    repeating-radial-gradient(circle, #18171b 0 2px, #37353c 2px 3px);
  animation: record-spin 2.4s linear infinite paused;
}
.player-record.is-playing { animation-play-state: running; }
@keyframes record-spin { to { transform: rotate(1turn); } }
.player-track-info { min-width: 0; }
.player-track-info p { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.player-title { font-size: 16px; font-weight: 750; letter-spacing: -.025em; }
.player-artist { margin-top: 2px; color: var(--muted); font-size: 13px; }
.player-controls {
  display: grid;
  grid-template-columns: 36px minmax(0, 1fr) 36px max-content;
  align-items: center;
  gap: clamp(5px, 1vw, 14px);
}
.player-transport { display: flex; align-items: center; gap: 2px; }
.player-skip {
  display: grid;
  place-items: center;
  width: 36px;
  height: 44px;
  border: 0;
  padding: 0;
  background: transparent;
  color: var(--ink);
  cursor: pointer;
}
.player-skip svg { width: 19px; height: 19px; }
.player-skip:disabled { opacity: .35; cursor: default; }
.player-skip:not(:disabled):hover { color: var(--blue); }
.player-play {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: 1px solid var(--blue);
  border-radius: 50%;
  background: var(--blue);
  color: white;
  cursor: pointer;
}
.player-play:hover { background: var(--ink); border-color: var(--ink); }
.play-mark { display: block; margin-left: 3px; border-block: 7px solid transparent; border-left: 11px solid currentColor; }
.pause-mark { display: block; width: 12px; height: 13px; border-inline: 4px solid currentColor; }
.player-time { color: var(--muted); font: 600 11px / 1 var(--mono); text-align: center; white-space: nowrap; }
.player-seek {
  appearance: none;
  display: block;
  width: 100%;
  height: 44px;
  margin: 0;
  background: transparent;
  color: var(--blue);
  cursor: pointer;
}
.player-seek:disabled { cursor: default; }
.player-seek::-webkit-slider-runnable-track {
  height: 3px;
  background: linear-gradient(to right, currentColor var(--progress), var(--line) var(--progress));
}
.player-seek::-moz-range-track { height: 3px; background: var(--line); }
.player-seek::-moz-range-progress { height: 3px; background: currentColor; }
.player-seek::-webkit-slider-thumb {
  appearance: none;
  margin-top: -5px;
  width: 13px;
  height: 13px;
  border: 0;
  border-radius: 50%;
  background: currentColor;
}
.player-seek::-moz-range-thumb { width: 13px; height: 13px; border: 0; border-radius: 50%; background: currentColor; }
.player-seek:disabled::-webkit-slider-thumb { opacity: .4; }
.player-seek:disabled::-moz-range-thumb { opacity: .4; }
.player-message { grid-column: 1 / -1; color: var(--muted); font-size: 13px; line-height: 1.55; }

@media (max-width: 610px) {
  .player-layout {
    width: calc(100% - 24px);
    gap: 6px 8px;
    min-height: 62px;
    padding-block: 8px;
  }
  .player-track { max-width: clamp(122px, 37vw, 140px); gap: 7px; }
  .player-artwork { --cover-size: 36px; }
  .player-title { font-size: 13px; }
  .player-artist { font-size: 11px; }
  .player-controls { grid-template-columns: minmax(0, 1fr) max-content; gap: 8px; }
  .player-skip { width: 32px; }
  .player-time { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  .player-record { animation: none; }
}
</style>
