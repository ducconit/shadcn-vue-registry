<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { ViewIcon, ViewOffSlashIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/vue'
import { InputGroupButton } from '@/components/ui/input-group'
import { cn } from '@/lib/utils'
import { usePasswordContext } from './context'

const props = withDefaults(defineProps<{
  showLabel?: string
  hideLabel?: string
  tabindex?: number
  class?: HTMLAttributes['class']
}>(), {
  showLabel: 'Show password',
  hideLabel: 'Hide password',
  tabindex: -1,
})

const ctx = usePasswordContext('PasswordToggle')
</script>

<template>
  <InputGroupButton
    data-slot="password-toggle"
    type="button"
    size="icon-xs"
    :tabindex="props.tabindex"
    :disabled="ctx.disabled.value"
    :aria-label="ctx.visible.value ? props.hideLabel : props.showLabel"
    :aria-pressed="ctx.visible.value"
    :class="cn(props.class)"
    @click="ctx.toggleVisibility"
  >
    <slot v-if="ctx.visible.value" name="visible-icon">
      <HugeiconsIcon :icon="ViewOffSlashIcon" :stroke-width="2" />
    </slot>
    <slot v-else name="hidden-icon">
      <HugeiconsIcon :icon="ViewIcon" :stroke-width="2" />
    </slot>
  </InputGroupButton>
</template>
