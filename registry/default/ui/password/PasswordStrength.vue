<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import type { PasswordStrengthLevel } from './context'
import { computed } from 'vue'
import { cn } from '@/lib/utils'
import { DEFAULT_STRENGTH_LABELS, usePasswordContext } from './context'

const props = withDefaults(defineProps<{
  showLabel?: boolean
  labels?: Record<PasswordStrengthLevel, string>
  class?: HTMLAttributes['class']
}>(), {
  showLabel: true,
})

const ctx = usePasswordContext('PasswordStrength')

const score = computed(() => ctx.strength.value.score)

const labelText = computed(() => {
  const map = props.labels ?? DEFAULT_STRENGTH_LABELS
  return map[score.value]
})

const barColorClass = computed(() => {
  switch (score.value) {
    case 1:
      return 'bg-password-weak'
    case 2:
      return 'bg-password-fair'
    case 3:
      return 'bg-password-good'
    case 4:
      return 'bg-password-strong'
    default:
      return 'bg-muted'
  }
})

const textColorClass = computed(() => {
  switch (score.value) {
    case 1:
      return 'text-password-weak'
    case 2:
      return 'text-password-fair'
    case 3:
      return 'text-password-good'
    case 4:
      return 'text-password-strong'
    default:
      return 'text-muted-foreground'
  }
})
</script>

<template>
  <div data-slot="password-strength" :class="cn('flex flex-col gap-1.5', props.class)">
    <div
      role="progressbar"
      :aria-valuenow="score"
      aria-valuemin="0"
      aria-valuemax="4"
      :aria-label="`Password strength: ${labelText}`"
      class="grid grid-cols-4 gap-1.5"
    >
      <div
        v-for="segment in 4"
        :key="segment"
        :class="cn(
          'h-1.5 rounded-full transition-colors duration-200',
          segment <= score ? barColorClass : 'bg-muted',
        )"
      />
    </div>
    <div v-if="props.showLabel" class="flex items-center justify-between text-xs">
      <span class="text-muted-foreground">Password strength</span>
      <span :class="cn('font-medium', textColorClass)">
        {{ score === 0 ? 'Enter password' : labelText }}
      </span>
    </div>
  </div>
</template>
