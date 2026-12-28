<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { Cancel01Icon, Tick02Icon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/vue'
import { cn } from '@/lib/utils'
import { usePasswordContext } from './context'

const props = defineProps<{
  class?: HTMLAttributes['class']
}>()

const ctx = usePasswordContext('PasswordRequirements')
</script>

<template>
  <ul
    data-slot="password-requirements"
    aria-live="polite"
    :class="cn('flex flex-col gap-1.5 text-xs', props.class)"
  >
    <li
      v-for="rule in ctx.requirements.value"
      :key="rule.id"
      :data-met="rule.met || undefined"
      :class="cn(
        'flex items-center gap-2 transition-colors',
        rule.met ? 'text-foreground' : 'text-muted-foreground',
      )"
    >
      <span
        :class="cn(
          'inline-flex size-4 shrink-0 items-center justify-center',
          rule.met ? 'text-password-strong' : 'text-muted-foreground',
        )"
        aria-hidden="true"
      >
        <slot v-if="rule.met" name="met-icon">
          <HugeiconsIcon :icon="Tick02Icon" :stroke-width="2" class="size-3.5" />
        </slot>
        <slot v-else name="unmet-icon">
          <HugeiconsIcon :icon="Cancel01Icon" :stroke-width="2" class="size-3.5" />
        </slot>
      </span>
      <span>{{ rule.label }}</span>
    </li>
  </ul>
</template>
