<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({
  track: { type: Object, required: true },
  visible: { type: Boolean, required: true },
})

const audio = ref(null)
const duration = ref(0)
const elapsed = ref(0)
const playing = ref(false)
const message = ref('')

const progress = computed(() => duration.value ? (elapsed.value / duration.value) * 100 : 0)

function formatTime(seconds) {
  const total = Math.floor(seconds)
  return Math.floor(total / 60) + ':' + String(total % 60).padStart(2, '0')
}

function syncTime() {
  duration.value = Number.isFinite(audio.value.duration) ? audio.value.duration : 0
  elapsed.value = audio.value.currentTime
}

function onAudioError() {
  message.value = '音源を読み込めませんでした。ページを再読み込みして、もう一度お試しください。'
}

async function togglePlayback() {
  const media = audio.value
  if (!media.paused) {
    media.pause()
    return
  }

  message.value = ''
  try {
    await media.play()
  } catch (error) {
    if (error.name !== 'AbortError') onAudioError()
  }
}

function seek(event) {
  audio.value.currentTime = Number(event.target.value)
  syncTime()
}

watch(() => props.visible, (visible) => {
  if (!visible) audio.value?.pause()
})
</script>

<template>
  <section id="music-player" class="music-player" :hidden="!visible" aria-label="音楽プレイヤー" tabindex="-1">
    <audio
      ref="audio"
      :src="track.audio"
      preload="metadata"
      @loadedmetadata="syncTime"
      @durationchange="syncTime"
      @timeupdate="syncTime"
      @play="playing = true"
      @pause="playing = false"
      @ended="playing = false"
      @error="onAudioError"
    />

    <div class="wrap player-layout">
      <div class="player-track">
        <img :src="track.artwork" width="48" height="48" alt="">
        <div>
          <p class="player-title">{{ track.title }}</p>
          <p class="player-artist">{{ track.artist }}</p>
        </div>
      </div>

      <div class="player-controls">
        <button
          type="button"
          class="player-play"
          :aria-label="playing ? '一時停止' : track.title + 'を再生'"
          @click="togglePlayback"
        >
          <span v-if="playing" class="pause-mark" aria-hidden="true"></span>
          <span v-else class="play-mark" aria-hidden="true"></span>
        </button>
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
  grid-template-columns: minmax(130px, 1fr) minmax(220px, 3fr);
  align-items: center;
  gap: 8px clamp(12px, 3vw, 44px);
  min-height: 78px;
  padding-block: 10px;
}
.player-track { display: flex; align-items: center; min-width: 0; gap: 11px; }
.player-track img { flex: none; width: 48px; height: 48px; object-fit: cover; }
.player-title { font-size: 16px; font-weight: 750; letter-spacing: -.025em; }
.player-artist { margin-top: 2px; color: var(--muted); font-size: 13px; }
.player-controls { display: grid; grid-template-columns: 44px minmax(36px, auto) minmax(36px, 1fr) minmax(36px, auto); align-items: center; gap: clamp(5px, 1vw, 14px); }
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
  .player-layout { grid-template-columns: minmax(0, 1fr); gap: 4px; padding-block: 7px 5px; }
  .player-track img { width: 40px; height: 40px; }
}
</style>
