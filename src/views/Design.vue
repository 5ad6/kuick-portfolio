<script setup>
import IconArrow from '../components/icons/IconArrow.vue'
import { works } from '../data/works.js'
import { graphicDesign } from '../data/graphicDesign.js'
</script>

<template>
  <div class="inner-page">
    <header class="page-intro">
      <h1 lang="en">Design.</h1>
      <p>プロダクトの体験設計と、音楽を軸にしたグラフィック。</p>
    </header>

    <section aria-labelledby="product-title">
      <div class="section-heading"><h2 id="product-title" lang="en">Product design</h2></div>
      <div class="case-index">
        <RouterLink v-for="work in works" :key="work.slug" :to="{ name: work.slug }" class="case-index-link">
          <img v-if="work.image" :src="work.image" :width="work.imageWidth" :height="work.imageHeight" alt="">
          <div>
            <p class="mono project-type" lang="en">{{ work.category }}</p>
            <h3>{{ work.title }}</h3>
            <p class="project-description">{{ work.description }}</p>
          </div>
          <IconArrow class="case-list-arrow" />
        </RouterLink>
      </div>
    </section>

    <section id="graphic" class="gallery-section" aria-labelledby="graphic-title">
      <div class="section-heading"><h2 id="graphic-title" lang="en">Graphic design</h2></div>
      <div class="graphic-gallery">
        <figure v-for="item in graphicDesign" :key="item.image" class="graphic-item">
          <img :src="item.image" :alt="item.alt" :width="item.width" :height="item.height" loading="lazy">
        </figure>
      </div>
    </section>
  </div>
</template>
