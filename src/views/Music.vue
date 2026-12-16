<script setup>
import { inject } from 'vue'
import { music, playableTracks } from '../data/music.js'

const { currentTrack, playing, playTrack } = inject('musicPlayer')
</script>

<template>
  <div class="inner-page">
    <header class="page-intro">
      <h1 lang="en">Music.</h1>
      <p>kuick名義でのプロデュース、ビート制作、ミックス、アートワーク。</p>
    </header>
    <section aria-labelledby="listen-title">
      <div class="section-heading"><h2 id="listen-title" lang="en">Listen</h2></div>
      <ul class="listen-list">
        <li v-for="track in playableTracks" :key="track.slug">
          <button
            type="button"
            class="listen-track"
            :class="{ 'is-current': currentTrack?.slug === track.slug }"
            :aria-label="track.title + (playing && currentTrack?.slug === track.slug ? 'を一時停止' : 'を再生')"
            @click="playTrack(track.slug)"
          >
            <img :src="track.artwork" width="44" height="44" alt="" loading="lazy">
            <span class="listen-description">
              <strong>{{ track.title }}</strong>
              <small>{{ track.artist }}<template v-if="track.album"> · {{ track.album }}</template></small>
            </span>
            <span class="listen-icon" aria-hidden="true">
              <span v-if="playing && currentTrack?.slug === track.slug" class="listen-pause"></span>
              <span v-else class="listen-play"></span>
            </span>
          </button>
        </li>
      </ul>
    </section>

    <section aria-labelledby="releases" class="music-releases">
      <div class="section-heading"><h2 id="releases" lang="en">Releases</h2></div>
      <div class="music-gallery">
        <article v-for="release in music" :key="release.slug" class="release-card">
          <RouterLink :to="{ name: 'release-' + release.slug }" :aria-label="release.title + 'の制作クレジット'">
            <img :src="release.artwork" width="400" height="400" loading="lazy" alt="">
            <div class="release-caption">
              <div>
                <p class="mono project-type" lang="en">{{ release.category }}</p>
                <h3>{{ release.title }}</h3>
                <p>{{ release.artist }}</p>
              </div>
              <span class="case-list-arrow" aria-hidden="true">↗</span>
            </div>
          </RouterLink>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.listen-list { margin: 0; padding: 0; list-style: none; }
.listen-list li { border-bottom: 1px solid var(--line); }
.listen-track {
  display: grid;
  grid-template-columns: 44px minmax(0, 1fr) 44px;
  align-items: center;
  gap: 12px;
  width: 100%;
  min-height: 62px;
  padding: 8px 10px;
  border: 0;
  background: transparent;
  color: var(--ink);
  font: inherit;
  text-align: start;
  cursor: pointer;
}
.listen-track:hover, .listen-track.is-current { background: #3426dc0a; }
.listen-track img { width: 44px; height: 44px; object-fit: cover; }
.listen-description { display: grid; gap: 3px; }
.listen-description strong { font-size: 15px; font-weight: 750; }
.listen-description small { color: var(--muted); font-size: 12px; line-height: 1.3; }
.listen-icon { display: grid; place-items: center; width: 36px; height: 36px; justify-self: end; color: var(--blue); }
.listen-track.is-current .listen-icon { color: white; background: var(--blue); border-radius: 50%; }
.listen-play { margin-left: 3px; border-block: 6px solid transparent; border-left: 9px solid currentColor; }
.listen-pause { width: 10px; height: 12px; border-inline: 3px solid currentColor; }
.music-releases { margin-top: clamp(36px, 5vw, 68px); }
</style>
