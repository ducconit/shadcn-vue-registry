<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

const props = withDefaults(defineProps<{
  showSidebar?: boolean
  fullscreen?: boolean
  class?: HTMLAttributes['class']
}>(), {
  showSidebar: true,
  fullscreen: true,
})
</script>

<template>
  <div
    data-slot="loading-skeleton"
    role="status"
    aria-live="polite"
    aria-busy="true"
    aria-label="Loading application layout"
    :class="cn(
      'flex w-full overflow-hidden bg-background text-foreground',
      props.fullscreen ? 'fixed inset-0 z-50 min-h-svh' : 'min-h-[600px]',
      props.class,
    )"
  >
    <!-- Sidebar skeleton -->
    <aside
      v-if="props.showSidebar"
      class="hidden w-60 shrink-0 flex-col gap-6 border-r border-border bg-sidebar p-4 md:flex"
    >
      <!-- Brand -->
      <div class="flex items-center gap-2.5 px-1">
        <Skeleton class="size-8 rounded-lg" />
        <div class="flex flex-1 flex-col gap-1.5">
          <Skeleton class="h-3.5 w-24" />
          <Skeleton class="h-2.5 w-16" />
        </div>
      </div>

      <!-- Nav group 1 -->
      <div class="flex flex-col gap-2">
        <Skeleton class="mb-1 h-2.5 w-14" />
        <Skeleton v-for="i in 4" :key="`nav-${i}`" class="h-8 w-full rounded-lg" />
      </div>

      <!-- Nav group 2 -->
      <div class="flex flex-col gap-2">
        <Skeleton class="mb-1 h-2.5 w-16" />
        <Skeleton v-for="i in 3" :key="`proj-${i}`" class="h-8 w-full rounded-lg" />
      </div>
    </aside>

    <!-- Main column -->
    <div class="flex min-w-0 flex-1 flex-col">
      <!-- Header skeleton -->
      <header class="flex h-14 shrink-0 items-center justify-between gap-4 border-b border-border px-4">
        <div class="flex items-center gap-2.5">
          <Skeleton class="size-7 rounded-md" />
          <Skeleton class="hidden h-3.5 w-28 sm:block" />
          <Skeleton class="h-3.5 w-20" />
        </div>
        <div class="flex items-center gap-2">
          <Skeleton class="hidden h-8 w-40 rounded-lg sm:block" />
          <Skeleton class="size-8 rounded-lg" />
          <Skeleton class="size-8 rounded-lg" />
          <div class="flex items-center gap-2 pl-1">
            <Skeleton class="size-7 rounded-full" />
            <div class="hidden flex-col gap-1 sm:flex">
              <Skeleton class="h-3 w-16" />
              <Skeleton class="h-2.5 w-24" />
            </div>
          </div>
        </div>
      </header>

      <!-- Content skeleton -->
      <main class="flex flex-1 flex-col gap-4 p-4">
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div
            v-for="i in 3"
            :key="`kpi-${i}`"
            class="flex flex-col gap-3 rounded-xl border border-border bg-card p-5"
          >
            <Skeleton class="h-3 w-24" />
            <Skeleton class="h-7 w-28" />
            <Skeleton class="h-3 w-36" />
          </div>
        </div>

        <div class="flex flex-1 flex-col gap-4 rounded-xl border border-border bg-card p-5">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div class="flex flex-col gap-1.5">
              <Skeleton class="h-4 w-40" />
              <Skeleton class="h-3 w-56" />
            </div>
            <Skeleton class="h-8 w-28 rounded-lg" />
          </div>
          <div class="flex flex-col gap-3 pt-2">
            <Skeleton v-for="i in 6" :key="`row-${i}`" class="h-10 w-full rounded-lg" />
          </div>
        </div>
      </main>
    </div>
  </div>
</template>
