import { createRouter, createWebHistory } from 'vue-router'
import { works } from './data/works.js'
import { music } from './data/music.js'
import Home from './views/Home.vue'
import Design from './views/Design.vue'
import Music from './views/Music.vue'
import CaseStudy from './views/works/CaseStudy.vue'
import MusicRelease from './views/works/MusicRelease.vue'

const router = createRouter({
  history: createWebHistory(),
  async scrollBehavior(to, from, savedPosition) {
    await document.fonts.ready
    if (savedPosition) return savedPosition
    if (to.hash) {
      return {
        el: to.hash,
        top: 20,
        behavior: to.path === from.path && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'smooth'
          : 'instant',
      }
    }
    return { top: 0 }
  },
  routes: [
    { path: '/', name: 'home', component: Home, meta: { title: 'Design & Sound' } },
    { path: '/design', name: 'design', component: Design, meta: { title: 'Design' } },
    { path: '/music', name: 'music', component: Music, meta: { title: 'Music' } },
    ...works.map(work => ({
      path: '/design/' + work.slug,
      name: work.slug,
      component: CaseStudy,
      props: { work },
      meta: { title: work.title },
    })),
    ...music.map(release => ({
      path: '/music/' + release.slug,
      name: 'release-' + release.slug,
      component: MusicRelease,
      props: { release },
      meta: { title: release.title },
    })),
    { path: '/music/yogiboys', redirect: { name: 'release-my-edison' } },
    { path: '/design/corporate-website', redirect: { name: 'toi-lp-design' } },
    { path: '/design/design-system', redirect: { name: 'toi-lp-design' } },
    { path: '/works', redirect: { name: 'design' } },
    {
      path: '/works/:slug',
      redirect: to => works.some(work => work.slug === to.params.slug)
        ? { name: to.params.slug }
        : { name: 'design' },
    },
    { path: '/design/:slug', redirect: { name: 'design' } },
  ],
})

router.afterEach((to) => {
  document.title = to.meta.title ? 'kuick — ' + to.meta.title : 'kuick'
})

export default router
