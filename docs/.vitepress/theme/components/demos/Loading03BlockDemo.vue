<script setup lang="ts">
import { ref } from 'vue'
import { LoadingMinimal } from '@/registry/default/blocks/loading-03'

const variant = ref<'dots' | 'spinner'>('dots')
</script>

<template>
  <div class="relative min-h-[540px] w-full overflow-hidden bg-background">
    <!-- Underlying mock workspace content to showcase glass blur -->
    <div class="flex flex-col gap-4 p-6 opacity-80" aria-hidden="true">
      <div class="flex items-center justify-between">
        <div class="h-6 w-48 rounded-md bg-muted" />
        <div class="h-8 w-28 rounded-lg bg-primary/15" />
      </div>
      <div class="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div v-for="i in 3" :key="i" class="flex flex-col gap-2 rounded-xl border border-border bg-card p-5">
          <div class="h-3 w-20 rounded bg-muted" />
          <div class="h-7 w-28 rounded bg-foreground/15" />
          <div class="h-3 w-32 rounded bg-muted" />
        </div>
      </div>
      <div class="h-72 rounded-xl border border-border bg-card p-5">
        <div class="flex flex-col gap-3">
          <div v-for="i in 6" :key="i" class="h-8 rounded-lg bg-muted/70" />
        </div>
      </div>
    </div>

    <LoadingMinimal
      :fullscreen="false"
      :variant="variant"
      label="Syncing changes..."
      description="This will only take a moment."
      class="absolute inset-0 min-h-full"
    />

    <!-- Demo mode toggle -->
    <div class="absolute top-4 right-4 z-10 inline-flex items-center gap-0.5 rounded-lg border border-border bg-background/95 p-0.5 shadow-xs">
      <button
        type="button"
        :class="[
          'rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
          variant === 'dots' ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:text-foreground',
        ]"
        @click="variant = 'dots'"
      >
        Dots
      </button>
      <button
        type="button"
        :class="[
          'rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
          variant === 'spinner' ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:text-foreground',
        ]"
        @click="variant = 'spinner'"
      >
        Spinner
      </button>
    </div>
  </div>
</template>
