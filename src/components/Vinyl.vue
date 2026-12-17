<script setup>
defineProps({ playing: Boolean, track: Object })
defineEmits(['toggle'])
const rimTitles = ['GLINT STUDIO', 'DESIGN & SOUND', 'TOKYO JAPAN']
</script>

<template>
  <button class="vinyl" :aria-label="track.title + (playing ? ' を一時停止' : ' を再生')" @click="$emit('toggle')">
    <span class="disc" aria-hidden="true">
      <svg class="label" viewBox="0 0 200 200" :class="{ spinning: playing }">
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
    <span class="listen mono"><b aria-hidden="true">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
        <path :d="playing ? 'M2 1h3v10H2zM7 1h3v10H7z' : 'M2 1l9 5-9 5z'" />
      </svg>
    </b>{{ playing ? 'PAUSE' : 'PLAY' }} &nbsp;/&nbsp; {{ track.title }} — {{ track.artist }}</span>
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
  transition:transform .4s;
}
.label{width:38%;animation:turn 8s linear infinite paused;transform:rotate(-12deg)}
.spinning{animation-play-state:running}
@keyframes turn{to{transform:rotate(348deg)}}
.listen{display:flex;align-items:center;gap:8px;letter-spacing:.04em}
.listen b{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--orange);color:black;font-size:11px}
@media(hover:hover){.vinyl:hover .disc{transform:translateY(-5px)}.vinyl:hover b{background:black;color:white}}
@media(prefers-reduced-motion:reduce){.label{animation:none}.disc{transition:none}}
</style>
