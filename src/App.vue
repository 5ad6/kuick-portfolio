<script setup>
import IconArrow from './components/icons/IconArrow.vue'
import { ref, provide } from 'vue'
import MusicPlayer from './components/MusicPlayer.vue'
import { playableTracks } from './data/music.js'

const deck = ref(null)
provide('deck', deck)
const menuOpen = ref(false)
const menuToggle = ref(null)

function closeMenu() {
  menuOpen.value = false
}

function closeMenuFromKeyboard() {
  if (!menuOpen.value) return
  closeMenu()
  menuToggle.value?.focus()
}
</script>

<template>
  <a class="skip-link" href="#main">本文へ移動</a>
  <header id="top" class="site-header wrap" @keydown.esc="closeMenuFromKeyboard">
    <RouterLink :to="{ name: 'home' }" class="wordmark" aria-label="kuick — ホーム" lang="en" @click="closeMenu">
      kuick<span aria-hidden="true">.</span>
    </RouterLink>
    <button
      ref="menuToggle"
      type="button"
      class="site-menu-toggle"
      aria-controls="site-nav"
      :aria-expanded="menuOpen"
      :aria-label="menuOpen ? 'メニューを閉じる' : 'メニューを開く'"
      @click="menuOpen = !menuOpen"
    >
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
        <path v-if="menuOpen" d="M6 6l12 12M18 6L6 18" />
        <path v-else d="M4 7h16M4 12h16M4 17h16" />
      </svg>
    </button>
    <nav id="site-nav" :class="{ 'is-open': menuOpen }" aria-label="メインナビゲーション" lang="en" @click="closeMenu">
      <RouterLink :to="{ name: 'home' }">Home</RouterLink>
      <RouterLink :to="{ name: 'design' }">Design</RouterLink>
      <RouterLink :to="{ name: 'music' }">Music</RouterLink>
      <RouterLink :to="{ name: 'home', hash: '#about' }" aria-current-value="location">About</RouterLink>
      <RouterLink :to="{ path: $route.path, hash: '#contact' }" aria-current-value="location" class="nav-contact">
        Contact <IconArrow />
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
          <a href="mailto:keisekuchi18@gmail.com">メールで相談する <IconArrow /></a>
        </div>
      </div>
      <div class="footer-detail mono" lang="en">
        <span>kuick</span>
        <RouterLink :to="{ path: $route.path, hash: '#top' }">Back to top <IconArrow direction="up" /></RouterLink>
      </div>
    </div>
  </footer>

  <MusicPlayer ref="deck" :tracks="playableTracks" />
</template>
