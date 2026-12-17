<script setup>
import { capture, enabled, mode, blocked, changePreference } from './analytics.js'
import IconArrow from './components/icons/IconArrow.vue'
import { ref, provide } from 'vue'
import MusicPlayer from './components/MusicPlayer.vue'
import { playableTracks } from './data/music.js'

const privacySignal = navigator.globalPrivacyControl || navigator.doNotTrack === '1'
const notice = ref(mode)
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
  <div v-if="notice" class="notice" role="status">
    <span v-if="notice === 'exclude'">このブラウザからのアクセスを集計対象から外しました。</span>
    <span v-else-if="notice === 'preview'">このタブは計測対象外です。</span>
    <span v-else>設定を保存できなかったため、今のページだけ計測を停止しました。</span>
    <button type="button" @click="notice = null">閉じる</button>
  </div>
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
      <RouterLink :to="{ path: $route.path, hash: '#contact' }" aria-current-value="location" class="nav-contact" @click="capture('contact_clicked')">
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
          <a @click="capture('email_clicked')" href="mailto:keisekuchi18@gmail.com">メールで相談する <IconArrow /></a>
        </div>
      </div>
      <div class="footer-detail mono" lang="en">
        <span>kuick</span>
        <details v-if="enabled" class="privacy" lang="ja">
          <summary lang="en">Privacy</summary>
          <p>サイト改善のため、PostHogを利用しています。</p>
          <button type="button" @click="changePreference" :disabled="!!privacySignal">{{ privacySignal ? 'ブラウザの設定で無効' : blocked() ? '計測を有効にする' : '計測を停止する' }}</button>
        </details>
        <RouterLink :to="{ path: $route.path, hash: '#top' }">Back to top <IconArrow direction="up" /></RouterLink>
      </div>
    </div>
  </footer>

  <MusicPlayer ref="deck" :tracks="playableTracks" />
</template>

<style scoped>
.notice {display:flex; align-items:center; justify-content:center; gap:16px; padding:8px 18px; background:var(--ink); color:var(--paper); font-size:13px; line-height:1.6}
.notice button {flex:none; padding:10px; color:inherit; background:none; border:0; text-decoration:underline; cursor:pointer}

.privacy {max-width: 30em; font: 12px/1.7 var(--sans); padding: 10px 0}
.privacy summary, .privacy button {cursor: pointer}
.privacy summary {list-style: none; font: 600 11px/24px var(--mono); letter-spacing: .065em}
.privacy summary::-webkit-details-marker {display: none}
.privacy summary:hover, .privacy[open] summary {text-decoration: underline; text-underline-offset: 4px}
.privacy button {background: none; color: inherit; text-decoration: underline; border: none; padding: 8px 0}
.privacy[open] {min-width: 100%; order: 3}
.footer-detail:has(.privacy[open]) {flex-wrap: wrap}
</style>
