<script setup>
import { works } from '../data/works.js'
import { music } from '../data/music.js'

const liveTicks = works.find(work => work.slug === 'liveticks')
const messaging = works.find(work => work.slug === 'messaging-app')
const album = music.find(release => release.slug === 'theartofloving')
const moreDesign = ['toi-lp-design', 'network-operations'].map(slug =>
  works.find(work => work.slug === slug),
)
</script>

<template>
  <section class="hero" aria-labelledby="hero-title">
    <h1 id="hero-title" lang="en">Design<span class="hero-accent">&amp; Sound.</span></h1>
    <div class="hero-intro">
      <p class="byline" lang="en">UI/UX Design &amp; Music Production</p>
      <p class="intro-copy">プロダクトの体験を設計し、<br>音楽とアートワークをつくる。</p>
      <RouterLink class="text-link" :to="{ name: 'home', hash: '#work' }">作品を見る <span aria-hidden="true">↓</span></RouterLink>
    </div>
  </section>

  <section id="work" class="work" aria-labelledby="work-title">
    <div class="section-heading">
      <h2 id="work-title" lang="en">Selected work</h2>
    </div>

    <div class="featured-grid">
      <article class="project">
        <RouterLink :to="{ name: liveTicks.slug }" class="cover" :aria-label="'ケースを見る ' + liveTicks.title">
          <img :src="liveTicks.image" :width="liveTicks.imageWidth" :height="liveTicks.imageHeight" alt="">
          <span class="cover-action">ケースを見る <span aria-hidden="true">↗</span></span>
        </RouterLink>
        <div class="project-info">
          <p class="mono project-type" lang="en">{{ liveTicks.category }}</p>
          <h3 lang="en">{{ liveTicks.title }}</h3>
          <p class="project-description">{{ liveTicks.description }}</p>
        </div>
      </article>

      <article class="project">
        <RouterLink :to="{ name: 'release-' + album.slug }" class="cover cover-music" :aria-label="'制作クレジット ' + album.title">
          <img src="/music/the-art-of-loving-cover.jpg" width="1060" height="1060" alt="">
          <span class="cover-action">制作クレジット <span aria-hidden="true">↗</span></span>
        </RouterLink>
        <div class="project-info">
          <p class="mono project-type" lang="en">ALBUM PRODUCTION · ARTWORK</p>
          <h3 lang="en">{{ album.title }}</h3>
          <p class="project-description">{{ album.artist }}のアルバム。音楽プロデュース、ビート制作、アートワークを担当。</p>
        </div>
      </article>
    </div>

    <article class="project project-summary">
      <img
        :src="messaging.image"
        :width="messaging.imageWidth"
        :height="messaging.imageHeight"
        :alt="messaging.imageAlt"
        loading="lazy"
      >
      <div>
        <p class="mono project-type" lang="en">{{ messaging.category }}</p>
        <h3>{{ messaging.title }}</h3>
        <p class="project-description">{{ messaging.description }}</p>
        <RouterLink class="text-link" :to="{ name: messaging.slug }">ケースを見る <span aria-hidden="true">↗</span></RouterLink>
      </div>
    </article>

    <section class="more-design" aria-labelledby="more-design-title">
      <div class="section-heading">
        <h2 id="more-design-title" lang="en">More design work</h2>
      </div>
      <div class="more-design-grid">
        <article v-for="work in moreDesign" :key="work.slug" class="project">
          <RouterLink :to="{ name: work.slug }" class="cover more-cover" :aria-label="'ケースを見る ' + work.title">
            <img :src="work.image" :width="work.imageWidth" :height="work.imageHeight" loading="lazy" alt="">
            <span class="cover-action">ケースを見る <span aria-hidden="true">↗</span></span>
          </RouterLink>
          <div class="project-info">
            <p class="mono project-type" lang="en">{{ work.category }}</p>
            <h3 :lang="work.language">{{ work.title }}</h3>
            <p class="project-description">{{ work.description }}</p>
          </div>
        </article>
      </div>
      <nav aria-label="作品の一覧" class="work-index" lang="en">
        <RouterLink :to="{ name: 'design' }">All design work <span aria-hidden="true">↗</span></RouterLink>
        <RouterLink :to="{ name: 'design', hash: '#graphic' }">Graphic design <span aria-hidden="true">↗</span></RouterLink>
        <RouterLink :to="{ name: 'music' }">All music <span aria-hidden="true">↗</span></RouterLink>
      </nav>
    </section>
  </section>

  <section id="about" class="about" aria-labelledby="about-title">
    <div class="section-heading">
      <h2 id="about-title" lang="en">About</h2>
      <span class="mono" lang="en">TOKYO, JAPAN</span>
    </div>
    <div class="about-layout">
      <img class="portrait" src="/portrait.jpg" width="547" height="660" loading="lazy" alt="kuick">
      <div class="about-copy">
        <p class="about-name" lang="en">kuick</p>
        <p>東京を拠点に活動するUI/UXデザイナー、音楽プロデューサー。プロダクトでは、ユーザーの違和感をリサーチで捉え、価値提案と画面設計に落とし込みます。音楽では、ビート制作、ミックス、アートワークを手がけています。</p>
        <div class="disciplines">
          <div><h3 lang="en">Design</h3><p>UXリサーチ / UI・体験設計 / プロトタイピング</p></div>
          <div><h3 lang="en">Music</h3><p>プロデュース / ビート制作 / ミックス / アートワーク</p></div>
        </div>
      </div>
    </div>
  </section>
</template>
