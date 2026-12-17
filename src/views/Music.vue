<script setup>
import IconArrow from '../components/icons/IconArrow.vue'
import { music } from '../data/music.js'
</script>

<template>
  <div class="inner-page">
    <header class="page-intro">
      <h1 lang="en">Music.</h1>
      <p>kuick名義でのプロデュース、ビート制作、ミックス、アートワーク。</p>
    </header>
    <section aria-labelledby="releases">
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
              <IconArrow class="case-list-arrow" />
            </div>
          </RouterLink>
        </article>
      </div>
    </section>
  </div>
</template>
