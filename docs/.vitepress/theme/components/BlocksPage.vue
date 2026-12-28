<script setup lang="ts">
import { computed, ref } from 'vue'
import BlockViewer from './BlockViewer.vue'
import { BLOCKS_LIST } from './demos/blocks'

const activeCategory = ref<string>('all')

const categories = computed(() => {
  const set = new Set<string>()
  for (const b of BLOCKS_LIST) {
    for (const c of b.categories) {
      set.add(c)
    }
  }
  return ['all', ...Array.from(set)]
})

const filteredBlocks = computed(() => {
  if (activeCategory.value === 'all')
    return BLOCKS_LIST
  return BLOCKS_LIST.filter(b => b.categories.includes(activeCategory.value))
})

function formatCategory(cat: string) {
  return cat === 'all' ? 'All Blocks' : cat.charAt(0).toUpperCase() + cat.slice(1)
}
</script>

<template>
  <div class="vp-raw min-h-screen bg-background text-foreground">
    <!-- Header -->
    <section class="border-b border-border">
      <div class="mx-auto flex w-full flex-col gap-5 px-6 py-12 sm:py-16 lg:px-10">
        <div class="flex flex-col gap-2">
          <h1 class="m-0 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Building Blocks for shadcn-vue
          </h1>
          <p class="m-0 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Clean, responsive Vue 3 blocks with HugeIcons defaults. Preview across Desktop, Tablet, and Mobile, inspect the complete file tree, or install in one command.
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Filter blocks by category">
          <button
            v-for="cat in categories"
            :key="cat"
            type="button"
            role="tab"
            :aria-selected="activeCategory === cat"
            :class="[
              'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
              activeCategory === cat
                ? 'border-transparent bg-primary text-primary-foreground'
                : 'border-border bg-background text-muted-foreground hover:bg-accent hover:text-foreground',
            ]"
            @click="activeCategory = cat"
          >
            {{ formatCategory(cat) }}
          </button>
        </div>
      </div>
    </section>

    <!-- Block Viewers -->
    <section class="mx-auto flex w-full flex-col gap-14 px-6 py-10 lg:px-10">
      <BlockViewer
        v-for="block in filteredBlocks"
        :key="block.name"
        :block="block.name"
      />
    </section>
  </div>
</template>
