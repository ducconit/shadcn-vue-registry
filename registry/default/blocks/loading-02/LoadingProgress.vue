<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { computed } from 'vue'
import { cn } from '@/lib/utils'

const props = withDefaults(defineProps<{
  title?: string
  message?: string
  progress?: number
  fullscreen?: boolean
  class?: HTMLAttributes['class']
}>(), {
  title: 'Loading workspace',
  message: 'Fetching modules and settings...',
  progress: undefined,
  fullscreen: true,
})

const isDeterminate = computed(() => typeof props.progress === 'number' && Number.isFinite(props.progress))

const clampedProgress = computed(() => {
  if (!isDeterminate.value)
    return 0
  return Math.max(0, Math.min(100, Math.round(props.progress!)))
})
</script>

<template>
  <div
    data-slot="loading-progress"
    role="status"
    aria-live="polite"
    aria-busy="true"
    :class="cn(
      'flex flex-col items-center justify-center bg-background px-6 text-foreground',
      props.fullscreen ? 'fixed inset-0 z-50 min-h-svh w-full' : 'min-h-[540px] w-full',
      props.class,
    )"
  >
    <div class="flex w-full max-w-sm flex-col gap-5">
      <div class="flex items-center gap-3">
        <div class="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-foreground shadow-xs">
          <slot name="logo">
            <svg viewBox="0 0 24 24" fill="none" class="size-5" aria-hidden="true">
              <line x1="16.2" y1="6.8" x2="7.8" y2="17.2" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" />
              <line x1="17.4" y1="12.4" x2="13.2" y2="17.6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" opacity="0.55" />
              <line x1="6.5" y1="8.6" x2="10" y2="8.6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" />
            </svg>
          </slot>
        </div>
        <div class="flex min-w-0 flex-1 flex-col gap-0.5">
          <p class="m-0 truncate text-sm font-semibold tracking-tight text-foreground">
            {{ props.title }}
          </p>
          <p class="m-0 truncate text-xs text-muted-foreground">
            {{ props.message }}
          </p>
        </div>
        <span
          v-if="isDeterminate"
          class="shrink-0 font-mono text-xs font-medium tabular-nums text-foreground"
        >
          {{ clampedProgress }}%
        </span>
      </div>

      <div
        role="progressbar"
        :aria-valuenow="isDeterminate ? clampedProgress : undefined"
        aria-valuemin="0"
        aria-valuemax="100"
        :aria-label="props.title"
        class="relative h-1.5 w-full overflow-hidden rounded-full bg-muted"
      >
        <div
          v-if="isDeterminate"
          class="h-full rounded-full bg-primary transition-[width] duration-200 ease-out"
          :style="{ width: `${clampedProgress}%` }"
        />
        <div
          v-else
          class="loading-indeterminate-bar absolute inset-y-0 w-1/3 rounded-full bg-primary motion-reduce:w-full motion-reduce:animate-pulse"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
@keyframes loading-slide {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(400%);
  }
}

.loading-indeterminate-bar {
  animation: loading-slide 1.4s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}
</style>
