import type { RouteRecordRaw } from 'vue-router';
import { show_homepage } from '@/featureFlags'

const home_route: RouteRecordRaw = show_homepage
  ? { path: '/', name: 'home', component: () => import('../pages/HomePage.vue') }
  : { path: '/', redirect: { name: 'search', query: { sort: 'title' } } }

const routes: Array<RouteRecordRaw> = [
  home_route,
  {
    path: '/search',
    name: 'search',
    component: () => import('../components/ResultList.vue'),
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../pages/AboutPage.vue'),
  },
  {
    path: '/advanced-search',
    name: 'advanced-search',
    component: () => import('../pages/AdvancedSearchPage.vue'),
  },
  // Pre-rendered as 404.html, which CloudFront serves for missing paths.
  {
    path: '/404',
    name: 'not-found',
    component: () => import('../pages/NotFoundPage.vue'),
  },
  // CloudFront serves 404.html at the missing path, so the router must match it there too or it blanks the page.
  {
    path: '/:pathMatch(.*)*',
    component: () => import('../pages/NotFoundPage.vue'),
  },
]

// ViteSSG builds the router from these; it owns the history mode.
export { routes }
