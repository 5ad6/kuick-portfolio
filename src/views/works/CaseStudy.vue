<script setup>
import Liveticks from './Liveticks.vue'

defineProps({
  work: { type: Object, required: true },
})
</script>

<template>
  <article class="inner-page detail-page">
    <RouterLink class="text-link back-link" :to="{ name: 'design' }">
      <span aria-hidden="true">←</span> Design一覧
    </RouterLink>

    <header class="page-intro">
      <p class="mono project-type" lang="en">{{ work.category }}</p>
      <h1 :lang="work.language" :class="{ 'case-title-ja': !work.language }">{{ work.title }}</h1>
      <p v-if="work.introduction">{{ work.introduction }}</p>
      <a v-if="work.url" class="text-link" :href="work.url" target="_blank" rel="noopener noreferrer">
        公開サイトを見る <span aria-hidden="true">↗</span>
      </a>
    </header>

    <img
      v-if="work.image"
      class="case-hero"
      :src="work.image"
      :alt="work.imageAlt"
      :width="work.imageWidth"
      :height="work.imageHeight"
    >

    <dl class="case-details">
      <div v-for="detail in work.details" :key="detail.label">
        <dt>{{ detail.label }}</dt>
        <dd>{{ detail.text }}</dd>
      </div>
    </dl>

    <Liveticks v-if="work.slug === 'liveticks'" />
  </article>
</template>
