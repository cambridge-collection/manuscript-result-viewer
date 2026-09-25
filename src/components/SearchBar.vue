<script lang="ts" setup>
import { computed, defineAsyncComponent, ref, watch } from 'vue';
import { useRoute, useRouter, type LocationQueryRaw } from 'vue-router';
import { _get_first_value } from '@/lib/utils';

const VirtualKeyboard = defineAsyncComponent(() =>
  import('./VirtualKeyboard.vue')
);

const route = useRoute()
const router = useRouter()

const current_type = computed<string | null>(() => _get_first_value(route.query.type ?? null))

const type_placeholders: Record<string, string> = {
  manuscript: 'Search manuscripts...',
  person: 'Search people/organisations...',
  work: 'Search works...',
  place: 'Search places...',
}

const is_home = computed<boolean>(() => route.name === 'home')

const placeholder = computed<string>(() =>
  is_home.value
    ? 'Search...'
    : (current_type.value && type_placeholders[current_type.value]) || 'Search manuscripts...'
)

function current_keyword(): string {
  const value = route.query.keyword
  return Array.isArray(value) ? value.filter(Boolean).join(' ') : (value ?? '')
}

const term = ref<string>(current_keyword())

watch(() => route.query.keyword, () => { term.value = current_keyword() })

function onSubmit(): void {
  const query: LocationQueryRaw = { page: 1 }
  if (current_type.value) query.type = current_type.value
  const text = term.value.trim()
  if (text) query.keyword = text
  router.push({ name: 'search', query })
}
</script>

<template>
  <div class="campl-row campl-page-header">
    <div class="campl-wrap clearfix campl-page-sub-title campl-recessed-sub-title">
      <div class="campl-content-container">
        <form @submit.prevent="onSubmit" accept-charset="UTF-8" class="global_search">
          <div class="form-text">
            <virtual-keyboard :placeholder="placeholder" v-model:keyword="term" :name="'keyword'"/>
          </div>
          <input type="submit" value="Search" class="form-submit campl-btn campl-primary-cta"/>
          <div class="advanced-search">
            <div><router-link :to="{ name: 'advanced-search'}" class="campl-secondary-cta">advanced search ›</router-link></div>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style>

.global_search {display:flex; gap: 0.5rem;align-items: baseline;}

.form-text{flex:1 1 auto}

.advanced-search {
  display: inline-block;
  padding-left: 1.5rem;}
.global_search input {margin-bottom:0}
.global_search .form-text {height: 2rem;}

@media (max-width: 767px) {
  .global_search {flex-wrap: wrap;}
  .global_search .form-text {flex-basis: 100%; height: auto;}
  .advanced-search {padding-left: 0.5rem;}
}
</style>
