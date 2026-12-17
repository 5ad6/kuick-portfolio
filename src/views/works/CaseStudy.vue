<script setup>
import IconArrow from '../../components/icons/IconArrow.vue'
import Liveticks from './Liveticks.vue'

defineProps({
  work: { type: Object, required: true },
})
</script>

<template>
  <article class="inner-page detail-page">
    <RouterLink class="text-link back-link" :to="{ name: 'design' }">
      <IconArrow direction="left" /> Design一覧
    </RouterLink>

    <header class="page-intro">
      <p class="mono project-type" lang="en">{{ work.category }}</p>
      <h1 class="case-title-ja">{{ work.title }}</h1>
      <a v-if="work.url" class="text-link" :href="work.url" target="_blank" rel="noopener noreferrer">
        公開サイトを見る <IconArrow />
      </a>
    </header>

    <figure v-if="work.image" class="case-hero">
      <img :src="work.image" :alt="work.imageAlt" :width="work.imageWidth" :height="work.imageHeight">
      <figcaption v-if="work.imageCaption">{{ work.imageCaption }}</figcaption>
    </figure>

    <dl class="case-details">
      <div>
        <dt>概要</dt>
        <dd>{{ work.description }}</dd>
      </div>
      <div v-for="fact in work.facts" :key="fact.label">
        <dt>{{ fact.label }}</dt>
        <dd>{{ fact.text }}</dd>
      </div>
      <div>
        <dt lang="en">Focus</dt>
        <dd>{{ work.focus }}</dd>
      </div>
      <div>
        <dt lang="en">Tags</dt>
        <dd><ul class="case-tags"><li v-for="tag in work.tags" :key="tag">{{ tag }}</li></ul></dd>
      </div>
    </dl>

    <Liveticks v-if="work.slug === 'liveticks'" />
  </article>
</template>
