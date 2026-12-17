<script setup>
defineProps({ direction: { type: String, default: 'diagonal' } })
const paths = {
  diagonal: 'M4 16 16 4M5 4h11v11',
  up: 'M10 18V2M3 9l7-7 7 7',
  down: 'M10 2v16M3 11l7 7 7-7',
  left: 'M18 10H2M9 3l-7 7 7 7',
}
</script>

<template>
  <svg width="1em" height="1em" viewBox="0 0 20 20" fill="none" stroke="currentColor"
    stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
    style="vertical-align: -0.12em; flex: none">
    <path :d="paths[direction]" />
  </svg>
</template>
