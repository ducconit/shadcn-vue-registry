<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Loading03Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/vue'
import { cn } from '@/lib/utils'

const props = withDefaults(defineProps<{
  brandName?: string
  message?: string
  fullscreen?: boolean
  class?: HTMLAttributes['class']
}>(), {
  brandName: 'Acme Inc.',
  message: 'Preparing your workspace...',
  fullscreen: true,
})
</script>

<template>
  <div
    data-slot="loading-brand"
    role="status"
    aria-live="polite"
    aria-busy="true"
    :class="cn(
      'relative flex flex-col items-center justify-center overflow-hidden bg-background px-6 text-foreground',
      props.fullscreen ? 'fixed inset-0 z-50 min-h-svh w-full' : 'min-h-[540px] w-full',
      props.class,
    )"
  >
    <!-- Subtle architectural grid backdrop -->
    <div
      class="pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_40%,transparent_100%)]"
      style="background-image: linear-gradient(to right, color-mix(in oklch, var(--foreground) 7%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in oklch, var(--foreground) 7%, transparent) 1px, transparent 1px); background-size: 40px 40px;"
      aria-hidden="true"
    />

    <div class="relative flex flex-col items-center gap-6">
      <!-- Brand emblem with dual concentric pulse rings -->
      <div class="relative flex size-24 items-center justify-center">
        <span
          class="absolute inset-0 rounded-3xl border border-foreground/15 animate-ping motion-reduce:animate-none"
          style="animation-duration: 2.2s;"
          aria-hidden="true"
        />
        <span
          class="absolute inset-2 rounded-2xl bg-muted/70 animate-pulse motion-reduce:animate-none"
          aria-hidden="true"
        />
        <div class="relative flex size-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
          <slot name="logo">
            <svg viewBox="0 0 24 24" fill="none" class="size-7" aria-hidden="true">
              <line x1="16.2" y1="6.8" x2="7.8" y2="17.2" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" />
              <line x1="17.4" y1="12.4" x2="13.2" y2="17.6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" opacity="0.55" />
              <line x1="6.5" y1="8.6" x2="10" y2="8.6" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" />
            </svg>
          </slot>
        </div>
      </div>

      <div class="flex flex-col items-center gap-2 text-center">
        <p class="m-0 text-base font-semibold tracking-tight text-foreground">
          {{ props.brandName }}
        </p>
        <div class="flex items-center gap-2 text-xs text-muted-foreground">
          <HugeiconsIcon
            :icon="Loading03Icon"
            :stroke-width="2"
            class="size-3.5 animate-spin motion-reduce:animate-none"
          />
          <span>{{ props.message }}</span>
        </div>
      </div>

      <slot />
    </div>
  </div>
</template>
