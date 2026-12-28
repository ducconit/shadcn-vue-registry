<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Loading02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/vue'
import { cn } from '@/lib/utils'

const props = withDefaults(defineProps<{
  label?: string
  description?: string
  variant?: 'dots' | 'spinner'
  blur?: boolean
  fullscreen?: boolean
  class?: HTMLAttributes['class']
}>(), {
  label: 'Loading...',
  variant: 'dots',
  blur: true,
  fullscreen: true,
})
</script>

<template>
  <div
    data-slot="loading-minimal"
    role="status"
    aria-live="polite"
    aria-busy="true"
    :class="cn(
      'flex flex-col items-center justify-center gap-3 px-6 text-foreground',
      props.blur ? 'bg-background/80 backdrop-blur-sm' : 'bg-background/95',
      props.fullscreen ? 'fixed inset-0 z-50 min-h-svh w-full' : 'min-h-[540px] w-full',
      props.class,
    )"
  >
    <div v-if="props.variant === 'spinner'" class="flex items-center justify-center">
      <HugeiconsIcon
        :icon="Loading02Icon"
        :stroke-width="2"
        class="size-7 animate-spin text-foreground motion-reduce:animate-none"
      />
    </div>
    <div v-else class="flex items-center gap-1.5" aria-hidden="true">
      <span class="size-2 rounded-full bg-foreground animate-bounce motion-reduce:animate-none" style="animation-delay: 0ms;" />
      <span class="size-2 rounded-full bg-foreground animate-bounce motion-reduce:animate-none" style="animation-delay: 140ms;" />
      <span class="size-2 rounded-full bg-foreground animate-bounce motion-reduce:animate-none" style="animation-delay: 280ms;" />
    </div>

    <div class="flex flex-col items-center gap-1 text-center">
      <p class="m-0 text-sm font-medium text-foreground">
        {{ props.label }}
      </p>
      <p v-if="props.description" class="m-0 text-xs text-muted-foreground">
        {{ props.description }}
      </p>
    </div>
  </div>
</template>
