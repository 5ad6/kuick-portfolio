<script setup>
import { capture } from '../analytics.js'
import IconArrow from '../components/icons/IconArrow.vue'
import { inject } from 'vue'
import Vinyl from '../components/Vinyl.vue'
const deck = inject('deck')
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
  <section class="stage" aria-labelledby="hero-title">
    <div class="sleeve">
      <p class="mono edition" lang="en"><i></i> KUICK &nbsp; / &nbsp; TOKYO, JP</p>
      <h1 id="hero-title" lang="en">Design<br><em>&amp; Sound<span>.</span></em></h1>
      <p class="roles" lang="en">UI/UX Designer &amp; Music Producer</p>
      <p class="tagline">使うものから、心に残るものまで。<br>デザインと音楽で、体験をつくる。</p>
    </div>
    <Vinyl v-if="deck" :playing="deck.playing" :track="deck.track" @toggle="capture('vinyl_clicked', { action: deck.playing ? 'pause' : 'play' }); deck.togglePlayback()" />
  </section>

  <section id="work" class="work" aria-labelledby="work-title">
    <div class="section-heading">
      <h2 id="work-title" lang="en">Selected work</h2><span class="mono" lang="en">01 — 05 &nbsp; <IconArrow direction="down" /></span>
    </div>

    <div class="featured-grid">
      <article class="project">
        <RouterLink :to="{ name: liveTicks.slug }" class="project-link" aria-labelledby="home-liveticks-title">
          <div class="cover">
            <img :src="liveTicks.image" :width="liveTicks.imageWidth" :height="liveTicks.imageHeight" alt="">
          </div>
          <div class="project-info">
            <p class="mono project-type" lang="en">{{ liveTicks.category }}</p>
            <div class="project-title-row">
              <h3 id="home-liveticks-title" class="project-title-ja">{{ liveTicks.title }}</h3>
              <IconArrow class="case-list-arrow" />
            </div>
            <p class="project-description">{{ liveTicks.description }}</p>
          </div>
        </RouterLink>
      </article>

      <article class="project">
        <RouterLink :to="{ name: 'release-' + album.slug }" class="project-link" aria-labelledby="home-album-title">
          <div class="cover cover-music">
            <img src="/music/the-art-of-loving-cover.jpg" width="1060" height="1060" alt="">
          </div>
          <div class="project-info">
            <p class="mono project-type" lang="en">ALBUM PRODUCTION · ARTWORK</p>
            <div class="project-title-row">
              <h3 id="home-album-title" lang="en">{{ album.title }}</h3>
              <IconArrow class="case-list-arrow" />
            </div>
            <p class="project-description">{{ album.artist }}のアルバム。音楽プロデュース、ビート制作、アートワークを担当。</p>
          </div>
        </RouterLink>
      </article>
    </div>

    <article class="project">
      <RouterLink :to="{ name: messaging.slug }" class="project-link project-summary" aria-labelledby="home-rcs-title">
        <img
          :src="messaging.image"
          :width="messaging.imageWidth"
          :height="messaging.imageHeight"
          :alt="messaging.imageAlt"
          loading="lazy"
        >
        <div>
          <p class="mono project-type" lang="en">{{ messaging.category }}</p>
          <div class="project-title-row">
            <h3 id="home-rcs-title">{{ messaging.title }}</h3>
            <IconArrow class="case-list-arrow" />
          </div>
          <p class="project-description">{{ messaging.description }}</p>
        </div>
      </RouterLink>
    </article>

    <section class="more-design" aria-labelledby="more-design-title">
      <div class="section-heading">
        <h2 id="more-design-title" lang="en">More design work</h2>
      </div>
      <div class="more-design-grid">
        <article v-for="work in moreDesign" :key="work.slug" class="project">
          <RouterLink :to="{ name: work.slug }" class="project-link" :aria-labelledby="'home-' + work.slug + '-title'">
            <div class="cover more-cover">
              <img :src="work.image" :width="work.imageWidth" :height="work.imageHeight" loading="lazy" alt="">
            </div>
            <div class="project-info">
              <p class="mono project-type" lang="en">{{ work.category }}</p>
              <div class="project-title-row">
                <h3 :id="'home-' + work.slug + '-title'">{{ work.title }}</h3>
                <IconArrow class="case-list-arrow" />
              </div>
              <p class="project-description">{{ work.description }}</p>
            </div>
          </RouterLink>
        </article>
      </div>
      <nav aria-label="作品の一覧" class="work-index" lang="en">
        <RouterLink :to="{ name: 'design' }">All design work <IconArrow /></RouterLink>
        <RouterLink :to="{ name: 'design', hash: '#graphic' }">Graphic design <IconArrow /></RouterLink>
        <RouterLink :to="{ name: 'music' }">All music <IconArrow /></RouterLink>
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
          <div><h3 lang="en">Music</h3><p>プロデュース / ビート制作 / レコーディング / ミックス / マスタリング / アートワーク</p></div>
        </div>
      </div>
    </div>
  </section>
</template>
