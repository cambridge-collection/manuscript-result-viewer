<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>
<template>
  <div class="campl-row campl-content campl-recessed-content">
    <div class="campl-wrap clearfix">
    <div id="block-system-main" class="block block-system">
    <div class="campl-content-container">
      <h1>Page not found</h1>
      <p>Sorry, we couldn't find the page you were looking for.</p>
      <p>You can:</p>
      <ul>
        <li><RouterLink :to="{ name: 'search' }">search the catalogue</RouterLink> for a manuscript by shelfmark, title or keyword</li>
        <li>use <RouterLink :to="{ name: 'advanced-search' }">advanced search</RouterLink> to search specific fields</li>
        <li>go to the <RouterLink to="/">home page</RouterLink></li>
      </ul>
    </div>
  </div>
    </div>
  </div>
</template>

<style>
#block-system-main {line-height:1.5}
</style>
