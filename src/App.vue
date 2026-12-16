<script setup>
import { computed, provide, ref } from 'vue'
import { useRoute } from 'vue-router'
import MusicPlayer from './components/MusicPlayer.vue'
import { playableTracks } from './data/music.js'

const route = useRoute()
const player = ref(null)
provide('musicPlayer', {
  currentTrack: computed(() => player.value?.track),
  playing: computed(() => player.value?.playing ?? false),
  playTrack: slug => player.value?.playTrack(slug),
})
const showMusicPlayer = computed(() =>
  route.name === 'home' || route.name === 'music' || route.path.startsWith('/music/'),
)
</script>

<template>
  <a class="skip-link" href="#main">本文へ移動</a>
  <header id="top" class="site-header wrap">
    <RouterLink :to="{ name: 'home' }" class="wordmark" aria-label="kuick — ホーム" lang="en">
      kuick<span aria-hidden="true">.</span>
    </RouterLink>
    <nav aria-label="メインナビゲーション" lang="en">
      <RouterLink :to="{ name: 'home' }">Home</RouterLink>
      <RouterLink :to="{ name: 'design' }">Design</RouterLink>
      <RouterLink :to="{ name: 'music' }">Music</RouterLink>
      <RouterLink :to="{ name: 'home', hash: '#about' }" aria-current-value="location">About</RouterLink>
      <RouterLink :to="{ path: $route.path, hash: '#contact' }" aria-current-value="location" class="nav-contact">
        Contact <span aria-hidden="true">↗</span>
      </RouterLink>
    </nav>
  </header>

  <main id="main" class="wrap" tabindex="-1">
    <RouterView />
  </main>

  <footer id="contact" class="site-footer">
    <div class="wrap">
      <div class="footer-main">
        <h2 lang="en">Let’s work.</h2>
        <div class="footer-contact">
          <p>プロダクト、音楽、アートワークのご相談。</p>
          <a href="mailto:keisekuchi18@gmail.com">メールで相談する <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div class="footer-detail mono" lang="en">
        <span>kuick</span>
        <RouterLink :to="{ path: $route.path, hash: '#top' }">Back to top <span aria-hidden="true">↑</span></RouterLink>
      </div>
    </div>
  </footer>

  <MusicPlayer ref="player" :tracks="playableTracks" :visible="showMusicPlayer" />
</template>
