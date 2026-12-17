<script setup>
import IconArrow from '../../components/icons/IconArrow.vue'
defineProps({
  release: { type: Object, required: true },
})
</script>

<template>
  <article class="inner-page detail-page">
    <RouterLink class="text-link back-link" :to="{ name: 'music' }">
      <IconArrow direction="left" /> Music一覧
    </RouterLink>
    <div class="album-detail">
      <img :src="release.artwork" :alt="release.title + 'のジャケット'" width="600" height="600">
      <div>
        <header class="page-intro">
          <p class="mono project-type" lang="en">{{ release.category }}</p>
          <h1>{{ release.title }}</h1>
          <p>{{ release.artist }}</p>
        </header>
        <dl class="case-details">
          <div>
            <dt>制作クレジット</dt>
            <dd>kuick — {{ release.credit ?? release.category }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </article>
</template>
